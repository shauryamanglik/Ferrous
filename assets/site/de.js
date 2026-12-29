/* Deepak Engineering hero loader: a still of the first frame, then the live scene (de3d.js) on the same frame. */
(function () {
  var D = document.documentElement, vis = document.querySelector('[data-view=de] .ch .vis'); if (!vis || !window.WebGLRenderingContext || D.getAttribute('data-deh') !== 'model') { window.__pg && __pg.live(); return; }
  var SELF = document.currentScript.src, U = function (p) { return new URL(p, SELF).href; }, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, pre = vis.querySelector('.de3d.pre'), hero = vis.closest('.ch'), c = navigator.connection || {};
  if (c.saveData || /(^|-)2g/.test(c.effectiveType || '')) { window.__pg && __pg.live(); return; }
  var wrap = document.createElement('div'); wrap.className = 'de3d loading'; wrap.innerHTML = '<canvas role="img" aria-label="3D view of two coal mill conveyor bodies: a welder on a lift repairs the worn one, the other is restored"></canvas>';
  var btn = vis.querySelector('.de3d-btn') || document.createElement('button'); btn.type = 'button'; btn.className = 'de3d-btn'; if (!btn.firstChild) btn.innerHTML = '<i></i><span></span>'; var lab = btn.querySelector('span'); lab.textContent = 'Tap a spot to repair it';
  vis.insertBefore(wrap, vis.firstChild); if (!btn.parentNode) vis.appendChild(btn); D.classList.add('de3d-on');
  var sc = null, seen = true, raf = 0, last = 0, T = 0, shown = '';
  import(U('de3d.js?v=66b96230')).then(function (m) { return m.make(vis, wrap, { base: U('./'), ver: '?v=acf8e6bf', man: U('3d/loader-man.json?v=229a6f06'), manTex: U('img/loader-man.webp?v=750ca664') }); }).then(function (s) { sc = s; window.__de3d = s; if (window.__pg) __pg.onkill(s.kill); return s.prepare(); }).then(function () {
    sc.size(); sc.draw(0, 0, 0, 0, 16); requestAnimationFrame(function () { sc.draw(0, 0, 0, 0, 16); wrap.classList.remove('loading'); if (pre) setTimeout(function () { pre.classList.add('gone'); }, 700); if (window.__pg) __pg.live(); kick(); });
    new ResizeObserver(function () { sc.size(); kick(); }).observe(wrap); addEventListener('fg-theme', function () { sc.theme(); kick(); });
    btn.addEventListener('click', function (e) { e.stopPropagation(); sc.tap(null); }); new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) kick(); }).observe(wrap); document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); }); addEventListener('pg-active', kick);
  }).catch(function (e) { console.warn('de3d', e); wrap.remove(); window.__pg && __pg.live(); });
  function kick() { if (!raf && sc) { last = 0; raf = requestAnimationFrame(loop); } }
  function loop(n) { raf = 0; if (!seen || document.hidden) return; raf = requestAnimationFrame(loop); if (/\bm(open|closing)\b/.test(document.body.className)) { last = 0; return; } var ms = last ? n - last : 16, dt = Math.min(.05, Math.max(0, ms / 1000)); last = n; T += dt; if (window.__deT) return;
    /* the scroll that takes the hero off the screen also repairs it, from first pixel to last */
    var r = vis.getBoundingClientRect(), y = scrollY, top = r.top + y, span = Math.max(150, top + r.height * .32 - 70), raw = Math.max(0, Math.min(1, (y - 10) / span)); sc.draw(dt, T, RM ? 0 : raw * raw * (3 - 2 * raw), Math.max(0, Math.min(1, y / Math.max(1, hero.offsetHeight))), ms);
    var o = sc.out; if (o.label !== shown) { shown = o.label; lab.textContent = shown; btn.dataset.m = o.mode; } btn.style.setProperty('--rp', o.S.toFixed(3)); btn.style.setProperty('--ro', o.S > .03 && o.S < .97 ? 1 : 0); }
})();
