// Живой 3D-Рексус на палубе (вместо картинки zun.webp): шагает на месте, виляет хвостом и медленно поворачивается к игроку.
// index.html кладёт в .dkzun <canvas class="dkrex">; без WebGL/модели остаётся картинка.
import{addEnv}from'./env3d.js?v=1';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import './neon.js?v=3';
let R,sc,cam,LD,LT={},ENV={},wxk='',S=null,raf=0,last=0,fail=false,skip=0,WL=0;const T0=performance.now();
const VS='varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
// ---- свет и цвет по погоде. sun — ключевой свет (цвет, сила, откуда), rim — контровой от солнца у горизонта, sky/gnd — рассеянный сверху и снизу, haze — воздух между нами и зверем ----
const WX={
 still:{sun:[0xffd2a6,4.3,-1.6,1.5,1.5],rim:[0xff9a50,4.6,-1.2,.7,-2.2],sky:0x9a9ac8,gnd:0x2a1c38,h:1.55,haze:[0xd9884e,.13],ray:[0xffb366,.30],city:.25,ex:1.12,env:{hor:0xe08a50,top:0x4a3450,sea:0x140f18,sun:0xffb070,dir:[-.6,.25,-.8],k:.55}},
 storm:{sun:[0xd4dcea,2.5,-1.4,2.2,1.2],rim:[0x9cc4f0,3.0,.6,1.0,-2.2],sky:0xa4aab8,gnd:0x1c1e24,h:1.5,haze:[0x46607e,.24],ray:[0x9cc0e8,.10],city:.7,ex:1.12,env:{hor:0x5a7492,top:0x1c2836,sea:0x060c14,sun:0xb0ccec,dir:[.2,.6,-.6],k:.6}},
 aqua:{sun:[0xe2e8ee,2.8,-1.5,2.0,1.3],rim:[0xa8d0f4,3.6,-.3,.8,-2.2],sky:0xa8b2c0,gnd:0x1c2026,h:1.5,haze:[0x6f94b4,.18],ray:[0xa8d0f4,.16],city:.5,ex:1.12,env:{hor:0x7a9cbc,top:0x24364a,sea:0x08121c,sun:0xc0dcf4,dir:[-.1,.4,-.8],k:.6}},
 buster:{sun:[0xffb088,3.4,1.6,1.0,1.4],rim:[0xff5a20,6.0,-.8,.5,-2.2],sky:0x86668a,gnd:0x1c1014,h:1.35,haze:[0x9c3c1c,.18],ray:[0xff7a34,.26],city:.4,ex:1.12,env:{hor:0xc04c20,top:0x2c1414,sea:0x0c0606,sun:0xff8040,dir:[-.4,.2,-.8],k:.5}},
 belt:{sun:[0xdcecf0,2.0,-1.0,2.4,1.2],rim:[0xe4f4f8,1.6,.4,1.2,-2.0],sky:0xb4c8cc,gnd:0x2c3c40,h:1.2,haze:[0x86a0a8,.42],ray:[0xe0f0f4,.12],city:.5,ex:1.0,env:{hor:0xa8bcc0,top:0x8ca4aa,sea:0x26363a,sun:0xe8f4f6,dir:[0,.8,-.4],k:.6}}};
WX.tarai=WX.aqua;
// откат объёмного света: ?rexl=0 или localStorage rexl=0 — прежний ровный мятный цвет без теней и лучей
const VOL=(()=>{try{return !(/[?&]rexl=0/.test(location.search)||localStorage.getItem('rexl')==='0')}catch(e){return true}})();
const U={uHz:{value:new THREE.Vector4()},uRm:{value:new THREE.Vector3()},uRd:{value:new THREE.Vector3()},uYb:{value:new THREE.Vector2()},uT:{value:0},uTn:{value:1}};
// лепка формы: рельеф из текстуры, затенение снизу и в складках, холодные тени и тёплый свет, контровой край, воздух у воды
function sculpt(m){const ob=m.onBeforeCompile,kk=m.customProgramCacheKey();
  m.onBeforeCompile=function(sh,re){ob&&ob.call(this,sh,re);Object.assign(sh.uniforms,U);
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform vec4 uHz;uniform vec3 uRm,uRd;uniform vec2 uYb;uniform float uTn;')
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);vec3 g=sign(dt)*(dFdx(l)*r1+dFdy(l)*r2);normal=normalize(max(abs(dt),1e-9)*normal-clamp(g*.016,-abs(dt)*.9,abs(dt)*.9));}`)
     .replace('#include <lights_physical_fragment>',`{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,1.12);diffuseColor.rgb*=mix(.78,1.,smoothstep(.02,.20,l))*1.3;}
