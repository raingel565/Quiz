// Морская дуэль: объёмные скалы и разбитые корабли вместо плоских рисунков. Одна сцена на весь экран, детали рисуются инстансами
// (InstancedMesh: 3 формы скал, доска, рангоут, парус — по одному вызову на вид детали плюс столько же на отражение), материалы PBR (камень трипланарно, дерево).
// Место, размер, разрушение лазером и возрождение берёт из window.__dbr.DB (их ведёт shipbattle.html). Откат: ?rk=0 или localStorage rk=0 — снова рисунки.
import * as T from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
let ON=true;try{const m=/[?&]rk=([01])/.exec(location.search);ON=m?m[1]==='1':localStorage.getItem('rk')!=='0'}catch(e){}
const PITCH=.21,BREAK=900;
let seed=7;const rnd=()=>{seed=(seed*16807+11)%2147483647;return seed/2147483647};
// ---- бесшовный шум: rg — нормаль, b — высота, a — пятна ----
function noiseTex(wood){const S=256,H=new Float32Array(S*S),B=new Float32Array(S*S),hs=(x,y,s)=>{const v=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return v-Math.floor(v)},
  vn=(u,v,px,py,s)=>{const x=u*px,y=v*py,i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g),r=(m,n)=>hs((i+m)%px,(j+n)%py,s);return(r(0,0)*(1-a)+r(1,0)*a)*(1-b)+(r(0,1)*(1-a)+r(1,1)*a)*b};
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=x/S,v=y/S,k=y*S+x;
    if(wood){const g=vn(u,v,4,46,1)*.5+vn(u,v,7,110,2)*.35+vn(u,v,24,30,3)*.15,cr=vn(u,v,3,18,4);H[k]=g*.7+(cr>.7?-.35*(cr-.7)/.3:0)+.2;B[k]=vn(u,v,3,6,7)}
    else{const wx=(u+(vn(u,v,5,5,9)-.5)*.1+1)%1,wy=(v+(vn(u,v,5,5,8)-.5)*.1+1)%1,c1=1-Math.pow(1-Math.abs(vn(wx,wy,5,5,1)*2-1),8),c2=1-.5*Math.pow(1-Math.abs(vn(wx,wy,12,12,2)*2-1),7);
      H[k]=(.4*vn(u,v,9,9,3)+.28*vn(u,v,21,21,4)+.2*vn(u,v,47,47,5)+.12*vn(u,v,101,101,6))*.7+.3*c1*c2;B[k]=.6*vn(u,v,3,3,7)+.4*vn(u,v,7,7,11)}}
  const d=new Uint8Array(S*S*4),h=(x,y)=>H[((y+S)%S)*S+(x+S)%S];for(let y=0;y<S;y++)for(let x=0;x<S;x++){const nx=(h(x-1,y)-h(x+1,y))*5,ny=(h(x,y-1)-h(x,y+1))*5,l=Math.hypot(nx,ny,1),i=(y*S+x)*4;d[i]=(nx/l*.5+.5)*255;d[i+1]=(ny/l*.5+.5)*255;d[i+2]=Math.max(0,Math.min(1,h(x,y)))*255;d[i+3]=B[y*S+x]*255}
  const t=new T.DataTexture(d,S,S,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
// ---- формы ----
function rockGeo(sd,tall){ // глыба: шар, срезанный случайными плоскостями (сколы), вытянутый вверх, со слоями породы и мелким рельефом
  seed=sd;let g=new T.IcosahedronGeometry(1,16);g.deleteAttribute('uv');g.deleteAttribute('normal');g=mergeVertices(g,1e-4);
  const P=g.attributes.position,v=new T.Vector3(),pl=[];for(let i=0;i<17;i++){const a=rnd()*6.283,y=rnd()*1.25-.35;pl.push([new T.Vector3(Math.cos(a),y,Math.sin(a)).normalize(),.52+rnd()*.3])}
  const o=rnd()*9,n=(x,y,z)=>Math.sin(x*1.7+o+Math.sin(z*1.3)*1.1)*Math.cos(y*1.9-o)+Math.sin(z*2.3+y*.8+o*2)*.7;
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);for(const[q,h]of pl){const d=v.dot(q)-h;if(d>0)v.addScaledVector(q,-d*.96)}
    const r=1+.05*n(v.x*3,v.y*3,v.z*3)+.028*n(v.x*8,v.y*8,v.z*8)+.014*n(v.x*19,v.y*19,v.z*19),st=.03*Math.sin(v.y*17+n(v.x*2,0,v.z*2)*1.6);
    v.x*=r+st;v.z*=r+st;v.y*=r;const y=v.y*.5+.5,tp=1.12-.62*Math.pow(Math.max(0,y),1.25)*tall;v.x=v.x*tp+(tall-.5)*.16*y*y;v.z*=tp;P.setXYZ(i,v.x*.62,(v.y+.62)*.72,v.z*.62)}
  g.computeVertexNormals();return g}
