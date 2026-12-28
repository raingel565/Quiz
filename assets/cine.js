/* Кино-цвет и свечение (bloom) для сцен, собранных из слоёв страницы: гонка, заплыв, дуэль, палуба. В кооперативе — настоящая постобработка (см. post() в coopship).
   .cg-b: маленький холст, куда ~15 раз в секунду рисуются картинки, видео и холсты сцены; тёмное гасится умножением, остаток растянут, размыт и сложен экраном.
   .cg-g: тёплый свет сверху, холодные тени снизу, лёгкий контраст и виньетка.
   Откат: ?grade=0 / ?bloom=0 или localStorage grade=0 / bloom=0 (кнопка «Кино-эффекты» в настройках меняет оба). */
(function(){
  function on(k){try{var m=new RegExp('[?&]'+k+'=([01])').exec(location.search);return m?m[1]==='1':localStorage.getItem(k)!=='0'}catch(e){return true}}
  var touch=false;try{touch=matchMedia('(pointer:coarse)').matches}catch(e){}
  var css=document.createElement('style'),slow=0,off=false,BW=160;
  css.textContent='.cg-b,.cg-g{position:absolute;inset:0;pointer-events:none}'
   +'.cg-b{width:100%;height:100%;mix-blend-mode:screen;opacity:.5;filter:blur(9px)}'
   +'.cg-g{background:radial-gradient(ellipse at 50% 48%,rgba(0,0,0,0) 60%,rgba(2,6,14,.3) 100%),linear-gradient(rgba(255,170,92,.12),rgba(255,170,92,.05) 42%,rgba(24,120,150,.1) 62%,rgba(12,76,112,.16));-webkit-backdrop-filter:contrast(1.05) saturate(1.1);backdrop-filter:contrast(1.05) saturate(1.1)}';
  document.head.appendChild(css);
  function tick(n){requestAnimationFrame(tick);if(off||document.hidden||n-last<66)return;last=n;
    var b=document.querySelector('canvas.cg-b');if(!b)return;var p=b.parentNode,R=p.getBoundingClientRect();if(R.width<40)return;
    var t0=performance.now(),h=Math.max(20,Math.round(BW*R.height/R.width));if(b.width!==BW||b.height!==h){b.width=BW;b.height=h}
    var x=b.getContext('2d'),k=BW/R.width;x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,BW,h);
    var L=p.querySelectorAll('img,canvas,video');
    for(var i=0;i<L.length;i++){var e=L[i];if(e===b||e.classList.contains('rf')||e.classList.contains('refl'))continue;var r=e.getBoundingClientRect();if(r.width<R.width*.05||r.height<8||r.right<R.left||r.left>R.right||r.bottom<R.top||r.top>R.bottom)continue;
      var s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none'||+s.opacity<.05)continue;
      try{x.globalAlpha=+s.opacity;x.globalCompositeOperation=s.mixBlendMode==='screen'||s.mixBlendMode==='plus-lighter'?'screen':'source-over';x.drawImage(e,(r.left-R.left)*k,(r.top-R.top)*k,r.width*k,r.height*k)}catch(_){}}
    x.globalAlpha=1;x.globalCompositeOperation='multiply';x.drawImage(b,0,0);x.drawImage(b,0,0);
    slow=performance.now()-t0>7?slow+1:0;if(slow>40){off=true;b.style.display='none'} /* устройство не тянет — свечение выключается само */
  }
  var last=0;
  window.CINE={on:on,html:function(){return(on('bloom')&&!touch&&!off?'<canvas class="cg-b"></canvas>':'')+(on('grade')?'<div class="cg-g"></div>':'')},
    after:function(sel){var e=document.querySelector(sel);if(e)e.insertAdjacentHTML('afterend',this.html())}};
  var s=document.currentScript,a=s&&s.getAttribute('data-after');if(a)CINE.after(a);
  if(!touch)setTimeout(function(){requestAnimationFrame(tick)},1500);
})();
