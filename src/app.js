/* Router, page templates and interactions. Hash routes: #portfolio, #homefiniti, #resume ... */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const main = $('#main');
  const byId = Object.fromEntries(WORK.map((w) => [w.id, w]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ARR = '<span class="arr" aria-hidden="true">→</span>';
  const ARR_UR = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" stroke-width="1.5"/></svg>';

  const PANEL = { homefiniti: 'sage', caps: 'smoke', 'pricing-tool': 'camel', 'notification-panel': 'mahogany', 'date-range-picker': 'brine', 'personas-journey-maps': 'sage', 'figma-way-of-working': 'smoke', hhhunt: 'sage', scentbridge: 'camel', mensuits: 'camel', 'sterling-sewn-logo': 'mahogany', 'sterling-sewn-labels': 'camel' };
  const FRAMED = new Set(['homefiniti', 'hhhunt', 'scentbridge', 'mensuits']);
  const GLYPH = {
    caps: '<path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    'pricing-tool': '<path d="M12 3v18M16.5 7.5c0-1.7-2-2.5-4.5-2.5S7.5 6 7.5 8s2 2.6 4.5 3 4.5 1.2 4.5 3.3-2 3.2-4.5 3.2-4.5-1-4.5-2.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
    'notification-panel': '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20.5h4" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/>',
    'date-range-picker': '<rect x="4" y="5" width="16" height="15" rx="2.5" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M4 10h16M8.5 3v4M15.5 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    'personas-journey-maps': '<circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M16 5.5a3 3 0 0 1 0 5.6M17.5 14.3c1.6.7 2.7 2.2 3 4.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
    'figma-way-of-working': '<circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/><path d="M7 12h3M14 12h3" stroke="currentColor" stroke-width="1.6"/>',
  };
  const plainTitle = (w) => w.short || w.title;
  const shortRole = (w) => (w.meta.find((m) => m[0] === 'Role') || ['', ''])[1].split(/[,(]/)[0].trim();

  /* ---------- small templates ---------- */
  function coverHTML(w, { eager = false } = {}) {
    const pan = PANEL[w.id] || 'smoke';
    if (w.cover.anim === 'hfa') return `<div class="panel p-${pan} hfa-wrap">${HFA_HTML}</div>`;
    if (w.cover.img) {
      const img = `<img src="${IMG(w.cover.img)}" alt="" ${eager ? '' : 'loading="lazy"'}${w.cover.pos ? ` style="object-position:${w.cover.pos}"` : ''}>`;
      return FRAMED.has(w.id) ? `<div class="panel p-${pan} framed">${img}</div>` : img;
    }
    if (VA[w.id]) return `<div class="panel p-${pan} va-wrap"><div class="va${VA_ENT.has(w.id) ? ' va-ent' : ' va-oneil'}" role="img" aria-label="Illustration of ${plainTitle(w)}"><div class="va-stage" aria-hidden="true">${VA[w.id]()}</div></div></div>`;
    return `<div class="tcover panel p-${pan}"><span class="t-glyph"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${GLYPH[w.id] || ''}</svg></span><span class="t-word">${plainTitle(w)}</span></div>`;
  }
  const projRow = (w) => `<a class="proj reveal" href="#${w.id}">
      <div class="proj-text"><div><h3>${plainTitle(w)}</h3><p>${w.kicker}</p></div>
        <div><dl class="proj-meta"><div><dt>Company</dt><dd>${w.client}</dd></div><div><dt>Role</dt><dd>${shortRole(w)}</dd></div><div><dt>Timeline</dt><dd>${w.year}</dd></div></dl></div></div>
      <div class="proj-media">${coverHTML(w)}</div></a>`;
  const miniRow = (w) => `<li><a href="#${w.id}"><span class="m-t">${plainTitle(w)}</span><span class="m-k">${CATEGORIES[w.cat].plain}</span><span class="m-y">${w.year}</span><span class="arr" aria-hidden="true">→</span></a></li>`;
  const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([l, h], i) => (h ? `<a href="#${h}">${l}</a>` : `<span aria-current="page">${l}</span>`) + (i < items.length - 1 ? '<span aria-hidden="true">/</span>' : '')).join('')}</nav>`;
  const copyRow = () => `<span class="copy-row"><span class="addr" id="addr">${CONTACT.email}</span><button type="button" class="copy-btn" data-copy="${CONTACT.email}">Copy</button></span>`;
  const mailCard = () => `
    <form class="mail-card" id="mail-form" novalidate>
      <div class="mail-row"><span class="label">To</span><span class="addr" id="addr">${CONTACT.email}</span><button type="button" class="copy-btn" data-copy="${CONTACT.email}">Copy</button></div>
      <div class="mail-row"><label class="label" for="mf-from">From</label><input id="mf-from" type="email" placeholder="you@company.com" autocomplete="email"><span></span></div>
      <div class="mail-row"><label class="label" for="mf-subj">Subject</label><input id="mf-subj" type="text" placeholder="A role, a project, or a question"><span></span></div>
      <div class="mail-row top"><label class="label" for="mf-msg">Message</label><textarea id="mf-msg" rows="5" placeholder="Tell me a little about it."></textarea><span></span></div>
      <div class="mail-foot"><small>Opens in your email app.</small><a class="btn" id="mf-send" href="mailto:${CONTACT.email}">Send ${ARR}</a></div>
    </form>`;
  const product = () => WORK.filter((w) => w.cat === 'product-design');
  const other = () => WORK.filter((w) => w.cat !== 'product-design');

  /* ---------- pages ---------- */
  /* ---------- the index (list + live preview, or grid) ---------- */
  const FILTERS = [['all', 'All projects'], ['product-design', 'Product design'], ['applications', 'Applications'], ['component-design', 'Components'], ['ux-research', 'Research'], ['ecommerce', 'Ecommerce'], ['leadership', 'Leadership'], ['other', 'Web & brand']];
  const tagFor = (w) => (w.group ? GROUPS[w.group].title : CATEGORIES[w.cat].plain.replace(' & Graphic Design', ''));
  const ECOM = new Set(['scentbridge', 'mensuits']);
  const LEAD = new Set(['homefiniti', 'personas-journey-maps', 'figma-way-of-working']);
  const keysFor = (w) => ['all', w.cat === 'product-design' ? 'product-design' : 'other', w.cat === 'product-design' ? '' : w.cat, w.group || '', ECOM.has(w.id) ? 'ecommerce' : '', LEAD.has(w.id) ? 'leadership' : ''].join(' ');
  const countFor = (k) => WORK.filter((w) => keysFor(w).split(' ').includes(k)).length;
  const pillsFor = (w) => (w.cat === 'product-design' ? ['Product design', GROUPS[w.group].title] : [w.cat === 'branding' ? 'Branding' : 'Web design']).concat(ECOM.has(w.id) ? ['Ecommerce'] : []).concat(LEAD.has(w.id) ? ['Leadership'] : []);
  const SKILL_ICONS = [
    `<svg viewBox="0 0 120 90" class="si si-research" aria-hidden="true"><rect class="n n1" x="14" y="16" width="26" height="22" rx="3"/><rect class="n n2" x="48" y="30" width="26" height="22" rx="3"/><rect class="n n3" x="22" y="50" width="26" height="22" rx="3"/><g class="lens"><circle cx="86" cy="40" r="15"/><path d="M97 51l12 12"/></g></svg>`,
    `<svg viewBox="0 0 120 90" class="si si-ia" aria-hidden="true"><rect class="pane" x="26" y="6" width="68" height="78" rx="6"/><rect class="sel" x="31" y="14" width="58" height="12" rx="3"/><rect class="g g1" x="36" y="18" width="30" height="4" rx="2"/><path class="chev c1" d="M80 18l3 3 3-3"/><g class="kids"><rect x="44" y="31" width="34" height="4" rx="2"/><rect x="44" y="40" width="26" height="4" rx="2"/><rect x="44" y="49" width="30" height="4" rx="2"/></g><g class="rest"><rect class="g" x="36" y="62" width="34" height="4" rx="2"/><path class="chev" d="M80 62l3 3 3-3"/><rect class="g" x="36" y="73" width="24" height="4" rx="2"/><path class="chev" d="M80 73l3 3 3-3"/></g></svg>`,
    `<svg viewBox="0 0 120 90" class="si si-flow" aria-hidden="true"><path class="fl" d="M18 45H44M60 45L78 26H92M60 45L78 64H92"/><path class="fl-ok" d="M78 26H92"/><path class="fl-bad" d="M78 64H92"/><rect class="st s1" x="6" y="37" width="16" height="16" rx="4"/><rect class="st s2" x="42" y="37" width="18" height="16" rx="3"/><circle class="st s3" cx="100" cy="26" r="8"/><circle class="st s4" cx="100" cy="64" r="8"/><circle class="dot" cx="14" cy="45" r="4"/></svg>`,
    `<svg viewBox="0 0 120 90" class="si si-ui" aria-hidden="true"><rect class="track" x="22" y="32" width="52" height="26" rx="13"/><circle class="knob" cx="35" cy="45" r="9"/><g class="cur"><path d="M0 0l14 8-6 1.5L5 16z"/></g></svg>`,
    `<svg viewBox="0 0 120 90" class="si si-sys" aria-hidden="true"><rect class="frame" x="18" y="10" width="84" height="70" rx="6"/><rect class="b1" x="28" y="20" width="64" height="12" rx="6"/><rect class="b2" x="28" y="38" width="64" height="14" rx="3"/><rect class="b3" x="28" y="58" width="30" height="12" rx="3"/><rect class="b4" x="62" y="58" width="30" height="12" rx="3"/></svg>`,
  ];

  const CO_LOGO = { homefiniti: ['homefiniti.png', 'Homefiniti, Oneil Interactive'] };
  const LOGO_BY_CLIENT = { 'Oneil Interactive': ['oneil.svg', 'Oneil Interactive'], 'Lowe\u2019s': ['lowes.png', 'Lowe\u2019s'], 'Southbound Digital': ['southbound.png', 'Southbound'], Ecomdash: ['ecomdash.png', 'Ecomdash'] };
  const coLogo = (w) => { const l = CO_LOGO[w.id] || LOGO_BY_CLIENT[w.client]; return l ? `<img class="co-logo" src="${IMG('logos/' + l[0])}" alt="${l[1]}">` : `<span class="label">${w.client}</span>`; };
  /* ======================= pages (final design) ======================= */
  const MAILTO = CONTACT.mailto;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const THUMB = {
    homefiniti: ['m-bleed', 'thumbs/homefiniti.webp', '#E1E9F4'],
    'pricing-tool': ['m-fill', 'thumbs/pricing-tool.webp', '#E3EEE6'],
    caps: ['m-fill', 'thumbs/caps.webp', '#F8E7DA'],
    'figma-way-of-working': ['m-fill', 'thumbs/figma-way-of-working.webp', '#EDF0F5'],
    'personas-journey-maps': ['pers', '', '#E2F0EE'],
    'notification-panel': ['m-fill', 'thumbs/notification-panel.webp', '#ECE5F4'],
    'date-range-picker': ['m-fill', 'thumbs/date-range-picker.webp', '#F6E2E7'],
    hhhunt: ['m-shot', 'hh/home.webp', '#EDE8E0'],
    scentbridge: ['m-shot', 'scentbridge-product.webp', '#E4ECEF'],
    mensuits: ['m-shot', 'mensuits-home.webp', '#EFE9E2'],
    'sterling-sewn-logo': ['m-fill', 'thumbs/sterling-sewn-logo.webp', '#E9E4DE'],
    'sterling-sewn-labels': ['m-fill', 'thumbs/sterling-sewn-labels-card.webp', '#2E2E2E'],
  };
  const SUB = {
    homefiniti: 'Redesigning the CRM behind 150+ home builders’ websites',
    'pricing-tool': 'Approval and exception workflows for high-volume price changes',
    caps: 'Design ownership of the tool that decides what goes on every store’s shelves',
    'figma-way-of-working': 'Moving an agency from Adobe XD to Figma',
    'personas-journey-maps': 'Six buyer personas and journey maps for sales and design',
    'notification-panel': 'A notification panel that brings analysts back at the right moments',
    'date-range-picker': 'Presets so analysts can set a single day or a long range in a few clicks',
    hhhunt: 'A homebuilder website built around one clear next step',
    scentbridge: 'One site for B2B marketing and ecommerce',
    mensuits: 'A refined store with easier checkout',
    'sterling-sewn-logo': 'A logo that matches the brand’s values',
    'sterling-sewn-labels': 'Woven labels for a new line of suits',
  };
  const persHTML = () => {
    const card = (c, a, b, bar) => `<div style="--c:${c}"><div class="hd"><span class="av"></span><span style="flex:1;display:flex;flex-direction:column;gap:7px"><i style="width:${a};background:#D4D4D8"></i><i style="width:${b}"></i></span></div><i style="width:88%"></i><i style="width:72%"></i><small>Urgency</small><span class="bar"><span style="width:${bar}"></span></span></div>`;
    return `<div class="pers" aria-hidden="true">${card('#3366E0', '70%', '46%', '30%')}${card('#7E9EE8', '64%', '52%', '58%')}${card('#2BA59A', '74%', '40%', '88%')}</div>`;
  };
  // Case study pages play an animated version of the cover for the product case studies.
  const ANIM_COVER = new Set(['homefiniti', 'caps', 'pricing-tool', 'notification-panel', 'date-range-picker']);
  const WEB_SCROLL = { scentbridge: ['scentbridge-business.webp', 'scentbridge.com'], mensuits: ['mensuits-home.webp', 'mensuits.com'], hhhunt: ['hh/home.webp', 'hhhunthomes.com'] };
  function mediaHTML(id, size = '', anim = false) {
    const [mode, src, bg, pos] = THUMB[id];
    if (typeof COVERS !== 'undefined' && COVERS[id]) return `<div class="media ${size} cv" role="img" aria-label="Illustration of ${esc(byId[id].title)}">${COVERS[id]()}</div>`;
    if (anim && WEB_SCROLL[id]) return `<div class="media ${size} web-anim wa-${id}" style="background:${bg}"><div class="wa-frame"><div class="as-bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="wa-view"><img src="${IMG(WEB_SCROLL[id][0])}" alt="" loading="lazy"></div></div></div>`;
    if (anim && ANIM_COVER.has(id)) {
      if (id === 'homefiniti') return `<div class="media ${size} hfa-wrap anim-cover" style="background:${bg}">${HFA_HTML}</div>`;
      return `<div class="media ${size} va-wrap anim-cover" style="background:${bg}"><div class="va${VA_ENT.has(id) ? ' va-ent' : ' va-oneil'}" role="img" aria-label="Animated illustration of ${esc(byId[id].title)}"><div class="va-stage" aria-hidden="true">${VA[id]()}</div></div></div>`;
    }
    const inner = mode === 'pers' ? persHTML() : `<img src="${IMG(src)}" alt="" loading="lazy"${pos ? ` style="object-position:${pos}"` : ''}>`;
    return `<div class="media ${size} ${mode === 'pers' ? '' : mode}" style="background:${bg}">${inner}</div>`;
  }
  const titleOf = (w) => w.title;
  const cardHTML = (id, size = '', tag = '', cls = '') => { const w = byId[id]; return `<a class="card${cls ? ' ' + cls : ''}" href="#${id}" data-k="${keysFor(w)}">${mediaHTML(id, size, true)}<span class="cap"><b>${esc(titleOf(w))} →${tag}</b><span>${SUB[id] || w.kicker}</span></span></a>`; };

  const SPARK = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" fill="currentColor"/></svg>';
  const chatHTML = (key) => `<div><h2 class="chat-h">Ask me about my work <span class="ai-pill">${SPARK} AI</span></h2><div class="chat-mount" data-chat="${key}"></div></div>`;

  const AI_STATES = () => [
    ['Thinking', '<span class="dots3"><i></i><i style="opacity:.6"></i><i style="opacity:.3"></i></span>'],
    ['Streaming', '<span class="ln" style="width:92%"></span><span class="ln" style="width:80%"></span><span style="display:flex;gap:4px;align-items:center"><span class="ln" style="width:44%"></span><span style="width:6px;height:12px;background:var(--violet);border-radius:1px"></span></span>'],
    ['Sources', '<span><span class="chipv">Homefiniti</span><span class="chipv">Resume</span></span>'],
    ['Doesn’t know', '<span>I’d love to talk that through on a call. <u>Email me →</u></span>'],
    ['Limit reached', '<span style="color:var(--ink-2)">Sounds like we should talk! Let’s continue on a call.</span>'],
    ['Error', '<span style="color:var(--ink-2)">Couldn’t connect. <u>Try again</u></span>'],
  ].map(([t, b]) => `<div class="st"><b>${t}</b>${b}</div>`).join('');
  const aiCardHTML = () => `<a class="card" href="#ai-assistant" data-k="all product-design applications"><div class="media cv" role="img" aria-label="Illustration of the Portfolio AI Assistant">${COVERS['ai-assistant']()}</div><span class="cap"><b>Portfolio AI Assistant →<span class="tag-ai">NEW · AI</span></b><span>Designing and building the chat that answers questions about my work</span></span></a>`;

  const SERVICES = [
    ['UX research & synthesis', 'Interviews, audits, personas and journey maps that turn into design decisions.', 'personas-journey-maps'],
    ['Information architecture', 'Navigation, naming and flows for complex, data-heavy tools.', 'homefiniti'],
    ['Complex workflows', 'Multi-step flows, approvals and exceptions, designed for when things go wrong.', 'pricing-tool'],
    ['Interaction & UI design', 'Workflows, states and edge cases, prototyped and tested with real users.', 'date-range-picker'],
    ['Design systems', 'Figma libraries and tokens that mirror production code, so designs ship as intended.', 'figma-way-of-working'],
  ];
  const contactHTML = () => `<section class="wrap contact"><div class="s-head"><h2>Get in touch</h2></div>
    <div class="contact-grid"><div><h3>Have a role or a project in mind?</h3><p>I’m always happy to talk about product design roles, design systems work and complex tools that need untangling.</p>
    <div class="s-actions"><a class="btn btn-solid" href="${MAILTO}">Email me <span class="arr">→</span></a><a class="btn btn-ghost" href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div></div>
    <div class="contact-side"><span>Based in Asheville, NC</span><a href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${MAILTO}">Email</a></div></div></section>`;

  function pageHome() {
    // bento order (3 columns): lg = 2x2, tall = 1x2; product and web/brand interleaved; 'ai' is the AI assistant card
    const BENTO = [['homefiniti', 'lg'], ['hhhunt', 'tall'], ['ai'], ['sterling-sewn-logo'], ['personas-journey-maps'], ['scentbridge', 'tall'], ['caps', 'lg'], ['pricing-tool', 'lg'], ['mensuits'], ['notification-panel'], ['sterling-sewn-labels'], ['figma-way-of-working'], ['date-range-picker']];
    return `
    <section class="wrap s-hero">
      <h1>Haley Cloyd</h1>
      <div class="s-hero-row">
      <div>
        <h2 class="s-sub">Senior product designer for B2B SaaS &amp; enterprise workflows</h2>
        <div class="s-intro"><p>9+ years shipping clear, usable products, from being the only designer at a startup to designing inside <b>Lowe’s</b> large product organization. Now I lead design for <b>Homefiniti</b> at Oneil Interactive.</p>
        <p>I pair <b>polished visual craft</b> from web, ecommerce and brand design with <b>research</b>, <b>systems thinking</b> and <b>AI-assisted workflows</b>.</p></div>
        <div class="s-actions"><a class="btn btn-solid" href="${MAILTO}">Email me</a><a class="btn btn-ghost" href="#about">About me <span class="arr">→</span></a></div>
      </div>
      ${chatHTML('home')}
      </div>
    </section>
    <section class="wrap s-sec" id="work-list">
      <div class="s-head"><h2>Work</h2><div class="pills" role="group" aria-label="Filter work">${[['all', 'All'], ['product-design', 'Product Design'], ['web-design', 'Web Design'], ['branding', 'Branding'], ['ux-research', 'Research']].map(([k, l], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div></div>
      <div class="s-work" id="work-grid">
        <div class="s-grid bento">${BENTO.map(([id, k]) => (id === 'ai' ? aiCardHTML() : cardHTML(id, '', '', k || ''))).join('')}</div>
      </div>
    </section>
    <section class="wrap s-sec"><div class="s-head"><h2>Testimonials</h2></div>
      <figure class="quote" style="margin-inline-end:0"><p>“Haley is creative, innovative, patient, and an outstanding design leader; she inspires and brings out the best in her teammates.”</p><figcaption class="who"><a href="https://www.linkedin.com/in/meadmccoy" target="_blank" rel="noopener noreferrer"><img class="ava" src="${IMG('meade-mccoy.webp')}" alt="" width="40" height="40" loading="lazy"><span><b style="font-weight:500">Meade McCoy <span class="arr" aria-hidden="true">↗</span></b><em>Digital Product Designer, Lowe’s</em></span><span class="sr-only"> (LinkedIn, opens in a new tab)</span></a></figcaption></figure></section>
    <section class="wrap s-sec"><div class="s-head"><h2>What I do</h2><a href="#about">More about me <span class="arr">→</span></a></div>
      <div class="svc">${SERVICES.map(([t, d, id]) => `<a href="#${id}"><span class="t">${esc(t)} <span class="arr">→</span></span><span class="d"><span>${d}</span><b>See it in ${esc(byId[id].title)} →</b></span></a>`).join('')}</div></section>
    ${contactHTML()}`;
  }

  const JOBS = [
    ['Senior Product Designer', 'Oneil Interactive', 'Mar 2026 – Now', 'Lead design for Homefiniti, a CRM that runs 150+ home builders’ websites and their listings.'],
    ['UX/UI Designer', 'Southbound Digital Marketing & Branding Solutions', 'Apr 2024 – Mar 2026', 'Designed and built 30+ Shopify sites, nearly all mobile-first, for client brands like MenSuits, ScentBridge, Giorgio Men’s Wear and WeddingSuits.com.'],
    ['Digital Product Designer', 'Lowe’s', 'Apr 2020 – Mar 2024', 'Sole designer for two internal merchandising tools used daily by thousands of employees, the Pricing Tool and CAPS.'],
    ['UX/UI Designer', 'Ecomdash', 'May 2017 – Apr 2020', 'Managed the marketing website, then started designing the product with its UX director in Figma. That’s how I moved from websites to software.'],
  ];
  const ABOUT_SKILLS = [
    ['Leadership & strategy', ['End-to-end design ownership', 'Product strategy', 'UX strategy', 'Roadmap prioritization', 'Design leadership', 'Cross-functional leadership', 'Stakeholder alignment', 'Workshop facilitation', 'Design critique', 'Mentoring & onboarding', 'Team training & change management', 'Design operations & workflow']],
    ['Product design', ['B2B SaaS', 'Enterprise software', 'Complex workflows', 'Data-dense interfaces', 'Analytics products & dashboards', 'Data visualization', 'Information architecture', 'Interaction design', 'Error states & edge cases', 'Ecommerce design', 'Mobile & responsive design', 'Accessibility (WCAG 2.2)', 'Content design & UX writing', 'Visual & brand design', 'Motion design']],
    ['AI', ['AI & LLM product design', 'Generative AI', 'AI-assisted design', 'AI prototyping with Claude Code']],
    ['Research', ['Research planning', 'User & stakeholder interviews', 'Contextual inquiry', 'Usability testing', 'UX audits', 'Journey mapping', 'Personas', 'Competitive analysis', 'A/B testing', 'Data-informed design']],
    ['Design systems', ['Enterprise design systems', 'Component libraries', 'Design tokens', 'Design-to-code parity', 'Documentation & governance', 'Design QA', 'Specifications & handoff']],
    ['Certifications', ['Google Analytics', 'Claude Code']],
  ];
  // Software on the About page: brand logos (assets/img/tools, from Simple Icons) or a letter mark where no logo is available.
  const SW_LOGO = (name, file) => ({ name, file });
  const SW_MARK = (name, mark, bg, fg) => ({ name, mark, bg, fg });
  const SOFTWARE = [
    ['Design', [SW_LOGO('Figma & FigJam', 'figma'), SW_LOGO('Sketch', 'sketch'), SW_MARK('Adobe XD', 'Xd', '#470137', '#FF61F6'), SW_MARK('Photoshop', 'Ps', '#001E36', '#31A8FF'), SW_MARK('Illustrator', 'Ai', '#330000', '#FF9A00'), SW_MARK('InDesign', 'Id', '#49021F', '#FF3366')]],
    ['AI', [SW_LOGO('Claude & Claude Code', 'claude'), SW_MARK('ChatGPT', 'GPT', '#111111', '#FFFFFF'), SW_LOGO('Figma Make', 'figma')]],
    ['Build & ship', [SW_LOGO('HTML', 'html5'), SW_LOGO('CSS', 'css'), SW_LOGO('GitHub', 'github'), SW_LOGO('Cloudflare', 'cloudflare'), SW_LOGO('Netlify', 'netlify'), SW_LOGO('Shopify', 'shopify'), SW_LOGO('WordPress', 'wordpress'), SW_LOGO('Squarespace', 'squarespace')]],
    ['Research', [SW_LOGO('Miro', 'miro'), SW_MARK('UserTesting', 'UT', '#111111', '#FFFFFF'), SW_LOGO('Hotjar', 'hotjar'), SW_LOGO('Google Analytics', 'googleanalytics')]],
    ['Collaboration', [SW_LOGO('Jira', 'jira'), SW_LOGO('Confluence', 'confluence'), SW_LOGO('ClickUp', 'clickup')]],
  ];
  const swChip = (t) => `<span class="sw">${t.file ? `<img src="${IMG('tools/' + t.file + '.svg')}" alt="" width="20" height="20">` : `<i aria-hidden="true" style="background:${t.bg};color:${t.fg}${t.mark.length > 2 ? ';font-size:7px' : ''}">${t.mark}</i>`}${esc(t.name)}</span>`;
  const split = (title, inner, extra = '') => `<section class="wrap split"><div><h2>${title}</h2>${extra}</div><div>${inner}</div></section>`;
  function pageAbout() {
    return `
    <section class="wrap ab-hero">
      <div class="ab-txt"><h1>Hi, I’m Haley. I design the tools people rely on to get their work done.</h1>
        <p>For more than nine years I’ve designed enterprise software and B2B SaaS products. At Lowe’s, I designed internal tools that thousands of employees use every day. Now I lead design for Homefiniti, the CRM that runs 150+ home builders’ websites and the listings they send to Zillow and Realtor.com.</p>
        <p>My favorite way to work is by staying close to the people who use what I design and the engineers who build it. I test early, verify often, and document every decision made.</p>
        <div class="s-actions" style="margin-top:0"><a class="btn btn-solid" href="${MAILTO}">Email me</a><a class="btn btn-ghost" href="#resume">View full resume <span class="arr">→</span></a></div></div>
      <img src="${IMG('haley-portrait-crop.webp')}" alt="Haley Cloyd">
    </section>
    <section class="wrap stats">${STATS.map((s) => `<div><b>${s.n}</b><span>${s.l}</span></div>`).join('')}</section>
    ${split('Experience', JOBS.map(([r, c, y, d]) => `<div class="row3"><span class="r"><b>${esc(r)}</b><span>${esc(c)}</span></span><span>${d}</span><span>${y}</span></div>`).join(''), '<a href="#resume">Full resume <span class="arr">→</span></a>')}
    ${split('Skills', ABOUT_SKILLS.map(([h, items]) => `<div class="skrow"><b>${h}</b><div class="tags">${items.map((i) => `<span>${esc(i)}</span>`).join('')}</div></div>`).join(''))}
    ${split('Software', SOFTWARE.map(([h, items]) => `<div class="skrow"><b>${h}</b><div class="tags sw-tags">${items.map(swChip).join('')}</div></div>`).join(''))}
    ${split('Education', `<div class="row3"><span class="r"><img class="edu-logo" src="${IMG('logos/usc-horizontal.png')}" alt="${RESUME.education.school}" width="240" height="48"><span>${RESUME.education.where}</span></span><span>${RESUME.education.degree}</span><span>${RESUME.education.year}</span></div>`)}
    ${contactHTML()}`;
  }

  function pageResume() {
    const R = RESUME;
    const jobs = R.jobs.map((j) => `<div class="job"><div><b>${esc(j.role)}</b><span class="where">${esc(j.co)}${j.where ? ' · ' + esc(j.where) : ''}</span><ul>${j.points.map((p) => `<li>${p}</li>`).join('')}</ul></div><span class="when">${j.dates}</span></div>`).join('');
    const e = R.education;
    return `
    <section class="wrap rs-hero"><div><span class="crumb"><a href="#about">About</a> / Resume</span><h1>Resume</h1><p>Haley Cloyd · Senior Product Designer · Asheville, NC</p></div>
      <div class="s-actions"><a class="btn btn-solid" href="${MAILTO}">Email me</a><a class="btn btn-ghost" href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div></section>
    ${split('Experience', jobs)}
    ${split('Education', `<div class="job"><div><b>${e.school}</b><span class="where">${e.degree} · ${e.where}</span></div><span class="when">${e.year}</span></div>`)}
    ${split('Skills &amp; tools', R.skills.map(([k, v]) => `<div class="skline"><b>${k}</b><span>${v}</span></div>`).join(''))}
    ${contactHTML()}`;
  }

  const catLabel = (w) => (w.group ? GROUPS[w.group].title : CATEGORIES[w.cat].plain.replace(' & Graphic Design', ''));
  // case study heroes that use their own wide image instead of the card's
  const HERO_IMG = { 'sterling-sewn-logo': ['thumbs/sterling-sewn-logo-hero.webp', 'm-fill'], 'sterling-sewn-labels': ['thumbs/sterling-sewn-labels.webp', 'm-contain'] };
  const heroHTML = (id) => (HERO_IMG[id] ? `<div class="media ${HERO_IMG[id][1]}" style="background:${THUMB[id][2]}"><img src="${IMG(HERO_IMG[id][0])}" alt=""></div>` : mediaHTML(id, '', true));
  function pageCase(w) {
    const i = WORK.indexOf(w); const nx = WORK[(i + 1) % WORK.length];
    return `
    <section class="wrap cs-top"><span class="crumb"><a href="#work">Work</a> / ${esc(catLabel(w))}</span>
      <h1>${esc(w.title)}</h1><p class="cs-kick">${w.kicker}</p>
      <dl class="cs-meta">${w.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <div class="cs-cover-s">${heroHTML(w.id)}</div></section>
    <div class="wrap cs-body2">
      <nav class="toc" aria-label="On this page"><span class="label">On this page</span><div id="toc"></div></nav>
      <article class="prose" id="prose">${w.body}</article>
    </div>
    <div class="wrap"><a class="next2" href="#${nx.id}"><span><small>Next case study</small><b>${esc(nx.title)} <span class="arr">→</span></b></span><span>${nx.client} · ${nx.year}</span></a></div>
    ${contactHTML()}`;
  }

  function pageAI() {
    const rules = [['Answers only from my material.', 'My resume, published case studies and the notes I wrote for it are the only sources it can use.'], ['Says when it doesn’t know.', 'Instead of guessing, it invites people to set up a call with me.'], ['Nothing confidential.', 'Only content that’s already public on this site goes in.'], ['Limits built in.', 'Short questions, a daily cap per visitor and a monthly spending limit.']];
    return `
    <section class="wrap cs-top"><span class="crumb"><a href="#work">Work</a> / AI <span class="tag-ai" style="margin-left:6px">NEW · AI</span></span>
      <h1>Portfolio AI Assistant</h1><p class="cs-kick">Designing and building an AI version of me that answers questions about my work, so recruiters and hiring managers can ask me directly instead of reading every case study.</p>
      <dl class="cs-meta">${[['Role', 'Designer and builder'], ['Tools', 'Claude API, Cloudflare, GitHub, Figma'], ['Timeline', '2026'], ['Status', 'In progress']].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <div class="cs-cover-s"><div class="ai-cover">${chatHTML('case')}</div></div></section>
    <div class="wrap cs-body2">
      <nav class="toc" aria-label="On this page"><span class="label">On this page</span><div id="toc"></div></nav>
      <article class="prose" id="prose">
        <h2>Overview</h2><p>I designed the conversation, the interface and every state, then built it on my own portfolio with the Claude API and a Cloudflare Pages Function.</p>
        <h2>The problem</h2><p>Portfolios are long and recruiters are short on time. The questions they actually have, like what I did at Lowe’s or how I work with engineers, are spread across a resume and twelve case studies, and some aren’t written down anywhere.</p>
        <h2>Designing the conversation</h2><p>It should feel like asking me, not a search box. Answers are in first person, short, and in my voice, with my photo beside them. Suggested questions show what people can ask, so nobody faces a blank box, and answers link to the case study they came from.</p>
        <h2>Notes written for the chat</h2><p>A resume can’t answer how I like to work or what I care about. So I wrote a separate set of notes just for the assistant: how I start projects, how I work with engineers, how I lead and what I’m proud of. That’s what lets it answer like me.</p>
        <h2>Guardrails</h2><ul class="rules">${rules.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
        <h2>Every state, designed</h2><p>An AI feature has more states than a normal form. I designed each one, from thinking and streaming to the moments it can’t help.</p><div class="states-grid">${AI_STATES()}</div>
        <h2>How it works</h2><div class="diagram"><div><b>Your question</b><span>Typed in the chat on my site, or a suggested question</span></div><i>→</i><div><b>Cloudflare Function</b><span>Holds the API key, limits questions, adds my resume, case studies and notes</span></div><i>→</i><div><b>Claude</b><span>Answers as me, only from that material</span></div></div>
        <h2>Prototype first</h2><p>Before connecting a model, I built a clickable prototype with pre-written answers to test the tone, the suggested questions and every state for free.</p>
        <h2>Results</h2><div class="todo">To write after launch: what people ask most, what changed after testing, and what I learned designing for AI.</div>
      </article>
    </div>
    <div class="wrap"><a class="next2" href="#homefiniti"><span><small>Next case study</small><b>Homefiniti App <span class="arr">→</span></b></span><span>Oneil Interactive · 2026</span></a></div>
    ${contactHTML()}`;
  }

  /* ---------- router ---------- */
  let cleanup = [];
  const LEGACY = new Set(['portfolio', 'product-design', 'web-design', 'branding', 'applications', 'component-design', 'ux-research', 'contact']);
  // Pages have real addresses (/homefiniti, /about) so analytics and search engines see each one.
  // Old #links (#homefiniti) still work: they're converted to the real address.
  const ROUTES = new Set(['home', 'main', 'work', 'about', 'resume', 'ai-assistant', ...LEGACY, ...WORK.map((w) => w.id)]);
  const pathFor = (id) => (id === 'home' ? '/' : '/' + id);
  const routeOf = (href) => {
    if (!href) return null;
    if (href.startsWith('#')) { const id = href.slice(1) || 'home'; return ROUTES.has(id) ? id : null; }
    try { const u = new URL(href, location.href); if (u.origin !== location.origin) return null; const id = u.pathname.replace(/^\/|\/$/g, '') || 'home'; return ROUTES.has(id) ? id : null; } catch (e) { return null; }
  };
  const linkify = (root) => root.querySelectorAll('a[href^="#"]').forEach((a) => { const id = routeOf(a.getAttribute('href')); if (id) a.setAttribute('href', pathFor(id)); });
  function go(id) { if (location.pathname !== pathFor(id) || location.hash) history.pushState(null, '', pathFor(id)); route(); }
  function currentId() {
    const h = location.hash.slice(1);
    if (h && ROUTES.has(h)) { history.replaceState(null, '', pathFor(h)); return h; }
    return location.pathname.replace(/^\/|\/$/g, '') || 'home';
  }
  function route() {
    const id = currentId();
    let html, title = '', nav = '', scrollTo = null;
    if (id === 'home' || id === 'main') { html = pageHome(); nav = 'home'; }
    else if (id === 'work' || LEGACY.has(id)) { html = pageHome(); nav = 'work'; scrollTo = '#work-list'; }
    else if (id === 'about') { html = pageAbout(); nav = 'about'; title = 'About'; }
    else if (id === 'resume') { html = pageResume(); nav = 'about'; title = 'Resume'; }
    else if (id === 'ai-assistant') { html = pageAI(); nav = 'work'; title = 'Portfolio AI Assistant'; }
    else if (byId[id]) { html = pageCase(byId[id]); nav = 'work'; title = byId[id].title; }
    else { html = pageHome(); nav = 'home'; }
    cleanup.forEach((f) => f()); cleanup = [];
    main.innerHTML = html;
    linkify(document);
    main.classList.remove('page-in'); void main.offsetWidth; main.classList.add('page-in');
    document.title = title ? `${title} · Haley Cloyd` : 'Haley Cloyd · Senior Product Designer';
    $$('[data-nav]').forEach((a) => { if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const menu = $('#s-menu'); if (menu) { menu.classList.remove('open'); $('#menu-btn').setAttribute('aria-expanded', 'false'); }
    if (scrollTo) requestAnimationFrame(() => { const t = $(scrollTo); if (t) t.scrollIntoView({ behavior: 'auto', block: 'start' }); });
    else window.scrollTo(0, 0);
    enhance();
    $$('.chat-mount', main).forEach((el) => { if (window.mountChat) cleanup.push(window.mountChat(el)); });
    // work filters
    const pills = $$('.pills button', main);
    const bento = $('#work-grid .bento', main);
    // Bento packing: every card keeps its designed size (lg 2x2, tall 1x2) unless that would leave a hole
    // above the last row once a filter hides other cards. Then the last big card shrinks to 1x1, one at a time,
    // until the grid packs from the top. Only the 3-column layout needs this; smaller screens don't use 2-row tiles.
    const packBento = () => {
      if (!bento) return;
      const cards = $$('.card', bento);
      cards.forEach((c) => { if (c.dataset.size === undefined) c.dataset.size = c.classList.contains('lg') ? 'lg' : c.classList.contains('tall') ? 'tall' : ''; });
      const vis = cards.filter((c) => !c.hidden);
      const size = new Map(vis.map((c) => [c, c.dataset.size]));
      const cols = getComputedStyle(bento).gridTemplateColumns.split(' ').length;
      const holes = () => {
        const grid = []; const free = (r, c) => !(grid[r] && grid[r][c]);
        let last = 0;
        for (const c of vis) {
          const s = size.get(c), w = s === 'lg' ? 2 : 1, h = s ? 2 : 1;
          for (let r = 0, done = false; !done; r++) for (let x = 0; x + w <= cols && !done; x++) {
            let ok = true; for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) if (!free(r + i, x + j)) ok = false;
            if (ok) { for (let i = 0; i < h; i++) { grid[r + i] = grid[r + i] || []; for (let j = 0; j < w; j++) grid[r + i][x + j] = 1; } last = Math.max(last, r + h - 1); done = true; }
          }
        }
        for (let r = 0; r < last; r++) for (let x = 0; x < cols; x++) if (free(r, x)) return true;
        // last row: empty cells are fine only after the final card, not under a 2-row tile's neighbour
        return false;
      };
      if (cols === 3) {
        const big = vis.filter((c) => size.get(c));
        while (holes() && big.length) size.set(big.pop(), '');
      }
      cards.forEach((c) => { const s = c.hidden ? c.dataset.size : size.get(c); c.classList.toggle('lg', s === 'lg'); c.classList.toggle('tall', s === 'tall'); });
    };
    pills.forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.f;
      pills.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $$('#work-grid .card', main).forEach((c) => { c.hidden = !c.dataset.k.split(' ').includes(k); });
      const g = $('#work-grid .s-grid', main); if (g) g.hidden = !$$('.card:not([hidden])', g).length;
      $('#work-list', main).hidden = false;
      packBento();
      if (!reduce) $$('#work-grid .card:not([hidden])', main).forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 40, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
    }));
    if (bento) { packBento(); addEventListener('resize', packBento); cleanup.push(() => removeEventListener('resize', packBento)); }
  }

  /* ---------- enhancements per page ---------- */
  function enhance() {
    // rail buttons
    const rail = $('#rail');
    $$('[data-rail]').forEach((b) => b.addEventListener('click', () => rail.scrollBy({ left: Number(b.dataset.rail) * rail.clientWidth * 0.7, behavior: reduce ? 'auto' : 'smooth' })));

    // wordmark drift
    const wm = $('#wordmark');
    if (wm && !reduce) {
      const onS = () => { wm.style.transform = `translate3d(${-window.scrollY * 0.35}px,0,0)`; };
      addEventListener('scroll', onS, { passive: true }); onS();
      cleanup.push(() => removeEventListener('scroll', onS));
    }

    // portfolio floating preview
    const pv = $('#preview');
    if (pv) {
      let x = 0, y = 0, tx = 0, ty = 0, raf;
      const loop = () => { x += (tx - x) * 0.18; y += (ty - y) * 0.18; pv.style.left = x + 'px'; pv.style.top = y + 'px'; raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      const mv = (e) => { tx = e.clientX + 170; ty = e.clientY; };
      addEventListener('pointermove', mv);
      $$('[data-prev]').forEach((a) => {
        a.addEventListener('pointerenter', () => { pv.innerHTML = coverHTML(byId[a.dataset.prev], { eager: true }); pv.classList.add('on'); });
        a.addEventListener('pointerleave', () => pv.classList.remove('on'));
      });
      cleanup.push(() => { cancelAnimationFrame(raf); removeEventListener('pointermove', mv); });
    }

    // case-study table of contents
    const toc = $('#toc'), prose = $('#prose');
    if (toc && prose) {
      const hs = $$('h2', prose);
      hs.forEach((h, i) => { h.id = 'sec-' + i; });
      toc.innerHTML = hs.map((h, i) => `<a href="#sec-${i}" data-sec="${i}">${h.textContent}</a>`).join('');
      $$('a', toc).forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); hs[a.dataset.sec].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }));
      const io = new IntersectionObserver((ents) => {
        ents.forEach((en) => { if (en.isIntersecting) { $$('a', toc).forEach((a) => a.classList.toggle('on', a.dataset.sec === en.target.id.slice(4))); } });
      }, { rootMargin: '-20% 0px -70% 0px' });
      hs.forEach((h) => io.observe(h));
      cleanup.push(() => io.disconnect());
    }

    // mail form + copy buttons
    const f = $('#mail-form');
    if (f) {
      const send = $('#mf-send');
      const upd = () => {
        const s = $('#mf-subj').value.trim(), m = $('#mf-msg').value.trim(), fr = $('#mf-from').value.trim();
        const body = m + (fr ? `\n\n— ${fr}` : '');
        send.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(s || 'Hello from your portfolio')}&body=${encodeURIComponent(body)}`;
      };
      f.addEventListener('input', upd); upd();
      f.addEventListener('submit', (e) => e.preventDefault());
    }
    $$('[data-copy]').forEach((b) => b.addEventListener('click', () => {
      const done = () => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy'; }, 1800); };
      const fallback = () => { const r = document.createRange(); r.selectNodeContents($('#addr')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected'; };
      try { navigator.clipboard.writeText(b.dataset.copy).then(done, fallback); } catch (e) { fallback(); }
    }));

    // featured carousel arrows
    const car = $('#fc-car');
    if (car) $$('[data-car]').forEach((bt) => bt.addEventListener('click', () => {
      const step = (car.querySelector('.fcard') || car).getBoundingClientRect().width + 24;
      car.scrollBy({ left: Number(bt.dataset.car) * step, behavior: reduce ? 'auto' : 'smooth' });
    }));

    // homepage and cover browser frames: the page inside only scrolls while it is on screen
    const was = $$('.web-anim', main);
    if (was.length && !reduce) {
      const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('wa-play', e.isIntersecting)), { threshold: 0.3 });
      was.forEach((m) => io.observe(m));
      cleanup.push(() => io.disconnect());
    }

    // HHHunt: fixed-size design pieces scale to the column, and their animations only run while on screen
    const dzs = $$('.dz', main);
    if (dzs.length) {
      const fitDz = (w) => { const inn = w.firstElementChild; inn.style.transform = 'scale(' + (w.clientWidth / +inn.dataset.w) + ')'; };
      const ro = new ResizeObserver((es) => es.forEach((e) => fitDz(e.target)));
      dzs.forEach((w) => { fitDz(w); ro.observe(w); });
      cleanup.push(() => ro.disconnect());
    }
    const hhs = $$('.hh-anim', main);
    if (hhs.length && !reduce) {
      const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('hh-play', e.isIntersecting)), { threshold: 0.3 });
      hhs.forEach((m) => io.observe(m));
      cleanup.push(() => io.disconnect());
    }

    // animated dashboard covers
    $$('.hfa', main).forEach((el) => cleanup.push(mountHfa(el)));
    $$('.hfk', main).forEach((el) => cleanup.push(mountHfk(el)));
    $$('.hft', main).forEach((el) => cleanup.push(mountHft(el)));
    $$('.va', main).forEach((el) => cleanup.push(mountVa(el)));

    // case studies: figures rise into view as they scroll in
    const figs = $$('.prose figure, .prose .demo-block', main);
    if (figs.length && !reduce) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove('rv-pre'); io.unobserve(e.target); } }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
      figs.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight * 0.9) { el.classList.add('rv', 'rv-pre'); io.observe(el); } });
      cleanup.push(() => io.disconnect());
    }

    // website case studies: long page designs scroll on their own inside a browser or phone frame
    const tall = $$('.prose .fig-scroll .fig-media, .prose .fig-phone .fig-media', main);
    if (tall.length && !reduce) {
      const play = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('as-play', e.isIntersecting)), { threshold: 0.1 });
      tall.forEach((m) => {
        const img = m.querySelector('img');
        m.classList.add('autoscroll', m.closest('.fig-phone') ? 'as-phone' : 'as-browser');
        if (m.classList.contains('as-browser')) m.insertAdjacentHTML('afterbegin', '<div class="as-bar" aria-hidden="true"><i></i><i></i><i></i></div>');
        img.insertAdjacentHTML('beforebegin', '<div class="as-view"></div>');
        const view = m.querySelector('.as-view');
        view.appendChild(img);
        img.loading = 'eager';
        const set = () => {
          const d = Math.max(0, img.offsetHeight - view.clientHeight);
          img.style.setProperty('--end', -d + 'px');
          img.style.animationDuration = Math.max(10, (2 * d) / 90 / 0.8) + 's';
        };
        if (img.complete) set(); else img.addEventListener('load', set);
        const ro = new ResizeObserver(set); ro.observe(view);
        play.observe(m);
        cleanup.push(() => ro.disconnect());
      });
      cleanup.push(() => play.disconnect());
      // side-by-side pairs take turns: the left one scrolls down and back, then the right one, and so on
      $$('.prose .fig-pair', main).forEach((pair) => {
        const ms = $$('.autoscroll', pair);
        if (ms.length < 2) return;
        ms.forEach((m, i) => {
          m.classList.add('as-seq');
          if (i === 0) m.classList.add('as-go');
          m.querySelector('img').addEventListener('animationend', () => {
            const next = ms[(i + 1) % ms.length];
            m.classList.remove('as-go');
            void next.offsetWidth;
            next.classList.add('as-go');
          });
        });
      });
    }

    // home grid: one card animates at a time, in order, each overlapping the next a little.
    // Cards start in their finished state; the live one replays its entrance and runs its loop.
    const seqGrid = $('#work-grid .bento', main);
    if (seqGrid && !reduce) {
      seqGrid.classList.add('bento-seq');
      const cards = $$('.card', seqGrid).filter((c) => c.querySelector('.media.cv, .web-anim'));
      const settle = (m, replay) => { m.classList.add('cv-reset'); if (replay) m.classList.remove('cv-in'); else m.classList.add('cv-in'); void m.offsetWidth; m.classList.remove('cv-reset'); if (replay) m.classList.add('cv-in'); };
      cards.forEach((c) => { const m = c.querySelector('.media.cv'); if (m) settle(m, false); });
      const vis = new Set();
      const sio = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target))), { threshold: 0.4 });
      cards.forEach((c) => sio.observe(c));
      let cur = null; let tNext; let tOff;
      const step = () => {
        const list = cards.filter((c) => vis.has(c) && !c.hidden);
        if (!list.length) { tNext = setTimeout(step, 600); return; }
        const prev = cur;
        cur = list[(list.indexOf(prev) + 1) % list.length];
        if (cur !== prev) {
          cur.classList.add('is-live');
          const m = cur.querySelector('.media.cv'); if (m) settle(m, true);
          if (prev) tOff = setTimeout(() => prev.classList.remove('is-live'), 900);
        }
        tNext = setTimeout(step, 5200);
      };
      step();
      cleanup.push(() => { clearTimeout(tNext); clearTimeout(tOff); sio.disconnect(); });
    }

    // product covers: scale each fixed-size stage to its card, then play the entrance when it scrolls into view
    const cvs = $$('.media.cv', main);
    if (cvs.length) {
      const fit = (m) => {
        const st = m.firstElementChild; if (!st) return;
        const W = +st.dataset.w, H = +st.dataset.h, w = m.clientWidth, h = m.clientHeight;
        const k = Math.min(w / W, h / H);
        // Center the drawn screens (not the whole stage) in the card. If they're taller than the card, keep the stage centered so the screen bleeds off the bottom.
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const el of st.children) { x0 = Math.min(x0, el.offsetLeft); y0 = Math.min(y0, el.offsetTop); x1 = Math.max(x1, el.offsetLeft + el.offsetWidth); y1 = Math.max(y1, el.offsetTop + el.offsetHeight); }
        const fits = isFinite(x0) && (y1 - y0) * k <= h && (x1 - x0) * k <= w;
        const tx = fits ? (w - (x1 - x0) * k) / 2 - x0 * k : (w - W * k) / 2;
        const ty = fits ? (h - (y1 - y0) * k) / 2 - y0 * k : (h - H * k) / 2;
        st.style.transform = `translate(${tx}px, ${ty}px) scale(${k})`;
        m.style.background = st.style.background;
      };
      const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target)));
      cvs.forEach((m) => { fit(m); ro.observe(m); });
      cleanup.push(() => ro.disconnect());
      if (reduce) cvs.forEach((m) => m.classList.add('cv-in'));
      else {
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('cv-in'); io.unobserve(e.target); } }), { threshold: 0.3 });
        cvs.forEach((m) => io.observe(m));
        cleanup.push(() => io.disconnect());
      }
    }

    // demos
    if ($('#drp-demo')) mountDatePicker($('#drp-demo'));
    if ($('#notif-demo')) cleanup.push(mountNotifications($('#notif-demo')));

    // hero name fills the width
    const hn = $('#hero-name');
    if (hn) {
      const fitName = () => { hn.style.fontSize = '100px'; const par = hn.parentElement, cs = getComputedStyle(par); const w = par.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); const share = innerWidth > 700 ? 0.7 : 0.99; hn.style.fontSize = Math.floor(100 * w * share / hn.getBoundingClientRect().width) + 'px'; };
      fitName(); document.fonts && document.fonts.ready.then(fitName);
      addEventListener('resize', fitName); cleanup.push(() => removeEventListener('resize', fitName));
    }

    // case studies: filters over an editorial grid
    const idx = $('#idx');
    if (idx) {
      const applyFilter = (k) => {
        idx.dataset.filter = k;
        idx.classList.toggle('filtered', k !== 'all');
        $$('[data-f]', idx).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === k)));
        $$('.wcard', idx).forEach((c) => c.classList.toggle('is-out', !c.dataset.k.split(' ').includes(k)));
      };
      $$('[data-f]', idx).forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.f)));
      applyFilter(idx.dataset.filter);

    }

  }

  /* ---------- date range picker demo ---------- */
  function mountDatePicker(root) {
    const D = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
    const same = (a, b) => a && b && a.getTime() === b.getTime();
    const today = D(new Date());
    const sun = add(today, -today.getDay());
    const PRE = [
      ['today', 'Today', () => [today, today]],
      ['tomorrow', 'Tomorrow', () => [add(today, 1), add(today, 1)]],
      ['last-week', 'Last Week', () => [add(sun, -7), add(sun, -1)]],
      ['current-week', 'Current Week', () => [sun, add(sun, 6)]],
      ['next-week', 'Next Week', () => [add(sun, 7), add(sun, 13)]],
      ['custom', 'Custom', null],
    ];
    const st = { preset: 'next-week', start: add(sun, 7), end: add(sun, 13), hover: null, view: new Date(add(sun, 7).getFullYear(), add(sun, 7).getMonth(), 1) };
    const fmt = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    function render() {
      const y = st.view.getFullYear(), m = st.view.getMonth();
      const first = new Date(y, m, 1); const gridStart = add(first, -first.getDay());
      const lo = st.start, hi = st.end || (st.start && st.hover ? st.hover : null);
      const [a, b] = lo && hi ? (lo <= hi ? [lo, hi] : [hi, lo]) : [lo, lo];
      let cells = '';
      for (let i = 0; i < 42; i++) {
        const d = add(gridStart, i); const cls = [];
        if (d.getMonth() !== m) cls.push('out');
        if (same(d, today)) cls.push('today');
        if (a && b && d > a && d < b) cls.push(st.end ? 'in' : 'hov');
        if (same(d, st.start) || same(d, st.end)) cls.push('edge');
        cells += `<button type="button" class="${cls.join(' ')}" data-d="${d.getTime()}" aria-label="${fmt(d)}" aria-pressed="${same(d, st.start) || same(d, st.end)}">${d.getDate()}</button>`;
      }
      const n = st.start && st.end ? Math.round((Math.max(st.start, st.end) - Math.min(st.start, st.end)) / 864e5) + 1 : st.start ? 1 : 0;
      const range = st.start ? (st.end && !same(st.start, st.end) ? `${fmt(new Date(Math.min(st.start, st.end)))} – ${fmt(new Date(Math.max(st.start, st.end)))}` : fmt(st.start)) : 'Pick a preset or a start date';
      root.innerHTML = `<div class="demo-ui drp" role="group" aria-label="Date range picker demo">
        <div class="drp-presets">${PRE.map(([k, l]) => `<button type="button" data-p="${k}" aria-pressed="${st.preset === k}">${l}</button>`).join('')}</div>
        <div class="drp-cal"><div class="drp-top"><button type="button" data-nav="-1" aria-label="Previous month">‹</button><b>${first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</b><button type="button" data-nav="1" aria-label="Next month">›</button></div>
          <div class="drp-grid">${['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((x) => `<span class="dow">${x}</span>`).join('')}${cells}</div></div>
        <div class="drp-foot"><span><span class="drp-count">${n} ${n === 1 ? 'Day' : 'Days'} Selected</span><br><span class="drp-range">${range}</span></span>
          <button type="button" class="btn ghost" data-clear style="padding:8px 12px">Clear</button></div></div>`;
    }
    root.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.p) {
        const p = PRE.find((x) => x[0] === t.dataset.p); st.preset = p[0];
        if (p[2]) { [st.start, st.end] = p[2](); st.view = new Date(st.start.getFullYear(), st.start.getMonth(), 1); }
        else { st.start = st.end = null; }
      } else if (t.dataset.nav) { st.view = new Date(st.view.getFullYear(), st.view.getMonth() + Number(t.dataset.nav), 1); }
      else if (t.dataset.d) {
        const d = new Date(Number(t.dataset.d)); st.preset = 'custom';
        if (!st.start || st.end) { st.start = d; st.end = null; }
        else if (d < st.start) { st.end = st.start; st.start = d; }
        else st.end = d;
      } else if (t.hasAttribute('data-clear')) { st.start = st.end = null; st.preset = 'custom'; }
      render();
      const again = root.querySelector(t.dataset.d ? `[data-d="${t.dataset.d}"]` : t.dataset.p ? `[data-p="${t.dataset.p}"]` : t.dataset.nav ? `[data-nav="${t.dataset.nav}"]` : '[data-clear]');
      if (again) again.focus();
    });
    root.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-d]');
      if (!t || !st.start || st.end) return;
      const h = Number(t.dataset.d);
      if (st.hover && st.hover.getTime() === h) return;
      st.hover = new Date(h);
      // Only repaint the highlight. Rebuilding the grid here replaced the day under the pointer,
      // which fired pointerover again and swallowed the click on the end date.
      const lo = Math.min(st.start.getTime(), h), hi = Math.max(st.start.getTime(), h);
      root.querySelectorAll('.drp-grid [data-d]').forEach((c) => { const v = Number(c.dataset.d); c.classList.toggle('hov', v > lo && v < hi); });
    });
    render();
  }

  /* ---------- notification panel demo ---------- */
  function mountNotifications(root) {
    const seed = () => [
      { id: 1, day: 'Today', kind: 'proc', title: 'Export processing', msg: 'Price_Changes_Batch_0412.xlsx is exporting.', pct: 8, unread: true, time: 'Just now', file: 'Price_Changes_Batch_0412.xlsx' },
      { id: 2, day: 'Today', kind: 'err', title: 'Processing error', msg: 'Zone_Update_0411.csv couldn’t be processed. Nothing was changed.', unread: true, time: '12 min ago', file: 'Zone_Update_0411.csv' },
      { id: 3, day: 'Yesterday', kind: 'done', title: 'File ready to download', msg: 'Price_Test_Results_0410.xlsx is ready.', unread: false, time: 'Yesterday, 4:12 PM', file: 'Price_Test_Results_0410.xlsx' },
    ];
    let items = seed(), tab = 'all', timer = null;
    const tick = () => {
      let moving = false;
      items.forEach((n) => {
        if (n.kind !== 'proc') return; moving = true;
        n.pct = Math.min(100, n.pct + 3 + Math.random() * 4);
        if (n.pct >= 100) { n.kind = 'done'; n.unread = true; n.time = 'Just now'; n.title = n.retry ? 'Retry successful' : 'File ready to download'; n.msg = `${n.file} is ready.`; }
      });
      render(); if (!moving) stop();
    };
    const start = () => { if (!timer && !reduce) timer = setInterval(tick, 350); if (reduce) { items.forEach((n) => { if (n.kind === 'proc') n.pct = 99.9; }); tick(); } };
    const stop = () => { clearInterval(timer); timer = null; };
    function itemHTML(n) {
      const left = Math.max(1, Math.round((100 - n.pct) / 12));
      let extra = '';
      if (n.kind === 'proc') extra = `<div class="np-bar" role="progressbar" aria-valuenow="${Math.round(n.pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="${n.file}"><i style="width:${n.pct}%"></i></div><span class="np-time">${Math.round(n.pct)}% · About ${left} sec left</span>`;
      if (n.kind === 'err') extra = `<button type="button" class="np-act" data-retry="${n.id}">Retry</button>`;
      if (n.kind === 'done') extra = n.downloaded ? `<button type="button" class="np-act done" disabled>✓ Downloaded · view details</button>` : `<button type="button" class="np-act" data-dl="${n.id}">Download</button>`;
      return `<div class="np-item ${n.unread ? 'unread' : ''} ${n.kind === 'err' ? 'err' : ''}"><span class="np-dot" aria-label="${n.unread ? 'Unread' : 'Read'}"></span>
        <div><h4>${n.title}</h4><p>${n.msg}</p>${n.kind !== 'proc' ? `<span class="np-time">${n.time}</span>` : ''}${extra}</div>
        <div class="np-menu"><button type="button" data-read="${n.id}">${n.unread ? 'Mark read' : 'Mark unread'}</button><button type="button" data-dismiss="${n.id}">Dismiss</button></div></div>`;
    }
    function render() {
      const list = items.filter((n) => tab === 'all' || n.unread);
      const unread = items.filter((n) => n.unread).length;
      const days = [...new Set(list.map((n) => n.day))];
      const body = list.length
        ? days.map((d) => `<div class="np-day">${d}</div>` + list.filter((n) => n.day === d).map(itemHTML).join('')).join('')
        : `<div class="np-empty"><b>No notifications to display</b><span>Notifications are stored for up to 30 days.</span></div>`;
      root.innerHTML = `<div class="demo-ui" role="region" aria-label="Notification panel demo">
        <div class="np-head"><b>Notifications</b><div class="np-tabs"><button type="button" data-tab="unread" aria-pressed="${tab === 'unread'}">Unread (${unread})</button><button type="button" data-tab="all" aria-pressed="${tab === 'all'}">All</button></div></div>
        <div class="np-sub"><span>${items.length} total</span>${items.length ? `<button type="button" data-all="${unread ? 'read' : 'unread'}">Mark all as ${unread ? 'read' : 'unread'}</button>` : ''}</div>
        <div aria-live="polite">${body}</div>
        <div class="np-foot"><span>Stored for up to 30 days</span><button type="button" data-reset>Reset demo</button></div></div>`;
    }
    root.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      const get = (k) => items.find((n) => n.id === Number(t.dataset[k]));
      if (t.dataset.tab) tab = t.dataset.tab;
      else if (t.dataset.retry) { const n = get('retry'); Object.assign(n, { kind: 'proc', title: 'Retry in progress', msg: `Processing ${n.file} again.`, pct: 0, retry: true }); start(); }
      else if (t.dataset.dl) { const n = get('dl'); n.downloaded = true; n.unread = false; }
      else if (t.dataset.read) { const n = get('read'); n.unread = !n.unread; }
      else if (t.dataset.dismiss) items = items.filter((n) => n.id !== Number(t.dataset.dismiss));
      else if (t.dataset.all) items.forEach((n) => { n.unread = t.dataset.all === 'unread'; });
      else if (t.hasAttribute('data-reset')) { items = seed(); tab = 'all'; start(); }
      render();
    });
    render();
    const seen = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { seen.disconnect(); start(); } }, { threshold: 0.3 });
    seen.observe(root);
    return () => { seen.disconnect(); stop(); };
  }

  /* ---------- global: nav + phone menu ---------- */
  const nav = $('.s-nav'); let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 8);
    nav.classList.toggle('is-hidden', y > 240 && y > lastY + 4 && !$('#s-menu').classList.contains('open'));
    if (y < lastY - 4) nav.classList.remove('is-hidden');
    lastY = y;
  }, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
  const mb = $('#menu-btn'), menu = $('#s-menu');
  mb.addEventListener('click', () => { const open = !menu.classList.contains('open'); menu.classList.toggle('open', open); mb.setAttribute('aria-expanded', String(open)); });
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    const id = routeOf(a.getAttribute('href'));
    if (!id) return;
    e.preventDefault();
    go(id);
  });
  addEventListener('popstate', route);
  addEventListener('hashchange', () => { if (ROUTES.has(location.hash.slice(1))) route(); });
  route();
})();
