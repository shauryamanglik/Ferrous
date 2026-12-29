/* Ferrous Automations hero: one loading cycle (truck backs in, belt extends inside, boxes ride in and get stacked, truck leaves full),
   drawn from one shared simulation in several styles. data-ti on <html>: a line side, b line 3/4, c colour side, d colour 3/4, e real 3D.
   Units are metres. x runs along the belt (truck on the left, dock on the right), y is up, z is towards the viewer. */
(function () {
  var D = document.documentElement, vis = document.querySelector('[data-view=fapl] .ch .vis'); if (!vis) return;
  var SELF = (document.currentScript && document.currentScript.src) || location.href;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cl = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; }, sm = function (v) { v = cl(v); return v * v * (3 - 2 * v); }, mix = function (a, b, t) { return a + (b - a) * t; };

  /* ---------- simulation ---------- */
  var BED = 1.2, BELT = 2.28, BOX = { l: .72, h: .56, w: .84 }, FX = .5, X0 = -5.62;
  function Sim(lanes) {
    var cols = 6, rows = 3, per = rows * lanes, N = cols * per, iv = lanes > 1 ? .62 : .8, T0 = 6.1, tr = .72;
    var end = T0 + (N - 1) * iv + tr, total = Math.ceil((end + 4.9) * 1.9 / .42) * .42 / 1.9;                       // a whole number of belt ribs, so the loop closes without a jump
    var slot = function (n) { var c = Math.floor(n / per), k = n % per, r = Math.floor(k / lanes), l = k % lanes;
      return { x: X0 + .12 + BOX.l / 2 + c * (BOX.l + .05), y: BED + .04 + r * (BOX.h + .015), z: lanes > 1 ? (l ? .47 : -.47) : 0, c: c }; };
    var tipFor = function (c) { return Math.min(FX - .1, X0 + .12 + (c + 1) * (BOX.l + .05) + 1.3); };
    this.N = N; this.total = total; this.start = 1.5; this.still = T0 + per * iv * 2.4; var FAR = X0 + .52;   // FAR: the belt reaches all the way to the front wall of the truck
    this.at = function (t) {
      t = ((t % total) + total) % total;
      var s = { t: t, truck: 0, tip: FX, boxes: [], carry: null, wx: 0 }, v = 1.9;
      s.truck = t < 2.1 ? -13.5 * Math.pow(1 - cl(t / 2.1), 2.4) : t > end + 1.9 ? -14.5 * Math.pow(cl((t - end - 1.9) / 2.5), 2.1) : 0;
      var tip = tipFor(0); for (var c = 1; c < cols; c++) tip += (tipFor(c) - tipFor(c - 1)) * sm((t - (T0 + c * per * iv - .62)) / .6);
      tip = mix(FAR, tip, sm((t - 4.35) / 1.05)); var out = sm((t - 1.95) / 1.75) * (1 - sm((t - end - .1) / 1.4)); s.cap = t < 1.9 || t > end + 1.9 ? '' : t < 4.35 ? 'Reaches the far end' : t < end ? 'Follows the loader' : 'Retracts fully'; s.tip = mix(FX - .02, tip, out); s.out = out; s.wx = s.tip - .62; s.wa = sm((t - 5.1) / .5) * (1 - sm((t - end - .2) / .5));
      for (var n = 0; n < N; n++) { var T = T0 + n * iv, sl = slot(n), b = { n: n, z: 0, kind: (lanes > 1 ? [11, 23, 35] : [5, 11, 17]).indexOf(n) >= 0 ? 'crate' : 'box' };
        if (t >= T + tr) { b.x = sl.x + s.truck; b.y = sl.y; b.z = sl.z; b.on = 'stack'; b.a = 1; }
        else if (t >= T) { var u = sm((t - T) / tr), tx = tipFor(sl.c) - .05; b.x = mix(tx, sl.x, u); b.z = mix(0, sl.z, u); b.y = mix(BELT, sl.y, u * u * .35 + u * .65) + Math.sin(Math.PI * u) * (sl.y > BELT ? .34 : .2); b.on = 'hand'; b.a = 1; s.carry = b; }
        else { b.x = tipFor(sl.c) - .05 + v * (T - t); b.y = BELT; b.on = 'belt'; b.a = sm((4.42 - b.x) / .55); if (b.x > 4.42) continue; }
        s.boxes.push(b); }
      s.belt = t * v; return s; };
  }

  /* ---------- 2D renderer (canvas), any camera ---------- */
  function Flat(el, opt) {
    var cv = document.createElement('canvas'); el.appendChild(cv); var g = cv.getContext('2d'), S = new Sim(opt.lanes), th = opt.th, ph = opt.ph, C = Math.cos(th), Sn = Math.sin(th), cp = Math.cos(ph), sp = Math.sin(ph), flat = !th, col = opt.colour;
    var k = 1, ox = 0, oy = 0, W = 0, H = 0, dpr = 1, L = false, Q = {}, word = new Image(), wordOK = false, wm = null;
    word.onload = function () { var c = document.createElement('canvas'); c.width = word.naturalWidth; c.height = word.naturalHeight; var x = c.getContext('2d'); x.drawImage(word, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); wm = c; wordOK = true; }; word.src = new URL('img/8c8a409f7dedcf.webp', SELF).href;
    var P = function (x, y, z) { return [ox + k * (x * C - z * Sn), oy - k * (y * cp - (x * Sn + z * C) * sp)]; };
    var B = opt.b;                                                                       // [minX,maxX,minY,maxY] of the drawing in projected metres
    function size() { W = el.clientWidth; H = el.clientHeight; if (!W || !H) return; dpr = Math.min(devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr; k = Math.min(W / (B[1] - B[0]), H / (B[3] - B[2])); ox = W / 2 - k * (B[0] + B[1]) / 2; oy = H / 2 + k * (B[2] + B[3]) / 2; }
    function theme() { L = D.getAttribute('data-theme') === 'light';
      Q = L ? { ink: '#23272d', dim: 'rgba(35,39,45,.5)', faint: 'rgba(35,39,45,.2)', bg: '#eceef1', bg2: '#f5f6f8', bg3: '#dfe2e6', red: '#c4161c', box: '#e07a16', boxF: '#fbe6cd', boxF2: '#f3d3ad', glow: 'rgba(20,24,30,.13)', txt: 'rgba(35,39,45,.62)' }
            : { ink: '#e4e6e8', dim: 'rgba(228,230,232,.5)', faint: 'rgba(228,230,232,.17)', bg: '#0b0b0c', bg2: '#141415', bg3: '#070708', red: '#ff3b2c', box: '#ff9a3d', boxF: '#2a1708', boxF2: '#1b0f06', glow: 'rgba(198,20,10,.2)', txt: 'rgba(228,230,232,.55)' };
      Q.c = L ? { shell: '#f4f6f8', shell2: '#dfe4e9', shell3: '#c8ced6', inner: '#cfd5dc', inner2: '#bfc6ce', floor: '#a98a63', cab: '#ffffff', cab2: '#dde2e7', glass: '#5f7486', chas: '#3a4048', tyre: '#1d2024', rim: '#b9c0c7', dock: '#c6cbd1', dock2: '#aab0b8', line: 'rgba(30,34,40,.45)' }
                  : { shell: '#cdd2d7', shell2: '#a9b0b7', shell3: '#8b929a', inner: '#30353b', inner2: '#23272c', floor: '#5b4630', cab: '#e6e9ec', cab2: '#aeb5bc', glass: '#27323c', chas: '#2a2e33', tyre: '#0d0e10', rim: '#8d949b', dock: '#33373c', dock2: '#212428', line: 'rgba(0,0,0,.5)' }; }
    var lw = function (m) { return Math.max(m * (W < 520 ? .8 : 1), .6); };
    function path(p, open) { g.beginPath(); p.forEach(function (q, i) { i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); if (!open) g.closePath(); }
    function face(p, f, s, w) { path(p.map(function (q) { return P(q[0], q[1], q[2]); })); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw(w || 1.2); g.stroke(); } }
    function ln(p, s, w, dash, off) { path(p.map(function (q) { return P(q[0], q[1], q[2]); }), 1); g.strokeStyle = s; g.lineWidth = lw(w || 1.2); if (dash) { g.setLineDash(dash); g.lineDashOffset = off || 0; } g.stroke(); g.setLineDash([]); }
    function box3(x0, x1, y0, y1, z0, z1, f, s, w) {                                     // f = [near, top, right]
      if (!flat) { face([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], f[2], s, w); face([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], f[1], s, w); }
      face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], f[0], s, w); }
    function disc(x, y, z, r, f, s, w) { var p = []; for (var i = 0; i < 28; i++) { var a = i / 28 * 6.2832; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r, z]); } face(p, f, s, w); }
    function wheel(x, z, roll) { var r = .5, y = r; if (!flat) { for (var q = 0; q < 6; q++) disc(x, y, z - .3 + q * .05, r, col ? Q.c.tyre : Q.bg, col ? null : (q ? null : Q.dim), 1); }
      disc(x, y, z, r, col ? Q.c.tyre : Q.bg, col ? null : Q.ink, 1.7); disc(x, y, z, r * .56, col ? Q.c.rim : null, col ? null : Q.ink, 1.1); disc(x, y, z, r * .16, col ? Q.c.chas : Q.ink, null);
      for (var i = 0; i < 6; i++) { var a = roll + i * 1.0472; disc(x + Math.cos(a) * r * .37, y + Math.sin(a) * r * .37, z, r * .055, col ? Q.c.chas : Q.dim, null); } }

    var CAB = [[-5.86, .72], [-5.86, 3.12], [-6.15, 3.24], [-7.02, 3.2], [-7.3, 3.02], [-7.62, 2.02], [-7.74, 1.85], [-7.76, .62], [-7.36, .62], [-7.26, .92], [-7.06, 1.12], [-6.8, 1.18], [-6.54, 1.12], [-6.34, .92], [-6.24, .72]];
    function truckBack(t) {                                                              // everything behind the load
      var zf = -1.24, zn = 1.24, c = Q.c, I = Q.ink, sh = function (a) { return a.map(function (q) { return [q[0] + t, q[1], q[2]]; }); }, i;
      if (!flat) { wheel2(-1.05 + t, zf + .3); wheel2(-2.2 + t, zf + .3); }
      function wheel2(x, z) { disc(x, .5, z, .5, col ? c.tyre : Q.bg3, col ? null : Q.faint, 1); }
      /* cab, extruded */
      if (!flat) { var tp = [[1, 2], [2, 3], [3, 4]]; face(sh(CAB.map(function (q) { return [q[0], q[1], zf + .06]; })), col ? c.cab2 : Q.bg3, col ? c.line : Q.faint, 1);
        tp.forEach(function (e) { var a = CAB[e[0]], b = CAB[e[1]]; face(sh([[a[0], a[1], zn - .06], [b[0], b[1], zn - .06], [b[0], b[1], zf + .06], [a[0], a[1], zf + .06]]), col ? c.cab : Q.bg2, col ? c.line : I, 1.2); });
        face(sh([[-5.86, .72, zn - .06], [-5.86, .72, zf + .06], [-5.86, 3.12, zf + .06], [-5.86, 3.12, zn - .06]]), col ? c.cab2 : Q.bg, col ? c.line : Q.dim, 1); }
      face(sh(CAB.map(function (q) { return [q[0], q[1], zn - .06]; })), col ? c.cab : Q.bg, col ? c.line : I, 1.9);
      var z = zn - .05, F = function (a, f, s, w) { face(sh(a.map(function (q) { return [q[0], q[1], z]; })), f, s, w); }, G = function (a, s, w) { ln(sh(a.map(function (q) { return [q[0], q[1], z]; })), s, w); };
      F([[-6.2, 2.1], [-6.2, 2.88], [-6.98, 2.88], [-7.28, 2.1]], col ? c.glass : (L ? 'rgba(35,39,45,.08)' : 'rgba(255,255,255,.07)'), I, 1.3);
      F([[-7.4, 2.12], [-7.12, 2.96], [-7.22, 2.98], [-7.55, 2.1]], col ? c.glass : (L ? 'rgba(35,39,45,.14)' : 'rgba(255,255,255,.13)'), null);
      G([[-6.1, 3.0], [-6.1, 1.24]], col ? c.line : Q.dim, 1); G([[-7.34, 2.0], [-7.34, 1.3]], col ? c.line : Q.dim, 1); G([[-6.42, 1.9], [-6.2, 1.9]], I, 1.8);
      F([[-7.8, 2.5], [-7.66, 2.5], [-7.66, 2.02], [-7.8, 2.02]], col ? c.chas : Q.bg, I, 1.2); G([[-7.66, 2.42], [-7.42, 2.42]], I, 1.2);
      F([[-7.76, 1.24], [-7.52, 1.24], [-7.56, 1.02], [-7.76, 1.02]], '#ffd9a0', col ? c.line : I, 1); F([[-7.84, .92], [-7.42, .92], [-7.36, .6], [-7.84, .6]], col ? c.chas : Q.bg, I, 1.4);
      F([[-7.74, 1.62], [-5.86, 1.62], [-5.86, 1.5], [-7.75, 1.5]], Q.red, null);
      /* chassis, tank, guards */
      box3(-6.2 + t, -.04 + t, .86, 1.02, zf + .3, zn - .3, col ? [c.chas, c.chas, c.chas] : [Q.bg, Q.bg, Q.bg], col ? null : I, 1.2);
      box3(-5.1 + t, -4.0 + t, .42, .88, zn - .5, zn - .1, col ? [c.shell3, c.shell2, c.chas] : [Q.bg, Q.bg2, Q.bg], col ? c.line : I, 1.2); ln(sh([[-4.72, .42, zn - .1], [-4.72, .88, zn - .1]]), col ? c.line : Q.dim, 1); ln(sh([[-4.38, .42, zn - .1], [-4.38, .88, zn - .1]]), col ? c.line : Q.dim, 1);
      /* container: far wall, headboard, floor */
      var yb = BED - .16, yt = 3.86, xb = -5.72, fw = flat ? 0 : zf;
      face(sh([[xb, BED, fw], [0, BED, fw], [0, yt, fw], [xb, yt, fw]]), col ? c.inner : (L ? 'rgba(35,39,45,.05)' : 'rgba(255,255,255,.025)'), null);
      for (i = 1; i < 15; i++) ln(sh([[xb + i * .38, BED, fw], [xb + i * .38, yt, fw]]), col ? (L ? 'rgba(40,46,54,.13)' : 'rgba(0,0,0,.3)') : Q.faint, .8);
      if (!flat) { face(sh([[xb, BED, zf], [xb, BED, zn], [xb, yt, zn], [xb, yt, zf]]), col ? c.inner2 : (L ? 'rgba(35,39,45,.09)' : 'rgba(255,255,255,.05)'), col ? null : Q.dim, 1);
        face(sh([[xb, BED, zf], [0, BED, zf], [0, BED, zn], [xb, BED, zn]]), col ? c.floor : Q.bg2, col ? null : Q.dim, 1);
        for (i = 1; i < 5; i++) ln(sh([[xb, BED, zf + i * .5], [0, BED, zf + i * .5]]), col ? 'rgba(0,0,0,.2)' : Q.faint, .8);
        ln(sh([[xb, yt, zf], [0, yt, zf]]), col ? c.shell2 : Q.dim, col ? 3 : 1.2);
        /* far rear door, swung wide open */
        face(sh([[.02, BED, zf], [.3, BED, zf - 1.16], [.3, yt, zf - 1.16], [.02, yt, zf]]), col ? c.shell : Q.bg2, col ? c.line : I, 1.4);
        [.36, .7].forEach(function (u) { var x = mix(.02, .3, u), zz = zf - 1.16 * u; ln(sh([[x, BED + .1, zz], [x, yt - .1, zz]]), col ? c.shell3 : Q.dim, 1.6); ln(sh([[x, BED + 1.1, zz], [x + .05, BED + 1.1, zz - .22]]), col ? c.chas : I, 2); }); }
    }
    function truckFront(t, roll) {                                                       // see-through near side, frame, wheels
      var zn = 1.24, zf = -1.24, c = Q.c, I = Q.ink, yb = BED - .16, yt = 3.86, xb = -5.72, sh = function (a) { return a.map(function (q) { return [q[0] + t, q[1], q[2]]; }); }, i;
      /* solid skin at the front of the box so it reads as a truck body, open cut-away over the load */
      var pol = [[xb, BED, zn], [xb + .5, BED, zn], [xb + .34, BED + .62, zn], [xb + .52, BED + 1.3, zn], [xb + .32, BED + 2, zn], [xb + .5, yt, zn], [xb, yt, zn]];
      face(sh(pol), col ? c.shell : Q.bg, col ? c.line : I, 1.3); [.12, .24].forEach(function (d) { ln(sh([[xb + d, BED + .04, zn], [xb + d, yt - .04, zn]]), col ? c.shell3 : Q.dim, 1); });
      if (!flat) { face(sh([[xb, yt, zf], [xb + .5, yt, zf], [xb + .5, yt, zn], [xb, yt, zn]]), col ? c.shell2 : Q.bg2, col ? c.line : I, 1.1); }
      box3(xb + t, .0 + t, yb, BED + .02, zn - .1, zn, col ? [c.shell2, c.shell2, c.shell3] : [Q.bg, Q.bg2, Q.bg], col ? c.line : I, 1.5);
      box3(xb + t, .0 + t, yt - .02, yt + .12, zn - .1, zn, col ? [c.shell, c.shell2, c.shell3] : [Q.bg, Q.bg2, Q.bg], col ? c.line : I, 1.5);
      box3(-.13 + t, .02 + t, yb, yt + .12, zn - .1, zn, col ? [c.shell, c.shell, c.shell3] : [Q.bg, Q.bg2, Q.bg], col ? c.line : I, 1.6);
      if (!flat) { ln(sh([[.02, yt + .1, zn], [.02, yt + .1, zf]]), col ? c.shell3 : I, col ? 4 : 1.8); ln(sh([[.02, BED - .04, zn], [.02, BED - .04, zf]]), col ? c.shell3 : I, col ? 4 : 1.6); }
      else { face(sh([[.04, BED + .02, 0], [.2, BED + .02, 0], [.2, yt, 0], [.04, yt, 0]]), col ? c.shell2 : Q.bg2, col ? c.line : I, 1.3); ln(sh([[.12, BED + .2, 0], [.12, yt - .2, 0]]), col ? c.shell3 : Q.dim, 1.2); [BED + .4, yt - .4].forEach(function (y) { ln(sh([[-.02, y, 0], [.1, y, 0]]), I, 2.2); }); }
      face(sh([[-.3, yb + .13, zn + .01], [-.04, yb + .13, zn + .01], [-.04, yb + .03, zn + .01], [-.3, yb + .03, zn + .01]]), Q.red, null);
      ln(sh([[-3.75, .5, zn - .1], [-2.95, .5, zn - .1]]), col ? c.shell3 : Q.dim, 2.4); ln(sh([[-3.75, .7, zn - .1], [-2.95, .7, zn - .1]]), col ? c.shell3 : Q.dim, 2.4); ln(sh([[-3.6, .4, zn - .1], [-3.6, .86, zn - .1]]), col ? c.shell3 : Q.dim, 1.4); ln(sh([[-3.1, .4, zn - .1], [-3.1, .86, zn - .1]]), col ? c.shell3 : Q.dim, 1.4);
      ln(sh([[-.42, .86, zn - .06], [-.42, .24, zn - .06]]), col ? c.chas : I, 2.6);
      [-6.8, -2.2, -1.05].forEach(function (x) { wheel(x + t, zn, roll); });
    }
    function dock() { var c = Q.c, I = Q.ink; box3(.34, 4.95, 0, BED - .02, flat ? -1 : -1.9, flat ? 1 : 1.55, col ? [c.dock2, c.dock, c.dock2] : [Q.bg, Q.bg2, Q.bg3], col ? c.line : I, 1.6);
      var z = flat ? 1 : 1.55, i; g.save(); path([[.34, 0, z], [4.95, 0, z], [4.95, BED - .02, z], [.34, BED - .02, z]].map(function (q) { return P(q[0], q[1], q[2]); })); g.clip();
      for (i = 0; i < 16; i++) ln([[.1 + i * .42, 0, z], [.52 + i * .42, .42, z]], col ? c.line : Q.faint, 1); g.restore(); ln([[.34, .42, z], [4.95, .42, z]], col ? c.line : Q.faint, 1);
      box3(.16, .36, BED - .5, BED - .1, z - .5, z - .16, col ? ['#17181a', '#26282b', '#17181a'] : [Q.bg, Q.bg2, Q.bg], col ? null : I, 1.3);
      { var a0 = P(1.5, .74, z), a1 = P(2.5, .74, z), a2 = P(1.5, -.26, z); g.save(); g.setTransform(dpr * (a1[0] - a0[0]) / 100, dpr * (a1[1] - a0[1]) / 100, dpr * (a2[0] - a0[0]) / 100, dpr * (a2[1] - a0[1]) / 100, dpr * a0[0], dpr * a0[1]); g.font = '700 13px Rajdhani,sans-serif'; try { g.letterSpacing = '2px'; } catch (e) {} g.fillStyle = Q.txt; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText('LOADING / UNLOADING DOCK', 18, 0); g.restore(); }
      /* yellow dock edge */ for (i = 0; i < 11; i++) face([[.36 + i * .42, BED - .02, z], [.57 + i * .42, BED - .02, z], [.5 + i * .42, BED - .14, z], [.29 + i * .42 + .07, BED - .14, z]], col ? '#e9a916' : Q.dim, null); }
    function tbc(s) { var c = Q.c, I = Q.ink, R = col ? ['#c4171e', '#e2343a', '#8f0d14'] : [Q.bg, Q.bg2, Q.bg3], z = .5, T = BELT, i, tip = s.tip, n = 3;
      /* legs */
      [[1.05], [3.95]].forEach(function (p) { var x = p[0], Y = col ? ['#e9a916', '#f6c23c', '#b57f08'] : [Q.bg, Q.bg2, Q.bg3]; [-.4, .4].forEach(function (zz) { if (flat && zz < 0) return; box3(x - .3, x + .3, BED, BED + .06, zz - .2, zz + .2, Y, col ? c.line : I, 1.1); box3(x - .1, x + .1, BED + .06, T - .56, zz - .1, zz + .1, Y, col ? c.line : I, 1.4); }); if (!flat) ln([[x, BED + .2, -.4], [x, BED + .2, .4]], col ? '#b57f08' : I, 2); });
      ln([[1.05, BED + .24, .42], [3.95, BED + .24, .42]], col ? '#e9a916' : Q.dim, col ? 3 : 1.3);
      /* beam of light into the truck */
      if (!L && s.out > .02) { var a = P(tip, T - .16, 0), bx = Math.max(tip - 2.1, -5.68 + s.truck), bq = (tip - bx) / 2.1, b1 = P(bx, T - .16 + .91 * bq, 0), b2 = P(bx, T - .16 - .79 * bq, 0), gr = g.createLinearGradient(a[0], 0, b1[0], 0); gr.addColorStop(0, 'rgba(255,226,196,' + .34 * s.out + ')'); gr.addColorStop(1, 'rgba(255,210,170,0)'); path([a, b1, b2]); g.fillStyle = gr; g.fill(); }
      /* boom stages, thinnest first; each slides out of the one behind it */
      for (i = n; i >= 1; i--) { var f = mix(FX - i * .05, FX + (tip - FX) * i / n, cl(s.out * 1.4)), h = .56 - i * .095, zz = z - i * .04, back = i === n ? FX + (tip - FX) * (i - 1) / n + .3 : FX + .2; if (i < n) back = FX + (tip - FX) * (i - 1) / n + .3;
        var e = Math.max(back, f + .34), y0 = T - .05 - h, y1 = T - .05, sl = i === n ? .04 : .26;         // slanted nose, like the real sections
        if (!flat) { face([[f + sl, y1, zz], [e, y1, zz], [e, y1, -zz], [f + sl, y1, -zz]], R[1], col ? c.line : I, 1.2); }
        face([[f, y0, zz], [e, y0, zz], [e, y1, zz], [f + sl, y1, zz]], R[0], col ? c.line : I, 1.5); if (i < n) ln([[f + .02, y0, zz], [f + sl + .02, y1, zz]], col ? '#17181a' : Q.red, col ? 3 : 2);
        for (var q = f + .55; q < back - .12; q += .34) ln([[q, y1 - h * .28, zz], [q, y1 - h * .72, zz]], col ? 'rgba(0,0,0,.22)' : Q.faint, 1); }
      /* head with lamps and buttons, as on the real machine */
      box3(tip - .1, tip + .12, T - .3, T - .02, -.42, .42, col ? ['#17181a', '#26282b', '#17181a'] : [Q.bg, Q.bg2, Q.bg3], col ? null : I, 1.4); disc(tip + .01, T - .16, .42, .07, '#ffe9cf', col ? null : I, 1);
      /* base body */
      box3(FX, 4.6, T - .62, T - .05, -z, z, R, col ? c.line : I, 1.9);
      face([[FX, T - .62, z], [FX + .5, T - .62, z], [FX + .5, T - .05, z]], col ? '#a50f16' : null, null); ln([[FX + .5, T - .62, z], [FX + .5, T - .05, z]], col ? '#5d070c' : Q.dim, 1.6); ln([[FX + .04, T - .46, z], [FX + .5, T - .3, z]], col ? '#17181a' : Q.dim, 1.8); ln([[FX + .04, T - .3, z], [FX + .5, T - .14, z]], col ? '#17181a' : Q.dim, 1.8);
      if (wordOK) { var p0 = P(1.2, T - .2, z), p1 = P(2.75, T - .2, z), wdt = 1.55, hgt = wdt * word.naturalHeight / word.naturalWidth, p2 = P(1.2, T - .2 - hgt, z); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.setTransform(dpr * (p1[0] - p0[0]) / word.naturalWidth, dpr * (p1[1] - p0[1]) / word.naturalWidth, dpr * (p2[0] - p0[0]) / word.naturalHeight, dpr * (p2[1] - p0[1]) / word.naturalHeight, dpr * p0[0], dpr * p0[1]);
        if (L && !col) g.filter = 'brightness(.12)'; g.drawImage(wm, 0, 0); g.restore(); }
      /* control panel */
      box3(3.22, 3.96, T - .62, T - .15, z, z + .11, col ? ['#d92a32', '#f0585e', '#7d0a11'] : [Q.bg2, Q.bg2, Q.bg3], col ? '#6d0a10' : Q.red, 1.5); face([[3.66, T - .23, z + .115], [3.87, T - .23, z + .115], [3.87, T - .38, z + .115], [3.66, T - .38, z + .115]], col ? '#152733' : null, col ? null : Q.red, 1); [['#3ddc84', 3.32], ['#ffb040', 3.42], [col ? '#fff' : Q.ink, 3.52]].forEach(function (d) { disc(d[1], T - .28, z + .115, .032, d[0], null); }); disc(3.42, T - .47, z + .115, .055, col ? '#ffd34d' : Q.red, null);
      /* belt */
      var x0 = tip - .06, zb = .36; if (!flat) { face([[x0, T, zb], [4.6, T, zb], [4.6, T, -zb], [x0, T, -zb]], col ? '#1b1d20' : Q.bg3, col ? null : I, 1.2); var st = .42, off = (s.belt % st); for (var x = 4.6 - off; x > x0; x -= st) ln([[x, T, zb], [x, T, -zb]], col ? 'rgba(255,255,255,.14)' : Q.faint, 1); }
      else { ln([[x0, T - .015, z], [4.6, T - .015, z]], col ? '#1b1d20' : I, col ? 4 : 2.4); ln([[x0, T + .012, z], [4.6, T + .012, z]], Q.red, 1.5, [k * .24, k * .18], -(4.6 - x0 - s.belt) % .42 * k); }
      disc(tip + .0, T - .09, flat ? z : zb, .09, col ? '#0f1012' : Q.bg, I, 1.3);
      /* beacon */
      ln([[4.42, T - .05, -.3], [4.42, T + .78, -.3]], col ? '#e9a916' : I, 2.2); var bl = .5 + .5 * Math.sin(s.t / S.total * 6.2832 * Math.round(S.total * .8)); [['#ff4a3a', .25], ['#ffb040', .25], ['#3ddc84', .55 + .45 * bl]].forEach(function (d, j) { g.globalAlpha = d[1]; box3(4.35, 4.49, T + 1.02 - j * .12, T + 1.13 - j * .12, -.37, -.23, [d[0], d[0], d[0]], null); g.globalAlpha = 1; });
    }
    function crate(b) { var l = BOX.l / 2, w = flat ? .36 : b.on === 'belt' ? .33 : BOX.w / 2, y = b.y, bo = col ? '#2f8f5b' : (L ? '#dcefe4' : '#0d1c14'), be = col ? 'rgba(8,40,22,.7)' : (L ? '#1f8a52' : '#4fd08a'), cr = col ? ['#3a6f94', '#5b93ba', '#27516e'] : [Q.bg, Q.bg2, Q.bg3], i, j, rows = flat ? [w] : [-w * .62, 0, w * .62]; g.globalAlpha = b.a;
      if (!flat) face([[b.x - l, y + .24, w + b.z], [b.x + l, y + .24, w + b.z], [b.x + l, y + .24, b.z - w], [b.x - l, y + .24, b.z - w]], cr[2], null);
      rows.forEach(function (zz) { for (i = 0; i < 4; i++) { var x = b.x - l + BOX.l * (i + .5) / 4, z = b.z + zz, q = [[-.07, .1], [-.07, .36], [-.028, .43], [-.028, .52], [.028, .52], [.028, .43], [.07, .36], [.07, .1]].map(function (e) { var a = P(x, y + e[1], z); return [a[0] + e[0] * k, a[1]]; }); path(q); g.fillStyle = bo; g.fill(); g.strokeStyle = be; g.lineWidth = lw(1); g.stroke(); var t1 = P(x, y + .5, z); g.fillStyle = col ? '#f4d58a' : be; g.fillRect(t1[0] - .032 * k, t1[1] - .045 * k, .064 * k, .045 * k); } });
      box3f(b.x - l, b.x + l, y, y + .27, b.z - w, b.z + w, cr, col ? 'rgba(10,30,45,.6)' : Q.ink, 1.4); ln([[b.x - l + .06, y + .14, b.z + w], [b.x + l - .06, y + .14, b.z + w]], col ? 'rgba(10,30,45,.45)' : Q.dim, 1.2); g.globalAlpha = 1; }
    function box3f(x0, x1, y0, y1, z0, z1, f, s, w) { if (!flat) face([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], f[2], s, w); face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], f[0], s, w); }
    function carton(b) { if (b.kind === 'crate') return crate(b); var l = BOX.l / 2, w = flat ? .36 : BOX.w / 2, h = BOX.h; g.globalAlpha = b.a; if (b.on === 'belt' && !flat) w = .33;
      box3(b.x - l, b.x + l, b.y, b.y + h, b.z - w, b.z + w, col ? ['#c98d4f', '#e2ad70', '#a26d36'] : [Q.boxF, Q.boxF, Q.boxF2], col ? 'rgba(70,40,12,.55)' : Q.box, col ? 1 : 1.6);
      var tp = col ? 'rgba(255,240,215,.55)' : Q.box, z = b.z + w; if (col) { face([[b.x - .07, b.y + h, z], [b.x + .07, b.y + h, z], [b.x + .07, b.y + h - .17, z], [b.x - .07, b.y + h - .17, z]], tp, null); if (!flat) face([[b.x - .07, b.y + h, b.z + w], [b.x + .07, b.y + h, b.z + w], [b.x + .07, b.y + h, b.z - w], [b.x - .07, b.y + h, b.z - w]], tp, null); }
      else { ln([[b.x, b.y + h, z], [b.x, b.y + h - .16, z]], tp, 1.3); if (!flat) ln([[b.x, b.y + h, b.z + w], [b.x, b.y + h, b.z - w]], tp, 1.1); }
      face([[b.x + .11, b.y + .08, z], [b.x + .28, b.y + .08, z], [b.x + .28, b.y + .2, z], [b.x + .11, b.y + .2, z]], col ? 'rgba(255,255,255,.7)' : null, col ? null : Q.box, .9); g.globalAlpha = 1; }
    function worker(s, front) { if (s.wa < .01) return; g.globalAlpha = s.wa; var x = s.wx, y = BED, z = flat ? 0 : .02, c = s.carry, u = k, I = Q.ink, bgc = col ? null : Q.bg;
      var hip = [x, y + .86], sh = [x + (c ? (c.x - x) * .1 : .05), y + 1.4], hd = [sh[0] + .0, y + 1.68], hand = c ? [c.x + (c.x > x ? -BOX.l / 2 + .08 : BOX.l / 2 - .08), c.y + .18] : [x + .42, y + 1.12];
      var seg = function (a, w, f) { var q = a.map(function (e) { return P(e[0], e[1], z); }); path(q, 1); g.lineCap = g.lineJoin = 'round'; if (col) { g.strokeStyle = f; g.lineWidth = w * u; g.stroke(); } else { g.strokeStyle = I; g.lineWidth = w * u + lw(2.4); g.stroke(); g.strokeStyle = bgc; g.lineWidth = w * u - lw(.4); g.stroke(); } g.lineCap = g.lineJoin = 'miter'; g.lineCap = 'butt'; };
      var elbow = function (d) { var dx = hand[0] - sh[0], dy = hand[1] - sh[1] + d, m = Math.hypot(dx, dy) || 1, r = Math.min(1, .74 / m), hx = sh[0] + dx * r, hy = sh[1] + dy * r, bend = Math.sqrt(Math.max(0, .15 - m * m * r * r / 4)); return [[sh[0], sh[1] - .04], [(sh[0] + hx) / 2 - .0, (sh[1] + hy) / 2 - bend * .8], [hx, hy]]; };
      if (!front) { seg([hip, [x - .17, y + .46], [x - .2, y + .06]], .15, '#26303c'); seg([hip, [x + .15, y + .46], [x + .13, y + .06]], .15, '#2f3b49'); seg([[hip[0], hip[1] + .04], [sh[0], sh[1] - .06]], .3, '#f08a1c');
        if (!col) { ln([[x - .13, y + 1.08, z], [x + .15, y + 1.08, z]], Q.box, 2); } else ln([[x - .14, y + 1.08, z], [x + .16, y + 1.08, z]], '#fff3c4', 3);
        disc(hd[0], hd[1], z, .125, col ? '#b97c55' : Q.bg, I, col ? .01 : 1.6); var hp = []; for (var i = 0; i <= 12; i++) { var a = i / 12 * Math.PI; hp.push([hd[0] + Math.cos(a) * .16, hd[1] + .03 + Math.sin(a) * .16, z]); } face(hp, col ? '#f6c23c' : Q.box, null); }
      else { seg(elbow(.04), .1, '#e07c12'); seg(elbow(-.1), .1, '#f08a1c'); }
      g.globalAlpha = 1; }
    function draw(time) { if (!W) return; var s = S.at(time); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = 'round';
      /* ground */
      var gp = P(-1.4, 0, 0), gr = g.createRadialGradient(gp[0], gp[1], 0, gp[0], gp[1], k * 6); gr.addColorStop(0, Q.glow); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.translate(0, gp[1]); g.scale(1, flat ? .14 : .26); g.translate(0, -gp[1]); g.fillStyle = gr; g.fillRect(gp[0] - k * 8, gp[1] - k * 8, k * 16, k * 16); g.restore();
      if (flat) ln([[-9, 0, 1], [5, 0, 1]], Q.dim, 1.4);
      truckBack(s.truck); dock();
      var st = s.boxes.filter(function (b) { return b.on === 'stack'; }).sort(function (a, b) { return (a.x - b.x) || (a.z - b.z) || (a.y - b.y); }); st.forEach(carton);
      if (s.carry && (s.carry.x < s.wx || !flat)) { if (!flat) { worker(s, 0); worker(s, 1); carton(s.carry); } else { carton(s.carry); worker(s, 0); worker(s, 1); } } else worker(s, 0);
      tbc(s); s.boxes.filter(function (b) { return b.on === 'belt'; }).sort(function (a, b) { return a.x - b.x; }).forEach(carton);
      if (flat && s.carry && s.carry.x >= s.wx) { carton(s.carry); worker(s, 1); } else if (!s.carry) worker(s, 1);
      truckFront(s.truck, -s.truck / .5);
      if (flat) { var y = 4.5, a = P(s.tip, y, 0), b = P(4.6, y, 0); ln([[s.tip, y, 0], [4.6, y, 0]], Q.red, 1.4); ln([[s.tip, y - .14, 0], [s.tip, y + .14, 0]], Q.red, 1.4); ln([[4.6, y - .14, 0], [4.6, y + .14, 0]], Q.red, 1.4); g.fillStyle = Q.txt; g.font = '700 ' + Math.max(9, k * .3) + 'px Rajdhani,sans-serif'; try { g.letterSpacing = '.18em'; } catch (e) {} g.textBaseline = 'alphabetic'; g.textAlign = 'right'; g.fillText('REACH UP TO 18 M', b[0], b[1] - k * .3); }
    }
    this.size = size; this.theme = theme; this.draw = draw; this.start = S.start; this.still = S.still; this.cap = function (t) { return S.at(t).cap; }; theme(); size(); this.kill = function () { cv.remove(); };
  }

  if (window.__tbcSim) window.__tbcSim(Sim);
  /* ---------- mounting ---------- */
  var pre = vis.querySelector('.tbcx.pre'), img0 = pre && pre.querySelector('.tbcx-still'), host = pre || document.createElement('div'); host.className = 'tbcx'; host.setAttribute('role', 'img'); host.setAttribute('aria-label', 'A Ferrous telescopic belt conveyor reaching from a loading dock into a truck. Boxes ride along the belt and are stacked inside, then the truck drives off full. A second, loaded truck arrives and is emptied over the same belt.'); if (!pre) vis.appendChild(host);
  var MODES = {
    a: { lanes: 1, th: 0, ph: 0, b: [-8.0, 5.1, -.15, 5.25], r: 13.1 / 5.4 }, c: { lanes: 1, th: 0, ph: 0, colour: 1, b: [-8.0, 5.1, -.15, 5.25], r: 13.1 / 5.4 },
    b: { lanes: 2, th: .5, ph: .4, b: [-7.6, 5.5, -1.6, 5.35], r: 13.1 / 6.95 }, d: { lanes: 2, th: .5, ph: .4, colour: 1, b: [-7.6, 5.5, -1.6, 5.35], r: 13.1 / 6.95 }, e: { r: 1.82 } };
  var cap = document.createElement('div'), capT = null; cap.className = 'tbcx-cap'; cap.setAttribute('aria-hidden', 'true'); var CS = new Sim(1), CS2 = new Sim(2);
  /* the headline follows the dock: "Un" slides out of "Loading" when the full truck arrives and back in when the empty one does.
     It is drawn by CSS, so the page's real heading (what search engines and screen readers get) never changes. */
  var hw = null; (function () { var h = document.querySelector('[data-view=fapl] .ch h1') || document.querySelector('.ch h1'), n = h && h.firstChild; if (!n || n.nodeType !== 3 || !/^\s*Loading/.test(n.nodeValue)) return; hw = document.createElement('span'); hw.className = 'hw'; hw.setAttribute('aria-hidden', 'true'); h.insertBefore(hw, n); n.nodeValue = n.nodeValue.replace(/^\s+/, ''); })();
  var both = function () { return D.getAttribute('data-tbo') !== '0'; }, hwOn = false;
  function headline(t) { var on = mode === 'e' && D3 && cur.shown && !RM && both() && D.getAttribute('data-thw') !== '0' && D3.at(t).cab === 1; if (!hw || on === hwOn) return; hwOn = on; if (on) { hw.style.width = 'auto'; var w = hw.scrollWidth; hw.style.width = '0px'; void hw.offsetWidth; hw.style.width = w + 'px'; } else hw.style.width = '0px'; hw.classList.toggle('on', on); }
  function caption(t) { headline(t); var c = mode === 'e' ? (D3 && cur.shown ? D3.at(t).cap : '') : (mode === 'a' || mode === 'c' ? CS : CS2).at(t).cap; if (c === capT) return; capT = c; cap.classList.remove('on'); clearTimeout(cap._t); cap._t = setTimeout(function () { if (c) { cap.textContent = c; cap.classList.add('on'); } }, 260); }
  var cur = null, mode = null, t0 = 0, raf = 0, seen = true;
  function set() { var m = D.getAttribute('data-ti'); if (!MODES[m]) m = null; if (m === mode) { if (!m && window.__pg) __pg.live(); return; } mode = m; if (cur) cur.kill(); cur = null; if (ctl) { ctl.off(); ctl = null; } host.innerHTML = ''; if (!m) { window.__pg && __pg.live(); return; } host.appendChild(cap); capT = null;
    host.style.aspectRatio = MODES[m].r; if (m === 'e') { var my = cur = live3d(); cur.start = 0; }
    else cur = new Flat(host, MODES[m]);
    seek(cur.start); cur.size(); kick(); }
  /* real 3D: poster first (one small image, drawn from the same scene at the same moment), then the engine is fetched when the page is idle and fades in on the same frame.
     Data saver, 2G and browsers without WebGL simply keep the still. */
  function live3d() {
    var img = img0 || new Image(), o = { kill: function () { this.dead = 1; if (this.in) this.in.kill(); }, size: function () { if (this.in) this.in.size(); }, start: 0, busy: 1 };
    var isL = function () { return D.getAttribute('data-theme') === 'light'; }, src = function () { return new URL('img/fapl-dock-' + (matchMedia('(max-width:820px)').matches ? 'p' : '') + (isL() ? 'l' : 'd') + '.webp?v=a1e8c3cb', SELF).href; };
    img.className = 'tbcx-still'; img.alt = ''; img.decoding = 'async'; try { img.fetchPriority = 'high'; } catch (e) {} if (img.src !== src()) img.src = src(); img0 = null; host.appendChild(img);
    o.theme = function () { if (o.in) o.in.theme(); if (!o.shown) img.src = src(); };
    o.draw = function (t) { if (o.shown) o.in.draw(t); };
    var c = navigator.connection || {}, slow = c.saveData || /(^|-)2g/.test(c.effectiveType || ''); if (slow || !window.WebGLRenderingContext) return o;
    var go = function () { if (o.dead) return; import(new URL('tbc3d.js?v=c291e534', SELF).href).then(function (x) { if (o.dead) return; D3 = x; x.setBoth(both()); return x.make(host, { man: new URL('3d/loader-man.json?v=229a6f06', SELF).href, manTex: new URL('img/loader-man.webp?v=750ca664', SELF).href, word: new URL('img/8c8a409f7dedcf.webp', SELF).href }); })
      .then(function (i) { if (!i) return; if (o.dead) return i.kill(); o.in = i; i.canvas.className = 'tbcx-gl'; host.insertBefore(i.canvas, img); i.theme(); i.size(); return i.prepare().then(function () { if (o.dead) return; i.draw(D3.start(), 1); requestAnimationFrame(function () { i.draw(D3.start(), 1); o.shown = 1; if (window.__pg) { __pg.live(); __pg.onkill(function () { i.kill(); }); } seek(D3.start()); i.ontap = nextTruck; ctl = window.__hctl && __hctl(vis, ['Tap for the next truck'], nextTruck, 'Bring in the next truck'); if (ctl) ctl.el.hidden = !both(); i.canvas.classList.add('on'); img.classList.add('off'); setTimeout(function () { img.classList.add('gone'); }, 900); kick(); }); }); })
      .catch(function (e) { console.warn('tbc3d', e); window.__pg && __pg.live(); }); };
    var once = false, g1 = function () { if (!once) { once = true; go(); } }; if (img.decode) img.decode().then(g1, g1); setTimeout(g1, 500); return o; }
  var D3 = null, ctl = null;
  /* a tap on the dock: a short dip, then that truck is just pulling in */
  function nextTruck() { if (D3 && !lock) swapTo(D3.at(simT).cab === 1 ? 0 : 1); }
  function swapTo(i) { if (!D3 || !cur || !cur.shown || !both()) return; var c = cur.in.canvas; c.classList.add('dip'); setTimeout(function () { seek(D3.truckAt(i)); lock = 0; kick(); requestAnimationFrame(function () { requestAnimationFrame(function () { c.classList.remove('dip'); }); }); }, 190); lock = 1; }
  var lock = 0;
  /* the clock runs at the chosen speed (data-tsp on <html>, 1 = normal) and simply holds while the drawing is off screen */
  var simT = 0, lastN = 0;
  function seek(v) { simT = v; lastN = 0; }
  function tick(n) { if (lastN) simT += Math.min(.1, Math.max(0, (n - lastN) / 1000)) * (mode === 'e' ? (D3 && cur && cur.shown ? D3.pace(simT, parseFloat(D.getAttribute('data-tsp')) || 1.5) : 1) * (1 + (cur && cur.in && cur.in.rush || 0)) : 1); lastN = n; return simT; }
  function loop(n) { raf = 0; if (!cur || !seen || document.hidden) return; if (/\bm(open|closing)\b/.test(document.body.className) && window.__tbcT == null) { lastN = 0; raf = requestAnimationFrame(loop); return; } var tt = window.__tbcT != null ? window.__tbcT : RM ? (mode === 'e' ? 18.6 : CS2.still) : tick(n); cur.draw(tt); caption(tt); if (!RM) raf = requestAnimationFrame(loop); }
  addEventListener('pg-active', function () { kick(); }); document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  new ResizeObserver(function () { if (cur) { cur.size(); if (cur.shown) cur.draw(window.__tbcT != null ? window.__tbcT : simT); kick(); } }).observe(host);
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) kick(); }).observe(host);
  new MutationObserver(function (r) { set(); if (D3 && D3.isBoth() !== both()) { D3.setBoth(both()); if (ctl) ctl.el.hidden = !both(); if (cur && cur.shown) seek(D3.start()); } if (cur && r.some(function (x) { return x.attributeName === 'data-theme'; })) { cur.theme(); kick(); } }).observe(D, { attributes: true, attributeFilter: ['data-ti', 'data-theme', 'data-tbo', 'data-thw'] });
  set();
})();
