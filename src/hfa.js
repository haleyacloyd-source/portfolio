/* Animated Homefiniti dashboard (sample data). Adapted from Haley's homefiniti-dashboard-animated.html.
   HFA_HTML is injected by build.py. mountHfa(root) starts it and returns a cleanup function. */
function mountHfa(root) {
  var stage = root.querySelector('.hfa-stage');
  var cam = root.querySelector('.hfa-cam');
  var cursor = root.querySelector('.hfa-cursor');
  var item = root.querySelector('[data-hfa-item]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var fit = function () { stage.style.setProperty('--s', root.clientWidth / 1440); };
  var ro = new ResizeObserver(fit); ro.observe(root); fit();

  var counts = [].slice.call(root.querySelectorAll('[data-count]'));
  var bars = [].slice.call(root.querySelectorAll('.hfa-bar i'));
  var timers = [], raf = 0;
  var later = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
  var clearAll = function () { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); };
  var setCount = function (el, v) { el.textContent = Math.round(v).toLocaleString('en-US') + (el.dataset.suffix || ''); };
  var countUp = function () {
    var t0 = performance.now(), dur = 1400;
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      counts.forEach(function (el) { setCount(el, +el.dataset.count * e); });
      if (p < 1) raf = requestAnimationFrame(step);
    })(t0);
  };
  var moveCursor = function (x, y, show) {
    var pos = 'translate(' + x + 'px,' + y + 'px)';
    cursor.style.setProperty('--pos', pos); cursor.style.transform = pos; cursor.style.opacity = show ? 1 : 0;
  };
  var click = function () { cursor.classList.remove('click'); void cursor.offsetWidth; cursor.classList.add('click'); };
  var finalState = function () {
    root.classList.add('in'); counts.forEach(function (el) { setCount(el, +el.dataset.count); });
    bars.forEach(function (b) { b.style.width = b.dataset.w + '%'; }); item.classList.add('open');
  };
  if (reduce) { finalState(); return function () { ro.disconnect(); }; }

  var reset = function () {
    root.classList.remove('in', 'toast', 'out'); item.classList.remove('open');
    cam.style.transform = 'translateY(0)';
    counts.forEach(function (el) { setCount(el, 0); });
    bars.forEach(function (b) { b.style.width = '0'; });
    moveCursor(1100, 820, false);
  };
  var run = function () {
    clearAll();
    root.classList.remove('toast', 'out'); item.classList.remove('open');
    cam.style.transform = 'translateY(0)';
    moveCursor(1100, 820, false);
    later(200, function () { cam.style.transform = 'translateY(-560px)'; });
    later(3200, function () { cam.style.transform = 'translateY(0)'; });
    later(4600, function () { moveCursor(1361, 542, true); });
    later(5600, function () { click(); item.classList.add('open'); });
    later(7000, function () { moveCursor(1310, 811, true); });
    later(8000, function () { click(); root.classList.add('toast'); moveCursor(1310, 811, false); });
    later(10300, function () { root.classList.remove('toast'); moveCursor(1361, 542, true); });
    later(11300, function () { click(); item.classList.remove('open'); moveCursor(1361, 542, false); });
    later(12300, run);
  };
  // first frame is the finished dashboard, so a still capture never shows an empty screen
  finalState();
  var playing = false;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && !playing) { playing = true; run(); }
      else if (!e.isIntersecting && playing) { playing = false; clearAll(); finalState(); }
    });
  }, { threshold: 0.25 });
  io.observe(root);
  return function () { clearAll(); io.disconnect(); ro.disconnect(); };
}
