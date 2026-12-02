# Haley Cloyd · Portfolio

A one-page static site (case studies, About, Resume) with an "Ask me about my work" AI chat.
Hosted on Cloudflare Pages (free plan). The chat runs in a Pages Function (`functions/api/chat.js`) that calls the Claude API.
The Netlify setup (`netlify.toml`, `netlify/functions/chat.mjs`) still works if you ever move back; both share `lib/chat-core.mjs`.

## How it fits together

| Part | Where |
|---|---|
| Page content: case studies, resume, stats | `src/content.js` |
| Page templates and routing | `src/app.js` |
| Styles | `src/tokens.css`, `src/swiss.css` (plus the shared `styles.css`, `va.css`, `hf*.css`) |
| Chat in the browser | `src/chat.js` |
| Chat on the server | `functions/api/chat.js` (Cloudflare), `netlify/functions/chat.mjs` (Netlify), rules in `lib/chat-core.mjs` |
| What the chat can answer from | built into `netlify/functions/knowledge.mjs` from `src/content.js` and `content/chat-notes.md` |
| Images | `assets/img/` |

`npm run build` writes the finished site to `dist/` and refreshes the chat's material.
Netlify runs it on every deploy (see `netlify.toml`).

## One-time setup

1. **GitHub:** put this folder in a repository.
2. **Netlify:** Add new site → Import an existing project → GitHub → pick the repository.
   The settings come from `netlify.toml`, so leave the build fields as they are.
3. **Anthropic:** in console.anthropic.com, add credit, set a monthly spend limit, and create an API key.
4. **Netlify → Site configuration → Environment variables:** add `ANTHROPIC_API_KEY` with that key, then redeploy.
   Until the key is there, the chat answers from pre-written answers in `src/chat.js`.
5. **Domain:** Netlify → Domain management → Add a domain → `haleycloyd.com`, then add the DNS records
   Netlify shows you in Squarespace → Domains → DNS settings. Keep any MX (email) records.

## Optional settings (environment variables)

| Name | Default | What it does |
|---|---|---|
| `CHAT_MODEL` | `claude-opus-5-5` | The Claude model. `claude-haiku-5-5` is much cheaper and faster; `claude-sonnet-5-5` sits in between. |
| `CHAT_DAILY_LIMIT` | `20` | Questions per visitor per day. |
| `CHAT_SITE_DAILY_LIMIT` | `600` | Questions per day across the whole site, as a spending backstop. |

## Updating content

- **Case studies, resume, stats:** edit `src/content.js`.
- **The chat's personal answers:** fill in `content/chat-notes.md`. Only questions with an answer are used.
- Push to GitHub and Netlify rebuilds the site and the chat's material.

To preview locally, run `npm install` once, then `npm run build` and open `dist/index.html`.
Opened as a file, the chat uses its pre-written answers.

## Cloudflare Pages settings

- Build command: `npm run build` · Build output directory: `dist`
- Variables and Secrets: `ANTHROPIC_API_KEY` (encrypted). Optional: `CHAT_MODEL`, `CHAT_DAILY_LIMIT`, `CHAT_SITE_DAILY_LIMIT`.
- KV namespace bound as `CHAT_LIMITS` (set up): turns on the daily limits and saves each question as `question/<time>` (question, linked case studies, whether it sent people to email; no visitor data; deleted after 90 days). Browse them in Storage & databases → KV → chat-limits.
