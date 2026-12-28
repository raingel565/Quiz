// Погода «Аквапояс» без видео: море отступает, на горизонте встаёт стена воды, загибается, накрывает корабль и уходит, оставляя пену.
// const s=await AquaBelt.create(canvas,{ship:Object3D|null}); s.play(); s.set({height:34,length:9}); s.onEnd=fn; s.dispose()
import * as T from 'three';
import {Sea,SEA_VS,seaGrid} from './sea3d.js?v=1';
export const AQUA={height:36,length:9,width:620,
  deep:[.0025,.016,.034],mid:[.008,.062,.112],thin:[.029,.172,.275],foam:[.66,.79,.90],sky:[.013,.032,.056],slit:[.30,.47,.62],top:[.003,.007,.016]};
// графика: всё, что влияет на чёткость и скорость. maxDPR — потолок плотности пикселей (компьютер/телефон), fxaa — сглаживание одним проходом после цветокора,
// msaa — тяжёлое аппаратное (выключено), aniso — чёткость текстур под острым углом (само ограничится тем, что умеет видеокарта)
export const GFX={maxDPR:1.75,maxDPRLite:1.25,fxaa:true,msaa:false,aniso:8,anisoLite:4};
const L3=a=>new T.Vector3(...a),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
// цветокор поверх ACES: мягкий контраст, холодные тени, белое не выгорает. Считается прямо в материалах, без отдельного прохода по экрану
const GRADE=`vec3 grade(vec3 x){x=mix(x,x*x*(3.-2.*x),.24);float l=dot(x,vec3(.3,.59,.11));x=mix(x,vec3(l),.20);x=mix(x,x*vec3(.88,.97,1.05)+vec3(0.,.003,.009),(1.-smoothstep(0.,.5,l))*.6);return x*(1.-.07*smoothstep(.72,1.,l));}`;
{const k='tonemapping_pars_fragment',a='vec3 CustomToneMapping( vec3 color ) { return color; }';if(T.ShaderChunk[k].includes(a))T.ShaderChunk[k]=T.ShaderChunk[k].replace(a,GRADE+'vec3 CustomToneMapping( vec3 color ) { return pow(grade(pow(ACESFilmicToneMapping(color),vec3(1./2.2))),vec3(2.2)); }')}
// мокрый корабль: ниже шероховатость, темнее и холоднее краска, тёплый/розовый неон уходит в ледяной
const WET={k:{value:1},dim:{value:1},n:[]};
const setWet=v=>{WET.k.value=v;for(const e of WET.n){e.b.value.copy(e.b0).lerp(e.b1,v);e.y.value.w=e.w0*(1-.38*v)}};
const wet=root=>{const seen=new Map();root.traverse(o=>{if(!o.isMesh)return;const f=m=>{if(seen.has(m))return seen.get(m);const c=m.clone(),ob=c.onBeforeCompile,kk=c.customProgramCacheKey();seen.set(m,c);
  c.onBeforeCompile=function(s,r){ob&&ob.call(this,s,r);s.uniforms.uWet=WET.k;s.uniforms.uDim=WET.dim;s.fragmentShader=s.fragmentShader.replace('#include <tonemapping_fragment>','gl_FragColor.rgb*=uDim;\n#include <tonemapping_fragment>');if(s.uniforms.nB){const e={b0:s.uniforms.nB.value.clone(),b1:new T.Color(0x4f8fd0),b:{value:s.uniforms.nB.value.clone()},y:{value:s.uniforms.nY.value.clone()},w0:s.uniforms.nY.value.w};s.uniforms.nB=e.b;s.uniforms.nY=e.y;WET.n.push(e);setWet(WET.k.value)}s.fragmentShader='uniform float uWet,uDim;\n'+s.fragmentShader;
    s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_fragment>','{float wl=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(wl),.42)*vec3(1.02,1.12,1.22),uWet);vec3 rN=fwidth(normal);roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor*.46+min(dot(rN,rN)*1.4,.30),.24,.62),.35+.65*uWet);metalnessFactor*=.8;}\n#include <lights_physical_fragment>')};
  c.customProgramCacheKey=()=>'wet-'+kk;c.needsUpdate=true;return c};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)});return root};
const NZT=(()=>{const n=256,d=new Uint8Array(n*n*4);let s=7654321;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=(s>>8)&255}const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t})();
// текстура пены (бесшовная): r — кружево, g — толщина пузырчатой пены, b — крупные рваные пятна, a — мелкие пузырьки
const FOAMT=()=>{const S=512,d=new Uint8Array(S*S*4);let s=4242;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
  const cells=n=>{const P=new Float32Array(n*n*2);for(let i=0;i<P.length;i++)P[i]=R();return(x,y)=>{const u=x*n,v=y*n,i=Math.floor(u),j=Math.floor(v);let a=9,b=9;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const k=(((j+q)%n+n)%n)*n+((i+p)%n+n)%n,dx=i+p+P[k*2]-u,dy=j+q+P[k*2+1]-v,e=dx*dx+dy*dy;if(e<a){b=a;a=e}else if(e<b)b=e}return[Math.sqrt(a),Math.sqrt(b)]}};
  const vn=n=>{const P=new Float32Array(n*n);for(let i=0;i<P.length;i++)P[i]=R();return(x,y)=>{const u=x*n,v=y*n,i=Math.floor(u),j=Math.floor(v);let f=u-i,g=v-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const q=(a,b)=>P[((j+b)%n+n)%n*n+((i+a)%n+n)%n];return(q(0,0)*(1-f)+q(1,0)*f)*(1-g)+(q(0,1)*(1-f)+q(1,1)*f)*g}};
  const c1=cells(9),c2=cells(21),c3=cells(58),n1=vn(5),n2=vn(11),n3=vn(27),n4=vn(63),ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=x/S,v=y/S,wx=u+(n2(u,v)-.5)*.075+(n3(u,v)-.5)*.022,wy=v+(n2(v,u)-.5)*.075+(n3(v,u)-.5)*.022,a=c1(wx,wy),b=c2(wx,wy),c=c3(u+(n4(u,v)-.5)*.01,v),big=n1(u,v)*.45+n2(u,v)*.3+n3(u,v)*.16+n4(u,v)*.09;
    const lace=Math.max(1-ss(.02,.20+.10*n3(u,v),a[1]-a[0]),(1-ss(.02,.24,b[1]-b[0]))*.72*ss(.35,.62,n2(v,u))),bub=1-ss(.0,.62,c[0]),th=big*.55+(1-ss(0,.7,b[0]))*.22+bub*.23,k=(y*S+x)*4;
    d[k]=255*Math.min(1,lace*(.62+.5*n4(u,v)));d[k+1]=255*Math.min(1,Math.max(0,(th-.18)*1.55));d[k+2]=255*Math.min(1,Math.max(0,(big-.22)*1.8));d[k+3]=255*bub}
  const t=new T.DataTexture(d,S,S,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t};
