// Cloudflare Pages version of the "Ask me about my work" chat: POST /api/chat with { messages }.
// Needs ANTHROPIC_API_KEY as an encrypted variable in
// Cloudflare (Pages project > Settings > Variables and Secrets). Without it, this returns 503 and the
// site falls back to its pre-written answers. Daily limits use a KV namespace bound as CHAT_LIMITS if
// one is set up; without it, the Anthropic spend limit is the backstop.
import { KNOWLEDGE } from '../../lib/knowledge.mjs';
import { RULES, MAX_QUESTION, REFUSAL_TEXT, BUSY_TEXT, supportsFallbacks, cleanMessages } from '../../lib/chat-core.mjs';

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

// The visitor's IP is never stored: only a short one-way hash of it, used to count questions per day.
async function visitorId(ip) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hc-chat:' + ip));
  return [...new Uint8Array(buf)].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function overLimit(env, ip) {
  const kv = env.CHAT_LIMITS;
  if (!kv) return false;
  try {
    const day = new Date().toISOString().slice(0, 10);
    const keys = [`limit/${day}/v/${await visitorId(ip)}`, `limit/${day}/site`];
    const [mine, site] = await Promise.all(keys.map(async (k) => Number((await kv.get(k)) || 0)));
    if (mine >= Number(env.CHAT_DAILY_LIMIT || 20) || site >= Number(env.CHAT_SITE_DAILY_LIMIT || 600)) return true;
    await Promise.all(keys.map((k, i) => kv.put(k, String((i ? site : mine) + 1), { expirationTtl: 172800 })));
  } catch (e) {
    // If the counter store isn't available, don't block the chat.
  }
  return false;
}

export async function onRequestPost({ request, env, waitUntil }) {
  if (!env.ANTHROPIC_API_KEY) return json(503, { fallback: true });
  let payload;
  try { payload = await request.json(); } catch (e) { return json(400, { error: 'Send JSON.' }); }
  const messages = cleanMessages(payload && payload.messages);
  if (!messages) return json(400, { error: `Questions must be under ${MAX_QUESTION} characters.` });

  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  if (await overLimit(env, ip)) return json(429, { error: 'Daily limit reached.' });

  const model = env.CHAT_MODEL || 'claude-opus-5-5';
  const body = {
    model,
    max_tokens: 2000,
    stream: true,
    output_config: { effort: 'low' },
    system: [
      { type: 'text', text: RULES },
      { type: 'text', text: `# Material\n\n${KNOWLEDGE}`, cache_control: { type: 'ephemeral' } },
    ],
    messages,
  };
  const headers = { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' };
  if (supportsFallbacks(model)) { body.fallbacks = 'default'; headers['anthropic-beta'] = 'server-side-fallback-2026-07-01'; }

  const upstream = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers, body: JSON.stringify(body) });
  if (upstream.status === 429) return new Response(BUSY_TEXT, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  if (!upstream.ok || !upstream.body) { console.error('Claude API error', upstream.status, await upstream.text()); return json(502, { error: 'Upstream error.' }); }

  // Turn the API's server-sent events into plain streamed text.
  const enc = new TextEncoder(), dec = new TextDecoder();
  let buf = '', stop = null, answer = '';
  const out = upstream.body.pipeThrough(new TransformStream({
    transform(chunk, controller) {
      buf += dec.decode(chunk, { stream: true });
      let i;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const block = buf.slice(0, i); buf = buf.slice(i + 2);
        const data = block.split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim()).join('');
        if (!data) continue;
        let ev; try { ev = JSON.parse(data); } catch (e) { continue; }
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') { answer += ev.delta.text; controller.enqueue(enc.encode(ev.delta.text)); }
        else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason;
        else if (ev.type === 'error') console.error('Claude stream error', JSON.stringify(ev.error));
      }
    },
    flush(controller) {
      if (stop === 'refusal') controller.enqueue(enc.encode(REFUSAL_TEXT));
      // Save the question for Haley to review: question, time, linked case studies, and whether it sent people to email.
      // Nothing about the visitor is stored. Entries delete themselves after 90 days. Haley's own browser (?me) is skipped.
      if (env.CHAT_LIMITS && !(payload && payload.me)) {
        const at = new Date().toISOString();
        const m = answer.match(/\[\[refs?:([^\]]*)\]\]/i);
        const entry = { question: messages[messages.length - 1].content, at, refs: m ? m[1].split(',').map((x) => x.trim()).filter(Boolean) : [], sentToEmail: /email me/i.test(answer) || stop === 'refusal' };
        const save = env.CHAT_LIMITS.put(`question/${at}`, JSON.stringify(entry), { expirationTtl: 60 * 60 * 24 * 90 }).catch(() => {});
        if (waitUntil) waitUntil(save);
      }
    },
  }));
  return new Response(out, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
}

export const onRequestGet = () => json(405, { error: 'Use POST.' });
