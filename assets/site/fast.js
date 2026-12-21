/* Speed helpers: Google Maps frames load only when they are about to be seen (each one is ~1 MB of scripts). */
(function () {
  var fr = document.querySelectorAll('iframe[data-msrc]'); if (!fr.length) return;
  function go(f) { if (f.getAttribute('data-msrc')) { f.src = f.getAttribute('data-msrc'); f.removeAttribute('data-msrc'); } }
  if (!('IntersectionObserver' in window)) { fr.forEach(go); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { go(e.target); io.unobserve(e.target); } }); }, { rootMargin: '400px 0px' });
  fr.forEach(function (f) { io.observe(f); });
})();
