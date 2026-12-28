// «Длань Морей»: столб воды бьёт со дна моря в тучи. Живёт в сцене wxaqua.js: море, небо, корабль и пена общие.
// belt.hand=new SeasHand(belt); belt.setMode('tarai'); belt.play()
import * as T from 'three';
import {cl,ss} from './wxaqua.js';
export const HAND={height:150,length:9,radius:16,dist:84};
// форма столба: a — угол (0 — к зрителю), v — 0 у воды … 1 у вершины
const COL=`uniform float uCh,uCf;uniform vec4 uJ;uniform sampler2D NZ;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}
vec3 col(float a,float v,float k){float R=uJ.z,y=pow(v,1.25)*uCh-2.5,sa=sin(a),ca=cos(a);float n1=ns(vec2(sa*2.2+ca*.7+20.,y*.040-t*2.1))-.5,n2=ns(vec2(ca*4.6-sa*1.4+40.,y*.085-t*4.4))-.5,n3=ns(vec2(sa*9.+ca*3.+60.,y*.17-t*7.))-.5;
float hd=clamp((uCh-2.5-y)/(R*1.7),0.,1.);float tw=a+y*.012-t*.45;float r=R*(.80+.075*sin(tw*3.+1.)+.045*sin(tw*7.-y*.05)+n1*.56+n2*.34+n3*.17);
r*=1.+1.15*exp(-max(y,0.)/6.5)+.16*smoothstep(0.,1.,v);r*=mix(sqrt(max(0.,1.-(1.-hd)*(1.-hd)))*(1.+.35*(1.-hd)),1.+.85*smoothstep(.62,1.,v),uCf);y+=(n2*.9+n3*.7)*R*(1.-hd)*(1.-uCf);r*=k;
float bx=sin(y*.021+t*.7)*y*.018;return vec3(uJ.x+sa*r+bx,y,uJ.y+ca*r);}`;
export class SeasHand{
  constructor(B){this.B=B;const U=B.U,L=B.lite,mk=B.mk,sc=B.sc;this.p={...HAND};
    const grid=(n,m)=>{const g=new T.PlaneGeometry(1,1,n,m),q=g.attributes.position;for(let i=0;i<q.count;i++)q.setXYZ(i,q.getX(i)*Math.PI*2,q.getY(i)+.5,0);return g};
    const VS=k=>'uniform float t;'+COL+`varying vec3 w,n;varying float vA,vV;void main(){float a=position.x,v=position.y;vec3 p=col(a,v,${k}),b=col(a+.05,v,${k}),c=col(a,min(v+.006,1.),${k}),c0=col(a,max(v-.006,0.),${k});w=p;n=normalize(cross(b-p,c-c0)+vec3(0.,1e-5,0.));vA=a;vV=v;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
    this.col=new T.Mesh(grid(L?90:150,L?130:220),mk(VS('1.'),`uniform float uCh,uCf;uniform vec4 uJ;varying vec3 w,n;varying float vA,vV;void main(){vec3 V=cameraPosition-w;float d=length(V);V/=d;vec3 N=normalize(n);if(dot(N,V)<0.)N=-N;float y=w.y;
      float tw=vA+y*.012-t*.45,s1=ns(vec2(tw*2.4+30.+ns(vec2(tw*1.3+9.,y*.03-t*1.4))*1.8,y*.022-t*1.9)),s2=ns(vec2(tw*7.+80.+s1*2.,y*.040-t*3.6)),s3=ns(vec2(tw*19.+90.,y*.075-t*6.2));
      N=normalize(N+vec3(cos(vA),0.,-sin(vA))*((s2-.5)*.75+(s3-.5)*.55)+vec3(0.,(s1-.5)*.35,0.));
      vec3 Ld=normalize(vec3(-.45,.50,.72));float NV=max(dot(N,V),0.),df=clamp(dot(N,Ld)*.62+.40,0.,1.);
      // тёмное ядро, у краёв вода тонкая и просвечивает
      float thin=pow(1.-NV,1.6);vec3 c=mix(cMid*.75,cDeep*1.2,smoothstep(.25,.75,s1));c+=cThin*(thin*.95+smoothstep(.55,.9,s2)*.35)*(.55+.6*uGl);
      vec3 r=reflect(-V,N);r.y=abs(r.y);c=mix(c,skyAt(r)*1.2,.03+.55*pow(1.-NV,5.));vec3 H=normalize(Ld+V);c+=vec3(.58,.76,.90)*pow(max(dot(N,H),0.),70.)*.16;
      // пена: длинные потёки вверх, рваные клочья, белое основание и голова
      float base=exp(-max(y,0.)/11.),head=(1.-uCf)*smoothstep(uJ.z*2.6,0.,uCh-y);float am=clamp(.20+.52*smoothstep(.34,.70,s2*.6+s1*.4)+.26*smoothstep(.55,.9,s3)+base*.75+head*.65+thin*.16,0.,1.);
      vec2 f1=foam(vec2(tw*.36+(s1-.5)*.10,y*.0085-t*.62),am,.008),f2=foam(vec2(tw*.80+(s2-.5)*.06,y*.019-t*1.15),am*.82,.010);float f=max(f1.x,f2.x*.85),lt=f1.x>f2.x*.85?f1.y:f2.y;
      vec3 fc=cFoam*mix(vec3(.13,.21,.27),vec3(.74,.80,.83),clamp(df*lt*1.05,0.,1.))*(.60+.45*uGl);c=mix(c,fc,f*.95);
      float fog=1.-exp(-pow(d/640.,1.7));c=mix(c,skyAt(vec3(-V.x,.05,-V.z)),fog);float up=uCf*smoothstep(.52,.86,vV);c=mix(c,cFoam*.42*(.8+.5*s2),up*.85);
      gl_FragColor=vec4(tone(c),1.-uCf*smoothstep(.46,.78,vV+(s2-.5)*.10+(s1-.5)*.08));}`,{transparent:true,depthWrite:false}));
    // глубина только у плотной части столба, чтобы прозрачный верх не вырезал тучи
    this.pre=new T.Mesh(this.col.geometry,mk(VS('1.'),'uniform float uCf;varying float vV;void main(){if(uCf*vV>.44)discard;gl_FragColor=vec4(0.);}',{colorWrite:false,transparent:true}));
    // вода, падающая обратно вокруг столба
    this.veil=new T.Mesh(grid(L?48:80,L?50:80),mk(VS('(1.22+.55*smoothstep(0.,.5,v))'),`uniform float uCh,uCf;uniform vec4 uJ;varying vec3 w,n;varying float vA,vV;void main(){float y=w.y;vec3 V=normalize(cameraPosition-w);float NV=abs(dot(normalize(n),V));float s=ns(vec2(vA*9.+40.,y*.020+t*1.15)),q=ns(vec2(vA*31.+70.,y*.045+t*2.4));vec4 a=texture2D(FT,vec2(vA*.95,y*.0105+t*.33));
      float f=smoothstep(.46,.86,s*.55+q*.25+a.g*.35)*(.35+.65*a.a+.4*a.r);f*=smoothstep(1.,.45,vV)*smoothstep(0.,.35,NV)*smoothstep(-1.,5.,y)*uCf;if(f<.01)discard;gl_FragColor=vec4(tone(cFoam*(.40+.30*uGl)),min(f,1.)*.62);}`,{side:T.DoubleSide,transparent:true,depthWrite:false}));
    const pts=(n,big)=>{const g=new T.BufferGeometry(),a=new Float32Array(n*3),b=new Float32Array(n*2);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*6.2832;a[i*3+1]=Math.random();a[i*3+2]=Math.random();b[i*2]=Math.random();b[i*2+1]=Math.random()}g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('b',new T.BufferAttribute(b,2));
      const m=new T.Points(g,mk('attribute vec2 b;uniform float t,uPx;varying float al,sd;'+COL+(big?`void main(){float a=position.x,k=fract(t*.20*(.7+.6*b.x)+position.y),R=uJ.z;sd=b.x*91.+b.y*37.;vec3 w;float sz;
        if(b.y<.56){float o=R*(1.2+2.9*k*(.5+b.x));w=vec3(uJ.x+sin(a)*o,1.+k*R*(.5+1.5*position.z)*(1.4-k*.5),uJ.y+cos(a)*o);sz=R*(.6+1.5*k);al=smoothstep(0.,.15,k)*(1.-k)*uJ.w*1.25;}
        else{float o=R*(.3+3.6*position.z),aa=a+t*.12;w=vec3(uJ.x+sin(aa)*o,uCh*(.74+.30*b.x)-o*.06,uJ.y+cos(aa)*o);sz=R*(1.9+1.3*b.x);al=uCf*.95*(.5+.5*sin(k*3.1416));}
        vec4 m=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(sz*uPx/max(-m.z,1.),460.);if(al<.003)gl_Position=vec4(2.,2.,2.,1.);}`
       :`void main(){float a=position.x,k=fract(t*.36*(.7+.6*b.x)+position.y),v=position.z*position.z*.92;vec3 o=col(a,v,1.);float q=k*2.9,sp=5.+15.*b.y;vec3 w=o+vec3(sin(a)*sp*q,(15.*b.x+5.)*q-8.5*q*q,cos(a)*sp*q);sd=0.;al=smoothstep(0.,.08,k)*(1.-k*.7)*uJc1;vec4 m=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*m;gl_PointSize=min((.10+.46*b.x*b.x)*uPx/max(-m.z,1.),22.);if(w.y<0.||al<.003)gl_Position=vec4(2.,2.,2.,1.);}`.replace('void main','uniform float uJc;\n#define uJc1 uJc\nvoid main')),
       `varying float al,sd;void main(){vec2 u=gl_PointCoord*2.-1.;float r=length(u);${big?'float n=fb(u*1.5+sd+t*.12);float a=smoothstep(1.,.15,r+(n-.5)*1.1)*al*.40;':'float a=smoothstep(1.,.2,r)*al*.9;'}if(a<.004)discard;gl_FragColor=vec4(tone(cFoam*(${big?'.34+.26*uGl':'.52+.38*uGl'})),a);}`,{transparent:true,depthWrite:false}));m.renderOrder=big?6:7;return m};
    this.mist=pts(L?150:300,true);this.drops=pts(L?1300:3800,false);
    this.all=[this.pre,this.col,this.veil,this.mist,this.drops];this.veil.renderOrder=5;this.pre.renderOrder=3;this.col.renderOrder=4;for(const m of this.all){m.frustumCulled=false;m.visible=false;sc.add(m)}}
  show(v){for(const m of this.all)m.visible=v}
  apply(dt){const B=this.B,p=this.p,U=B.U,on=B.T>=0,s=on?B.T/p.length*9:0,S=B.sea,tall=U.uAs.value<.8;
    const jx=tall?-8:-25,jz=-p.dist,boil=on?ss(.3,2.3,s):0,go=on?cl((s-2.3)/1.35):0,rise=1-Math.pow(1-go,2.2),R=p.radius*(.55+.45*ss(2.3,3.6,s))*(1+.035*Math.sin(B.time*5));
    U.uJ.value.set(jx,jz,R,Math.min(1,boil*.55+ss(2.2,2.9,s)*.6));U.uJd.value=on?(ss(1.0,2.35,s)*(1+.12*Math.sin(s*19))*10*(1-ss(2.35,3.0,s))+ss(2.6,3.4,s)*2.2):0;
    U.uJg.value=on?ss(.4,2.2,s)*(1-.75*ss(2.4,3.4,s))*1.1:0;U.uJc.value=ss(2.35,3.2,s);U.uCh.value=Math.max(1,p.height*rise);U.uCf.value=ss(3.25,4.0,s);U.uHo.value=on?ss(1.4,5.2,s):0;
    U.uGl.value=1-.22*ss(.5,2.2,s)+.15*ss(3.,4.,s);U.uFl.value=0;U.uDr.value=on?ss(4.2,5.2,s)*.28*(1-.6*ss(7.,9.,s)):0;B.fx.visible=U.uDr.value>.002;
    this.col.visible=this.pre.visible=go>0;this.veil.visible=this.drops.visible=go>.2;this.mist.visible=on&&s>.6;
    // корабль на общей поверхности моря
    const bx=tall?2.6:5,h=(x,y)=>S.height(bx+x,y),a=5.6,b=2.1,n=h(0,-a),f=h(0,a),r=h(b,0),l=h(-b,0),c=h(0,0),q=dt?1-Math.exp(-dt*6):1,w=B.rw;
    const kick=on&&s>3?Math.exp(-(s-3)*.55)*ss(3,3.8,s):0,ty=(n+f+r+l+2*c)/6,tp=Math.atan((n-f)/(2*a))*.85+Math.sin((s-3)*2.5)*.15*kick,tr=Math.atan((r-l)/(2*b))*.6+Math.sin((s-3)*2+.6)*.13*kick;
    w.y+=(ty-w.y)*q;w.p+=(tp-w.p)*q;w.r+=(tr-w.r)*q;B.boat.position.set(bx,w.y,0);B.boat.rotation.set(w.p,0,w.r);
    // камера: дрожит перед ударом и поднимает взгляд за столбом
    const lk=ss(2.35,3.9,s)*(1-.22*ss(6.2,9,s)),sh=on?ss(.8,2.3,s)*.22+Math.exp(-Math.abs(s-2.75)*1.5)*.85+ss(3.2,4,s)*.10:0,j=(m,e)=>Math.sin(B.time*m+e)*sh*.32,back=tall?33:25,C=B.cam;
    C.position.set(3.5*Math.sin(B.time*.11)+j(23,1),5.2+w.y*.5+.9*lk+j(29,2),back+5*lk+j(19,4));if(C.position.y<2.1)C.position.y=2.1;
    C.lookAt(jx*.16*(1-lk*.2)+j(17,3)*.6,4.2+w.y*.4+lk*(tall?13.5:10),-6);C.rotation.z+=j(9,0)*.012;const fov=(tall?66:50)+(tall?10:14)*lk;if(Math.abs(fov-C.fov)>.01){C.fov=fov;C.updateProjectionMatrix()}
    U.uPx.value=B.R.domElement.height/(2*Math.tan(C.fov*Math.PI/360));B.hm.intensity=1.4;B.front.intensity=1.2;
    if(on&&!B.hit&&s>=2.35){B.hit=true;S.setPreset('storm',2.5);S.spawnWave(jx,jz,3.4,190);B.onHit&&B.onHit()}
    if(on&&B.hit&&!this.w2&&s>=4.2){this.w2=true;S.setPreset('choppy',3);S.spawnWave(jx,jz,2,170)}if(s<1)this.w2=false;
    if(on&&!B.ended&&s>=9){B.ended=true;S.setPreset('choppy',4);B.onEnd&&B.onEnd()}}
}
