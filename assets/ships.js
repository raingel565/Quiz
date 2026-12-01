/* Каталог кораблей «Гранд Лайн». Единый для основной игры, дуэли, гонки и заплыва.
   Числа в таблице — потолок корабля (мощность, уклонение, скорость снаряда, прочность).
   В основной игре корабль покупают на 0-м этапе и добирают до потолка тремя улучшениями;
   в мини-играх выдаётся сразу потолок. */
(function(g){
var BASE=(typeof document!=='undefined'&&document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'')+'ships/';
var PCT=[.55,.70,.85,1];                       // доля от потолка на этапах 0..3
var SHIPS=[
 {id:'raid',  n:'Галеон Рейд',      pow:7,dod:3,kmh:750,hp:70,price:90,art:1},
 {id:'shark', n:'SharkMarine',      pow:4,dod:5,kmh:500,hp:40,price:35,art:1},
 {id:'renn',  n:'Роннисанс',        pow:4,dod:7,kmh:650,hp:40,price:60,art:null},
 {id:'neo',   n:'Неошторм',         pow:3,dod:8,kmh:650,hp:30,price:50,art:null},
 {id:'donat', n:'Донат',            pow:6,dod:3,kmh:550,hp:60,price:60,art:null},
 {id:'destr', n:'Destroyer',        pow:7,dod:3,kmh:550,hp:50,price:60,art:null},
 {id:'love',  n:'Lovegate',         pow:4,dod:7,kmh:650,hp:30,price:50,art:null},
 {id:'king',  n:'Любовь короля',    pow:4,dod:7,kmh:600,hp:40,price:55,art:null},
 {id:'wave',  n:'Летящий по волнам',pow:5,dod:8,kmh:650,hp:30,price:65,art:null}
];
function by(id){for(var i=0;i<SHIPS.length;i++)if(SHIPS[i].id===id)return SHIPS[i];return null}
function rnd(v,s){return Math.round(v/s)*s}
// параметры корабля на этапе lv (0..3); lv=3 или без lv — потолок
function at(id,lv){
  var s=by(id);if(!s)return null;
  lv=lv==null?3:Math.max(0,Math.min(3,lv|0));var k=PCT[lv];
  var o={id:s.id,n:s.n,lv:lv,price:s.price,art:s.art};
  o.pow=lv>=3?s.pow:Math.max(1,Math.round(s.pow*k));
  o.dod=lv>=3?s.dod:Math.max(1,Math.round(s.dod*k));
  o.kmh=lv>=3?s.kmh:Math.max(300,rnd(s.kmh*k,50));
  o.hp=lv>=3?s.hp:Math.max(10,rnd(s.hp*k,5));
  o.fly=Math.round(360000/o.kmh);            // время полёта снаряда, мс (внутреннее)
  return o}
g.GLSHIPS={list:SHIPS,img:function(id,k){return BASE+id+'_'+k+'.webp'},get:by,at:at,PCT:PCT,
  // с картинкой (доступны для выбора); остальные в списке показываются закрытыми
  ready:function(){return SHIPS.filter(function(s){return s.art})},
  // «ценность» для подсказок: сумма долей от максимума по всем 4 показателям
  rand:function(r){var a=this.ready();return a[Math.floor((r||Math.random)()*a.length)]}};
})(typeof window!=='undefined'?window:this);
