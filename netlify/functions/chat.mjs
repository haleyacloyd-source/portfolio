// "Ask me about my work" chat: POST /api/chat with { messages: [{ role, content }, ...] }.
// Streams the answer back as plain text. The last line may carry "[[refs: id, id]]" for the
// "Read more" links. Needs ANTHROPIC_API_KEY in Netlify's environment variables; without it this
// returns 503 and the site falls back to its pre-written answers.
import Anthropic from '@anthropic-ai/sdk';
import { getStore } from '@netlify/blobs';
import { KNOWLEDGE } from './knowledge.mjs';
import { RULES, MAX_QUESTION, REFUSAL_TEXT, BUSY_TEXT, supportsFallbacks, cleanMessages } from '../../lib/chat-core.mjs';

export const config = { path: '/api/chat' };

const MODEL = process.env.CHAT_MODEL || 'claude-opus-5-5';
const PER_VISITOR_PER_DAY = Number(process.env.CHAT_DAILY_LIMIT || 20);
const SITE_PER_DAY = Number(process.env.CHAT_SITE_DAILY_LIMIT || 600);
const SUPPORTS_FALLBACKS = supportsFallbacks(MODEL);

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

async function overLimit(ip) {
  try {
    const store = getStore('chat-limits');
    const day = new Date().toISOString().slice(0, 10);
    const keys = [`${day}/ip/${ip}`, `${day}/site`];
    const [mine, site] = await Promise.all(keys.map(async (k) => Number((await store.get(k)) || 0)));
    if (mine >= PER_VISITOR_PER_DAY || site >= SITE_PER_DAY) return true;
    await Promise.all([store.set(keys[0], String(mine + 1)), store.set(keys[1], String(site + 1))]);
  } catch (e) {
    // If the counter store isn't available, don't block the chat; Anthropic's spend limit still applies.
  }
  return false;
}

export default async (req, context) => {
  if (req.method !== 'POST') return json(405, { error: 'Use POST.' });
  if (!process.env.ANTHROPIC_API_KEY) return json(503, { fallback: true });

  let payload;
  try { payload = await req.json(); } catch (e) { return json(400, { error: 'Send JSON.' }); }
  const messages = cleanMessages(payload && payload.messages);
  if (!messages) return json(400, { error: `Questions must be under ${MAX_QUESTION} characters.` });

  const ip = (context && context.ip) || req.headers.get('x-nf-client-connection-ip') || 'unknown';
  if (await overLimit(ip)) return json(429, { error: 'Daily limit reached.' });

  const client = new Anthropic();
  const params = {
    model: MODEL,
    max_tokens: 2000,
    output_config: { effort: 'low' },
    system: [
      { type: 'text', text: RULES },
      { type: 'text', text: `# Material\n\n${KNOWLEDGE}`, cache_control: { type: 'ephemeral' } },
    ],
    messages,
  };
  if (SUPPORTS_FALLBACKS) { params.betas = ['server-side-fallback-2026-07-01']; params.fallbacks = 'default'; }

  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      try {
        const stream = client.beta.messages.stream(params);
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') controller.enqueue(encoder.encode(event.delta.text));
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === 'refusal') controller.enqueue(encoder.encode(REFUSAL_TEXT));
      } catch (err) {
        if (err instanceof Anthropic.RateLimitError) controller.enqueue(encoder.encode(BUSY_TEXT));
        else if (err instanceof Anthropic.APIError) { console.error('Claude API error', err.status, err.message); controller.error(err); return; }
        else { console.error('Chat error', err); controller.error(err); return; }
      }
      controller.close();
    },
  });
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
};
