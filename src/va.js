/* Vague animated illustrations (no real data, no product screens). VA[id]() returns stage markup. */
const VA = (() => {
  const bar = (w, cls = '') => `<div class="va-bar ${cls}" style="width:${w}"></div>`;
  const appbar = `<div class="va-appbar"><span class="va-dot"></span><div class="va-bar" style="width:120px"></div><span class="va-sp"></span><div class="va-bar" style="width:60px"></div><span class="va-av"></span></div>`;
  const appbarOneil = `<div class="va-appbar va-appbar-light"><span class="va-mark"></span><div class="va-bar" style="width:110px"></div><span class="va-sp"></span><div class="va-bar" style="width:60px"></div><span class="va-av"></span></div>`;
  const head = (left, right = '') => `<div class="va-head"><div class="va-row">${left}</div><div class="va-row">${right}</div></div>`;
  return {
    caps: () => `<div class="va-win"><div class="va-appbar"><img class="va-caps-logo" src="${IMG('caps-logo-white.svg')}" alt=""><span class="va-sp"></span><div class="va-bar" style="width:60px"></div><span class="va-av"></span></div>
      ${head(`${bar('160px', 't')}`, `<span class="va-btn ghost">Compare</span><span class="va-btn">Publish</span>`)}
      <div class="va-caps">
        <div class="va-vers">
          <span class="va-s">Workbook</span>
          ${['Version A', 'Version B', 'Version C'].map((v) => `<div class="va-ver"><i></i><div><span class="va-t" style="font-size:12px">${v}</span>${bar('70%')}</div></div>`).join('')}
        </div>
        <div class="va-arrow"></div>
        <div class="va-final"><span class="va-t">Final plan</span>${bar('85%')}${bar('60%', 'd')}${bar('72%')}<span class="va-pill ok">Published</span></div>
      </div>
      <div class="va-table">
        ${[0, 1, 2, 3].map((i) => `<div class="va-tr ${i === 1 ? 'hl' : ''}">${bar('80%', 'd')}${bar('60%')}${bar('70%')}${bar('50%')}${bar('40%')}</div>`).join('')}
      </div>
    </div>`,

    'pricing-tool': () => `<div class="va-win"><div class="va-appbar"><img class="va-caps-logo" src="${IMG('pricing-logo-white.png')}" alt=""><span class="va-sp"></span><div class="va-bar" style="width:60px"></div><span class="va-av"></span></div>
      ${head(`<span class="va-t">Submissions</span>`, `<span class="va-btn">Upload batch</span>`)}
      <div>
        <div class="va-thead" style="grid-template-columns:28px 1.6fr 1fr 110px"><span></span>${bar('40%', 'd')}${bar('50%', 'd')}${bar('60%', 'd')}</div>
        <div class="va-sub"><i></i><div style="display:grid;gap:6px">${bar('70%', 'd')}<div class="va-prog"><b></b></div></div>${bar('60%')}<div class="va-swap"><span class="va-pill acc a">Processing</span><span class="va-pill ok b">Approved</span></div></div>
        <div class="va-sub"><i></i>${bar('60%', 'd')}${bar('50%')}<span class="va-pill bad" style="justify-self:start">Rejected</span></div>
        <div class="va-sub"><i></i>${bar('75%', 'd')}${bar('40%')}<span class="va-pill warn" style="justify-self:start">On hold</span></div>
        <div class="va-sub"><i></i>${bar('55%', 'd')}${bar('65%')}<span class="va-pill warn" style="justify-self:start">Over limit</span></div>
        <div class="va-sub"><i></i>${bar('68%', 'd')}${bar('45%')}<span class="va-pill ok" style="justify-self:start">Approved</span></div>
        <div class="va-sub"><i></i>${bar('50%', 'd')}${bar('55%')}<span class="va-pill ok" style="justify-self:start">Approved</span></div>
      </div>
      <div class="va-drawer"><span class="va-t">Rejected</span><span class="va-s">2 reasons</span><div class="va-reason">${bar('140px')}</div><div class="va-reason">${bar('110px')}</div><div class="va-row" style="justify-content:flex-end;margin-top:4px"><span class="va-btn ghost">Review</span></div></div>
    </div>`,

    'notification-panel': () => {
      const links = `<span class="np2-links">${bar('34px')}<i></i>${bar('52px')}</span>`;
      const item = (unread, body) => `<div class="np2-item${unread ? ' unread' : ''}"><span class="np2-dot"></span><div class="np2-body"><div class="np2-top">${bar('86px')}${links}</div>${body}</div></div>`;
      return `<div class="np2-head"><span class="np2-logo">${bar('70px')}</span><span class="va-sp"></span><span class="np2-bell"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><b></b></span><span class="np2-user"></span>${bar('64px')}</div>
      <div class="np2">
        <div class="np2-tabs"><span class="on">All <em>2</em></span><span>${bar('58px')}</span><span>${bar('58px')}</span><span>${bar('58px')}</span><span class="np2-more">⋮</span></div>
        <div class="np2-list">
          <div class="np2-sec"><span>Today</span><span>⌃</span></div>
          ${item(true, `${bar('88%', 't')}${bar('46%')}<div class="np2-acts"><span class="va-btn ghost">Deny</span><span class="va-btn">Approve</span></div>`)}
          ${item(true, `${bar('80%', 't')}${bar('40%')}<div class="np2-file"><div class="np2-file-in"><div class="va-swap"><span class="a">${bar('120px', 'd')}</span><span class="b np2-ready">${bar('120px', 'd')}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v12M6 10l6 6 6-6M5 20h14"/></svg></span></div>${bar('70px')}</div><div class="va-prog"><b></b></div></div>`)}
          <div class="np2-sec"><span>Yesterday</span><span>⌃</span></div>
          ${item(false, `${bar('84%', 't')}${bar('38%')}<div class="np2-file np2-dl"><div class="np2-file-in">${bar('130px', 'd')}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v12M6 10l6 6 6-6M5 20h14"/></svg></div></div>`)}
          ${item(false, `${bar('70%', 't')}${bar('36%')}<div class="np2-file np2-err"><div class="np2-file-in">${bar('110px', 'd')}<span class="np2-retry">↻</span></div></div>`)}
        </div>
        <div class="np2-foot">View Notification Center</div>
      </div>`;
    },

    'date-range-picker': () => {
      const days = []; for (let i = 0; i < 35; i++) { const d = i - 2; days.push(d < 1 ? `<span class="o">${30 + d}</span>` : d > 30 ? `<span class="o">${d - 30}</span>` : `<span>${d}</span>`); }
      return `<div class="va-drp2">
        <div class="va-pre"><i class="hl"></i>${['Today', 'Tomorrow', 'Last Week', 'Current Week', 'Next Week', 'Custom'].map((p) => `<span>${p}</span>`).join('')}</div>
        <div class="va-cal">
          <div class="va-head"><span class="va-s">‹</span><span class="va-t">November</span><span class="va-s">›</span></div>
          <div class="va-dow">${['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => `<span>${d}</span>`).join('')}</div>
          <div class="va-days"><i class="va-range"></i>${days.join('')}</div>
        </div>
        <div class="va-dfoot">${bar('96px', 't')}<span class="va-row"><span class="va-btn ghost">Cancel</span><span class="va-btn">Apply</span></span></div>
      </div>`;
    },

    'personas-journey-maps': () => `<div class="va-win va-doc">
      ${head(`<span class="va-t">Buyer personas</span>`)}
      <div class="va-pgrid">
        ${[['#3366E0', '30%'], ['#7E9EE8', '55%'], ['#2BA59A', '90%']].map(([c, u]) => `<div class="va-per" style="--pc:${c};--u:${u}"><div class="va-row"><span class="va-av"></span><div style="flex:1;display:grid;gap:6px">${bar('80%', 't')}${bar('55%')}</div></div>${bar('92%')}${bar('70%')}<span class="va-s">Urgency</span><div class="va-meter"><b></b></div></div>`).join('')}
      </div>
      <div class="va-jm">
        <div class="va-stg">${'<span></span>'.repeat(6)}</div>
        <svg class="va-curve" viewBox="0 0 600 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 C 60 18, 110 18, 150 26 S 230 58, 260 56 S 330 46, 350 58 S 420 30, 450 22 S 560 14, 600 14" fill="none" stroke="#3366E0" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>
      </div>
    </div>`,

    'figma-way-of-working': () => `<div class="va-win va-doc">
      ${head(`<div class="va-files"><span class="va-file" style="--fc:#3366E0"><i></i>Working file</span><span class="va-file" style="--fc:#7E9EE8"><i></i>Client review file</span></div>`, `<span class="va-pill acc">22 steps</span>`)}
      <div class="va-phases">
        ${[['Design', '#3366E0'], ['Internal review', '#7E9EE8'], ['Client review', '#2BA59A'], ['Developer handoff', '#8A919E']].map(([t, c]) => `<div class="va-phase"><span class="va-t">${t}</span><div style="height:52px"></div>${[0, 1].map(() => `<div class="va-step"><div class="va-row"><span class="va-owner" style="--oc:${c}"></span>${bar('60%')}</div>${bar('80%', 'd')}</div>`).join('')}</div>`).join('')}
        <div class="va-token"><span class="va-owner" style="--oc:#3366E0"></span><div style="flex:1;display:grid;gap:6px">${bar('80%', 't')}${bar('55%')}</div></div>
      </div>
    </div>`,
  };
})();


/* thumbnail compositions for the homepage carousel (one moment each, no app window) */
const VA_THUMB = {
  'pricing-tool': () => {
    const bar = (w, c = '') => `<div class="va-bar ${c}" style="width:${w}"></div>`;
    const row = (pill, cls) => `<div class="pt-row"><i></i>${bar('46%', 'd')}${bar('22%')}<span class="va-pill ${cls}">${pill}</span></div>`;
    return `<div class="pt">
      <div class="pt-back"><div class="pt-bar"><img src="${IMG('pricing-logo-white.png')}" alt=""></div>
        ${row('Approved', 'ok')}${row('On hold', 'warn')}${row('Rejected', 'bad')}${row('Approved', 'ok')}${row('Over limit', 'warn')}${row('Approved', 'ok')}</div>
      <div class="pt-card">
        <div class="pt-card-h"><span class="va-pill bad">Rejected</span><span class="va-s">2 reasons</span></div>
        <div class="pt-reason"><b></b>${bar('78%', 't')}</div>
        <div class="pt-reason"><b></b>${bar('62%', 't')}</div>
        ${bar('90%')}${bar('70%')}
        <div class="pt-acts"><span class="va-btn ghost">Deny</span><span class="va-btn">Override</span></div>
      </div>
    </div>`;
  },
  'figma-way-of-working': () => {
    const phases = [['Design', '#3366E0'], ['Internal review', '#7E9EE8'], ['Client review', '#2BA59A'], ['Developer handoff', '#8A919E']];
    return `<div class="fw">
      <div class="fw-files"><span><i style="background:#3366E0"></i>Working file</span><span><i style="background:#7E9EE8"></i>Client review file</span></div>
      <div class="fw-line"></div>
      <div class="fw-phases">${phases.map(([t, c], i) => `<div class="fw-ph"><span class="fw-dot" style="--c:${c}">${i + 1}</span><b>${t}</b><div class="fw-own"><i style="background:${c}"></i><span></span></div></div>`).join('')}</div>
      <div class="fw-token"><i></i><span></span></div>
      <div class="fw-steps"><span>22 steps</span><span>4 phases</span><span>1 owner per step</span></div>
    </div>`;
  },
};

const VA_ONEIL = new Set(['personas-journey-maps', 'figma-way-of-working']);
const VA_ENT = { has: (id) => !VA_ONEIL.has(id) };

function mountVa(root) {
  const stage = root.querySelector('.va-stage');
  const fit = () => { const w = root.clientWidth, h = root.clientHeight, k = Math.min(w / 800, h / 440); stage.style.setProperty('--s', k); stage.style.height = (h / k) + 'px'; };
  const ro = new ResizeObserver(fit); ro.observe(root); fit();
  const io = new IntersectionObserver((es) => es.forEach((e) => root.classList.toggle('play', e.isIntersecting)), { threshold: 0.2 });
  io.observe(root);
  return () => { ro.disconnect(); io.disconnect(); };
}