function plankGeo(){const g=new T.BoxGeometry(1,1,1,2,1,1),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i);if(Math.abs(x)>.49)P.setX(i,x+(P.getY(i)>0?.03:-.04)*Math.sign(x))}return g}
function sailGeo(){const g=new T.PlaneGeometry(1,1,18,18),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i);P.setZ(i,Math.cos(x*3)*.14*(.6-y)+Math.sin(x*13+y*5)*.018)}g.computeVertexNormals();return g}
// ---- сборка объектов из деталей (единица = ширина объекта на экране) ----
const M4=(p,r,s)=>new T.Matrix4().compose(new T.Vector3(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),new T.Vector3(...s));
function buildRock(){const L=[],n=3+Math.floor(rnd()*2),tall=Math.floor(rnd()*n);
  for(let i=0;i<n;i++){const x=(i-(n-1)/2)*.23+(rnd()-.5)*.07,h=i===tall?.62+rnd()*.14:.3+rnd()*.2,w=h*(.62+rnd()*.2);L.push({k:'r'+Math.floor(rnd()*3),m:M4([x,-.05,(rnd()-.5)*.16+(i===tall?-.08:.05)],[(rnd()-.5)*.16,rnd()*6.28,(rnd()-.5)*.2],[w,h,w]),c:.82+rnd()*.3})}
  for(let i=0;i<5;i++){const s=.05+rnd()*.08,a=rnd()*6.283;L.push({k:'r'+Math.floor(rnd()*3),m:M4([Math.cos(a)*.44,-.02,.1+Math.abs(Math.sin(a))*.14],[rnd(),rnd()*6,rnd()],[s*1.2,s,s*1.2]),c:.75+rnd()*.25})}
  return L}
