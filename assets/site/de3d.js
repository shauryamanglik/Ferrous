/* Deepak Engineering hero: the two conveyor bodies from the workshop photo, in 3D.
   Model: the supplied "Blue Industrial Housing" (compressed to ~1.9 MB), mirrored for the right-hand unit, at true size
   next to a 1.75 m worker. The left unit is worn and rusted with a welder on it; tap restores it with a heat line. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const D=document.documentElement;
const vis=document.querySelector('[data-view=de] .ch .vis');
const BASE=new URL('./3d/',import.meta.url).href;
if(vis&&window.WebGLRenderingContext){boot().catch(e=>{console.warn('de3d',e);D.classList.remove('de3d-on');});}

// the glb is served as-is on the real site; hosts that refuse .glb get the base64 copy
async function getModel(name){
  try{const r=await fetch(BASE+name+'.glb');const ct=r.headers.get('content-type')||'';if(r.ok&&!/html|text/.test(ct)){const b=await r.arrayBuffer();if(b.byteLength>1000)return b;}}catch(e){}
  const r=await fetch(BASE+name+'.json');const s=await r.json();const bin=atob(s),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u.buffer;}

async function boot(){
  const low=(navigator.hardwareConcurrency||4)<=4||matchMedia('(max-width:700px)').matches;
  const wrap=document.createElement('div');wrap.className='de3d loading';
  wrap.innerHTML='<canvas aria-label="3D view of two coal mill conveyor bodies, one worn and one restored by Deepak Engineering, with a worker for scale" role="img"></canvas><button type="button" class="de3d-btn"><i></i><span>Tap to restore</span></button>';
  vis.appendChild(wrap);const cv=wrap.querySelector('canvas');
  const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(devicePixelRatio,low?1.5:2));R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.98;
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  let LT=false;const S=new THREE.Scene();S.background=new THREE.Color(0x000000);
  {const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(R),.03).texture;S.environmentIntensity=.75;}
  const cam=new THREE.PerspectiveCamera(34,1,.1,200);

  /* light: soft roof skylight, a cool softbox from the left, a warm key with real shadows, gentle warm rims from behind */
  RectAreaLightUniformsLib.init();
  const sky=new THREE.RectAreaLight(0xfff6ec,5,16,6);sky.position.set(0,11,4);sky.lookAt(0,0,0);S.add(sky);
  const soft=new THREE.RectAreaLight(0xe6eeff,3,7,5);soft.position.set(-9,4,9);soft.lookAt(0,2,0);S.add(soft);
  const key=new THREE.DirectionalLight(0xfff0dc,3.2);key.position.set(7,9,8);key.castShadow=true;key.shadow.mapSize.set(low?1024:2048,low?1024:2048);
  Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-2,near:2,far:40});key.shadow.radius=3;key.shadow.blurSamples=12;key.shadow.bias=-.0004;key.shadow.normalBias=.03;S.add(key);
  const rimL=new THREE.DirectionalLight(0xff7a4a,1.1);rimL.position.set(-8,5,-8);S.add(rimL);
  const rimR=new THREE.DirectionalLight(0xff8a5a,.9);rimR.position.set(8,4,-8);S.add(rimR);
  const weldLight=new THREE.PointLight(0xffb070,0,7,1.8);S.add(weldLight);

  /* backdrop: a soft red light gradient; a floor you only see as glow and shadow */
  const grad=(stops,cs)=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');const g=x.createRadialGradient(256,cs,0,256,cs,256);stops.forEach(([o,col])=>g.addColorStop(o,col));x.fillStyle=g;x.fillRect(0,0,512,512);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;};
  const back=new THREE.Mesh(new THREE.PlaneGeometry(44,26),new THREE.MeshBasicMaterial({map:grad([[0,'#3a0d08'],[.4,'#190605'],[.75,'#060202'],[1,'#000']],300),toneMapped:false,depthWrite:false}));back.position.set(0,3.5,-9);back.material.color.setScalar(.55);S.add(back);
  // no floor: just a red light pooling where the shadow would be, and a soft dark contact under each base
  const pool=new THREE.Mesh(new THREE.PlaneGeometry(22,11),new THREE.MeshBasicMaterial({map:grad([[0,'rgba(170,30,16,.13)'],[.3,'rgba(120,14,8,.06)'],[.6,'rgba(60,5,3,.015)'],[1,'rgba(0,0,0,0)']],256),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));
  pool.rotation.x=-Math.PI/2;pool.position.set(0,.006,.2);pool.renderOrder=3;S.add(pool);
  const shade=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.85,color:0x000000}));shade.rotation.x=-Math.PI/2;shade.position.y=.002;shade.renderOrder=2;shade.receiveShadow=true;S.add(shade);
  /* light theme: the same scene on a steel-grey studio sweep; real contact shadows instead of the red pool */
  const backDark=back.material.map;let backLight=null;const BG_DARK=S.background;
  const theme=()=>{const L=document.documentElement.getAttribute('data-theme')==='light';
    if(L&&!backLight)backLight=grad([[0,'#f8f9fa'],[.42,'#e8eaed'],[.78,'#d4d8dd'],[1,'#c9cdd3']],300);
    back.material.map=L?backLight:backDark;back.material.color.setScalar(L?1:.55);back.material.needsUpdate=true;
    const XH=document.documentElement.getAttribute('data-x-hero')==='off';   // sandbox switch: previous boxed light studio
    if(L&&XH){LT=false;S.background=new THREE.Color(0xc9cdd3);back.visible=true;R.setClearColor(0x000000,1);}
    else{LT=L;S.background=L?null:BG_DARK;back.visible=!L;R.setClearColor(0x000000,L?0:1);}   // light: transparent, the parts sit straight on the page
    pool.visible=!L;shade.material.opacity=L?.26:.85;shade.material.color.set(L?0x14171c:0x000000);
    R.toneMappingExposure=L?1.08:.98;};
  theme();addEventListener('fg-theme',theme);new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-x-hero']});

  /* restoration shader: rust above the line, fresh paint below; welding hot spot */
  const UL={uS:{value:-.1},uG:{value:0},uW:{value:new THREE.Vector3()},uWi:{value:0}};
  function restorable(mat,U){
    mat=mat.clone();mat.customProgramCacheKey=()=>'rst'+mat.type;
    mat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);
      sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform float uS,uG,uWi;uniform vec3 uW;varying vec3 vW;
