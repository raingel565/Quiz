// Живая 3D-модель корабля игрока на палубе (основная игра, ход игрока): базовый и все купленные корабли.
// index.html кладёт в .dkship <canvas class="dk3d" data-ship="id" data-col="0..5">; здесь рисуем туда модель.
// Если WebGL/модель недоступны или включён «эко» — остаётся обычная картинка (canvas скрыт).
import{addEnv}from'./env3d.js?v=1';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import './neon.js?v=3';
const COL=[[1.45,.12,.08],[.10,.42,2.1],[1.75,.92,.04],[.72,.14,1.75],[.06,1.05,.36],[1.5,.22,.8]]; // красный, синий, жёлтый, фиолетовый, зелёный, розовый
// у базового корабля парус красится в цвет игрока (деталь part1); у остальных — свои цвета
const TINT={base:1};
const DL={base:.5,neo:.3,wave:.2,renn:.3,shark:.8,donat:.8}; // яркость по кораблям на палубе (Неошторм был пересвечен; базовый был слишком светлым); 1 = как у всех. Откат: убрать запись
// пена у ватерлинии: [полуширина b, высота y в системе центрированной модели]; не заданное считаем по корпусу
const FOAMV={base:[.27,-.46]},FRAC={hunt:.42,dozor:.42},YW={destr:-.44,shark:-.33}; // YW — ватерлиния вручную, если «самая тяжёлая» деталь не корпус
const D={fail:false,t0:performance.now()};
const M={};                    // id -> {ready,model,pv,foam,mat,PTS,FIT}
let R,sc,cam,LD,SAIL=null,FXR={p:0,s:0};

