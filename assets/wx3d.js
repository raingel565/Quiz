// Заставки погоды в 3D поверх экрана (вместо видео): Аквапояс, Длань Морей, Шторм, Затишье, Рубеж. Откат: ?wx3=0 или localStorage wx3=0.
// WX3.warm(корабль) готовит сцену заранее, в фоне; WX3.ready(погода, корабль) — можно ли показать прямо сейчас; если нет, игра показывает обычное видео.
// Прорыв Бездны (belt) и Рексус (zun) в wxmore.js готовы, но пока не включены: решение Максима 28.12.2026.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import './neon.js?v=3';
import {AquaBelt} from './wxaqua.js?v=1';
import {SeasHand} from './wxtarai.js?v=1';
import {Weathers} from './wxmore.js?v=1';
const KINDS={aqua:2.6,tarai:1.7,storm:3.1,still:3,buster:2}; // с какой секунды сценария начинается повторный показ
const IDS=['raid','king','wave','donat','destr','shark','neo','renn','hunt','dozor','love','base'];
const YW={destr:-.44,shark:-.33,base:-.46,raid:-.44},FRAC={hunt:.42,dozor:.42};           // ватерлиния, как на палубе (deck3d.js)
const DIM={neo:.42,wave:.30,renn:.42,shark:.85,donat:.85};                                 // светлые корабли не должны выгорать
const S={B:null,cv:null,W:null,ships:new Map(),cur:null,busy:false,fail:false,slow:false,done:null};
const FORCE=/[?&]wx3=1/.test(location.search); // ?wx3=1 — не переходить на видео даже при рывках (для проверки)
try{S.slow=!FORCE&&sessionStorage.getItem('wx3slow')==='1'}catch(e){}
const LD=new GLTFLoader(),get=u=>new Promise((ok,no)=>LD.load(u,g=>ok(g.scene),undefined,no)),norm=id=>IDS.includes(id)?id:'base';
const lite=()=>{try{return matchMedia('(pointer:coarse)').matches&&!/[?&]console(=1|&|$)/.test(location.search)}catch(e){return false}};
function css(){if(document.getElementById('wx3css'))return;const s=document.createElement('style');s.id='wx3css';s.textContent='#akvid.wx3{padding:0;background:#050d18;animation:none;opacity:0;transition:opacity .4s ease}#akvid.wx3.in{opacity:1}#akvid.wx3.out{animation:none;opacity:0;transition:opacity .55s ease}#akvid.wx3 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}#akvid.wx3 .avx{top:max(12px,env(safe-area-inset-top));right:12px;padding:10px 14px;font-size:13px;font-weight:600;background:rgba(8,18,32,.5);opacity:.85}body.wx3on #app,body.wx3on #deck{visibility:hidden}';document.head.appendChild(s)}
async function shipOf(id){if(S.ships.has(id)){const g=S.ships.get(id);S.ships.delete(id);S.ships.set(id,g);return g}
  const m=await get('assets/ships/'+id+'_parts.glb?v=1');m.updateMatrixWorld(true);const b=new T.Box3().setFromObject(m),c=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3());let hull=null,hv=0;m.traverse(o=>{if(o.isMesh){const n=o.geometry.attributes.position.count;if(n>hv){hv=n;hull=o}}});
  const hb=new T.Box3().setFromObject(hull),yw=YW[id]!=null?YW[id]:hb.min.y+(hb.max.y-hb.min.y)*(FRAC[id]||.30)-c.y;m.position.sub(c);
  const k=Math.min(16/z.x,15/z.y),v=new T.Group(),g=new T.Group();v.add(m);v.rotation.y=-Math.PI/2;v.scale.setScalar(k);v.position.y=-yw*k;g.add(v);S.ships.set(id,g);
  if(S.ships.size>4){const[o,q]=S.ships.entries().next().value;if(o!==S.cur){S.ships.delete(o);q.traverse(e=>{if(e.isMesh){e.geometry.dispose();[].concat(e.material).forEach(t=>{for(const n of['map','normalMap','roughnessMap','metalnessMap'])t[n]&&t[n].dispose();t.dispose()})}})}}return g}
async function warm(id){id=norm(id);if(S.fail||S.busy||S.slow||S.on||(S.B&&S.cur===id))return;S.busy=true;
  try{
    if(!S.B){const cv=S.cv=document.createElement('canvas');cv.addEventListener('webglcontextlost',e=>{e.preventDefault();S.fail=true;S.done&&S.done()});const B=await AquaBelt.create(cv,{lite:lite()});S.B0=B;const hand=new SeasHand(B);
      S.W=new Weathers(B,{hand,load:n=>get(n==='dozor'?'assets/ships/dozor_parts.glb?v=1':'assets/deck/'+(n==='rex'?'rex_parts':n)+'.glb?v=1')});B.size(64,64,1)}
    const B=S.B0,g=await shipOf(id);B.setShip(g,DIM[id]||1);
    if(!S.B){await S.W.ready('buster');for(const k in KINDS){B.setMode(k);await new Promise(r=>setTimeout(r,60))}} // карты отражений считаем по одной, с паузами
    if(B.R.compileAsync)await B.R.compileAsync(B.sc,B.cam);else B.R.compile(B.sc,B.cam);
    S.cur=id;S.B=B}catch(e){console.warn('wx3',e);S.fail=!S.B}
  S.busy=false}