function buildWreck(){const L=[],ps=new T.Matrix4().makeRotationFromEuler(new T.Euler(.10+rnd()*.12,(rnd()<.5?-1:1)*(.3+rnd()*.35),(rnd()-.5)*.34));ps.setPosition(0,-.015,0);
  const add=(k,m,c)=>L.push({k,m:ps.clone().multiply(m),c});
  const hull=(u,f,sd)=>{const b=.145*Math.pow(Math.max(.02,1-Math.pow(Math.abs(u),2.6)),.6)*(u>0?1:.92);return new T.Vector3(u*.46,-.07+.215*Math.pow(f,1.35)+.075*u*u+(u>0?.03*u*u:0),sd*b*Math.pow(Math.sin(f*1.5708),.65))};
  const beam=(a,b,w,t,c,k)=>{const d=b.clone().sub(a),l=d.length(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),d.normalize());add(k||'pl',new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),q,new T.Vector3(l*1.03,w,t)),c)};
  const K=8,N=9,hx=(rnd()-.5)*1.1;
  for(const sd of[1,-1])for(let k=0;k<K;k++)for(let j=0;j<N;j++){const u0=-1+2*j/N,u1=u0+2/N,um=(u0+u1)/2,f=(k+.5)/K;
    if(rnd()<.08+(k>4?.16:0)+(Math.abs(um-hx)<.24&&k>2?.6:0))continue;
    const a=hull(u0,f,sd),b=hull(u1,f,sd),d=b.clone().sub(a),l=d.length(),up=hull(um,Math.min(1,f+.5/K),sd).sub(hull(um,Math.max(0,f-.5/K),sd)),h=up.length(),X=d.normalize(),Z=new T.Vector3().crossVectors(X,up.normalize()).normalize(),Y=new T.Vector3().crossVectors(Z,X),m=new T.Matrix4().makeBasis(X.multiplyScalar(l*(1.02+rnd()*.06)),Y.multiplyScalar(h*.94),Z.multiplyScalar(.013));
    m.setPosition(a.add(b).multiplyScalar(.5).add(new T.Vector3(0,(rnd()-.5)*.004,0)));add('pl',m,(k===K-1?.62:.8)+rnd()*.42)}
  for(const sd of[1,-1])for(let j=0;j<11;j++){const u=-.86+1.72*j/10;let p=hull(u,.05,sd*.93);for(let q=1;q<=5;q++){const f=q/5*(1.0+(rnd()<.5?.12:0)),n=hull(u,Math.min(1.12,f),sd*.93);beam(p,n,.017,.02,.55+rnd()*.2);p=n}}
  beam(new T.Vector3(.40,.10,0),new T.Vector3(.60,.23,0),.02,.02,.7,'cy');
  for(let i=0;i<7;i++){const u=-.72+i*.2+rnd()*.05,a=hull(u,.9,1),b=hull(u+(rnd()-.5)*.1,.9,-1);if(rnd()<.75)beam(a,b,.012,.05,.75+rnd()*.3)}
  const mx=-.05+(rnd()-.5)*.2,tl=(rnd()-.5)*.55,base=new T.Vector3(mx,-.02,0),h=.52+rnd()*.12,top=new T.Vector3(mx+Math.sin(tl)*h,Math.cos(tl)*h,(rnd()-.5)*.08);beam(base,top,.024,.024,.72,'cy');
  const at=q=>base.clone().lerp(top,q),y=at(.80),ya=(rnd()-.5)*.5;beam(y.clone().add(new T.Vector3(-.17,-.06*ya-.02,.02)),y.clone().add(new T.Vector3(.17,.10*ya,.02)),.014,.014,.7,'cy');
  add('sa',M4([y.x+.01,y.y-.115,y.z+.03],[0,.15,ya*.32],[.29,.23,.29]),1);
  const s2=mx+(mx>0?-.27:.27),st=new T.Vector3(s2,.0,0);beam(st,new T.Vector3(s2+.05,.2+rnd()*.08,0),.022,.022,.6,'cy');
  for(let i=0;i<5;i++){const a=rnd()*6.283,p=new T.Vector3(Math.cos(a)*.5,.004,.12+rnd()*.1);beam(p,p.clone().add(new T.Vector3(.1+rnd()*.08,rnd()*.02,.05*(rnd()-.5))),.012,.03,.6+rnd()*.3)}
  return L}
// ---- шейдер: общий для всех деталей ----
const TM={value:0};
function mat(kind,tex,mir){
  const m=new T.MeshStandardMaterial(kind==='rock'?{color:0x4b4647,roughness:.95}:kind==='sail'?{color:0x8a7868,roughness:.95,side:T.DoubleSide}:{color:0x6a4a34,roughness:.85});
  if(mir){m.transparent=true;m.side=T.DoubleSide;m.depthWrite=true}
  const rock=kind==='rock',sail=kind==='sail';
  m.onBeforeCompile=s=>{s.uniforms.tR={value:tex};s.uniforms.uT=TM;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aP;attribute float aC;uniform float uT;varying vec3 vL,vLn;varying float vH,vC,vS;varying vec2 vU;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
vU=uv0;vC=aC;vS=aP.w;vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))/aP.w;vL=position*sc+vec3(fract(aC*7.3)*5.);vLn=normal/sc;`)
      .replace('#include <project_vertex>',`vec4 mvPosition=vec4(transformed,1.);mvPosition=instanceMatrix*mvPosition;vH=dot(mvPosition.xyz-aP.xyz,vec3(0.,${Math.cos(PITCH).toFixed(5)},${Math.sin(PITCH).toFixed(5)}))/aP.w;