float hs(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return vn(p)*.5+vn(p*2.1)*.27+vn(p*4.3)*.15+vn(p*9.1)*.08;}
float wornF(){float f=clamp((fb(vW*1.15+5.)*.75+fb(vW*4.3+1.)*.25-.22)/.56,0.,1.);return 1.-smoothstep(f-.06,f+.06,uS);}   // uS = restoration progress 0..1, patches clear in random order`)
      .replace('#include <color_fragment>',`#include <color_fragment>
 float worn=wornF();float n=fb(vW*2.2),n2=fb(vW*7.+4.);
 vec3 rustC=mix(vec3(.018,.009,.005),vec3(.075,.03,.012),n);
 rustC=mix(rustC,vec3(.15,.055,.018),smoothstep(.72,.92,n2)*.7);
 rustC*=.75+.5*fb(vW*12.);
 rustC=mix(rustC,vec3(.014,.011,.01),smoothstep(.62,.82,fb(vW*3.3+9.)));
 float keep=smoothstep(.55,.62,fb(vW*1.9+2.));
 rustC=mix(rustC,diffuseColor.rgb*vec3(.45,.43,.4),keep*.7);
 float streak=smoothstep(.55,1.,vn(vec3(vW.x*9.,vW.y*.6,vW.z*9.)))*.5;rustC=mix(rustC,vec3(.16,.06,.02),streak*(1.-keep));
 float hole=fb(vW*2.6+17.)*.7+fb(vW*9.+3.)*.3;
 if(worn>.5&&keep<.5&&hole>.64)discard;                                   // plate eaten through in a few places
 float rim=smoothstep(.55,.64,hole)*worn*(1.-keep);rustC=mix(rustC,vec3(.008,.005,.004),rim*.9); // scorched, thinned edges round the holes
 rustC*=1.-smoothstep(.55,.95,fb(vW*22.))*.45*worn;                          // pitting
 diffuseColor.rgb=mix(diffuseColor.rgb,rustC,worn);
 {float l=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=max(vec3(0.),mix(vec3(l),diffuseColor.rgb,1.14));}`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.9-.15*keep,worn);')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor=mix(metalnessFactor,.1,worn);')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float wo=wornF();vec3 g=vec3(fb(vW*16.+1.),fb(vW*16.+7.),fb(vW*16.+13.))-.5;normal=normalize(normal+g*1.35*wo);}`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {float e=uS+(fb(vW*1.6)-.5)*.5;float band=1.-smoothstep(0.,.09,abs(vW.y-e));
 totalEmissiveRadiance+=uG*(vec3(1.,.5,.16)*band*3.+vec3(1.,.22,.05)*(1.-smoothstep(0.,.5,abs(vW.y-e)))*.35);
 float wd=length(vW-uW);totalEmissiveRadiance+=uWi*(vec3(1.,.93,.8)*exp(-wd*55.)*12.+vec3(1.,.4,.1)*exp(-wd*9.)*.9);}`);
    };return mat;}

  const gl=new GLTFLoader();gl.setMeshoptDecoder(MeshoptDecoder);
  const [hb,wb]=await Promise.all([getModel('housing'),getModel('worker')]);
  const H=(await gl.parseAsync(hb,BASE)).scene, W=(await gl.parseAsync(wb,BASE)).scene;

  const SC=1.63;                       // model is 2.83 m tall; the real casing stands ~4.6 m next to a 1.75 m man
  const world=new THREE.Group();S.add(world);
  H.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;const m=o.material;if(m.map)m.map.anisotropy=8;
    if(/enamel|duct|seam/i.test(m.name)){m.roughness=Math.min(m.roughness,.55)*.72;m.envMapIntensity=1.15;m.metalness=Math.min(m.metalness,.15);}   // oil paint on MS plate: satin sheen
    if(/flange|steel|fastener/i.test(m.name)){m.envMapIntensity=1.3;}}});
  const mR=H.clone(true),mL=H.clone(true);
  const UR={uS:{value:1.2},uG:{value:0},uW:{value:new THREE.Vector3(0,-99,0)},uWi:{value:0}};
  mL.traverse(o=>{if(o.isMesh)o.material=Array.isArray(o.material)?o.material.map(m=>restorable(m,UL)):restorable(o.material,UL);});
  mR.traverse(o=>{if(o.isMesh)o.material=Array.isArray(o.material)?o.material.map(m=>restorable(m,UR)):restorable(o.material,UR);});
  mL.scale.setScalar(SC);mR.scale.set(-SC,SC,SC);
  mL.position.set(-2.2,0,0);mR.position.set(2.2,0,0);mL.rotation.y=.55;mR.rotation.y=-.55;
  world.add(mL,mR);
  W.scale.setScalar(1.75/.98);W.position.set(0,.49*1.75/.98,.9);W.rotation.y=-Math.PI/2;W.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.material.envMapIntensity=.22;if(o.material.color)o.material.color.multiplyScalar(.78);}});world.add(W);
  wrap.classList.remove('loading');

  /* sparks */
  const SN=180,sp=new Float32Array(SN*3),sv=Array.from({length:SN},()=>new THREE.Vector3()),sl=new Float32Array(SN);for(let i=0;i<SN;i++)sp[i*3+1]=-99;
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
  const scv=document.createElement('canvas');scv.width=scv.height=32;{const x=scv.getContext('2d');const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,245,220,1)');g.addColorStop(.3,'rgba(255,150,60,.9)');g.addColorStop(1,'rgba(255,60,10,0)');x.fillStyle=g;x.fillRect(0,0,32,32);}
  S.add(new THREE.Points(sg,new THREE.PointsMaterial({size:.06,map:new THREE.CanvasTexture(scv),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})));
  function emit(p,n,spd=1){for(let i=0,k=0;i<SN&&k<n;i++)if(sl[i]<=0){sp[i*3]=p.x;sp[i*3+1]=p.y;sp[i*3+2]=p.z;const a=Math.random()*Math.PI*2;
    sv[i].set(Math.cos(a)*(.4+Math.random()*1.4)*spd,(.6+Math.random()*1.8)*spd,(Math.abs(Math.sin(a))*.8+.3)*(.4+Math.random()*1.2)*spd);sl[i]=.4+Math.random()*.8;k++;}}

  /* post: ambient occlusion and a little bloom on desktops; plain render on phones */
  const CP=new EffectComposer(R,new THREE.WebGLRenderTarget(2,2,{type:THREE.HalfFloatType,samples:low?0:4}));
  CP.addPass(new RenderPass(S,cam));
  if(!low){const ao=new GTAOPass(S,cam,2,2);ao.updateGtaoMaterial({radius:.5,distanceExponent:1.4,thickness:1,scale:1,samples:12});ao.blendIntensity=.85;CP.addPass(ao);}
  CP.addPass(new UnrealBloomPass(new THREE.Vector2(2,2),.16,.4,.97));CP.addPass(new OutputPass());

  /* camera: like the photo (standing eye height, both units framed); drag and scroll turn it a little, never round the back */
  const TGT=new THREE.Vector3(0,2.3,0),vf=34*Math.PI/180,NEED_W=10.8,NEED_H=5.0;
  let baseDist=12;
  function size(){const r=wrap.getBoundingClientRect();const w=Math.max(2,r.width),h=Math.max(2,r.height);R.setSize(w,h,false);CP.setPixelRatio(R.getPixelRatio());CP.setSize(w,h);
    cam.aspect=w/h;cam.updateProjectionMatrix();const hf=2*Math.atan(Math.tan(vf/2)*cam.aspect);
    baseDist=Math.max(NEED_H/2/Math.tan(vf/2),NEED_W/2/Math.tan(hf/2));}
  new ResizeObserver(size).observe(wrap);size();
  let yaw=0,pitch=0,vy=0,vp=0,dragY=0,dragP=0,dragging=0,sx0=0,sy0=0,dy0=0,dp0=0,moved=0,hx=0,hy=0;
  cv.addEventListener('pointerdown',e=>{dragging=1;moved=0;sx0=e.clientX;sy0=e.clientY;dy0=dragY;dp0=dragP;wrap.classList.add('used');});
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!dragging){hx=e.clientX/innerWidth*2-1;hy=e.clientY/innerHeight*2-1;}
    if(!dragging)return;const dx=e.clientX-sx0,dy=e.clientY-sy0;if(Math.hypot(dx,dy)>6)moved=1;
    dragY=Math.max(-.48,Math.min(.48,dy0+dx*.005));dragP=Math.max(-.06,Math.min(.14,dp0+dy*.0016));});
  addEventListener('pointerup',()=>{if(dragging&&!moved)restore();dragging=0;});
  const hero=vis.closest('.ch')||vis;

  /* timeline: weld idle → tap restores → holds → slowly ages → weld again */
  const FIXP=new URLSearchParams(location.search).get('de3dp');   // preview a restoration stage, e.g. ?de3dp=.5
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mode='weld',t0=0;
  function restore(){if(mode==='weld'){mode='restore';t0=performance.now();}else if(mode==='hold'){mode='age';t0=performance.now();}}
  window.__de3dRestore=restore;
  const btn=wrap.querySelector('.de3d-btn'),lab=btn.querySelector('span');vis.appendChild(btn);
  btn.addEventListener('pointerdown',e=>e.stopPropagation());btn.addEventListener('click',e=>{e.stopPropagation();restore();});
  let shown='';const label=()=>{const t=mode==='weld'?'Tap to restore':mode==='restore'?'Restoring':mode==='hold'?'Restored beyond new':'Wearing down';if(t!==shown){shown=t;lab.textContent=t;btn.dataset.m=mode;}};
  const seam=[[-1.25,1.95],[-.95,2.25],[-.55,2.45],[-.2,2.2],[-.6,1.9],[-1.0,1.7],[.5,1.0],[.5,1.45]];
  function weldPoint(t){const L=seam.length,f=(t*.05)%1*(L-1),i=Math.floor(f),u=f-i;const a=seam[i],b=seam[Math.min(L-1,i+1)];
    return mL.localToWorld(new THREE.Vector3(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,.63));}

  let visible=true,raf=0,last=performance.now();
  new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)tick();},{threshold:.05}).observe(wrap);
  D.classList.add('de3d-on');
  function tick(){if(raf)return;last=performance.now();raf=requestAnimationFrame(frame);}
  function frame(now){raf=0;if(!visible||D.getAttribute('data-deh')!=='model')return;
    const dt=Math.min(.05,(now-last)/1000);last=now;const T=now/1000;
    const hr=hero.getBoundingClientRect();const sp01=Math.max(0,Math.min(1,-hr.top/Math.max(1,hr.height)));
    if(!dragging){dragY*=.975;dragP*=.975;}
    const idle=reduced?0:Math.sin(T*.22)*.08+Math.sin(T*.13)*.03;
    const ty=dragY+idle+hx*.16+sp01*.3, tp=dragP+hy*.05+sp01*.06;
    const k=16,c=2*Math.sqrt(k)*.9;vy+=(k*(ty-yaw)-c*vy)*dt;vp+=(k*(tp-pitch)-c*vp)*dt;yaw+=vy*dt;pitch+=vp*dt;
    const dist=baseDist*(1.02-sp01*.12);
    cam.position.set(TGT.x+Math.sin(yaw)*dist,2.3+pitch*dist,TGT.z+Math.cos(yaw)*dist);cam.lookAt(TGT);
    let live=false;
    if(mode==='weld'){UL.uS.value=-.1;UL.uG.value=0;const wp=weldPoint(T);UL.uW.value.copy(wp);
      const fl=reduced?.6:.78+.12*Math.sin(T*23.)*Math.sin(T*7.3)+.06*Math.sin(T*41.);UL.uWi.value+=(fl-UL.uWi.value)*.25;weldLight.position.copy(wp).add(new THREE.Vector3(.2,0,.3));weldLight.intensity+=(UL.uWi.value*2.4-weldLight.intensity)*.2;
      if(!reduced&&Math.random()<.45)emit(wp,1,.6);}
    else{UL.uWi.value*=.9;weldLight.intensity*=.9;}
    if(mode==='restore'){const t=Math.min(1,(now-t0)/3600);UL.uS.value=-.1+1.3*t*t*(3-2*t);UL.uG.value=0;live=t<1;if(t>=1){mode='hold';t0=now;}}
    if(mode==='weld'&&sp01>.12)restore();                     // scrolling on shows it restored
    if(mode==='hold'&&now-t0>11000&&sp01<.05){mode='age';t0=now;}
    label();
    if(mode==='age'){const t=Math.min(1,(now-t0)/8000);UL.uG.value=0;UL.uS.value=1.2-1.3*t;if(t>=1)mode='weld';}
    if(FIXP!==null){UL.uS.value=+FIXP;UL.uWi.value=0;}
    for(let i=0;i<SN;i++){if(sl[i]<=0){sp[i*3+1]=-99;continue;}sl[i]-=dt;sv[i].y-=7*dt;sp[i*3]+=sv[i].x*dt;sp[i*3+1]+=sv[i].y*dt;sp[i*3+2]+=sv[i].z*dt;if(sp[i*3+1]<.01){sp[i*3+1]=.01;sv[i].y*=-.25;sv[i].x*=.6;sv[i].z*=.6;}}
    sg.attributes.position.needsUpdate=true;
    if(LT)R.render(S,cam);else CP.render();raf=requestAnimationFrame(frame);}
  new MutationObserver(()=>tick()).observe(D,{attributes:true,attributeFilter:['data-deh']});
  tick();
}