#include <lights_physical_fragment>`)
     .replace('#include <opaque_fragment>',`{vec3 wn=inverseTransformDirection(normal,viewMatrix);float h=smoothstep(uYb.x,uYb.y,vWp.y),ao=mix(.50,1.,h)*mix(.60,1.,smoothstep(-.9,.35,wn.y));outgoingLight=(outgoingLight-totalEmissiveRadiance)*ao;
float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);outgoingLight+=uRm*pow(1.-nv,3.2)*smoothstep(-.15,.75,dot(wn,uRd))*.55;
float L=dot(outgoingLight,vec3(.3,.59,.11));outgoingLight*=mix(mix(vec3(1.02,.98,1.),vec3(.80,.86,1.22),uTn),vec3(1.05,1.,.95),smoothstep(.02,.42,L));outgoingLight+=totalEmissiveRadiance*.62;
outgoingLight=mix(outgoingLight,uHz.rgb,uHz.a*mix(2.3,.75,smoothstep(uYb.x,uYb.x+.42,vWp.y)));}
#include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>'rexs-'+kk;m.needsUpdate=true;return m}
// пена вокруг каждой лапы (вместо прежнего круга-ореола)
const FS=`precision highp float;varying vec2 vP;uniform float uT;uniform vec3 uF;uniform vec4 uL;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float a=0.,d=0.;for(int k=0;k<2;k++){vec2 q=vP-(k==0?uL.xy:uL.zw);float r=length(q*vec2(1.,1.25)),n=ns(q*22.+uT*vec2(.7,.4))*.6+ns(q*47.-uT*.9)*.4,w=.15+.03*sin(uT*1.4+float(k)*2.);a=max(a,smoothstep(.10,.0,abs(r-w)-.02*n)*smoothstep(.34,.62,n+.18*smoothstep(.22,.1,r)));d=max(d,smoothstep(.24,.05,r)*.45);}
float A=a*.7;gl_FragColor=vec4((uF*A+vec3(.02,.03,.05)*d*(1.-A))/max(A+d*(1.-A),.001),A+d*(1.-A));}`;
// лучи солнца между башнями города: полупрозрачные полотна, которые закрывает сам зверь
function rays(){const n=new THREE.Group();for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.16+.05*(i%3),1.5),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{uT:U.uT,uC:{value:new THREE.Color()},uA:{value:.2},sd:{value:i*1.7}},vertexShader:'varying vec2 k;void main(){k=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 k;uniform float uT,uA,sd;uniform vec3 uC;void main(){float x=abs(k.x-.5)*2.,a=pow(1.-x,2.)*smoothstep(0.,.35,k.y)*smoothstep(1.,.7,k.y)*(.65+.35*sin(uT*.5+sd))*uA;gl_FragColor=vec4(uC*a,a*.6);}'}));m.position.set(-.34+i*.17,.10-.02*(i%2),.34);m.rotation.z=-.62;n.add(m)}return n}
function light(k){k=WX[k]?k:'still';if(k===wxk)return;wxk=k;const w=WX[k],c=h=>new THREE.Color(h);
  LT.h.color.set(w.sky);LT.h.groundColor.set(w.gnd);for(const[l,a]of[[LT.k,w.sun],[LT.r,w.rim]]){l.color.set(a[0]);l.intensity=a[1];l.position.set(a[2],a[3],a[4])}LT.c.intensity=w.city;R.toneMappingExposure=w.ex;
  if(!ENV[k]){sc.environment=null;addEnv(THREE,R,sc,{...w.env,hemi:1});ENV[k]=sc.environment}sc.environment=ENV[k];sc.environmentIntensity=w.env.k;LT.h.intensity=w.h;
  U.uTn.value=k==='still'||k==='buster'?1:0;const hz=c(w.haze[0]);U.uHz.value.set(hz.r,hz.g,hz.b,w.haze[1]);const rm=c(w.rim[0]);U.uRm.value.set(rm.r,rm.g,rm.b).multiplyScalar(w.rim[1]*.42);U.uRd.value.set(w.rim[2],w.rim[3],w.rim[4]).normalize();
  if(S&&S.ray){for(const m of S.ray.children){m.material.uniforms.uC.value.set(w.ray[0]);m.material.uniforms.uA.value=w.ray[1]}const f={still:[.98,.84,.70],buster:[.86,.56,.42],storm:[.62,.72,.82],belt:[.80,.87,.89]}[k]||[.76,.87,.95];S.sh.material.uniforms.uF.value.set(...f)}}
function init(){
  try{
    R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.outputColorSpace=THREE.SRGBColorSpace;
    R.toneMapping=THREE.ACESFilmicToneMapping;R.setClearColor(0,0);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
    R.localClippingEnabled=true;sc=new THREE.Scene();LT.h=new THREE.HemisphereLight(0xffffff,0x222222,1);LT.k=new THREE.DirectionalLight(0xffffff,3);LT.r=new THREE.DirectionalLight(0xffffff,3);LT.c=new THREE.PointLight(0x4fe8ff,1,1.6,1.6);
    LT.k.castShadow=true;LT.k.shadow.mapSize.set(1024,1024);LT.k.shadow.bias=-.0012;LT.k.shadow.normalBias=.014;LT.k.shadow.radius=3;const q=LT.k.shadow.camera;q.left=q.bottom=-1.15;q.right=q.top=1.15;q.near=.5;q.far=6;sc.add(LT.h,LT.k,LT.r,LT.c);
    cam=new THREE.PerspectiveCamera(24,1.62,.1,100);LD=new GLTFLoader();
  }catch(e){fail=true}
}
function load(){
  if(S||fail)return;S={ready:false};
  LD.load('assets/deck/rex_parts.glb?v=1',g=>{
    const model=g.scene;model.updateMatrixWorld(true);
    const byN={};model.traverse(o=>{if(o.isMesh)byN[parseInt(o.name.replace(/\D/g,''))]=o});
    const b=new THREE.Box3().setFromObject(model),c=b.getCenter(new THREE.Vector3());
    const root=new THREE.Group(),body=new THREE.Group();root.add(body);
    // деталь → группа с точкой вращения (pv) в мировых координатах модели
    const mk=(n,pf)=>{const o=byN[n],bb=new THREE.Box3().setFromObject(o),pv=pf(bb);const gr=new THREE.Group();gr.position.copy(pv);o.removeFromParent();o.position.copy(pv).negate();gr.add(o);body.add(gr);return{g:gr,p0:pv.clone()}};
    const top=bb=>new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.max.y-.03,(bb.min.z+bb.max.z)/2);
    const L={legL:mk(0,top),legR:mk(3,top),arm:mk(2,top),
      tail:mk(1,bb=>new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.max.y-.06,bb.max.z-.16)),
      head:mk(5,bb=>new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.min.y+.12,bb.min.z+.02))};
    [4,6].forEach(n=>{const o=byN[n];o.removeFromParent();body.add(o)});
    body.position.sub(c);
    // вода по щиколотку: обе лапы видны целиком, ниже ватерлинии отсекаем плоскостью
    WL=b.min.y-c.y+.075;S.clip=new THREE.Plane(new THREE.Vector3(0,1,0),-WL);U.uYb.value.set(WL,WL+.55);
    body.traverse(o=>{if(o.isMesh){const m=o.material=VOL?sculpt(o.material.clone()):o.material.clone();if(VOL)m.color.setRGB(1,1,1);else m.color.setRGB(.7,1.25,1.15);if(m.normalScale)m.normalScale.set(1.15,1.15);m.metalness=.18;m.roughness=1;m.clippingPlanes=[S.clip];m.clipShadows=true;m.shadowSide=THREE.DoubleSide;o.castShadow=o.receiveShadow=VOL}});
    LT.c.position.set(-.02,.34,-.05);body.add(LT.c);
    const sh=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.7),new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,uniforms:{uT:U.uT,uF:{value:new THREE.Vector3(1,1,1)},uL:{value:new THREE.Vector4()}}}));
    sh.rotation.x=-Math.PI/2;sh.position.y=WL+.004;root.add(sh);S.ray=rays();S.ray.visible=VOL;sc.add(S.ray);
    sc.add(root);Object.assign(S,{ready:true,root,body,L,sh,y0:b.min.y-c.y,c0:c.clone()});wxk='';
  },undefined,()=>{S.fail=true})
}
const V=new THREE.Vector3(),WF=.69;
const PHYS=(()=>{try{const q=new URLSearchParams(location.search).get('phys');return q!=null?q==='1':localStorage.getItem('phys')!=='0'}catch(e){return true}})(); // откат физики вида: ?phys=0 или localStorage phys=0
function draw(cv,now){
  if(!S||!S.ready)return;
  {const dp=Math.min(window.devicePixelRatio||1,2.5),W=Math.max(400,Math.min(1100,Math.round((cv.clientWidth||328)*dp)));if(Math.abs(cv.width-W)>24){cv.width=W;cv.height=Math.round(W*540/656)}}light(cv.dataset.wx);
  const w=cv.width,h=cv.height;if(R.domElement.width!==w||R.domElement.height!==h)R.setSize(w,h,false);
  if(S.t0==null)S.t0=now;const t=(now-S.t0)/1000+skip,ph=t*1.5,L=S.L;
  // поворот: из профиля (смотрит влево, как раньше) медленно к игроку и обратно
  const q=.5+.5*Math.cos(t*2*Math.PI/150),e=q*q*(3-2*q);
  S.root.rotation.y=-Math.PI/2*e+.0;
  const wk=.55+.45*e; // в профиле шаги шире
  L.legL.g.rotation.x=Math.sin(ph)*.32*wk;L.legR.g.rotation.x=Math.sin(ph+Math.PI)*.32*wk;L.arm.g.rotation.x=Math.sin(ph+1)*.25;
  L.tail.g.rotation.y=Math.sin(ph*.5)*.07;
  L.head.g.rotation.y=Math.sin(ph*.5+.6)*.1*(1-e*.6);L.head.g.rotation.x=Math.sin(ph)*.025;
  if(PHYS){ // вес: корпус проседает, когда нога встала; хвост и голова запаздывают за корпусом; дыхание
    S.body.position.y=-.004+Math.pow(Math.abs(Math.cos(ph)),1.6)*.016;S.body.rotation.z=Math.sin(ph)*.026;S.body.scale.y=1+Math.sin(t*1.3)*.006;
    L.tail.g.rotation.y=Math.sin(ph*.5-.9)*.09;L.tail.g.rotation.x=Math.sin(ph-1.3)*.03;L.head.g.rotation.x=Math.sin(ph-.8)*.035;
  }else{S.body.position.y=-0+Math.abs(Math.sin(ph))*.018;S.body.rotation.z=Math.sin(ph)*.018}
  U.uT.value=t;{const f=(g,o)=>{V.set(o[0]-S.c0.x,WL,o[1]-S.c0.z);V.z+=Math.sin(g.rotation.x)*-.3;return V};let v=f(L.legL.g,[-.36,.02]);const u=S.sh.material.uniforms.uL.value;u.x=v.x;u.y=-v.z;v=f(L.legR.g,[.27,-.20]);u.z=v.x;u.w=-v.z}
  // камера почти у воды: зверь возвышается над горизонтом. Ватерлиния всегда на 69% высоты холста, ниже — отражение
  cam.aspect=w/h;cam.fov=31.5;const d=3.4;cam.position.set(0,WL+.42,d);cam.lookAt(0,WL+.42,0);cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=0;{const y=(-.42/d)/Math.tan(cam.fov*Math.PI/360);cam.projectionMatrix.elements[9]=-(1-2*WF-y)*1}
  R.shadowMap.autoUpdate=false;if(!((S.fr=(S.fr||0)+1)&1)||S.fr<4)R.shadowMap.needsUpdate=true; // тени — через кадр
  R.render(sc,cam);const x=cv._x||(cv._x=cv.getContext('2d'));x.clearRect(0,0,w,h);x.drawImage(R.domElement,0,0);
  // отражение: полосами вниз от ватерлинии, рвётся рябью и тает
  {const y0=Math.round(h*WF),n=h-y0,st=Math.max(2,Math.round(h/180));x.globalCompositeOperation='destination-over';for(let y=0;y<n;y+=st){const q=y/n,sy=y0-y*1.75-st*1.75;if(sy<0)break;x.globalAlpha=.42*(1-q)*(1-q);x.drawImage(R.domElement,0,sy,w,st*1.75,(Math.sin(y*.21/st*2-t*2.4)*(1+q*5)+Math.sin(y*.09-t*1.5)*(1+q*4))*w/900,y0+y,w,st)}x.globalAlpha=1;x.globalCompositeOperation='source-over'}
  if(!cv.classList.contains('on')){cv.classList.add('on');const im=cv.parentNode&&cv.parentNode.querySelector('img');if(im)im.style.visibility='hidden'}
}
function loop(now){
  raf=requestAnimationFrame(loop);if(document.hidden||window.WX3ON||now-last<33)return;last=now;
  const l=[...document.querySelectorAll('canvas.dkrex')];if(!l.length)return;
  if(!S)load();for(const cv of l)if(cv.isConnected)draw(cv,now)
}
window.addEventListener('error',e=>{if(e&&e.filename&&/rex3d|three/.test(e.filename))window.REX3DFAIL=1});
window.REX3D={pending(){if(fail)return 0;if(!R)init();if(fail)return 0;if(!S)load();return S&&S.ready?0:1},skip(v){skip=v},mount(){if(fail)return;if(!R)init();if(!raf)raf=requestAnimationFrame(loop)}};
if(document.querySelector('canvas.dkrex'))REX3D.mount();
