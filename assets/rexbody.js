// Живой Рексус: модель из assets/rexus/ на скелете из 33 костей и походка из «Анатомии Рексуса» (решение Максима 29.12.2026).
// Общий для палубы (rex3d.js), погоды (wx3d.js) и кооператива (coopship). Откат: ?rexb=0 или localStorage rexb=0 — прежняя модель из семи деталей.
// const r=await RexBody.load(T); scene.add(r.g); r.step(dt,{v,yr}) — v: скорость вперёд (единиц модели в секунду), yr: поворот (рад/с). Зверь остаётся в начале координат лицом к +Z,
// дно «уезжает» под ним, стопы держатся за дно. r.legs[i].pos — где лапа (в координатах r.g), .hit — только что наступила. r.roar(), r.jaw. Высота модели 1,25; дно на r.gnd
export const ON=(()=>{try{const q=/[?&]rexb=([01])/.exec(location.search);return q?q[1]==='1':localStorage.getItem('rexb')!=='0'}catch(e){return true}})();
const cl=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(x,a,b)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},sr=x=>{x=cl(x,0,1);return x*x*x*(x*(x*6-15)+10)},mx=(a,b,k)=>a+(b-a)*k;
const NB=33,TN=14,GND=-.622;
let mem=null;
export class RexBody{
  static async load(T,base='assets/rexus/',o={}){mem=mem||fetch(base+'body.bin?v=1').then(r=>{if(!r.ok)throw new Error('rex '+r.status);return r.arrayBuffer()}).catch(e=>{mem=null;throw e});
    const tl=new T.TextureLoader(),tx=(n,c)=>new Promise((ok,no)=>tl.load(base+n+'.webp?v=1',t=>{t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(c)t.colorSpace=T.SRGBColorSpace;ok(t)},undefined,no));
    const[b,map,nrm,orm]=await Promise.all([mem,tx('map',1),tx('nrm'),tx('orm')]);return new RexBody(T,b,map,nrm,orm,o)}
  constructor(T,buf,map,nrm,orm,opt){this.T=T;const hl=new DataView(buf).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),B0=4+hl,V=this.V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),va=a=>V(...a),RG=H.rig;
    this.g=new T.Group();this.in=new T.Group();this.g.add(this.in);this.gnd=GND;this.mats=[];this.meshes=[];
    this.B=[...Array(NB)].map(()=>{const b=new T.Bone();this.in.add(b);return b});const sk=this.sk=new T.Skeleton(this.B,this.B.map(()=>new T.Matrix4()));
    for(const k in H.parts){const e=H.parts[k],n=e.n,A=(C,o,c)=>new C(buf.slice(B0+o,B0+o+c*C.BYTES_PER_ELEMENT)),g=new T.BufferGeometry(),q=A(Uint16Array,e.p,n*3),P=new Float32Array(n*3),u=A(Uint16Array,e.uv,n*2),W=new Float32Array(n*2);for(let i=0;i<n*3;i++)P[i]=e.lo[i%3]+q[i]/65535*e.sz[i%3];for(let i=0;i<n*2;i++)W[i]=e.ul[i%2]+u[i]/65535*e.us[i%2];
      g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('uv',new T.BufferAttribute(W,2));g.setAttribute('normal',new T.BufferAttribute(A(Int8Array,e.nr,n*4),4,true));g.setAttribute('skinIndex',new T.BufferAttribute(A(Uint8Array,e.j,n*4),4));g.setAttribute('skinWeight',new T.BufferAttribute(A(Uint8Array,e.w,n*4),4,true));g.setIndex(new T.BufferAttribute(A(Uint16Array,e.i,e.ic),1));
      const m=new T.MeshStandardMaterial({map,normalMap:nrm,roughnessMap:orm,metalnessMap:orm,metalness:1,roughness:1,side:T.DoubleSide,flatShading:k==='city'}),o=new T.SkinnedMesh(g,m);o.name=k;o.frustumCulled=false;if(k==='body'){m.onBeforeCompile=z=>{z.fragmentShader=z.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(!gl_FrontFacing)diffuseColor.rgb=vec3(.10,.008,.014);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nif(!gl_FrontFacing){metalnessFactor=0.;roughnessFactor=.45;}')};m.customProgramCacheKey=()=>'rexb'}o.bind(sk,new T.Matrix4());this.in.add(o);this.meshes.push(o);this.mats.push(m)}
    // свечение линий (neon.js): подготовка идёт через простые копии сеток, чтобы не считать скелет
    if(opt.neon){const t=new T.Group();for(const o of this.meshes)t.add(new T.Mesh(o.geometry,o.material));try{opt.neon(t,'rex')}catch(e){}t.children.forEach((q,i)=>{this.meshes[i].material=this.mats[i]=q.material})}
    // ---- скелет ----
    this.BQ=[...Array(NB)].map(Q);this.BT=[...Array(NB)].map(()=>V());this.HIP=V(-.045,-.072,-.235);this.NJ=RG.nj.map(va);this.HJ=va(RG.hj);this.JJ=va(RG.jj);this.JX=va(RG.jx).normalize();this.TJ=RG.tj.map(va);this.MO=va(RG.mouth);
    this.q0=Q();this.q1=Q();this.q2=Q();this.m4=new T.Matrix4();[this.a1,this.a2,this.a3,this.a4,this.a5]=[0,0,0,0,0].map(()=>V());this.UP=V(0,1,0);this.XA=V(1,0,0);
    const a=this.a1;this.TQ=[];for(let i=0;i<TN;i++){a.subVectors(this.TJ[i+1],this.TJ[i]).normalize();this.TQ.push(this.frame(Math.atan2(a.x,a.z),Math.asin(a.y),Q()).invert())}
    this.legs=[-1,1].map((sd,n)=>{const r=RG.leg[sd],h=va(r.h),k=va(r.k),a=va(r.a),m=va(r.m);return{sd,b:sd<0?21:25,h,k,a,m,l1:h.distanceTo(k),l2:k.distanceTo(a),am:a.clone().sub(m),q1:this.seg(k.clone().sub(h),this.XA,Q()).invert(),q2:this.seg(a.clone().sub(k),this.XA,Q()).invert(),q3:this.seg(a.clone().sub(m),this.XA,Q()).invert(),nx:sd*.165,nz:.085,ph:n*.5,w:V(sd*.165,0,-.15),from:V(),to:V(),yaw:0,fy:0,ty:0,air:0,lift:0,th:.6,ts:.6,cs:0,curl:0,q0:0,pos:V(),hit:false}});
    this.arms=[-1,1].map(sd=>({b:sd<0?29:31,a:RG.arm[sd].map(va)}));
    Object.assign(this,{t:0,ph:0,pos:V(),yaw:0,yr:0,sp:0,by:0,bv:0,sway:0,roll:0,pitch:0,ny:0,jaw:0,look:0,bend:0,rt:9,ta:Array(TN).fill(0),tv:Array(TN).fill(0),fwd:V(0,0,1),rgt:V(-1,0,0),mouth:V()});this.step(.016,{v:0});for(const L of this.legs)L.w.copy(this.neutral(L,V(),0))}
  frame(y,p,o){const{a1,a2,a3,UP}=this,c=Math.cos(p);a1.set(Math.sin(y)*c,Math.sin(p),Math.cos(y)*c);a2.copy(UP).addScaledVector(a1,-a1.y).normalize();a3.crossVectors(a1,a2);return o.setFromRotationMatrix(this.m4.makeBasis(a1,a2,a3))}
  seg(d,side,o){const{a1,a2,a3}=this;a1.copy(d).normalize();a2.copy(side).addScaledVector(a1,-side.dot(a1)).normalize();a3.crossVectors(a1,a2);return o.setFromRotationMatrix(this.m4.makeBasis(a1,a2,a3))}
  bpt(i,p,o){return o.copy(p).applyQuaternion(this.BQ[i]).add(this.BT[i])}
  child(i,par,q,pv){this.bpt(par,pv,this.a5);this.BQ[i].copy(q);this.BT[i].copy(this.a5).sub(this.a4.copy(pv).applyQuaternion(q))}
  neutral(L,o,yw){return o.set(L.nx,0,L.nz-.235).applyAxisAngle(this.UP,yw).add(this.pos)}
  roar(){this.rt=0}
  step(dt,{v=0,yr=0}={}){const S=this,{a1,a2,a3,q0,q1,q2,UP,XA,fwd,rgt,BQ,BT}=S;dt=Math.min(.05,dt);S.t+=dt;S.rt+=dt;S.sp+=(v-S.sp)*Math.min(1,dt*2);S.yr+=(yr-S.yr)*Math.min(1,dt*3);S.yaw+=S.yr*dt;fwd.set(Math.sin(S.yaw),0,Math.cos(S.yaw));rgt.set(-fwd.z,0,fwd.x);S.pos.addScaledVector(fwd,S.sp*dt);
    const y_=-S.yr,vv=Math.abs(S.sp),sw=.36,go=vv>.03||Math.abs(S.yr)>.04,T_=go?cl(1.05/(vv+.32),1,2.6):1.7,amp=cl(vv/.3+Math.abs(S.yr)*.8,0,1);let far=0;for(const L of S.legs){S.neutral(L,a1,S.yaw);far=Math.max(far,Math.hypot(a1.x-L.w.x,a1.z-L.w.z));L.hit=false}if(go||far>.075||S.legs.some(L=>L.air))S.ph+=dt/T_;
    // шаг: опорная стопа стоит на месте, вторая летит туда, где тело будет к середине следующей опоры
    for(const L of S.legs){const p=(S.ph+L.ph)%1,pull=S.neutral(L,a1,S.yaw).distanceTo(a2.set(L.w.x,a1.y,L.w.z));if(p<sw&&!L.air&&!L.skip){if(go||pull>.05){L.air=1;L.from.copy(L.w);L.fy=L.yaw;L.q0=p}else L.skip=1}if(p>=sw)L.skip=0;
      if(L.air){const u=cl(p/sw,0,1),rem=(sw-Math.min(p,sw))*T_,st=(1-sw)*T_,yw=S.yaw+S.yr*(rem+st*.5);S.neutral(L,L.to,yw).addScaledVector(fwd,S.sp*(rem+st*.5)+(vv>.05?.015:0));L.ty=yw+L.sd*.1;const e=sr((u-.04)/.93);L.w.lerpVectors(L.from,L.to,e);L.w.y=0;L.yaw=L.fy+(L.ty-L.fy)*e;L.lift=(.085+.02*Math.min(1,vv))*Math.sin(Math.PI*Math.pow(u,.85))*(go?1:.55);L.th=mx(-.25,.75,ss(u,0,.45))+mx(0,-.12,ss(u,.55,1));L.curl=.75*Math.sin(Math.PI*cl(u*1.15,0,1))-.28*ss(u,.7,.95);
        if(p>=sw||p<L.q0-.5){L.air=0;L.lift=0;L.w.copy(L.to);L.w.y=0;L.hit=true;S.bv-=.16*cl(.35+vv*.75,.3,1)}}
      if(!L.air){const u=cl((p-sw)/(1-sw),0,1),mov=cl(vv/.2,0,1);L.lift=0;L.th=mx(.6,mx(.55,-.25,ss(u,.55,1)),mov);L.curl=0}
      L.ts+=(L.th-L.ts)*Math.min(1,dt*20);L.cs+=(L.curl-L.cs)*Math.min(1,dt*18);L.q0=p}
    // туловище на пружине: проседает на каждом шаге, переваливается с ноги на ногу
    const cyc=Math.sin((S.ph+S.legs[0].ph)*2*Math.PI-sw*Math.PI);S.bv+=(-S.by*95-S.bv*9)*dt;S.by+=S.bv*dt;S.sway+=(cyc*.03*amp-S.sway)*Math.min(1,dt*7);S.roll+=(-cyc*.045*amp-S.roll)*Math.min(1,dt*6);
    const rr=S.rt<2.9?ss(S.rt,0,.45)*(1-ss(S.rt,2.1,2.9)):0,ro=S.rt<2.6?ss(S.rt,.2,.45)*(1-ss(S.rt,1.8,2.5)):0;S.ro=ro;S.pitch+=((.02*amp-.1*rr)-S.pitch)*Math.min(1,dt*7);
    q1.setFromAxisAngle(UP,S.yaw+cyc*.035*amp);q0.setFromAxisAngle(XA,S.pitch);q1.multiply(q0);q0.setFromAxisAngle(a2.set(0,0,1),S.roll);q1.multiply(q0);a3.set(S.pos.x,-.086-.02*amp+S.by*.5+.007*Math.cos(S.ph*4*Math.PI)*amp+.004*Math.sin(S.t*1.3),S.pos.z).addScaledVector(rgt,-S.sway).addScaledVector(fwd,-.235);BQ[0].copy(q1);BT[0].copy(a3).sub(S.a4.copy(S.HIP).applyQuaternion(q1));
    // шея и голова: смотрят в поворот (и туда, куда просит look), в рёве поднимаются
    S.ny+=(cl(-y_+S.look,-1.1,1.1)*(1-rr*.6)-S.ny)*Math.min(1,dt*2.2);const br=Math.sin(S.t*1.1)*.012,shk=ro*Math.sin(S.t*31)*.016,np=(-.42*rr+br-S.pitch*.8-S.by*1.6)/4,hp=.3*rr-S.by*.8,Rt=BQ[0];let qy=0,qx=0;for(let i=0;i<5;i++){qy+=i<4?S.ny*.13-cyc*.01*amp:S.ny*.22+shk;qx+=i<4?np:hp+shk;q1.setFromAxisAngle(UP,qy);q0.setFromAxisAngle(XA,qx);q1.multiply(q0).premultiply(Rt);S.child(i+1,i,q1,i<4?S.NJ[i]:S.HJ)}
    const jt=ro>.05?1:.05+.04*Math.sin(S.t*1.1);S.jaw+=(jt-S.jaw)*Math.min(1,dt*(jt>S.jaw?10:6));q1.setFromAxisAngle(S.JX,S.jaw*.40).premultiply(BQ[5]);S.child(6,5,q1,S.JJ);S.bpt(5,S.MO,S.mouth).sub(S.pos).applyAxisAngle(UP,-S.yaw);
    // хвост: каждое звено догоняет предыдущее
    let pr=y_*.55-cyc*.1*amp;for(let i=0;i<TN;i++){const s=i/(TN-1),tg=pr*(i?.98:.35)+.035*Math.sin(S.t*.95-i*.45)*(1-amp*.5)+S.bend*.12;S.tv[i]+=((tg-S.ta[i])*(120-55*s)-S.tv[i]*(15-5*s))*dt;S.ta[i]+=S.tv[i]*dt;pr=S.ta[i];S.frame(Math.PI+S.ta[i],-.1+.26*s*s+.05*Math.sin(S.ph*4*Math.PI-i*.5)*amp-S.by*1.2*s,q1).multiply(S.TQ[i]).premultiply(Rt);S.child(7+i,i?6+i:0,q1,S.TJ[i])}
    for(const L of S.legs)S.leg(L);
    S.arms.forEach((a,i)=>{const g=Math.sin(S.ph*2*Math.PI+(i?Math.PI:0));q1.setFromAxisAngle(XA,-.1*g*amp-.45*rr+.03*Math.sin(S.t*1.7+i)).premultiply(Rt);S.child(a.b,0,q1,a.a[0]);q0.setFromAxisAngle(XA,-.12*g*amp+.35*rr);q1.multiply(q0);S.child(a.b+1,a.b,q1,a.a[1])});
    for(let i=0;i<NB;i++){S.B[i].quaternion.copy(BQ[i]);S.B[i].position.copy(BT[i])}
    // дно уезжает, зверь на месте
    S.in.rotation.y=-S.yaw;S.in.position.copy(S.pos).negate().applyAxisAngle(UP,-S.yaw);for(const L of S.legs)L.pos.copy(L.w).sub(S.pos).applyAxisAngle(UP,-S.yaw)}
  leg(L){const S=this,{a1,a2,a4,a5,q0,q1,q2,UP,fwd,rgt}=S,H=S.bpt(0,L.h,S.V()),M=S.V(L.w.x,GND+.062+L.lift,L.w.z),fy=L.yaw,A=S.V(),ln=L.am.length();let t=L.ts;for(let i=0;i<36;i++){A.set(0,Math.cos(t)*ln,-Math.sin(t)*ln).applyAxisAngle(UP,fy).add(M);if(A.distanceTo(H)<(L.l1+L.l2)*.972)break;t-=.03}
    let d=a1.subVectors(A,H).length();const m=(L.l1+L.l2)*.985;if(d>m){a1.normalize();M.addScaledVector(a1,-(d-m));A.addScaledVector(a1,-(d-m));d=m}const mn=.25;if(d<mn+.06){const e=mn+.06*Math.exp((d-mn-.06)/.06);a1.subVectors(A,H);a1.y-=.02;a1.normalize().multiplyScalar(e).add(H);M.add(a1).sub(A);A.copy(a1);d=e}
    const u=a1.subVectors(A,H).normalize().clone(),x=(L.l1*L.l1-L.l2*L.l2+d*d)/(2*d),h=Math.sqrt(Math.max(1e-6,L.l1*L.l1-x*x)),kn=a2.copy(fwd).addScaledVector(rgt,-L.sd*.22).clone();kn.addScaledVector(u,-kn.dot(u)).normalize();const K=H.clone().addScaledVector(u,x).addScaledVector(kn,h),sv=rgt.clone().multiplyScalar(-1),b=L.b;
    q1.copy(S.seg(a5.subVectors(K,H),sv,q0)).multiply(L.q1);S.child(b,0,q1,L.h);q1.copy(S.seg(a5.subVectors(A,K),sv,q0)).multiply(L.q2);S.child(b+1,b,q1,L.k);q1.copy(S.seg(a5.subVectors(A,M),new S.T.Vector3(1,0,0).applyAxisAngle(UP,fy),q0)).multiply(L.q3);S.child(b+2,b+1,q1,L.a);q1.setFromAxisAngle(UP,fy);q0.setFromAxisAngle(S.XA,L.cs);q1.multiply(q0);S.child(b+3,b+2,q1,L.m)}
}
