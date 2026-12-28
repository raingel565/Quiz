// Живой 3D-Рексус на палубе (вместо картинки zun.webp): шагает на месте, виляет хвостом и медленно поворачивается к игроку.
// index.html кладёт в .dkzun <canvas class="dkrex">; без WebGL/модели остаётся картинка.
import{addEnv}from'./env3d.js?v=1';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import './neon.js?v=3';
let R,sc,cam,LD,S=null,raf=0,last=0,fail=false,skip=0,WL=0;const T0=performance.now();
const VS='varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
// мягкая тень и круги на воде под лапами
const FS='precision highp float;varying vec2 vP;uniform float uT;void main(){float r=length(vP/vec2(1.15,.75));float sh=(1.-smoothstep(.1,1.,r))*.28;float ring=smoothstep(.55,.85,r)*(1.-smoothstep(.85,1.15,r))*(.12+.05*sin(uT*1.7-r*6.));gl_FragColor=vec4(mix(vec3(.04,.05,.09),vec3(.85,.93,1.),step(.01,ring)),max(sh,ring));}';
function init(){
  try{
    R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.outputColorSpace=THREE.SRGBColorSpace;
    R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.5;R.setClearColor(0,0);
    R.localClippingEnabled=true;sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xd8f4f2,0x2a4a5a,1.7));
    const k=new THREE.DirectionalLight(0xbfeee4,3);k.position.set(3,4,3);sc.add(k);
    const f=new THREE.DirectionalLight(0x8fb4e8,1.1);f.position.set(-4,2,-2);sc.add(f);
    addEnv(THREE,R,sc,{hor:0x9fc4c4,top:0x34506c,sea:0x0c2028,sun:0xd8fff4,dir:[.5,.6,.5],k:.7,hemi:.7});cam=new THREE.PerspectiveCamera(24,1.62,.1,100);LD=new GLTFLoader();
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
    // бирюзовый оттенок и ноги под водой: всё ниже ватерлинии отсекаем плоскостью
    WL=b.min.y-c.y+.2;S.clip=new THREE.Plane(new THREE.Vector3(0,1,0),-WL);
    body.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color.setRGB(.7,1.25,1.15);o.material.clippingPlanes=[S.clip];o.material.clipShadows=true}});
    // тень на воде: под лапами
    const sh=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.7),new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,uniforms:{uT:{value:0}}}));
    sh.rotation.x=-Math.PI/2;sh.position.y=WL+.005;root.add(sh);
    sc.add(root);Object.assign(S,{ready:true,root,body,L,sh,y0:b.min.y-c.y});
  },undefined,()=>{S.fail=true})
}
const PHYS=(()=>{try{const q=new URLSearchParams(location.search).get('phys');return q!=null?q==='1':localStorage.getItem('phys')!=='0'}catch(e){return true}})(); // откат физики вида: ?phys=0 или localStorage phys=0
function draw(cv,now){
  if(!S||!S.ready)return;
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
  S.sh.material.uniforms.uT.value=t;
  cam.aspect=w/h;const d=3.4,pitch=.2;cam.position.set(0,Math.sin(pitch)*d+.1,Math.cos(pitch)*d);cam.lookAt(0,.2,0);cam.updateProjectionMatrix();
  R.render(sc,cam);const x=cv._x||(cv._x=cv.getContext('2d'));x.clearRect(0,0,w,h);x.drawImage(R.domElement,0,0);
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
