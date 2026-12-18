/* Экранная клавиатура для консольной версии (?console=1): геймпад/пульт без клавиатуры.
   Открывается по ✕ на поле ввода (pad.js) или клику мышью, кнопки выбираются курсором геймпада как обычные.
   Физическая клавиатура тоже работает: буквы, Backspace, Enter = ОК, Esc = отмена. Откат: window.GL_NOVKB=1 или ?vkb=0. */
(function(){
  var on=false;try{on=/[?&]console(=1|&|$)/.test(location.search)&&!/[?&]vkb=0/.test(location.search)&&!window.GL_NOVKB}catch(e){}
  if(!on)return;
  var RU=['1234567890','йцукенгшщзх','фывапролдж','ячсмитьбю'],EN=['1234567890','qwertyuiop','asdfghjkl','zxcvbnm'];
  var st=document.createElement('style');
  st.textContent=[
   '#vkb{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(6,10,16,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:system-ui,-apple-system,Segoe UI,sans-serif}',
   '#vkb .vk{width:min(760px,94vw);margin-bottom:4vh;padding:14px;border-radius:18px;background:rgba(28,34,44,.96);border:1px solid rgba(255,255,255,.1);box-shadow:0 18px 50px rgba(0,0,0,.45)}',
   '#vkb .vt{display:flex;align-items:center;gap:10px;margin-bottom:10px;padding:10px 14px;border-radius:12px;background:rgba(255,255,255,.06);color:#eaf2f8;font:600 20px/1.2 system-ui,sans-serif;min-height:26px}',
   '#vkb .vt b{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:pre}',
   '#vkb .vt i{font-style:normal;font-size:12px;color:#8da0b4;font-weight:500}',
   '#vkb .vt b::after{content:"";display:inline-block;width:2px;height:1em;margin-left:2px;vertical-align:-.12em;background:#52bee9;animation:vkbl 1s steps(1) infinite}',
   '@keyframes vkbl{50%{opacity:0}}',
   '#vkb .vr{display:flex;gap:6px;margin-bottom:6px;justify-content:center}',
   '#vkb button{appearance:none;flex:1;min-width:0;height:46px;padding:0;border-radius:10px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.07);color:#eaf2f8;font:600 18px/1 system-ui,sans-serif;cursor:pointer}',
   '#vkb button:hover{background:rgba(255,255,255,.13)}',
   '#vkb button.w2{flex:2}#vkb button.w4{flex:4}',
   '#vkb button.ok{background:linear-gradient(160deg,#67c6ee,#2da1d0);color:#06202b;border:0;font-weight:800}',
   '#vkb button.on{background:rgba(82,190,234,.25);border-color:#52bee9}',
   '#vkb button.sm{font-size:13px;color:#b9cde0}'
  ].join('\n');
  document.head.appendChild(st);

  var box=null,tgt=null,txt='',orig='',lang='ru',caps=true,max=14;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function put(v){
    txt=v;if(box)box.querySelector('.vt b').textContent=txt;
    if(tgt){tgt.value=txt;tgt.dispatchEvent(new Event('input',{bubbles:true}))}
  }
  function type(ch){if(txt.length>=max)return;put(txt+(caps?ch.toUpperCase():ch));if(caps&&txt.length>=1)caps=false,rows()}
  function back(){put(txt.slice(0,-1));if(!txt)caps=true,rows()}
  function close(ok){
    if(!box)return;var t=tgt;
    if(!ok&&t){t.value=orig;t.dispatchEvent(new Event('input',{bubbles:true}))}
    if(ok&&t)t.dispatchEvent(new Event('change',{bubbles:true}));
    box.remove();box=null;tgt=null;document.removeEventListener('keydown',onKey,true);
    if(t&&window.PAD&&PAD.goto)setTimeout(function(){PAD.goto(t)},30); // курсор обратно на поле
    if(t)setTimeout(function(){try{t.blur()}catch(e){}},0); // чтобы повторное нажатие ✕ на поле снова открыло клавиатуру
  }
  function rows(){
    if(!box)return;var L=lang==='ru'?RU:EN,h='';
    L.forEach(function(r){h+='<div class="vr">'+r.split('').map(function(c){var v=caps&&isNaN(c)?c.toUpperCase():c;return '<button data-k="'+c+'">'+esc(v)+'</button>'}).join('')+'</div>'});
    h+='<div class="vr"><button class="w2 sm'+(caps?' on':'')+'" data-a="caps">⇧</button><button class="w2 sm" data-a="lang">'+(lang==='ru'?'RU → EN':'EN → RU')+'</button><button class="w4" data-a="sp">пробел</button><button class="w2" data-a="bs">⌫</button></div>'
      +'<div class="vr"><button class="w2 sm" data-a="cancel">Отмена</button><button class="w2 sm" data-a="clr">Очистить</button><button class="w4 ok" data-a="ok">Готово</button></div>';
    box.querySelector('.vkr').innerHTML=h;
  }
  function onKey(e){
    if(!box)return;
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(false);return}
    if(e.key==='Enter'){e.preventDefault();e.stopPropagation();close(true);return}
    if(e.key==='Backspace'){e.preventDefault();e.stopPropagation();back();return}
    if(e.key&&e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();e.stopPropagation();if(txt.length<max)put(txt+e.key)}
  }
  function open(inp){
    if(box||!inp||inp.readOnly||inp.disabled)return;
    tgt=inp;orig=inp.value||'';txt=orig;max=+inp.maxLength>0?+inp.maxLength:24;caps=!txt;
    box=document.createElement('div');box.id='vkb';
    box.innerHTML='<div class="vk"><div class="vt"><b></b><i>'+esc(inp.placeholder||'')+'</i></div><div class="vkr"></div></div>';
    document.body.appendChild(box);box.querySelector('.vt b').textContent=txt;rows();
    box.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('button');if(!b)return;
      if(b.dataset.k!=null){type(b.dataset.k);return}
      var a=b.dataset.a;
      if(a==='bs')back();else if(a==='sp'){if(txt&&txt.slice(-1)!==' ')type(' ')}
      else if(a==='caps'){caps=!caps;rows()}
      else if(a==='lang'){lang=lang==='ru'?'en':'ru';rows()}
      else if(a==='clr'){put('');caps=true;rows()}
      else if(a==='cancel')close(false);
      else if(a==='ok')close(true);
    });
    document.addEventListener('keydown',onKey,true);
    try{inp.blur()}catch(e){}
    if(window.PAD&&PAD.goto){var k=box.querySelector('button[data-a=ok]')||box.querySelector('button');setTimeout(function(){PAD.goto(k)},30)} // курсор геймпада сразу на клавиатуру
  }
  document.addEventListener('click',function(e){var t=e.target;if(t&&t.tagName==='INPUT'&&(t.type==='text'||!t.type)&&!t.readOnly)open(t)},true);
  window.GL_VKB={open:open,close:close};
})();
