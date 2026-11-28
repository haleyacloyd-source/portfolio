/* Animated KPI tiles (hfk) and toasts (hft), sample data only. Adapted from Haley's
   homefiniti-kpi-tiles-animated.html and homefiniti-toasts-animated.html.
   Each mount function returns a cleanup function. HFK_HTML / HFT_HTML are injected by build.py. */
function mountHfk(root) {
  var DATA = {
    day: { cap: 'from last 24 hours', tiles: [[12480, 8.2], [342, 5.1], [96, -2.4], [41, 12]] },
    week: { cap: 'from last 7 days', tiles: [[84960, 4.6], [2215, 9.8], [731, 3.1], [268, -1.7]] }
  };
  var stage = root.querySelector('.hfk-stage'), field = root.querySelector('.hfk-field'), cursor = root.querySelector('.hfk-cursor');
  var tiles = [].slice.call(root.querySelectorAll('.hfk-tile'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fit = function () { stage.style.setProperty('--s', root.clientWidth / 1200); };
  var ro = new ResizeObserver(fit); ro.observe(root); fit();
  var cur = tiles.map(function () { return 0; });
  var timers = [], raf = 0;
  var later = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
  var clearAll = function () { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); };
  var fmt = function (v) { return Math.round(v).toLocaleString('en-US'); };
  var show = function (set, animate) {
    var d = DATA[set], from = cur.slice(), t0 = performance.now(), dur = animate ? 1300 : 0;
    tiles.forEach(function (t, i) {
      var pill = t.querySelector('.hfk-pill'), pct = d.tiles[i][1];
      pill.classList.toggle('up', pct >= 0); pill.classList.toggle('dn', pct < 0);
      pill.querySelector('b').textContent = (pct >= 0 ? '+' : '') + pct + '%';
      t.querySelector('.hfk-cap').textContent = d.cap;
    });
    (function step(t) {
      var p = dur ? Math.min(1, (t - t0) / dur) : 1, e = 1 - Math.pow(1 - p, 3);
      tiles.forEach(function (tile, i) { cur[i] = from[i] + (d.tiles[i][0] - from[i]) * e; tile.querySelector('.hfk-val').textContent = fmt(cur[i]); });
      if (p < 1) raf = requestAnimationFrame(step);
    })(t0);
  };
  var pills = function (on) { tiles.forEach(function (t, i) { later(on ? i * 90 : 0, function () { t.querySelector('.hfk-pill').classList.toggle('show', on); }); }); };
  var moveCursor = function (x, y, on) { var pos = 'translate(' + x + 'px,' + y + 'px)'; cursor.style.setProperty('--pos', pos); cursor.style.transform = pos; cursor.style.opacity = on ? 1 : 0; };
  var click = function () { cursor.classList.remove('click'); void cursor.offsetWidth; cursor.classList.add('click'); };
  var still = function () {
    root.classList.remove('alt', 'out'); root.classList.add('in'); cur = cur.map(function () { return 0; }); show('day', false);
    tiles.forEach(function (t) { t.querySelector('.hfk-pill').classList.add('show'); }); moveCursor(760, 330, false);
  };
  still();
  if (reduce) return function () { ro.disconnect(); };
  var run = function () {
    clearAll();
    root.classList.remove('in', 'alt', 'out'); field.classList.remove('focus');
    cur = cur.map(function () { return 0; }); tiles.forEach(function (t) { t.querySelector('.hfk-val').textContent = '0'; t.querySelector('.hfk-cap').textContent = DATA.day.cap; t.querySelector('.hfk-pill').classList.remove('show'); });
    moveCursor(760, 330, false);
    later(200, function () { root.classList.add('in'); });
    later(700, function () { show('day', true); });
    later(1700, function () { pills(true); });
    later(3600, function () { moveCursor(1010, 80, true); });
    later(4700, function () { click(); field.classList.add('focus'); });
    later(5100, function () { root.classList.add('alt'); pills(false); });
    later(5400, function () { show('week', true); field.classList.remove('focus'); moveCursor(1010, 80, false); });
    later(6200, function () { pills(true); });
    later(9600, function () { root.classList.add('out'); });
    later(10300, run);
  };
  var playing = false;
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
    if (e.isIntersecting && !playing) { playing = true; run(); } else if (!e.isIntersecting && playing) { playing = false; clearAll(); still(); }
  }); }, { threshold: 0.25 });
  io.observe(root);
  return function () { clearAll(); io.disconnect(); ro.disconnect(); };
}

