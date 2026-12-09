/* "Ask me about my work" chat. Talks to the Cloudflare Pages function at /api/chat and streams the reply.
   If the function isn't available (no API key yet, or opened as a local file), it answers from the
   pre-written answers below so the chat always works. */
(function () {
  const ENDPOINT = '/api/chat';
  const LIMIT = 20, MAXLEN = 300, HISTORY = 6;
  const MAILTO = 'mailto:haleyacloyd@gmail.com?subject=Saw%20your%20portfolio%2C%20let%E2%80%99s%20talk';
  const AVATAR = 'assets/img/haley-portrait-crop.webp';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SUGGESTED = ['What is your approach to starting a new project?', 'What did you design at Lowe’s?', 'How do you work with engineers?', 'What are you most proud of?'];
  const NOTE_KNOWN = "Great question! That’s one I’d love to talk through with you on a phone call. Email me and we’ll find a time.";

  // ---------- pre-written answers (used until the live chat is connected) ----------
  const ANSWERS = {
    lowes: ['At Lowe’s I spent four years designing internal merchandising tools that thousands of employees rely on. As the sole designer, I owned the Cluster and Assortment Planning Tool for two years, then the Pricing Tool for two more, designing approval and exception workflows for high-volume price changes. Along the way I designed custom components, like a notification panel and a date range picker, that followed Lowe’s enterprise UI library.', ['pricing-tool', 'caps']],
    homefiniti: ['I lead product design for Homefiniti, Oneil Interactive’s CRM that runs about 150 home builders’ websites. I redesigned the whole app: its navigation and information architecture, the names of its pages and features, and a component-based interface that replaces a ten-year-old admin theme. The redesign cut support tickets 18% and onboarding time 24%.', ['homefiniti']],
    start: ['I start with discovery. I talk to the people who use the product and the people who build it, audit what already exists, and write down what I learn. On Homefiniti that meant interviewing leadership, developers, project managers and an account manager, sitting in on training, and keeping a running record of decisions and open questions. Then I sketch, test early and document every decision.', ['homefiniti']],
    engineers: ['I stay close to the engineers who build what I design. At Oneil I built a Figma component library with design tokens mapped to the developers’ CSS, so design and code stay in sync. At Lowe’s I wrote specs for every component and every state, so engineers built the same thing the same way as the product grew.', ['homefiniti', 'date-range-picker']],
    systems: ['Yes. At Oneil I built a Figma component library and design tokens that mirror production CSS, and I use Claude Code to create components that match the code. At Lowe’s I represented the merchandising product designers on the Design Council, making sure new components fit the enterprise UI library.', ['homefiniti', 'resume']],
    research: ['Mostly interviews, UX audits and working sessions with the people who use the tool. I turn that into personas, journey maps, affinity maps and user flows that teams actually use. At Oneil, the six buyer personas and journey maps I made are used by sales in client kickoffs and by designers to guide decisions.', ['personas-journey-maps', 'caps']],
    figma: ['I led Oneil’s move from Adobe XD to Figma. I designed how designers, account managers, project managers and developers work together: four phases, 22 steps, one owner per step. Then I wrote the guide, made the templates and trained 30+ people with instructions specific to each role.', ['figma-way-of-working']],
    tools: ['Figma and FigJam every day, plus Miro, Sketch, Adobe XD and Adobe Creative Suite. I use Claude Code to build Figma components that mirror production code, and Jira, Confluence and ClickUp to work with engineering.', ['resume']],
    background: ['I have 9+ years designing software and websites. I started at Ecomdash managing the marketing site, which led to designing the product with its UX director. Then four years designing internal tools at Lowe’s, two years designing Shopify sites and brand work at Southbound, a marketing agency, and now I lead design for Homefiniti at Oneil Interactive.', ['resume']],
    web: ['Yes. At Southbound I designed and built 30+ Shopify sites, nearly all mobile-first, for brands like MenSuits, ScentBridge, Giorgio Men’s Wear and WeddingSuits.com. The MenSuits mobile redesign raised mobile conversion 29%, and merging ScentBridge’s two sites into one grew online revenue 16%.', ['mensuits', 'scentbridge']],
    education: ['I have a Bachelor of Arts in Visual Communications from the University of South Carolina, cum laude, 2015.', ['resume']],
    contact: ['I’d love to hear from you! Email is the best way to reach me, and we can set up a call from there.', [], true],
    chat: ['It’s an AI version of me. When you ask something, a small server function sends your question to Claude along with my resume, my case studies and notes I wrote just for this, and Claude answers in my words. If the answer isn’t in that material, it says so instead of guessing.', ['ai-assistant']],
    salary: ['I’d love to talk about that with you directly, ideally on a quick phone call. Email me and we’ll set something up.', [], true],
    proud: ['In terms of helping people, I’m proudest of leading Oneil’s move from Adobe XD to Figma. I designed how designers, account managers, project managers and developers work together, wrote the guides, and trained 30+ people. In terms of what I’ve created, I’m proudest of Homefiniti, which I’m redesigning from the ground up so something complex finally feels simple.', ['figma-way-of-working', 'homefiniti']],
    hello: ['Hi! Ask me anything about my work: the products I’ve designed, how I work, or what I’m like on a team.', []],
  };
  const RULES = [
    ['proud', /\b(proud|favou?rite project|best work)\w*/i],
    ['salary', /\b(salary|pay|compensation|rate|money|paid)\w*/i],
    ['chat', /\b(this chat|chatbot|ai version|how does this|built this|claude)\w*/i],
    ['figma', /\b(figma|xd|migration|train(ed|ing)?|way of working|workflow)\w*/i],
    ['systems', /\b(design system|component|tokens?|library)\w*/i],
    ['engineers', /\b(engineer|developer|dev|handoff|hand-off|build)\w*/i],
    ['research', /\b(research|interview|persona|journey|usability|test(ing)?|audit)\w*/i],
    ['start', /\b(start|process|approach|begin|kick ?off|first step)\w*/i],
    ['lowes', /\b(lowe|pricing|assortment|caps|merchandis|retail|notification|date picker|date range)\w*/i],
    ['homefiniti', /\b(homefiniti|oneil|home ?builder|saas)\w*/i],
    ['web', /\b(website|web design|shopify|ecommerce|southbound|mensuits|scentbridge|brand|logo)\w*/i],
    ['tools', /\b(tool(s)? (do )?you use|software|tools|stack|miro|sketch|adobe)\w*/i],
    ['education', /\b(school|college|degree|university|education|study|studied)\w*/i],
    ['background', /\b(background|experience|career|years|history|about you|yourself)\w*/i],
    ['contact', /\b(contact|reach|email|hire|talk|call)\w*/i],
    ['hello', /^\s*(hi|hey|hello|hiya|howdy)\b/i],
  ];
  const PERSONAL = /\b(next role|looking for|remote|hybrid|relocat|favou?rite)\w*/i;
  function localAnswer(q) {
    if (PERSONAL.test(q)) return { text: NOTE_KNOWN, refs: [], email: true };
    for (const [id, re] of RULES) if (re.test(q)) { const a = ANSWERS[id]; return { text: a[0], refs: a[1], email: !!a[2] }; }
    return { text: NOTE_KNOWN, refs: [], email: true };
  }

  // ---------- references ----------
  const refLabel = (id) => {
    if (id === 'resume') return ['#resume', 'Resume'];
    if (id === 'ai-assistant') return ['#ai-assistant', 'Portfolio AI Assistant case study'];
    const w = (typeof WORK !== 'undefined' ? WORK : []).find((x) => x.id === id);
    return w ? ['#' + id, w.title + ' case study'] : null;
  };
  const REF_RE = /\[\[refs?:([^\]]*)\]\]\s*$/i;
  function splitRefs(text) {
    const m = text.match(REF_RE);
    if (!m) return { body: text.replace(/\[\[[^\]]*$/, '').trimEnd(), refs: [] };
    return { body: text.slice(0, m.index).trimEnd(), refs: m[1].split(',').map((s) => s.trim().toLowerCase()).filter(Boolean) };
  }

  // ---------- per-visitor daily count ----------
  const DAY = new Date().toISOString().slice(0, 10);
  const getCount = () => { try { const v = JSON.parse(localStorage.getItem('hc-chat') || '{}'); return v.d === DAY ? v.n : 0; } catch (e) { return 0; } };
  const setCount = (n) => { try { localStorage.setItem('hc-chat', JSON.stringify({ d: DAY, n })); } catch (e) {} };
  let asked = getCount();
  let mode = location.protocol === 'file:' ? 'local' : 'live';

  window.mountChat = function (root) {
    root.innerHTML = `<div class="chat">
      <div class="chat-log" aria-live="polite" aria-label="Conversation"></div>
      <div class="c-chips">${SUGGESTED.map((s) => `<button type="button">${esc(s)}</button>`).join('')}</div>
      <form class="c-form" autocomplete="off"><label class="sr" for="cq-${root.dataset.chat}">Ask a question about Haley’s work</label>
        <input id="cq-${root.dataset.chat}" type="text" placeholder="Ask me anything about my work…" maxlength="400">
        <span class="c-count" aria-live="polite"></span>
        <button class="c-send" type="submit" aria-label="Send question"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
      <span class="c-fine">An AI version of me, answering from my resume, case studies and notes I wrote just for this. Questions are saved anonymously so I can improve its answers. <a href="#ai-assistant">How I built it →</a></span></div>`;
    const log = root.querySelector('.chat-log'), input = root.querySelector('input'), send = root.querySelector('.c-send'), count = root.querySelector('.c-count');
    const history = [];
    let busy = false, ctrl = null;
    const scroll = () => { log.scrollTop = log.scrollHeight; };
    const setBusy = (v) => { busy = v; send.disabled = v; root.querySelectorAll('.c-chips button').forEach((b) => { b.disabled = v; }); };
    const updateCount = () => { const n = input.value.length; count.textContent = n > 240 ? n + '/' + MAXLEN : ''; count.classList.toggle('over', n > MAXLEN); };
    const state = (html, err, action) => {
      const d = document.createElement('div'); d.className = 'c-state' + (err ? ' err' : ''); d.innerHTML = '<span>' + html + '</span>';
      if (action) { const b = document.createElement('button'); b.type = 'button'; b.textContent = action.label; b.addEventListener('click', () => { d.remove(); action.run(); }); d.appendChild(b); }
      log.appendChild(d); scroll();
    };
    const hello = document.createElement('div'); hello.className = 'm-bot m-hello';
    hello.innerHTML = `<img src="${AVATAR}" alt="Haley Cloyd"><div class="bub"><p>Hi, I’m Haley! Ask me anything about my work, or pick a question below.</p></div>`;
    log.appendChild(hello);
    const limitMsg = () => state(`You’ve asked ${LIMIT} questions today, so it sounds like we should talk! I’d love to continue this on a phone call. <a href="${MAILTO}">Email me →</a>`);
    function bot() {
      const row = document.createElement('div'); row.className = 'm-bot';
      row.innerHTML = `<img src="${AVATAR}" alt=""><div class="bub"><span class="dots" role="status" aria-label="Thinking"><i></i><i></i><i></i></span></div>`;
      log.appendChild(row); scroll(); return row;
    }
    function finish(bub, p, text, refs, email) {
      p.textContent = text;
      const links = refs.map(refLabel).filter(Boolean).map(([h, l]) => `<a href="${h}">${esc(l)} →</a>`);
      if (email) links.push(`<a href="${MAILTO}">Email me →</a>`);
      if (links.length) { const r = document.createElement('div'); r.className = 'refs'; r.innerHTML = (refs.length ? 'Read more ' : '') + links.join(''); bub.appendChild(r); }
      scroll();
    }
    function typeOut(bub, ans) {
      return new Promise((resolve) => {
        bub.innerHTML = ''; const p = document.createElement('p'); bub.appendChild(p);
        if (reduce) { finish(bub, p, ans.text, ans.refs, ans.email); resolve(); return; }
        const words = ans.text.split(' '); let i = 0; const caret = '<span class="caret" aria-hidden="true"></span>';
        const tick = () => {
          if (i >= words.length) { finish(bub, p, ans.text, ans.refs, ans.email); resolve(); return; }
          i += 1; p.innerHTML = esc(words.slice(0, i).join(' ')) + caret; scroll(); setTimeout(tick, 28 + Math.random() * 30);
        };
        tick();
      });
    }
    async function live(bub, question) {
      ctrl = new AbortController();
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ me: !!window.HC_IS_ME, messages: history.slice(-HISTORY * 2).concat([{ role: 'user', content: question }]) }), signal: ctrl.signal });
      if (res.status === 404 || res.status === 503) { const e = new Error('unavailable'); e.fallback = true; throw e; }
      if (res.status === 429) { const e = new Error('limit'); e.limit = true; throw e; }
      if (!res.ok || !res.body) throw new Error('bad status ' + res.status);
      bub.innerHTML = ''; const p = document.createElement('p'); bub.appendChild(p);
      const reader = res.body.getReader(); const dec = new TextDecoder(); let full = '';
      for (;;) {
        const { value, done } = await reader.read(); if (done) break;
        full += dec.decode(value, { stream: true });
        p.innerHTML = esc(splitRefs(full).body) + '<span class="caret" aria-hidden="true"></span>'; scroll();
      }
      const { body, refs } = splitRefs(full);
      if (!body.trim()) throw new Error('empty');
      const noAnswer = /email me/i.test(body);
      finish(bub, p, body, refs, noAnswer);
      return body + (refs.length ? ` [[refs: ${refs.join(', ')}]]` : '');
    }
    async function ask(raw) {
      const question = raw.trim();
      if (!question || busy) return;
      if (question.length > MAXLEN) { state(`That question is ${question.length} characters. Keep it under ${MAXLEN} and try again.`); return; }
      if (asked >= LIMIT) { limitMsg(); return; }
      input.value = ''; updateCount();
      const u = document.createElement('div'); u.className = 'm-user'; u.textContent = question; log.appendChild(u); scroll();
      setBusy(true);
      const row = bot(); const bub = row.querySelector('.bub');
      try {
        let saved;
        if (mode === 'live') {
          try { saved = await live(bub, question); }
          catch (e) { if (!e.fallback && !(e instanceof TypeError)) throw e; mode = 'local'; bub.innerHTML = '<span class="dots" role="status" aria-label="Thinking"><i></i><i></i><i></i></span>'; }
        }
        if (mode === 'local') {
          await new Promise((r) => setTimeout(r, reduce ? 0 : 600 + Math.random() * 300));
          const a = localAnswer(question); await typeOut(bub, a); saved = a.text;
        }
        history.push({ role: 'user', content: question }, { role: 'assistant', content: saved });
        asked += 1; setCount(asked);
        if (asked === LIMIT - 3) state('3 questions left today.');
      } catch (e) {
        row.remove();
        if (e.limit) { asked = LIMIT; setCount(asked); limitMsg(); }
        else state('Couldn’t connect, so your question wasn’t answered.', true, { label: 'Try again', run: () => { u.remove(); ask(question); } });
      }
      setBusy(false);
    }
    root.querySelectorAll('.c-chips button').forEach((b) => b.addEventListener('click', () => ask(b.textContent)));
    root.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
    input.addEventListener('input', updateCount);
    return () => { if (ctrl) ctrl.abort(); };
  };
})();
