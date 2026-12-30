// Заставки погоды в 3D поверх экрана (вместо видео): Аквапояс, Длань Морей, Шторм, Затишье, Рубеж. Откат: ?wx3=0 или localStorage wx3=0.
// На палубе сцена — живой фон вместо видео (WX3.deck): корабль палубы остаётся и качается на 3D-волне. На карте — слой на весь экран со своим кораблём (WX3.play).
// WX3.amb — постоянное живое море палубы между заставками (облегчённое: 30 кадров, меньше чёткость). Откат: ?wx3sea=0 или localStorage wx3sea=0.
// WX3.warm(корабль) готовит сцену заранее, в фоне; WX3.ready(погода, корабль) — можно ли показать прямо сейчас; если нет, игра показывает обычное видео.
// Прорыв Бездны (belt, в игре событие seaking) — живой Аспид, решение Максима 29.12.2026, откат ?asp=0 или localStorage asp=0. Рексус (zun) в wxmore.js готов, но пока не включён.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {apply as neon} from './neon.js?v=3';
import {RexBody,ON as RB} from './rexbody.js?v=1';
import {AquaBelt} from './wxaqua.js?v=3';
import {SeasHand} from './wxtarai.js?v=3';
import {Weathers} from './wxmore.js?v=11';
import {AspidBody} from './aspidbody.js?v=6';
const KINDS={aqua:2.6,tarai:1.7,storm:3.1,still:3,buster:2}; // с какой секунды сценария начинается повторный показ
const ASP=(()=>{try{return !/[?&]asp=0/.test(location.search)&&localStorage.getItem('asp')!=='0'}catch(e){return true}})(),KN=k=>k==='seaking'?'belt':k==='zunvid'?'zun':k;if(ASP)KINDS.belt=2.9;if(RB)KINDS.zun=2.2;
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
// id=null — для палубы: корабль сцены не нужен
async function warm(id){id=id&&norm(id);if(S.fail||S.busy||S.slow||S.on||(S.B&&(!id||S.cur===id)))return;S.busy=true;
  try{
    if(!S.B){const cv=S.cv=document.createElement('canvas');cv.addEventListener('webglcontextlost',e=>{e.preventDefault();S.fail=true;S.done&&S.done()});const B=await AquaBelt.create(cv,{lite:lite()});S.B0=B;const hand=new SeasHand(B);
      S.W=new Weathers(B,{hand,load:n=>n==='rex'&&RB?RexBody.load(T,'assets/rexus/',{neon:window.NEON&&NEON.on?neon:null}):n==='aspid'?AspidBody.load(T,undefined,lite()):get(n==='dozor'?'assets/ships/dozor_parts.glb?v=1':'assets/deck/'+(n==='rex'?'rex_parts':n)+'.glb?v=1')});B.size(64,64,1)}
    const B=S.B0;if(id){const g=await shipOf(id);B.setShip(g,DIM[id]||1)}
    if(!S.B){await S.W.ready('buster');if(ASP)await S.W.ready('belt').catch(e=>{console.warn('wx3 aspid',e);delete KINDS.belt});if(RB)await S.W.ready('zun').catch(e=>{console.warn('wx3 rex',e);delete KINDS.zun});for(const k in KINDS){B.setMode(k);await new Promise(r=>setTimeout(r,60))}} // карты отражений считаем по одной, с паузами
    if(B.R.compileAsync)await B.R.compileAsync(B.sc,B.cam);else B.R.compile(B.sc,B.cam);
    if(id)S.cur=id;S.B=B}catch(e){console.warn('wx3',e);S.fail=!S.B}
  S.busy=false}
const ready=(k,id)=>!!((k=KN(k),S.B)&&!S.fail&&!S.slow&&!S.on&&!S.busy&&KINDS[k]!=null&&(!id||S.cur===norm(id)));
// ---------- звук: шум воды, гул и шипение из белого шума ----------
let A=null;
function audio(){if(A)return A;const c=new(window.AudioContext||window.webkitAudioContext)(),n=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const out=c.createGain();out.gain.value=0;out.connect(c.destination);
  const ch=(f,q,type)=>{const s=c.createBufferSource();s.buffer=n;s.loop=true;const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(b).connect(g).connect(out);s.start(0,Math.random()*2);return{g:g.gain,f:b.frequency}};
  return A={c,out:out.gain,sea:ch(520,.4,'lowpass'),low:ch(70,1.1,'lowpass'),hiss:ch(2600,.5,'bandpass')}}
