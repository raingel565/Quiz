// Живая 3D-модель базового корабля на палубе (основная игра, ход игрока).
// index.html кладёт в .dkship <canvas class="dk3d" data-col="0..5">; здесь рисуем туда модель.
// Если WebGL/модель недоступны или включён «эко» — остаётся обычная картинка (canvas скрыт).
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const COL=[[1.9,.8,.7],[.7,1.1,2.1],[2.1,1.6,.45],[1.35,.8,2],[.65,1.6,1.3],[1.9,.9,1.3]]; // красный, синий, жёлтый, фиолетовый, зелёный, розовый
const D={ready:false,fail:false,loading:false,list:[],t0:performance.now()};
let R,sc,cam,pv,model,sail,sailMat,fit,foam,SAIL=null;

const VS='varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const FS=`precision highp float;varying vec2 vP;uniform float uT,uS;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .55*n(p)+.3*n(p*2.1+3.7)+.15*n(p*4.3+9.1);}
void main(){float x=vP.x,z=vP.y;float a=.42,b=.27;
 float rr=pow(pow(abs(x/a),2.8)+pow(abs(z/b),2.),.5);
 float ring=smoothstep(.9,1.,rr)*(1.-smoothstep(1.02,1.28+.3*uS,rr));
 float nz=fb(vec2(x*7.-uT*(.5+1.6*uS),z*7.+uT*.12));
 float foam=ring*smoothstep(.28,.6,nz+ring*.3)*(.75+.5*uS);
 float s=max(x-.55*a,0.);float L=.2+.85*uS;
 float al=smoothstep(L,0.,s)*smoothstep(0.,.25,x-.55*a);
 float hw=b*(.95+.55*s);
 float core=smoothstep(hw,hw*.35,abs(z))*al;
 float arm=smoothstep(.06+.03*s,0.,abs(abs(z)-hw*1.1))*al;
 float n2=fb(vec2(x*5.-uT*(1.+3.2*uS),z*10.));
 foam+=(core*smoothstep(.34,.68,n2)*.95+arm*smoothstep(.3,.6,n2+.2))*(.3+.7*uS);
 foam=clamp(foam,0.,1.);
 gl_FragColor=vec4(vec3(.92,.97,1.),foam*.92);}`;
function init(){
  try{
    R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.outputColorSpace=THREE.SRGBColorSpace;
    R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.5;R.setClearColor(0,0);
    sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff0dc,0x4a5a7a,1.5));
    const k=new THREE.DirectionalLight(0xffc08a,3.2);k.position.set(3,4,-3);sc.add(k);
    const f=new THREE.DirectionalLight(0x8fb4e8,1.2);f.position.set(-4,2,3);sc.add(f);
    pv=new THREE.Group();sc.add(pv);cam=new THREE.PerspectiveCamera(24,400/779,.1,100);
    new GLTFLoader().load('assets/ships/base_parts.glb?v=1',g=>{
      model=g.scene;model.updateMatrixWorld(true);
      const b=new THREE.Box3().setFromObject(model),c=b.getCenter(new THREE.Vector3());
      model.traverse(o=>{if(o.isMesh&&/part1$/.test(o.name)){sail=o;sailMat=o.material=o.material.clone()}});
      model.position.sub(c);pv.add(model);pv.rotation.y=-Math.PI/2;
      foam=new THREE.Mesh(new THREE.PlaneGeometry(5,3.4),new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,uniforms:{uT:{value:0},uS:{value:.18}}}));
      foam.rotation.x=-Math.PI/2;foam.position.set(.85,-.46,0);foam.renderOrder=2;pv.add(foam);
      D.size=b.getSize(new THREE.Vector3());D.ready=true;
    },undefined,()=>{D.fail=true;window.DK3DFAIL=1});
  }catch(e){D.fail=true;window.DK3DFAIL=1}
}
// камера: вид с кормы сверху, модель целиком в кадре, корма внизу кадра
let PTS=null,FIT={};
function points(){ // выборка вершин модели в её позе «вид с кормы» (точнее, чем углы габаритного ящика)
  pv.rotation.set(0,-Math.PI/2,0);pv.updateMatrixWorld(true);PTS=[];const v=new THREE.Vector3();
  model.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,st=Math.max(1,Math.floor(p.count/700));
    for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);PTS.push(v.clone())}})}
function frame(w,h){
  const key=w+'x'+h;cam.aspect=w/h;const pitch=.2;
  if(!PTS)points();
  const put=d=>{cam.position.set(0,Math.sin(pitch)*d,Math.cos(pitch)*d);cam.lookAt(0,0,0);cam.updateMatrixWorld(true);cam.updateProjectionMatrix()};
  // холст больше «коробки корабля»: по бокам 18%, снизу 22% — место под пену и след; корабль вписываем в коробку
  const BW=2/1.36,BH=2/1.22,CY=1-BH/2;
  if(!FIT[key]){
    const ext=()=>{let x0=9,x1=-9,y0=9,y1=-9;for(const v of PTS){const p=v.clone().project(cam);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)}return[x0,x1,y0,y1]};
    let d=3,lo=.6,hi=40;
    for(let it=0;it<18;it++){d=(lo+hi)/2;put(d);const e=ext();if(Math.max((e[1]-e[0])/BW,(e[3]-e[2])/BH)>.94)lo=d;else hi=d}
    put(d);const e=ext();FIT[key]={d,dx:(e[0]+e[1])/2,dy:(e[2]+e[3])/2-CY}}
  const f=FIT[key];put(f.d);const P=cam.projectionMatrix.elements;P[8]+=f.dx;P[9]+=f.dy;
}
function draw(cv,now){
  const w=cv.width,h=cv.height;if(R.domElement.width!==w||R.domElement.height!==h)R.setSize(w,h,false);
  const col=COL[(+cv.dataset.col||0)%6];if(sailMat){sailMat.color.setRGB(col[0]*1.35,col[1]*1.35,col[2]*1.35);sailMat.emissive.setRGB(col[0]*.05,col[1]*.05,col[2]*.05)}
  frame(w,h);const t=(now-D.t0)/1000;pv.rotation.y=-Math.PI/2+Math.sin(t*.6)*.05;pv.rotation.z=Math.sin(t*.9)*.015;
  if(foam){let u=.18;if(SAIL){const q=(now-SAIL.t0)/SAIL.dur;if(q>=1)SAIL=null;else u=.18+.82*Math.pow(Math.sin(Math.PI*Math.max(0,q)),.6)}foam.material.uniforms.uT.value=t;foam.material.uniforms.uS.value=u}
  R.render(sc,cam);const x=cv._x||(cv._x=cv.getContext('2d'));x.clearRect(0,0,w,h);x.drawImage(R.domElement,0,0);
  if(!cv.classList.contains('on')){cv.classList.add('on');const im=cv.parentNode&&cv.parentNode.querySelector('img');if(im)im.style.visibility='hidden'}
}
let raf=0,last=0;
function loop(now){
  raf=requestAnimationFrame(loop);if(document.hidden||now-last<33)return;last=now;
  const l=[...document.querySelectorAll('canvas.dk3d')];if(!l.length||!D.ready)return;
  for(const cv of l)if(cv.isConnected)draw(cv,now)
}
window.addEventListener('error',e=>{if(e&&e.filename&&/deck3d|three/.test(e.filename))window.DK3DFAIL=1});
window.DK3D={sail(ms){SAIL={t0:performance.now(),dur:ms}},on(){return !D.fail},mount(){if(D.fail)return;if(!R)init();if(!raf)raf=requestAnimationFrame(loop)}};
if(document.querySelector('canvas.dk3d'))DK3D.mount();
