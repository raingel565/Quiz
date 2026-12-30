/* 3D-дуэль: мост между игрой и страницей assets/duel3d/index.html.
 Duel3D повторяет вызовы DuelScene (open, round, finish, close), поэтому игра показывает готовый бой в 3D без переделки.
 Duel3D.fight ведёт бой руками. Откат: ?d3=0 или localStorage.d3='0' вернёт стикменов и бой на шкале */
(()=>{'use strict';
const V=7,URL_='assets/duel3d/index.html?v='+V;
let bad=false;
const flag=()=>{try{return !/[?&]d3=0\b/.test(location.search)&&localStorage.d3!=='0'}catch(e){return true}};
const gl=(()=>{let r=null;return()=>{if(r===null){try{const c=document.createElement('canvas'),g=c.getContext('webgl2')||c.getContext('webgl');r=!!g;const x=g&&g.getExtension('WEBGL_lose_context');if(x)x.loseContext()}catch(e){r=false}}return r}})();
const on=()=>!bad&&flag()&&gl();
const old=()=>window.DuelScene;
const eco=()=>{try{return !!(window.GL_ECO&&window.GL_ECO())}catch(e){return false}};
const snd=()=>{try{return old().soundOn()}catch(e){return true}};
const box=document.createElement('div');box.className='d3box';
let S=null; // текущий показ
const css=()=>{if(document.getElementById('d3css'))return;const s=document.createElement('style');s.id='d3css';s.textContent='.d3box{width:100%;aspect-ratio:16/11;max-height:46vh;border-radius:14px;background:#0b0908;display:grid;place-items:center;color:#a89f97;font-size:13px}.d3box.old{aspect-ratio:auto;max-height:none;background:none;display:block}.d3fr{position:fixed;border:0;border-radius:14px;background:#0b0908;z-index:9000;pointer-events:none}.d3full{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:100000;background:#0b0908}';document.head.appendChild(s)};
/* Окно боя перерисовывается целиком, а фрейм от переноса в дереве перезагрузился бы. Поэтому он лежит отдельно и следует за местом под сцену */
const follow=s=>{if(S!==s)return;const f=s.fr,b=box.isConnected?box.getBoundingClientRect():null,m=b&&box.closest('.modal');
 if(b&&b.width>10){const c=m?m.getBoundingClientRect():{top:0,bottom:innerHeight},t=Math.max(0,c.top-b.top),d=Math.max(0,b.bottom-c.bottom);f.style.left=b.left+'px';f.style.top=b.top+'px';f.style.width=b.width+'px';f.style.height=b.height+'px';f.style.visibility=s.ready?'visible':'hidden';f.style.clipPath=t||d?'inset('+t+'px 0 '+d+'px 0)':''}else f.style.visibility='hidden';
 requestAnimationFrame(()=>follow(s))};
const qs=o=>Object.keys(o).filter(k=>o[k]!=null&&o[k]!=='').map(k=>k+'='+encodeURIComponent(o[k])).join('&');
const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c.slice(1):null;
const short=n=>String(n||'').replace(/\s*\(.*?\)\s*/g,' ').trim();
const D=()=>S&&S.fr.contentWindow&&S.fr.contentWindow.D3;
const API={
 on,el:box,fromRes:(r,n,o)=>old().fromRes(r,n,o),plan:r=>old().plan(r),
 open(cfg){
  css();API.close();const L=cfg.L[0],R=cfg.R,f=document.createElement('iframe');f.className='d3fr';f.setAttribute('allow','autoplay');f.title='Сцена боя';f.style.visibility='hidden';
  f.src=URL_+'&'+qs({m:'show',l:L.id,lx:cfg.L.length>1?cfg.L.slice(1).map(k=>k.id).join():null,r:R.id,ln:short(cfg.nameL),rn:short(cfg.nameR),rs:R.sc?Math.min(1.2,1+(R.sc-1)*.5).toFixed(2):null,seed:cfg.seed>>>0,snd:snd()?1:0,gq:eco()?'low':null,tex:/[?&]tex=0\b/.test(location.search)?0:null,arena:/[?&]arena=0\b/.test(location.search)?0:null,arms:/[?&]arms=0\b/.test(location.search)?0:null,letgo:/[?&]letgo=0\b/.test(location.search)?0:null,refl:/[?&]refl=0\b/.test(location.search)?0:null,wise:/[?&]wise=0\b/.test(location.search)?0:null});
  box.textContent='Бойцы выходят…';box.classList.remove('old');document.body.appendChild(f);
  const s=S={fr:f,ready:false,cfg,fast:!!cfg.fast,sc2:null};
  // пока сцена не готова, ждём; не поднялась за 15 секунд — показываем прежних стикменов
  s.up=new Promise(res=>{let done=0;const ok=v=>{if(done)return;done=1;clearInterval(t);clearTimeout(tm);if(S===s){if(v){s.ready=true;box.textContent='';try{D().fast(s.fast)}catch(e){}}else{bad=true;f.remove();box.textContent='';box.classList.add('old');s.sc2=old().open(cfg);box.appendChild(old().el);if(s.fast)s.sc2.fast(true)}}res(v)};
   const t=setInterval(()=>{if(S!==s){ok(false);return}try{const w=f.contentWindow;if(w&&w.D3&&w.D3.ready)ok(true)}catch(e){}},80),tm=setTimeout(()=>ok(false),15000);s.fail=()=>ok(false)});
  follow(s);return API},
 async call(n,...a){const s=S;if(!s)return;await s.up;if(S!==s)return new Promise(()=>{});if(s.sc2)return s.sc2[n]&&s.sc2[n](...a);return D()[n](...a)},
 intro:()=>API.call('intro'),round:o=>API.call('round',o),penguin:i=>API.call('penguin',i),finish:(w,t)=>API.call('finish',w,t),
 fast(v){if(!S)return;S.fast=!!v;if(S.sc2)S.sc2.fast(v);else if(S.ready)try{D().fast(!!v)}catch(e){}},
 get isFast(){return !!(S&&S.fast)},
 close(){const s=S;S=null;if(s){s.fr.remove();if(s.sc2)try{old().close()}catch(e){}}if(box.parentNode)box.parentNode.removeChild(box);box.textContent=''},
 /* Бой руками. o: l, r — наборы, ln, rn — имена, rounds — прибавки по раундам, ai 0..1, verdict(r,out) — чем раунд кончился по правилам игры.
    Возвращает {f:[исходы раундов], h:[остаток здоровья], quit} или null, если сцена не поднялась */
 fight(o){css();return new Promise(res=>{const f=document.createElement('iframe');f.className='d3full';f.id='d3full';f.setAttribute('allow','autoplay; gamepad; fullscreen');f.title='Бой';f.src=URL_+'&'+qs({m:'fight',l:o.l,r:o.r,ln:short(o.ln),rn:short(o.rn),ai:(o.ai??.4).toFixed(2),rs:o.rs,time:o.time||45,w:2,rounds:JSON.stringify(o.rounds),snd:snd()?1:0,gq:eco()?'low':null,tex:/[?&]tex=0\b/.test(location.search)?0:null,arena:/[?&]arena=0\b/.test(location.search)?0:null,arms:/[?&]arms=0\b/.test(location.search)?0:null,letgo:/[?&]letgo=0\b/.test(location.search)?0:null,refl:/[?&]refl=0\b/.test(location.search)?0:null,wise:/[?&]wise=0\b/.test(location.search)?0:null,...(o.x||{})});
  const out={f:[],h:[]};let up=false;const end=v=>{removeEventListener('message',on_);clearTimeout(tm);f.remove();try{window.focus()}catch(e){}res(v)};
  const on_=e=>{if(e.source!==f.contentWindow||!e.data||e.data.gl!=='d3')return;const m=e.data;
   if(m.t==='ready'){up=true;clearTimeout(tm);f.focus();try{f.contentWindow.focus()}catch(_){}}
   else if(m.t==='fail'){bad=true;end(null)}
   else if(m.t==='round'){out.f[m.r]=m.out;out.h[m.r]=m.hp;const v=o.verdict?o.verdict(m.r,out):{out:m.out};f.contentWindow.postMessage({d3:'verdict',...v},'*')}
   else if(m.t==='done')end(out);
   else if(m.t==='quit'){if(m.live&&out.f[m.r]==null){out.f[m.r]=o.me===1?0:1;out.h[m.r]=null}out.quit=1;end(out)}};
  addEventListener('message',on_);const tm=setTimeout(()=>{if(!up){bad=true;end(null)}},25000);document.body.appendChild(f)})}
};
addEventListener('message',e=>{if(S&&e.source===S.fr.contentWindow&&e.data&&e.data.gl==='d3'&&e.data.t==='fail')S.fail()});
window.Duel3D=API;
})();
