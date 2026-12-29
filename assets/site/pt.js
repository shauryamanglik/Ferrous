/* Page transitions. <html data-pt="wipe|fade|none"> picks the style (lab.js sets it; default wipe).
   wipe: an irregular furnace glow pours in from the top-left, floods the page, then drains off to the bottom-right and fades on the next page. */
(function () {
  var D = document.documentElement, SS = window.sessionStorage, K = 'ferrousPT';
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mode() { return calm ? 'none' : 'fade'; }
  // furnace glow: soft, irregular blooms of yellow, orange and red pour in from the top-left and flood the page,
  // then on the next page the whole glow drains off toward the bottom-right and fades. Every moving piece is
  // either a tiny gradient tile scaled by the GPU or one feathered cover layer, so it stays smooth on slow phones.
  var COVER = 'linear-gradient(135deg,#f0461c 0,#d8261a 14%,#b3121a 30%,#850b10 50%,#4a0508 74%,#1c0103 100%)';
  var FEATHER = 'linear-gradient(135deg,transparent 0,#000 19%,#000 81%,transparent 100%)';
  // light theme: the same wipe, only the far end of the gradient settles into steel paper instead of black
  var LCOVER = 'linear-gradient(135deg,#f0461c 0,#d8261a 14%,#b3121a 30%,#9a0e18 50%,#7c0a12 74%,#5e070d 100%)';
  var GEO = 'position:fixed;left:-35vw;top:-35vh;width:170vw;height:170vh;pointer-events:none;background:var(--ptc);-webkit-mask-image:' + FEATHER + ';mask-image:' + FEATHER + ';';
  var SCOVER = 'linear-gradient(135deg,#e8341b 0,#b3121a 4%,#34363a 9%,#242526 30%,#1a1a1b 55%,#121213 78%,#0c0c0c 100%)';
  var SLCOVER = 'linear-gradient(135deg,#e8341b 0,#c41a1a 4%,#8d9299 9%,#a9adb3 30%,#c2c5ca 55%,#d7d9dc 78%,#e6e7ea 100%)';
  var css = ':root{--ptc:' + COVER + ';--ptf:#000}html[data-dpt=steel]:not([data-theme=light]){--ptc:' + SCOVER + ';--ptf:#000}html[data-dpt=steel][data-theme=light]{--ptc:' + SLCOVER + '}html[data-dpt=steel] .pt-bl{display:none}html[data-theme=light]{--ptc:' + LCOVER + ';--ptf:#EDEEF0}html[data-theme=light] .pt-cv,html[data-theme=light].pt-cover::after{-webkit-mask-image:' + FEATHER + ',linear-gradient(90deg,transparent 0,#000 9%,#000 91%,transparent 100%),linear-gradient(180deg,transparent 0,#000 9%,#000 91%,transparent 100%)!important;mask-image:' + FEATHER + ',linear-gradient(90deg,transparent 0,#000 9%,#000 91%,transparent 100%),linear-gradient(180deg,transparent 0,#000 9%,#000 91%,transparent 100%)!important;-webkit-mask-composite:source-in,source-in!important;mask-composite:intersect!important}' +
    '.pt-cv{' + GEO + 'z-index:2147483600;will-change:transform,opacity;backface-visibility:hidden}' +
    '.pt-bl{position:fixed;left:0;top:0;width:200px;height:200px;margin:-100px 0 0 -100px;z-index:2147483601;pointer-events:none;will-change:transform,opacity;backface-visibility:hidden}' +
    '.pt-f{position:fixed;inset:0;z-index:2147483600;pointer-events:none;background:var(--ptf);opacity:0;transition:opacity .3s ease}.pt-f.on{opacity:1}' +
    // the arrival cover is pixel-identical to the leaving cover, so the hand-over between pages has no jump
    'html.pt-cover::after{content:""!important;' + GEO.replace(/;/g, '!important;') + 'z-index:2147483599!important;visibility:visible!important;display:block!important;opacity:1!important;animation:none!important;-webkit-mask-image:' + FEATHER + '!important}' +
    // retire the site\'s older built-in ember cover so a page change never plays twice
    'html.pt-out::after,html.pt-in::after,html.pt-hold::after{display:none!important;animation:none!important}';
  // blooms: [colour stops, border-radius, x and y in viewport fractions, size in viewport diagonals, delay ms]
  var BL = [
    ['rgba(255,214,150,.42) 0,rgba(255,140,60,.32) 18%,rgba(240,70,28,.22) 40%,rgba(232,52,27,0) 70%', '52% 48% 61% 39%/45% 57% 43% 55%', .16, .18, .62, 0],
    ['rgba(255,170,96,.38) 0,rgba(250,96,36,.3) 26%,rgba(214,34,22,.2) 48%,rgba(192,20,26,0) 72%', '38% 62% 45% 55%/58% 41% 59% 42%', .5, .3, .55, 50],
    ['rgba(255,130,56,.36) 0,rgba(236,58,28,.28) 30%,rgba(170,16,22,.16) 52%,rgba(138,11,16,0) 74%', '60% 40% 37% 63%/48% 62% 38% 52%', .26, .66, .5, 95],
    ['rgba(250,100,40,.3) 0,rgba(214,34,22,.24) 34%,rgba(120,10,14,.14) 56%,rgba(74,5,8,0) 76%', '44% 56% 66% 34%/62% 37% 63% 38%', .74, .72, .58, 140],
    ['rgba(255,190,120,.26) 0,rgba(255,110,44,.2) 24%,rgba(220,40,24,.12) 50%,rgba(150,12,16,0) 72%', '57% 43% 48% 52%/41% 55% 45% 59%', .82, .2, .4, 80]
  ];
  function T(x, y, sc, r) { return 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + sc.toFixed(3) + ') rotate(' + r + 'deg)'; }
  var canAnim = !!Element.prototype.animate;
  // Web Animations: transform and opacity run on the compositor, so a busy page (scripts booting) can't stutter them
  function glow(dir, done) {
    var W = innerWidth, H = innerHeight, Dg = Math.hypot(W, H);
    var cv = document.createElement('div'); cv.className = 'pt-cv';
    if (!canAnim) { if (dir === 'out') { document.body.appendChild(cv); setTimeout(done, 60); } return; }
    if (dir === 'out') {
      document.body.appendChild(cv);
      var els = BL.map(function (b) { var e = document.createElement('div'); e.className = 'pt-bl'; e.style.background = 'radial-gradient(circle at 50% 50%,' + b[0] + ')'; e.style.borderRadius = b[1]; document.body.appendChild(e); return e; });
      cv.animate([{ transform: 'translate3d(-170vw,-170vh,0)' }, { transform: 'translate3d(0,0,0)' }], { duration: 260, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'both' });
      // blooms surge ahead of the cover, then melt into it before the page changes (so the next page starts from the same frame)
      els.forEach(function (e, i) { var b = BL[i];
        e.animate([{ transform: T(-W * .05, -H * .05, .02, -30), opacity: 0 }, { opacity: 1, offset: .3 }, { transform: T(b[2] * W, b[3] * H, b[4] * Dg / 100 * .85, 0), opacity: 1, offset: .78 }, { transform: T(b[2] * W * 1.05, b[3] * H * 1.05, b[4] * Dg / 100 * .95, 6), opacity: 0 }],
          { duration: 270, delay: b[5] * .2, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' }); });
      setTimeout(function () { if (!window.__ptHold) done && done(); }, 268);
    } else {
      document.body.appendChild(cv);
      // drain toward the bottom-right while fading: the feathered edge keeps it soft
      // light: slide fully off instead of fading (red fading over a light page reads as pink); dark unchanged
      var LT = document.documentElement.getAttribute('data-theme') === 'light';
      var an = cv.animate(LT ? [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(170vw,170vh,0)' }] : [{ transform: 'translate3d(0,0,0)', opacity: 1 }, { transform: 'translate3d(100vw,100vh,0)', opacity: 0 }],
        { duration: 380, easing: 'cubic-bezier(.55,.05,.25,1)', fill: 'both' });
      an.onfinish = function () { if (!window.__ptHold) cv.remove(); };
    }
  }
  var s = document.createElement('style'); s.textContent = css; (document.head || D).appendChild(s);

  // arriving from a transition: cover at once so the new page never flashes, then reveal
  // arriving by reading on past the end of another page: the picture is already the same, so no wipe and no entrance
  try { var fl = SS.getItem('ferrousFlow'); if (fl) { SS.removeItem('ferrousFlow'); SS.removeItem(K); D.classList.add('flowin'); if (fl === 'end') { D.classList.add('flowend'); setTimeout(function () { D.classList.remove('flowend', 'flowend-out'); }, 3000); } } } catch (e) {}
  var came = null; try { came = SS.getItem(K); SS.removeItem(K); } catch (e) {}
  if (came && came !== 'none') {
    D.classList.add('pt-cover');
    var reveal = function () {
      if (came === 'wipe') {
        glow('in'); D.classList.remove('pt-cover');
      } else {
        var f = document.createElement('div'); f.className = 'pt-f on'; document.body.appendChild(f);
        D.classList.remove('pt-cover'); f.getBoundingClientRect(); f.classList.remove('on');
        setTimeout(function () { f.remove(); }, 400);
      }
    };
    var started = false, go = function () { if (started) return; started = true; requestAnimationFrame(function () { requestAnimationFrame(reveal); }); };
    var idle = function () { 'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 140 }) : setTimeout(go, 60); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', idle); else idle();
    setTimeout(function () { D.classList.remove('pt-cover'); }, 2500);   // safety net
  }
  window.__ptGlow = glow;   // test hook
  addEventListener('pageshow', function (e) { if (e.persisted) { D.classList.remove('pt-cover'); document.querySelectorAll('.pt-cv,.pt-bl,.pt-f').forEach(function (x) { x.remove(); }); } });

  // leaving: same-site page links only; in-page anchors, new tabs and downloads behave normally
  var busy = false;
  function leave(href) {
    var m = mode(); if (m === 'none' || busy) { location.href = href; return; }
    busy = true; try { SS.setItem(K, m); } catch (e) {}
    if (m === 'wipe') {
      glow('out', function () { location.href = href; });
    } else {
      var f = document.createElement('div'); f.className = 'pt-f'; document.body.appendChild(f); f.getBoundingClientRect(); f.classList.add('on');
      setTimeout(function () { location.href = href; }, 300);
    }
    setTimeout(function () { busy = false; }, 3000);
  }
  function internal(href) {
    try { var u = new URL(href, location.href); } catch (e) { return null; }
    if (u.origin !== location.origin || !/^https?:$/.test(u.protocol)) return null;
    if (u.pathname === location.pathname && u.search === location.search) return null;   // same page (anchors)
    if (/\.(pdf|zip|jpe?g|png|webp|mp4|xlsx?|docx?)$/i.test(u.pathname)) return null;
    return u.href;
  }
  // capture phase: runs before the site's own quick cover, which then sees defaultPrevented and stands down
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var h = internal(a.href); if (!h) return;
    e.preventDefault(); leave(h);
  }, true);
  // cards that navigate by script (data-href) get the same transition
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('[data-href]'); if (!c || e.target.closest('a,button')) return;
    var h = internal(c.getAttribute('data-href')); if (!h) return;
    e.preventDefault(); e.stopImmediatePropagation(); leave(h);
  }, true);
  // warm the cache on hover / touch so the next page is ready when the wipe ends
  var seen = {};
  function warm(e) {
    var a = e.target.closest && e.target.closest('a[href],[data-href]'); if (!a) return;
    var h = internal(a.getAttribute('href') || a.getAttribute('data-href')); if (!h || seen[h]) return; seen[h] = 1;
    var l = document.createElement('link'); l.rel = 'prefetch'; l.href = h; document.head.appendChild(l);
  }
  document.addEventListener('pointerover', warm, { passive: true }); document.addEventListener('touchstart', warm, { passive: true });
})();
