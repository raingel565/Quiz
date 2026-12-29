/* Консольный режим «Бездны»: геймпад/клавиатура + рамка выбора.
   Включается только через console.html (?console=1). Мобильную версию не трогает. */
(function(){
  var on=false;
  try{on=/[?&]console(=1|&|$)/.test(location.search)}catch(e){}
  if(!on)return;
  document.addEventListener('DOMContentLoaded',function(){document.body.classList.add('console')});
  var css=document.createElement('style');
  css.textContent='#padfr{position:fixed;z-index:2147483600;pointer-events:none;border:2px solid #7fd0ff;border-radius:12px;box-shadow:0 0 0 1px rgba(10,25,45,.55);transition:left .09s,top .09s,width .09s,height .09s;display:none}'
   +'body.console{user-select:none}'
   +'body.console{user-select:none}.seat .padb{grid-column:1/-1;grid-row:3;justify-self:stretch;text-align:center;margin:2px 0 0;white-space:nowrap;font:600 12px/1 inherit;padding:7px 11px;border-radius:9px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#cfe0ff;cursor:pointer}.seat .padb.on{border-color:#7fd0ff;color:#7fd0ff}.seat .padb.wait{border-color:#f2b84a;color:#f2b84a}.seat.isbot .padb{display:none}';
  document.head.appendChild(css);
  var fr=document.createElement('div');fr.id='padfr';
  document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(fr)});

  var SEL='button,a[href],label.sw,input,select,textarea,[role=button],[data-dk],.slot[data-slot],.dkhit.pk,[data-navopen],[data-dkmap],[tabindex]:not([tabindex="-1"])';
  var cur=null,lastMove=0;

  // прокручиваемый предок (контейнер или страница); null, если элемент в fixed-оверлее (модалка, меню) — там прокрутки нет
  function scrollAnc(e){
    for(var n=e.parentElement;n&&n!==document.body&&n!==document.documentElement;n=n.parentElement){
      var cs=getComputedStyle(n);
      if(cs.position==='fixed')return null;
      if((cs.overflowY==='auto'||cs.overflowY==='scroll')&&n.scrollHeight>n.clientHeight+4)return n;
    }
    var d=document.scrollingElement||document.documentElement;
    return d.scrollHeight>innerHeight+4?d:null;
  }
  function vis(e){
    if(!e.isConnected||e.disabled||e.id==='padfr')return false;
    var r=e.getBoundingClientRect();
    if(r.width<4||r.height<4||r.right<0||r.left>innerWidth)return false;
    if(r.bottom<0||r.top>innerHeight){ // за краем экрана: достижимо, если лежит в прокручиваемом контейнере или странице (экран 720p)
      if(window.PADSCROLL===0)return false; // откат: window.PADSCROLL=0
      if(!scrollAnc(e))return false;
      var s0=getComputedStyle(e);return !(s0.visibility==='hidden'||s0.display==='none'||s0.pointerEvents==='none'||+s0.opacity<0.05);
    }
    var s=getComputedStyle(e);
    if(s.visibility==='hidden'||s.display==='none'||s.pointerEvents==='none'||+s.opacity<0.05)return false;
    var cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));
    var t=document.elementFromPoint(cx,cy);
    // острова на палубе: хитбокс ближнего острова перекрывает дальний (переход за ним) — оба достижимы курсором (откат: window.PADISL=0)
    if(t&&window.PADISL!==0&&e.classList.contains('dkhit')&&t.classList&&t.classList.contains('dkhit'))return true;
    return !!t&&(t===e||e.contains(t)||t.contains(e));
  }
  // открытое меню ☰: курсор ходит только по его пунктам (раньше меню закрывало «Действия», а внутрь было не попасть); в партии кнопки верхней панели курсором не выбираем — они в круговом меню. Откат: window.PADMNU=0
  function mnuOpen(){var m=document.getElementById('mnu');return window.PADMNU!==0&&m&&m.classList.contains('open')&&m.offsetParent!==null?m:null}
  function cands(){var l=[].slice.call(document.querySelectorAll(SEL)).filter(function(e){return !e.classList.contains('dmore')}).filter(vis),m=mnuOpen();
    if(m){var in_=l.filter(function(e){return m.contains(e)});if(in_.length)return in_}
    if(window.PADMNU!==0&&window.PADZONE!==0&&window.CMENU&&!/[?&]nav=0/.test(location.search)&&document.body.classList.contains('ingame'))l=l.filter(function(e){return !e.closest('#top')});
    return l} // «Показать больше» у описаний курсором не выбираем

  // контур острова: рамка по альфа-каналу спрайта (канвас-кольцо), следует за покачиванием острова
  var oc=document.createElement('canvas');oc.id='padoc';oc.style.cssText='position:fixed;z-index:2147482999;pointer-events:none;display:none;filter:drop-shadow(0 0 2px rgba(127,208,255,.8))';
  document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(oc)});
  var ocImg=null,ocKey='',ocRaf=0;
  function ocBuild(img,w,h){
    var k=img.currentSrc+'|'+w+'x'+h;if(k===ocKey)return;ocKey=k;
    var P=3,cw=Math.round(w+P*4),ch=Math.round(h+P*4);oc.width=cw;oc.height=ch;
    var t=document.createElement('canvas');t.width=Math.max(1,Math.round(w));t.height=Math.max(1,Math.round(h));var tc=t.getContext('2d');tc.drawImage(img,0,0,t.width,t.height);
    var id=tc.getImageData(0,0,t.width,t.height),d=id.data;for(var j=3;j<d.length;j+=4)d[j]=d[j]>110?255:0;tc.putImageData(id,0,0); // порог по альфе: чёткий силуэт без мягкого ореола
    var c=oc.getContext('2d');c.clearRect(0,0,cw,ch);
    for(var i=0;i<16;i++){var a=i/16*Math.PI*2;c.drawImage(t,P*2+Math.cos(a)*P,P*2+Math.sin(a)*P)}
    c.globalCompositeOperation='source-in';c.fillStyle='#7fd0ff';c.fillRect(0,0,cw,ch);
    c.globalCompositeOperation='destination-out';c.drawImage(t,P*2,P*2);c.globalCompositeOperation='source-over';
  }
  function ocTick(){
    ocRaf=0;if(!ocImg||!ocImg.isConnected||oc.style.display==='none')return;
    var r=ocImg.getBoundingClientRect(),P=3;
    try{ocBuild(ocImg,r.width,r.height)}catch(x){}
    oc.style.left=(r.left-P*2)+'px';oc.style.top=(r.top-P*2)+'px';oc.style.width=(r.width+P*4)+'px';oc.style.height=(r.height+P*4)+'px';
    ocRaf=requestAnimationFrame(ocTick);
  }
  function ocOff(){oc.style.display='none';ocImg=null}
  function islandImg(e){
    if(!e||!e.matches||!e.matches('#deck .dkhit'))return null;
    var i=document.querySelector('#deck .dki[data-i="'+e.getAttribute('data-dk')+'"]:not(.rf)');
    return i&&i.complete&&i.naturalWidth?i:null;
  }
  var lastR=null; // последняя видимая позиция рамки: если элемент пропал (кубики, перерисовка), отсчитываем от неё, а не от угла/центра экрана
  /* ЗОНЫ (в партии, не в модалках): курсор ходит только внутри зоны — «Действия» (#side .pr1), «Игроки/инвентарь» (#side), «Карта» (#mapwrap).
     Верх (журнал/звук/меню) из навигации убран — он в круговом меню (Y). LB/RB — смена зоны; влево/вправо/вниз/вверх за край зоны — в соседнюю. Откат: ?nav=0 или window.PADZONE=0 */
  var ZN='act',zl={},ZORD=['act','side','map'];
  function zoneOf(e){if(e.closest('#mnu'))return null;return e.closest('#side .pr1,#side .endfab')?'act':e.closest('#side')?'side':e.closest('#mapwrap')?'map':e.closest('#top,#now,#bnav,#ver')?'top':null}
  function zOn(list){if(window.PADZONE===0||/[?&]nav=0/.test(location.search)||!document.body.classList.contains('ingame')||!document.getElementById('side'))return false;return list.every(function(e){return zoneOf(e)!==null})}
  function zIn(list,z){return list.filter(function(e){return zoneOf(e)===z})}
  function zFirst(l){return l.slice().sort(function(a,b){var p=a.getBoundingClientRect(),q=b.getBoundingClientRect();var ea=a.closest('.endfab')?1:0,eb=b.closest('.endfab')?1:0;return (ea-eb)||(p.top-q.top)||(p.left-q.left)})[0]||null}
  function zEnter(z){var all=cands(),l=zIn(all,z);if(!l.length)return false;ZN=z;var m=zl[z];show(m&&l.includes(m)?m:zFirst(l));return true}
  function zHint(){try{if(sessionStorage.getItem('padzh'))return;sessionStorage.setItem('padzh','1')}catch(e){}padToast('LB / RB — зона: действия · игроки · карта')}
  function zCycle(d){var all=cands();if(!zOn(all))return;if(cur&&cur.isConnected){var cz=zoneOf(cur);if(cz&&cz!=='top')ZN=cz}
    var have=ZORD.filter(function(z){return zIn(all,z).length});if(!have.length)return;var i=have.indexOf(ZN);zEnter(have[((i<0?0:i)+d+have.length)%have.length])}
  function show(e){
    cur=e;if(e){var zz=zoneOf(e);if(zz&&zz!=='top')zl[zz]=e}if(e){var q=e.getBoundingClientRect();if(q.width>=4&&q.height>=4)lastR={left:q.left,right:q.right,top:q.top,bottom:q.bottom,width:q.width,height:q.height}}
    if(window.CMENU&&CMENU.isOpen()){fr.style.display='none';ocOff();return}
    if(!e){fr.style.display='none';ocOff();return}
    var im=islandImg(e);
    if(im){fr.style.display='none';ocImg=im;oc.style.display='block';ocKey='';if(!ocRaf)ocRaf=requestAnimationFrame(ocTick);return}
    ocOff();
    var r0=e.getBoundingClientRect();if(r0.top<0||r0.bottom>innerHeight){try{e.scrollIntoView({block:'nearest',inline:'nearest'})}catch(x){}}
    var r=e.getBoundingClientRect(),p=3;
    fr.style.display='block';
    fr.style.left=(r.left-p)+'px';fr.style.top=(r.top-p)+'px';fr.style.width=(r.width+p*2)+'px';fr.style.height=(r.height+p*2)+'px';
  }
  function move(dir){
    var list=cands();if(!list.length)return;
    var mo=mnuOpen();if(mo&&(!cur||!mo.contains(cur))&&mo.contains(list[0])){show(list[0]);return} // меню открылось — встаём на первый пункт
    var zoned=zOn(list);
    if(zoned){
      if(cur&&cur.isConnected){var cz=zoneOf(cur);if(cz&&cz!=='top')ZN=cz}else ZN='act';
      var have=ZORD.filter(function(z){return zIn(list,z).length});
      if(!have.length)zoned=false;else{
        if(have.indexOf(ZN)<0)ZN=have[0];
        zHint();
        if(!cur||!cur.isConnected||!list.includes(cur)){var f0=zFirst(zIn(list,ZN));if(f0){show(f0);return}}
        list=zIn(list,ZN);
      }
    }
    if(cur&&cur.isConnected&&!list.includes(cur)&&list.length){ // рамка стоит на временно закрытом элементе: идём от неё, а не от центра экрана
      var r1=cur.getBoundingClientRect();list=list.concat([cur]);
    }
    var hid=cur&&cur.isConnected&&!list.includes(cur)&&(function(){var q=cur.getBoundingClientRect();return q.width<4||q.height<4})();
    if(!cur||!cur.isConnected||hid){
      // стартуем с ближайшего к последней позиции рамки (иначе — к центру экрана)
      var ox=lastR?(lastR.left+lastR.right)/2:innerWidth/2,oy=lastR?(lastR.top+lastR.bottom)/2:innerHeight/2;
      var best=null,bd=1e9;list.forEach(function(e){var r=e.getBoundingClientRect();if(r.width<4||r.height<4)return;var d=Math.hypot(r.left+r.width/2-ox,r.top+r.height/2-oy);if(e.id==='logbtn'||e.classList.contains('logbtn'))d+=400;if(d<bd){bd=d;best=e}});
      show(best);return;
    }
    var a=cur.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2,best=null,bs=1e9,fb=null,fs=1e9;
    list.forEach(function(e){
      if(e===cur||e.contains(cur)||cur.contains(e))return;
      var r=e.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,gap,side,ctr;
      // gap — зазор вперёд по направлению; side — зазор вбок (0, если диапазоны перекрываются)
      if(dir==='down'||dir==='up'){
        if(dir==='down'?cy<=ay+2:cy>=ay-2)return;
        gap=Math.max(0,dir==='down'?r.top-a.bottom:a.top-r.bottom);side=Math.max(0,Math.max(a.left,r.left)-Math.min(a.right,r.right))*-1;
        side=Math.max(0,Math.max(a.left-r.right,r.left-a.right));ctr=Math.abs(cx-ax);
      }else{
        if(dir==='right'?cx<=ax+2:cx>=ax-2)return;
        gap=Math.max(0,dir==='right'?r.left-a.right:a.left-r.right);
        side=Math.max(0,Math.max(a.top-r.bottom,r.top-a.bottom));ctr=Math.abs(cy-ay);
      }
      var sc=gap+side*3+ctr*.25;
      // в «конусе» (вбок не больше, чем вперёд) — основной выбор, остальное — запасной
      if(side<=gap+12){if(sc<bs){bs=sc;best=e}}else if(sc<fs){fs=sc;fb=e}
    });
    if(!best)best=fb;
    if(best)show(best);
    else if(zoned){ // за краем зоны — соседняя зона
      var all2=cands(),nx=null;
      if(dir==='left'&&(ZN==='act'||ZN==='side'))nx='map';else if(dir==='right'&&ZN==='map')nx='act';
      else if(dir==='down'&&ZN==='act')nx='side';else if(dir==='up'&&ZN==='side')nx='act';
      if(nx&&zIn(all2,nx).length)zEnter(nx);
    }
  }
  // «подпись» элемента: чтобы после перерисовки экрана найти его двойника
  function sig(e){
    var t=(e.textContent||'').trim().slice(0,30),c=(e.className&&e.className.baseVal==null?e.className:'').replace(/\b(on|sel|active)\b/g,'').trim(),
        d=[].map.call(e.attributes,function(a){return /^data-/.test(a.name)?a.name+'='+a.value:''}).join(';'),
        same=cands().filter(function(x){return x.tagName===e.tagName&&x.id===e.id&&x.textContent.trim().slice(0,30)===t});
    return{id:e.id,tag:e.tagName,t:t,d:d,c:c,i:Math.max(0,same.indexOf(e))};
  }
  function find(g){
    var l=cands().filter(function(x){return x.tagName===g.tag&&x.id===g.id&&x.textContent.trim().slice(0,30)===g.t});
    if(!l.length&&g.id)l=cands().filter(function(x){return x.id===g.id});
    if(!l.length&&g.d)l=cands().filter(function(x){return x.tagName===g.tag&&[].map.call(x.attributes,function(a){return /^data-/.test(a.name)?a.name+'='+a.value:''}).join(';')===g.d});
    return l[Math.min(g.i,l.length-1)]||null;
  }
  function ok(){
    var sp=document.getElementById('splash');if(sp&&sp.classList.contains('ab')&&vis(sp)){sp.click();return} // заставка: A запускает игру
    if(skip())return;
    if(!cur||!cur.isConnected){move('down');return}
    if(cur.tagName==='INPUT'&&(cur.type==='text'||!cur.type)){if(window.GL_VKB){window.GL_VKB.open(cur);return}cur.focus();return}
    var sg=sig(cur);
    cur.click();
    setTimeout(function(){
      if(cur&&cur.isConnected&&vis(cur))return;
      var n=sg&&window.PADKEEP!==0?find(sg):null; // экран перерисовался (лобби, режимы): курсор остаётся на том же месте, а не прыгает в центр. Откат: window.PADKEEP=0
      show(n||null);
    },90);
  }
  // пропуск видео/заставки: крестик (ОК), если на экране есть кнопка пропуска
  function skip(){
    var b=[].slice.call(document.querySelectorAll('button,[role=button],.skip,#skip')).filter(function(e){
      return /^(✕|×|Пропустить|Закрыть|✕ Закрыть)/.test((e.textContent||'').trim())&&vis(e)&&e.closest('#fxlayer,.fxo,[id$=fx],[id$=vid],.ov,#cine,.cine')});
    if(b.length&&!cur){b[0].click();return true}
    return false;
  }
  function back(){
    if(mnuOpen()){var mb=document.getElementById('mnubtn');if(mb){mb.click();show(null);return}}
    var b=[].slice.call(document.querySelectorAll('button,[role=button]')).filter(function(e){
      return /^(✕|×|Назад|Закрыть|Отмена|✕ Закрыть|Нет)/.test((e.textContent||'').trim())&&vis(e)});
    if(b.length)b[b.length-1].click();
  }

  var KEY={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
  document.addEventListener('keydown',function(e){
    if(bindFor!==null){if(e.key==='Escape'){bindFor=null;labels();return}if(!/^(Shift|Control|Alt|Meta|Tab)$/.test(e.key)){e.preventDefault();var tk=Object.keys(MAP).some(function(k){return k!==bindFor&&MAP[k]==='kb'});if(!tk){MAP[bindFor]='kb';try{sessionStorage.setItem('padmap',JSON.stringify(MAP))}catch(x){}bindFor=null;labels()}return}}
    var gfr=gameFrame();
    if(gfr&&gfr.id==='d3full'){try{gfr.contentWindow.focus()}catch(x){}return} // 3D-дуэль сама читает клавиши и геймпад
    if(gfr&&kbOk()){var k=e.key;if(KEY[k]||k===' '||k==='Enter'||k==='l'||k==='L'||k==='Escape'){e.preventDefault();
      if(!e.repeat&&KEY[k])toGame(gfr,{nav:{ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'}[k]});
      if(k==='ArrowLeft')toGame(gfr,{dir:-1});else if(k==='ArrowRight')toGame(gfr,{dir:1});else if(k==='ArrowUp')toGame(gfr,{sail:1});else if(k==='ArrowDown')toGame(gfr,{sail:0});
      else if(k===' '||k==='Enter')toGame(gfr,{fire:1,start:1});else if(k==='l'||k==='L')toGame(gfr,{laser:1});else if(k==='Escape')toGame(gfr,{quit:1})}return}
    if(!kbOk())return;
    var cm=window.CMENU;
    if(cm&&!(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))){
      if(e.key==='Tab'||e.key==='q'||e.key==='Q'){e.preventDefault();cm.toggle();return}
      if(cm.isOpen()){
        if(KEY[e.key]){e.preventDefault();cm.dir(KEY[e.key])}
        else if(e.key==='Enter'||e.key===' '){e.preventDefault();cm.ok()}
        else if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();cm.back()}
        return}
    }
    if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&e.key!=='Escape'&&e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
    if(e.key==='PageUp'||e.key==='PageDown'){e.preventDefault();zCycle(e.key==='PageUp'?-1:1);return}
    if(KEY[e.key]){e.preventDefault();move(KEY[e.key])}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();ok()}
    else if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();back()}
  },true);

  document.addEventListener('keyup',function(e){var gfr=gameFrame();if(gfr&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))toGame(gfr,{dir:0})},true);
  // геймпады: 0 крестик/A — ОК и пропуск, 1 B/круг — назад, d-pad 12-15, левый стик
  var prev={},slots=[];
  var MAP={};try{MAP=JSON.parse(sessionStorage.getItem('padmap')||'{}')}catch(e){}
  var bindFor=null;
  window.PAD={slots:slots,on:true,onMove:null,map:MAP,goto:function(e){if(e)show(e)},dbg:function(){return{cur:cur,list:cands()}}};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-padb]');if(!b)return;bindFor=b.dataset.padb;labels()},true);
  function kbOk(){var tn=window.PADTURN?PADTURN():-1;if(tn<0||MAP[tn]==null)return true;return MAP[tn]==='kb'}
  function labels(){[].forEach.call(document.querySelectorAll('[data-padb]'),function(b){var i=b.dataset.padb,seat=b.closest('.seat');if(seat&&seat.classList.contains('isbot')){b.textContent='';return}
    b.classList.toggle('wait',bindFor===i);b.classList.toggle('on',MAP[i]!=null&&bindFor!==i);
    b.textContent=bindFor===i?'Нажмите кнопку или клавишу…':(MAP[i]==='kb'?'⌨️ Клавиатура · сменить':MAP[i]!=null?'🎮 Геймпад '+(+MAP[i]+1)+' · сменить':'🎮 / ⌨️ Привязать управление')})}
  setInterval(labels,500);
  // игра в iframe (гонка, заплыв, дуэль): геймпад ходящего игрока управляет кораблём
  function gameFrame(){var f=document.querySelector('#racefr,#duelfr,#shipfr,#gtfr,#d3full');return f&&f.contentWindow&&f.getClientRects().length>0?f:null}
  var gp={dir:0,sail:null,nv:{}};
  function toGame(f,m){if(f.id==='d3full')return;try{m.t='pad';f.contentWindow.postMessage(m,'*')}catch(e){}}
  function padGame(f,g,p,pr,edge){
    var ax=g.axes[0]||0,ay=g.axes[1]||0,dir=pr(14)?-1:pr(15)?1:(Math.abs(ax)>.15?ax:0);
    if(Math.abs(dir-gp.dir)>.04){gp.dir=dir;toGame(f,{dir:dir})}
    var sl=ay<-.5||pr(12)?1:(ay>.5||pr(13)?0:null);
    if(sl!==null&&sl!==gp.sail){gp.sail=sl;toGame(f,{sail:sl})}
    if(edge(0))toGame(f,{fire:1,start:1});
    if(edge(1)||edge(2))toGame(f,{laser:1});
    if(edge(3))toGame(f,{back:1});
    if(edge(8)||edge(9))toGame(f,{quit:1});
    var cur={l:dir<-.5,r:dir>.5,u:sl===1,d:ay>.5||pr(13)};
    for(var k in cur){if(cur[k]&&!gp.nv[k])toGame(f,{nav:k});gp.nv[k]=cur[k]}
  }
  function poll(){
    var gps=navigator.getGamepads?navigator.getGamepads():[];
    var now=performance.now();
    for(var i=0;i<gps.length;i++){
      var g=gps[i];if(!g)continue;
      if(slots.indexOf(g.index)<0)slots.push(g.index);
      var p=prev[g.index]||(prev[g.index]={b:[],ax:0,ay:0,t:0}),B=g.buttons;
      function pr(k){return B[k]&&B[k].pressed}
      if(bindFor!==null){
        var any=false;for(var q=0;q<B.length;q++)if(pr(q)&&!p.b[q])any=true;
        if(any){var taken=Object.keys(MAP).some(function(k){return k!==bindFor&&MAP[k]===g.index});
          if(!taken){MAP[bindFor]=g.index;try{sessionStorage.setItem('padmap',JSON.stringify(MAP))}catch(e){}bindFor=null;labels()}}
        for(var q2=0;q2<B.length;q2++)p.b[q2]=pr(q2);continue}
      var tn=window.PADTURN?PADTURN():-1;
      if(tn>=0&&MAP[tn]!=null&&g.index!==MAP[tn]){for(var q3=0;q3<B.length;q3++)p.b[q3]=pr(q3);continue}
      if(pr(7)&&!p.b[7])document.dispatchEvent(new Event('padskip')); // R2: пропуск заставок и всплывашек
      var gf=gameFrame();
      if(gf){padGame(gf,g,p,pr,edge);for(var q4=0;q4<B.length;q4++)p.b[q4]=pr(q4);continue}
      function edge(k){var d=pr(k)&&!p.b[k];return d}
      var ax=g.axes[0]||0,ay=g.axes[1]||0,d=null;
      // стик: порог входа .6, выхода .35 (гистерезис), берём доминирующую ось; крестовина важнее стика
      var th=p.held?.35:.6;
      if(pr(14))d='left';else if(pr(15))d='right';else if(pr(12))d='up';else if(pr(13))d='down';
      else if(Math.abs(ax)>=Math.abs(ay)){if(ax<-th)d='left';else if(ax>th)d='right'}else{if(ay<-th)d='up';else if(ay>th)d='down'}
      if(d&&d!==p.ld){p.held=false}                                  // смена направления = новое нажатие
      if(d){
        var fire=false;
        if(!p.held){if(now-p.t>110){fire=true;p.held=true;p.rep=now+420}else p.held=true}   // первое нажатие; пауза до автоповтора
        else if(now>=p.rep){fire=true;p.rep=now+260}
        if(fire){p.t=now;if(window.CMENU&&CMENU.isOpen())CMENU.dir(d);else if(!PAD.onMove||PAD.onMove(g.index,d)!==true)move(d)}
      }else p.held=false;
      p.ld=d;
      if(edge(3)&&window.CMENU)CMENU.toggle();
      if(!(window.CMENU&&CMENU.isOpen())){if(edge(4))zCycle(-1);if(edge(5))zCycle(1)}
      if(window.CMENU&&CMENU.isOpen()){if(edge(0))CMENU.ok();if(edge(1))CMENU.back()}
      else{if(edge(0))ok();
      if(edge(1))back()}
      for(var k=0;k<B.length;k++)p.b[k]=pr(k);
    }
    requestAnimationFrame(poll);
  }
  requestAnimationFrame(poll);
  function relax(){gp.dir=0;gp.sail=null;var f=gameFrame();if(f)toGame(f,{dir:0});for(var k in prev)prev[k]={b:[],ax:0,ay:0,t:0}} // потеря фокуса: отпущенная вне окна клавиша не должна оставлять штурвал вывернутым
  window.addEventListener('blur',relax);document.addEventListener('visibilitychange',function(){if(document.hidden)relax()});
  // C: геймпад отключился — привязку снимаем, чтобы ход не завис; игрок может нажать любую кнопку/клавишу заново
  function padToast(t){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:2147483000;background:#0f1722;color:#eaf4ff;border:1px solid #2a3a52;border-radius:10px;padding:8px 14px;font:600 13px system-ui';document.body.appendChild(d);setTimeout(function(){d.remove()},3500)}
  window.addEventListener('gamepaddisconnected',function(e){var i=slots.indexOf(e.gamepad.index);if(i>=0)slots.splice(i,1);delete prev[e.gamepad.index];relax();var had=false;Object.keys(MAP).forEach(function(k){if(MAP[k]===e.gamepad.index){delete MAP[k];had=true}});try{sessionStorage.setItem('padmap',JSON.stringify(MAP))}catch(x){}padToast('🎮 Геймпад '+(e.gamepad.index+1)+' отключён'+(had?' — привязка снята, нажмите кнопку на другом':''))});
  window.addEventListener('gamepadconnected',function(e){if(slots.indexOf(e.gamepad.index)<0)slots.push(e.gamepad.index)});
  window.addEventListener('resize',function(){if(cur)show(cur)});
  setInterval(function(){if(cur){if(!cur.isConnected)show(null);else if(vis(cur))show(cur)}},400); // пока элемент в DOM, рамку не сбрасываем (иначе следующий ход стартовал бы от центра экрана)
})();
