// Гибкое тело Аспида: модель из «Анатомии Аспида» (assets/aspid/), где каждая точка привязана к оси из 64 узлов.
// const a=await AspidBody.load(T); scene.add(a.g); a.along(путь,d,…) — тело лежит на пути, голова на расстоянии d от начала.
// a.jaw 0…1 — пасть, a.wave [место 0…1, сила] — вспышка неона, бежит от головы к хвосту. Размер задаёт scale: метров в единице модели.
const N=64,POSE=`attribute float aS,aJ;uniform vec4 uX[64],uQ[64],uH;uniform float uJw,uK;
vec3 rt(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void pose(vec3 l,vec3 n,out vec3 P,out vec3 M){float q=clamp(aS,0.,1.)*63.;int i=int(min(q,62.));float f=q-float(i);vec4 X=mix(uX[i],uX[i+1],f),Q=normalize(mix(uQ[i],uQ[i+1],f));
if(aJ>0.&&uJw!=0.){float c=cos(uJw*aJ),s=sin(uJw*aJ);l.xy=vec2(l.x*c-l.y*s,l.x*s+l.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
vec4 h=normalize(mix(vec4(0.,0.,0.,1.),uH,smoothstep(.05,-.004,aS)));P=X.xyz+rt(Q,rt(h,l*uK*X.w));M=rt(Q,rt(h,n));}
`,NO=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
export class AspidBody{
  static async load(T,base='assets/aspid/'){const tl=new T.TextureLoader(),tx=(n,srgb)=>new Promise((ok,no)=>tl.load(base+n+'.webp?v=1',t=>{t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;ok(t)},undefined,no));
    const[b,m,n,o]=await Promise.all([fetch(base+'body.bin?v=1').then(r=>{if(!r.ok)throw new Error('body '+r.status);return r.arrayBuffer()}),tx('map',1),tx('nrm'),tx('orm')]);return new AspidBody(T,b,m,n,o)}
  constructor(T,buf,map,nrm,orm){this.T=T;const V=T.Vector3,hl=new DataView(buf).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),B0=4+hl;this.L=H.L;this.rad=H.rad;this.fix=new T.Quaternion(...H.fix);
    this.U={uX:{value:[...Array(N)].map(()=>new T.Vector4(0,-900,0,1))},uQ:{value:[...Array(N)].map(()=>new T.Vector4(0,0,0,1))},uH:{value:new T.Vector4(0,0,0,1)},uJw:{value:0},uK:{value:1},uT:{value:0},uR:{value:new T.Vector2(0,0)},uNe:{value:1}};
    this.p=[...Array(N)].map(()=>new V());this.u=[...Array(N)].map(()=>new V());this.scale=25;this.jaw=0;this.turn=[0,0];this.g=new T.Group();
    const mat={shell:new T.MeshStandardMaterial({map,normalMap:nrm,roughnessMap:orm,metalnessMap:orm,metalness:.55,roughness:.8,side:T.DoubleSide,normalScale:new T.Vector2(1,-1)}),teeth:new T.MeshStandardMaterial({color:0xefe6d2,roughness:.35}),eyes:new T.MeshStandardMaterial({color:0x000000,emissive:new T.Color(.35,1.7,1.9)})};
    for(const k in H.parts){const e=H.parts[k],n=e.n,g=new T.BufferGeometry(),A=(C,o,c)=>new C(buf.slice(B0+o,B0+o+c*C.BYTES_PER_ELEMENT)),q=A(Uint16Array,e.p,n*3),P=new Float32Array(n*3);for(let i=0;i<n*3;i++)P[i]=e.lo[i%3]+q[i]/65535*e.sz[i%3];const s=A(Uint16Array,e.s,n),S=new Float32Array(n);for(let i=0;i<n;i++)S[i]=s[i]/65535*1.2-.1;
      g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(A(Int8Array,e.nr,n*3),3,true));g.setAttribute('aS',new T.BufferAttribute(S,1));g.setAttribute('aA',new T.BufferAttribute(A(Uint8Array,e.a,n),1,true));g.setAttribute('aJ',new T.BufferAttribute(e.j!=null?A(Uint8Array,e.j,n):new Uint8Array(n),1,true));if(e.uv!=null)g.setAttribute('uv',new T.BufferAttribute(A(Uint16Array,e.uv,n*2),2,true));g.setIndex(new T.BufferAttribute(A(Uint16Array,e.i,e.ic),1));
      const m=mat[k],U=this.U,sh=k==='shell';m.onBeforeCompile=z=>{Object.assign(z.uniforms,U);
        z.vertexShader=POSE+'attribute float aA;varying float vS,vA,vJ;varying vec3 vL;\n'+z.vertexShader.replace('#include <beginnormal_vertex>','vec3 sP,objectNormal;pose(position,normal,sP,objectNormal);').replace('#include <begin_vertex>','vS=aS;vA=aA;vJ=aJ;vL=position;vec3 transformed=sP;');
        z.fragmentShader=NO+'uniform float uT,uJw,uNe;uniform vec2 uR;varying float vS,vA,vJ;varying vec3 vL;\n'+z.fragmentShader;
        if(sh)z.fragmentShader=z.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec3 a=diffuseColor.rgb;float nm=smoothstep(.05,.22,min(a.g,a.b)-a.r*1.25);if(!gl_FrontFacing){a=vec3(.085,.115,.125);nm=0.;}{float me=smoothstep(.02,.12,vJ)*smoothstep(.98,.88,vJ)*smoothstep(.03,.15,uJw);if(!gl_FrontFacing&&vS<.02)me=max(me,smoothstep(.03,.15,uJw));if(gl_FrontFacing)me*=.2;a=mix(a,vec3(.34,.030,.045)*(.6+.8*n3(vL*60.)),me);nm*=1.-me;}diffuseColor.rgb=a;')
          .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*.62,.16,1.);')
          .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vA;reflectedLight.indirectSpecular*=vA*vA;reflectedLight.directDiffuse*=mix(.55,1.,vA);')
          .replace('#include <opaque_fragment>','outgoingLight+=vec3(.05,.75,.85)*nm*uNe*(.55+.25*sin(vS*40.-uT*2.2)+6.*uR.y*exp(-pow((vS-uR.x)/.10,2.))+1.2*uR.y);\n#include <opaque_fragment>')};
      m.customProgramCacheKey=()=>'aspid-'+k;const o=new T.Mesh(g,m);o.frustumCulled=false;this.g.add(o)}
    this.t=new V();this.a=new V();this.b=new V();this.m=new T.Matrix4();this.q=new T.Quaternion();this.q1=new T.Quaternion();this.q2=new T.Quaternion()}
  get len(){return this.L*this.scale}
  // path(d,точка,верх) — точка пути и направление спины на расстоянии d; sway — боковая волна в метрах, ph — её фаза
  along(path,d,sway=0,ph=0){const sg=this.len/(N-1),{p,u,a,b}=this;for(let i=0;i<N;i++)path(d-i*sg,p[i],u[i]);
    if(sway){const o=p.map(v=>v.clone());for(let i=0;i<N;i++){const s=i/(N-1);a.subVectors(o[Math.min(N-1,i+1)],o[Math.max(0,i-1)]).normalize();b.crossVectors(u[i],a).normalize();p[i].addScaledVector(b,Math.sin(s*15-ph)*sway*(.04+.96*Math.min(1,s*4)))}}this.write()}
  write(){const{T,p,u,a,b,t,m,q,U}=this;U.uK.value=this.scale;for(let i=0;i<N;i++){t.subVectors(p[Math.min(N-1,i+1)],p[Math.max(0,i-1)]).normalize();a.copy(u[i]).addScaledVector(t,-u[i].dot(t)).normalize();b.crossVectors(t,a);m.makeBasis(t,a,b);q.setFromRotationMatrix(m);const x=U.uQ.value[i];if(i){const o=U.uQ.value[i-1];if(o.x*q.x+o.y*q.y+o.z*q.z+o.w*q.w<0)q.set(-q.x,-q.y,-q.z,-q.w)}x.set(q.x,q.y,q.z,q.w);U.uX.value[i].set(p[i].x,p[i].y,p[i].z,1)}
    this.q1.setFromAxisAngle(a.set(0,1,0),this.turn[0]);this.q2.setFromAxisAngle(a.set(0,0,1),this.turn[1]-this.jaw*.18);q.copy(this.fix).premultiply(this.q2).premultiply(this.q1);U.uH.value.set(q.x,q.y,q.z,q.w);U.uJw.value=this.jaw*.66}
}
// путь по опорным точкам: равномерная таблица точек и направлений спины. top — номер опорной точки, где спина смотрит вверх; от неё направление переносится вдоль пути
export function makePath(T,pts,top){const V=T.Vector3,c=new T.CatmullRomCurve3(pts.map(p=>new V(...p)),false,'centripetal');c.arcLengthDivisions=900;const n=900,P=c.getSpacedPoints(n),L=c.getLength(),st=L/n,D=P.map((_,i)=>new V().subVectors(P[Math.min(n,i+1)],P[Math.max(0,i-1)]).normalize()),U=Array(n+1);
  const at=k=>{const v=c.getPoint(k/(pts.length-1));let bi=0,bd=1e9;P.forEach((q,i)=>{const d=q.distanceToSquared(v);if(d<bd){bd=d;bi=i}});return bi},Y=new V(0,1,0),i0=at(top),pr=(v,t)=>v.addScaledVector(t,-v.dot(t)).normalize();U[i0]=pr(Y.clone(),D[i0]);for(let i=i0+1;i<=n;i++)U[i]=pr(U[i-1].clone(),D[i]);for(let i=i0-1;i>=0;i--)U[i]=pr(U[i+1].clone(),D[i]);
  const f=(d,o,u)=>{const x=d/st;if(x<=0){o.copy(P[0]).addScaledVector(D[0],d);u.copy(U[0]);return}if(x>=n){o.copy(P[n]).addScaledVector(D[n],d-L);u.copy(U[n]);return}const i=x|0,k=x-i;o.lerpVectors(P[i],P[i+1],k);u.lerpVectors(U[i],U[i+1],k)};f.L=L;f.dist=k=>at(k)*st;f.U=U;f.D=D;f.n=n;f.st=st;return f}
