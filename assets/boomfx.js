// Взрывы и попадания: один движок на кооператив (3D), гонку, заплыв и дуэль (прозрачный холст поверх сцены).
// Всё живёт в двух готовых пулах-кольцах (билборды и обломки). На попадание записываются только стартовые числа частиц; движение, рост и цвет считает видеокарта,
// поэтому в кадре нет ни циклов по частицам, ни новых объектов — залпы не дают рывков. Всё настраивается в BOOM ниже. Откат: ?boom=0 или localStorage boom=0.
import * as T from 'three';
export const BOOM={
  pool:{sprites:900,debris:220},   // размер пулов (на телефоне вдвое меньше)
  scale:1,                         // общий масштаб
  // d — длительность, с; n — сколько частиц; s — размер от→до в радиусах взрыва; v — скорость разлёта (радиусов в секунду); g — тяжесть; drag — сопротивление
  flash:{d:.12,s:[2.4,4.2],color:0xffb060},
  ring:{d:.34,s:[.5,2.7],color:0xffd2a0},
  fire:{d:.68,n:9,s:[1.1,2.9],v:3.9,drag:5.2,core:0xfff3c4,mid:0xff8a1e,edge:0x6e0c04},
  smoke:{d:1.2,n:8,s:[1.0,3.7],v:2.5,drag:2.6,rise:.95,color:0x24211f,lit:0x5a5049},
  spark:{d:.8,n:24,s:[.085,.03],v:8.5,drag:1.7,g:9,color:0xffc066},
  debris:{d:1.15,n:10,s:[.10,.26],v:5.2,g:9.5,color:0x4a3424},
  splash:{d:.95,n:4,s:[1.5,4.2],drops:12,color:0xdff0f8,near:1.5},   // near — на какой высоте над водой (в радиусах) ещё есть брызги
  shake:{amp:.55,far:70},          // толчок камеры: сила и на каком расстоянии гаснет
  kick:{roll:.085,pitch:.05},      // крен корабля от попадания, рад
  // виды: множители к количеству частиц
  kinds:{hit:{},big:{fire:1.5,smoke:1.6,spark:1.5,debris:1.8},muzzle:{fire:.4,smoke:.45,spark:.35,debris:0,splash:0,ring:0,flash:.8},rock:{fire:.6,smoke:1.1,spark:.8,debris:2,color:0x5a5650},shield:{fire:0,smoke:0,spark:.7,debris:0,splash:0,tint:0x6fc4ff},water:{fire:0,smoke:0,spark:0,debris:0,flash:0,ring:0,force:1}}};