function mountHft(root) {
  var TYPES = {
    success: { bg: '#DCFCE7', fg: '#15803D', bar: '#22A05A', icon: 'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3', title: 'Changes published', msg: 'Your website is up to date.' },
    info: { bg: '#DBEAFE', fg: '#1D4ED8', bar: '#3B82F6', icon: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01', title: 'Import started', msg: 'We’ll let you know when it’s done.' },
    warning: { bg: '#FEF3C7', fg: '#92400E', bar: '#F59E0B', icon: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01', title: 'Some listings need attention', msg: '3 floor plans are missing photos.' },
    error: { bg: '#FEE2E2', fg: '#B91C1C', bar: '#DC2626', icon: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM15 9l-6 6M9 9l6 6', title: 'Sync failed', msg: 'We couldn’t reach the listing feed. Try again.' }
  };
  var svg = function (d, size, color) { return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; };
  var stage = root.querySelector('.hft-stage'), stack = root.querySelector('.hft-stack'), cursor = root.querySelector('.hft-cursor');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scale = 1;
  var fit = function () { scale = root.clientWidth / 960; stage.style.setProperty('--s', scale); };
  var ro = new ResizeObserver(fit); ro.observe(root); fit();
  var make = function (type, timed) {
    var t = TYPES[type], el = document.createElement('div');
    el.className = 'hft-toast'; el.dataset.type = type;
    el.innerHTML = '<span class="hft-badge" style="background:' + t.bg + ';color:' + t.fg + '">' + svg(t.icon, 20, 'currentColor') + '</span>' +
      '<div class="hft-body"><b>' + t.title + '</b><span>' + t.msg + '</span><small>Just Now</small></div>' +
      '<span class="hft-x">' + svg('M18 6 6 18M6 6l12 12', 16, 'currentColor') + '</span>' +
      (timed ? '<span class="hft-timer"><i style="background:' + t.bar + '"></i></span>' : '');
    return el;
  };
  var timers = [];
  var later = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
  var clearAll = function () { timers.forEach(clearTimeout); timers = []; };
  var push = function (type, timed) { var el = make(type, timed); stack.insertBefore(el, stack.firstChild); return el; };
  var drop = function (type) { var el = stack.querySelector('[data-type="' + type + '"]:not(.leave)'); if (el) { el.classList.add('leave'); later(700, function () { el.remove(); }); } };
  var closeBtn = function (type) { var el = stack.querySelector('[data-type="' + type + '"]:not(.leave) .hft-x'); if (!el) return null; var b = el.getBoundingClientRect(), s = stage.getBoundingClientRect(); return { x: (b.left - s.left) / scale + 11, y: (b.top - s.top) / scale + 13, el: el }; };
  var moveCursor = function (x, y, on) { var pos = 'translate(' + x + 'px,' + y + 'px)'; cursor.style.setProperty('--pos', pos); cursor.style.transform = pos; cursor.style.opacity = on ? 1 : 0; };
  var click = function () { cursor.classList.remove('click'); void cursor.offsetWidth; cursor.classList.add('click'); };
  var aimClose = function (type) { var p = closeBtn(type); if (p) { moveCursor(p.x, p.y, true); later(900, function () { p.el.classList.add('hover'); }); } };
  // still frame: all four types stacked, so a paused or captured view still shows the system
  var still = function () {
    stack.innerHTML = ''; root.classList.remove('out'); root.classList.add('in'); moveCursor(620, 520, false);
    ['success', 'info', 'warning', 'error'].forEach(function (t) { var el = make(t, false); el.style.animation = 'none'; stack.appendChild(el); });
  };
  still();
  if (reduce) return function () { ro.disconnect(); };
  var run = function () {
    clearAll(); stack.innerHTML = ''; root.classList.remove('in', 'out'); moveCursor(620, 520, false);
    later(200, function () { root.classList.add('in'); });
    later(900, function () { push('success', true); });
    later(2100, function () { push('info', true); });
    later(4900, function () { drop('success'); });
    later(5500, function () { push('warning', false); });
    later(6100, function () { drop('info'); });
    later(7000, function () { push('error', false); });
    later(8400, function () { aimClose('error'); });
    later(9500, function () { click(); drop('error'); });
    later(10200, function () { aimClose('warning'); });
    later(11300, function () { click(); drop('warning'); moveCursor(620, 520, false); });
    later(12600, function () { root.classList.add('out'); });
    later(13300, run);
  };
  var playing = false;
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
    if (e.isIntersecting && !playing) { playing = true; run(); } else if (!e.isIntersecting && playing) { playing = false; clearAll(); still(); }
  }); }, { threshold: 0.25 });
  io.observe(root);
  return function () { clearAll(); io.disconnect(); ro.disconnect(); };
}
