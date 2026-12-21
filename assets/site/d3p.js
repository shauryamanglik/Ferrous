/* Deepak hero: the photo as a 3D scene. Depth-map parallax, relighting from a moving work light, and a LiDAR-style scan that sweeps the hall. */
(function () {
  var D = document.documentElement;
  function on() { return D.getAttribute('data-deh') === 'depth'; }
  function boot() {
    var box = document.querySelector('.ch .loupe'); if (!box || box.__d3) return;
    var img = box.querySelector('img'); if (!img) return; box.__d3 = 1;
    var cv = document.createElement('canvas'); cv.className = 'd3p'; cv.setAttribute('aria-hidden', 'true'); box.appendChild(cv);
    var gl = cv.getContext('webgl', { premultipliedAlpha: false, antialias: false, alpha: true }); if (!gl) { cv.remove(); return; }
    var VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}';
    var FS = [
      'precision highp float;varying vec2 v;uniform sampler2D T,Z;uniform vec2 M,R,AR;uniform float S,t,K;',
      'float dz(vec2 u){return texture2D(Z,u).r;}float ds(vec2 u){return texture2D(Z,u).g;}',
      'float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'void main(){',
      ' vec2 u=(v-.5)*AR+.5;',               // cover-fit
      ' u=(u-.5)*0.94+.5;',                    // a little overscan so edges never show
      ' vec2 o=M*vec2(.03,.02);',
      ' float sd=ds(u);',
      ' for(int i=0;i<3;i++){sd=ds(u+o*(sd-.42));}', // smooth depth drives the shift: no tearing at edges
      ' vec2 q=u+o*(sd-.42);float d=dz(q);',
      ' vec3 c=texture2D(T,q).rgb;',
      ' float bl=smoothstep(.42,.12,d)*2.2;',            // depth of field: the back of the hall goes soft
      ' if(bl>.05){vec3 a=c;vec2 px=bl/vec2(1400.,1050.);for(int i=0;i<8;i++){float an=float(i)*.785;a+=texture2D(T,q+vec2(cos(an),sin(an))*px*1.6).rgb;}c=a/9.;}',
      ' vec2 e=vec2(1./700.,1./525.)*2.;',
      ' float gx=dz(q+vec2(e.x,0))-dz(q-vec2(e.x,0)),gy=dz(q+vec2(0,e.y))-dz(q-vec2(0,e.y));',
      ' vec3 n=normalize(vec3(-gx*14.,-gy*14.,1.));',
      ' vec3 L=normalize(vec3(M.x*.9+.2,-M.y*.7-.35,.9));',
      ' float lam=clamp(dot(n,L),0.,1.);',
      ' float rim=pow(1.-n.z,1.4);',
      ' c*=mix(.78,1.08,lam);',
      ' c+=vec3(1.,.36,.16)*smoothstep(.05,.5,rim)*max(0.,dot(n.xy,normalize(L.xy+1e-4)))*.22;',
      ' float fog=smoothstep(.45,.05,d);c=mix(c,c*vec3(.55,.5,.52),fog*.55);', // depth haze: far hall falls back
      ' float w=.018,b=1.-smoothstep(0.,w,abs(d-S));',                     // scan front
      ' float lines=smoothstep(.86,1.,abs(fract(d*46.)-.5)*2.)*step(d,S)*smoothstep(S-.22,S,d);',
      ' float grid=step(.82,fract(q.x*175.))*step(.82,fract(q.y*131.))*step(d,S)*smoothstep(S-.16,S,d);',
      ' vec3 red=vec3(1.,.16,.08);',
      ' c+=K*(red*b*1.25+red*lines*.35+vec3(1.,.55,.35)*grid*.6);',
      ' for(int i=0;i<4;i++){float fi=float(i);float z=.2+fi*.22;',   // dust in the air, at real depths, hidden behind the machines
      '  vec2 lu=u+o*(z-.42)*1.4+vec2(t*.003*(fi+1.),-t*.0045*(fi*.5+1.));vec2 gs=vec2(26.,19.)*(1.4-fi*.22);vec2 cl=floor(lu*gs);vec2 f=fract(lu*gs);',
      '  vec2 pp=vec2(h21(cl),h21(cl+7.3))*.8+.1;float r=length((f-pp)*vec2(1.,gs.x/gs.y*.75));float on=step(.55,h21(cl+3.1));',
      '  float tw=.6+.4*sin(t*1.3+h21(cl)*20.);float sz=.035+fi*.012;',
      '  c+=vec3(1.,.72,.5)*on*tw*smoothstep(sz,0.,r)*step(d,z+.02)*(.22+fi*.08);}',
      ' float vig=smoothstep(1.15,.35,length((v-.5)*vec2(1.2,1.)));c*=mix(.72,1.,vig);',
      ' gl_FragColor=vec4(c,1.);}'].join('\n');
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; }
    var pr = gl.createProgram(); try { gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); } catch (e) { cv.remove(); return; }
    gl.linkProgram(pr); gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['T', 'Z', 'M', 'R', 'AR', 'S', 't', 'K'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    function tex(unit, el) { var x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, el); }
    var zi = new Image(), ready = 0, iw = 1400, ih = 1050;
    function go() { if (++ready < 2) return; iw = img.naturalWidth || iw; ih = img.naturalHeight || ih; tex(0, img); tex(1, zi); gl.uniform1i(U.T, 0); gl.uniform1i(U.Z, 1); box.classList.add('d3-on'); size(); scanAt = performance.now() + 500; loop(); }
    zi.onload = go; zi.src = img.src.replace(/[^\/]+$/, 'de-depth.png');
    if (img.complete && img.naturalWidth) go(); else img.addEventListener('load', go);
    var W = 0, H = 0;
    function size() { var r = box.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); W = Math.max(2, Math.round(r.width * dpr)); H = Math.max(2, Math.round(r.height * dpr)); cv.width = W; cv.height = H; gl.viewport(0, 0, W, H);
      var a = (W / H) / (iw / ih); gl.uniform2f(U.AR, a > 1 ? 1 : a, a > 1 ? 1 / a : 1); }
    addEventListener('resize', size);
    // input: pointer on desktop, gentle orbit (or device tilt) on touch
    var tx = 0, ty = 0, mx = 0, my = 0, vx = 0, vy = 0, hover = 0, gyro = 0, rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hero = box.closest('.ch') || box;
    hero.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var r = box.getBoundingClientRect(); tx = Math.max(-1.3, Math.min(1.3, (e.clientX - r.left) / r.width * 2 - 1)); ty = Math.max(-1.3, Math.min(1.3, (e.clientY - r.top) / r.height * 2 - 1)); hover = 1; });
    hero.addEventListener('pointerleave', function () { hover = 0; tx = ty = 0; });
    addEventListener('deviceorientation', function (e) { if (e.gamma == null) return; gyro = 1; tx = Math.max(-1, Math.min(1, e.gamma / 25)); ty = Math.max(-1, Math.min(1, (e.beta - 45) / 25)); });
    box.addEventListener('click', function () { scanAt = performance.now(); });
    var vis = true; new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) loop(); }).observe(box);
    var scanAt = 0, raf = 0, t0 = performance.now();
    function loop() { if (raf) return; raf = requestAnimationFrame(frame); }
    function frame(now) { raf = 0; if (!vis || !on()) return;
      var t = (now - t0) / 1000;
      if (!hover && !gyro && !rm) { tx = Math.sin(t * .35) * .55; ty = Math.sin(t * .23 + 1) * .3; }
      // critically damped spring: no jitter, no overshoot
      var k = 90, c = 2 * Math.sqrt(k), dt = 1 / 60;
      vx += (k * (tx - mx) - c * vx) * dt; vy += (k * (ty - my) - c * vy) * dt; mx += vx * dt; my += vy * dt;
      var st = (now - scanAt) / 2600, S = -1, K = 0;
      if (st >= 0 && st < 1) { S = 1.05 - st * 1.1; K = Math.sin(Math.min(1, st * 1.2) * Math.PI) * .9 + .1; }
      if (st > 3.2 && !rm) scanAt = now + 600;
      box.style.setProperty('--rx', (-my * 4).toFixed(2) + 'deg'); box.style.setProperty('--ry', (mx * 6).toFixed(2) + 'deg');
      gl.uniform2f(U.M, mx, my); gl.uniform1f(U.S, S); gl.uniform1f(U.K, K); gl.uniform1f(U.t, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); raf = requestAnimationFrame(frame); }
    new MutationObserver(function () { if (on()) loop(); }).observe(D, { attributes: true, attributeFilter: ['data-deh'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
