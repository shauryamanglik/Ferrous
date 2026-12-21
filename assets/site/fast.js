/* Speed helpers: Google Maps frames (each ~1 MB of Google scripts) load ahead of time, not on arrival.
   Once the page is idle the connection to Google is warmed up; each map starts loading well before it is on screen. */
(function () {
  var fr = document.querySelectorAll('iframe[data-msrc]'); if (!fr.length) return;
  function go(f) { if (f.getAttribute('data-msrc')) { f.loading = 'eager'; f.src = f.getAttribute('data-msrc'); f.removeAttribute('data-msrc'); } }
  function warm() { ['https://www.google.com', 'https://maps.gstatic.com', 'https://maps.googleapis.com', 'https://fonts.gstatic.com'].forEach(function (h) {
    var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; l.crossOrigin = ''; document.head.appendChild(l); }); }
  var idle = window.requestIdleCallback || function (cb) { return setTimeout(cb, 1800); };
  if (document.readyState === 'complete') idle(warm); else addEventListener('load', function () { idle(warm); });
  if (!('IntersectionObserver' in window)) { fr.forEach(go); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { go(e.target); io.unobserve(e.target); } }); }, { rootMargin: '1600px 0px' });
  fr.forEach(function (f) { io.observe(f); });
})();