// рёв Аспида и Рексуса — вырезан из их прежних роликов; грузим в начале сцены, чтобы попал точно в открытую пасть
const RO={belt:['aspid',4.85],zun:['rex',5.35]},RF={};let RS=null;const roarLoad=()=>{const k=S.rk;return RF[k]||(RF[k]=fetch('assets/sfx_'+RO[k][0]+'_roar.mp3?v=1').then(r=>r.arrayBuffer()).then(b=>A.c.decodeAudioData(b)).catch(()=>RF[k]=null))};
function roar(){S.roar=1;if(!A)return;const t0=performance.now();roarLoad().then(b=>{const d=(performance.now()-t0)/1000;if(!b||!S.on||d>1.5)return;const s=A.c.createBufferSource(),g=A.c.createGain();s.buffer=b;g.gain.value=.9;s.connect(g).connect(A.c.destination);s.start(0,d);RS=g.gain})}
const roarOff=()=>{if(RS){RS.setTargetAtTime(0,A.c.currentTime,.12);RS=null}};
const e=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function mix(k,s,U){const t=A.c.currentTime,to=(p,v)=>p.setTargetAtTime(v,t,.07);let v;
  if(k==='aqua'){const n=e(1.2,5.2,s),h=e(5.15,5.4,s)*(1-e(5.7,8.6,s));v=[.10+n*(1-e(5.6,8.5,s))*.35+h*.5,520+n*(s<5.6?900:200)-h*250,n*(1-e(5.8,8.8,s))*1.5+h*1.6,n*(1-e(5.2,5.5,s))*.10+e(5.7,6.2,s)*(1-e(6.6,9,s))*.10]}
  else if(k==='tarai'){const b=e(.4,2.3,s),h=e(2.3,2.6,s),z=h*(1-.45*e(4,8.8,s));v=[.10+b*.12+z*.42,480+z*700,b*.9*(1-h)+z*1.9,z*.16]}
  else v=S.B.act().snd(s,U);to(A.sea.g,v[0]);to(A.sea.f,v[1]);to(A.low.g,v[2]);to(A.hiss.g,v[3])}
// общий показ: size()→[ширина,высота], alive() — холст ещё на экране, each(B) — после кадра, over() — сценарий закончился. Возвращает stop()
function run(k,o,size,alive,each,over){ambStop();const B=S.B;S.on=true;B.onEnd=null;B.setMode(k);const P=(B.act()||B).p,H0=P.height;P.length=o.short?7.6:9;if(o.height)P.height=o.height;let w=0,h=0,pr=0,ema=16,n=0,last=performance.now(),raf=0,off=0,fin=false;const t0=last,DP=[0,1,.75,.6];
  const fit=()=>{[w,h]=size();B.size(Math.max(2,w),Math.max(2,h),DP[pr])};fit();
  const lag=()=>{if(S.slow||FORCE)return;S.slow=true;try{sessionStorage.setItem('wx3slow','1')}catch(q){}};
  const stop=()=>{if(fin)return;fin=true;cancelAnimationFrame(raf);P.height=H0;S.on=false;S.done=null;roarOff();S.tail={k,t:performance.now(),end:B.T/P.length*9>8.4};if(A){A.out.setTargetAtTime(0,A.c.currentTime,.1);setTimeout(()=>{if(!S.on)A.c.suspend().catch(()=>{})},600)}if(S.slow)drop()};
  if(o.sound)try{audio();A.c.resume().catch(()=>{});A.out.cancelScheduledValues(0);A.out.setValueAtTime(0,A.c.currentTime);A.out.setTargetAtTime(.9,A.c.currentTime,.15)}catch(q){A=null}
  S.rk=k;S.roar=RO[k]&&o.sound?0:1;if(!S.roar&&A)roarLoad();S.done=over;B.onEnd=()=>{if(A)A.out.setTargetAtTime(0,A.c.currentTime,.25);over()};B.play(o.short?KINDS[k]:0);
  const loop=t=>{if(fin)return;raf=requestAnimationFrame(loop);if(!alive()){if(!off)off=t;else if(t-off>1500){stop();over()}return}off=0;if(document.hidden){last=t;return}const ms=t-last;last=t;{const q=size();if(q[0]!==w||q[1]!==h)fit()}
    try{B.frame(Math.max(0,Math.min(.066,ms/1000)));each&&each(B)}catch(q){console.warn('wx3',q);S.fail=true;stop();return over()}
    if(A&&o.sound&&!B.ended)mix(k,Math.max(0,B.T)/P.length*9,B.U);if(!S.roar&&B.T/P.length*9>RO[k][1])roar();n++;if(n===16&&t-t0>3200)lag();
    // не тянет — сначала снижаем чёткость, потом выключаем сглаживание; если и так рывки, до конца сеанса возвращаемся к видео
    if(n>12){ema+=(Math.min(ms,200)-ema)*.08;if(ema>34&&n>30){if(pr<3){pr++;fit()}else if(B.gfx.fxaa)B.gfx.fxaa=false;else if(ema>70)lag();ema=16;n=17}}};
  raf=requestAnimationFrame(t=>{last=t;loop(t)});return stop}