${mir?'mvPosition.x+=sin(vH*46.+uT*2.6+aP.x)*aP.w*.012*(1.+min(-vH,1.)*3.);':''}mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`);
    if(!s.vertexShader.includes('attribute vec2 uv'))s.vertexShader=s.vertexShader.replace('vU=uv0;',rock?'vU=vec2(0.);':'vU=uv;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tR;uniform float uT;uniform mat3 normalMatrix;varying vec3 vL,vLn;varying float vH,vC,vS;varying vec2 vU;vec4 qX,qY,qZ,qA;vec3 qW;float wet;')
     .replace('#include <color_fragment>',`#include <color_fragment>
float wl=sin(vL.x*40.+uT*2.1)*.004;${mir?'if(vH>-.002)discard;':'if(vH<wl)discard;'}
${rock?`qW=pow(abs(normalize(vLn)),vec3(5.));qW/=qW.x+qW.y+qW.z;vec3 q=vL*2.6;qX=texture2D(tR,q.zy);qY=texture2D(tR,q.xz);qZ=texture2D(tR,q.xy);qA=qX*qW.x+qY*qW.y+qZ*qW.z;float big=texture2D(tR,vL.xz*.55+vL.y*.3).a;
diffuseColor.rgb*=vC*mix(.38,1.6,smoothstep(.22,.75,qA.b))*mix(vec3(.82,.88,1.06),vec3(1.22,1.02,.84),big);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.04),smoothstep(.5,.75,big)*smoothstep(.4,.9,normalize(vLn).y)*.7);`
 :sail?`qA=texture2D(tR,vU*vec2(1.3,1.3));float ho=qA.a*.75+qA.b*.25;float ed=min(min(vU.x,1.-vU.x),vU.y);if(ho<.34||ed<.035+.10*(qA.a-.3)||(vU.y<.55*texture2D(tR,vec2(vU.x*1.7,.3)).a))discard;diffuseColor.rgb*=mix(.55,1.15,qA.b)*mix(.45,1.,smoothstep(.34,.5,ho));`
 :`vec2 wu=vec2(vL.x*2.2,(vL.y+vL.z)*7.);qA=texture2D(tR,wu);diffuseColor.rgb*=vC*mix(.42,1.45,smoothstep(.15,.8,qA.b))*mix(vec3(.75,.8,.9),vec3(1.2,1.,.82),qA.a);diffuseColor.rgb*=mix(1.,.35,smoothstep(.62,.8,texture2D(tR,vL.xy*1.1+vC).a));`}
wet=1.-smoothstep(.01,.10,vH+(qA.b-.5)*.05);${mir?'':'diffuseColor.rgb*=mix(1.,.4,wet);'}
${mir?'diffuseColor.a*=.62*exp(vH*3.4);diffuseColor.rgb*=.6;':''}`)
     .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor=mix(${rock?'mix(1.,.62,qA.b)':'mix(.95,.6,qA.b)'},.2,wet*.85);`)
     .replace('#include <normal_fragment_maps>',rock?`#include <normal_fragment_maps>
{vec2 a=(qX.xy*2.-1.)*1.25,b=(qY.xy*2.-1.)*1.25,c=(qZ.xy*2.-1.)*1.25;vec3 dn=vec3(0.,a.y,a.x)*qW.x+vec3(b.x,0.,b.y)*qW.y+vec3(c.x,c.y,0.)*qW.z;normal=normalize(normal+dn*.8);}`
      :sail?'#include <normal_fragment_maps>':`#include <normal_fragment_maps>
{vec2 a=(qA.xy*2.-1.);normal=normalize(normal+vec3(a.x*.3,a.y*.9,0.));}`)};
  const key='rk'+kind+(mir?1:0);m.customProgramCacheKey=()=>key;return m}
