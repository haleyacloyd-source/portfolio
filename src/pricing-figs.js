/* Pricing Tool case study figures.
   The real Lowe's screens are proprietary, so these are rebuilt illustrations in the style of the enterprise UI.
   Every name, number and file is made up. Each figure is drawn on a fixed stage and scaled to the column by .dz (app.js). */
const PT_FIGS = (() => {
  const stage = (w, h, inner, bg = '#EDF1F7') =>
    `<div class="dz pf" style="aspect-ratio:${w}/${h};background:${bg}"><div class="dz-in pf-stage" data-w="${w}" style="width:${w}px;height:${h}px">${inner}</div></div>`;
  const figure = (html, cap) => `<figure class="fig pf-fig">${html}<figcaption>${cap}</figcaption></figure>`;
  const ST = {
    proc: ['Processing', '#E4EBFA', '#1F4FC4'], review: ['Needs review', '#FFF3DC', '#8A5300'], ok: ['Approved', '#E5F3E8', '#2E7D32'],
    rej: ['Rejected', '#FBE4E4', '#C62828'], hold: ['On hold', '#EEE9F7', '#5B3FA0'], over: ['Over limit', '#FFE9DB', '#A8440F'],
    zero: ['Zero change', '#ECEEF2', '#4A505B'], multi: ['Rejected · 3 reasons', '#FBE4E4', '#C62828'],
  };
  const pill = (k, label) => `<span class="pf-pill" style="background:${ST[k][1]};color:${ST[k][2]}">${label || ST[k][0]}</span>`;
  const bar = (name, sub) => `<div class="pf-bar"><b>${name}</b><span>${sub}</span><i></i><span class="pf-av">JR</span></div>`;
  const btn = (t, kind = '') => `<span class="pf-btn ${kind}">${t}</span>`;
  const check = (on) => `<span class="pf-cb${on ? ' on' : ''}">${on ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3.5"><path d="M20 6 9 17l-5-5"/></svg>' : ''}</span>`;
  const arrow = '<svg class="pf-arr" viewBox="0 0 40 12" width="40" height="12"><path d="M0 6h36M31 1l6 5-6 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const warn = (c = '#8A5300') => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="${c}" stroke-width="2"><path d="M12 3 2 21h20L12 3z"/><path d="M12 10v5M12 18v.5"/></svg>`;

  /* 1. Lifecycle: the happy path across the top, the outcomes that needed design below it */
  const lifecycle = () => {
    const step = (n, t, s, cls = '') => `<div class="pf-step ${cls}"><span class="pf-num">${n}</span><b>${t}</b><small>${s}</small></div>`;
    const out = (k, why, next) => `<div class="pf-out">${pill(k)}<p>${why}</p><span class="pf-next">${next} →</span></div>`;
    return stage(1200, 560, `
      <div class="pf-eye" style="left:56px;top:48px">The happy path</div>
      <div class="pf-flow" style="left:56px;top:80px;width:1088px">
        ${step(1, 'Upload', 'Analyst submits a batch file')}${arrow}
        ${step(2, 'Validate', 'Rows, SKUs and zones checked')}${arrow}
        ${step(3, 'Process', 'Prices calculated in the background')}${arrow}
        ${step(4, 'Review', 'Analyst confirms the results')}${arrow}
        ${step('✓', 'Approved', 'Prices go live on the effective date', 'is-ok')}
      </div>
      <div class="pf-branch" style="left:56px;top:236px;width:1088px"></div>
      <div class="pf-eye" style="left:56px;top:262px">Everything else, each with a reason and a next step</div>
      <div class="pf-outs" style="left:56px;top:294px;width:1088px">
        ${out('rej', '14 SKUs are discontinued in Zone 3.', 'Download rejected rows')}
        ${out('hold', 'Waiting on a cost change that starts Monday.', 'See what it’s waiting on')}
        ${out('over', '2,860 rows is over the 2,500-row limit.', 'Split into two batches')}
        ${out('zero', 'New prices match current prices. Nothing changed.', 'Edit file and resubmit')}
      </div>`);
  };

  /* 2. Dashboard with every state, and the detail view for a multi-reason rejection */
  const dashboard = () => {
    const rows = [
      ['#2047', 'Spring markdowns · Region 4', '418', 'rej', 1], ['#2046', 'Competitive match · Paint', '96', 'review'],
      ['#2045', 'Cost increase · Fasteners', '2,860', 'over'], ['#2044', 'Promo end · Outdoor power', '77', 'hold'],
      ['#2043', 'Zone cleanup · Lumber', '312', 'zero'], ['#2042', 'Clearance · Patio', '1,204', 'proc'], ['#2041', 'Regional pricing · Plumbing', '540', 'ok'],
    ];
    const reason = (n, t, d, a) => `<div class="pf-reason"><div class="pf-rh"><span class="pf-rn">${n}</span><b>${t}</b></div><p>${d}</p><span class="pf-link">${a}</span></div>`;
    return stage(1200, 760, `
      <div class="pf-win" style="left:40px;top:40px;width:1120px;height:680px">
        ${bar('PRICING', 'Submissions')}
        <div style="width:696px"><div class="pf-tabs"><span class="on">All <em>48</em></span><span>Needs action <em>6</em></span><span>Processing <em>3</em></span><span>Approved <em>39</em></span></div>
        <div class="pf-th" style="grid-template-columns:64px 1fr 60px 168px"><span>ID</span><span>Submission</span><span>Items</span><span>Status</span></div>
        ${rows.map(([id, n, c, k, sel]) => `<div class="pf-tr${sel ? ' sel' : ''}" style="grid-template-columns:64px 1fr 60px 168px"><span class="pf-mut">${id}</span><span>${n}</span><span>${c}</span><span>${pill(k)}</span></div>`).join('')}
      </div></div>
      <div class="pf-drawer" style="left:736px;top:40px;width:424px;height:680px">
        <div class="pf-dh"><div><span class="pf-mut">Submission #2047</span><b>Spring markdowns · Region 4</b></div><span class="pf-x">×</span></div>
        <div class="pf-dsum">${pill('rej')}<span>61 of 418 items rejected · 357 went through</span></div>
        <div class="pf-eye2">3 reasons</div>
        ${reason(1, 'Below margin floor', '38 items would sell under the minimum margin for their category.', 'Request an override')}
        ${reason(2, 'Price zone conflict', '19 items already have a pending price in Zone 3 for the same week.', 'View conflicting submission')}
        ${reason(3, 'Discontinued SKU', '4 items are no longer sold in this region.', 'Remove and resubmit')}
        <div class="pf-dfoot">${btn('Download rejected items', 'ghost')}${btn('Fix and resubmit')}</div>
      </div>`);
  };

  /* 3. Progress: upload, then background processing, then the hand-off to notifications */
  const progress = () => stage(1200, 520, `
      <div class="pf-card" style="left:56px;top:56px;width:520px">
        <div class="pf-eye2" style="margin:0 0 14px">Uploading</div>
        <div class="pf-file"><span class="pf-xl">XLS</span><div><b>spring-markdowns-r4.xlsx</b><small>418 rows · 86 KB</small></div></div>
        <div class="pf-prog"><i style="width:64%"></i></div>
        <div class="pf-row"><span>64%</span><span class="pf-mut">About 20 sec left</span></div>
      </div>
      <div class="pf-card" style="left:56px;top:262px;width:520px">
        <div class="pf-eye2" style="margin:0 0 16px">Processing · step 2 of 3</div>
        <div class="pf-vsteps">
          <div class="done"><span></span><b>File checked</b><small>418 rows, no formatting errors</small></div>
          <div class="cur"><span></span><b>Checking prices against zone rules</b><small>212 of 418 items</small></div>
          <div><span></span><b>Ready for review</b><small>We’ll notify you when it’s done</small></div>
        </div>
      </div>
      <div class="pf-card pf-toast" style="left:640px;top:150px;width:504px">
        <span class="pf-ok"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg></span>
        <div><b>Your file is processing</b><p>You can leave this page. We’ll send a notification when Submission #2047 is ready to review.</p><span class="pf-link">Go to notifications</span></div>
      </div>
      <div class="pf-note" style="left:640px;top:330px;width:504px">Processing can take minutes for large batches, so the page never asks analysts to wait on it. The notification panel picks up from here.</div>`);

  /* 4. Override: explicit selection, a reason, and a confirmation that names the count */
  const override = () => {
    const items = [['Interior latex paint, 1 gal', '$32.98', '$27.48', 1], ['Exterior satin, 5 gal', '$189.00', '$164.00', 1], ['Primer, 1 gal', '$24.98', '$21.98', 1], ['Ceiling paint, 1 gal', '$28.48', '$25.98', 0]];
    return stage(1200, 640, `
      <div class="pf-win pf-dim" style="left:40px;top:40px;width:1120px;height:560px">
        ${bar('PRICING', 'Submission #2046 · Exceptions')}
        ${[...Array(9)].map(() => '<div class="pf-tr pf-skel"><i style="width:26%"></i><i style="width:38%"></i><i style="width:12%"></i></div>').join('')}
      </div>
      <div class="pf-dialog" style="left:300px;top:70px;width:600px">
        <b class="pf-dt">Override 3 exceptions?</b>
        <p class="pf-dp">These prices are below the margin floor for Paint. Overridden prices go live with the rest of the submission.</p>
        <div class="pf-list">
          <div class="pf-lh">${check(0)}<span>3 of 12 selected</span><span>Current</span><span>New</span></div>
          ${items.map(([n, a, b, on]) => `<div class="pf-li${on ? ' on' : ''}">${check(on)}<span>${n}</span><span class="pf-mut">${a}</span><span>${b}</span></div>`).join('')}
        </div>
        <label class="pf-lbl">Reason for override <em>Required</em></label>
        <div class="pf-select">Competitive price match<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#5F6368" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></div>
        <div class="pf-warn">${warn()}<span>Your manager will see this override and its reason in the approval history.</span></div>
        <div class="pf-dfoot" style="padding:0;border:0;margin-top:22px">${btn('Cancel', 'text')}${btn('Override 3 items')}</div>
      </div>`);
  };

  /* 5. Price tests: the same lifecycle, ending in a confirmed decision */
  const priceTest = () => {
    const st = (t, cls) => `<div class="pf-hs ${cls}"><span></span>${t}</div>`;
    const res = (l, a, b, d) => `<div class="pf-res"><span>${l}</span><div class="pf-rb"><i style="width:${a}%;background:#B9C3D6"></i></div><div class="pf-rb"><i style="width:${b}%"></i></div><b>${d}</b></div>`;
    return stage(1200, 660, `
      <div class="pf-win" style="left:40px;top:40px;width:1120px;height:580px">
        ${bar('PRICING', 'Price tests')}
        <div class="pf-hsteps">${st('Created', 'done')}${st('Processing', 'done')}${st('In review', 'cur')}${st('Approved or denied', '')}</div>
        <div style="padding:8px 32px 0;display:flex;justify-content:space-between;align-items:flex-end">
          <div><span class="pf-mut" style="font-size:13px">Test #318 · 4 weeks · 40 test stores, 40 control stores</span><b style="display:flex;align-items:center;gap:12px;font-size:22px;font-weight:500;margin-top:6px">Paint: 1 gal interior at $29.98 ${pill('review', 'Ready for review')}</b></div>
        </div>
        <div class="pf-resbox">
          <div class="pf-res pf-resh"><span></span><span>Control</span><span>Test</span><span>Change</span></div>
          ${res('Units sold', 58, 74, '+18%')}${res('Revenue', 66, 70, '+4%')}${res('Margin', 72, 64, '−2.1 pts')}
        </div>
        <div style="position:absolute;left:32px;right:32px;bottom:28px;display:flex;justify-content:flex-end;gap:10px">${btn('Deny test', 'ghost')}${btn('Approve test')}</div>
      </div>
      <div class="pf-dialog" style="left:626px;top:236px;width:500px">
        <b class="pf-dt">Approve Test #318?</b>
        <p class="pf-dp">The test price becomes the regular price for 1 gal interior paint in every store starting Monday, March 9.</p>
        <div class="pf-warn">${warn()}<span>This can’t be undone from here. To change it later, submit a new price change.</span></div>
        <div class="pf-dfoot" style="padding:0;border:0;margin-top:22px">${btn('Cancel', 'text')}${btn('Approve and schedule')}</div>
      </div>`);
  };

  return { lifecycle, dashboard, progress, override, priceTest, figure };
})();
