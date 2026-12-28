// Просмотр корабля в 3D: окно с моделью, которую можно вертеть пальцем/мышью (иконка-куб на карточке корабля).
// Открытие: window.SHIPVIEW.open(id, название). Модели — assets/ships/<id>_parts.glb. Не влияет на игру.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import './neon.js?v=2';
const LT={raid:.96,king:1.11,wave:.15,donat:.5,destr:1.38,shark:.62,neo:.23,renn:.25,hunt:.7,dozor:1.27,base:.45,love:.96};
let ov=null,st=null;
function css(){if(document.getElementById('svcss'))return;const s=document.createElement('style');s.id='svcss';
 s.textContent='#sv{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(8,12,20,.72);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);animation:svin .18s ease-out}'
 +'@keyframes svin{from{opacity:0}to{opacity:1}}'
 +'#sv .svc{position:relative;width:min(92vw,520px);height:min(70vh,520px);border-radius:22px;background:radial-gradient(ellipse at 50% 35%,rgba(120,150,200,.35),rgba(20,28,44,.92));border:1px solid rgba(255,255,255,.18);box-shadow:0 20px 60px rgba(0,0,0,.5);overflow:hidden;touch-action:none}'
 +'#sv canvas{display:block;width:100%;height:100%;cursor:grab}#sv canvas:active{cursor:grabbing}'
 +'#sv .svn{position:absolute;left:0;right:0;top:12px;text-align:center;font:600 15px -apple-system,system-ui,sans-serif;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.6);pointer-events:none}'
 +'#sv .svh{position:absolute;left:0;right:0;bottom:12px;text-align:center;font:12px -apple-system,system-ui,sans-serif;color:rgba(255,255,255,.65);pointer-events:none}'
 +'#sv .svx{position:absolute;right:10px;top:8px;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.12);color:#fff;font-size:15px;line-height:30px;text-align:center;cursor:pointer}';
 document.head.appendChild(s)}
function close(){if(!ov)return;cancelAnimationFrame(st.raf);try{st.r.dispose();st.sc.traverse(o=>{if(o.isMesh){o.geometry.dispose();[].concat(o.material).forEach(m=>m.dispose())}})}catch(e){}
 document.removeEventListener('keydown',st.key);ov.remove();ov=null;st=null}
function open(id,name){
 if(ov)close();css();
 ov=document.createElement('div');ov.id='sv';
 ov.innerHTML='<div class="svc"><canvas></canvas><div class="svn"></div><div class="svh">Крутите пальцем · два пальца — приблизить</div><div class="svx" role="button" aria-label="Закрыть">✕</div></div>';
 ov.querySelector('.svn').textContent=name||'';document.body.appendChild(ov);
 ov.onclick=e=>{if(e.target===ov)close()};ov.querySelector('.svx').onclick=close;
 const cv=ov.querySelector('canvas'),box=ov.querySelector('.svc');
 let r;try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){ov.querySelector('.svh').textContent='3D недоступно на этом устройстве';return}
 r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.9*(LT[id]||1);
 const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffe4c8,0x5a6a9a,2.5));
 const k=new THREE.DirectionalLight(0xffc08a,3.2);k.position.set(3,4,-3);sc.add(k);
 const f=new THREE.DirectionalLight(0x8fb4e8,1.4);f.position.set(-4,2,3);sc.add(f);
 const cf=new THREE.DirectionalLight(0xfff0e0,2.2);cf.position.set(0,3,6);sc.add(cf);
 try{const es=new THREE.Scene(),em=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vD;void main(){float y=vD.y;vec3 sky=mix(vec3(.6,.45,.35),vec3(.2,.26,.4),smoothstep(0.,.8,y));vec3 sea=mix(vec3(.45,.3,.2),vec3(.03,.05,.09),smoothstep(0.,-.5,y));vec3 c=y>0.?sky:sea;c+=vec3(1.,.6,.3)*exp(-abs(y)*9.)*1.2;float s=pow(max(dot(vD,normalize(vec3(.4,.35,-.85))),0.),60.);c+=vec3(1.,.7,.4)*s*4.;gl_FragColor=vec4(c,1.);}'});
 es.add(new THREE.Mesh(new THREE.SphereGeometry(50,32,16),em));const pm=new THREE.PMREMGenerator(r);sc.environment=pm.fromScene(es,.03).texture;sc.environmentIntensity=.9;pm.dispose();
 sc.children[0].intensity=1.7;const wb=new THREE.DirectionalLight(0x5a8aaa,1.1);wb.position.set(0,-3,2);sc.add(wb)}catch(e){}
 const cam=new THREE.PerspectiveCamera(30,1,.05,200);
 st={r,sc,cam,yaw:.6,pitch:.35,dist:3,dmin:1,dmax:8,auto:true,raf:0,key:e=>{if(e.key==='Escape')close()}};
 document.addEventListener('keydown',st.key);
 const S=st;
 new GLTFLoader().load('assets/ships/'+id+'_parts.glb?v=1',g=>{
  if(S!==st)return;const model=g.scene;model.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(model),c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3());
  model.position.sub(c);const pv=new THREE.Group();pv.add(model);sc.add(pv);S.pv=pv;
  const R=sz.length()/2,asp=Math.max(.4,box.clientWidth/Math.max(1,box.clientHeight)),vf=cam.fov*Math.PI/360,hf=Math.atan(Math.tan(vf)*asp),fit=R*.78/Math.sin(Math.min(vf,hf));S.dist=fit;S.dmin=fit*.45;S.dmax=fit*1.6;
 },undefined,()=>{if(S===st)ov.querySelector('.svh').textContent='Не удалось загрузить модель'});
 // управление
 const P=new Map();let pd=0;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);S.auto=false;if(P.size===2){const a=[...P.values()];pd=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}});
 cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;
  if(P.size===1){S.yaw-=(e.clientX-p[0])*.01;S.pitch=Math.max(-.2,Math.min(1.35,S.pitch+(e.clientY-p[1])*.008))}
  P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size===2){const a=[...P.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(pd)S.dist=Math.max(S.dmin,Math.min(S.dmax,S.dist*pd/d));pd=d}});
 const up=e=>{P.delete(e.pointerId);pd=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();S.dist=Math.max(S.dmin,Math.min(S.dmax,S.dist*(1+Math.sign(e.deltaY)*.08)))},{passive:false});
 cv.addEventListener('dblclick',()=>{S.auto=true});
 let last=performance.now();
 (function loop(now){if(S!==st)return;S.raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;
  const w=box.clientWidth,h=box.clientHeight;if(cv.width!==Math.round(w*r.getPixelRatio())||cv.height!==Math.round(h*r.getPixelRatio())){r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  if(S.auto)S.yaw+=dt*.5;
  cam.position.set(Math.sin(S.yaw)*Math.cos(S.pitch)*S.dist,Math.sin(S.pitch)*S.dist,Math.cos(S.yaw)*Math.cos(S.pitch)*S.dist);cam.lookAt(0,0,0);
  r.render(sc,cam)})(last);
}
window.SHIPVIEW={open,close};
