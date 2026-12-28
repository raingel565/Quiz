// Управляемое море: 4 волны Герстнера + круги от взрывов и ударов. Одна и та же формула — в шейдере воды и в height(x,z) для качки кораблей и буёв.
// sea.setPreset('storm', 6) — плавный переход за 6 с; sea.set({waveHeight:3}, 2) — отдельные параметры; sea.setWind(градусы); sea.spawnWave(x, z, сила, радиус).
import * as T from 'three';
export const SEA_PRESETS={ // waveHeight — высота гребня, м; chop — крутизна 0…0.85; speed — темп; ripple — мелкая рябь; mix — доли длинных→коротких волн
  calm:  {waveHeight:.50,chop:.42,speed:.85,ripple:.75,mix:[.30,.34,.22,.14]},
  choppy:{waveHeight:1.05,chop:.60,speed:1.0,ripple:1.0,mix:[.38,.32,.19,.11]},
  storm: {waveHeight:3.5,chop:.80,speed:1.2,ripple:1.45,mix:[.50,.28,.15,.07]}};
const LEN=[58,33,19,11],ANG=[0,.42,-.55,1.05],NW=4,NI=12,G=9.8,CS=11; // длины волн (м), отклонение от ветра (рад), число кругов, скорость круга (м/с)
export class Sea{
  constructor(o={}){this.t=0;this.wind=o.wind==null?35:o.wind;this.ph=new Float32Array([.4,2.1,4.3,1.2]);this.c={...SEA_PRESETS.calm,mix:[...SEA_PRESETS.calm.mix]};this.name='calm';this.tw=null;this.gust=1;this.wq=null;this.ii=0;
    this.A=new Float32Array(NW);this.Q=new Float32Array(NW);this.K=LEN.map(l=>2*Math.PI/l);this.D=[];this.dirs();
    this.I=[];for(let i=0;i<NI;i++)this.I.push({x:0,z:0,t0:-99,a:0,k:.9,d:1,w:4,c:0,r:0,on:false});
    this.u={sW:{value:new Float32Array(NW*4)},sP:{value:new Float32Array(NW*4)},sI:{value:new Float32Array(NI*4)},sJ:{value:new Float32Array(NI*4)},sN:{value:0},sR:{value:1},sT:{value:rippleTex()}};this.push()}
  dirs(){const a=this.wind*Math.PI/180;this.D=ANG.map(b=>[Math.sin(a+b),Math.cos(a+b)])}
  setPreset(n,sec=0){const p=SEA_PRESETS[n];if(!p)return;this.name=n;this.set(p,sec)}
  set(p,sec=0){const b={...this.c,...p,mix:[...(p.mix||this.c.mix)]};if(sec<=0){this.c=b;this.tw=null;this.push()}else this.tw={a:{...this.c,mix:[...this.c.mix]},b,t:0,d:sec}}
  setWind(deg){this.wq=deg} // смена ветра: волны на секунду ложатся и поднимаются с нового направления — без рывка
  spawnWave(x,z,strength=1,radius=26){const e=this.I[this.ii];this.ii=(this.ii+1)%NI;e.x=x;e.z=z;e.t0=this.t;e.a=Math.min(3,strength);e.d=CS/Math.max(8,radius);e.w=3+strength*1.2;e.k=2*Math.PI/(5.5+strength*2);e.on=true}
  step(dt){this.t+=dt;if(this.tw){const w=this.tw;w.t+=dt;let k=Math.min(1,w.t/w.d);k=k*k*(3-2*k);for(const n of['waveHeight','chop','speed','ripple'])this.c[n]=w.a[n]+(w.b[n]-w.a[n])*k;for(let i=0;i<NW;i++)this.c.mix[i]=w.a.mix[i]+(w.b.mix[i]-w.a.mix[i])*k;if(k>=1)this.tw=null}
    if(this.wq!=null){this.gust-=dt/1.6;if(this.gust<=0){this.gust=0;this.wind=this.wq;this.wq=null;this.dirs()}}else if(this.gust<1)this.gust=Math.min(1,this.gust+dt/2.4);
    for(let i=0;i<NW;i++)this.ph[i]=(this.ph[i]+Math.sqrt(G*this.K[i])*this.c.speed*dt)%(2*Math.PI);
    for(const e of this.I)if(e.on){const a=this.t-e.t0;e.r=a*CS;e.c=e.a*Math.exp(-a*e.d*1.6)*Math.min(1,a*6);if(a>.5&&e.c<.012){e.on=false;e.c=0}}
    this.push()}
  push(){const c=this.c,g=this.gust*this.gust*(3-2*this.gust),W=this.u.sW.value,P=this.u.sP.value;let s=0;for(let i=0;i<NW;i++)s+=c.mix[i];
    for(let i=0;i<NW;i++){const A=this.A[i]=c.waveHeight*g*c.mix[i]/s,k=this.K[i],q=this.Q[i]=A>1e-4?Math.min(1.05,Math.min(.85,c.chop)/(k*A*NW)):0;W[i*4]=this.D[i][0];W[i*4+1]=this.D[i][1];W[i*4+2]=k;W[i*4+3]=A;P[i*4]=this.ph[i];P[i*4+1]=q*A;P[i*4+2]=1/(LEN[i]*15);P[i*4+3]=0}
    const I=this.u.sI.value,J=this.u.sJ.value;let n=0;for(const e of this.I)if(e.on&&e.c>0){I[n*4]=e.x;I[n*4+1]=e.z;I[n*4+2]=e.r;I[n*4+3]=e.c;J[n*4]=e.k;J[n*4+1]=1/e.w;n++}this.u.sN.value=n;this.u.sR.value=c.ripple}
  // высота воды в точке мира (м)
  height(x,z){let qx=x,qz=z;for(let j=0;j<2;j++){let dx=0,dz=0;for(let i=0;i<NW;i++){const D=this.D[i],c=Math.cos(this.K[i]*(D[0]*qx+D[1]*qz)-this.ph[i])*this.Q[i]*this.A[i];dx+=D[0]*c;dz+=D[1]*c}qx=x-dx;qz=z-dz}
    let y=0;for(let i=0;i<NW;i++){const D=this.D[i];y+=this.A[i]*Math.sin(this.K[i]*(D[0]*qx+D[1]*qz)-this.ph[i])}
    for(const e of this.I)if(e.on&&e.c>0){const r=Math.hypot(qx-e.x,qz-e.z),b=(r-e.r)/e.w;if(b<3&&b>-3)y+=e.c*Math.exp(-b*b)*Math.cos(e.k*(r-e.r))/(1+r*.035)}return y}
}
// вершинный шейдер: sea(q, центр) → смещённая точка, sNr — нормаль, sCr — насколько это гребень (0…1)
export const SEA_VS=`uniform vec4 sW[${NW}],sP[${NW}],sI[${NI}],sJ[${NI}];uniform int sN;varying float vCr;vec3 sNr;
vec3 sea(vec2 q,float d){vec3 p=vec3(q.x,0.,q.y),n=vec3(0.,1.,0.);float cr=0.;for(int i=0;i<${NW};i++){vec4 a=sW[i],b=sP[i];float f=clamp(1.25-d*b.z,0.,1.),h=a.z*dot(a.xy,q)-b.x,c=cos(h),s=sin(h);p.xz+=a.xy*b.y*c*f;p.y+=a.w*s*f;n.xz-=a.xy*a.z*a.w*c*f;n.y-=a.z*b.y*s*f;cr+=a.z*b.y*s*f;}
for(int i=0;i<${NI};i++){if(i>=sN)break;vec2 e=q-sI[i].xy;float r=length(e),v=r-sI[i].z,b=v*sJ[i].y;if(abs(b)<3.){float g=sI[i].w*exp(-b*b)/(1.+r*.035),c=cos(sJ[i].x*v),s=sin(sJ[i].x*v);p.y+=g*c;n.xz-=e/max(r,.01)*g*(-sJ[i].x*s-2.*b*sJ[i].y*c);cr+=max(g*c,0.)*.55;}}
sNr=normalize(vec3(n.x,max(n.y,.15),n.z));vCr=cr;return p;}`;
// рябь: бесшовная карта наклонов (r,g), сложенная из случайных волн с целым числом периодов
function rippleTex(){const S=256,L=[];let s=77;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<34;i++){const f=3+Math.floor(Math.pow(R(),1.6)*26),a=R()*6.283;L.push([Math.round(Math.cos(a)*f),Math.round(Math.sin(a)*f),R()*6.283,1/Math.pow(f,1.15)])}
  const X=new Float32Array(S*S),Z=new Float32Array(S*S);let m=0;for(const[a,b,p,h]of L){if(!a&&!b)continue;const cs=new Float32Array(S);for(let i=0;i<S;i++)cs[i]=Math.cos(2*Math.PI*i/S+p)*h;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const c=cs[(((a*x+b*y)%S)+S)%S],k=y*S+x;X[k]+=a*c;Z[k]+=b*c}}
  for(let i=0;i<S*S;i++)m=Math.max(m,Math.abs(X[i]),Math.abs(Z[i]));const d=new Uint8Array(S*S*4);for(let i=0;i<S*S;i++){d[i*4]=(X[i]/m*.5+.5)*255;d[i*4+1]=(Z[i]/m*.5+.5)*255;d[i*4+2]=128;d[i*4+3]=255}
  const t=new T.DataTexture(d,S,S,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
// сетка воды: у корабля шаг меньше метра, к горизонту — крупнее
export function seaGrid(half,n){const g=new T.PlaneGeometry(2,2,n,n).rotateX(-Math.PI/2),p=g.attributes.position,f=v=>Math.sign(v)*half*(.15*Math.abs(v)+.85*Math.pow(Math.abs(v),4.2));for(let i=0;i<p.count;i++)p.setXYZ(i,f(p.getX(i)),0,f(p.getZ(i)));return g}
