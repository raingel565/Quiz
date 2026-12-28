/* Каталог кораблей «Бездна». Единый для основной игры, дуэли, гонки и заплыва.
   Числа в таблице — потолок корабля (мощность, уклонение, скорость снаряда, прочность).
   В основной игре корабль покупают на 0-м этапе и добирают до потолка тремя улучшениями;
   в мини-играх выдаётся сразу потолок. */
(function(g){
var BASE=(typeof document!=='undefined'&&document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'')+'ships/';
var PCT=[.55,.70,.85,1];                       // доля от потолка на этапах 0..3
var SHIPS=[
 {id:'raid',  n:'Галеон Рейд',      pow:7,dod:3,kmh:550,hp:70,price:90,art:1},
 {id:'shark', n:'SharkMarine',      pow:4,dod:5,kmh:650,hp:40,price:35,art:1},
 {id:'renn',  n:'Роннисанс',        pow:4,dod:7,kmh:600,hp:50,price:60,art:1},
 {id:'neo',   n:'Неошторм',         pow:3,dod:8,kmh:650,hp:45,price:50,art:1},
 {id:'donat', n:'Донат',            pow:6,dod:3,kmh:550,hp:65,price:60,art:1},
 {id:'destr', n:'Destroyer',        lz:4,pow:7,dod:3,kmh:500,hp:65,price:60,art:1},
 {id:'love',  n:'Lovegate',         pow:4,dod:7,kmh:680,hp:40,price:50,art:1},
 {id:'king',  n:'Любовь короля',    pow:4,dod:7,kmh:670,hp:42,price:55,art:1},
 {id:'wave',  n:'Летящий по волнам',pow:5,dod:8,kmh:690,hp:40,price:65,art:1},
 // базовый корабль: все стартуют на нём; не продаётся и не выбирается в списках; 6 цветов игрока (img с 3-м аргументом)
 // корабль Белого Охотника (hunt): выдаётся ему со старта (этап 0), качается как у всех; не продаётся и в списках выбора не показывается
 {id:'hunt',  n:'Белый Охотник',    pow:6,dod:5,kmh:650,hp:45,price:70,art:1,base:1},
 {id:'dozor', n:'Корабль Рубежа',   pow:5,dod:4,kmh:670,hp:45,price:55,art:1,base:1},
 {id:'base',  n:'Базовый корабль',  pow:3,dod:3,kmh:500,hp:35,price:0,art:1,base:1}
];
function by(id){for(var i=0;i<SHIPS.length;i++)if(SHIPS[i].id===id)return SHIPS[i];return null}
function rnd(v,s){return Math.round(v/s)*s}
// параметры корабля на этапе lv (0..3); lv=3 или без lv — потолок
function at(id,lv){
  var s=by(id);if(!s)return null;
  lv=lv==null?3:Math.max(0,Math.min(3,lv|0));var k=PCT[lv];
  var o={id:s.id,n:s.n,lv:lv,price:s.price,art:s.art,base:s.base};
  o.pow=lv>=3?s.pow:Math.max(1,Math.round(s.pow*k));
  o.dod=lv>=3?s.dod:Math.max(1,Math.round(s.dod*k));
  o.kmh=lv>=3?s.kmh:Math.max(300,rnd(s.kmh*k,50));
  o.hp=lv>=3?s.hp:Math.max(10,rnd(s.hp*k,5));
  o.fly=Math.round(360000/o.kmh);            // время полёта снаряда, мс (внутреннее)
  return o}
// ступени по показателям отдельно: lv={pow,spd,dod}; прочность растёт сама — по среднему уровню трёх показателей
function hpLv(lv){return Math.floor((((lv&&lv.pow)|0)+((lv&&lv.spd)|0)+((lv&&lv.dod)|0))/3)}
function atLv(id,lv){
  var s=by(id);if(!s)return null;lv=lv||{pow:3,spd:3,dod:3};
  var p=at(id,lv.pow),d=at(id,lv.dod),v=at(id,lv.spd),h=at(id,hpLv(lv));
  return{id:s.id,n:s.n,pow:p.pow,dod:d.dod,kmh:v.kmh,fly:v.fly,hp:h.hp,price:s.price,art:s.art}}
// цена улучшения с ступени lv на lv+1: 11% / 17% / 22% цены корабля, кратно 5, не меньше 5
function upCost(id,lv){var s=by(id);if(!s)return 0;var k=[.11,.17,.22][lv|0]||.22;return Math.max(5,Math.round(s.price*k/5)*5)}
g.GLSHIPS={list:SHIPS,atLv:atLv,upCost:upCost,hpLv:hpLv,img:function(id,k,c){return BASE+id+'_'+k+(c==null?'.webp':c+'.webp?v=2')},get:by,at:at,PCT:PCT,
  // с картинкой (доступны для выбора); остальные в списке показываются закрытыми
  ready:function(){return SHIPS.filter(function(s){return s.art&&!s.base})},
  // «ценность» для подсказок: сумма долей от максимума по всем 4 показателям
  rand:function(r){var a=this.ready();return a[Math.floor((r||Math.random)()*a.length)]}};
})(typeof window!=='undefined'?window:this);