// слой на весь экран (карта, палубы нет): o.short — повтор за партию (~5 с вместо 9), o.sound — звук игры включён, done — что делать после
function play(k,o,done){k=KN(k);css();ambStop();S.B.deck=null;const box=document.createElement('div');box.id='akvid';box.className='wx3';box.innerHTML='<button class="avx" aria-label="Пропустить заставку">Пропустить</button>';S.cv.className='';S.cv.removeAttribute('style');box.prepend(S.cv);document.body.appendChild(box);
  window.WX3ON=1;let fin=false,stop=null;
  const end=()=>{if(fin)return;fin=true;const gone=!box.isConnected;document.body.classList.remove('wx3on');window.WX3ON=0;box.classList.add('out');setTimeout(()=>{stop&&stop();box.remove();gone||(done&&done())},560)};
  box.querySelector('.avx').onclick=q=>{q.stopPropagation();end()};let tap=0;box.addEventListener('pointerup',()=>{const t=Date.now();if(t-tap<400)end();tap=t});
  stop=run(k,o,()=>[innerWidth,innerHeight],()=>box.isConnected,null,end);requestAnimationFrame(()=>box.classList.add('in'));setTimeout(()=>{if(!fin)document.body.classList.add('wx3on')},450);setTimeout(end,o.short?9500:14000);return true}
// живой фон палубы. o.geo()→{W,H,hor,sy}: размеры, горизонт и ватерлиния корабля в пикселях; o.ship()→узел корабля; over — конец сценария. Возвращает {el,stop}
function deck(k,o,over){k=KN(k);const gh=ghost();ambStop();const B=S.B,cv=S.cv,g=o.geo();cv.className='dkbg wv wx3d';cv.removeAttribute('style');B.deck={hor:g.hor/g.H,sy:g.sy/g.H};window.WX3ON=2;let last=null,e=0;
  const clean=()=>{if(window.DK3D&&DK3D.fx)DK3D.fx(0,0);if(last){last.style.translate='';last.style.rotate='';last.style.opacity=''}};
  const st=run(k,{...o,height:k==='tarai'?112:0},()=>{const q=o.geo();return[q.W,q.H]},()=>cv.isConnected&&!!cv.offsetParent,()=>{const q=o.geo();B.deck.hor=q.hor/q.H;B.deck.sy=q.sy/q.H;const p=B.deckPose,s=o.ship();if(!p||!s)return;if(s!==last){clean();last=s}
    e+=((cv.classList.contains('wout')?0:1)-e)*.12;s.style.translate='0 '+(Math.max(-.22,Math.min(Math.max(.01,.93-B.deck.sy),p.y))*q.H*e).toFixed(1)+'px';s.style.rotate=(-p.r*57.3*e*.85).toFixed(2)+'deg';s.style.opacity=p.a.toFixed(2);if(window.DK3D&&DK3D.fx)DK3D.fx(p.p*.7*e,0)},over);
  melt(gh,900);
  return{el:cv,stop(){st();clean();B.deck=null;window.WX3ON=0;cv.className=''}}}