export const boomOn=(()=>{try{const m=/[?&]boom=([01])/.exec(location.search);return m?m[1]==='1':localStorage.getItem('boom')!=='0'}catch(e){return true}})();
const VSP=`attribute vec4 aA,aB,aC,aD;attribute vec3 aE;uniform float uT;varying vec2 u;varying float k,ty,sd;varying vec3 tc;
void main(){u=position.xy*2.;float t=uT-aA.w;k=t/aB.w;ty=aC.z;sd=aC.w;tc=aE;if(k<0.||k>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
float dr=max(aD.y,.001),ex=exp(-dr*t);vec3 p=aA.xyz+(ty==4.?vec3(0.):aB.xyz*(1.-ex)/dr);p.y-=.5*aD.x*t*t;
float e=1.-pow(1.-k,3.),s=mix(aC.x,aC.y,ty==2.?sqrt(k):e);vec3 cx,cy;
if(ty==4.){vec3 n=normalize(aB.xyz+vec3(.0001)),a=abs(n.y)<.95?vec3(0.,1.,0.):vec3(1.,0.,0.);cx=normalize(cross(a,n))*s;cy=cross(n,normalize(cx))*s;vec4 m=viewMatrix*vec4(p+cx*position.x+cy*position.y,1.);gl_Position=projectionMatrix*m;return;}
vec4 m=viewMatrix*vec4(p,1.);
if(ty==5.){vec3 v=(viewMatrix*vec4(aB.xyz*ex-vec3(0.,aD.x*t,0.),0.)).xyz;float l=length(v.xy);vec2 d=l>.001?v.xy/l:vec2(0.,1.);float L=s+min(l*.045,s*9.);m.xy+=d*position.y*L+vec2(-d.y,d.x)*position.x*s;}
else if(ty==3.){float h=sin(3.1416*min(k*1.08,1.));m.xy+=vec2(position.x*s*(.42+.35*k),(position.y+.5)*s*1.25*pow(max(h,0.),.6));}
else{float a=aD.z+aD.w*t;m.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*s;}
gl_Position=projectionMatrix*m;}`;
const FSP=`precision highp float;varying vec2 u;varying float k,ty,sd;varying vec3 tc;uniform vec3 cC,cM,cE,sC,sL;uniform float dim;
uniform sampler2D NZ;
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}
float fb(vec2 p){return n(p)*.52+n(p*2.1+3.7)*.29+n(p*4.4+9.1)*.19;}
void main(){float r=length(u),a=0.,add=0.;vec3 c=vec3(0.);
if(ty<.5){float st=pow(max(0.,1.-abs(u.x*u.y)*9.),3.)*exp(-r*2.4);a=(exp(-r*r*5.5)+st*.55)*(1.-k)*smoothstep(1.,.75,r);c=mix(tc,vec3(1.,.97,.88),exp(-r*r*14.));add=1.;}
else if(ty<1.5){float q=fb(u*1.9+sd*17.+vec2(0.,-k*1.5)),w=fb(u*4.2-sd*9.+k*1.2);float d=1.-smoothstep(.22,.98,r+(q-.5)*1.05+k*k*.5);d*=smoothstep(k*1.15-.32,k*1.15+.12,q*.75+w*.4);
 float H=clamp(d*(1.38-k*1.75)+(q-.5)*.55+(w-.5)*.25-r*.28,0.,1.);c=mix(cE*.35,cE,smoothstep(0.,.22,H));c=mix(c,cM,smoothstep(.18,.5,H));c=mix(c,cC,smoothstep(.52,.88,H));a=d*(1.-k*k*k)*smoothstep(1.,.85,r);add=.62*smoothstep(.12,.6,H);}
else if(ty<2.5){float q=fb(u*1.6+sd*13.+vec2(k*.5,-k*.8)),w=fb(u*3.6-sd*7.-k*.5);float d=1.-smoothstep(.18,1.,r+(q-.5)*.95+(w-.5)*.3);float li=clamp(.45+u.y*.35+(q-w)*.9,0.,1.);
 c=mix(sC,sL,li)+cM*pow(max(0.,1.-k*2.6),2.)*(1.-li)*.55;a=d*smoothstep(0.,.1,k)*pow(1.-k,1.15)*.8*smoothstep(1.,.85,r);}
else if(ty<3.5){float y=u.y*.5+.5,q=n(vec2(u.x*5.+sd*19.,y*3.-k*6.)),w=n(vec2(u.x*12.-sd*7.,y*8.-k*11.));float wd=mix(.30,.72,y*y)*(1.-.35*y*y);float d=smoothstep(wd,wd*.25,abs(u.x)+(q-.5)*.5)*smoothstep(1.,.55,y+(w-.5)*.45);d*=smoothstep(.22+k*.5,.62+k*.35,q*.6+w*.5+(1.-y)*.35);c=tc*mix(.72,1.05,w);a=d*pow(1.-k,.8)*.85;}
else if(ty<4.5){float q=n(vec2(atan(u.y,u.x)*4.,sd*9.));float g=abs(r-.88);a=(smoothstep(.055,.0,g)*.85+smoothstep(.22,.0,g)*.22)*(1.-k)*(1.-k)*(.65+.5*q);c=tc;add=.85;}
else if(ty<5.5){a=smoothstep(1.,.0,abs(u.x))*smoothstep(1.,.2,abs(u.y))*(1.-k*k);c=mix(tc,vec3(1.,.96,.82),(1.-k)*.7);add=sd<0.?.0:.9;}
if(a<.004)discard;a=min(a,1.);c*=mix(dim,1.,add);gl_FragColor=vec4(c*a,a*(1.-add));}`;
const VDB=`attribute vec4 aA,aB,aC,aD;attribute vec3 aE;uniform float uT;varying vec3 vN,vC;varying float k;
void main(){float t=uT-aA.w;k=t/aB.w;if(k<0.||k>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
vec3 p=aA.xyz+aB.xyz*(1.-exp(-.6*t))/.6;p.y-=.5*aD.x*t*t;float a=aD.z+aD.w*t;vec3 ax=normalize(vec3(sin(aC.w*37.),cos(aC.w*53.),sin(aC.w*71.)+.2));
vec3 q=position*vec3(1.,.45+.5*fract(aC.w*7.),.3+.5*fract(aC.w*13.))*aC.y*smoothstep(1.,.8,k);float c=cos(a),s=sin(a);q=q*c+cross(ax,q)*s+ax*dot(ax,q)*(1.-c);vec3 N=normal*c+cross(ax,normal)*s+ax*dot(ax,normal)*(1.-c);
vN=N;vC=aE;gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}`;
const FDB=`precision highp float;varying vec3 vN,vC;varying float k;uniform float dim;void main(){float l=.35+.65*max(0.,dot(normalize(vN),normalize(vec3(-.4,.8,.45))));vec3 c=vC*l*dim*1.5+vec3(1.,.36,.06)*pow(max(0.,1.-k*1.9),2.)*.9*(.4+.6*l);gl_FragColor=vec4(c,1.);}`;
// шум из готовой текстуры: формула fract/sin на мобильных чипах давала квадраты
const NZT=(()=>{const n=256,d=new Uint8Array(n*n*4);let s=1234567;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=(s>>8)&255}const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t})();
const C1=new T.Color();const rgb=h=>{C1.setHex(h,T.LinearSRGBColorSpace);return[C1.r,C1.g,C1.b]};
export class BoomFX{
  constructor(scene,o={}){const S=this.S=Math.round(BOOM.pool.sprites*(o.lite?.5:1)),D=this.D=Math.round(BOOM.pool.debris*(o.lite?.5:1));this.q=o.lite?.6:1;this.t=0;this.end=0;this.si=0;this.di=0;
    this.u={NZ:{value:NZT},uT:{value:0},dim:{value:1},cC:{value:rgb(BOOM.fire.core)},cM:{value:rgb(BOOM.fire.mid)},cE:{value:rgb(BOOM.fire.edge)},sC:{value:rgb(BOOM.smoke.color)},sL:{value:rgb(BOOM.smoke.lit)}};
    for(const k of['cC','cM','cE','sC','sL'])this.u[k].value=new T.Vector3(...this.u[k].value);
    const mk=(base,n,vs,fs,tr)=>{const g=new T.InstancedBufferGeometry();g.index=base.index;g.attributes.position=base.attributes.position;if(base.attributes.normal)g.attributes.normal=base.attributes.normal;g.instanceCount=n;const A={};for(const[k,c]of[['aA',4],['aB',4],['aC',4],['aD',4],['aE',3]]){const a=new T.InstancedBufferAttribute(new Float32Array(n*c),c);a.setUsage(T.DynamicDrawUsage);g.setAttribute(k,a);A[k]=a}for(let i=0;i<n;i++){A.aA.array[i*4+3]=-99;A.aB.array[i*4+3]=.01}
      const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:this.u,vertexShader:vs,fragmentShader:fs,transparent:tr,depthWrite:!tr,depthTest:o.depth!==false,side:T.DoubleSide,toneMapped:false,fog:false,...(tr?{blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendEquation:T.AddEquation}:{})}));m.frustumCulled=false;m.renderOrder=tr?8:7;m.visible=false;scene.add(m);return{m,A}};
    this.sp=mk(new T.PlaneGeometry(1,1),S,VSP,FSP,true);this.db=mk(new T.BoxGeometry(1,1,1),D,VDB,FDB,false)}
  put(P,i,x,y,z,vx,vy,vz,dur,s0,s1,type,seed,g,drag,rot,spin,col,dl){const a=P.A,j=i*4;let b=a.aA.array;b[j]=x;b[j+1]=y;b[j+2]=z;b[j+3]=this.t+dl;b=a.aB.array;b[j]=vx;b[j+1]=vy;b[j+2]=vz;b[j+3]=dur;b=a.aC.array;b[j]=s0;b[j+1]=s1;b[j+2]=type;b[j+3]=seed;b=a.aD.array;b[j]=g;b[j+1]=drag;b[j+2]=rot;b[j+3]=spin;b=a.aE.array;b[i*3]=col[0];b[i*3+1]=col[1];b[i*3+2]=col[2];if(this.t+dl+dur>this.end)this.end=this.t+dl+dur}
  s(...a){this.put(this.sp,this.si,...a);this.si=(this.si+1)%this.S}
  // x,y,z — точка; r — радиус; nx,ny,nz — нормаль попадания; kind — вид из BOOM.kinds; wy — высота воды (null — воды рядом нет)
  spawn(x,y,z,r,nx=0,ny=1,nz=0,kind='hit',wy=null){const B=BOOM,K=B.kinds[kind]||{},R=Math.random,m=k=>K[k]==null?1:K[k],q=this.q;r*=B.scale;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
    const cnt=(c,k)=>{const v=c.n*m(k)*q;return v>0?Math.max(1,Math.round(v)):0},dir=sp=>{const a=R()*6.283,u=R()*2-1,w=Math.sqrt(1-u*u);return[(Math.cos(a)*w*sp+nx)*.75,(u*sp+ny)*.75,(Math.sin(a)*w*sp+nz)*.75]};
    const tint=K.tint?rgb(K.tint):null,near=wy!=null&&(K.force||y-wy<r*B.splash.near)&&m('splash')>0;
    if(near){const c=B.splash,col=rgb(c.color),k=K.force?.75:1;for(let i=0;i<c.n;i++)this.s(x+(R()-.5)*r*.9,wy-.05*r,z+(R()-.5)*r*.9,0,0,0,c.d*(.75+R()*.4),r*c.s[0]*k,r*c.s[1]*k*(.75+R()*.5),3,R(),0,1,0,0,col,i*.035);
      for(let i=0;i<c.drops*q;i++){const a=R()*6.283,v=r*(1.2+R()*2);this.s(x,wy+.1*r,z,Math.cos(a)*v,r*(4+R()*4.5)*k,Math.sin(a)*v,.8+R()*.3,r*.07,r*.05,5,-1,r*11,.6,0,0,col,R()*.05)}}
    for(let i=0,n=cnt(B.smoke,'smoke');i<n;i++){const c=B.smoke,d=dir(1.1),v=r*c.v*(.5+R()*.8);this.s(x+d[0]*r*.25,y+d[1]*r*.25,z+d[2]*r*.25,d[0]*v,d[1]*v*.6+r*c.rise*c.drag*.55,d[2]*v,c.d*(.75+R()*.25),r*c.s[0],r*c.s[1]*(.7+R()*.5),2,R(),0,c.drag,R()*6.283,(R()-.5)*1.4,[0,0,0],.05+R()*.08)}
    for(let i=0,n=cnt(B.fire,'fire');i<n;i++){const c=B.fire,d=dir(1),v=i?r*c.v*(.4+R()):0;this.s(x+nx*r*.15,y+ny*r*.15,z+nz*r*.15,d[0]*v,d[1]*v+r*.5,d[2]*v,c.d*(i?.6+R()*.45:1),r*c.s[0],r*c.s[1]*(i?.55+R()*.5:1.15),1,R(),0,c.drag,R()*6.283,(R()-.5)*2,[0,0,0],i?R()*.05:0)}
    if(m('ring')){const c=B.ring;this.s(x,y,z,nx,ny,nz,c.d,r*c.s[0]*2,r*c.s[1]*2,4,R(),0,1,0,0,tint||rgb(c.color),.02)}
    if(m('flash')){const c=B.flash;this.s(x,y,z,0,0,0,c.d,r*c.s[0]*m('flash'),r*c.s[1]*2*m('flash'),0,R(),0,1,R()*3,0,tint||rgb(c.color),0)}
    {const c=B.spark,col=tint||rgb(c.color);for(let i=0,n=cnt(c,'spark');i<n;i++){const d=dir(1.15),v=r*c.v*(.35+R()*.95);this.s(x,y,z,d[0]*v,d[1]*v+r*1.2,d[2]*v,c.d*(.45+R()*.6),r*c.s[0],r*c.s[1],5,R(),r*c.g,c.drag,0,0,col,0)}}
    {const c=B.debris,col=rgb(K.color||c.color);for(let i=0,n=cnt(c,'debris');i<n;i++){const d=dir(1),v=r*c.v*(.4+R()*.8),b=.6+R()*.8;this.put(this.db,this.di,x,y,z,d[0]*v,d[1]*v+r*2,d[2]*v,c.d*(.7+R()*.4),0,r*(c.s[0]+R()*(c.s[1]-c.s[0])),0,R(),r*c.g,0,R()*6,(R()-.5)*22,[col[0]*b,col[1]*b,col[2]*b],0);this.di=(this.di+1)%this.D}}
    for(const P of[this.sp,this.db]){for(const k in P.A)P.A[k].needsUpdate=true;P.m.visible=true}}
  tick(t){this.t=t;this.u.uT.value=t;const on=t<this.end;if(this.sp.m.visible!==on){this.sp.m.visible=on;this.db.m.visible=on}return on}}
