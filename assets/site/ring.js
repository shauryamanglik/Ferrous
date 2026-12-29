/* home hero ring loader: the real 3D ring takes over from its own first-frame still */
(function () { var me = document.currentScript, src = me && me.getAttribute('data-ring'), go = document.querySelector('.hero img.ring'), P = window.__pg; if (!go || !src || !window.WebGLRenderingContext) { P && P.live(); return; }
  import(new URL('ring3d.js?v=cd6a8525', me.src).href).then(function (m) { return m.start(new URL(src, document.baseURI).href); }).catch(function (e) { console.warn('ring', e); P && P.live(); }); })();
