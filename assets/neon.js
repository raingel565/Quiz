// Киберпанк-раскраска и подсветка 3D-кораблей: одна на все сцены (палуба, гонка, заплыв, дуэль, кооператив, просмотр).
// Подключается раньше сцен и дополняет материалы при загрузке ships/*_parts.glb. Сами модели не меняются. Откат: ?neon=0 или localStorage neon=0.
//  1) краска: серые места текстуры красятся в цвет корабля, тёплые (дерево, латунь) — в цвет отделки, низ корпуса темнее;
//  2) нарисованные в текстуре неоновые линии начинают светиться; 3) по борту идут две световые полосы с бегущим импульсом; 4) цветной контур по краю силуэта.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
let ON=true;try{const m=/[?&]neon=([01])/.exec(location.search);ON=m?m[1]==='1':localStorage.getItem('neon')!=='0'}catch(e){}
// в гонке, заплыве и дуэли свет очень яркий и тёплый: краску делаем темнее и менее зеркальной, неон ярче (d — множитель тёмности корпуса на корабль)
const COOP=/coopship/.test(location.pathname),RACE=/\/race\/|shipbattle/.test(location.pathname),TM={value:0};
// p — краска корпуса и её сила, t — отделка и сила, g — цвет светящихся линий текстуры (или null), a/b — неон полос и контура, y — высоты полос (доля высоты корпуса), s — насыщенность, e — яркость сцены для корабля (её гасим)
const C={
 raid:{d:.42,p:[0x1d2c66,.8],t:[0x9a5a34,.25],g:0x35e6f0,a:0x19e3ff,b:0xff2a4d,y:[.30,.52],s:1.25,e:.8},
 king:{p:[0x3b2470,.5],t:[0x8a5cff,.3],g:0x6dff7a,a:0x7dff5a,b:0xb04bff,y:[.30,.54],s:1.3,e:1.11},
 wave:{d:.75,p:[0xcfd8f2,.2],t:[0xff5ae0,.2],g:0x3df5e0,a:0x22f0ff,b:0xff3df0,y:[.34,.58],s:1.35,e:.15},
 donat:{p:[0x8a1626,.5],t:[0xb8321c,.35],g:null,a:0xff7a1a,b:0xff2e7e,y:[.32,.56],s:1.2,e:.8},
 destr:{p:[0x1d4f7c,.82],t:[0xe08a34,.7],g:null,a:0x18d4ff,b:0xff6a1f,y:[.30,.55],s:1.5,e:1.38},
 shark:{p:[0xc9641a,.15],t:[0xff8a1f,.2],g:0x59f7ff,a:0x2ff3ff,b:0xffd21f,y:[.34,.60],s:1.2,e:.62},
 neo:{p:[0x9fb4cc,.3],t:[0xff7a2a,.4],g:0x2fe6ff,a:0x16dcff,b:0xff7a1f,y:[.30,.52],s:1.35,e:.23},
 renn:{p:[0x2b4f8a,.35],t:[0xffc63a,.2],g:null,a:0xff3b5c,b:0xffc21f,y:[.32,.56],s:1.2,e:.25},
 hunt:{d:.7,p:[0x3a4a78,.45],t:[0xc98a3c,.35],g:null,a:0xa25bff,b:0x3fd8ff,y:[.30,.54],s:1.25,e:.7},
 dozor:{d:.45,p:[0x1c2c54,.75],t:[0xff2d4a,.4],g:0xffffff,a:0xff2440,b:0x3f8cff,y:[.34,.58],s:1.3,e:1.27},
 base:{d:.85,p:[0x4a5a78,.1],t:[0xb0713a,0],g:null,a:0xffa83a,b:0x38c8ff,y:[.30,.0],s:1.2,e:1.1},
 love:{d:.6,p:[0x6a1240,.7],t:[0xff7fb8,.25],g:0x49f0ff,a:0xff3fa4,b:0x49e6ff,y:[.32,.56],s:1.25,e:.96},
 // не корабли: только свечение линий из текстуры и слабый контур (n:1 — без полос по борту и без перекраски)
 rex:{n:1,p:[0,0],t:[0,0],g:0x3fe8ff,a:0x2fe0ff,b:0x36ffb0,y:[-9,0],s:1.15,e:.7},
 aspid:{n:1,p:[0,0],t:[0,0],g:0x3fe8ff,a:0x25e0ff,b:0x9a6bff,y:[-9,0],s:1.12,e:.8},
 cannon:{n:1,p:[0,0],t:[0,0],g:0x2fe6ff,a:0x19e3ff,b:0xff8a3a,y:[-9,0],s:1.2,e:.8}};