function start(){
  const box=document.getElementById('dbl'),DB=window.__dbr&&window.__dbr.DB;if(!box||!DB||!DB.length)return setTimeout(start,300);
  const cv=document.createElement('canvas');let R;try{R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){return}
  R.setClearColor(0,0);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';cv.className='rk3';
  const sc=new T.Scene(),cam=new T.OrthographicCamera(0,1,0,-1,-4000,4000);
  sc.add(new T.HemisphereLight(0xffa070,0x141a2c,1.0));const L=(c,i,x,y,z)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);sc.add(l)};
  L(0xff8a3c,4.6,-.75,.75,-.35);L(0xffb070,2.2,.9,.55,-.2);L(0x86a4e0,.8,.25,.5,1);
  try{const es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(50,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?mix(vec3(.75,.32,.14),vec3(.10,.09,.16),smoothstep(0.,.8,v.y)):mix(vec3(.3,.14,.08),vec3(.015,.02,.04),smoothstep(0.,-.4,v.y));c+=vec3(1.,.5,.2)*exp(-abs(v.y)*8.)*smoothstep(.3,-1.,v.z);gl_FragColor=vec4(c,1.);}'})));const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(es,.03).texture;sc.environmentIntensity=.8;pm.dispose()}catch(e){}
  const tr=noiseTex(0),tw=noiseTex(1),G={r0:rockGeo(11,1),r1:rockGeo(37,.85),r2:rockGeo(83,.55),pl:plankGeo(),cy:new T.CylinderGeometry(.5,.5,1,10,4).rotateZ(Math.PI/2),sa:sailGeo()},cap={r0:40,r1:40,r2:40,pl:1500,cy:40,sa:8},I={};
  const mk=(k,mir)=>{const rk=k[0]==='r',m=new T.InstancedMesh(mir?G[k].clone():G[k],mat(rk?'rock':k==='sa'?'sail':'wood',rk||k==='sa'?tr:tw,mir),cap[k]);m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.geometry.setAttribute('aP',new T.InstancedBufferAttribute(new Float32Array(cap[k]*4),4).setUsage(T.DynamicDrawUsage));m.geometry.setAttribute('aC',new T.InstancedBufferAttribute(new Float32Array(cap[k]),1).setUsage(T.DynamicDrawUsage));if(mir)m.renderOrder=-1;sc.add(m);return m};
  for(const k in G)I[k]=[mk(k,0),mk(k,1)];
  // пена у основания
  const fg=new T.PlaneGeometry(1,1),FO=new T.InstancedMesh(fg,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:TM,tR:{value:tr}},vertexShader:'varying vec2 u;varying float s;void main(){u=uv*2.-1.;s=instanceMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 u;varying float s;uniform float uT;uniform sampler2D tR;void main(){float r=length(u);vec2 q=vec2(u.x,u.y*.32);float n=texture2D(tR,q*.9+vec2(uT*.010+s*.013,uT*.014)).b,m=texture2D(tR,q*2.3-vec2(uT*.016,s*.02)).b;float c=.70+.025*sin(uT*1.2+s)+(n-.5)*.22;float a=smoothstep(.17,.0,abs(r-c))*smoothstep(.40,.62,n*.45+m*.55);float sh=smoothstep(.92,.25,r)*.42;gl_FragColor=vec4(mix(vec3(.02,.02,.04),vec3(1.,.80,.66),clamp(a*1.6,0.,1.)),max(a*.55,sh));}'}),8);FO.frustumCulled=false;FO.renderOrder=-2;sc.add(FO);
  const rx=new T.Matrix4().makeRotationX(PITCH),A=new T.Matrix4(),B=new T.Matrix4(),X=new T.Matrix4(),W=new T.Matrix4(),fl=new T.Matrix4().makeScale(1,-1,1),q=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),one=new T.Vector3(1,1,1);
  let w=0,h=0,last=0,slow=0,ema=16,prev=0;
  function step(n){requestAnimationFrame(step);if(document.hidden||n-last<30)return;last=n;if(!cv.isConnected)box.insertBefore(cv,box.firstChild);
    const cw=box.clientWidth,ch=box.clientHeight;if(!cw||!ch)return;if(cw!==w||ch!==h){w=cw;h=ch;R.setPixelRatio(Math.min(devicePixelRatio||1,2,1700/cw));R.setSize(cw,ch,false);cam.right=cw;cam.bottom=-ch;cam.updateProjectionMatrix()}
    const t=n/1000;TM.value=t;const c={r0:0,r1:0,r2:0,pl:0,cy:0,sa:0};let fi=0;
    DB.forEach((o,oi)=>{if(o.k3!==o.k||(o.alive&&!o.al3)){seed=1000+oi*977+Math.floor((o.n3=(o.n3||0)+1)*131)+(o.k==='rock'?5:0);o.p3=o.k==='rock'?buildRock():buildWreck();o.p3.forEach(p=>{p.v=[(Math.random()-.5)*1.3,.5+Math.random()*1.1,(Math.random()-.2)*.6];p.r=[(Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9]});o.k3=o.k;o.b3=0;o.i3=n}
      if(!o.alive&&o.al3)o.b3=n;o.al3=o.alive;const bt=o.b3?(n-o.b3)/1000:0;if(!o.alive&&bt*1000>BREAK)return;
      const s=o.sz*1.12,up=Math.min(1,(n-o.i3)/1100),rise=o.k==='rock'?-(1-up)*(1-up)*.7:-(1-up)*(1-up)*.5,wr=o.k!=='rock',by=wr?Math.sin(t*1.25+oi*1.9)*.012:0,x=o.cx,y=-(o.cy+o.sz*.2),z=o.fy*1500-600;
      A.makeTranslation(x,y,z).multiply(rx).multiply(X.makeScale(s,s,s));B.copy(A).multiply(fl);e.set(wr?Math.sin(t*.9+oi)*.02:0,0,wr?Math.sin(t*1.05+oi*2.3)*.035:0);q.setFromEuler(e);W.compose(v.set(0,by+rise,0),q,one);
      for(const p of o.p3){const i=c[p.k];if(i>=cap[p.k])continue;c[p.k]++;X.copy(W).multiply(p.m);
        if(!o.alive){const f=bt;X.elements[12]+=p.v[0]*f;X.elements[13]+=p.v[1]*f-1.9*f*f;X.elements[14]+=p.v[2]*f;e.set(p.r[0]*f,p.r[1]*f,p.r[2]*f);const k=Math.max(.02,1-Math.pow(bt*1000/BREAK,3));X.multiply(new T.Matrix4().makeRotationFromEuler(e)).multiply(new T.Matrix4().makeScale(k,k,k))}
        for(let r=0;r<2;r++){const im=I[p.k][r];im.setMatrixAt(i,(r?new T.Matrix4().copy(B):new T.Matrix4().copy(A)).multiply(X));im.geometry.attributes.aP.setXYZW(i,x,y,z,s);im.geometry.attributes.aC.setX(i,p.c)}}
      if(o.alive){FO.setMatrixAt(fi++,X.makeTranslation(x,y-s*.012,z-300).multiply(new T.Matrix4().makeScale(s*1.28*up,s*.23*up,1)))}});
    for(const k in I)I[k].forEach(m=>{m.count=c[k];m.instanceMatrix.needsUpdate=true;m.geometry.attributes.aP.needsUpdate=true;m.geometry.attributes.aC.needsUpdate=true});FO.count=fi;FO.instanceMatrix.needsUpdate=true;
    R.render(sc,cam);if(!box.classList.contains('gl3'))box.classList.add('gl3')}
  const st=document.createElement('style');st.textContent='#dbl.gl3 .dbr{visibility:hidden}';document.head.appendChild(st);
  window.__rk={I,R,sc};requestAnimationFrame(step)}
if(ON)start();
