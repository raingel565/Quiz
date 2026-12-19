/* Геймпад/клавиатура в меню мини-игр (интро, итог, брифинг): ←→↑↓ выбор, A — нажать, Y/Esc — назад, Start/Back — выход */
(function(){
  var PAD_LATE=/[?&]padlate=0/.test(location.search); // ?padlate=0 — откат: без защиты от случайного нажатия
  var P=['#brief','#res','#intro'];
  var st=document.createElement('style');
  st.textContent='.padf{outline:3px solid #6cf!important;outline-offset:3px;box-shadow:0 0 0 6px rgba(100,200,255,.25)!important}';
  (document.head||document.documentElement).appendChild(st);
  function vis(e){if(!e||e.disabled)return false;for(var n=e;n&&n.nodeType===1&&n!==document.documentElement;n=n.parentNode){var c=getComputedStyle(n);if(c.display==='none'||c.visibility==='hidden')return false}return true}
  function btns(){for(var i=0;i<P.length;i++){var p=document.querySelector(P[i]);if(p&&vis(p)){var b=[].slice.call(p.querySelectorAll('button')).filter(vis);if(b.length)return b}}return null}
  var f=0,last=null,shownAt=0;
  function mark(b){b.forEach(function(x,j){x.classList.toggle('padf',j===f)})}
  setInterval(function(){var b=btns();if(!b){if(last){last.forEach(function(x){x.classList.remove('padf')});last=null}return}
    if(!last||last[0]!==b[0]||last.length!==b.length){f=0;shownAt=performance.now()}last=b;if(f>=b.length)f=0;mark(b)},150);
  function exitGame(panel){
    var q=document.querySelector('#qx1,#qx2');
    var qv=[].slice.call(document.querySelectorAll('#qx1,#qx2')).filter(vis)[0];
    if(qv){qv.click();return}
    var x=document.getElementById('qxx');
    if(x){x.click();x.click();return}
    if(!panel)return;
    try{parent.postMessage({t:'race-exit'},'*')}catch(e){}
  }
  addEventListener('message',function(e){
    var d=e.data;if(!d||d.t!=='pad')return;
    var b=btns();
    if(d.quit&&!b){var x=document.getElementById('qxx');if(x){e.stopImmediatePropagation();x.click();x.click()}return}
    if(!b)return;
    if(d.nav||d.fire||d.start||d.ok||d.back||d.quit||d.laser)e.stopImmediatePropagation();else return;
    if(d.nav){var s=(d.nav==='l'||d.nav==='u')?-1:1;f=(f+s+b.length)%b.length;mark(b)}
    else if(d.fire||d.start||d.ok){if(!PAD_LATE&&performance.now()-shownAt<1000)return;(b[Math.min(f,b.length-1)]).click()}
    else if(d.back||d.quit||d.laser){exitGame(true)}
  },true);
})();