// снимок текущего моря: ложится поверх новой сцены и растворяется, поэтому одна погода перетекает в другую без вспышек
function ghost(any){const B=S.B,cv=S.cv;if(!B||!cv||!any&&!cv.isConnected&&!AM)return null;try{B.draw();const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);c.className='wxghost';c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';return c}catch(q){return null}}
function melt(c,ms){if(!c)return;S.cv.style.animation='none';queueMicrotask(()=>{if(!S.cv.parentNode)return;S.cv.after(c);const a=c.animate([{opacity:1},{opacity:0}],{duration:ms,easing:'ease-in-out',fill:'forwards'});a.onfinish=()=>c.remove();setTimeout(()=>c.remove(),ms+400)})}
// ---------- постоянное море палубы ----------
// o: slot — узел, на место которого встаёт холст; geo(), ship() — как в deck(); pause() — игра занята окнами; fail() — устройство не тянет, вернуть обычную палубу
const AMB={aqua:['choppy',.95],tarai:['choppy',.95],storm:['storm',1.75],still:['calm',.5],buster:['choppy',.8],belt:['calm',.45]},AH={tarai:112,storm:1.75};
let AM=null,ambSlow=false;try{ambSlow=!FORCE&&sessionStorage.getItem('wx3amb0')==='1'}catch(e){}
const ambReady=k=>!!(AMB[k]&&S.B&&!S.fail&&!S.slow&&!S.on&&!ambSlow&&(!S.busy||AM));
function ambStop(){if(!AM)return;const a=AM;AM=null;cancelAnimationFrame(a.raf);a.P.height=a.h0;a.clean();S.B.deck=null;S.cv.className='';S.cv.remove()}
function amb(k,o){const B=S.B,cv=S.cv,keep=!AM&&S.tail&&S.tail.k===k&&S.tail.end&&performance.now()-S.tail.t<500&&B.mode===k;const tl=S.tail&&performance.now()-S.tail.t<500;S.tail=null;let gh=null;if(AM&&AM.k!==k){gh=ghost();ambStop()}else if(!AM&&tl&&!keep)gh=ghost(1);const g=o.geo(),fresh=!AM;B.deck={hor:g.hor/g.H,sy:g.sy/g.H};
  if(fresh){if(!keep)B.setMode(k);const P=(B.act()||B).p,a=AM={k,P,h0:P.height,raf:0,w:0,h:0,q:0,ema:33,n:0,last:0,off:0,ship:null,sail:null,wk:0};if(AH[k])P.height=AH[k];P.length=9;
    const[pre,wh]=AMB[k],sec=keep?4:0;B.sea.setPreset(pre,sec);B.sea.set({...B.sea.tw?B.sea.tw.b:{},waveHeight:wh},sec);if(!keep||k==='belt')B.T=k==='belt'?-1:12.7;B.hit=B.ended=true;B.onEnd=null;if(B.acts.tarai)B.acts.tarai.w2=true;if(!keep){B.apply(0);!gh&&cv.animate&&setTimeout(()=>{try{cv.animate([{opacity:0},{opacity:1}],{duration:700,easing:'ease-out'})}catch(q){}},0)}
    a.clean=()=>{if(window.DK3D&&DK3D.fx)DK3D.fx(0,0);const e=a.ship;if(e){e.style.translate='';e.style.rotate='';e.style.opacity=''}a.ship=null};
    a.fit=()=>{const q=a.o.geo();a.w=q.W;a.h=q.H;B.size(Math.max(2,q.W),Math.max(2,q.H),Math.min(devicePixelRatio||1,B.lite?1:1.25)*[1,.8,.65][a.q])};
    a.draw=dt=>{const q=a.o.geo();if(q.W!==a.w||q.H!==a.h)a.fit();B.deck.hor=q.hor/q.H;B.deck.sy=q.sy/q.H;B.deck.isl=a.o.isl?a.o.isl():null;B.U.uDr.value=0;const ap=B.apply;B.apply=function(d){ap.call(this,d);this.U.uDr.value=0;this.fx.visible=false;if(this.acts.tarai)this.acts.tarai.near.visible=false;this.shk=0};const D=S.W.den=k==='belt'&&a.o.den?a.o.den():null;if(D&&D.el)B.draw=function(){front(D);delete this.draw;this.draw()};try{B.frame(dt)}finally{delete B.apply;delete B.draw;if(D&&S.W.A){S.W.A.U.uDet.value=1}}
      const p=B.deckPose,e=a.o.ship();if(!p||!e)return;if(e!==a.ship){a.clean();a.ship=e}const f=a.sail?.25:.7;e.style.translate='0 '+(Math.max(-.05,Math.min(.03,p.y))*q.H*f).toFixed(1)+'px';e.style.rotate=(-p.r*57.3*f*.7).toFixed(2)+'deg';if(window.DK3D&&DK3D.fx)DK3D.fx(p.p*.5*f,0)};
    a.loop=t=>{if(AM!==a)return;a.raf=requestAnimationFrame(a.loop);if(!cv.isConnected){if(!a.off)a.off=t;else if(t-a.off>2500)ambStop();return}a.off=0;const ms=t-a.last;if(ms<30)return;a.last=t;if(document.hidden||!cv.offsetParent||S.on||a.o.pause()){a.n=0;return}
      if(a.sail)wake(a,t);try{a.draw(Math.max(0,Math.min(.066,ms/1000)))}catch(q){console.warn('wx3',q);S.fail=true;ambStop();a.o.fail();return}
      if(++a.n>8&&ms<400){a.ema+=(ms-a.ema)*.06;if(a.ema>50&&a.n>40&&!FORCE){if(a.q<2){a.q++;a.fit()}else if(a.ema>75){ambSlow=true;try{sessionStorage.setItem('wx3amb0','1')}catch(q){}ambStop();a.o.fail();return}a.ema=33;a.n=9}}}}
  AM.o=o;cv.className='dkbg wx3d amb';o.slot.replaceWith(cv);try{AM.fit();AM.draw(0)}catch(q){console.warn('wx3',q);S.fail=true;ambStop();return false}
  melt(gh,800);
  if(!AM.raf){AM.last=performance.now();AM.raf=requestAnimationFrame(AM.loop)}return true}
// Аспид у острова: тело рисуем отдельно на два прозрачных слоя в чёткости экрана — D.bk за картинкой острова, D.el перед ней.
// Рисуем только прямоугольник, где тело есть; если он больше холста — по частям. Чёткость падает вместе с качеством моря (AM.q)
const LOOK=(()=>{try{return !/[?&]aspl=0/.test(location.search)&&localStorage.getItem('aspl')!=='0'}catch(e){return true}})(); // откат нового вида: ?aspl=0 или localStorage aspl=0
const SM=new T.Matrix4(),PM=new T.Matrix4();
function front(D){const B=S.B,W=S.W,A=W.A,R=B.R,cv=S.cv,C=B.cam,W0=AM.w,H0=AM.h;if(!A||!W.dn)return;const z=W.dn.z,K=Math.max(1,Math.min(LOOK?devicePixelRatio||1:1,2.25)*[1,.75,.5][AM.q]),off=[],pr=R.getPixelRatio(),al=R.getClearAlpha(),U=A.U,v=new T.Vector3(),P=A.p,p0=C.projectionMatrix.elements[0];
  const px=p=>{v.copy(p).project(C);return[((v.x+1)/2*W0-D.L)*K,((1-v.y)/2*H0-D.T)*K,p0/Math.max(1,C.position.z-p.z)*W0*K/2]};
  for(const o of B.sc.children)if(!o.isLight&&o!==W.beast&&o.visible){off.push(o);o.visible=false}
  U.uDet.value=[1,.7,0][AM.q];if(!LOOK){U.uDet.value=U.uRim.value=0;U.uTn.value=1;U.uNe.value=1}PM.copy(C.projectionMatrix);
  try{R.setClearAlpha(0);for(const[c,m]of[[D.bk,2],[D.el,1]]){if(!c)continue;const cw=Math.round(D.W*K),ch=Math.round(D.H*K);if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}const g=c.getContext('2d');g.clearRect(0,0,cw,ch);
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<64;i++){const p=P[i];if(p.y<-.2*A.scale||(m===1?p.z<z-.3*A.scale:p.z>z+.3*A.scale))continue;const[x,y,k]=px(p),r=(i<8?.42:.24)*A.scale*k;x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);y0=Math.min(y0,y-r);y1=Math.max(y1,y+r)}
    x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(cw,Math.ceil(x1));y1=Math.min(ch,Math.ceil(y1));if(x1-x0<2||y1-y0<2)continue;
    U.uCut.value.set(m,z,W.dn.r*.04,0);
    const Q=[1.5,1.25,1][AM.q],tw=Math.floor(cv.width/Q),th=Math.floor(cv.height/Q);g.imageSmoothingQuality='high';
    for(let y=y0;y<y1;y+=th)for(let x=x0;x<x1;x+=tw){const w=Math.min(tw,x1-x),h=Math.min(th,y1-y),vw=Math.round(w*Q),vh=Math.round(h*Q),sx=W0*K/w,sy=H0*K/h,cx=(D.L*K+x+w/2)/(W0*K)*2-1,cy=1-(D.T*K+y+h/2)/(H0*K)*2;
      SM.set(sx,0,0,-cx*sx,0,sy,0,-cy*sy,0,0,1,0,0,0,0,1);C.projectionMatrix.multiplyMatrices(SM,PM);R.setViewport(0,0,vw/pr,vh/pr);R.setScissor(0,0,vw/pr,vh/pr);R.setScissorTest(true);R.render(B.sc,C);g.drawImage(cv,0,cv.height-vh,vw,vh,x,y,w,h)}
    C.projectionMatrix.copy(PM);water(g,c,m,px,z,A,K)}
  }finally{C.projectionMatrix.copy(PM);U.uCut.value.x=0;R.setScissorTest(false);R.setViewport(0,0,W0,H0);R.setClearAlpha(al);for(const o of off)o.visible=true;W.beast.visible=false}}