const DKE={neo:.3,wave:.2,renn:.3,shark:.8,donat:.8};
const col=h=>new T.Color(h==null?0:h);
function patch(m,k,dim){
  const c=C[k],gain=COOP?1:RACE?1/Math.max(.12,c.e):.62/(DKE[k]||1), // палуба и просмотр: своя яркость сцены (DL в deck3d.js), иначе светлые корабли выгорают в белое
    ob=m.onBeforeCompile,U={nT:TM,nP:{value:new T.Vector4(...col(c.p[0]).toArray(),c.p[1])},nR:{value:new T.Vector4(...col(c.t[0]).toArray(),c.t[1])},nG:{value:new T.Vector4(...col(c.g).toArray(),c.g==null?0:1)},nA:{value:col(c.a)},nB:{value:col(c.b)},nY:{value:new T.Vector4(c.y[0]+(RACE?.17:0),c.y[1]+(RACE&&c.y[1]>0?.17:0),c.s*(RACE?1.12:1),gain)},nS:{value:dim},nD:{value:RACE&&!c.n?(c.d||.8):1}};
  const RIM=c.n?'.13':'.42';
  m.onBeforeCompile=function(s,r){if(ob)ob.call(this,s,r);Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aN;varying vec4 vNe;varying float vNy;').replace('#include <begin_vertex>','#include <begin_vertex>\nvNe=aN;vNy=abs(normal.y);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vNe;varying float vNy;uniform float nT;uniform vec4 nP,nR,nG,nY;uniform vec3 nA,nB;uniform float nD;uniform vec3 nS;float neGl;')
     .replace('#include <color_fragment>',`#include <color_fragment>
{vec3 o=diffuseColor.rgb;float mx=max(o.r,max(o.g,o.b)),mn=min(o.r,min(o.g,o.b)),sa=(mx-mn)/max(mx,.004),l=dot(o,vec3(.3,.59,.11));
float warm=smoothstep(.28,.6,sa)*step(o.b,o.r);
neGl=nG.a>.5?(nG.r>.9&&nG.b>.9?smoothstep(.55,.85,mn):smoothstep(.45,.75,sa)*smoothstep(.05,.3,mx)*smoothstep(.93,.985,dot(normalize(o+1e-4),normalize(nG.rgb)))):0.;
float lp=pow(max(l,0.),.8)*2.6+.015;vec3 q=mix(o,nP.rgb*lp*1.5,nP.a*(1.-warm)*(1.-neGl));q=mix(q,nR.rgb*lp*1.7,nR.a*warm*(1.-neGl));
float ql=dot(q,vec3(.3,.59,.11));q=max(mix(vec3(ql),q,nY.z),0.);if(vNe.w>.5)q*=mix(.55,1.12,smoothstep(.12,.55,vNe.y));diffuseColor.rgb=q*mix(nD,1.,max(neGl,warm*.5));}`)
     .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n{float pk=1.-step(.99,nD);metalnessFactor*=1.-.65*pk;roughnessFactor=mix(roughnessFactor,max(roughnessFactor,.62),pk);}')
     .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{float sW=nD<.99?1.7:1.;vec3 sP=vNe.xyz*nS,sN=cross(dFdx(sP),dFdy(sP));float side=1.-smoothstep(.45,.72,abs(sN.y)/max(length(sN),1e-9)),pu=.72+.28*sin(vNe.x*14.-nT*2.6);vec3 e=nG.rgb*neGl*(1.5+.5*sin(nT*1.7+vNe.x*5.));
if(vNe.w>.5){float d=abs(vNe.y-nY.x),d2=abs(vNe.y-nY.y),da=smoothstep(.35,.5,abs(fract(vNe.x*9.+.02*nT)-.5)*2.);
float run=pow(max(0.,1.-abs(fract(vNe.x*.5-nT*.13)-.5)*5.),2.);
e+=nA*side*(smoothstep(.022*sW,.006*sW,d)*(1.7*pu+3.*run)+exp(-d*26.)*.22);if(nY.y>.01)e+=nB*side*(smoothstep(.014*sW,.004*sW,d2)*da*1.8+exp(-d2*34.)*.10);
e+=nA*exp(-max(vNe.y-.12,0.)*13.)*.16;}
float ri=pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),3.2);e+=mix(nB,nA,smoothstep(-.35,.35,vNe.z))*ri*RIM*(nD<.99?.55:1.);
totalEmissiveRadiance+=e*nY.w;}`.replace('RIM',RIM))};
  const kk='neon-'+k;m.customProgramCacheKey=()=>kk;const cl=m.clone;m.clone=function(){return patch(cl.call(this),k,dim)};m.needsUpdate=true;return m}
export function apply(scene,k){
  if(!C[k]||scene.userData.neon)return;scene.userData.neon=1;scene.updateMatrixWorld(true);
  const bb=new T.Box3().setFromObject(scene),sz=bb.getSize(new T.Vector3());let hull=null,hv=0;scene.traverse(o=>{if(o.isMesh){const b=new T.Box3().setFromObject(o),s=b.getSize(new T.Vector3()),v=s.x*s.z;if(v>hv){hv=v;hull=o}}});
  const hb=new T.Box3().setFromObject(hull),hy=hb.max.y-hb.min.y,v=new T.Vector3(),seen=new Map();
  scene.traverse(o=>{if(!o.isMesh)return;const g=o.geometry,p=g.attributes.position,a=new Float32Array(p.count*4),h=o===hull&&!C[k].n?1:0;
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);a[i*4]=(v.x-bb.min.x)/sz.x;a[i*4+1]=(v.y-hb.min.y)/hy;a[i*4+2]=(v.z-(bb.min.z+bb.max.z)/2)/sz.z;a[i*4+3]=h}
    g.setAttribute('aN',new T.BufferAttribute(a,4));if(!seen.has(o.material))seen.set(o.material,patch(o.material,k,new T.Vector3(sz.x,hy,sz.z)));o.material=seen.get(o.material)})}
if(ON){
  const ld=GLTFLoader.prototype.load;
  GLTFLoader.prototype.load=function(u,ok,...r){const m=/ships\/([a-z]+)_parts\.glb/.exec(u)||/(rex)_parts\.glb/.exec(u)||/(aspid|cannon)\.glb/.exec(u);return ld.call(this,u,m?g=>{try{apply(g.scene,m[1])}catch(e){console.log('neon',e)}ok(g)}:ok,...r)};
  const t0=performance.now();(function t(n){TM.value=((n||t0)-t0)/1000;requestAnimationFrame(t)})();
}
window.NEON={on:ON,C};
