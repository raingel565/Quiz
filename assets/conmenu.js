/* Консольное круговое меню действий (в духе Death Stranding): по △ (Tab/Q) в левом нижнем углу палубы
   открывается «крест» из четырёх иконок. Стрелки/стик — выбор сектора, ✕ (Enter) — войти, ○ (Esc) — назад.
   Только при ?console=1. Ничего не меняет в логике: нажимает те же кнопки действий (.btn.act[data-a]),
   что и правая колонка. Откат: убрать <script src="assets/conmenu.js"> или ?menu=0. */
(function(){
  var on=false;try{on=/[?&]console(=1|&|$)/.test(location.search)&&!/[?&]menu=0/.test(location.search)}catch(e){}
  if(!on)return;
  var SECT=[
    {d:'up',ic:'⏩',nm:'Ход',g:['end','move','duel','fire']},
    {d:'right',ic:'🃏',nm:'Покупки',g:['cards','flag','task']},
    {d:'down',ic:'💰',nm:'Рынок',g:['market','tre']},
    {d:'left',ic:'📖',nm:'Инфо',info:1}
  ];
  var css=document.createElement('style');
  css.textContent=[
    '#cmenu{position:fixed;z-index:2147482900;display:none;font:500 13px/1.2 -apple-system,"SF Pro Text",system-ui,sans-serif;color:#eaf2ff;user-select:none}',
    '#cmenu .cx{position:relative;width:152px;height:152px;border-radius:50%;background:rgba(14,22,36,.72);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14)}',
    '#cmenu .ci{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);transition:background .1s,border-color .1s,transform .1s}',
    '#cmenu .ci.sel{background:rgba(127,208,255,.22);border-color:#7fd0ff;transform:scale(1.1)}',
    '#cmenu .ci.off{opacity:.35}',
    '#cmenu .cc{position:absolute;left:50%;top:50%;width:60px;margin:-7px 0 0 -30px;text-align:center;font-size:11px;color:#cfe0ff}',
    '#cmenu .cl{position:absolute;left:162px;bottom:0;min-width:220px;max-width:300px;max-height:300px;overflow:auto;padding:6px;border-radius:12px;background:rgba(14,22,36,.82);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14)}',
    '#cmenu .cr{padding:8px 10px;border-radius:8px;border:1px solid transparent}',
    '#cmenu .cr.sel{background:rgba(127,208,255,.18);border-color:#7fd0ff}',
    '#cmenu .cr.off{opacity:.4}',
    '#cmenu .ce{padding:8px 10px;color:#9fb0c8}',
    '#cmhint{position:fixed;z-index:2147482800;display:none;padding:4px 9px;border-radius:999px;background:rgba(14,22,36,.7);border:1px solid rgba(255,255,255,.14);color:#cfe0ff;font:500 11.5px/1 -apple-system,system-ui,sans-serif;pointer-events:none}'
  ].join('');
  document.head.appendChild(css);
  var box=document.createElement('div');box.id='cmenu';
  var hint=document.createElement('div');hint.id='cmhint';hint.textContent='△ Действия';
  document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(box);document.body.appendChild(hint)});

  var open=false,lvl=0,si=0,ri=0;
  function txt(e){return (e.textContent||'').replace(/\s+/g,' ').trim()}
  function acts(g){ // кнопки-действия из правой колонки по группам
    var out=[];
    g.forEach(function(k){
      var q=k==='end'?'.endfab[data-a],.blk.g-end .btn.act[data-a]':k==='move'?'.blk.g-move .btn.act[data-a]':'.blk.g-'+k+' .btn.act[data-a],.btn.act.k-'+k+'[data-a]';
      [].forEach.call(document.querySelectorAll(q),function(b){if(out.some(function(o){return o.a===b.getAttribute('data-a')}))return;out.push({el:b,label:txt(b),dis:b.disabled,a:b.getAttribute('data-a')})})
    });
    return out;
  }
  function infos(){
    var out=[];
    [].forEach.call(document.querySelectorAll('.logbtn,#deck .dkpill'),function(b){if(b.offsetParent!==null)out.push({el:b,label:txt(b)||'Журнал',dis:false})});
    var m=document.querySelector('.btn.ico,#mnubtn');if(m&&m.offsetParent!==null)out.push({el:m,label:'☰ Меню',dis:false});
    return out;
  }
  function items(s){return s.info?infos():acts(s.g)}
  function pos(){
    var d=document.getElementById('deck'),r=d?d.getBoundingClientRect():{left:20,bottom:innerHeight-20};
    return {x:Math.max(8,r.left+16),y:Math.min(innerHeight-8,r.bottom-64)};
  }
  function paint(){
    if(!open){box.style.display='none';return}
    var p=pos();box.style.display='block';box.style.left=p.x+'px';box.style.top=(p.y-152)+'px';
    var h='<div class="cx">';
    SECT.forEach(function(s,i){
      var n=items(s).filter(function(x){return !x.dis}).length,tot=items(s).length;
      var xy={up:[76,22],right:[130,76],down:[76,130],left:[22,76]}[s.d];
      h+='<div class="ci'+(i===si?' sel':'')+(tot?'':' off')+'" style="left:'+xy[0]+'px;top:'+xy[1]+'px" title="'+s.nm+'">'+s.ic+'</div>';
    });
    h+='<div class="cc">'+SECT[si].nm+'</div></div>';
    if(lvl===1){
      var it=items(SECT[si]);
      h+='<div class="cl">'+(it.length?it.map(function(x,i){return '<div class="cr'+(i===ri?' sel':'')+(x.dis?' off':'')+'">'+x.label.replace(/</g,'&lt;')+'</div>'}).join(''):'<div class="ce">Сейчас нечего</div>')+'</div>';
    }
    box.innerHTML=h;
    var sel=box.querySelector('.cr.sel');if(sel&&sel.scrollIntoView)sel.scrollIntoView({block:'nearest'});
  }
  function can(){return document.body.classList.contains('console')&&!!document.getElementById('deck')&&document.body.classList.contains('dkon')}
  function openM(){if(!can())return;open=true;lvl=0;si=0;ri=0;paint()}
  function closeM(){open=false;paint()}
  window.CMENU={
    isOpen:function(){return open},
    toggle:function(){open?closeM():openM()},
    dir:function(d){
      if(!open)return;
      if(lvl===0){var k=SECT.findIndex(function(s){return s.d===d});if(k>=0)si=k}
      else{var n=items(SECT[si]).length;if(d==='down')ri=Math.min(n-1,ri+1);else if(d==='up')ri=Math.max(0,ri-1);else if(d==='left')lvl=0}
      paint();
    },
    ok:function(){
      if(!open)return;
      if(lvl===0){lvl=1;ri=0;var it=items(SECT[si]);while(ri<it.length-1&&it[ri].dis)ri++;paint();return}
      var x=items(SECT[si])[ri];if(!x||x.dis)return;
      closeM();var el=x.a!=null?document.querySelector('.btn.act[data-a="'+x.a+'"]')||x.el:x.el;
      if(el&&el.isConnected&&!el.disabled)el.click();
    },
    back:function(){if(!open)return;if(lvl===1){lvl=0;paint()}else closeM()}
  };
  // подсказка «△ Действия» в углу палубы в свой ход
  setInterval(function(){
    if(!can()||open){hint.style.display='none';if(open)paint();return}
    var has=document.querySelector('.blk .btn.act[data-a]');
    if(!has){hint.style.display='none';return}
    var p=pos();hint.style.display='block';hint.style.left=p.x+'px';hint.style.top=(p.y+20)+'px';
  },500);
})();