// шум из готовой текстуры: формула fract/sin на мобильных чипах давала квадраты
const NZT=(()=>{const n=256,d=new Uint8Array(n*n*4);let s=1234567;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=(s>>8)&255}const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t})();
const VS='varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const FS=`precision highp float;varying vec2 vP;uniform float uT,uS,uB;
uniform sampler2D NZ;float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}
float fb(vec2 p){return .55*n(p)+.3*n(p*2.1+3.7)+.15*n(p*4.3+9.1);}
void main(){float x=vP.x,z=vP.y;float a=.42,b=uB;
 float rr=pow(pow(abs(x/a),2.8)+pow(abs(z/b),2.),.5);
 float ring=smoothstep(.5,1.,rr)*(1.-smoothstep(1.,1.55+.3*uS,rr))*.8*smoothstep(-.1,.2,x);
 float nz=fb(vec2(x*7.-uT*(.5+1.6*uS),z*7.+uT*.12));
 float foam=ring*smoothstep(.2,.8,nz+ring*.25)*(.45+.5*uS);
 float s=max(x-.55*a,0.);float L=.2+.85*uS;
 float al=smoothstep(L,0.,s)*smoothstep(0.,.25,x-.55*a);
 float hw=b*(.95+.55*s);
 float core=smoothstep(hw,hw*.35,abs(z))*al;
 float arm=smoothstep(.06+.03*s,0.,abs(abs(z)-hw*1.1))*al;
 float n2=fb(vec2(x*5.-uT*(1.+3.2*uS),z*10.));
 foam+=(core*smoothstep(.34,.68,n2)*.95+arm*smoothstep(.3,.6,n2+.2))*(.3+.7*uS);
 foam=clamp(foam,0.,1.);
 gl_FragColor=vec4(vec3(.8,.9,.97),foam*.6);}`;
// вымпел в цвете игрока на верхушке мачты: у купленных кораблей паруса свои, иначе не понять, чей он. Базовому не нужен — у него цветной парус. Откат: ?vym=0 или localStorage vym=0
const VYM=(()=>{try{return !(/[?&]vym=0/.test(location.search)||localStorage.getItem('vym')==='0')}catch(e){return true}})(),VC=['#e0301f','#2f74ff','#ffb814','#8a40f0','#12b37c','#f247a8'];
function pennant(pv,model){
  pv.updateMatrixWorld(true);const iv=pv.matrixWorld.clone().invert(),v=new THREE.Vector3(),t=new THREE.Vector3(0,-9,0);
  model.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,m=iv.clone().multiply(o.matrixWorld);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);if(v.y>t.y)t.copy(v)}});
  const L=.36,H=.17,g=new THREE.PlaneGeometry(L,H,18,4),q=g.attributes.position;for(let i=0;i<q.count;i++){const k=q.getX(i)/L+.5,y=q.getY(i);q.setXYZ(i,k*L,y*(1-.28*k),k)} // z хранит долю длины
  const f=new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,uniforms:{uT:{value:0},uC:{value:new THREE.Color()}},
    vertexShader:'uniform float uT;varying vec2 k;varying float s;void main(){float a=position.z,w=a*9.-uT*6.5;k=vec2(a,position.y/'+(H/2).toFixed(4)+'/(1.-.28*a));s=cos(w);vec3 p=vec3(-position.x*.25+sin(w)*.035*a,position.y+sin(w*.8+1.)*.016*a-.03*a*a,-position.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader:'uniform vec3 uC;varying vec2 k;varying float s;void main(){if(k.x>1.-.24*(1.-abs(k.y)))discard;float e=smoothstep(.80,.9,abs(k.y));vec3 c=uC*(.86+.24*s*min(1.,k.x*3.));c=mix(c,c*.62,e);gl_FragColor=vec4(c,1.);}'}));
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.007,.009,.26,6),new THREE.MeshBasicMaterial({color:0x2a211c,toneMapped:false}));
  const n=new THREE.Group();f.position.y=-H/2-.012;pole.position.y=-.13;n.add(f,pole);n.position.copy(t);n.visible=false;pv.add(n);return{n,f}}
function init(){
  try{
    R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.outputColorSpace=THREE.SRGBColorSpace;
    R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.9;R.setClearColor(0,0);
    sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffe8d0,0x5a6a9a,2.2));
    const k=new THREE.DirectionalLight(0xffc08a,3.2);k.position.set(3,4,-3);sc.add(k);
    const f=new THREE.DirectionalLight(0x8fb4e8,1.2);f.position.set(-4,2,3);sc.add(f);const cf=new THREE.DirectionalLight(0xfff0e0,2);cf.position.set(0,3,6);sc.add(cf);
    addEnv(THREE,R,sc,{hor:0xe0966a,top:0x3c4a78,sea:0x101c30,sun:0xffc890,dir:[.5,.45,-.8],k:.75,hemi:.65});cam=new THREE.PerspectiveCamera(24,400/779,.1,100);LD=new GLTFLoader();
  }catch(e){D.fail=true;window.DK3DFAIL=1}
}
function load(id){
  if(M[id]||D.fail)return;const m=M[id]={ready:false,FIT:{}};
  LD.load('assets/ships/'+id+'_parts.glb?v=1',g=>{
    const model=g.scene;model.updateMatrixWorld(true);
    const b=new THREE.Box3().setFromObject(model),c=b.getCenter(new THREE.Vector3());
    // корпус — самая «тяжёлая» деталь: по ней считаем ватерлинию и ширину пены
    let hull=null,hv=0;model.traverse(o=>{if(o.isMesh){const n=o.geometry.attributes.position.count;if(n>hv){hv=n;hull=o}if(TINT[id]!=null&&new RegExp('part'+TINT[id]+'$').test(o.name)){m.mat=o.material=o.material.clone()}}});
    const hb=new THREE.Box3().setFromObject(hull);
    model.position.sub(c);const pv=new THREE.Group();pv.add(model);pv.rotation.y=-Math.PI/2;const mg=new THREE.Group();mg.add(pv);sc.add(mg);pv.visible=false;
    const fv=FOAMV[id]||[Math.min(.5,(hb.max.z-hb.min.z)/2*.82),YW[id]!=null?YW[id]:hb.min.y+(hb.max.y-hb.min.y)*(FRAC[id]||.30)-c.y];
    const foam=new THREE.Mesh(new THREE.PlaneGeometry(5,3.4),new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,uniforms:{NZ:{value:NZT},uT:{value:0},uS:{value:.18},uB:{value:fv[0]}}}));
    foam.rotation.x=-Math.PI/2;foam.position.set(.85,fv[1],0);foam.renderOrder=2;pv.add(foam);
    if(VYM&&id!=='base')m.vym=pennant(pv,model);
    Object.assign(m,{model,pv,mg,foam,yw:fv[1],ready:true});
  },undefined,()=>{m.fail=true;m.ready=false;if(id==='base')window.DK3DFAIL=1});
}
// камера: вид с кормы сверху, модель целиком в кадре, корма внизу кадра
function points(m){ // выборка вершин модели в её позе «вид с кормы» (точнее, чем углы габаритного ящика)
  m.pv.rotation.set(0,-Math.PI/2,0);m.pv.updateMatrixWorld(true);m.PTS=[];const v=new THREE.Vector3();
  m.model.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,st=Math.max(1,Math.floor(p.count/700));
    for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);m.PTS.push(v.clone())}})}
function frame(m,w,h,zk){zk=zk||1;
  const key=w+'x'+h;cam.aspect=w/h;const pitch=.2;
  if(!m.PTS)points(m);
  const put=d=>{cam.position.set(0,Math.sin(pitch)*d,Math.cos(pitch)*d);cam.lookAt(0,0,0);cam.updateMatrixWorld(true);cam.updateProjectionMatrix()};
  // холст больше «коробки корабля»: по бокам 18%, снизу 22% — место под пену и след; корабль вписываем в коробку
  const BW=2/1.36,BH=2/1.22,CY=1-BH/2;
  if(!m.FIT[key]){
    const ext=()=>{let x0=9,x1=-9,y0=9,y1=-9;for(const v of m.PTS){const p=v.clone().project(cam);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)}return[x0,x1,y0,y1]};
    let d=3,lo=.6,hi=40;
    for(let it=0;it<18;it++){d=(lo+hi)/2;put(d);const e=ext();if(Math.max((e[1]-e[0])/BW,(e[3]-e[2])/BH)>.94)lo=d;else hi=d}
    put(d);const e=ext();m.FIT[key]={d,dx:(e[0]+e[1])/2,dy:(e[2]+e[3])/2-CY}}
  const f=m.FIT[key];put(f.d*zk);const P=cam.projectionMatrix.elements;P[8]+=f.dx;P[9]+=f.dy;
}
const PHYS=(()=>{try{const q=new URLSearchParams(location.search).get('phys');return q!=null?q==='1':localStorage.getItem('phys')!=='0'}catch(e){return true}})(); // откат физики вида: ?phys=0 или localStorage phys=0
function dkPhys(m,u,now,yaw){
  const dt=Math.min(.08,Math.max(.001,(now-(m.pt||now))/1000));m.pt=now;
  if(!m.sp){m.sp={rz:0,rzv:0,pz:0,pzv:0,pu:u,yp:yaw,ys:0}}const s=m.sp;
  const du=(u-s.pu)/dt;s.pu=u;const dy=(yaw-s.yp)/dt;s.yp=yaw;s.ys+=(dy-s.ys)*(1-Math.exp(-dt*6));
  const tz=Math.max(-.12,Math.min(.12,s.ys*.1)),az=60*(tz-s.rz)-5*s.rzv;s.rzv+=az*dt;s.rz+=s.rzv*dt;   // крен на повороте: пружина с перерегулированием
  const tp=Math.max(-.07,Math.min(.07,-du*.02)),ap=50*(tp-s.pz)-5*s.pzv;s.pzv+=ap*dt;s.pz+=s.pzv*dt;   // разгон/торможение — клевок
  return s}
// отражение корабля в воде палубы: тот же корабль, перевёрнутый относительно ватерлинии, рисуется отдельно и рвётся волнами; подводная часть корпуса срезается. Откат: ?rfl=0 или localStorage rfl=0
const RFL=(()=>{try{return !(/[?&]rfl=0/.test(location.search)||localStorage.getItem('rfl')==='0')}catch(e){return true}})(),PU=new THREE.Plane(new THREE.Vector3(0,1,0),0),PD=new THREE.Plane(new THREE.Vector3(0,-1,0),0);let RN=0;
const SFOAM=/[?&]sfoam=1/.test(location.search); // белая пена под кораблём: рядом с живым морем не нужна (оно само реагирует на корпус); вернуть: ?sfoam=1
function mirror(cv,m,w,h){
  const c=cv._rc||(cv._rc=document.createElement('canvas'));if(c.width!==w>>1||c.height!==h>>1){c.width=w>>1;c.height=h>>1;cv._rk=''}
  const k=cv.dataset.ship+cv.dataset.col;if((RN++%3)&&cv._rk===k)return;cv._rk=k; // само отражение обновляем каждый третий кадр, рябь — каждый
  const fv=m.foam.visible;m.mg.scale.y=-1;m.mg.position.y=2*m.yw;m.foam.visible=false;PD.constant=m.yw;R.clippingPlanes=[PD];R.render(sc,cam);
  m.mg.scale.y=1;m.mg.position.y=0;m.foam.visible=fv;R.clippingPlanes=[];
  const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(R.domElement,0,0,c.width,c.height)}
function drawMirror(x,c,w,h,t){
  const st=4,y0=Math.floor(h*.45);x.globalAlpha=.5;
  for(let y=y0;y<h;y+=st){const q=(y-y0)/(h-y0),a=.6+q*5.5,d=Math.sin(y*.13-t*2.6)*a+Math.sin(y*.057+t*1.7)*a*.7;x.drawImage(c,0,y/2,w/2,st/2,d,y,w,st+.5)}
  x.globalAlpha=1}
function draw(cv,now){
  const id=cv.dataset.ship||'base',m=M[id];if(!m||!m.ready)return;
  const w=cv.width,h=cv.height;if(R.domElement.width!==w||R.domElement.height!==h)R.setSize(w,h,false);
  const col=COL[(+cv.dataset.col||0)%6];if(m.mat){m.mat.color.setRGB(col[0]*1.35,col[1]*1.35,col[2]*1.35);m.mat.emissive.setRGB(col[0]*.05,col[1]*.05,col[2]*.05)}
  if(m.vym){const u=m.vym.f.material.uniforms;m.vym.n.visible=true;const h=parseInt(VC[(+cv.dataset.col||0)%6].slice(1),16);u.uC.value.setRGB((h>>16)/255,(h>>8&255)/255,(h&255)/255,THREE.LinearSRGBColorSpace);u.uT.value=(now-D.t0)/1000}
  const t=(now-D.t0)/1000;let yaw=0,u=.18;if(SAIL){const q=(now-SAIL.t0)/SAIL.dur;if(q>=1){SAIL=null}else if(SAIL.fn){const c=Math.max(0,q);u=.18+.82*Math.pow(Math.sin(Math.PI*c),.6);yaw=SAIL.fn(c)}else{u=.18+.82*Math.pow(Math.sin(Math.PI*Math.max(0,q)),.6);const e=Math.min(1,Math.max(0,q)/.3);yaw=SAIL.yaw*e*e*(3-2*e)}} // при плавании к острову корабль разворачивается носом к цели
  const zk=1+Math.min(.8,Math.abs(yaw)*1.1);frame(m,w,h,zk);cv.style.scale=zk>1.001?zk.toFixed(3):''; // боком корабль длиннее кадра: камеру отодвигаем, холст растягиваем обратно
  m.pv.rotation.y=-Math.PI/2+Math.sin(t*.6)*.05-yaw;m.pv.rotation.z=Math.sin(t*.9)*.015-yaw*.12;
  if(PHYS){const s=dkPhys(m,u,now,yaw);m.pv.rotation.z+=s.rz;m.pv.rotation.x=s.pz+Math.sin(t*.7+1)*.012}else m.pv.rotation.x=0;
  if(FXR.p||FXR.s){const q=FXR.s,wob=Math.sin(now*.0026)*.7+Math.sin(now*.0041)*.3;m.pv.rotation.x+=FXR.p+q*Math.sin(now*.0033)*.4;m.pv.rotation.z+=q*wob*1.4;cv.style.translate=(q*wob*40).toFixed(1)+'px '+(q*Math.sin(now*.0029)*50).toFixed(1)+'px'}else if(cv.style.translate)cv.style.translate='';
  m.foam.visible=SFOAM||!document.querySelector('#deck canvas.wx3d');m.foam.material.uniforms.uT.value=t;m.foam.material.uniforms.uS.value=u;
  for(const k in M)if(M[k].pv)M[k].pv.visible=(k===id);
  R.toneMappingExposure=1.9*(DL[id]||1);const x=cv._x||(cv._x=cv.getContext('2d'));if(RFL){mirror(cv,m,w,h);PU.constant=-m.yw+.012;R.clippingPlanes=[PU]}R.render(sc,cam);if(RFL)R.clippingPlanes=[];x.clearRect(0,0,w,h);if(RFL)drawMirror(x,cv._rc,w,h,t);x.drawImage(R.domElement,0,0);
  if(!cv.classList.contains('on')){cv.classList.add('on');const im=cv.parentNode&&cv.parentNode.querySelector('img');if(im)im.style.visibility='hidden'}
}
let raf=0,last=0;
function loop(now){
  raf=requestAnimationFrame(loop);if(document.hidden||window.WX3ON===1||now-last<33)return;last=now;
  const l=[...document.querySelectorAll('canvas.dk3d')];if(!l.length)return;
  for(const cv of l){if(!cv.isConnected)continue;const id=cv.dataset.ship||'base';if(!M[id])load(id);draw(cv,now)}
}
window.addEventListener('error',e=>{if(e&&e.filename&&/deck3d|three/.test(e.filename))window.DK3DFAIL=1});
window.DK3D={fx(p,s){FXR.p=p||0;FXR.s=s||0},pending(){if(D.fail)return 0;if(!R)init();if(D.fail)return 0;let n=0;for(const cv of document.querySelectorAll('canvas.dk3d')){const id=cv.dataset.ship||'base';if(!M[id])load(id);const m=M[id];if(m&&!m.ready&&!m.fail)n++}return n},sail(ms,dx,fn){SAIL={fn,t0:performance.now(),dur:ms,yaw:Math.max(-.7,Math.min(.7,dx*1.8))}},on(){return !D.fail},mount(){if(D.fail)return;if(!R)init();if(!raf)raf=requestAnimationFrame(loop)},_M:M,_F:FOAMV};
if(document.querySelector('canvas.dk3d'))DK3D.mount();
