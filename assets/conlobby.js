/* Консольное лобби «Бездны»: десктопная раскладка (слева меню, справа игроки/режим/старт).
   Работает только при ?console=1 и ширине окна от 1000 px. Телефонную вёрстку не трогает:
   узлы лобби переносятся в новые колонки, обработчики у них делегированные (data-*), так что логика та же. */
(function(){
  var on=false;try{on=/[?&]console(=1|&|$)/.test(location.search)}catch(e){}
  if(!on)return;
  /* размеры в «u» масштабируются от окна: 1u = 1px на 1366×768, до ×1.7 на больших экранах */
  function U(c){return c.replace(/(\d+(?:\.\d+)?)u\b/g,'calc($1px*var(--u))')}
  function setU(){var u=Math.max(1,Math.min(1.7,Math.min(innerWidth/1366,innerHeight/768)));document.documentElement.style.setProperty('--u',u.toFixed(3))}
  setU();addEventListener('resize',setU);
  var X='body.console .modal.lobby.lbx';
  var css=U([
   'body.console .ov.lb{padding:0!important;align-items:stretch!important;justify-content:stretch!important}',
   X+'{width:100%!important;max-width:none!important;height:100vh!important;max-height:none!important;margin:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;padding:34u 44u!important;display:grid!important;grid-template-columns:minmax(250u,290u) minmax(0,1fr);gap:40u;overflow:hidden!important;box-sizing:border-box}',
   X+'::before,'+X+'::after{content:none!important}',
   /* левая колонка */
   X+' .lbrail{display:flex;flex-direction:column;gap:6u;min-height:0;padding:22u 16u;border-radius:18u;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07);overflow:auto}',
   X+' .lbrail>header{position:relative;display:block;margin:0 0 14u;padding:0 8u;background:none!important;border:0!important;box-shadow:none!important}',
   X+' .lbrail>header .cyk,'+X+' .lbrail>header .cyq{display:none!important}',
   X+' .lbrail>header h1{margin:0;font:800 30u/1 Manrope,system-ui,sans-serif;letter-spacing:.16em}',
   X+' .lbrail>header .cys{margin:8u 0 0;font:600 10.5u/1.3 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8da0b4}',
   X+' .lbrail>header .onl{position:absolute;right:6u;top:2u}',
   X+' .lbgrp{margin:14u 8u 4u;font:700 10.5u/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#7d8fa3}',
   X+' .lbrail .lbi{appearance:none;display:flex!important;align-items:center!important;gap:12u!important;width:100%!important;margin:0!important;padding:10u 12u!important;border-radius:10u!important;border:1px solid transparent!important;background:none!important;box-shadow:none!important;color:#dbe8f2!important;font:600 13.5u/1.2 system-ui,sans-serif!important;text-align:left!important;text-decoration:none;cursor:pointer;position:relative;transform:none!important;min-height:0!important;height:auto!important;flex-direction:row!important;justify-content:flex-start!important}',
   X+' .lbrail .lbi::before,'+X+' .lbrail .lbi::after{content:none!important}',
   X+' .lbrail .lbi:hover{background:rgba(255,255,255,.07)!important}',
   X+' .lbrail .lbi .ic{display:grid;place-items:center;width:24u;height:24u;line-height:0;flex:none}',
   X+' .lbrail .lbi .ic img{height:24u;width:auto;max-width:28u;object-fit:contain;filter:none;transform:none}',
   X+' .lbrail .lbi .qi{display:grid;place-items:center;width:24u;font-size:17u!important;line-height:1;flex:none;background:none;border:0;padding:0}',
   X+' .lbrail .lbi .ndot{position:static;margin-left:auto;width:8u;height:8u;box-shadow:none}',
   X+' .lbrail .lbi>i:not(.ndot){position:static;margin-left:auto;font-style:normal;font-size:9u;letter-spacing:.08em;text-transform:uppercase;padding:3u 7u;border-radius:99px;background:rgba(82,190,234,.16);color:#82d2f5}',
   /* правая колонка */
   X+' .lbmain{display:flex;flex-direction:column;gap:30u;min-width:0;min-height:0;padding-top:6u}',
   X+' .lbmain>.lbcard{position:relative;margin:0;padding:0;background:none!important;border:0!important;box-shadow:none!important;border-radius:0}',
   X+' .lbmain>.lbcard::before,'+X+' .lbmain>.lbcard::after{content:none!important}',
   X+' .lbmain>.lbcard.lbpl{display:grid;grid-template-columns:1fr auto;align-items:center;gap:12u 16u}',
   X+' .lbmain .lbh{margin:0;padding:0;background:none;border:0}',
   X+' .lbmain .lbh b{font:700 11u/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8da0b4}',
   X+' .lbmain .lbcnt{display:flex;align-items:center;margin:0}',
   X+' .lbmain .lbcnt>span{display:none}',
   X+' .lbmain .seats{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14u;margin:0;align-items:stretch}',
   X+' .lbmain .seat{display:grid;grid-template-columns:auto 1fr;align-items:center;align-content:start;gap:14u 12u;padding:20u 18u 18u;min-height:120u;border-radius:14u;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);box-shadow:none;overflow:hidden}',
   X+' .lbmain .seat::before{content:""!important;position:absolute;left:0;right:0;top:0;bottom:auto;width:auto;height:3u;background:var(--c);box-shadow:none}',
   X+' .lbmain .seat:focus-within{border-color:var(--c);box-shadow:none}',
   X+' .lbmain .seat .badge{width:34u;height:34u;border-radius:10u;font:800 15u/1 ui-monospace,monospace;background:none;border:1.5px solid var(--c);color:var(--c);box-shadow:none}',
   X+' .lbmain .seat .nm{font:700 16u/1.2 system-ui,sans-serif;padding:4u 0}',
   X+' .lbmain .seat .badge{grid-column:1;grid-row:1}',
   X+' .lbmain .seat .nm{grid-column:2;grid-row:1;min-width:0}',
   X+' .lbmain .seat .sub{grid-column:1/-1!important;grid-row:2!important;display:flex!important;flex-wrap:wrap;align-items:center;min-height:0;gap:10u}',
   X+' .lbmain .seat .lvl{display:none;width:100%;gap:4u;padding:3u}',
   X+' .lbmain .seat.isbot .lvl{display:flex!important}',
   X+' .lbmain .seat .lvl button{flex:1;padding:7u 4u!important;font-size:12u!important;white-space:nowrap}',
   X+' .lbmain .seat .padb{grid-column:1/-1;grid-row:3;margin:0;padding:10u 12u;border-radius:10u;font:600 12.5u/1 system-ui,sans-serif}',
   X+' .lbmain .seatph{appearance:none;display:grid;place-items:center;min-height:120u;border-radius:14u;border:1.5px dashed rgba(255,255,255,.16);background:none;color:#7d8fa3;font:600 13u/1.3 system-ui,sans-serif;cursor:pointer}',
   X+' .lbmain .seat{position:relative}',
   X+' .lbmain .seatx{position:absolute;top:8u;right:8u;width:28u;height:28u;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#c9d6ea;font-size:13u;cursor:pointer;display:grid;place-items:center;padding:0}',
   X+' .lbmain .seatx:hover{background:rgba(255,90,90,.55);color:#fff}',
   X+' .lbmain .seatph:hover{border-color:rgba(82,190,234,.55);color:#cfe6f5}',
   X+' .lbmain .modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14u;margin-top:12u}',
   X+' .lbmain .mode{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:12u!important;min-height:150u;padding:20u 18u!important;border-radius:14u;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);box-shadow:none;transform:none;text-align:left!important}',
   X+' .lbmain .mode::before,'+X+' .lbmain .mode::after{content:none}',
   X+' .lbmain .mode:hover{border-color:rgba(82,190,234,.5);transform:none}',
   X+' .lbmain .mode.on{background:rgba(82,190,234,.1);border-color:#52bee9;box-shadow:none}',
   X+' .lbmain .mode .mt{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:12u;width:100%;text-align:left;font:700 17u/1.1 system-ui,sans-serif}',
   X+' .lbmain .mode .gems{display:inline-flex;gap:4u;order:2}',
   X+' .lbmain .mode .mt b{order:1}',
   X+' .lbmain .mode .mt b{font:700 17u/1.1 system-ui,sans-serif}',
   X+' .lbmain .mode .mneed{order:3;display:flex!important;gap:4u;white-space:nowrap;margin-left:auto;font:500 12u/1.2 system-ui,sans-serif;color:#8da0b4;text-align:right}',
   X+' .lbmain .mode .mneed br{display:none}',
   X+' .lbmain .mode .qm{display:none!important}',
   X+' .lbmain .mode small{display:block!important;font:400 13u/1.5 system-ui,sans-serif!important;color:#9fb2c4!important;max-height:none!important;opacity:1!important}',
   /* компактные карточки «Кооператив»/«Одновременные ходы» и липкая кнопка «Начать»: на 720–768p старт не уезжает за экран */
   X+' .lbmain{overflow-y:auto;overflow-x:hidden}',
   X+' .lbmain .mode.coopmode{min-height:0!important;padding:12u 18u!important;gap:6u!important}',
   X+' .lbmain .mode.coopmode small{font-size:12u!important;line-height:1.35!important}',
   X+' .lbmain .mode.coopmode .mt{font-size:15u!important}',
   X+' .lbfoot{position:sticky;bottom:0;z-index:3;padding:10u 0 6u;background:linear-gradient(transparent,#0a1020 35%)}',
   X+' .lbfoot{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:24u}',
   X+' .lbhint{font:500 12u/1.4 system-ui,sans-serif;color:#7d8fa3}',
   X+' .lbhint b{color:#b9cde0;font-weight:700}',
   X+' .lbfoot #go{width:min(360u,45%);margin:0;padding:17u 24u;border-radius:14u;border:0;background:linear-gradient(160deg,#67c6ee,#2da1d0);color:#06202b;font:800 16u/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;box-shadow:none}',
   X+' .lbfoot #go::before,'+X+' .lbfoot #go::after{content:none}',
   X+' .lbfoot #go .dice{display:none}',
   X+' .lbfoot #go:hover{transform:none;filter:brightness(1.07)}'
  ].join('\n'));
  var st=document.createElement('style');st.textContent=css;
  document.head.appendChild(st);

  function mk(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
  function take(root,sel){var e=root?root.querySelector(sel):null;if(e&&e.parentNode)e.parentNode.removeChild(e);return e}

  var busy=false;
  function build(m){
    var hd=m.querySelector(':scope>header'),cards=[].slice.call(m.querySelectorAll(':scope>.lbcard')),
        q3=m.querySelector(':scope>.lbq3'),go=m.querySelector(':scope>#go'),tools=m.querySelector(':scope>.lbtools');
    if(!hd||cards.length<2||!go)return;
    var rail=mk('aside','lbrail'),main=mk('section','lbmain'),nav=hd.querySelector('.cyq');
    var a=[take(q3,'[data-tut]'),take(q3,'[data-qo=mini]'),take(q3,'[data-qo=gallery]'),take(tools,'[data-news]'),take(nav,'[data-qo=hall]'),take(nav,'[data-qo=settings]'),take(nav,'[data-rules]')].filter(Boolean);
    var b=[take(tools,'[data-ui=net]'),take(tools,'[data-ui=stream]')].filter(Boolean);
    if(tools)[].slice.call(tools.querySelectorAll('a.coopt')).forEach(function(x){b.push(x.parentNode.removeChild(x))});
    a.concat(b).forEach(function(e){e.classList.add('lbi')});
    var rest=[].slice.call(m.children).filter(function(c){return c!==hd&&c!==go&&cards.indexOf(c)<0&&c!==q3&&c!==tools});
    m.removeChild(hd);rail.appendChild(hd);
    rail.appendChild(mk('div','lbgrp','Разделы'));a.forEach(function(e){rail.appendChild(e)});
    rail.appendChild(mk('div','lbgrp','Играть вместе'));b.forEach(function(e){rail.appendChild(e)});
    /* программа для компьютера (desktop/): выход на рабочий стол */
    if(window.DESKTOP){var qx=mk('button','lbi','<span class="qi">⏻</span><span>Выйти на рабочий стол</span>');qx.type='button';qx.addEventListener('click',function(){DESKTOP.quit()});rail.appendChild(mk('div','lbgrp','Программа'));rail.appendChild(qx)}
    rest.forEach(function(c){main.appendChild(c)});
    [].forEach.call(cards[1].querySelectorAll('.mneed'),function(e){e.innerHTML=e.innerHTML.replace(/<br\s*\/?>/i,' ')});
    var pl=cards[0],md=cards[1];pl.classList.add('lbpl');
    var h1=pl.querySelector('.lbh b'),h2=md.querySelector('.lbh b');if(h1)h1.textContent='Игроки';if(h2)h2.textContent='Режим партии';
    var seats=pl.querySelector('.seats'),n=seats?seats.querySelectorAll('.seat').length:0;
    if(seats)for(var k=n+1;k<=4;k++){(function(k){var ph=mk('button','seatph','+ Добавить игрока');ph.type='button';ph.addEventListener('click',function(){var t=m.querySelector('.lbcnt [data-n="'+k+'"]');if(t)t.click()});seats.appendChild(ph)})(k)}
    /* убрать последнего добавленного игрока (✕ в его карточке): нажатие на кнопку «число игроков» на одного меньше */
    try{var cb=[].slice.call(m.querySelectorAll('.lbcnt [data-n]')).map(function(b){return +b.dataset.n}),mn=cb.length?Math.min.apply(null,cb):2,sl=seats?seats.querySelectorAll('.seat'):[];
      if(seats&&n>mn&&sl[n-1]){var rx=mk('button','seatx','✕');rx.type='button';rx.title='Убрать игрока';rx.addEventListener('click',function(ev){ev.stopPropagation();var t=m.querySelector('.lbcnt [data-n="'+(n-1)+'"]');if(t)t.click()});sl[n-1].appendChild(rx)}}catch(e){}
    main.appendChild(pl);main.appendChild(md);
    var foot=mk('div','lbfoot','<div class="lbhint"><b>Стрелки / стик</b> — выбор &nbsp;·&nbsp; <b>✕</b> — нажать &nbsp;·&nbsp; <b>○</b> — назад</div>');
    m.removeChild(go);foot.appendChild(go);main.appendChild(foot);
    if(q3&&q3.parentNode)q3.parentNode.removeChild(q3);
    if(tools&&tools.parentNode)tools.parentNode.removeChild(tools);
    m.appendChild(rail);m.appendChild(main);m.classList.add('lbx');
  }
  function arrange(){
    if(busy||innerWidth<1000)return;
    var m=document.querySelector('#modal .modal.lobby');
    if(!m||m.classList.contains('lbx'))return;
    busy=true;
    try{build(m)}catch(e){console.error('conlobby',e)}
    busy=false;
  }
  function start(){
    var host=document.getElementById('modal');if(!host)return;
    new MutationObserver(arrange).observe(host,{childList:true,subtree:true});arrange();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