// вода у тела: дымка на основании, пена, под ними дрожащее отражение и мягкая тень
function water(g,c,m,px,z,A,K){const P=A.p,q=new T.Vector3(),L=[];for(let i=0;i<63;i++){const a=P[i],b=P[i+1];if((a.y<0)===(b.y<0))continue;q.lerpVectors(a,b,a.y/(a.y-b.y));if((q.z<z)===(m===1))continue;q.y=0;const[x,y,k]=px(q);L.push([x,y,k*A.scale*.125])}if(!L.length)return;
  const el=(x,y,r,f,st)=>{g.save();g.translate(x,y);g.scale(1,f);const G=g.createRadialGradient(0,0,0,0,0,r);for(const[k,s]of st)G.addColorStop(k,s);g.fillStyle=G;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()},big=L.reduce((a,b)=>b[2]>a[2]?b:a),Y=big[1],r=big[2];
  g.globalCompositeOperation='source-atop';for(const[x,y,s]of L){el(x,y-s*.3,s*1.9,.6,[[0,'rgba(14,28,34,.45)'],[.5,'rgba(14,28,34,.24)'],[1,'rgba(14,28,34,0)']]);el(x,y,s*1.9,.32,[[0,'rgba(150,172,178,.75)'],[.5,'rgba(150,172,178,.35)'],[1,'rgba(158,180,186,0)']])}
  const foam=()=>{g.globalCompositeOperation='source-over';for(const[x,y,s]of L)el(x,y,s*1.8,.16,[[0,'rgba(218,232,235,.52)'],[.5,'rgba(205,224,228,.28)'],[1,'rgba(205,224,228,0)']])};
  if(m!==1)return foam();
  g.globalCompositeOperation='destination-over';if(AM.q<2&&LOOK){const n=14,hs=Math.max(1,(c.height-Y)/n),t=S.B.time,ks=2.1;for(let k=0;k<n;k++){const sy=Y-(k+1)*hs*ks;if(sy<0)break;g.globalAlpha=.42*Math.pow(1-k/n,1.4);g.drawImage(c,0,sy,c.width,hs*ks,Math.sin(t*1.9+k*1.15)*r*.10*(1+k*.12),Y+k*hs+hs,c.width,-hs)}g.globalAlpha=1}
  for(const[x,y,s]of L)el(x,y+s*.35,s*3,.24,[[0,'rgba(10,26,34,.5)'],[.5,'rgba(10,26,34,.26)'],[1,'rgba(10,26,34,0)']]);foam()}
// след плывущего корабля: круги на воде под его ватерлинией; o.at(t) — сдвиг в пикселях от (x0,y0) за dur мс
function wake(a,t){const o=a.sail,k=(t-o.t0)/o.dur;if(k>=1||k<0){a.sail=null;return}if(t-a.wk<150)return;a.wk=t;const B=S.B,q=a.o.geo(),d=o.at(k),x=(o.x0+d.x)/q.W*2-1,y=1-(o.y0+d.y)/q.H*2,C=B.cam,v=new T.Vector3(x,Math.min(y,1-2*B.deck.hor-.05),.5).unproject(C).sub(C.position),m=-C.position.y/v.y;if(m>0){const X=C.position.x+v.x*m,Z=C.position.z+v.z*m;if(Z>-160)B.sea.spawnWave(X,Z,.42,20)}}
function sail(o){if(!AM||!S.cv.isConnected)return false;AM.sail={...o,t0:performance.now()};return true}
function drop(){ambStop();try{for(const g of S.ships.values())g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});S.ships.clear();S.B.dispose()}catch(q){}S.B=null;S.cur=null}
window.WX3={warm,ready,play,deck,amb,ambReady,ambStop,sail,asp:()=>ASP&&KINDS.belt!=null,state:S};
