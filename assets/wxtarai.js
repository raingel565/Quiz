// «Длань Морей»: столб воды бьёт со дна моря в тучи. Живёт в сцене wxaqua.js: море, небо, корабль и пена общие.
// new SeasHand(belt); belt.setMode('tarai'); belt.play()
import * as T from 'three';
import {cl,ss} from './wxaqua.js?v=2';
export const HAND={height:150,length:9,radius:16,dist:84};
// форма столба: a — угол (0 — к зрителю), v — 0 у воды … 1 у вершины
const COL=`uniform float uCh,uCf;uniform vec4 uJ;uniform sampler2D NZ;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}
vec3 col(float a,float v,float k,float sp){float R=uJ.z,y=pow(v,1.25)*uCh-2.5,sa=sin(a-t*sp),ca=cos(a-t*sp);float n1=ns(vec2(sa*2.2+ca*.7+20.,y*.040-t*2.1))-.5,n2=ns(vec2(ca*4.6-sa*1.4+40.,y*.085-t*4.4))-.5,n3=ns(vec2(sa*9.+ca*3.+60.,y*.17-t*7.))-.5;
float hd=clamp((uCh-2.5-y)/(R*1.7),0.,1.);float tw=a+y*.020-t*sp;float r=R*(.80+.075*sin(tw*3.+1.)+.045*sin(tw*7.-y*.05)+n1*.56+n2*.34+n3*.17);
r*=1.+1.15*exp(-max(y,0.)/6.5)-.14*smoothstep(.02,.3,v)+.30*smoothstep(.25,1.,v);r*=mix(sqrt(max(0.,1.-(1.-hd)*(1.-hd)))*(1.+.35*(1.-hd)),1.+1.7*pow(smoothstep(.40,1.,v),1.7),uCf);y+=(n2*.9+n3*.7)*R*(1.-hd)*(1.-uCf);r*=k;
float bx=sin(y*.021+t*.7)*y*.018;return vec3(uJ.x+sin(a)*r+bx,y,uJ.y+cos(a)*r);}`;
export class SeasHand{
  constructor(B){this.B=B;B.acts.tarai=this;const U=B.U,L=B.lite,mk=B.mk,sc=B.sc;this.p={...HAND};
    const grid=(n,m)=>{const g=new T.PlaneGeometry(1,1,n,m),q=g.attributes.position;for(let i=0;i<q.count;i++)q.setXYZ(i,q.getX(i)*Math.PI*2,q.getY(i)+.5,0);return g};
    const VS=(k,sp)=>'uniform float t;'+COL+`varying vec3 w,n;varying float vA,vV;void main(){float a=position.x,v=position.y;vec3 p=col(a,v,${k},${sp}),b=col(a+.05,v,${k},${sp}),c=col(a,min(v+.006,1.),${k},${sp}),c0=col(a,max(v-.006,0.),${k},${sp});w=p;n=normalize(cross(b-p,c-c0)+vec3(0.,1e-5,0.));vA=a;vV=v;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
    // три вложенных слоя, каждый крутится со своей скоростью: тёмное ядро, пенное тело, пелена капель
    const CK='.70',g1=grid(L?72:120,L?90:150),FOG='float fg=1.-exp(-pow(d/mix(640.,215.,uSt),1.7));c=mix(c,skyAt(vec3(-V.x,.05,-V.z)),fg*(1.-.35*smoothstep(0.,60.,w.y)));',TOP='(1.-uCf*smoothstep(.44,.78,vV+(s2-.5)*.10+(s1-.5)*.08))';
    const HD='uniform float uCh,uCf,uSt;uniform vec4 uJ;varying vec3 w,n;varying float vA,vV;void main(){vec3 V=cameraPosition-w;float d=length(V);V/=d;vec3 N=normalize(n);float y=w.y;';
    this.core=new T.Mesh(g1,mk(VS(CK,'2.3'),HD+`float tw=vA+y*.030-t*2.3,s1=ns(vec2(tw*3.+30.,y*.030-t*2.4)),s2=ns(vec2(tw*11.+80.+s1*2.,y*.050-t*4.4));
      float NV=max(dot(N,V),0.);vec3 c=mix(cDeep*.45,cMid*.48,smoothstep(.3,.8,s1*.6+s2*.4));c+=cThin*.16*smoothstep(.6,.95,s2);
      vec2 f=foam(vec2(tw*.55,y*.012-t*.95),.16+.34*smoothstep(.5,.85,s2)+.5*exp(-max(y,0.)/9.),.010);c=mix(c,cFoam*.42*f.y,f.x*.75);
      ${FOG}gl_FragColor=vec4(tone(c),${TOP});}`,{transparent:true,depthWrite:false}));
    this.col=new T.Mesh(grid(L?90:150,L?120:200),mk(VS('1.','1.35'),HD+`
      float tw=vA+y*.020-t*1.35,s1=ns(vec2(tw*2.4+30.+ns(vec2(tw*1.3+9.,y*.03-t*1.4))*1.8,y*.022-t*1.9)),s2=ns(vec2(tw*7.+80.+s1*2.,y*.040-t*3.6)),s3=ns(vec2(tw*19.+90.,y*.075-t*6.2));
      float NV0=max(dot(N,V),0.);N=normalize(N+vec3(cos(vA),0.,-sin(vA))*((s2-.5)*.75+(s3-.5)*.55)+vec3(0.,(s1-.5)*.35,0.));
      vec3 Ld=normalize(vec3(-.45,.50,.72));float df=clamp(dot(N,Ld)*.62+.40,0.,1.);
      vec3 c=mix(cMid*.75,cDeep*1.2,smoothstep(.25,.75,s1));c+=cThin*(pow(1.-NV0,1.6)*.6+smoothstep(.55,.9,s2)*.35)*(.55+.6*uGl);
      vec3 H=normalize(Ld+V);c+=vec3(.58,.76,.90)*pow(max(dot(N,H),0.),70.)*.14;
      float base=exp(-max(y,0.)/11.),head=(1.-uCf)*smoothstep(uJ.z*2.6,0.,uCh-y);float am=clamp(-.02+.60*smoothstep(.40,.74,s2*.55+s1*.45)+.26*smoothstep(.55,.9,s3)+base*.70+head*.7,0.,1.);
      vec2 f1=foam(vec2(tw*.36+(s1-.5)*.10,y*.0085-t*.62),am,.008),f2=foam(vec2(tw*.80+(s2-.5)*.06,y*.019-t*1.15),am*.82,.010);float f=max(f1.x,f2.x*.85),lt=f1.x>f2.x*.85?f1.y:f2.y;
      vec3 fc=cFoam*mix(vec3(.13,.21,.27),vec3(.74,.80,.83),clamp(df*lt*1.05,0.,1.))*(.60+.45*uGl);c=mix(c,fc,f*.95);${FOG}
      // край силуэта растворяется, между клочьями пены видно тёмное ядро
      float ed=smoothstep(.03,.48,NV0+(s3-.5)*.12);gl_FragColor=vec4(tone(c),ed*mix(.24,.97,max(f,head))*${TOP});}`,{side:T.DoubleSide,transparent:true,depthWrite:false}));
    // глубина только у плотной части столба, чтобы прозрачный верх не вырезал тучи
    this.pre=new T.Mesh(g1,mk(VS(CK,'2.3'),'uniform float uCf;varying float vV;void main(){if(uCf*vV>.44)discard;gl_FragColor=vec4(0.);}',{colorWrite:false,transparent:true}));
    // вода, падающая обратно вокруг столба
    this.veil=new T.Mesh(grid(L?48:80,L?50:80),mk(VS('(1.24+.62*smoothstep(0.,.5,v))','.62'),`uniform float uCh,uCf;uniform vec4 uJ;varying vec3 w,n;varying float vA,vV;void main(){float y=w.y;vec3 V=normalize(cameraPosition-w);float NV=abs(dot(normalize(n),V)),tw=vA-t*.62;float s=ns(vec2(tw*9.+40.,y*.020+t*1.15)),q=ns(vec2(tw*31.+70.,y*.045+t*2.4));vec4 a=texture2D(FT,vec2(tw*.95,y*.0105+t*.33));
      float f=smoothstep(.46,.86,s*.55+q*.25+a.g*.35)*(.35+.65*a.a+.4*a.r);f*=smoothstep(1.,.45,vV)*smoothstep(.02,.55,NV)*smoothstep(-1.,5.,y)*uCf;if(f<.01)discard;gl_FragColor=vec4(tone(cFoam*(.40+.30*uGl)),min(f,1.)*.50);}`,{transparent:true,depthWrite:false}));
    const pts=(n,big)=>{const g=new T.BufferGeometry(),a=new Float32Array(n*3),b=new Float32Array(n*2);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*6.2832;a[i*3+1]=Math.random();a[i*3+2]=Math.random();b[i*2]=Math.random();b[i*2+1]=Math.random()}g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('b',new T.BufferAttribute(b,2));
      const m=new T.Points(g,mk('attribute vec2 b;uniform float t,uPx;varying float al,sd;'+COL+(big?`varying float dk;void main(){dk=step(.56,b.y);float a=position.x,k=fract(t*.20*(.7+.6*b.x)+position.y),R=uJ.z;sd=b.x*91.+b.y*37.;vec3 w;float sz;
        if(b.y<.56){float o=R*(1.2+2.7*k*(.5+b.x)),a2=a+t*.22;w=vec3(uJ.x+sin(a2)*o,1.+k*R*(.5+1.5*position.z)*(1.4-k*.5),uJ.y+cos(a2)*o);sz=R*(.6+1.5*k);al=smoothstep(0.,.15,k)*(1.-k)*uJ.w*1.25;}
        else{float o=R*(.3+3.6*position.z),aa=a+t*.30;w=vec3(uJ.x+sin(aa)*o,uCh*(.84+.26*b.x)+o*.10,uJ.y+cos(aa)*o);sz=R*(1.9+1.3*b.x);al=uCf*.95*(.5+.5*sin(k*3.1416));float hz=(1.-uCf)*smoothstep(1.5,9.,uCh);if(hz>.01){float e=b.x*b.x;vec3 h=vec3(uJ.x+sin(a)*R*(.25+1.0*position.z),uCh*.97-R*(1.5*e*(1.+uCh*.02))+R*.25,uJ.y+cos(a)*R*(.25+1.0*position.z)+R*.3);w=mix(h,w,uCf*uCf);sz=mix(R*(.75+.7*position.z),sz,uCf);al=max(al,hz*.95);dk=uCf;}}
        vec4 m=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(sz*uPx/max(-m.z,1.),460.);if(al<.003)gl_Position=vec4(2.,2.,2.,1.);}`
       :`void main(){float a=position.x,k=fract(t*.36*(.7+.6*b.x)+position.y),v=position.z*position.z*.92;vec3 o=col(a,v,1.,1.35);float q=k*2.9,sp=5.+15.*b.y;vec3 w=o+vec3(sin(a)*sp*q,(15.*b.x+5.)*q-8.5*q*q,cos(a)*sp*q)+vec3(cos(a),0.,-sin(a))*q*9.;if(b.y>.52){float rr=uJ.z*(1.25+.8*position.z);w=vec3(uJ.x+sin(a)*rr,1.,uJ.y+cos(a)*rr)+vec3(sin(a)*4.*q+cos(a)*7.*q,(13.+17.*b.x)*q-9.8*q*q,cos(a)*4.*q-sin(a)*7.*q);}sd=0.;al=smoothstep(0.,.08,k)*(1.-k*.7)*uJc1;vec4 m=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*m;gl_PointSize=min((.10+.46*b.x*b.x)*uPx/max(-m.z,1.),22.);if(w.y<0.||al<.003)gl_Position=vec4(2.,2.,2.,1.);}`.replace('void main','uniform float uJc;\n#define uJc1 uJc\nvoid main')),
       `varying float al,sd;${big?'varying float dk;':''}void main(){vec2 u=gl_PointCoord*2.-1.;float r=length(u);${big?'float n=fb(u*1.5+sd+t*.12);float a=smoothstep(1.,.15,r+(n-.5)*1.1)*al*.40;':'float a=smoothstep(1.,.2,r)*al*.9;'}if(a<.004)discard;gl_FragColor=vec4(tone(${big?'mix(cFoam*(.30+.22*uGl),cSky*(.75+1.5*n)+cSlit*(.012+.055*n*(1.-r)),dk)':'cFoam*(.52+.38*uGl)'}),a);}`,{transparent:true,depthWrite:false}));m.renderOrder=big?6:7;return m};
    this.mist=pts(L?150:300,true);this.drops=pts(L?1300:3800,false);
    // бурун: объёмный вал пены вокруг основания
    this.ring=new T.Mesh(grid(L?90:150,L?14:22),mk(`uniform float t,uJd,uJc;uniform vec4 uJ;uniform sampler2D NZ;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}
      vec3 rg(float a,float v){float R=uJ.z,b=a-t*.55,sa=sin(b),ca=cos(b),p=v*3.1416;float l=ns(vec2(sa*5.+20.,ca*5.+t*.7))*.6+ns(vec2(sa*13.+50.,ca*13.-t*1.5+v*2.))*.4,j=ns(vec2(sa*27.+90.,ca*27.+v*5.-t*2.6));float tb=R*(.20+.30*l+.10*j)*uJc,o=R*1.62+cos(p)*tb*1.45+(l-.5)*R*.55;return vec3(uJ.x+sin(a)*o,uJd*.7-1.+sin(p)*tb*(1.05+.5*j),uJ.y+cos(a)*o);}
      varying vec3 w,n;varying float vA,vV;void main(){float a=position.x,v=position.y;vec3 p=rg(a,v);w=p;n=normalize(cross(rg(a+.03,v)-p,rg(a,v-.04)-rg(a,v+.04))+vec3(0.,1e-5,0.));vA=a;vV=v;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      `uniform float uSt,uJc;varying vec3 w,n;varying float vA,vV;void main(){vec3 V=cameraPosition-w;float d=length(V);V/=d;vec3 N=normalize(n);if(dot(N,V)<0.)N=-N;float tw=vA-t*.55;vec2 f=foam(vec2(tw*1.1,vV*.55-t*.30),.62,.012);float df=clamp(dot(N,normalize(vec3(-.45,.62,.64)))*.6+.42,0.,1.);
      vec3 c=mix(cMid*.8+cThin*.25,cFoam*mix(vec3(.16,.25,.31),vec3(.76,.82,.85),clamp(df*f.y,0.,1.)),f.x);c=mix(c,skyAt(vec3(-V.x,.05,-V.z)),1.-exp(-pow(d/mix(640.,215.,uSt),1.7)));
      gl_FragColor=vec4(tone(c),smoothstep(.04,.50,dot(N,V))*smoothstep(-.6,1.6,w.y)*(.16+.84*f.x)*uJc);}`,{side:T.DoubleSide,transparent:true,depthWrite:false}));
    // прямоугольники-экземпляры: дымка над водой, косой дождь, брызги у камеры (по одному вызову отрисовки на слой)
    const inst=(n,vs,fs)=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);const a=new Float32Array(n*4);for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('r',new T.InstancedBufferAttribute(a,4));g.instanceCount=n;return new T.Mesh(g,mk('attribute vec4 r;uniform float t,uPx,uSt,uWr;varying vec2 u;varying float al,sd;void main(){u=position.xy;sd=r.w*50.;'+vs+'}','uniform float uWr;varying vec2 u;varying float al,sd;void main(){'+fs+'}',{transparent:true,depthWrite:false}))};
    this.haze=inst(L?12:22,`float z=-16.-r.y*58.,k=fract(r.x+t*.012*(.6+r.z));vec3 w=vec3((k-.5)*150.,2.6+r.z*3.,z);al=smoothstep(0.,.15,k)*smoothstep(1.,.85,k)*(.20+.16*uWr);vec4 m=viewMatrix*vec4(w,1.);m.xy+=u*vec2(24.+12.*r.w,5.+3.5*r.z);gl_Position=projectionMatrix*m;`,
      `float n=ns(u*vec2(2.6,1.3)+sd+t*.10)*.6+ns(u*vec2(6.,3.)+sd-t*.16)*.4,a=al*smoothstep(1.,.1,length(u))*smoothstep(-.95,-.1,u.y)*smoothstep(.18,.75,n+.12);if(a<.004)discard;gl_FragColor=vec4(tone(cSky*2.6+cSlit*.34*(.6+.5*uGl)),a);`);
    this.rain=inst(L?420:900,`float d=2.5+r.z*r.z*36.,y=(fract(r.y-t*(1.05+.35*r.w))-.5)*d*1.9,l=.42+.5*r.w;vec3 w=cameraPosition+vec3((r.x-.5)*d*2.8-y*.30,y,-d);vec3 q=vec3(-.30,1.,0.);vec4 m=viewMatrix*vec4(w+q*u.y*l,1.);m.x+=u.x*max(.006,d*.62/uPx);gl_Position=projectionMatrix*m;al=(.10+.17*r.w)*(.55+.45*uWr)*smoothstep(40.,22.,d);`,
      `gl_FragColor=vec4(cFoam*vec3(.86,.95,1.),al*(1.-u.x*u.x)*(1.-u.y*u.y));`);
    this.near=inst(L?26:46,`float k=fract(r.y+t*(.35+.4*r.w)),d=1.6+3.4*r.z;vec3 w=cameraPosition+vec3((r.x-.62)*d*2.2+k*d*.9,(-.75+1.5*k-1.3*k*k+.5*r.w)*d*.8,-d);float s=.010+.034*r.w*r.w;al=smoothstep(0.,.2,k)*smoothstep(1.,.6,k)*(.10+.30*uWr)*mix(1.,.34,r.w);vec4 m=viewMatrix*vec4(w,1.);m.xy+=u.x*vec2(s,0.)+u.y*vec2(s*.7,s*1.25);gl_Position=projectionMatrix*m;`,
      `float q=length(u);gl_FragColor=vec4(cFoam*.92,al*smoothstep(1.,.35,q));`);
    this.all=[this.pre,this.core,this.col,this.ring,this.veil,this.mist,this.drops,this.haze,this.rain,this.near];[2,3,4,5,5.5,6,7,8,9,10].forEach((o,i)=>this.all[i].renderOrder=o);for(const m of this.all){m.frustumCulled=false;m.visible=false;sc.add(m)}}
  lift(s){return ss(2.35,3.9,s)*(1-ss(7.2,8.9,s))}
  show(v){for(const m of this.all)m.visible=v;this.B.U.uSt.value=v?1:0}
  apply(dt){const B=this.B,p=this.p,U=B.U,on=B.T>=0,s=on?B.T/p.length*9:0,S=B.sea,tall=U.uAs.value<.8;
    const jx=B.deck?(tall?-3:-2):tall?-8:-25,jz=-p.dist,boil=on?ss(.3,2.3,s):0,go=on?cl((s-2.3)/1.35):0,rise=1-Math.pow(1-go,2.2),R=p.radius*(.55+.45*ss(2.3,3.6,s))*(1+.035*Math.sin(B.time*5));
    U.uJ.value.set(jx,jz,R,Math.min(1,boil*.55+ss(2.2,2.9,s)*.6));U.uJd.value=on?(ss(1.0,2.35,s)*(1+.12*Math.sin(s*19))*10*(1-ss(2.35,3.0,s))+ss(2.6,3.4,s)*2.2):0;
    U.uJg.value=on?ss(.4,2.2,s)*(1-.75*ss(2.4,3.4,s))*1.1:0;U.uJc.value=ss(2.35,3.2,s);U.uCh.value=Math.max(1,p.height*rise);U.uCf.value=ss(3.25,4.0,s);U.uHo.value=on?ss(1.4,5.2,s):0;
    U.uGl.value=1-.22*ss(.5,2.2,s)+.15*ss(3.,4.,s);U.uFl.value=0;U.uDr.value=on?ss(4.2,5.2,s)*.28*(1-.6*ss(7.,9.,s)):0;B.fx.visible=U.uDr.value>.002;
    this.col.visible=this.pre.visible=this.core.visible=go>0;this.ring.visible=s>2.3;U.uWr.value=ss(1.6,3.4,s);this.veil.visible=this.drops.visible=go>.2;this.mist.visible=on&&s>.6;
    // корабль на общей поверхности моря
    const bx=B.deck?0:tall?2.6:5,h=(x,y)=>{const X=bx+x-jx,Z=y-jz,r=Math.hypot(X,Z),a=Math.atan2(X,Z),k=U.uWr.value*Math.exp(-Math.max(r-R,0)/(R*2.4)),t=B.time;return S.height(bx+x,y)+k*(Math.sin(r*.30+a*3+t*2.6)*1.9+Math.sin(r*.17-a*2-t*1.9)*1.5)},a=5.6,b=2.1,n=h(0,-a),f=h(0,a),r=h(b,0),l=h(-b,0),c=h(0,0),q=dt?1-Math.exp(-dt*6):1,w=B.rw;
    const kick=on&&s>3?Math.exp(-(s-3)*.55)*ss(3,3.8,s):0,ty=(n+f+r+l+2*c)/6,tp=Math.atan((n-f)/(2*a))*.85+Math.sin((s-3)*2.5)*.15*kick,tr=Math.atan((r-l)/(2*b))*.6+Math.sin((s-3)*2+.6)*.13*kick-(.055+.075*U.uWr.value)*(1+.35*Math.sin(B.time*.8)+.2*Math.sin(B.time*2.1));
    w.y+=(ty-w.y)*q;w.p+=(tp-w.p)*q;w.r+=(tr-w.r)*q;B.boat.position.set(bx,w.y,0);B.boat.rotation.y=0;B.boat.rotation.set(w.p,0,w.r);
    // камера: дрожит перед ударом и поднимает взгляд за столбом
    const lk=ss(2.35,3.9,s)*(1-.22*ss(6.2,9,s)),sh=on?ss(.8,2.3,s)*.22+Math.exp(-Math.abs(s-2.75)*1.5)*.85+ss(3.2,4,s)*.10:0,_=B.shk=sh,j=(m,e)=>Math.sin(B.time*m+e)*sh*.32,back=tall?33:25,C=B.cam;
    C.position.set(3.5*Math.sin(B.time*.11)+j(23,1),5.2+w.y*.5+.9*lk+j(29,2),back+5*lk+j(19,4));if(C.position.y<2.1)C.position.y=2.1;
    C.lookAt(jx*.16*(1-lk*.2)+j(17,3)*.6,4.2+w.y*.4+lk*(tall?13.5:10),-6);C.rotation.z+=j(9,0)*.012;const fov=(tall?66:50)+(tall?10:14)*lk;if(Math.abs(fov-C.fov)>.01){C.fov=fov;C.updateProjectionMatrix()}
    U.uPx.value=B.R.domElement.height/(2*Math.tan(C.fov*Math.PI/360));B.hm.intensity=1.5;B.front.intensity=1.7;
    if(on&&!B.hit&&s>=2.35){B.hit=true;S.setPreset('storm',2.5);S.spawnWave(jx,jz,3.4,190);B.onHit&&B.onHit()}
    if(on&&B.hit&&!this.w2&&s>=4.2){this.w2=true;S.setPreset('choppy',3);S.spawnWave(jx,jz,2,170)}if(s<1)this.w2=false;
    if(on&&!B.ended&&s>=9){B.ended=true;S.setPreset('choppy',4);B.onEnd&&B.onEnd()}}
}
