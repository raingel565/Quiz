/* Консольное круговое меню действий (в духе Death Stranding): по △ (Tab/Q) в левом нижнем углу палубы
   открывается «крест» из четырёх иконок. Стрелки/стик — выбор сектора, ✕ (Enter) — войти, ○ (Esc) — назад.
   Только при ?console=1. Ничего не меняет в логике: нажимает те же кнопки действий (.btn.act[data-a]),
   что и правая колонка. Откат: убрать <script src="assets/conmenu.js"> или ?menu=0. */
(function(){
  var on=false;try{on=/[?&]console(=1|&|$)/.test(location.search)&&!/[?&]menu=0/.test(location.search)}catch(e){}
  if(!on)return;
  var SECT=[
    {d:'up',ic:'⏩',nm:'Ход',g:['end','move','duel','fire']},
    {d:'right',ic:'🃏',nm:'Купить',g:['cards','flag','task']},
    {d:'down',ic:'💰',nm:'Рынок',g:['market','tre','qloc']},
    {d:'left',ic:'📖',nm:'Журнал',info:1}
  ];
  var css=document.createElement('style');
  css.textContent=[
    '#cmenu{position:fixed;z-index:2147482900;display:none;font:500 clamp(15px,.85vw,19px)/1.3 -apple-system,"SF Pro Text",system-ui,sans-serif;color:#f2f7ff;user-select:none}',
    '#cmenu .cx{position:relative;width:15em;height:14.5em}',
    '#cmenu .ci{position:absolute;width:3em;height:3em;margin:-1.5em 0 0 -1.5em;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.35em;background:#0f1722;border:1px solid #3a4f66;transition:background .1s,border-color .1s,transform .1s}',
    '#cmenu .ci.sel{background:#16324a;border-color:#7fd0ff;transform:scale(1.1)}',
    '#cmenu .ci.off{opacity:.35}',
    '#cmenu .cn{position:absolute;transform:translateX(-50%);padding:.25em .7em;border-radius:999px;background:#0f1722;border:1px solid #3a4f66;font-weight:600;font-size:.95em;white-space:nowrap;color:#fff}#cmenu .cn.sel{background:#16324a;border-color:#7fd0ff}#cmenu .cn.off,#cmenu .ci.off{opacity:.4}',
    '#cmenu .cl{position:absolute;left:15.4em;bottom:0;min-width:19em;max-width:26em;max-height:20em;overflow:auto;padding:.4em;border-radius:.8em;background:#0f1722;border:1px solid #3a4f66}',
    '#cmenu .cr{display:flex;justify-content:space-between;align-items:baseline;gap:1em;padding:.6em .8em;border-radius:.5em;border:1px solid transparent}',
    '#cmenu .cr .rc{color:#9fc4e6;font-size:.88em;white-space:nowrap}',
    '#cmenu .cr.sel{background:#16324a;border-color:#7fd0ff}',
    '#cmenu .cr.off{opacity:.45}',
    '#cmenu .ce{padding:.6em .8em;color:#b4c3d8}',
    '#cmhint{position:fixed;z-index:2147482800;display:none;padding:.35em .8em;border-radius:999px;background:rgba(14,22,36,.78);border:1px solid rgba(255,255,255,.18);color:#e4eeff;font:500 clamp(13px,.75vw,16px)/1.2 -apple-system,system-ui,sans-serif;pointer-events:none}'
  ].join('');
  document.head.appendChild(css);
  var box=document.createElement('div');box.id='cmenu';
  var hint=document.createElement('div');hint.id='cmhint';hint.textContent='△ Действия';
  document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(box);document.body.appendChild(hint)});

  var open=false,lvl=0,si=0,ri=0;
  function txt(e){var c=e.cloneNode(true);[].forEach.call(c.querySelectorAll('*'),function(n){n.insertAdjacentText('beforebegin',' ');n.insertAdjacentText('afterend',' ')});return (c.textContent||'').replace(/\s+/g,' ').trim()}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  function splitCost(l){var m=/^(.*?)\s+(\d+\s*(?:токен\S*|ОД|Б))$/.exec(l);return m?[m[1],m[2]]:[l,'']}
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
  function islandActs(){ // варианты хода на остров, на котором стоит рамка (обычный, через соседа и т.п.)
    try{
      var c=window.PAD&&PAD.dbg().cur,id=c&&c.getAttribute&&c.getAttribute('data-dk');
      if(!id||!window.__acts||!window.__g)return [];
      var out=[];__acts().forEach(function(a,i){if(a.g==='move'&&a.loc===id)out.push({el:null,label:'⛵ Плыть: '+a.label,dis:!!a.dis,a:String(i),isl:1})});
      return out;
    }catch(e){return []}
  }
  function items(s){
    if(s.info)return infos();
    var l=acts(s.g);
    if(s.d==='up'){var m=islandActs();if(m.length){l=m.concat(l.filter(function(x){return !m.some(function(y){return y.a===x.a})}))}}
    return l;
  }
  function pos(){
    var d=document.getElementById('deck'),r=d?d.getBoundingClientRect():{left:20,bottom:innerHeight-20};
    return {x:Math.max(8,r.left+16),y:Math.min(innerHeight-8,r.bottom-64)};
  }
  function paint(){
    if(!open){box.style.display='none';return}
    var p=pos();box.style.display='block';box.style.left=p.x+'px';box.style.top=p.y+'px';box.style.transform='translateY(-100%)';
    var h='<div class="cx">';
    SECT.forEach(function(s,i){
      var tot=items(s).length,xy={up:[50,13],right:[85,47],down:[50,76],left:[15,47]}[s.d],c=(tot?'':' off')+(i===si?' sel':'');
      h+='<div class="ci'+c+'" style="left:'+xy[0]+'%;top:'+xy[1]+'%">'+s.ic+'</div><div class="cn'+c+'" style="left:'+xy[0]+'%;top:calc('+xy[1]+'% + 2.15em)">'+s.nm+'</div>';
    });
    h+='</div>';
    if(lvl===1){
      var it=items(SECT[si]);
      h+='<div class="cl">'+(it.length?it.map(function(x,i){var c=splitCost(x.label);return '<div class="cr'+(i===ri?' sel':'')+(x.dis?' off':'')+'"><span>'+esc(c[0])+'</span>'+(c[1]?'<span class="rc">'+esc(c[1])+'</span>':'')+'</div>'}).join(''):'<div class="ce">Сейчас нечего</div>')+'</div>';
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
      closeM();
      if(x.isl){try{__g.submit({t:'a',i:+x.a})}catch(e){}return}
      var el=x.a!=null?document.querySelector('.btn.act[data-a="'+x.a+'"]')||x.el:x.el;
      if(el&&el.isConnected&&!el.disabled)el.click();
    },
    back:function(){if(!open)return;if(lvl===1){lvl=0;paint()}else closeM()}
  };
  // подсказка «△ Действия» в углу палубы в свой ход
  setInterval(function(){
    if(!can()||open){hint.style.display='none';if(open)paint();return}
    var has=document.querySelector('.blk .btn.act[data-a]');
    if(!has){hint.style.display='none';return}
    var p=pos();hint.style.display='block';hint.style.left=p.x+'px';hint.style.top=(p.y+10)+'px';
  },500);
})();
