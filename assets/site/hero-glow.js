/* Hero glow: dithered (band-free) furnace light, painted off the main thread so page load and transitions stay smooth. */
(function () {
  var hero = document.querySelector('.hero'); if (!hero) return;
  var heats = hero.querySelectorAll('.heat'); if (!heats.length) return;
  // pixel kernel: shared by the worker and the fallback
  function paint(N, corner, p) {
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
      var dx = corner ? N - 1 - i : i, dy = corner ? N - 1 - j : j, t = Math.sqrt(dx * dx + dy * dy) / N / .76, q = (j * N + i) * 4, r = 0, g = 0, b = 0;
      if (t < 1) { var f = Math.pow(1 - t, 1.9) * (1 + .15 * t); r = 255 * Math.pow(f, .85); g = 118 * Math.pow(f, 2.4); b = 62 * Math.pow(f, 4.2); }
      var n1 = Math.random() + Math.random() - 1, n2 = Math.random() + Math.random() - 1, n3 = Math.random() + Math.random() - 1;
      p[q] = r + n1 * 1.6; p[q + 1] = g + n2 * 1.6; p[q + 2] = b + n3 * 1.6; p[q + 3] = 255;
    }
  }
  var worker = null;
  try {
    var src = 'var paint=' + paint.toString() + ';onmessage=function(e){var d=e.data,p=new Uint8ClampedArray(d.N*d.N*4);paint(d.N,d.c,p);postMessage({id:d.id,N:d.N,p:p},[p.buffer])}';
    worker = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
  } catch (e) { worker = null; }
  var jobs = {}, seq = 0;
  function place(h, N, Rcss, corner, p) {
    var c = document.createElement('canvas'); c.width = c.height = N; c.style.width = c.style.height = Rcss + 'px';
    c.getContext('2d').putImageData(new ImageData(p, N, N), 0, 0);
    c.className = 'hglow ' + (corner ? 'b' : 'a'); c.setAttribute('aria-hidden', 'true');
    var old = h.querySelector('.hglow'); if (old) old.remove();
    h.classList.add('hg'); h.appendChild(c);
  }
  if (worker) {
    worker.onmessage = function (e) { var j = jobs[e.data.id]; if (j) { delete jobs[e.data.id]; place(j.h, e.data.N, j.R, j.c, e.data.p); } };
    worker.onerror = function () { worker = null; build(); };
  }
  function build() {
    var vmax = Math.max(innerWidth, innerHeight) / 100, d = Math.min(window.devicePixelRatio || 1, 2);
    heats.forEach(function (h, n) {
      var R = (n ? 24 : 46) * vmax, N = Math.min(Math.ceil(R * d), 2000), c = n ? 1 : 0;
      if (worker) { var id = ++seq; jobs[id] = { h: h, R: R, c: c }; worker.postMessage({ id: id, N: N, c: c }); }
      else { var go = function () { var p = new Uint8ClampedArray(N * N * 4); paint(N, c, p); place(h, N, R, c, p); };   // no workers allowed: wait for idle time
        'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 600); }
    });
  }
  build();
  var g = document.createElement('div'); g.className = 'hgrain'; g.setAttribute('aria-hidden', 'true'); heats[0].parentNode.insertBefore(g, heats[0].nextSibling);
  var w = innerWidth, tm; addEventListener('resize', function () { if (Math.abs(innerWidth - w) < 120) return; w = innerWidth; clearTimeout(tm); tm = setTimeout(build, 300); });
})();
(function () { var h = document.querySelector('.hero'); if (!h) return; var f = function () { document.body.classList.toggle('atop', scrollY < h.offsetHeight * .55); }; f(); addEventListener('scroll', f, { passive: true }); })();
