// Живой 3D-Аспид на палубе (вместо картинки seaking.webp): поднимается из воды по пояс, качается и поводит головой.
// index.html кладёт в .dkmon <canvas class="dkasp">; без WebGL/модели остаётся картинка.
import{addEnv}from'./env3d.js?v=1';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import './neon.js?v=3';
let R,sc,cam,LD,S=null,raf=0,last=0,fail=false;
const VS='varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const FS='precision highp float;varying vec2 vP;uniform float uT;void main(){float r=length(vP/vec2(1.,.8));float sh=(1.-smoothstep(.15,1.,r))*.3;float ring=smoothstep(.5,.8,r)*(1.-smoothstep(.8,1.1,r))*(.16+.06*sin(uT*1.6-r*7.));gl_FragColor=vec4(mix(vec3(.04,.07,.1),vec3(.9,.96,1.),step(.01,ring)),max(sh,ring));}';
function init(){
  try{
    R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.outputColorSpace=THREE.SRGBColorSpace;
    R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.45;R.setClearColor(0,0);
    R.localClippingEnabled=true;sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xd8f4f2,0x2a4a5a,1.6));
    const k=new THREE.DirectionalLight(0xffe2c0,2.8);k.position.set(3,4,3);sc.add(k);
    const f=new THREE.DirectionalLight(0x8fb4e8,1.1);f.position.set(-4,2,-2);sc.add(f);
    addEnv(THREE,R,sc,{hor:0xd0a888,top:0x34506c,sea:0x0c2028,sun:0xffe2c0,dir:[.5,.6,.5],k:.7,hemi:.7});cam=new THREE.PerspectiveCamera(24,1,.1,100);LD=new GLTFLoader();
  }catch(e){fail=true}
}
function load(){
  if(S||fail)return;S={ready:false};
  LD.load('assets/deck/aspid.glb?v=1',g=>{
    const model=g.scene;model.updateMatrixWorld(true);
    const byN={};model.traverse(o=>{if(o.isMesh)byN[parseInt(o.name.replace(/\D/g,''))]=o});
    const b=new THREE.Box3().setFromObject(model),c=b.getCenter(new THREE.Vector3());
    const root=new THREE.Group(),body=new THREE.Group();root.add(body);
    // голова (часть 1) качается на шее: точка вращения — её нижний край
    const h=byN[1],hb=new THREE.Box3().setFromObject(h),pv=new THREE.Vector3((hb.min.x+hb.max.x)/2,hb.min.y+.12,(hb.min.z+hb.max.z)/2);
    const hg=new THREE.Group();hg.position.copy(pv);h.removeFromParent();h.position.copy(pv).negate();hg.add(h);body.add(hg);
    Object.keys(byN).forEach(n=>{const o=byN[n];if(+n!==1){o.removeFromParent();body.add(o)}});
    body.position.sub(c);
    // ниже ватерлинии всё скрыто плоскостью: видна верхняя половина туловища
    const H=b.max.y-b.min.y,WL=b.min.y-c.y+H*.5;S.clip=new THREE.Plane(new THREE.Vector3(0,1,0),-WL);
    body.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.clippingPlanes=[S.clip];o.material.clipShadows=true}});
    const sh=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.0),new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,uniforms:{uT:{value:0}}}));
    sh.rotation.x=-Math.PI/2;sh.position.y=WL+.004;root.add(sh);
    sc.add(root);Object.assign(S,{ready:true,root,body,hg,sh,WL,H});
  },undefined,()=>{S.fail=true})
}
function draw(cv,now){
  if(!S||!S.ready)return;
  const w=cv.width,h=cv.height;if(R.domElement.width!==w||R.domElement.height!==h)R.setSize(w,h,false);
  if(S.t0==null)S.t0=now;const t=(now-S.t0)/1000;
  // медленно поворачивается к игроку и обратно, качается и поводит головой
  S.root.rotation.y=Math.PI*.38+Math.sin(t*.45)*.32;
  S.body.rotation.z=Math.sin(t*.9)*.035;S.body.position.y=Math.sin(t*1.1)*.012;
  S.hg.rotation.z=Math.sin(t*.7+.4)*.09;S.hg.rotation.x=Math.sin(t*.55)*.05;
  S.sh.material.uniforms.uT.value=t;
  cam.aspect=w/h;const d=2.7,pitch=.12,cy=S.WL+.52;cam.position.set(0,Math.sin(pitch)*d+cy,Math.cos(pitch)*d);cam.lookAt(0,cy,0);cam.updateProjectionMatrix();
  R.render(sc,cam);const x=cv._x||(cv._x=cv.getContext('2d'));x.clearRect(0,0,w,h);x.drawImage(R.domElement,0,0);
  if(!cv.classList.contains('on')){cv.classList.add('on');const im=cv.parentNode&&cv.parentNode.querySelector('img.sk');if(im)im.style.visibility='hidden'}
}
function loop(now){
  raf=requestAnimationFrame(loop);if(document.hidden||window.WX3ON||now-last<33)return;last=now;
  const l=[...document.querySelectorAll('canvas.dkasp')];if(!l.length)return;
  if(!S)load();for(const cv of l)if(cv.isConnected)draw(cv,now)
}
window.addEventListener('error',e=>{if(e&&e.filename&&/aspid3d/.test(e.filename))window.ASP3DFAIL=1});
window.ASP3D={mount(){if(fail)return;if(!R)init();if(!raf)raf=requestAnimationFrame(loop)}};
if(document.querySelector('canvas.dkasp'))ASP3D.mount();