// ---- слой поверх 2D-сцен: координаты в пикселях контейнера ----
export function overlay(host,z){
  const cv=document.createElement('canvas');cv.className='bmfx';cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:'+z+';display:none';
  let R;try{R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:false,premultipliedAlpha:true})}catch(e){return null}
  R.setClearColor(0,0);R.toneMapping=T.NoToneMapping;R.outputColorSpace=T.LinearSRGBColorSpace;host.appendChild(cv);
  const sc=new T.Scene(),cam=new T.OrthographicCamera(0,1,0,-1,-5000,5000);let lite=false;try{lite=matchMedia('(pointer:coarse)').matches}catch(e){}
  const fx=new BoomFX(sc,{lite,depth:false}),t0=performance.now();let run=false,w=0,h=0;
  const size=()=>{const a=host.clientWidth,b=host.clientHeight;if(a!==w||b!==h){w=a;h=b;R.setPixelRatio(Math.min(devicePixelRatio||1,1.5,1500/Math.max(1,a)));R.setSize(a,b,false);cam.right=a;cam.bottom=-b;cam.updateProjectionMatrix()}};
  const loop=n=>{if(!fx.tick((n-t0)/1000)){run=false;cv.style.display='none';return}R.render(sc,cam);requestAnimationFrame(loop)};
  // прогрев шейдеров, чтобы первый взрыв не дёрнул кадр
  size();fx.sp.m.visible=fx.db.m.visible=true;R.compile(sc,cam);R.render(sc,cam);fx.sp.m.visible=fx.db.m.visible=false;
  return{fx,boom(x,y,r,kind,water){if(!cv.isConnected)host.appendChild(cv);size();fx.t=(performance.now()-t0)/1000;fx.spawn(x,-y,0,r,(Math.random()-.5)*.5,.55,1,kind||'hit',water==null?null:-water);if(!run){run=true;cv.style.display='block';requestAnimationFrame(loop)}}}}
if(typeof window!=='undefined')window.BOOMFX={BOOM,BoomFX,overlay,on:boomOn};
