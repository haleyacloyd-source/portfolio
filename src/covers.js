/* Product design covers: a full screen in the back and the key moment of the workflow pulled forward.
   Each cover is drawn on a fixed stage (620×400, or 1280×640 for the wide Homefiniti card) and scaled to fit its
   card by fitCovers() in app.js. Everything is illustrative: names and numbers are made up, nothing is real data.
   Animation: .cv-in (added when the card scrolls into view) slides the screen and the detail in; small loops run after. */
const COVERS = (() => {
  const chip = (bg, fg, fs = 10) => `display:inline-block;padding:2px 8px;border-radius:999px;background:${bg};color:${fg};font-size:${fs}px;font-weight:600`;
  const S = { p: chip('#EEF3FC', '#1D5FD1'), a: chip('#E8F5EC', '#1E7A3E'), r: chip('#FDECEC', '#B42318'), h: chip('#FFF4E0', '#8A5300') };
  const label = (t, c) => `<span class="cv-label" style="color:${c}">${t}</span>`;
  const check = (s = 15, sw = 3) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${sw}"><path d="M20 6 9 17l-5-5"/></svg>`;
  const bell = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#1D5FD1" stroke-width="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
  const appBar = (name, sub) => `<div class="cv-bar"><b>${name}</b><span>${sub}</span></div>`;

  const pricingRows = [
    ['Spring markdowns · Region 4', '418', 'Processing', S.p], ['Competitive match · Paint', '96', 'Needs review', S.h],
    ['Clearance · Outdoor', '1,204', 'Approved', S.a], ['Cost increase · Fasteners', '312', 'Rejected', S.r],
    ['Regional zone pricing', '2,860', 'Approved', S.a], ['Promo end · Tools', '77', 'Approved', S.a], ['Seasonal · Garden', '540', 'Approved', S.a],
  ];
  const notes = [
    ['Batch #2041 needs your approval', '418 items · 9:42 AM', 1], ['File processed with 2 errors', 'spring-markdowns.xlsx · 8:15 AM', 1],
    ['Exceptions flagged on Paint', '12 items · 7:58 AM', 1], ['Batch #2038 approved', 'Yesterday', 0], ['Upload complete', 'Yesterday', 0],
  ];

  const C = {};

  C.homefiniti = () => {
    const L = (bg, fg) => chip(bg, fg, 11);
    const leads = [['Jordan Ellis', 'Willow Creek', 'Tour request', 'New', L('#E8EDFB', '#2A3FA8')], ['Priya Shah', 'Stonebridge', 'Contact form', 'Contacted', L('#FFF4E0', '#8A5300')],
      ['Marcus Lee', 'Willow Creek', 'Zillow', 'Tour booked', L('#E8F5EC', '#1E7A3E')], ['Ana Ortiz', 'Harbor Point', 'Contact form', 'New', L('#E8EDFB', '#2A3FA8')],
      ['Sam Carter', 'Stonebridge', 'Realtor.com', 'Contacted', L('#FFF4E0', '#8A5300')], ['Lena Brooks', 'Harbor Point', 'Tour request', 'Tour booked', L('#E8F5EC', '#1E7A3E')]];
    const stat = (k, v) => `<div style="padding:14px;border:1px solid #ECEEF3;border-radius:10px"><div style="font-size:11px;color:#6B6B6B">${k}</div><div style="font-size:22px;font-weight:600;margin-top:4px">${v}</div></div>`;
    return `<div class="cv-stage" data-w="1280" data-h="640" style="background:#E1E7F6">
      ${label('INFORMATION ARCHITECTURE · COMPONENT-BASED UI', '#34427A')}
      <div class="cv-back" style="left:40px;top:72px;width:880px;height:600px;border-radius:12px;display:flex">
        <div style="width:180px;flex:none;background:#F7F8FB;border-right:1px solid #ECEEF3;padding:18px 14px;display:flex;flex-direction:column;gap:4px;font-size:12px;color:#3A3A3A">
          <b style="font-size:14px;color:#111;margin:0 6px 14px">homefiniti</b>
          <span style="padding:8px 10px;border-radius:6px;background:#E8EDFB;color:#2A3FA8;font-weight:600">Dashboard</span>
          ${['Communities', 'Homes &amp; plans', 'Leads', 'Website', 'Listings', 'Reports'].map((t) => `<span style="padding:8px 10px">${t}</span>`).join('')}
        </div>
        <div style="flex:1;padding:20px 24px;display:flex;flex-direction:column;gap:16px">
          <div style="display:flex;align-items:center"><b style="font-size:17px;font-weight:600">Dashboard</b><span style="margin-left:auto;padding:6px 12px;border:1px solid #DDE1EA;border-radius:6px;font-size:11px;color:#3A3A3A">Last 30 days</span></div>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">${stat('Visitors', '12,480')}${stat('Leads', '342')}${stat('Conversions', '58')}</div>
          <div style="border:1px solid #ECEEF3;border-radius:10px;overflow:hidden">
            <div class="cv-th" style="grid-template-columns:1.6fr 1.4fr 1fr 1fr;background:#F7F8FB"><span>Lead</span><span>Community</span><span>Source</span><span>Status</span></div>
            ${leads.map(([n, c, s, st, ch]) => `<div class="cv-tr" style="grid-template-columns:1.6fr 1.4fr 1fr 1fr;font-size:12px"><span style="font-weight:500">${n}</span><span>${c}</span><span>${s}</span><span><span style="${ch}">${st}</span></span></div>`).join('')}
          </div>
        </div>
      </div>
      <div class="cv-front" style="right:56px;top:96px;width:340px;padding:20px 22px">
        <div style="display:flex;align-items:center"><span style="font-size:12px;color:#6B6B6B;font-weight:500">Conversions</span><span style="margin-left:auto;${chip('#E8F5EC', '#1E7A3E', 11)}">↑ 12%</span></div>
        <div style="font-size:40px;font-weight:600;letter-spacing:-.02em;margin:6px 0 14px">58</div>
        <div style="display:flex;height:8px;border-radius:4px;overflow:hidden;background:#EEF0F5"><span class="cv-grow" style="width:71%;background:#2A3FA8"></span><span class="cv-grow" style="width:29%;background:#8FA0E8"></span></div>
        <div style="display:flex;gap:18px;margin-top:12px;font-size:12px;color:#3A3A3A"><span class="cv-key"><i style="background:#2A3FA8"></i>Contact forms <b>41</b></span><span class="cv-key"><i style="background:#8FA0E8"></i>Tours <b>17</b></span></div>
      </div>
      <div class="cv-front cv-f2 cv-toast" style="right:120px;bottom:72px;width:370px">
        <span class="cv-ok">${check()}</span>
        <div><div style="font-size:13px;font-weight:600">The Willow plan is live</div><div style="font-size:11px;color:#C7CBD6">Sent to Zillow and Realtor.com</div></div>
        <span style="margin-left:auto;font-size:11px;font-weight:600;color:#A5B4FC">View</span>
      </div>
    </div>`;
  };

  C['ai-assistant'] = () => `<div class="cv-stage" data-w="620" data-h="400" style="background:#ECE8FA">
    ${label('CLAUDE API · STREAMING ANSWERS', '#4B3C86')}
    <div class="cv-back" style="left:28px;top:64px;width:360px;padding:16px;border-radius:12px;display:flex;flex-direction:column;gap:10px">
      <div style="display:flex;gap:8px;align-items:flex-start"><span style="width:24px;height:24px;border-radius:50%;background:#CFC6F0;flex:none"></span><span style="padding:9px 12px;border:1px solid #E3DFF5;border-radius:4px 12px 12px 12px;font-size:11.5px;line-height:1.4">Hi, I’m Haley! Ask me anything about my work, or pick a question below.</span></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">${['What did you design at Lowe’s?', 'How do you work with engineers?', 'What are you most proud of?'].map((q) => `<span style="padding:5px 10px;border:1px solid #E3DFF5;border-radius:999px;font-size:10.5px">${q}</span>`).join('')}</div>
      <div style="display:flex;align-items:center;padding:8px 8px 8px 12px;border:1px solid #E3DFF5;border-radius:10px;font-size:11px;color:#6B6B6B">Ask me anything about my work…<span style="margin-left:auto;width:24px;height:24px;border-radius:6px;background:#111"></span></div>
    </div>
    <div class="cv-front" style="right:28px;bottom:32px;width:320px;padding:18px 20px">
      <div style="display:flex;justify-content:flex-end;margin-bottom:12px"><span style="padding:8px 12px;background:#5B4BD6;color:#fff;border-radius:12px 12px 4px 12px;font-size:12px">How do you work with engineers?</span></div>
      <div style="font-size:12.5px;line-height:1.5">I design with engineers from the start, building components the way they’ll actually be developed, and I document every decision so no one has to guess.<span class="cv-caret"></span></div>
      <div style="display:flex;gap:6px;margin-top:12px"><span style="${chip('#F1EFFB', '#5B4BD6', 11)}">Homefiniti</span><span style="${chip('#F1EFFB', '#5B4BD6', 11)}">Resume</span></div>
    </div>
  </div>`;

  C['pricing-tool'] = () => `<div class="cv-stage" data-w="620" data-h="400" style="background:#DCE6F2">
    ${label('APPROVALS · EXCEPTIONS', '#2B4A6B')}
    <div class="cv-back" style="left:28px;top:64px;width:520px">
      ${appBar('PRICING', 'Submissions')}
      ${pricingRows.map(([n, i, s, c]) => `<div class="cv-tr" style="grid-template-columns:2.4fr 1fr 1.1fr"><span style="font-weight:500">${n}</span><span>${i}</span><span><span style="${c}">${s}</span></span></div>`).join('')}
    </div>
    <div class="cv-front" style="right:28px;bottom:32px;width:300px;padding:18px 20px">
      <div style="display:flex;align-items:center;gap:8px;font-size:11px;font-weight:600;color:#8A5300;text-transform:uppercase;letter-spacing:.05em"><span class="cv-pulse" style="background:#E39A1C"></span>12 exceptions</div>
      <div style="font-size:17px;font-weight:600;margin:8px 0 4px;letter-spacing:-.01em">Competitive match · Paint</div>
      <div style="font-size:12px;color:#6B6B6B;margin-bottom:14px">Below margin floor on 12 of 96 items</div>
      <div style="display:flex;gap:8px"><span class="cv-btn" style="flex:1">Review exceptions</span><span class="cv-btn cv-btn-2">Skip</span></div>
    </div>
  </div>`;

  C.caps = () => {
    const ver = (n, m, sel) => `<div style="padding:8px 10px;border-radius:7px;border:1px solid ${sel ? '#1D5FD1' : '#ECECEC'};background:${sel ? '#EEF3FC' : '#fff'}"><b style="font-size:11px">${n}</b><div style="font-size:10px;color:#6B6B6B;margin-top:2px">${m}</div></div>`;
    const cl = [['Urban compact', 212, 284], ['Suburban core', 486, 312], ['Rural large', 198, 296], ['Coastal', 134, 301], ['Pro-heavy', 156, 318], ['Seasonal north', 98, 276]];
    return `<div class="cv-stage" data-w="620" data-h="400" style="background:#F4E6D8">
      ${label('VERSIONS · COMPARE · PUBLISH', '#7A4A1E')}
      <div class="cv-back" style="left:28px;top:64px;width:500px">
        ${appBar('CAPS', 'Workbook')}
        <div style="display:flex;gap:14px;padding:14px 16px">
          <div style="width:150px;display:flex;flex-direction:column;gap:6px">${ver('Version A', 'Baseline · 8 clusters')}${ver('Version B', 'Draft · 7 clusters')}${ver('Version C', 'Draft · 6 clusters', 1)}</div>
          <div style="flex:1;border:1px solid #ECECEC;border-radius:8px;overflow:hidden">
            <div class="cv-th" style="grid-template-columns:1.4fr 1fr 1fr;background:#F7F7F7"><span>Cluster</span><span>Stores</span><span>SKUs</span></div>
            ${cl.map(([n, s, k]) => `<div class="cv-tr" style="grid-template-columns:1.4fr 1fr 1fr;padding:8px 10px"><span style="font-weight:500">${n}</span><span>${s}</span><span>${k}</span></div>`).join('')}
          </div>
        </div>
      </div>
      <div class="cv-front" style="right:28px;bottom:32px;width:310px;padding:18px 20px">
        <div class="cv-eyebrow">Compare versions</div>
        <div style="display:flex;align-items:center;gap:8px;margin:8px 0 14px;font-size:15px;font-weight:600"><span>Version A</span><span style="color:#9A9A9A">→</span><span>Version C</span></div>
        <div style="display:grid;grid-template-columns:1fr auto auto;gap:8px 14px;font-size:12px;align-items:center"><span>Clusters</span><span style="color:#9A9A9A">8</span><b>6</b><span>SKUs per store</span><span style="color:#9A9A9A">312</span><b>298</b><span>Stores moved</span><span style="color:#9A9A9A">—</span><b style="color:#B45309">54</b></div>
        <span class="cv-btn" style="display:block;margin-top:16px">Publish Version C</span>
      </div>
    </div>`;
  };

  C['figma-way-of-working'] = () => {
    const tag = (c) => `margin-top:4px;font-size:9px;font-weight:600;color:${c}`;
    const phases = [['Design', '#EEF3FC', [['Homepage', 'Designer', '#1D5FD1'], ['Floor plans', 'Designer', '#1D5FD1']]], ['Internal review', '#F3EEFB', [['Community page', 'PM', '#8A5300']]],
      ['Client review', '#FFF6E8', [['Contact form', 'Account manager', '#B42318'], ['Gallery', 'Account manager', '#B42318']]], ['Dev handoff', '#EAF6EE', [['Homepage', 'Developer', '#1E7A3E']]]];
    const role = (t, bg, fg) => `<span style="${chip(bg, fg, 11)}">${t}</span>`;
    return `<div class="cv-stage" data-w="620" data-h="400" style="background:#E3EBE2">
      ${label('ADOBE XD → FIGMA · 30+ PEOPLE TRAINED', '#355A33')}
      <div class="cv-back" style="left:28px;top:64px;width:560px;padding:14px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">
        ${phases.map(([n, bg, cards]) => `<div style="background:${bg};border-radius:8px;padding:8px;min-height:250px"><div style="font-size:9.5px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:#3A3A3A;margin-bottom:8px">${n}</div>${cards.map(([t, w, c]) => `<div style="background:#fff;border-radius:6px;padding:7px 8px;margin-bottom:6px;box-shadow:0 1px 2px rgba(0,0,0,.06)"><div style="font-size:10px;font-weight:500">${t}</div><div style="${tag(c)}">${w}</div></div>`).join('')}</div>`).join('')}
      </div>
      <div class="cv-front" style="right:28px;bottom:32px;width:300px;padding:18px 20px">
        <div class="cv-eyebrow">Handoff checklist</div>
        <div style="font-size:16px;font-weight:600;margin:8px 0 12px">Homepage · Ready for dev</div>
        ${['Components from the library', 'Specs and redlines', 'Client sign-off', 'Assets exported'].map((k, i) => `<div style="display:flex;align-items:center;gap:10px;padding:5px 0;font-size:12px"><span class="cv-tick" style="--d:${i}">${check(11, 3.5)}</span>${k}</div>`).join('')}
        <div style="display:flex;gap:6px;margin-top:12px">${role('Designer', '#E8F1FB', '#1D5FD1')}${role('PM', '#FFF4E0', '#8A5300')}${role('Developer', '#E8F5EC', '#1E7A3E')}</div>
      </div>
    </div>`;
  };

  C['personas-journey-maps'] = () => {
    const ps = [['GB', 'Growth Builder', '#2F7A68', 82], ['EB', 'Established Builder', '#4A6FD1', 55], ['CB', 'Custom Builder', '#B45309', 40],
      ['FB', 'First-Time Builder', '#7C4DCC', 90], ['MM', 'Marketing Manager', '#C2416B', 65], ['SA', 'Sales Agent', '#4B5563', 48]];
    return `<div class="cv-stage" data-w="620" data-h="400" style="background:#DDEEE8">
      ${label('6 BUYER PERSONAS · JOURNEY MAPS', '#22594A')}
      <div class="cv-back cv-bare" style="left:28px;top:64px;display:grid;grid-template-columns:repeat(3,150px);gap:10px">
        ${ps.map(([i, n, c, b]) => `<div style="background:#fff;border-radius:10px;padding:12px;box-shadow:0 1px 2px rgba(20,70,55,.08)"><span class="cv-av" style="background:${c}">${i}</span><div style="font-size:11px;font-weight:600;margin-top:8px">${n}</div><div style="font-size:9.5px;color:#6B6B6B;margin:2px 0 8px">Urgency</div><div style="height:4px;border-radius:2px;background:#EEF0F0"><div class="cv-grow" style="width:${b}%;height:4px;border-radius:2px;background:${c}"></div></div></div>`).join('')}
      </div>
      <div class="cv-front" style="right:28px;bottom:28px;width:300px;padding:18px 20px">
        <div style="display:flex;align-items:center;gap:12px"><span class="cv-av" style="width:42px;height:42px;font-size:14px;background:#2F7A68">GB</span><div><div style="font-size:15px;font-weight:600">The Growth Builder</div><div style="font-size:11px;color:#6B6B6B">Regional · 40–120 homes a year</div></div></div>
        <div class="cv-eyebrow" style="margin:14px 0 6px;font-size:10px">Goals</div>
        <div style="font-size:12px;line-height:1.5;color:#3A3A3A">Fill new communities faster · Look established online · Spend less time updating listings</div>
        <div style="display:flex;align-items:center;gap:10px;margin-top:14px;font-size:11px;color:#6B6B6B">Urgency<div style="flex:1;height:6px;border-radius:3px;background:#EEF0F0"><div class="cv-grow" style="width:82%;height:6px;border-radius:3px;background:#2F7A68"></div></div><b style="color:#111">High</b></div>
      </div>
    </div>`;
  };

  C['notification-panel'] = () => `<div class="cv-stage" data-w="620" data-h="400" style="background:#F5E4EA">
    ${label('COMPLEX WORKFLOWS · NOTIFICATION SYSTEM', '#7A2E4A')}
    <div class="cv-back" style="left:28px;top:64px;width:330px">
      <div style="display:flex;gap:14px;padding:12px 14px 0;font-size:11px;font-weight:500;border-bottom:1px solid #ECECEC"><span style="padding-bottom:9px;border-bottom:2px solid #1D5FD1">All 3</span><span style="color:#6B6B6B">Needs action</span><span style="color:#6B6B6B">Completed</span></div>
      ${notes.map(([t, m, on]) => `<div style="display:flex;gap:10px;padding:11px 14px;border-bottom:1px solid #F2F2F2"><span style="margin-top:4px;width:7px;height:7px;border-radius:50%;background:${on ? '#1D5FD1' : '#D0D0D0'};flex:none"></span><div><div style="font-size:11px;font-weight:600">${t}</div><div style="font-size:10px;color:#6B6B6B;margin-top:2px">${m}</div></div></div>`).join('')}
    </div>
    <div class="cv-front" style="right:28px;bottom:40px;width:320px;padding:18px 20px">
      <div style="display:flex;align-items:center;gap:10px">
        <span style="position:relative;width:36px;height:36px;border-radius:10px;background:#EEF3FC;display:grid;place-items:center">${bell}<span class="cv-badge">3</span></span>
        <div><div style="font-size:14px;font-weight:600">Batch #2041 is ready</div><div style="font-size:11px;color:#6B6B6B">418 items · just now</div></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:14px"><span class="cv-btn cv-btn-o" style="flex:1">Deny</span><span class="cv-btn" style="flex:1">Approve</span></div>
    </div>
  </div>`;

  C['date-range-picker'] = () => {
    const days = [];
    for (let i = 0; i < 35; i++) {
      const n = i - 2, inR = n >= 5 && n <= 11, edge = n === 5 || n === 11;
      const cls = edge ? 'cv-d cv-edge' : inR ? 'cv-d cv-in-r' : 'cv-d';
      days.push(`<span class="${cls}" style="--d:${Math.max(0, n - 5)};${n < 1 || n > 30 ? 'color:#C4C4C4' : ''}">${n < 1 ? 31 + n : n > 30 ? n - 30 : n}</span>`);
    }
    const pre = [['Today', 'Nov 9'], ['Yesterday', 'Nov 8'], ['Last week', 'Oct 29 – Nov 4'], ['Current week', 'Nov 5 – Nov 11', 1], ['Next week', 'Nov 12 – 18'], ['Custom', '']];
    return `<div class="cv-stage" data-w="620" data-h="400" style="background:#F5ECD7">
      ${label('PRESETS · CUSTOM RANGES', '#6B4E12')}
      <div class="cv-back" style="left:28px;top:64px;width:380px;padding:14px 16px">
        <div style="display:flex;align-items:center;font-size:12px;font-weight:600;margin-bottom:10px"><span style="color:#9A9A9A">‹</span><span style="flex:1;text-align:center">November</span><span style="color:#9A9A9A">›</span></div>
        <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px;text-align:center;font-size:10px">
          ${['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => `<span style="color:#6B6B6B;padding:4px 0">${d}</span>`).join('')}${days.join('')}
        </div>
      </div>
      <div class="cv-front" style="right:28px;bottom:32px;width:290px;padding:14px">
        ${pre.map(([n, r, sel]) => `<div class="cv-pre${sel ? ' sel' : ''}"><span>${n}</span><span style="margin-left:auto;font-size:11px;color:#6B6B6B">${r}</span></div>`).join('')}
        <div style="display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:12px;border-top:1px solid #ECECEC"><span style="font-size:12px;font-weight:600">Nov 5 – Nov 11</span><span class="cv-btn" style="margin-left:auto;padding:7px 14px">Apply</span></div>
      </div>
    </div>`;
  };

  return C;
})();
