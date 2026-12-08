/* Консольный режим «Бездны»: геймпад/клавиатура + рамка выбора.
   Включается только через console.html (?console=1). Мобильную версию не трогает. */
(function(){
  var on=false;
  try{on=/[?&]console(=1|&|$)/.test(location.search)}catch(e){}
  if(!on)return;
  document.addEventListener('DOMContentLoaded',function(){document.body.classList.add('console')});
  var css=document.createElement('style');
  css.textContent='#padfr{position:fixed;z-index:2147483000;pointer-events:none;border:2px solid #7fd0ff;border-radius:12px;box-shadow:0 0 0 1px rgba(10,25,45,.55);transition:left .09s,top .09s,width .09s,height .09s;display:none}'
   +'body.console{user-select:none}'
   +'@media(min-width:1000px){body.console .modal.lobby{width:min(1180px,94vw)!important;max-width:none!important;display:grid!important;grid-template-columns:1fr 1fr;gap:14px 24px;align-content:center;margin:auto!important;max-height:96vh;overflow:auto}@media(min-width:1500px) and (min-height:820px){body.console .modal.lobby{zoom:1.3}}'
   +'body.console .modal.lobby>*{margin:0;min-width:0}body.console .modal.lobby>header{grid-column:1/-1}'
   +'body.console .modal.lobby>:nth-child(2){grid-column:1;grid-row:2}body.console .modal.lobby>:nth-child(4){grid-column:1;grid-row:3}'
   +'body.console .modal.lobby>:nth-child(3){grid-column:2;grid-row:2}body.console .modal.lobby>:nth-child(5){grid-column:2;grid-row:3}body.console .modal.lobby>:nth-child(6){grid-column:2;grid-row:4}'
   +'body.console .modal.lobby .seats{grid-template-columns:1fr 1fr}}'
   +'body.console{user-select:none}.seat .padb{grid-column:1/-1;grid-row:2;justify-self:start;margin:2px 0 0;white-space:nowrap;font:600 12px/1 inherit;padding:7px 11px;border-radius:9px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#cfe0ff;cursor:pointer}.seat .padb.on{border-color:#7fd0ff;color:#7fd0ff}.seat .padb.wait{border-color:#f2b84a;color:#f2b84a}.seat.isbot .padb{display:none}';
  document.head.appendChild(css);
  var fr=document.createElement('div');fr.id='padfr';
  document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(fr)});

  var SEL='button,a[href],input,select,textarea,[role=button],[data-dk],.dkhit.pk,[data-navopen],[data-dkmap],[tabindex]:not([tabindex="-1"])';
  var cur=null,lastMove=0;

  function vis(e){
    if(!e.isConnected||e.disabled||e.id==='padfr')return false;
    var r=e.getBoundingClientRect();
    if(r.width<4||r.height<4||r.bottom<0||r.right<0||r.top>innerHeight||r.left>innerWidth)return false;
    var s=getComputedStyle(e);
    if(s.visibility==='hidden'||s.display==='none'||s.pointerEvents==='none'||+s.opacity<0.05)return false;
    var cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));
    var t=document.elementFromPoint(cx,cy);
    return !!t&&(t===e||e.contains(t)||t.contains(e));
  }
  function cands(){return [].slice.call(document.querySelectorAll(SEL)).filter(vis)}

  function show(e){
    cur=e;
    if(!e){fr.style.display='none';return}
    var r=e.getBoundingClientRect(),p=3;
    fr.style.display='block';
    fr.style.left=(r.left-p)+'px';fr.style.top=(r.top-p)+'px';fr.style.width=(r.width+p*2)+'px';fr.style.height=(r.height+p*2)+'px';
  }
  function move(dir){
    var list=cands();if(!list.length)return;
    if(!cur||!list.includes(cur)){
      // стартуем с ближайшего к центру экрана
      var best=null,bd=1e9;list.forEach(function(e){var r=e.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-innerWidth/2,r.top+r.height/2-innerHeight/2);if(d<bd){bd=d;best=e}});
      show(best);return;
    }
    var a=cur.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2,best=null,bs=1e9;
    list.forEach(function(e){
      if(e===cur)return;
      var r=e.getBoundingClientRect(),dx=r.left+r.width/2-ax,dy=r.top+r.height/2-ay,main,side;
      if(dir==='up'){main=-dy;side=Math.abs(dx)}else if(dir==='down'){main=dy;side=Math.abs(dx)}
      else if(dir==='left'){main=-dx;side=Math.abs(dy)}else{main=dx;side=Math.abs(dy)}
      if(main<=2)return;
      var s=main+side*2;
      if(s<bs){bs=s;best=e}
    });
    if(best)show(best);
  }
  function ok(){
    if(skip())return;
    if(!cur||!cur.isConnected){move('down');return}
    if(cur.tagName==='INPUT'&&(cur.type==='text'||!cur.type)){cur.focus();return}
    cur.click();
    setTimeout(function(){if(!cur||!cur.isConnected||!vis(cur))show(null)},60);
  }
  // пропуск видео/заставки: крестик (ОК), если на экране есть кнопка пропуска
  function skip(){
    var b=[].slice.call(document.querySelectorAll('button,[role=button],.skip,#skip')).filter(function(e){
      return /^(✕|×|Пропустить|Закрыть|✕ Закрыть)/.test((e.textContent||'').trim())&&vis(e)&&e.closest('#fxlayer,.fxo,[id$=fx],[id$=vid],.ov,#cine,.cine')});
    if(b.length&&!cur){b[0].click();return true}
    return false;
  }
  function back(){
    var b=[].slice.call(document.querySelectorAll('button,[role=button]')).filter(function(e){
      return /^(✕|×|Назад|Закрыть|Отмена|✕ Закрыть|Нет)/.test((e.textContent||'').trim())&&vis(e)});
    if(b.length)b[b.length-1].click();
  }

  var KEY={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
  document.addEventListener('keydown',function(e){
    if(bindFor!==null){if(e.key==='Escape'){bindFor=null;labels();return}if(!/^(Shift|Control|Alt|Meta|Tab)$/.test(e.key)){e.preventDefault();var tk=Object.keys(MAP).some(function(k){return k!==bindFor&&MAP[k]==='kb'});if(!tk){MAP[bindFor]='kb';try{sessionStorage.setItem('padmap',JSON.stringify(MAP))}catch(x){}bindFor=null;labels()}return}}
    var gfr=gameFrame();
    if(gfr&&kbOk()){var k=e.key;if(KEY[k]||k===' '||k==='Enter'||k==='l'||k==='L'||k==='Escape'){e.preventDefault();
      if(k==='ArrowLeft')toGame(gfr,{dir:-1});else if(k==='ArrowRight')toGame(gfr,{dir:1});else if(k==='ArrowUp')toGame(gfr,{sail:1});else if(k==='ArrowDown')toGame(gfr,{sail:0});
      else if(k===' '||k==='Enter')toGame(gfr,{fire:1,start:1});else if(k==='l'||k==='L')toGame(gfr,{laser:1});else if(k==='Escape')toGame(gfr,{quit:1})}return}
    if(!kbOk())return;
    if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&e.key!=='Escape'&&e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
    if(KEY[e.key]){e.preventDefault();move(KEY[e.key])}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();ok()}
    else if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();back()}
  },true);

  document.addEventListener('keyup',function(e){var gfr=gameFrame();if(gfr&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))toGame(gfr,{dir:0})},true);
  // геймпады: 0 крестик/A — ОК и пропуск, 1 B/круг — назад, d-pad 12-15, левый стик
  var prev={},slots=[];
  var MAP={};try{MAP=JSON.parse(sessionStorage.getItem('padmap')||'{}')}catch(e){}
  var bindFor=null;
  window.PAD={slots:slots,on:true,onMove:null,map:MAP};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-padb]');if(!b)return;bindFor=b.dataset.padb;labels()},true);
  function kbOk(){var tn=window.PADTURN?PADTURN():-1;if(tn<0||MAP[tn]==null)return true;return MAP[tn]==='kb'}
  function labels(){[].forEach.call(document.querySelectorAll('[data-padb]'),function(b){var i=b.dataset.padb,seat=b.closest('.seat');if(seat&&seat.classList.contains('isbot')){b.textContent='';return}
    b.classList.toggle('wait',bindFor===i);b.classList.toggle('on',MAP[i]!=null&&bindFor!==i);
    b.textContent=bindFor===i?'Нажмите кнопку или клавишу…':(MAP[i]==='kb'?'⌨️ Клавиатура · сменить':MAP[i]!=null?'🎮 Геймпад '+(+MAP[i]+1)+' · сменить':'🎮 / ⌨️ Привязать управление')})}
  setInterval(labels,500);
  // игра в iframe (гонка, заплыв, дуэль): геймпад ходящего игрока управляет кораблём
  function gameFrame(){var f=document.querySelector('#racefr,#duelfr,#shipfr,#gtfr');return f&&f.contentWindow&&f.offsetParent!==null?f:null}
  var gp={dir:0,sail:null};
  function toGame(f,m){try{m.t='pad';f.contentWindow.postMessage(m,'*')}catch(e){}}
  function padGame(f,g,p,pr,edge){
    var ax=g.axes[0]||0,ay=g.axes[1]||0,dir=pr(14)?-1:pr(15)?1:(Math.abs(ax)>.15?ax:0);
    if(Math.abs(dir-gp.dir)>.04){gp.dir=dir;toGame(f,{dir:dir})}
    var sl=ay<-.5||pr(12)?1:(ay>.5||pr(13)?0:null);
    if(sl!==null&&sl!==gp.sail){gp.sail=sl;toGame(f,{sail:sl})}
    if(edge(0))toGame(f,{fire:1,start:1});
    if(edge(1)||edge(2))toGame(f,{laser:1});
    if(edge(8)||edge(9))toGame(f,{quit:1});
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
      var gf=gameFrame();
      if(gf){padGame(gf,g,p,pr,edge);for(var q4=0;q4<B.length;q4++)p.b[q4]=pr(q4);continue}
      function edge(k){var d=pr(k)&&!p.b[k];return d}
      var ax=g.axes[0]||0,ay=g.axes[1]||0,d=null;
      if(pr(14)||ax<-.55)d='left';else if(pr(15)||ax>.55)d='right';else if(pr(12)||ay<-.55)d='up';else if(pr(13)||ay>.55)d='down';
      if(d){if(now-p.t>(p.held?150:340)){p.t=now;p.held=true;if(!PAD.onMove||PAD.onMove(g.index,d)!==true)move(d)}}else p.held=false;
      if(edge(0))ok();
      if(edge(1))back();
      for(var k=0;k<B.length;k++)p.b[k]=pr(k);
    }
    requestAnimationFrame(poll);
  }
  requestAnimationFrame(poll);
  window.addEventListener('gamepadconnected',function(e){if(slots.indexOf(e.gamepad.index)<0)slots.push(e.gamepad.index)});
  window.addEventListener('resize',function(){if(cur)show(cur)});
  setInterval(function(){if(cur){if(!cur.isConnected||!vis(cur))show(null);else show(cur)}},400);
})();
