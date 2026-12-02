/* Visitor analytics (Cloudflare Web Analytics) and the "this is me" flag.
   Visit any page with ?me to mark this browser as Haley's own: it stops counting visits and stops
   saving chat questions (the chat still answers). ?me=off clears it. The flag lives in localStorage. */
(function () {
  const KEY = 'hc-me';
  const TOKEN = '25f0ffd0687b45f396d7d6ac9f3b5ce1'; // Web Analytics site 1d432f576e0846db9207ad6a9ad9c5f1
  const get = () => { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  const set = (on) => { try { on ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch (e) {} };

  const url = new URL(location.href);
  if (url.searchParams.has('me')) {
    set(url.searchParams.get('me') !== 'off');
    url.searchParams.delete('me');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }
  window.HC_IS_ME = get();

  // Count real visitors only. The beacon follows page changes on its own (it watches history.pushState).
  if (!window.HC_IS_ME && /^(www\.)?haleycloyd\.com$|\.pages\.dev$/.test(location.hostname)) {
    const s = document.createElement('script');
    s.type = 'module';
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN, spa: true }));
    document.head.appendChild(s);
  }
})();
