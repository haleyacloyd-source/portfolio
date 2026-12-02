# Haley Cloyd · Portfolio

A static site (case studies, About, Resume) with an "Ask me about my work" AI chat, at haleycloyd.com.
Hosted on Cloudflare Pages (project `portfoliosite`, free plan). The chat runs in a Pages Function
(`functions/api/chat.js`) that calls the Claude API.

## How it fits together

| Part | Where |
|---|---|
| Page content: case studies, resume, stats | `src/content.js` |
| Page templates and routing (real paths like `/homefiniti`; old `#links` still work) | `src/app.js` |
| Visitor analytics and the "this is me" flag | `src/analytics.js` |
| Styles | `src/tokens.css`, `src/swiss.css` (plus the shared `styles.css`, `va.css`, `hf*.css`) |
| Chat in the browser | `src/chat.js` |
| Chat on the server | `functions/api/chat.js`, rules in `lib/chat-core.mjs` |
| What the chat can answer from | built into `lib/knowledge.mjs` from `src/content.js` and `content/chat-notes.md` |
| Images | `assets/img/` |

`npm run build` writes the finished site to `dist/` (plus `robots.txt` and `sitemap.xml`) and refreshes the
chat's material. Cloudflare Pages runs it on every push to `main`.

## Cloudflare Pages settings

- Build command: `npm run build` · Build output directory: `dist`
- Variables and Secrets: `ANTHROPIC_API_KEY` (encrypted). Until it's set, the chat answers from pre-written
  answers in `src/chat.js`.
- KV namespace `chat-limtis` bound as `CHAT_LIMITS`: turns on the daily limits and saves each question as
  `question/<time>` (the question, linked case studies, whether it sent people to email; no visitor data;
  deleted after 90 days). Browse them in Storage & databases → KV.
- Web Analytics: the beacon is loaded by `src/analytics.js` (site `82b66a99a17842d9acc98a208b7ce1e0`, manual setup),
  not injected automatically. It follows page changes, so each case study is counted on its own path.

## Excluding your own visits

Open any page with `?me` (for example `haleycloyd.com/?me`) once in each browser you use. That browser then
stops counting in Web Analytics and its chat questions aren't saved (the chat still answers).
`?me=off` turns it back off.

## Optional settings (environment variables)

| Name | Default | What it does |
|---|---|---|
| `CHAT_MODEL` | `claude-opus-5-5` | The Claude model. `claude-haiku-5-5` is much cheaper and faster; `claude-sonnet-5-5` sits in between. |
| `CHAT_DAILY_LIMIT` | `20` | Questions per visitor per day. |
| `CHAT_SITE_DAILY_LIMIT` | `600` | Questions per day across the whole site, as a spending backstop. |

## Updating content

- **Case studies, resume, stats:** edit `src/content.js`.
- **The chat's personal answers:** fill in `content/chat-notes.md`. Only questions with an answer are used.
- Push to GitHub and Cloudflare Pages rebuilds the site and the chat's material.

To preview locally, run `npm run build` and open `dist/index.html`. Opened as a file, the chat uses its
pre-written answers.
