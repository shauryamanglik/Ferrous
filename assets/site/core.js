/* Ferrous pages engine.
   All pages of the site run inside one document. The page you are on is "active"; its neighbours are fetched, built and even started in 3D while
   you read, then frozen. Going to one is a scroll or a short GPU animation, never a load. Every page keeps its own address, title and HTML file:
   with this file missing, or on any error, links simply work the ordinary way.
   Scripts of a page run inside a "scope": their listeners, timers, frames, observers and document lookups belong to that page and stop with it. */
(function () {
  if (window.__pg) return;
  var W = window, doc = document, D = doc.documentElement, ME = doc.currentScript && doc.currentScript.src || location.href, ROOT = new URL('../../', ME).href;
  var LIVE = /(^|\.)ferrous\.co\.in$|\.vercel\.app$/.test(location.hostname), CHAIN = ['', 'fapl', 'fe', 'de'], NAMES = { '': 'Ferrous Group', fapl: 'Ferrous Automations', fe: 'Ferrous Engineering', de: 'Deepak Engineering' };
  var calmM = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(max-width:820px),(pointer:coarse)').matches;
  var act = null, cur = null, pages = {}, html = {}, texts = {}, NAT = {};
  D.classList.add('j3');
  /* the one small line of text under a company's 3D hero: same place, same look on all three pages */
  W.__hctl = function (vis, items, pick, label) { var o = vis.querySelector('.hctl'); if (o) o.remove(); var e = doc.createElement('div'), at = -1; e.className = 'hctl'; e.setAttribute('role', 'group'); e.setAttribute('aria-label', label);
    var bs = items.map(function (t, i) { var b = doc.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', function (ev) { ev.stopPropagation(); pick(i); }); e.appendChild(b); return b; }); vis.appendChild(e);
    return { el: e, at: function () { return at; }, set: function (i) { if (i === at) return; at = i; bs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); }, off: function () { e.remove(); } }; };

  /* ---------- scopes ---------- */
  function Page(key) { this.key = key; this.root = null; this.vars = {}; this.off = []; this.obs = []; this.tm = new Set(); this.q = []; this.kills = []; this.gl = []; this.frozen = false; this.dead = false; this.flow = false; this.top = 0; this.live = false; this.wait = []; }
  function scope() { return cur || act; }
  function run(s, f, self, args) { var p = cur; cur = s; try { return f.apply(self, args || []); } finally { cur = p; } }
  var OUT = /^(pointer|mouse|touch|key|click|wheel|dblclick|contextmenu|hashchange|scroll$)/;
  function owner(n) { return n && n.closest ? n.closest('.pg') : n && n.parentElement ? n.parentElement.closest('.pg') : null; }
  /* what belongs to the site and not to a page (the preview panel): it outlives the page that made it and always works on the page you are on */
  var SHARED = new Page(null); var wraps = new WeakMap();
  function wrapped(s, f, gate) { var m = wraps.get(f); if (!m) wraps.set(f, m = new Map()); var k = gate ? 'g' : 'n', o = m.get(s); if (!o) m.set(s, o = {}); if (o[k]) return o[k];
    return o[k] = function (e) { if (s === SHARED) return run(act, f, this, arguments); if (s.dead) return; if (gate && e && OUT.test(e.type)) { var r = e.type === 'scroll' ? null : owner(e.target); if (r ? r !== s.root : s !== act) return; } return run(s, f, this, arguments); }; }
  var ET = EventTarget.prototype, add = ET.addEventListener, rem = ET.removeEventListener;
  ET.addEventListener = function (t, f, o) { var s = scope(), me = this || W; if (!s || typeof f !== 'function') return add.call(me, t, f, o); var g = me === W || me === doc || me === D || me === doc.body, w = wrapped(s, f, g); if (g || me instanceof MediaQueryList) s.off.push([me, t, w, o]); return add.call(me, t, w, o); };
  ET.removeEventListener = function (t, f, o) { var me = this || W; if (typeof f === 'function') { var m = wraps.get(f); if (m) m.forEach(function (x) { if (x.g) rem.call(me, t, x.g, o); if (x.n) rem.call(me, t, x.n, o); }); } return rem.call(me, t, f, o); };
  var raf = W.requestAnimationFrame.bind(W), caf = W.cancelAnimationFrame.bind(W), sto = W.setTimeout.bind(W), sti = W.setInterval.bind(W), cto = W.clearTimeout.bind(W), cti = W.clearInterval.bind(W), qid = -1;
  W.requestAnimationFrame = function (f) { var s = scope(); if (!s) return raf(f); if (s.dead) return 0; if (s.frozen || still) { s.q.push({ id: --qid, f: f }); return qid; } return raf(function (t) { if (s.dead) return; if (s.frozen || still) { s.q.push({ id: --qid, f: f }); return; } run(s, f, W, [t]); }); };
  W.cancelAnimationFrame = function (id) { if (id < 0) { var s = scope(); if (s) s.q = s.q.filter(function (x) { return x.id !== id; }); } else caf(id); };
  W.setTimeout = function (f, ms) { var s = scope(); if (!s || typeof f !== 'function') return sto.apply(W, arguments); var a = [].slice.call(arguments, 2); return sto(function () { if (!s.dead) run(s, f, W, a); }, ms); };
  W.setInterval = function (f, ms) { var s = scope(); if (!s || typeof f !== 'function') return sti.apply(W, arguments); var a = [].slice.call(arguments, 2), id = sti(function () { if (s.dead) return cti(id); if (!s.frozen) run(s, f, W, a); }, ms); s.tm.add(id); return id; };
  if (W.requestIdleCallback) { var ric = W.requestIdleCallback.bind(W); W.requestIdleCallback = function (f, o) { var s = scope(); return ric(function (d) { if (!s) f(d); else if (!s.dead) run(s, f, W, [d]); }, o); }; }
  ['IntersectionObserver', 'ResizeObserver', 'MutationObserver'].forEach(function (n) { var C = W[n]; if (!C) return; NAT[n] = C; W[n] = class extends C { constructor(cb, o) { var s = scope(); super(s ? function () { if (!s.dead) run(s, cb, this, arguments); } : cb, o); if (s) s.obs.push(this); } }; });
  var then = Promise.prototype.then; Promise.prototype.then = function (a, b) { var s = cur; if (!s) return then.call(this, a, b); var w = function (f) { return typeof f === 'function' ? function (v) { return run(s, f, undefined, [v]); } : f; }; return then.call(this, w(a), w(b)); };
  var gc = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t) { var c = gc.apply(this, arguments), s = scope(); if (c && s && /webgl/.test(t) && s.gl.indexOf(c) < 0) { s.gl.push(c); add.call(this, 'webglcontextlost', function () { if (this.isConnected) { this.style.visibility = 'hidden'; lost(s); } }); } return c; };
  /* the graphics chip can drop every 3D picture at once (sleep, a second screen, memory). The still behind it shows at once and the page is built again, quietly */
  var heals = []; function lost(s) { if (s.dead || s.ill) return; s.ill = true; if (s.root) s.root.classList.add('gl-lost'); sto(heal, 350); }
  function heal() { var n = performance.now(); if (doc.hidden) return sto(heal, 1200); Object.keys(pages).forEach(function (k) { if (pages[k].ill && pages[k] !== act) kill(pages[k]); }); if (!act || !act.ill) { sto(plan, 1500); return; } heals = heals.filter(function (t) { return n - t < 120000; }); if (heals.length > 2) return; if (!free() || n - lastMove < 400) return sto(heal, 300); heals.push(n);
    var o = act, k = o.key; if (k === null) return; delete pages[k]; var p = build(k, true); p.ready.then(function f() { if (p.dead || act !== o) return; if (!free() || performance.now() - lastMove < 160) return sto(f, 80); if (!p.warm) { pages[k] = p; return; } jumping = 2; swap(p, { pop: 1, y: rawY(), fx: function (go, end) { go(); two(function () { end(); kill(o); sto(plan, 1500); }); } }); }); }
  /* document lookups see the page's own elements first, then what belongs to no page (panel, styles) */
  var DP = Document.prototype, qs = DP.querySelector, qa = DP.querySelectorAll, gi = DP.getElementById;
  function multi() { return act && act.root && pagesIn > 1; } var pagesIn = 1;
  doc.querySelector = function (q) { var s = scope(); if (!s || !s.root || !multi()) return qs.call(doc, q); var r = s.root.querySelector(q); if (r) return r; var l = qa.call(doc, q); for (var i = 0; i < l.length; i++) if (!l[i].closest('.pg')) return l[i]; return null; };
  doc.querySelectorAll = function (q) { var s = scope(); if (!s || !s.root || !multi()) return qa.call(doc, q); return [].filter.call(qa.call(doc, q), function (e) { var r = e.closest('.pg'); return !r || r === s.root; }); };
  doc.getElementById = function (id) { var s = scope(); if (s && s.root && multi()) { var r = s.root.querySelector('[id="' + String(id).replace(/["\\]/g, '\\$&') + '"]'); if (r) return r; } return gi.call(doc, id); };
  /* scroll position as the page itself would know it */
  var yD = Object.getOwnPropertyDescriptor(W, 'scrollY') || Object.getOwnPropertyDescriptor(Object.getPrototypeOf(W), 'scrollY'), rawY = function () { return yD && yD.get ? yD.get.call(W) : W.pageYOffset; }, yOver = null;
  function localY() { var s = scope(), y = rawY(); return !s || !s.root ? y : s.flow ? Math.max(0, y - s.top) : 0; }
  try { Object.defineProperty(W, 'scrollY', { configurable: true, get: localY }); if (yD && yD.get) Object.defineProperty(W, 'pageYOffset', { configurable: true, get: localY }); } catch (e) {}
  var st = W.scrollTo.bind(W); W.scrollTo = function (a, b) { var s = scope(), t = s && s.flow ? s.top : 0; if (s && s !== act && pagesIn > 1) return; if (a && typeof a === 'object') { var o = {}; for (var k in a) o[k] = a[k]; if (o.top != null) o.top = +o.top + t; return st(o); } return st(a, b + t); };
  /* values the page scripts keep on window, one set per page */
  ['__A', '__G', '__R', '__CL', '__spy', '__ly', '__noTuckUntil', '__heroFix', '__cpFix'].forEach(function (n) { var glob; Object.defineProperty(W, n, { configurable: true, get: function () { var s = scope(); return s ? s.vars[n] : glob; }, set: function (v) { var s = scope(); if (s) s.vars[n] = v; else glob = v; } }); });

  /* ---------- quiet moments ---------- */
  var lastMove = 0, touching = false, lastScroll = 0;
  add.call(W, 'scroll', function () { lastScroll = lastMove = performance.now(); }, { passive: true, capture: true });
  ['touchstart', 'touchend', 'touchcancel'].forEach(function (k) { add.call(W, k, function (e) { touching = e.touches.length > 0; lastMove = performance.now(); }, { passive: true, capture: true }); });
  ['wheel', 'keydown', 'pointerdown'].forEach(function (k) { add.call(W, k, function () { lastMove = performance.now(); }, { passive: true, capture: true }); });
  function idle(p, max) { var t0 = performance.now(); return new Promise(function (ok) { (function f() { var n = performance.now(); if (p && (p === act || p.rush)) return sto(ok, 0); if ((!touching && n - lastMove > 180 && !moving) || n - t0 > (max || 2500)) return W.requestIdleCallback ? ric(function () { ok(); }, { timeout: p && p.soon ? 40 : 200 }) : sto(ok, 12); sto(f, 50); })(); }); }

  /* ---------- addresses ---------- */
  function keyOf(u) { try { u = new URL(u, location.href); } catch (e) { return null; } if (u.href.indexOf(ROOT) !== 0) return null; var p = u.pathname.slice(new URL(ROOT).pathname.length).replace(/index\.html$/, '').replace(/\/+$/, ''); if (p === '') return ''; return /^(fapl|fe|de|careers(\/[\w-]+)?)$/.test(p) ? p : null; }
  function fileOf(k) { return LIVE ? ROOT + k : ROOT + (k ? k + '/' : '') + 'index.html'; }
  var addr = fileOf;
  function text(u) { return texts[u] || (texts[u] = fetch(u, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error(r.status + ' ' + u); return r.text(); })); }
  function getHtml(k) { return html[k] || (html[k] = text(fileOf(k)).catch(function (e) { delete html[k]; delete texts[fileOf(k)]; throw e; })); }

  /* ---------- never an empty screen ----------
     1. sections that fade in as you reach them are shown at once when you move fast, and well before you reach them otherwise
     2. every picture of the page you are on, then of the next ones, is fetched as soon as the page itself has loaded, not when you get to it */
  var RV = '.rv,.sp,.card,.units,.ti', ly0 = 0, lt0 = 0, fastT = 0, chk = 0;
  function show(p, all) { if (!p || !p.root) return; if (!p.hid) p.hid = [].slice.call(p.root.querySelectorAll(RV)); var H = innerHeight; p.hid = p.hid.filter(function (e) { if (e.classList.contains('in') || !e.isConnected) return false; if (!all) { var r = e.getBoundingClientRect(); if (!r.height && !r.width) return true; if (r.top > H * 1.9 || r.bottom < -H * .9) return true; } e.classList.add('in'); return false; }); }
  add.call(W, 'scroll', function () { var n = performance.now(), y = rawY(), dt = Math.max(1, n - lt0), dy = Math.abs(y - ly0); lt0 = n; ly0 = y; if (moving || !(dy / Math.min(dt, 120) > 1.5 || dy > innerHeight * .4)) return; if (!fastT) D.classList.add('pg-fast'); cto(fastT); fastT = sto(function () { fastT = 0; D.classList.remove('pg-fast'); }, 260); if (n - chk > 50) { chk = n; show(act); } }, { passive: true, capture: true });
  function pics(p) { if (!p || !p.root || p.pics || thrift()) return p && p.pics || Promise.resolve(); var m = new Map(); p.root.querySelectorAll('img[loading=lazy]').forEach(function (i) { if (i.className === 'gif' && D.classList.contains('j3')) return; var k = i.getAttribute('srcset') || i.getAttribute('src'); if (!k) return; if (!m.has(k)) m.set(k, []); m.get(k).push(i); }); var l = Array.from(m.values()), j = 0;
    function one() { if (p.dead || j >= l.length) return Promise.resolve(); var g = l[j++]; g.forEach(function (i) { i.loading = 'eager'; }); return new Promise(function (ok) { var i = g[0]; if (i.complete) return sto(ok, 0); add.call(i, 'load', ok, { once: true }); add.call(i, 'error', ok, { once: true }); sto(ok, 8000); }).then(one); }
    return p.pics = Promise.all([one(), one(), one(), one(), one(), one()]); }
  /* the pictures that are on screen right now, ready to be drawn */
  function drawn(p, max) { var H = innerHeight, l = [].filter.call(p.root.querySelectorAll('img'), function (i) { var r = i.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < H; }).slice(0, 24); l.forEach(function (i) { i.loading = 'eager'; }); return Promise.race([Promise.all(l.map(function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })), new Promise(function (ok) { sto(ok, max); })]); }

  /* ---------- building a page ---------- */
  var csOver = null, csD = Object.getOwnPropertyDescriptor(DP, 'currentScript'); try { Object.defineProperty(doc, 'currentScript', { configurable: true, get: function () { return csOver || csD.get.call(doc); } }); } catch (e) {}
  function inject(p, holder, code) { var s = doc.createElement('script'); s.textContent = code; csOver = holder.hasAttribute('src') || holder.dataset.keep ? holder : null; try { run(p, function () { holder.parentNode.insertBefore(s, holder.nextSibling); }); } finally { csOver = null; } s.remove(); }
  function build(k, rush, soon) {
    var p = pages[k]; if (p) { if (rush) p.rush = true; return p; }
    p = pages[k] = new Page(k); p.rush = !!rush; p.soon = !!soon; makeRoom(p);
    p.dom = getHtml(k).then(function (t) { if (p.dead) throw 0; return idle(p, 220).then(function () { return t; }); }).then(function (t) {
      var base = fileOf(k) + (LIVE && k ? '/' : ''), rel = new URL('.', LIVE && k ? ROOT + k + '/' : fileOf(k)).href;
      t = t.replace(/(["'(])((?:\.\.\/)*)assets\//g, function (m, q) { return q + ROOT + 'assets/'; });
      var x = new DOMParser().parseFromString(t, 'text/html'), src = x.querySelector('.pg') || x.body; p.title = x.title; p.desc = (x.querySelector('meta[name=description]') || { content: '' }).content;
      x.querySelectorAll('a[href],[data-href]').forEach(function (a) { var n = a.hasAttribute('data-href') ? 'data-href' : 'href', h = a.getAttribute(n); if (!h || /^(#|mailto:|tel:|https?:|data:|javascript:)/.test(h)) return; a.setAttribute(n, new URL(h, rel).href); });
      x.querySelectorAll('head style[id]').forEach(function (s) { if (!gi.call(doc, s.id)) doc.head.appendChild(doc.importNode(s, true)); });
      /* a stylesheet only that page uses (the home page's ring) comes along with it */
      x.querySelectorAll('head link[rel=stylesheet][href]').forEach(function (l) { var u; try { u = new URL(l.getAttribute('href'), rel); } catch (e) { return; } if (u.origin !== location.origin && u.href.indexOf(ROOT) !== 0 || [].some.call(doc.styleSheets, function (o) { return o.href && new URL(o.href).pathname === u.pathname; }) || qs.call(doc, 'link[data-p="' + u.pathname + '"]')) return; var n = doc.createElement('link'); n.rel = 'stylesheet'; n.dataset.p = u.pathname; n.href = u.href; var f = qs.call(doc, 'link[href*="lab.css"]'); if (f) f.parentNode.insertBefore(n, f); else doc.head.appendChild(n); });
      x.querySelectorAll('head script[src]').forEach(function (s) { var u = s.getAttribute('src'); if (/^https?:/.test(u) && u.indexOf(ROOT) !== 0 && ![].some.call(doc.scripts, function (o) { return o.src === u; })) { var n = doc.createElement('script'); n.src = u; n.async = true; doc.head.appendChild(n); } });
      var root = p.root = doc.createElement('div'); root.className = 'pg pg-new'; root.dataset.key = k; var S = [];
      while (src.firstChild) { root.appendChild(doc.adoptNode(src.firstChild)); }
      root.querySelectorAll('.lab-p').forEach(function (e) { e.remove(); });
      root.querySelectorAll('script').forEach(function (s) { var ty = s.getAttribute('type') || ''; if (/json|importmap/.test(ty)) { s.remove(); return; } S.push(s); });
      /* scripts are held until their turn, each in a quiet moment, each in place */
      var hold = S.map(function (s) { var h = doc.createElement('script'); [].forEach.call(s.attributes, function (a) { if (a.name !== 'type') h.setAttribute(a.name, a.value); }); h.type = 'text/held'; var c = s.textContent; s.replaceWith(h); return { h: h, code: c, src: s.getAttribute('src'), defer: s.hasAttribute('defer') || s.hasAttribute('async') }; });
      hold.forEach(function (o) { if (o.src) o.text = text(new URL(o.src, ROOT).href); });
      place(root, k); pagesIn = doc.getElementsByClassName('pg').length;
      hold.sort(function (a, b) { return a.defer - b.defer; });
      var ls0 = qs.call(doc, 'script[src*="assets/site/lab.js"]'), lab = text(ls0 ? ls0.src : ROOT + 'assets/site/lab.js'), chainP = lab.then(function (c) { var h = doc.createElement('script'); h.type = 'text/held'; h.setAttribute('src', ROOT + 'assets/site/lab.js'); root.insertBefore(h, root.firstChild); inject(p, h, c); });
      hold.forEach(function (o) { if (/\/(core|pt|onward|lab)\.js/.test(o.src || '')) return; chainP = chainP.then(function () { return idle(p, p.soon ? 90 : 300); }).then(function () { return o.text || o.code; }).then(function (c) { if (p.dead) throw 0; inject(p, o.h, c); }); });
      return chainP.then(function () { run(p, function () { W.dispatchEvent(new Event('pg-built')); }); if (W.Tally && root.querySelector('[data-tally-src]')) try { W.Tally.loadEmbeds(); } catch (e) {} p.built = true; });
    });
    p.dom.catch(function (e) { if (e !== 0) console.warn('pages', k, e); kill(p); });
    p.ready = p.dom.then(function () { if (p.live || !p.root.querySelector('[data-live]')) return; return new Promise(function (ok) { p.wait.push(ok); sto(ok, 5000); }); }).then(function () { return new Promise(function (ok) { sto(ok, 120); }); }).then(function () { p.warm = true; pics(p); doze(p); if (p !== act && !p.flow) freeze(p); arrange(); }).catch(function () {});
    return p; }
  function place(root, k) { var i = CHAIN.indexOf(k), all = [].slice.call(doc.getElementsByClassName('pg')), before = null; if (i >= 0) all.forEach(function (r) { var j = CHAIN.indexOf(r.dataset.key); if (before === null && (j > i || j < 0)) before = r; }); doc.body.insertBefore(root, before || (all.length ? all[all.length - 1].nextSibling : doc.body.firstChild)); }
  function kill(p) { if (p.dead || p === act) return; p.dead = true; p.kills.forEach(function (f) { try { f(); } catch (e) {} }); p.off.forEach(function (o) { rem.call(o[0], o[1], o[2], o[3]); }); p.obs.forEach(function (o) { o.disconnect(); }); p.tm.forEach(cti); p.gl.forEach(function (g) { try { var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) {} }); if (p.root) p.root.remove(); if (pages[p.key] === p) delete pages[p.key]; pagesIn = Math.max(1, doc.getElementsByClassName('pg').length); }
  /* memory: a phone keeps three pages alive, a computer five */
  var lastFrom = null;
  function makeRoom(p) { var max = phone ? 3 : 5, l = Object.keys(pages).map(function (k) { return pages[k]; }).filter(function (x) { return x !== p && x !== act && !(x.flow && seenNow(x)); }); var n = Object.keys(pages).length; l.sort(function (a, b) { return (b === lastFrom ? -1 : dist(b)) - (a === lastFrom ? -1 : dist(a)); }); /* the page you just left is the likeliest to be wanted again */ while (n > max && l.length) { kill(l.shift()); n--; } }
  function dist(x) { var a = CHAIN.indexOf(act ? act.key : ''), b = CHAIN.indexOf(x.key); return b < 0 || a < 0 ? 9 : Math.abs(a - b); }
  function seenNow(x) { var r = x.root && x.root.getBoundingClientRect(); return r && r.bottom > 0 && r.top < innerHeight; }
  function freeze(p) { if (p.frozen) return; p.frozen = true; if (p.root) { p.root.classList.add('pg-rest'); smil(p.root, false); } }
  function thaw(p) { if (!p.frozen) return; p.frozen = false; p.root.classList.remove('pg-rest'); [].forEach.call(p.root.querySelectorAll('.zz'), function (x) { x.__z = undefined; }); if (p.dz) { p.dz = false; } sto(function () { if (p.root) [].concat([].slice.call(p.root.children), [].slice.call((p.root.querySelector('main') || p.root).children)).forEach(function (x) { if (dozer) dozer.unobserve(x); }); doze(p); }, 60); var q = p.q; p.q = []; q.forEach(function (o) { try { run(p, o.f, W, [performance.now()]); } catch (e) { console.warn(e); } }); }

  /* ---------- sleep: whatever cannot be seen does not move. Sections off the screen and pages that wait stop their animations, drawn (CSS) and built in (SVG) ---------- */
  function smil(el, on) { [].forEach.call(el.querySelectorAll('svg'), function (v) { if (v.ownerSVGElement || !v.pauseAnimations) return; if (v.__sm === undefined) v.__sm = !!v.querySelector('animate,animateTransform,animateMotion,set'); if (v.__sm) try { on ? v.unpauseAnimations() : v.pauseAnimations(); } catch (e) {} }); }
  var dozer = NAT.IntersectionObserver && new NAT.IntersectionObserver(function (es) { es.forEach(function (e) { var on = e.isIntersecting; if (e.target.__z === !on) return; e.target.__z = !on; e.target.classList.toggle('zz', !on); smil(e.target, on); }); }, { rootMargin: '90px 0px' });
  function doze(p) { if (!dozer || !p || !p.root || p.dz) return; p.dz = true; var m = p.root.querySelector('main'), l = [].slice.call(p.root.children); if (m) l = l.concat([].slice.call(m.children)); l.forEach(function (x) { if (/^(SECTION|FOOTER|DIV|ARTICLE|HEADER)$/.test(x.tagName) && !x.matches('.nav,.mnav,.lab-p,.prog,.cur,.cur-r,.pg-stage')) dozer.observe(x); }); }

  /* ---------- arranging the long page ---------- */
  /* only the page you read is in the document, so its end is a real end. The next one waits, built and drawn, and is swapped in */
  function nx() { return D.getAttribute('data-nx') || 'ember'; }
  function joined() { return false; }
  var gap = 0;
  function measure() { if (act && act.root) { act.top = 0; act.h = act.root.offsetHeight; } }
  function byRoot(r) { return pages[r.dataset.key]; }
  var pend = 0; function arrange() { cto(pend); pend = sto(function f() { if (touching || moving || performance.now() - lastScroll < 220) { pend = sto(f, 120); return; } arrangeNow(); }, 30); }
  function arrangeNow(keep) { if (!act) return; var i = CHAIN.indexOf(act.key), want = {}; want[act.key] = 1; if (i >= 0 && joined()) { for (var a = i + 1; a < 4 && pages[CHAIN[a]] && pages[CHAIN[a]].warm; a++) want[CHAIN[a]] = 1; for (a = i - 1; a >= 0 && pages[CHAIN[a]] && pages[CHAIN[a]].warm; a--) want[CHAIN[a]] = 1; }
    var y = rawY() - (act.flow ? act.top : 0), changed = false;
    Object.keys(pages).forEach(function (k) { var p = pages[k]; if (!p.root) return; var f = !!want[k]; if (f === p.flow && (f || p === act || p.root.classList.contains('pg-new') || !p.warm)) return; changed = true; p.flow = f; p.root.classList.toggle('pg-in', f); if (f) p.root.classList.remove('pg-new'); else if (p.warm) p.root.classList.add('pg-new'); });
    measure(); if (changed && !keep) { var t = y + act.top; if (Math.abs(rawY() - t) > .5) st({ top: t, behavior: 'instant' }); } watch(); }
  /* which pages run: only what can be seen, plus a margin */
  function watch() { Object.keys(pages).forEach(function (k) { var p = pages[k]; if (!p.root || (!p.warm && p !== act)) return; if (!p.flow) { if (p !== act) freeze(p); return; } var r = p.root.getBoundingClientRect(), m = innerHeight * .6; if (p === act || (r.bottom > -m && r.top < innerHeight + m)) thaw(p); else freeze(p); }); }
  /* the graphite background is the home page's own; every other page is black */
  function ground(p) { if (p.key === '') D.setAttribute('data-hx', '1'); else D.removeAttribute('data-hx'); }
  function setActive(p, how) { if (act === p) return; var o = act; act = p; if (o && o.root) o.root.classList.remove('act'); p.root.classList.add('act'); p.root.removeAttribute('aria-hidden'); ground(p); thaw(p);
    if (p.title) doc.title = p.title; var m = qs.call(doc, 'meta[name=description]'); if (m && p.desc) m.content = p.desc;
    if (how === 'scroll') try { history.replaceState({ pg: p.key }, '', addr(p.key)); } catch (e) {}
    run(p, function () { W.dispatchEvent(new Event('scroll')); W.dispatchEvent(new Event('pg-active')); }); sto(plan, 300); }
  /* ---------- from one company to the next: a stop, a weight, and a change that runs on the graphics chip ---------- */
  var moving = false, still = false, stage = null, V = null, L = null, G = null, E = null, pl = { dir: 0, px: 0, show: 0, t: 0, run: false }, sw = { t: -1e9, v: 0, fresh: true, edge: false, since: 0 };
  var PULL = { a: .11, b: .27, 0: .5, 1: .8, 2: 1.15, 3: 1.55, 4: 2 }; function lvl(d) { return PULL[D.getAttribute(d > 0 ? 'data-nwd' : 'data-nwu')] || (d > 0 ? .27 : .5); }
  function endY() { return Math.max(0, D.scrollHeight - innerHeight); }
  function nextOf(d) { var i = act ? CHAIN.indexOf(act.key) : -1, k = i < 0 ? undefined : CHAIN[i + d]; return k === undefined ? null : k; }
  function atEdge(d) { return d > 0 ? rawY() >= endY() - 2 : rawY() <= 1; }
  function free() { var b = doc.body.classList; return !moving && !jumping && !calmM && act && !b.contains('mopen') && !b.contains('mclosing') && !b.contains('lock') && !b.contains('gq-open') && !W.__pgHold; }
  function inPanel(e) { return e.target && e.target.closest && e.target.closest('.lab-p,.lb,.mnav,iframe'); }
  function set() { if (stage) return; stage = doc.createElement('div'); stage.className = 'pg-stage'; stage.setAttribute('aria-hidden', 'true'); stage.innerHTML = '<i class="g"></i><i class="e"></i><i class="v"></i><i class="l"></i>'; doc.body.appendChild(stage); G = stage.children[0]; E = stage.children[1]; V = stage.children[2]; L = stage.children[3]; }
  /* while you pull: the page dims a little and a line grows along its edge. Three elements, nothing else is touched */
  function paint() { var q = pl.show, d = pl.dir, m = nx(); set(); stage.className = 'pg-stage on ' + (d > 0 ? 'dn ' : 'up ') + m; V.style.transform = ''; if (m === 'dark') { E.style.opacity = Math.min(1, q * 1.6).toFixed(3); E.style.transform = 'translate3d(0,' + (d * (1 - q) * 58).toFixed(2) + '%,0) scaleY(' + d + ')'; } V.style.opacity = ((m === 'dark' ? .34 : m === 'ember' ? .5 : .28) * q).toFixed(3); L.style.opacity = Math.min(1, q * 2.5).toFixed(3); L.style.transform = 'translate3d(0,' + (-d * 30 * q).toFixed(2) + 'px,0) scaleX(' + (.06 + .94 * q).toFixed(4) + ')'; G.style.opacity = (q * q).toFixed(3); if (q <= .001) stage.className = 'pg-stage'; }
  function ease() { if (pl.run) return; pl.run = true; var last = performance.now(); (function f() { var n = performance.now(), dt = Math.min(50, n - last); last = n; if (moving) { pl.run = false; return; } if (!pl.held && n - pl.t > 620) pl.px *= Math.exp(-dt / 150); var want = Math.min(1, pl.px / (lvl(pl.dir) * innerHeight)); want = 1 - Math.pow(1 - want, 1.7); pl.show += (want - pl.show) * (1 - Math.exp(-dt / 70)); if (pl.px < 2 && pl.show < .004) { pl.px = pl.show = 0; paint(); pl.run = false; return; } paint(); raf(f); })(); }
  /* the pull stays full while the next page finishes */
  function ease0() { pl.show = Math.max(pl.show, .7); paint(); (function f() { if (!pl.held || !moving || pl.show >= 1) return; pl.show = Math.min(1, pl.show + .04); paint(); raf(f); })(); }
  function tug(d, px) { if (pl.dir !== d) { pl.px = 0; pl.dir = d; } if (!pages[nextOf(d)]) build(nextOf(d), true); else pages[nextOf(d)].rush = true; pl.px += px; pl.t = performance.now(); if (pl.px >= lvl(d) * innerHeight) pass(d); else ease(); }
  /* wheel and trackpad. One swing is one swing: judged by the hand (the event's own clock and speed). A swing that began before the end stops at the end */
  add.call(W, 'wheel', function (e) { if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; var dl = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1); if (!dl) return; var g = e.timeStamp - sw.t, v = Math.abs(dl) / Math.max(8, Math.min(100, g)), d = dl > 0 ? 1 : -1; sw.fresh = g > 170 || d !== sw.d || v > sw.v * 1.8 + .3; sw.t = e.timeStamp; sw.d = d; sw.v = Math.max(v, sw.fresh ? 0 : sw.v * .9);
    var edge = atEdge(d); if (!edge) { sw.edge = false; sw.since = 0; return; } if (sw.fresh) sw.edge = true; else if (!sw.edge) { if (!sw.since) sw.since = e.timeStamp; if (e.timeStamp - sw.since > 1600) sw.edge = true; }
    if (!sw.edge || !free() || nextOf(d) === null || inPanel(e)) return; tug(d, Math.abs(dl)); }, { passive: true, capture: true });
  /* fingers: a swipe that starts at the end, far or fast enough */
  var tc = null; add.call(W, 'touchstart', function (e) { tc = null; if (e.touches.length !== 1 || !free() || inPanel(e)) return; var t = e.touches[0]; tc = { x: t.clientX, y: t.clientY, dn: atEdge(1) && nextOf(1) !== null, up: atEdge(-1) && nextOf(-1) !== null, h: [[e.timeStamp, t.clientY]] }; if (!tc.dn && !tc.up) tc = null; }, { passive: true, capture: true });
  add.call(W, 'touchmove', function (e) { if (!tc || !free()) return; var t = e.touches[0], dy = tc.y - t.clientY, d = dy > 0 ? 1 : -1; if (!tc.on) { if (Math.abs(dy) < 9) return; if (Math.abs(t.clientX - tc.x) > Math.abs(dy) * .8 || !(d > 0 ? tc.dn : tc.up)) { tc = null; return; } tc.on = d; } tc.h.push([e.timeStamp, t.clientY]); if (tc.h.length > 6) tc.h.shift(); var px = Math.max(0, dy * tc.on); if (pl.dir !== tc.on) pl.show = 0; pl.dir = tc.on; pl.held = true; pl.px = px * TOUCH; pl.t = performance.now(); if (!pages[nextOf(tc.on)]) build(nextOf(tc.on), true); if (pl.px >= lvl(tc.on) * innerHeight) { pl.held = false; pass(tc.on); tc = null; } else ease(); }, { passive: true, capture: true });
  var TOUCH = 1.75; function lift(e) { pl.held = false; if (!tc || !tc.on || !free()) { tc = null; return; } var a = tc.h[0], b = tc.h[tc.h.length - 1], v = Math.max(0, (a[1] - b[1]) * tc.on / Math.max(16, b[0] - a[0])), d = tc.on; if (e.type === 'touchcancel' || e.timeStamp - b[0] > 90) v = 0; tc = null; pl.t = performance.now() - 560; if (pl.px + Math.min(4, v) * 190 * TOUCH >= lvl(d) * innerHeight) pass(d); else ease(); }
  add.call(W, 'touchend', lift, { passive: true, capture: true }); add.call(W, 'touchcancel', lift, { passive: true, capture: true });
  add.call(W, 'keydown', function (e) { var d = /^(PageDown|ArrowDown|End)$/.test(e.key) || e.key === ' ' && !e.shiftKey ? 1 : /^(PageUp|ArrowUp|Home)$/.test(e.key) || e.key === ' ' ? -1 : 0; if (!d || e.repeat || e.defaultPrevented || !free() || !atEdge(d) || nextOf(d) === null || (e.target.closest && e.target.closest('input,textarea,select,button,a,[contenteditable],[tabindex],.lab-p'))) return; tug(d, lvl(d) * innerHeight * .4); });
  /* the scroll that changes the page ends with it. A trackpad keeps sending the same swing for seconds and it cannot be cancelled, so the document itself is made
     unscrollable (scripts still can) from the moment a page gives way until the hand is quiet, or clearly swings again. It also stays pinned to the edge it landed on */
  var hold = null;
  function pinY() { return hold.d > 0 ? 0 : endY(); }
  function pin() { if (hold && hold.at && Math.abs(rawY() - pinY()) > 1) st({ top: pinY(), behavior: 'instant' }); }
  function holdOn(d) { if (hold) holdOff(); hold = { d: d, at: 0, w: sw.t, v: 0, lo: 1e9, up: 0, tr: [] }; D.classList.add('pg-hold'); add.call(W, 'wheel', heldW, { passive: false, capture: true }); add.call(W, 'touchmove', heldT, { passive: false, capture: true }); add.call(W, 'touchstart', heldS, { passive: true, capture: true }); add.call(W, 'scroll', pin, { passive: true, capture: true }); }
  function holdOff() { if (!hold) return; cti(hold.tm); hold = null; D.classList.remove('pg-hold'); rem.call(W, 'wheel', heldW, { capture: true }); rem.call(W, 'touchmove', heldT, { capture: true }); rem.call(W, 'touchstart', heldS, { capture: true }); rem.call(W, 'scroll', pin, { capture: true }); sw.edge = false; sw.since = 0; }
  function holdLand() { if (!hold) return; var h = hold, t0 = h.at = performance.now(); h.lo = 1e9; h.up = 0; h.tr = []; pin(); h.tm = sti(function () { var n = performance.now(); pin(); if (n - t0 > 3200 || (n - t0 > 120 && n - h.w > 130 && !touching)) holdOff(); }, 30); }
  function heldT(e) { if (e.cancelable) e.preventDefault(); } function heldS() { if (hold && hold.at) holdOff(); }   /* a new finger is a new wish */
  function heldW(e) { if (e.cancelable) e.preventDefault(); var h = hold, n = performance.now(), y = e.deltaY * (e.deltaMode === 1 ? 32 : 1), a = Math.abs(y); if (!h) return; var gap = n - h.w; h.w = n; if (!h.at) return; if (n - h.at < 120) { h.v = a; return; }
    if (y * h.d < -4) { holdOff(); return; }   /* turned round */
    h.v = h.v ? h.v * .7 + a * .3 : a; h.lo = Math.min(h.lo, h.v); h.tr.push([n, h.v]); while (h.tr.length && n - h.tr[0][0] > 480) h.tr.shift(); h.up = h.v > h.lo * 1.5 + 8 ? h.up + 1 : 0;
    /* a leftover swing only ever fades. Getting faster, or not fading at all, is a hand */
    if (h.up > 2 || (gap > 90 && a > 60) || (h.tr.length > 6 && n - h.tr[0][0] > 400 && h.v > 14 && h.v > h.tr[0][1] * .94)) holdOff(); }
  function flush() { still = false; Object.keys(pages).forEach(function (k) { var p = pages[k]; if (p.frozen || !p.q.length) return; var q = p.q; p.q = []; q.forEach(function (o) { try { run(p, o.f, W, [performance.now()]); } catch (e) { console.warn(e); } }); }); }
  /* what glides into place out of the dark: the hero on the way down, the foot of the page on the way up */
  function arrive(p, d) { return [].filter.call(p.root.querySelectorAll(d > 0 ? 'main .ch, main .hero' : 'footer.foot, .pg-next'), function (x, i, l) { if (d > 0 && i) return false; var r = x.getBoundingClientRect(); return r.height && r.height < innerHeight * 2.4 && r.bottom > 0 && r.top < innerHeight; }); }
  function two(f) { raf(function () { raf(f); }); }
  function pass(d) { var k = nextOf(d); if (k === null || moving || jumping) return; moving = true; jumping = 2; pl.held = false; var p = build(k, true), m = nx(), vt = /heat|depth/.test(m) && doc.startViewTransition; if (!p.dom) p.dom = Promise.resolve(); if (!p.ready) p.ready = Promise.resolve(); set(); pl.dir = d; if (!pl.show) pl.show = .001; paint(); holdOn(d); still = true;
    var ready = p.warm ? null : Promise.race([p.ready, new Promise(function (ok) { sto(ok, 2500); })]), fin = function () { V.getAnimations().concat(L.getAnimations(), G.getAnimations(), E.getAnimations()).forEach(function (a) { a.cancel(); }); stage.className = 'pg-stage'; pl.px = pl.show = 0; moving = false; holdLand(); flush(); };
    var o = { scroll: 1, end: d < 0 }, bz = sto(function () { busy(true); }, 420), go2 = function (f) { if (ready) ready.then(function () { cto(bz); busy(false); f(); }); else { cto(bz); f(); } };
    if (ready && !vt) { var again = ready; ready = null; still = false; pl.held = true; pl.px = 1e9; ease0(); again.then(function () { cto(bz); busy(false); pl.held = false; if (!p.root || !p.root.isConnected) { moving = false; jumping = false; holdOff(); pl.px = 0; ease(); return; } still = true; run2(); }); return; }
    run2(); function run2() {
    if (vt) { go2(function () { o.fx = function (go, end) { D.classList.add('pg-vt', d > 0 ? 'pg-fwd' : 'pg-bwd'); D.setAttribute('data-vt', m === 'heat' ? 'rise' : 'sink'); var ran = false, once = function () { if (ran) return; ran = true; go(); stage.className = 'pg-stage'; }, done = false, z = function () { if (done) return; done = true; once(); end(); fin(); }; try { var v = doc.startViewTransition(once); v.ready.catch(function () {}); v.finished.then(z, z); sto(z, 2600); } catch (e) { z(); } }; swap(p, o); }); return; }
    var from = +V.style.opacity || 0, a = V.animate([{ opacity: from }, { opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.4,0,.7,1)', fill: 'both' }), H = Math.round(innerHeight * 1.02) + 60;
    if (m === 'dark') E.animate([{ transform: E.style.transform, opacity: E.style.opacity }, { transform: 'translate3d(0,0,0) scaleY(' + d + ')', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'both' });
    var on = m === 'dark' ? L.animate([{ opacity: L.style.opacity }, { opacity: 0 }], { duration: 200, fill: 'both' }) : L.animate([{ transform: L.style.transform }, { transform: 'translate3d(0,' + -d * 30 + 'px,0) scaleX(1)' }], { duration: 240, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' });
    a.finished.catch(function () {}).then(function () { go2(function () { o.fx = function (go, end) { D.classList.add('pg-snap'); flush(); go(); run(p, function () { W.dispatchEvent(new Event('scroll')); }); show(p, d < 0); drawn(p, 380).then(function () { two(function () { var A; still = true; sto(function () { D.classList.remove('pg-snap'); }, 60);
      if (m === 'dark') { A = V.animate([{ opacity: 1 }, { opacity: .5, offset: .3 }, { opacity: 0 }], { duration: 1050, easing: 'cubic-bezier(.33,0,.2,1)', fill: 'both' });
        E.classList.add('iris'); E.animate([{ opacity: 1, transform: 'scale(.62)' }, { opacity: 1, offset: .35 }, { opacity: 0, transform: 'scale(1.9)' }], { duration: 1150, easing: 'cubic-bezier(.3,.1,.2,1)', fill: 'both' }).finished.catch(function () {}).then(function () { E.classList.remove('iris'); });
        arrive(p, d).forEach(function (x) { x.animate([{ transform: 'translate3d(0,' + d * 44 + 'px,0)' }, { transform: 'none' }], { duration: 1150, easing: 'cubic-bezier(.16,.9,.24,1)' }); }); }
      else { var ez = 'cubic-bezier(.62,.02,.14,1)', T = 820; A = V.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,' + -d * (H + innerHeight * .3) + 'px,0)' }], { duration: T, easing: ez, fill: 'both' }); G.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'both' }); L.animate([{ transform: 'translate3d(0,' + -d * 30 + 'px,0)' }, { transform: 'translate3d(0,' + -d * (H + 30 + innerHeight * .3) + 'px,0)' }], { duration: T, easing: ez, fill: 'both' }); }
      A.finished.catch(function () {}).then(function () { end(); fin(); }); }); }); }; swap(p, o); }); }); } }
  function glide(to, ms, done) { var from = rawY(), d = to - from, t0 = performance.now(), stop = false, halt = function () { stop = true; }; ms = ms || Math.min(620, 300 + Math.abs(d) * .45); D.classList.add('pg-glide');
    ['wheel', 'touchstart', 'keydown'].forEach(function (k) { add.call(W, k, halt, { passive: true, once: true }); });
    (function f() { var u = Math.min(1, (performance.now() - t0) / ms); if (!stop) st({ top: from + d * (1 - Math.pow(1 - u, 3.2)), behavior: 'instant' }); if (u < 1 && !stop) return raf(f); D.classList.remove('pg-glide'); ['wheel', 'touchstart', 'keydown'].forEach(function (k) { rem.call(W, k, halt); }); if (done) done(); })(); }

  /* ---------- going somewhere ---------- */
  var jumping = false, bar = null;
  function busy(on) { if (on) { if (!bar) { bar = doc.createElement('i'); bar.className = 'pg-bar'; doc.body.appendChild(bar); } bar.className = 'pg-bar on'; } else if (bar) bar.className = 'pg-bar'; }
  function sectionY(p, hash) { if (!hash || hash === '#') return 0; var t = p.root.querySelector('[id="' + hash.slice(1).replace(/["\\]/g, '') + '"]'); if (!t) return 0; var n = p.root.querySelector('.nav'); return Math.max(0, t.getBoundingClientRect().top - p.root.getBoundingClientRect().top - (n ? Math.min(90, n.offsetHeight) : 0)); }
  var queued = null;
  function jump(k, o) { o = o || {}; if (jumping) { queued = [k, o]; return; } if (act && k === act.key) { glideTo(sectionY(act, o.hash)); return; }
    jumping = true; var p = build(k, true), t0 = performance.now(), wt = sto(function () { busy(true); }, 140), hard = sto(function () { if (jumping === true) location.href = addr(k) + (o.hash || ''); }, 6000);
    if (!p.dom) p.dom = Promise.resolve(); if (!p.ready) p.ready = Promise.resolve();   // the page this visit started on was never fetched
    p.dom.then(function () { return Promise.race([p.ready, new Promise(function (ok) { sto(ok, p.warm ? 0 : Math.max(0, 260 - (performance.now() - t0))); })]); }).then(function () { cto(wt); cto(hard); busy(false); jumping = 2; swap(p, o); }).catch(function () { location.href = addr(k) + (o.hash || ''); }); }
  function glideTo(y) { var t = act.top + y; if (calmM || Math.abs(rawY() - t) > innerHeight * 6) st({ top: t, behavior: 'instant' }); else glide(t, 520); }
  function swap(p, o) { var from = lastFrom = act, a = CHAIN.indexOf(from.key), b = CHAIN.indexOf(p.key), fwd = o.back ? false : b < 0 ? true : a < 0 ? false : b > a, style = calmM ? 'none' : /^careers/.test(p.key) || /^careers/.test(from.key || '') ? 'blur' : D.getAttribute('data-pt') || 'blur'; if (o.at) { D.style.setProperty('--px', o.at[0] + 'px'); D.style.setProperty('--py', o.at[1] + 'px'); }
    try { if (!o.pop) { history.replaceState({ pg: from.key, y: rawY() - from.top }, ''); history[o.scroll ? 'replaceState' : 'pushState']({ pg: p.key }, '', addr(p.key) + (o.hash || '')); } } catch (e) {}
    var go = function () { doc.body.classList.remove('mopen', 'mclosing', 'lock', 'gq-open'); from.root.querySelectorAll('.burger[aria-expanded=true]').forEach(function (e) { e.setAttribute('aria-expanded', 'false'); });
      p.warm = p.warm || p.built; p.flow = true; p.root.classList.remove('pg-new', 'pg-rest'); p.root.classList.add('pg-in'); act = null; act = from; setActive(p); Object.keys(pages).forEach(function (k) { var q = pages[k]; if (q !== p && q.flow) { q.flow = false; q.root.classList.remove('pg-in'); q.root.classList.add('pg-new'); } });
      arrangeNow(true); st({ top: o.end ? endY() : o.y != null ? o.y : sectionY(p, o.hash), behavior: 'instant' }); watch(); };
    var ended = false, end = function () { if (ended) return; ended = true; jumping = false; if (queued) { var n = queued; queued = null; sto(function () { jump(n[0], n[1]); }, 0); } D.classList.remove('pg-vt', 'pg-fwd', 'pg-bwd'); lastScroll = performance.now(); run(p, function () { W.dispatchEvent(new Event('scroll')); }); };
    if (o.fx) { o.fx(go, end); return; }
    if (style === 'none') { go(); end(); return; }
    if (style === 'glow' && W.__ptGlow) { var sweep = function () { qa.call(doc, '.pt-cv,.pt-bl,.pt-f').forEach(function (x) { x.remove(); }); }, mid = false, flip = function () { if (mid) return; mid = true; go(); sweep(); W.__ptGlow('in'); end(); sto(sweep, 700); };   /* the cover that slid in is taken away again, whatever happens */
      sweep(); W.__ptGlow('out', flip); sto(flip, 700); return; }
    if (doc.startViewTransition) { D.classList.add('pg-vt', fwd ? 'pg-fwd' : 'pg-bwd'); D.setAttribute('data-vt', style); try { var ran = false, v = doc.startViewTransition(function () { if (ran) return; ran = true; go(); }); sto(function () { if (!ran) try { v.skipTransition(); } catch (e) {} }, 420); sto(function () { if (!ran) { ran = true; go(); end(); } }, 1500); sto(end, 2200); v.ready.catch(function () {}); v.finished.then(end, end); return; } catch (e) {} }
    var c = doc.createElement('i'); c.className = 'pg-cv'; doc.body.appendChild(c); c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 110, fill: 'both' }).onfinish = function () { go(); end(); c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'both' }).onfinish = function () { c.remove(); }; }; }

  /* ---------- links ---------- */
  function linkOf(e) { var a = e.target.closest && e.target.closest('a[href],[data-href]'); if (!a) return null; if (a.matches('[data-href]') && e.target.closest('a,button') && e.target.closest('a,button') !== a) a = e.target.closest('a[href]'); if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return null; var h = a.getAttribute('href') || a.getAttribute('data-href'); if (!h || h[0] === '#') return null; var u; try { u = new URL(h, location.href); } catch (x) { return null; } var k = keyOf(u.href); return k === null ? null : { k: k, hash: u.hash }; }
  add.call(doc, 'click', function (e) { if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || D.hasAttribute('data-nopg')) return; var l = linkOf(e); if (!l) return; e.preventDefault(); e.stopImmediatePropagation(); if (l.k === act.key) doc.body.classList.remove('mopen', 'lock'); jump(l.k, { hash: l.hash, at: e.clientX || e.clientY ? [e.clientX, e.clientY] : [innerWidth / 2, innerHeight / 2] }); }, true);
  add.call(W, 'popstate', function (e) { var k = keyOf(location.href); if (k === null) return; if (act && k === act.key) return; jumping = false; jump(k, { pop: 1, back: 1, hash: location.hash, y: e.state && e.state.y != null ? e.state.y : null }); });

  /* ---------- guessing ahead ---------- */
  var hov = 0; function guess(e, now) { var l = linkOf(e); if (!l || pages[l.k]) { if (l && pages[l.k]) pages[l.k].rush = true; return; } getHtml(l.k).catch(function () {}); cto(hov); hov = sto(function () { build(l.k, true); }, now ? 0 : 45); }
  add.call(doc, 'pointerover', function (e) { if (e.pointerType === 'mouse') guess(e); }, { passive: true }); add.call(doc, 'touchstart', function (e) { guess(e, 1); }, { passive: true }); add.call(doc, 'focusin', function (e) { guess(e); });
  function menuWatch() { new NAT.MutationObserver(function () { if (doc.body.classList.contains('mopen')) CHAIN.concat('careers').forEach(function (k) { getHtml(k).catch(function () {}); }); }).observe(doc.body, { attributes: true, attributeFilter: ['class'] }); }
  function thrift() { var c = navigator.connection || {}; return c.saveData || /(^|-)2g/.test(c.effectiveType || ''); }
  /* the plan: neighbours first, then the rest of the site */
  function plan() { if (!act || thrift()) return; var i = CHAIN.indexOf(act.key), low = navigator.deviceMemory && navigator.deviceMemory < 3, l = i < 0 ? [''] : low ? [CHAIN[i + 1]] : phone ? [CHAIN[i + 1], CHAIN[i - 1]] : [CHAIN[i + 1], CHAIN[i - 1], CHAIN[i + 2], CHAIN[i - 2], CHAIN[i + 3], CHAIN[i - 3], 'careers'];
    l = l.filter(function (k) { return k !== undefined; }); var j = 0; (function f() { if (j >= l.length) { CHAIN.concat('careers').reduce(function (a, k) { return a.then(function () { return idle(null, 9000); }).then(function () { return getHtml(k); }).catch(function () {}); }, Promise.resolve()); arrange(); return; } var k = l[j++]; if (pages[k]) return f(); idle(null, j < 2 ? 250 : 1200).then(function () { if (l.indexOf(k) < 0 || pages[k]) return f(); var b = build(k, false, j < 3); b.ready.then(function () { sto(f, 120); }); }); })(); }

  /* ---------- the foot of each page says what comes next ---------- */
  /* one round button, bottom right. On the home page it goes to the top; on every other page (computer) it goes home. Phones have Home in the menu, so there it stays the arrow */
  function homeBtn(p) { var t = p.root.querySelector('.totop'); if (!p.key || !t || p.root.querySelector('.tohome')) return; var a = doc.createElement('a'); a.className = 'tohome'; a.href = addr(''); a.setAttribute('aria-label', 'Ferrous Group home page'); a.title = 'Home'; a.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.2 12 4.5l8 6.7M6.2 9.6V19.5h4v-5.2h3.6v5.2h4V9.6"/></svg>'; t.parentNode.insertBefore(a, t.nextSibling); }
  function signpost(p) { homeBtn(p); var i = CHAIN.indexOf(p.key), f = p.root.querySelector('footer.foot'); if (i < 0 || !f || p.root.querySelector('.pg-next')) return; var last = i === 3, k = last ? '' : CHAIN[i + 1], a = doc.createElement('a'); a.className = 'pg-next'; a.href = addr(k); a.innerHTML = '<span><small' + (last ? '>Back to' : ' class="ks">Keep scrolling for next page') + '</small>' + NAMES[k] + '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (last ? 'M12 19V5M5.5 11.5 12 5l6.5 6.5' : 'M12 5v14M5.5 12.5 12 19l6.5-6.5') + '"/></svg>'; f.parentNode.insertBefore(a, f.nextSibling);
    add.call(a, 'click', function (e) { if (e.metaKey || e.ctrlKey) return; if (!last && free() && pages[k] && pages[k].warm) { e.preventDefault(); e.stopPropagation(); pass(1); } }); }

  /* ---------- start ---------- */
  var first = act = pages[''] = new Page(''); first.warm = first.built = first.live = false; delete pages['']; first.key = keyOf(location.href); if (first.key === null) { var g = /404/.test(location.pathname) ? null : ''; first.key = g; } pages[first.key] = first; first.flow = true;
  function boot() { var r = qs.call(doc, '.pg'); if (!r) { act = null; return; } var v = r.querySelector('main[data-view]'), m = { main: '', fapl: 'fapl', fe: 'fe', de: 'de' }[v && v.getAttribute('data-view')]; if (m !== undefined && m !== first.key) { delete pages[first.key]; first.key = m; pages[m] = first; } first.root = r; r.dataset.key = first.key; [].forEach.call(r.querySelectorAll('img[loading=lazy]'), function (i) { if (!i.complete || !i.naturalWidth) { if (i.srcset) i.srcset = i.srcset.replace(/(^|,\s*)((?!https?:|data:|blob:)[^\s,]+)/g, function (m, c, u) { return c + new URL(u, location.href).href; }); i.src = i.src; } }); r.classList.add('act', 'pg-in'); first.title = doc.title; first.warm = first.built = true; signpost(first); (function () { var f = function () { sto(function () { pics(first); }, 60); }; if (doc.readyState === 'complete') f(); else add.call(W, 'load', f, { once: true }); [].concat(CHAIN).forEach(function (k) { if (k !== first.key && !thrift()) getHtml(k).then(function (t) { /* and their code, so it is here before it is needed */ (t.match(/src="[^"]*assets\/site\/[\w.-]+\.js[^"]*"/g) || []).forEach(function (u) { text(new URL(u.slice(5, -1).replace(/^(\.\.\/)+/, ''), ROOT).href).catch(function () {}); }); }).catch(function () {}); }); })(); measure(); sto(function () { doze(first); }, 1200);
    var body = doc.body, ap = body.appendChild; body.appendChild = function (n) { var s = scope(); return s && s.root && n && n.classList && !/\b(lab-p|pg-)/.test(n.className && n.className.baseVal === undefined ? n.className : '') ? s.root.appendChild(n) : ap.call(body, n); };
    new NAT.ResizeObserver(function () { measure(); }).observe(r); add.call(W, 'resize', function () { measure(); });
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    var go = function () { if (go.d) return; go.d = 1; sto(plan, 60); }; if (r.querySelector('[data-live]') || /^(|fapl|fe|de)$/.test(first.key)) { first.wait.push(go); /* slow line: this page's own 3D comes first, other pages wait for it */ sto(function () { if (doc.readyState === 'complete') return go(); (function w() { performance.now() > 14000 ? go() : sto(w, 500); })(); }, 2600); } else go(); }
  /* boot runs outside any scope */
  add.call(doc, 'DOMContentLoaded', function () { boot(); if (act) menuWatch(); });
  var ro = new NAT.ResizeObserver(function () { measure(); }), seenR = new WeakSet(); add.call(W, 'pg-built', function () { var p = cur; if (!p) return; signpost(p); if (!seenR.has(p.root)) { seenR.add(p.root); ro.observe(p.root); } });

  W.__pg = { shared: function (f) { return run(SHARED, f); }, get first() { return !cur || cur === first; }, scope: scope, bind: function (f) { var s = scope(); return function () { return run(s, f, this, arguments); }; }, active: function () { var s = scope(); return !s || s === act; }, live: function () { var s = scope(); if (!s || s.live) return; s.live = true; s.wait.splice(0).forEach(function (f) { f(); }); }, onkill: function (f) { var s = scope(); if (s) s.kills.push(f); }, calm: function () { return idle(scope(), 2500); }, height: function () { var s = scope(); return s && s.root ? s.root.offsetHeight : D.scrollHeight; }, y: rawY, jump: jump, pass: pass, build: build, get pages() { return pages; }, get act() { return act; }, get busy() { return moving || touching; } };
})();