const GN=`uniform sampler2D NZ,FT;
// пена: x — сколько её (0…1), y — свет на рельефе. q — место, am — количество, e — шаг для рельефа
vec2 foam(vec2 q,float am,float e){vec4 a=texture2D(FT,q),b=texture2D(FT,q*2.63+vec2(.37,.11));float h=a.g*.62+b.g*.38,h2=texture2D(FT,q+vec2(e*.35,e)).g*.62+texture2D(FT,(q+vec2(e*.35,e))*2.63+vec2(.37,.11)).g*.38;float k=1.02-am*1.08;
float d=smoothstep(k,k+.20,h*.72+a.b*.28),l=max(a.r,b.r*.55)*smoothstep(.04,.46,am)*(1.-d);return vec2(clamp(d+l*.78,0.,1.),clamp(.70+(h-h2)*3.4+b.a*.16*d,.18,1.18));}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.1)*.27+ns(p*4.1+3.3)*.15+ns(p*8.3+1.7)*.08;}
${GRADE}vec3 tone(vec3 x){x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);return grade(pow(x,vec3(1./2.2)));}
uniform vec3 cDeep,cMid,cThin,cFoam,cSky,cSlit,cTop;uniform float t,uGl;
uniform vec3 uSn,uSp,uLc;uniform float uLt,uLx,uCl;
vec3 skyAt(vec3 v){float y=max(v.y,0.);float az=pow(max(-normalize(vec3(v.x,0.,v.z)).z,0.),2.);vec3 c=mix(cSky*1.6,cTop,smoothstep(.02,.65,y));c+=cSlit*exp(-y*13.)*(.10+.62*az)*uGl;float sd=max(dot(normalize(v),uSp),0.);c+=uSn*(smoothstep(.99925,.99955,sd)*6.+pow(sd,220.)*.9+pow(sd,14.)*.30);if(uLt>.001)c+=uLc*uLt*(.10+exp(-y*4.5)*.75*exp(-abs(v.x/max(-v.z,.25)-uLx)*1.7));return c;}`;
// профиль волны в долях высоты: x — вперёд, к зрителю; y — вверх; c — насколько загнулся гребень
const PROF=`vec2 bz(vec2 a,vec2 b,vec2 c,vec2 d,float k){float m=1.-k;return a*m*m*m+b*3.*m*m*k+c*3.*m*k*k+d*k*k*k;}
vec2 prof(float v,float c){vec2 tip=vec2(.50*c,.99-.24*c*c);if(v<.46)return bz(vec2(1.35,0.),vec2(.34,.0),vec2(-.20,.36),vec2(-.11,.72),v/.46);if(v<.62)return bz(vec2(-.11,.72),vec2(-.055,.94),vec2(.16*c,1.0),tip,(v-.46)/.16);if(v<.76)return bz(tip,vec2(.44*c,1.045-.09*c*c),vec2(.12*c,1.09),vec2(-.16,1.03),(v-.62)/.14);return bz(vec2(-.16,1.03),vec2(-.62,.93),vec2(-1.4,.12),vec2(-2.8,-.06),(v-.76)/.24);}
uniform float uH,uZ,uC;float hx(float x){return 1.+.10*sin(x*.017+1.)+.055*sin(x*.049+2.3)+.03*sin(x*.11+t*.8);}
float cx(float x){return clamp(uC*(.86+.26*sin(x*.031+4.)+.14*sin(x*.083+t*.5)),0.,1.12);}
uniform sampler2D NZ;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}vec3 wall(float x,float v){float H=uH*hx(x);float lp=smoothstep(.44,.60,v)*(1.-smoothstep(.66,.80,v)),fg=ns(vec2(x*.085,t*.45))*.68+ns(vec2(x*.21,t*.8+7.))*.32;vec2 q=prof(v,cx(x)+lp*(fg-.42)*.46*uC);q.y-=lp*max(fg-.5,0.)*.24*uC;vec3 p=vec3(x,q.y*H,uZ+q.x*H-abs(x)*abs(x)*.00030);
float up=1.-smoothstep(.80,.98,v),lo=smoothstep(.03,.22,v);float r=(ns(vec2(x*.075+3.,v*2.6-t*.55))-.5)*.105+(ns(vec2(x*.23+ns(vec2(x*.06,v*3.))*2.,v*3.4-t*.95))-.5)*.052+(ns(vec2(x*.42,v*6.5-t*1.9))-.5)*.012;r*=H*up*lo;p+=vec3(0.,.34,.94)*r;return p;}`;
const FXAA=`precision highp float;varying vec2 u;uniform sampler2D S;uniform vec2 px;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec3 m=texture2D(S,u).rgb;float a=L(texture2D(S,u+vec2(-.5,-.5)*px).rgb),b=L(texture2D(S,u+vec2(.5,-.5)*px).rgb),c=L(texture2D(S,u+vec2(-.5,.5)*px).rgb),d=L(texture2D(S,u+vec2(.5,.5)*px).rgb),e=L(m),lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));
if(hi-lo<max(.032,hi*.10)){gl_FragColor=vec4(m,1.);return;}vec2 g=vec2((c+d)-(a+b),(a+c)-(b+d));g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.031,.0078)),-8.,8.)*px;
vec3 A=.5*(texture2D(S,u-g*.1667).rgb+texture2D(S,u+g*.1667).rgb),B=A*.5+.25*(texture2D(S,u-g*.5).rgb+texture2D(S,u+g*.5).rgb);float l=L(B);gl_FragColor=vec4(l<lo||l>hi?A:B,1.);}`;
const JB=(a,b,c,d,k)=>{const m=1-k;return a*m*m*m+b*3*m*m*k+c*3*m*k*k+d*k*k*k};
export {GN,GRADE,L3,cl,ss};
export class AquaBelt{
  static async create(canvas,o={}){return new AquaBelt(canvas,o)}
  constructor(cv,o){this.cv=cv;this.o=o;this.p={...AQUA,...(o.params||{})};this.lite=!!o.lite;this.gfx={...GFX,...(o.gfx||{})};this.t=0;this.T=-1;this.time=0;this.onEnd=null;
    const R=this.R=new T.WebGLRenderer({canvas:cv,antialias:this.gfx.msaa,powerPreference:'high-performance'});R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.CustomToneMapping;R.toneMappingExposure=1.25;
    const sc=this.sc=new T.Scene();this.cam=new T.PerspectiveCamera(55,1,.3,2600);this.sea=new Sea({wind:180});this.sea.setPreset('choppy');const p=this.p;
    const U=this.U={...this.sea.u,NZ:{value:NZT},FT:{value:this.ft=FOAMT()},t:{value:0},uGl:{value:1},uH:{value:1},uZ:{value:-400},uC:{value:0},uSk:{value:0},uFo:{value:0},uFl:{value:0},uDr:{value:0},uAs:{value:1},uOn:{value:0},uJ:{value:new T.Vector4(0,-95,14,0)},uJd:{value:0},uJg:{value:0},uJc:{value:0},uCh:{value:1},uCf:{value:0},uHo:{value:0},uSt:{value:0},uWr:{value:0},uSn:{value:new T.Vector3()},uSp:{value:new T.Vector3(0,.07,-1).normalize()},uLc:{value:new T.Vector3(.45,.56,.75)},uLt:{value:0},uLx:{value:0},uCl:{value:1},cDeep:{value:L3(p.deep)},cMid:{value:L3(p.mid)},cThin:{value:L3(p.thin)},cFoam:{value:L3(p.foam)},cSky:{value:L3(p.sky)},cSlit:{value:L3(p.slit)},cTop:{value:L3(p.top)}};
    const mk=this.mk=(vs,fs,x={})=>new T.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:'precision highp float;'+GN+fs,toneMapped:false,...x});
    // небо: тяжёлые бирюзовые тучи и светлая щель у горизонта
    this.sky=new T.Mesh(new T.SphereGeometry(1900,40,20),mk('varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',`uniform float uHo;uniform vec4 uJ;varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=skyAt(v);if(v.y>.0){vec2 u=v.xz/(v.y+.11),uc=vec2(uJ.x/-uJ.y*.62,-.62);float hr=length((u-uc)*vec2(1.,.8)),hk=uHo*exp(-hr*1.15);{float an=hk*(2.6+t*.10);vec2 e=u-uc;u=uc+vec2(cos(an)*e.x-sin(an)*e.y,sin(an)*e.x+cos(an)*e.y);}u+=vec2(t*.012,t*.03)*(1.-uHo*.6);float n=fb(u*1.25+(ns(u*.6)-.5)*1.3),m=fb(u*1.25+vec2(0.,-.32));float a=smoothstep(.36,.62,n)*smoothstep(0.,.10,v.y)*uCl;float li=clamp(.35+(n-m)*3.2,0.,1.);float bk=exp(-v.y*4.5)*uGl;c=mix(c,mix(cTop*.9,cSky*2.1+cSlit*.20*bk,li),a*.93);c+=cSlit*a*(1.-a)*bk*.55;c+=uLc*uLt*a*(.10+.9*li)*exp(-abs(v.x/max(-v.z,.25)-uLx)*1.3)*.8;c+=cSlit*uHo*exp(-hr*hr*5.)*.34*(1.-a*.55);}gl_FragColor=vec4(tone(c),1.);}`,{side:T.BackSide,depthWrite:false}));sc.add(this.sky);
    // море
    this.water=new T.Mesh(seaGrid(900,this.lite?150:230),mk(SEA_VS+`uniform float t,uSk,uZ,uJd,uWr;uniform vec4 uJ;varying vec3 w,n;varying float vS;void main(){vec4 p=modelMatrix*vec4(position,1.);vec2 q=p.xz;p.xyz=sea(q,distance(q,cameraPosition.xz));float e=(q.y-uZ-46.)/62.;vS=uSk*exp(-e*e);p.y=p.y*(1.-.65*vS)-vS*3.4;vec2 je=q-uJ.xy;float jw=uJ.z*uJ.z*2.6,jx=dot(je,je)/jw,jh=uJd*exp(-jx*jx);p.y+=jh;w=p.xyz;n=normalize(sNr*vec3(1.-.6*vS,1.,1.-.6*vS)+vec3(je.x,0.,je.y)*jh*4.*jx/jw);if(uWr>.001){float r=max(length(je),.5),a=atan(je.x,je.y),k=uWr*exp(-max(r-uJ.z,0.)/(uJ.z*2.4)),p1=r*.30+a*3.+t*2.6,p2=r*.17-a*2.-t*1.9;p.y+=k*(sin(p1)*1.9+sin(p2)*1.5);w=p.xyz;n=normalize(n-vec3(je.x,0.,je.y)/r*k*(cos(p1)*.57+cos(p2)*.26));}gl_Position=projectionMatrix*viewMatrix*p;}`,
     `uniform sampler2D sT;uniform float sR,uFo,uH,uZ,uOn,uJg,uJc,uSt;uniform vec4 uJ;varying float vCr,vS;varying vec3 w,n;void main(){vec3 V=cameraPosition-w;float d=length(V);V/=d;vec2 r1=texture2D(sT,w.xz*.034+vec2(t*.013,t*.03)).rg-.5,r2=texture2D(sT,vec2(w.z,-w.x)*.081+vec2(-t*.03,t*.02)).rg-.5;vec2 rp=(r1*1.2+vec2(-r2.y,r2.x)*.9)*sR*mix(1.,.35,smoothstep(40.,300.,d));vec3 N=normalize(n-vec3(rp.x,0.,rp.y));
      float fr=.03+.97*pow(1.-max(dot(N,V),0.),4.6);vec3 r=reflect(-V,N);r.y=abs(r.y);vec3 sk=skyAt(r);float ds=max(w.z-uZ,1.);float el=uOn*uH*.95/ds;float in1=smoothstep(el,el*.8,r.y/max(-r.z,.05))*step(0.,-r.z)*uOn;sk=mix(sk,mix(cMid*1.1,cThin*.55,smoothstep(.2,.95,r.y/max(-r.z*el,.01))),in1*.9);
      vec2 jd=w.xz-uJ.xy;float jr=length(jd),ja=atan(jd.x,jd.y);{vec2 rh=normalize(r.xz+1e-4),jt=-jd/max(jr,.1);sk=mix(sk,cThin*.45+cFoam*.22,smoothstep(uJ.z*1.5,uJ.z*.5,abs(rh.x*jt.y-rh.y*jt.x)*jr)*step(0.,dot(rh,jt))*uJc*.85);}
      vec3 b=mix(cMid*.40,cDeep,smoothstep(0.,90.,d));b+=cThin*(smoothstep(.05,.6,vCr)*.16+smoothstep(0.,3.,w.y)*.10);vec3 c=mix(b,sk,fr);c+=cSlit*pow(max(dot(reflect(-V,N),normalize(vec3(uSp.x,.07,-1.))),0.),160.)*1.6*uGl*(1.-uOn*.8);
      float q=fb(w.xz*.40+vec2(t*.2,t*.3)),wc=smoothstep(.10,.62,vCr+(q-.5)*.42);
      // вода уходит к волне: длинные полосы пены
      float st=smoothstep(.60,.86,ns(vec2(w.x*.55+ns(w.xz*.09)*4.,w.z*.045+t*1.9))*.75+ns(vec2(w.x*1.7,w.z*.13+t*3.1))*.25);float stm=st*vS*.40;
      float lc=fb(w.xz*.05+vec2(t*.02,-t*.03)),sur=uOn*smoothstep(uH*.55+10.,0.,ds-uH*1.18);
      vec2 dq=w.xz*.047+(vec2(ns(w.xz*.12+t*.10),ns(w.zx*.12-t*.09))-.5)*.10+vec2(0.,t*.010);float am=clamp(wc*.55+stm+uFo*(.30+.75*smoothstep(.30,.68,lc))+sur*(.45+.5*q)+uJ.w*(smoothstep(uJ.z*3.,uJ.z*.9,jr+(lc-.5)*uJ.z*2.6)*(.34+.60*q)+smoothstep(.50,.86,ns(vec2(ja*11.+ns(w.xz*.07)*2.,jr*.055-t*1.1))*.7+ns(vec2(ja*29.,jr*.12-t*1.9))*.3)*exp(-jr/(uJ.z*4.2))*.95),0.,1.);c+=(cThin*1.5+vec3(.0,.05,.07))*uJg*exp(-jr*jr/(uJ.z*uJ.z*3.4))*(.55+.8*q);
      c*=1.-.66*uJc*exp(-jr*jr/(uJ.z*uJ.z*9.));
      vec2 fo=foam(dq,am,.010);vec3 fc=cFoam*mix(vec3(.15,.25,.28),vec3(.62,.68,.68),clamp(fo.y*(.55+.55*max(dot(N,normalize(vec3(-.25,.8,.5))),0.)),0.,1.1));c=mix(c,c*.72+cThin*.13,clamp(am*1.1,0.,.75)*exp(-d*.012));c=mix(c,fc,fo.x*.93);
      c=mix(c,skyAt(vec3(-V.x,.012,-V.z)),1.-exp(-pow(d/mix(620.,215.,uSt),1.7)));gl_FragColor=vec4(tone(c),1.);}`));this.water.frustumCulled=false;sc.add(this.water);
    // стена воды
    const wg=new T.PlaneGeometry(1,1,this.lite?170:280,this.lite?90:140),wp=wg.attributes.position;for(let i=0;i<wp.count;i++){const u=wp.getX(i)*2,a=Math.abs(u);wp.setXYZ(i,Math.sign(u)*p.width/2*(.30*a+.70*Math.pow(a,2.5)),wp.getY(i)+.5,0)}
    this.wall=new T.Mesh(wg,mk('uniform float t;'+PROF+`varying vec3 w,n;varying float vV,vY;void main(){float x=position.x,v=position.y;vec3 a=wall(x,v),b=wall(x+.7,v),c=wall(x,min(v+.006,1.)),c0=wall(x,max(v-.006,0.));w=a;n=normalize(cross(b-a,c-c0));vV=v;vY=a.y/max(uH,.01);gl_Position=projectionMatrix*viewMatrix*vec4(a,1.);}`,
     `uniform sampler2D sT;uniform float uH,uC;varying vec3 w,n;varying float vV,vY;void main(){vec3 V=cameraPosition-w;float d=length(V);V/=d;vec3 N=normalize(n);if(dot(N,V)<0.)N=-N;
      float s=vV*2.6*uH/30.,fl=t*.42;vec2 r1=texture2D(sT,vec2(w.x*.021,s*.55-fl*.55)).rg-.5,r2=texture2D(sT,vec2(w.x*.060+.3,s*1.5-fl*1.25)).rg-.5;N=normalize(N+vec3(r1.x*.9+r2.x*.7,(r1.y+r2.y)*.28,0.));
      float up=ns(vec2(w.x*.11+ns(vec2(w.x*.045,s*2.))*2.4,s*1.4-fl*1.9)),st=ns(vec2(w.x*.42+up*2.2,s*2.4-fl*4.)),fi=ns(vec2(w.x*1.5,s*6.-fl*8.));
      float face=1.-smoothstep(.585,.63,vV),h=clamp(vY,0.,1.1);
      // тень в «трубе» под гребнем и толщина воды: у гребня тонкая и просвечивает
      float cave=1.-.62*smoothstep(.18,.42,vV)*(1.-smoothstep(.44,.60,vV))*uC,thin=smoothstep(.40,1.0,h+(up-.5)*.34+(st-.5)*.10)*face;
      vec3 c=mix(cDeep*.75,cMid*.95,smoothstep(.02,.70,h+(up-.5)*.30));c*=cave;
      float gl=thin*thin*(.45+.75*uGl);c+=cThin*gl*.80*(.62+.55*st)+vec3(.01,.06,.09)*pow(thin,5.)*uGl*2.;
      vec3 Ld=normalize(vec3(-.25,.55,.80));float NV=max(dot(N,V),0.),fr=.025+.80*pow(1.-NV,5.);vec3 r=reflect(-V,N);r.y=abs(r.y);c=mix(c,skyAt(r)*1.25,fr*(.35+.65*cave));
      vec3 Hv=normalize(Ld+V);float nh=max(dot(N,Hv),0.);c+=vec3(.58,.76,.90)*(pow(nh,420.)*.9+pow(nh,60.)*.075)*cave;
      // пена: шапка гребня, сползающие вниз потёки, кружево на лице, бурун у подошвы
      float hd=1.-smoothstep(60.,420.,d);vec2 fq=vec2(w.x*.030+ (up-.5)*.055,s*.34-fl*.30),fs=vec2(w.x*.052+(st-.5)*.05,s*.20-fl*.52);
      float cap=smoothstep(.50,.60,vV+(fi-.5)*.05)*(1.-smoothstep(.84,.99,vV)*.75),dr=smoothstep(.30,.60,vV+(up-.5)*.26)*face*smoothstep(.34,.72,up*.45+st*.55),toe=smoothstep(.19,.02,vV+(up-.5)*.12);
      vec2 f1=foam(fq*1.25,clamp(cap*.90+dr*.60+smoothstep(.12,.55,h)*face*.20,0.,1.),.010),f2=foam(fs,clamp(dr*.72+cap*.55,0.,1.),.010),f3=foam(w.xz*.040+vec2(0.,-t*.12),toe*.80,.012);
      float f=max(max(f1.x,f2.x*.92),f3.x*toe),lt=mix(f1.y,f2.y,step(f1.x,f2.x*.92));lt=mix(lt,f3.y,toe);
      float dif=clamp(dot(N,Ld)*.5+.55,0.,1.1);vec3 fc=cFoam*mix(vec3(.16,.27,.30),vec3(.74,.80,.80),dif*lt)*(.55+.45*uGl);fc=mix(fc,fc*vec3(.62,.95,.93)+cThin*.10,thin*.55*(1.-cap));fc*=mix(.72,1.,cave);
      c=mix(c,fc,f*mix(.80,.97,cap));
      c=mix(c,skyAt(vec3(-V.x,.012,-V.z)),(1.-exp(-pow(d/640.,1.7)))*.92);gl_FragColor=vec4(tone(c),1.);}`,{side:T.DoubleSide}));this.wall.frustumCulled=false;sc.add(this.wall);
    // брызги с гребня: мелкие капли и клубы водяной пыли
    const pts=(n,big)=>{const g=new T.BufferGeometry(),a=new Float32Array(n*3),b=new Float32Array(n*2);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*(big?p.width*.9:p.width*.6);a[i*3+1]=Math.random();a[i*3+2]=Math.random();b[i*2]=Math.random();b[i*2+1]=Math.random()}g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('b',new T.BufferAttribute(b,2));
      const m=new T.Points(g,mk('attribute vec2 b;uniform float t,uPx;varying float al,sd;'+PROF+`void main(){float x=position.x,k=fract(t*${big?'.34':'.62'}*(.7+.6*b.x)+position.y);vec3 o=wall(x,${big?'.60+.12*b.y':'.585+.10*b.y'});float H=uH;vec3 v=vec3((b.x-.5)*7.,${big?'2.+7.*b.y':'3.+15.*position.z'},${big?'-9.+13.*b.x':'-7.+24.*b.y'})*(H/30.);float q=k*${big?'2.6':'2.1'};vec3 w=o+v*q;w.y-=${big?'1.3':'5.2'}*q*q*(H/30.);sd=b.x*91.+b.y*37.;al=smoothstep(0.,.12,k)*(1.-k)*smoothstep(5.,16.,H);vec4 m=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(${big?'(6.+16.*k)*(H/30.)*(.6+.8*b.x)':'(.10+.42*b.x*b.x)'}*uPx/max(-m.z,1.),${big?'420.':'26.'});if(w.y<0.||al<.003)gl_Position=vec4(2.,2.,2.,1.);}`,
       `varying float al,sd;void main(){vec2 u=gl_PointCoord*2.-1.;float r=length(u);${big?'float n=fb(u*1.5+sd+t*.12);float a=smoothstep(1.,.15,r+(n-.5)*1.1)*al*.34;':'float a=smoothstep(1.,.2,r)*al*.95;'}if(a<.004)discard;gl_FragColor=vec4(tone(cFoam*(.52+.38*uGl)),a);}`,{transparent:true,depthWrite:false}));m.frustumCulled=false;m.renderOrder=big?6:7;sc.add(m);return m};
    U.uPx={value:800};this.mist=pts(this.lite?220:480,true);this.drops=pts(this.lite?1400:4200,false);
    // удар: экран захлёстывает пена, потом вода стекает
    this.fx=new T.Mesh(new T.PlaneGeometry(2,2),mk('varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',`varying vec2 u;uniform float uFl,uDr,uAs;void main(){vec2 q=vec2(u.x*uAs,u.y);float n=fb(vec2(q.x*2.6,q.y*2.2+t*3.4)+(ns(q*3.+t*2.)-.5)*1.6),m=fb(q*6.+vec2(0.,t*6.5)),bub=0.;for(int i=0;i<2;i++){float sc=i==0?24.:47.;vec2 g=q*sc+vec2(ns(q*3.+float(i))*1.6,-t*(3.5+2.*float(i)));vec2 id=floor(g),o=vec2(texture2D(NZ,(id+.5)/256.).g,texture2D(NZ,(id+.5)/256.).b);float rr=.10+.22*texture2D(NZ,(id+.5)/256.).r,e=length(fract(g)-.5-(o-.5)*.5);bub+=smoothstep(rr*.8,rr*.1,e)*.35*step(.62,o.x);}
      float lv=uFl*1.5-(1.-u.y)*.25*uFl;float a=smoothstep(1.-lv-.10,1.-lv+.42,n+.12);a=max(a,smoothstep(.72,1.,uFl));float vn1=abs(fb(q*3.1+vec2(n*2.,t*2.6))-.5)*2.;vec3 c=mix(cMid*.55,cThin*.62,smoothstep(.25,.7,n));vec2 ff=foam(vec2(q.x*.42+(n-.5)*.22,q.y*.36+t*.62),clamp(.30+(m-.35)*1.1+(n-.4)*.5,0.,.95),.012);c=mix(c,cFoam*mix(vec3(.20,.36,.38),vec3(.82,.88,.88),clamp(ff.y,0.,1.)),ff.x*.92);c+=cFoam*(smoothstep(.10,.0,vn1)*.10+bub*.22);
      // струйки по стеклу
      vec2 g=vec2(q.x*13.,0.);float id=floor(g.x),rn=ns(vec2(id*3.7,1.)),x=fract(g.x)-.5+(ns(vec2(id,u.y*5.))-.5)*.5;float y=fract(u.y*.8+t*(.22+.35*rn)+rn*7.);float s=smoothstep(.16,.02,abs(x))*smoothstep(.0,.05,y)*smoothstep(.55,.06,y)*step(.42,rn);float dr=s*uDr*.42;vec3 dc=cFoam*.75;float A=max(a,dr);if(A<.004)discard;gl_FragColor=vec4(tone(mix(dc,c,a/max(A,.001))),A);}`,{transparent:true,depthTest:false,depthWrite:false}));this.fx.frustumCulled=false;this.fx.renderOrder=20;sc.add(this.fx);
    // свет для корабля
    this.hm=new T.HemisphereLight(0x9cc0e6,0x081a2c,1.5);this.back=new T.DirectionalLight(0xb4d6f8,3.4);this.back.position.set(-.3,.5,-1);this.front=new T.DirectionalLight(0x9ab8d0,1.3);this.front.position.set(.5,.8,1);sc.add(this.hm,this.back,this.front);
    this.acts={};this.envs={};this.setPal();
    this.an=Math.min(this.lite?this.gfx.anisoLite:this.gfx.aniso,R.capabilities.getMaxAnisotropy());for(const x of[U.FT.value,U.sT.value])x.anisotropy=this.an; // NZ — таблица случайных чисел, а не картинка: mipmaps ей нельзя, иначе на море появится сетка
    this.boat=new T.Group();sc.add(this.boat);if(o.ship)this.setShip(o.ship);this.rw={y:0,p:0,r:0};this.reset();R.compile(sc,this.cam)}
  // режим палубы: deck={hor,sy} — горизонт и ватерлиния корабля в долях высоты экрана. Камера ровная, горизонт ставим сдвигом кадра, корабль сцены спрятан:
  // вместо него корабль палубы, его качает deckPose (сдвиг в долях высоты, крен, дифферент, прозрачность под пеной)
  deckCam(){const D=this.deck,C=this.cam,A=this.act(),k=this.T>=0?this.T/(A||this).p.length*9:0,tall=this.U.uAs.value<.8,w=this.rw,j=(m,q)=>Math.sin(this.time*m+q)*(this.shk||0)*.32;this.boat.visible=false;
    const lift=A?(A.lift?A.lift(k):0):(k<5.6?ss(1.4,4.8,k):0),hor=D.hor+lift*(tall?.10:.13),fov=tall?68:54,p5=1/Math.tan(fov*Math.PI/360),hc=8,dist=Math.max(12,Math.min(40,hc*p5/(2*Math.max(.12,D.sy-D.hor))));
    const y=hc+w.y*.6;C.fov=fov;C.position.set(j(23,1),Math.max(y+j(29,2),this.sea.height(0,dist)+2.2),dist+j(19,4));C.rotation.set(0,0,j(9,0)*.012);C.updateProjectionMatrix();C.projectionMatrix.elements[9]=2*hor-1;C.projectionMatrixInverse.copy(C.projectionMatrix).invert();C.updateMatrixWorld();
    this.U.uPx.value=this.R.domElement.height/(2*Math.tan(fov*Math.PI/360));const n=p5*(w.y-C.position.y)/dist+1-2*hor;this.deckPose={y:(1-n)/2-D.sy,r:w.r,p:w.p,a:1-ss(.12,.6,this.U.uFl.value)}}
  setShip(m,dim=1){WET.dim.value=dim;this.boat.clear();this.boat.add(m);if(m.userData.wet)return;m.userData.wet=1;wet(m);let uv01=true;m.traverse(o=>{const a=o.isMesh&&o.geometry.attributes.uv;if(a)for(let i=0;i<a.count&&uv01;i++){const x=a.getX(i),y=a.getY(i);if(x<0||x>1||y<0||y>1)uv01=false}}); // развёртка без повторов — край текстуры зажимаем, иначе mipmaps подмешивают противоположный край
    m.traverse(o=>{for(const q of o.isMesh?[].concat(o.material):[])for(const k of['map','normalMap','roughnessMap','metalnessMap','emissiveMap']){const x=q[k];if(!x)continue;if(x.anisotropy!==this.an||!x.generateMipmaps){x.anisotropy=this.an;if(uv01)x.wrapS=x.wrapT=T.ClampToEdgeWrapping;x.generateMipmaps=true;x.minFilter=T.LinearMipmapLinearFilter;x.magFilter=T.LinearFilter;x.needsUpdate=true}}})}
  // кадр: сцена уже с ACES и цветокором, затем (если включено) копия экрана и один проход FXAA
  draw(){const R=this.R;R.render(this.sc,this.cam);if(!this.gfx.fxaa)return;const s=R.getDrawingBufferSize(this.v2||(this.v2=new T.Vector2()));if(!s.x||!s.y)return;let a=this.aa;
    if(!a){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));a=this.aa={u:{S:{value:null},px:{value:new T.Vector2()}},s:new T.Scene(),c:new T.Camera()};const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:a.u,vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:FXAA,depthTest:false,depthWrite:false,toneMapped:false}));m.frustumCulled=false;a.s.add(m)}
    if(!a.t||a.t.image.width!==s.x||a.t.image.height!==s.y){a.t&&a.t.dispose();a.t=new T.FramebufferTexture(s.x,s.y);a.t.minFilter=a.t.magFilter=T.LinearFilter;a.t.wrapS=a.t.wrapT=T.ClampToEdgeWrapping;a.u.S.value=a.t;a.u.px.value.set(1/s.x,1/s.y)}
    R.copyFramebufferToTexture(a.t);R.autoClear=false;R.render(a.s,a.c);R.autoClear=true}
  set(q){Object.assign(this.p,q)}
  reset(){this.T=-1;this.water.visible=true;this.apply(0)}
  // from — с какой «секунды» сценария (0…9) начать: повторный показ пропускает разгон
  play(from=0){this.T=from/9*(this.act()||this).p.length;this.hit=false;this.ended=false;for(const e of this.sea.I){e.on=false;e.c=0}const A=this.act();if(A&&A.start)A.start();else this.sea.setPreset('choppy');if(from)this.apply(0)}
  act(){return this.acts[this.mode]||null}
  // палитра погоды: цвета воды и неба, солнце, свет на корабле, отражения (карта отражений считается один раз на погоду)
  setPal(q={}){const p={...this.p,sun:[0,0,0],sunDir:[0,.07,-1],clouds:1,fog:0,wet:1,flash:[.45,.56,.75],hemi:[0x9cc0e6,0x081a2c,1.5],back:[0xb4d6f8,3.4,-.3,.5,-1],front:[0x9ab8d0,1.3,.5,.8,1],env:.9,...q},U=this.U;for(const[k,n]of[['cDeep','deep'],['cMid','mid'],['cThin','thin'],['cFoam','foam'],['cSky','sky'],['cSlit','slit'],['cTop','top'],['uSn','sun'],['uLc','flash']])U[k].value.set(...p[n]);
    U.uSp.value.set(...p.sunDir).normalize();U.uCl.value=p.clouds;U.uSt.value=p.fog;U.uGl.value=1;U.uLt.value=0;this.hm.color.set(p.hemi[0]);this.hm.groundColor.set(p.hemi[1]);this.hm.intensity=p.hemi[2];for(const n of['back','front']){this[n].color.set(p[n][0]);this[n].intensity=p[n][1];this[n].position.set(p[n][2],p[n][3],p[n][4])}setWet(p.wet);
    const id=q.id||'';if(!this.envs[id])try{const es=new T.Scene();es.add(this.sky.clone());const pm=new T.PMREMGenerator(this.R);this.envs[id]=pm.fromScene(es,.03,1,3000).texture;pm.dispose()}catch(e){}this.sc.environment=this.envs[id]||null;this.sc.environmentIntensity=p.env}
  // высота лица волны и её наклон на расстоянии d перед основанием
  face(d,H){const s=d/H;if(s>=1.35)return[0,0];let lo=0,hi=1;for(let i=0;i<18;i++){const k=(lo+hi)/2;JB(1.35,.34,-.20,-.11,k)>s?lo=k:hi=k}const k=(lo+hi)/2,y=JB(0,0,.36,.72,k)*H,e=.01,dz=(JB(1.35,.34,-.20,-.11,k+e)-JB(1.35,.34,-.20,-.11,k-e))*H,dy=(JB(0,0,.36,.72,k+e)-JB(0,0,.36,.72,k-e))*H;return[y,Math.atan2(dy,Math.max(1e-3,-dz))]}
  // режим сцены: 'aqua' — стена воды, 'tarai' — Длань Морей (подключается из wxtarai.js через belt.hand)
  setMode(m){for(const k in this.acts)this.acts[k].show(false);this.mode=m;const A=this.act(),U=this.U,h=!!A;U.uFl.value=U.uDr.value=0;this.fx.visible=false;this.boat.visible=!this.deck;this.boat.rotation.order='YXZ';U.uSt.value=U.uWr.value=U.uJ.value.w=U.uJd.value=U.uJg.value=U.uJc.value=U.uHo.value=0;this.setPal(A&&A.pal||{});if(A)A.show(true);if(h){this.wall.visible=this.mist.visible=this.drops.visible=false;U.uOn.value=U.uSk.value=U.uFo.value=0}else{U.uSt.value=U.uWr.value=U.uJ.value.w=U.uJd.value=U.uJg.value=U.uJc.value=U.uHo.value=0;this.boat.position.set(0,0,0);this.boat.rotation.y=0}this.sea.setPreset('choppy');this.reset()}
  apply(dt){const A=this.act();if(A)return A.apply(dt);const p=this.p,U=this.U,on=this.T>=0,k=on?this.T/p.length:0,s=k*9; // s — время сценария в «секундах» девятисекундной версии
    const rise=ss(.7,4.7,s),pq=cl((s-.9)/4.55),H=on?Math.max(.4,p.height*(.05+.95*rise)):.4,z=-430+(430+4)*Math.pow(pq,1.45),flood=on?ss(5.24,5.56,s)*(1-ss(5.66,6.6,s)):0,after=on?ss(5.5,5.7,s):0,vis=on&&s>.6&&s<5.68;
    U.uH.value=H;U.uZ.value=z;U.uC.value=ss(2.9,5.15,s)*1.04;U.uOn.value=vis?1:0;U.uSk.value=vis?ss(1.0,3.0,s):0;U.uFl.value=flood;U.uDr.value=on?ss(5.7,6.2,s)*(1-ss(7.2,8.8,s)):0;U.uFo.value=after*(.72-ss(6.0,9.0,s)*.52);U.uGl.value=1-.25*ss(3.8,5.1,s)+.15*after;
    this.wall.visible=this.mist.visible=this.drops.visible=vis;this.fx.visible=flood>.002||U.uDr.value>.002;
    // корабль: зыбь + подъём по лицу волны
    const S=this.sea,h=(x,y)=>S.height(x,y),a=5.6,b=2.1,n=h(0,-a),f=h(0,a),r=h(b,0),l=h(-b,0),c=h(0,0);let ty=(n+f+r+l+2*c)/6,tp=Math.atan((n-f)/(2*a))*.85,tr=Math.atan((r-l)/(2*b))*.6;
    if(vis){const e=(-z-46)/62;ty=ty*(1-.65*U.uSk.value*Math.exp(-e*e))-U.uSk.value*Math.exp(-e*e)*3.4;const Q=H*1.13,sm=(a,b)=>{const k=cl(.5+.5*(b-a)/3);return a+(b-a)*k+3*k*(1-k)*.5},at=o=>{const d=-z-o,on=d<Q*1.35,y=on?this.face(Math.max(d,0),Q)[0]:-9;return sm(ty,y)}; // подошва волны выше отступившего моря: ставим корабль на ту поверхность, что выше
      const nb=at(8),mb=at(0),sb=at(-8);ty=Math.max(mb,(nb+sb)/2)+.9*ss(3.6,4.6,s);tp+=cl(Math.atan((nb-sb)/16),-.2,.85)}
    if(after)tp+=Math.sin((s-5.4)*3.4)*.26*Math.exp(-(s-5.4)*.9),tr+=Math.sin((s-5.4)*2.6+.7)*.30*Math.exp(-(s-5.4)*.8),ty-=2.2*Math.exp(-(s-5.6)*1.9)*ss(5.4,5.6,s);
    const q=dt?1-Math.exp(-dt*(vis&&s>4?24:5)):1,w=this.rw;w.y+=(ty-w.y)*q;w.p+=(tp-w.p)*q;w.r+=(tr-w.r)*q;this.boat.position.set(0,w.y,0);this.boat.rotation.set(w.p,0,w.r);
    // камера: сзади-снизу, поднимает взгляд вместе с волной
    const as=U.uAs.value,tall=as<.8,lk=vis?ss(1.4,4.9,s):0,sh=(vis?ss(2.2,5.0,s)*.38:0)+flood*1.1+(on?Math.exp(-Math.max(0,s-5.2)*1.6)*after*.7:0),_=this.shk=sh,j=(m,q)=>Math.sin(this.time*m+q)*sh*.32;
    const back=tall?33:25;this.cam.position.set(4.5*Math.sin(this.time*.11)+j(23,1),5.4+w.y*.55-.6*lk+j(29,2),back+3.5*lk+j(19,4));if(this.cam.position.y<2.2)this.cam.position.y=2.2;
    const top=vis?Math.atan2(H*1.02,back-z)*.52:0;this.cam.lookAt(j(17,3)*.6,4.2+w.y*.45+Math.tan(top)*back*1.05,-6);this.cam.rotation.z+=j(9,0)*.012;const fov=(tall?66:50)+8*lk;if(Math.abs(fov-this.cam.fov)>.01){this.cam.fov=fov;this.cam.updateProjectionMatrix()}
    U.uPx.value=this.R.domElement.height/(2*Math.tan(this.cam.fov*Math.PI/360));
    const li=1-.45*(vis?ss(3.6,5.1,s):0);this.hm.intensity=1.5*li;this.front.intensity=1.3*li;
    if(on&&!this.hit&&s>=5.3){this.hit=true;S.setPreset('storm');S.setPreset('choppy',3.6*p.length/9);S.spawnWave(0,0,1.1,90);this.onHit&&this.onHit()}
    if(on&&!this.ended&&k>=1){this.ended=true;this.onEnd&&this.onEnd()}}
  size(w,h,pr){this.R.setPixelRatio(pr||Math.min(devicePixelRatio||1,this.lite?this.gfx.maxDPRLite:this.gfx.maxDPR));this.R.setSize(w,h,false);this.cam.aspect=this.U.uAs.value=w/h;this.cam.updateProjectionMatrix()}
  frame(dt){this.time+=dt;if(this.T>=0&&this.T<(this.act()||this).p.length*1.4)this.T+=dt;this.sea.step(dt);this.U.t.value=this.time;this.apply(dt);if(this.deck)this.deckCam();this.water.position.set(0,0,0);this.sky.position.copy(this.cam.position);this.draw()}
  dispose(){this.ft.dispose();if(this.aa){this.aa.t&&this.aa.t.dispose();this.aa.s.children[0].geometry.dispose();this.aa.s.children[0].material.dispose()}this.sc.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose&&o.material.dispose()});this.R.dispose()}
}