const ready=(k,id)=>!!(S.B&&!S.fail&&!S.slow&&!S.on&&!S.busy&&KINDS[k]!=null&&S.cur===norm(id));
// ---------- звук: шум воды, гул и шипение из белого шума ----------
let A=null;
function audio(){if(A)return A;const c=new(window.AudioContext||window.webkitAudioContext)(),n=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const out=c.createGain();out.gain.value=0;out.connect(c.destination);
  const ch=(f,q,type)=>{const s=c.createBufferSource();s.buffer=n;s.loop=true;const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(b).connect(g).connect(out);s.start(0,Math.random()*2);return{g:g.gain,f:b.frequency}};
  return A={c,out:out.gain,sea:ch(520,.4,'lowpass'),low:ch(70,1.1,'lowpass'),hiss:ch(2600,.5,'bandpass')}}
const e=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function mix(k,s,U){const t=A.c.currentTime,to=(p,v)=>p.setTargetAtTime(v,t,.07);let v;
  if(k==='aqua'){const n=e(1.2,5.2,s),h=e(5.15,5.4,s)*(1-e(5.7,8.6,s));v=[.10+n*(1-e(5.6,8.5,s))*.35+h*.5,520+n*(s<5.6?900:200)-h*250,n*(1-e(5.8,8.8,s))*1.5+h*1.6,n*(1-e(5.2,5.5,s))*.10+e(5.7,6.2,s)*(1-e(6.6,9,s))*.10]}
  else if(k==='tarai'){const b=e(.4,2.3,s),h=e(2.3,2.6,s),z=h*(1-.45*e(4,8.8,s));v=[.10+b*.12+z*.42,480+z*700,b*.9*(1-h)+z*1.9,z*.16]}
  else v=S.B.act().snd(s,U);to(A.sea.g,v[0]);to(A.sea.f,v[1]);to(A.low.g,v[2]);to(A.hiss.g,v[3])}
// показ: o.short — повтор за партию (~5 с вместо 9), o.sound — звук игры включён, done — что делать после
function play(k,o,done){const B=S.B;css();const box=document.createElement('div');box.id='akvid';box.className='wx3';box.innerHTML='<button class="avx" aria-label="Пропустить заставку">Пропустить</button>';box.prepend(S.cv);document.body.appendChild(box);
  S.on=true;window.WX3ON=1;B.setMode(k);const P=(B.act()||B).p;P.length=o.short?7.6:9;let w=0,h=0,pr=0,ema=16,n=0,last=performance.now(),fin=false,t0=last;const DP=[0,1,.75,.6];
  const fit=()=>{w=innerWidth;h=innerHeight;B.size(w,h,DP[pr])};fit();
  const end=()=>{if(fin)return;fin=true;S.done=null;document.body.classList.remove('wx3on');window.WX3ON=0;box.classList.add('out');if(A)A.out.setTargetAtTime(0,A.c.currentTime,.12);
    setTimeout(()=>{S.on=false;cancelAnimationFrame(raf);box.remove();if(A)setTimeout(()=>{if(!S.on)A.c.suspend().catch(()=>{})},500);if(S.slow)drop();done&&done()},560)};
  S.done=end;B.onEnd=end;box.querySelector('.avx').onclick=q=>{q.stopPropagation();end()};let tap=0;box.addEventListener('pointerup',()=>{const t=Date.now();if(t-tap<400)end();tap=t});
  if(o.sound)try{audio();A.c.resume().catch(()=>{});A.out.cancelScheduledValues(0);A.out.setValueAtTime(0,A.c.currentTime);A.out.setTargetAtTime(.9,A.c.currentTime,.15)}catch(q){A=null}
  B.play(o.short?KINDS[k]:0);let raf=0;
  const loop=t=>{if(!box.isConnected){if(!fin){fin=true;S.on=false;window.WX3ON=0;document.body.classList.remove('wx3on');S.done=null;if(A)A.out.value=0}return}raf=requestAnimationFrame(loop);if(document.hidden){last=t;return}const ms=t-last;last=t;if(w!==innerWidth||h!==innerHeight)fit();
    try{B.frame(Math.max(0,Math.min(.066,ms/1000)))}catch(q){console.warn('wx3',q);S.fail=true;return end()}
    if(A&&o.sound&&!fin)mix(k,Math.max(0,B.T)/P.length*9,B.U);n++;
    const lag=()=>{if(S.slow||FORCE)return;S.slow=true;try{sessionStorage.setItem('wx3slow','1')}catch(q){}};if(n===16&&t-t0>3200)lag();
    // не тянет — сначала снижаем чёткость, потом выключаем сглаживание; если и так рывки, до конца сеанса возвращаемся к видео
    if(n>12){ema+=(Math.min(ms,200)-ema)*.08;if(ema>34&&n>30){if(pr<3){pr++;fit()}else if(B.gfx.fxaa)B.gfx.fxaa=false;else if(ema>70)lag();ema=16;n=13}}};
  raf=requestAnimationFrame(t=>{last=t;try{B.draw()}catch(q){}box.classList.add('in');setTimeout(()=>{if(!fin)document.body.classList.add('wx3on')},420);loop(t)});
  setTimeout(end,o.short?9500:14000);return true}
function drop(){try{for(const g of S.ships.values())g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});S.ships.clear();S.B.dispose()}catch(q){}S.B=null;S.cur=null}
window.WX3={warm,ready,play,state:S};
