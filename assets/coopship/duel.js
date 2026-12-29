/* Морская дуэль на одного: сцена кооператива (море, корабли, взрывы), один игрок рулит и стреляет сам.
   Стик/палец — КУДА плыть (относительно экрана), камера держит соперника, батарея (нос, борта, корма) выбирается по тому, каким боком к нему стоишь.
   Борт — залп из трёх ядер, нос и корма — одно тяжёлое. Попадание в корму больнее. Адрес: index.html?duel=1&…те же параметры, что у shipbattle.html.
   Итог: postMessage {gl:'ship',win,lz,hp} — как у прежней дуэли. Все числа — в DC. Откат на прежнюю дуэль: ?duel2=0 или localStorage duel2=0 в игре. */
export const DC={
  time:90,                 // длительность боя, с
  R:96,                   // радиус зоны боя
  start:41,                // от центра до кораблей на старте
  arc:{bow:36,side:56},    // сектор обстрела, градусы в каждую сторону (вместе закрывают весь круг)
  cd:{side:3.4,end:2.4},   // перезарядка борта и носа/кормы, с
  dmg:{side:3.2,end:6},    // урон одного ядра (умножается на мощность корабля)
  pace:.4,                // общий множитель урона: меньше — бой длиннее
  zone:{bow:.85,mid:1,stern:1.5}, // множитель по месту попадания
  // насколько поднять корабль над водой, чтобы волна не ходила по палубе (палубы у моделей на разной высоте)
  lift:{base:.8,raid:.6,shark:.5,renn:.35,neo:.9,donat:1.15,destr:.75,love:1.35,king:.8,wave:.75,hunt:.35,dozor:.55},
  crest:.45,               // и какую долю гребня волны под корпусом добавлять к высоте
  laser:30,lzCd:3,         // урон лазера, пауза между лазерами
  assist:.85,              // сколько упреждения берёт на себя прицел (1 — всё)
  aim:{yaw:16,pit:3.2,back:1.6}, // насколько можно сместить прицел, градусы; через сколько секунд он возвращается
  v:[17,.95],turn:[.72,.065],    // скорость и поворот: основа + за единицу уклонения корабля
  ball:[62,.052],          // скорость ядра: основа + за км/ч
  ram:{me:2.2,foe:3},      // урон от тарана
  cam:{wide:[25,12.5,7],tall:[30,17,0],rate:1.8}, // камера: назад, вверх, вбок (чтобы мачты не закрывали врага); предел поворота, рад/с
  // соперник по сложности: разброс, перезарядка, дистанция, упреждение, доля поворота и скорости, пауза перед первым залпом
  ai:[{err:6.5,rl:1.75,rng:60,lead:.3,turn:.7,v:.62,wait:4},{err:4.2,rl:1.4,rng:53,lead:.6,turn:.85,v:.76,wait:3},{err:2.7,rl:1.15,rng:47,lead:.85,turn:.95,v:.88,wait:2.4},{err:2,rl:1.1,rng:42,lead:1,turn:1.05,v:.96,wait:1.8}]
};
const BOSSES=[{n:'Солдат Рубежа',man:1,pow:1,hp:.5,kmh:400,rew:5},{n:'Капитан Рубежа',man:2,pow:2,hp:.7,kmh:480,rew:10},{n:'Страж Рубежа',man:3,pow:3,hp:1,kmh:560,rew:15},{n:'Гончая Рубежа',man:5,pow:5,hp:1.3,kmh:640,rew:25}];
const D2R=Math.PI/180,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pm=p=>.7+p*.15;
const BASE=[Math.PI/2,0,-Math.PI/2,Math.PI],LIM=[DC.arc.side,DC.arc.bow,DC.arc.side,DC.arc.bow].map(x=>x*D2R),SIDE=i=>i===0||i===2;

export function duel(C){
  const{T,CFG,G,Q,$,ship,sc,cam,EN,TG,OB,BALLS,FX,keys}=C,GL=window.GLSHIPS;
  const lv3=k=>clamp(+Q.get(k)||0,0,3)|0,MINI=Q.get('mini')==='1',FIN=+Q.get('fin')||0,FLAG=+Q.get('flag')||0;
  const LV=clamp(+Q.get('boss')||0,0,3)|0,B0=BOSSES[LV],bk=clamp(+Q.get('bk')||1,.3,1),AI=DC.ai[LV];
  const sid=C.SHIP,my=GL&&GL.atLv(sid,Q.get('pw')!=null?{pow:lv3('pw'),spd:lv3('sp'),dod:lv3('dd')}:{pow:3,spd:3,dod:3})||{n:'Корабль',pow:3,dod:3,kmh:500,hp:35};
  const hpMax=+Q.get('hp')||my.hp,cur=clamp(+Q.get('cur')||0,0,hpMax)||hpMax;
  const es=Q.get('es'),eShip=es&&GL&&GL.get(es)&&window.COOP_SM[es]?es:'dozor';
  let F0={n:B0.n,pow:B0.pow,dod:B0.man,kmh:B0.kmh,hp:Math.max(10,Math.round(hpMax*B0.hp*bk)),dk:bk};
  if(es&&eShip===es){const c=GL.atLv(es,{pow:lv3('epw'),spd:lv3('esp'),dod:lv3('edd')});F0={n:(Q.get('en')||B0.n).slice(0,18),pow:c.pow,dod:c.dod,kmh:c.kmh,hp:Math.max(1,+Q.get('ehp')||c.hp),dk:1}}
  const LZ0=Math.max(0,+Q.get('lz')||0);let LZN=LZ0,lzT=0;
  const PK=DC.pace*clamp((hpMax+F0.hp)/100,.5,1.25); // слабые корабли бьют друг друга мягче, чтобы бой не кончался с двух залпов
  const v3=()=>new T.Vector3();
  const me={ship:true,ai:null,rl:[0,0,0,0],kmh:my.kmh,pow:my.pow,dk:1,v:DC.v[0]+my.dod*DC.v[1],turn:DC.turn[0]+my.dod*DC.turn[1]};
  CFG.vMax=me.v;CFG.turn=me.turn;CFG.enemyLen=CFG.shipLen;CFG.accel=9;CFG.drift=1.5;CFG.ram.dmgP=0;CFG.ram.dmgE=0;CFG.hp=hpMax;
  G.hp=cur;G.maxhp=hpMax;
  let foe=null,state='load',time=DC.time,camY=0,offA=0,offP=0,idle=9,ts=1,sink=0,esink=0,m=1,endT=0,tNow=0,res=null,lastHp=cur;const Qf=[];
  C.BOOM.kinds.smk={fire:0,smoke:.55,spark:0,debris:0,flash:0,ring:0,splash:0};

  const ROCKS=[];
  /* ── арена: скалы-укрытия и буи по границе ── */
  let sd=(+Q.get('seed')||Math.floor(Math.random()*1e6))+7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<5;i++)rnd();
  {const P=[],n=6;let g=0;while(P.length<n&&g++<300){const a=rnd()*6.283,r=16+rnd()*62,x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x)<15||Math.hypot(x,z+DC.start)<27||Math.hypot(x,z-DC.start)<27||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<30))continue;P.push([x,z])}
    P.forEach((p,i)=>{const R0=5+rnd()*3.6;C.mkRock(p[0],p[1],R0,3+i*7);
      // из валуна — скала: широкая у воды, ступенчатая и острая кверху
      const o=OB[OB.length-1],a=o.m.geometry.attributes.position,k1=rnd()*6,tw=1.5+rnd()*.7;for(let j=0;j<a.count;j++){let x=a.getX(j),y=a.getY(j),z=a.getZ(j);const t=clamp(y/R0*.5+.5,0,1),an=Math.atan2(z,x),rg=1+.16*Math.sin(an*5+k1+y*.5)+.09*Math.sin(an*11+k1*2-y),st=(Math.sin(y*2.6+an*2+k1)*.5)*.09,w=(1.22-.92*Math.pow(t,1.25)+st)*rg;a.setXYZ(j,x*w,y*tw+(t>.6?(t-.6)*R0*.7*Math.sin(an*3+k1):0),z*w)}
      o.m.geometry.computeVertexNormals();o.m.rotation.x=o.m.rotation.z=0;o.m.position.y=R0*.1;ROCKS.push(o)})}
  const NB=44,buoys=new T.InstancedMesh(new T.CylinderGeometry(.5,.95,2.6,10),new T.MeshStandardMaterial({color:0xd8443c,emissive:0x5a0e08,roughness:.5}),NB),bm=new T.Matrix4();buoys.frustumCulled=false;sc.add(buoys);
  function buoyStep(){for(let i=0;i<NB;i++){const a=i/NB*6.283,x=Math.sin(a)*(DC.R+7),z=Math.cos(a)*(DC.R+7);bm.makeTranslation(x,C.waveH(x,z)*.8+.6,z);buoys.setMatrixAt(i,bm)}buoys.instanceMatrix.needsUpdate=true}

  /* ── расстановка ── */
  Object.assign(ship,{x:-9,z:-DC.start,h:.55});camY=0;
  C.loadModel(eShip).then(M=>{if(!M){fail();return}
    const g=new T.Group(),mdl=M.wrap.clone(true);mdl.position.y=M.off;g.add(mdl);sc.add(g);
    const e={g,x:9,z:DC.start,h:Math.PI+.55,vx:0,vz:0,sp:0,om:0,hw:M.hw,L:CFG.enemyLen,hp:F0.hp,max:F0.hp,rl:[AI.wait,AI.wait,AI.wait,AI.wait],gun:{m:1,a:[0,0,0,0],p:[4,4,4,4]},
      key:eShip,kmh:F0.kmh,pow:F0.pow,dk:F0.dk,v:(DC.v[0]+F0.dod*DC.v[1])*AI.v,turn:(DC.turn[0]+F0.dod*DC.turn[1])*AI.turn,ai:AI,orb:Math.random()<.5?1:-1,orbT:6};
    e.sph=()=>[-.32,0,.32].map(k=>({c:e.g.localToWorld(new T.Vector3(0,2,e.L*k)),r:e.L*.2}));
    e.hit=(d,p)=>{if(state!=='fight')return;const z=zoneOf(e,p),q=d*z.k;e.hp=Math.max(0,e.hp-q);C.boom(p,2.6,'hit',new T.Vector3(p.x-e.x,1.5,p.z-e.z));const K=C.kick(e,p,e.h,1.3);e.kr=(e.kr||0)-K.r;e.kp=(e.kp||0)-K.p;num('−'+Math.max(1,Math.round(q))+(z.n?' '+z.n:''),p,z.n?'#ffd27a':'#fff');if(e.hp<=0)finish(true)};
    e.center=o=>o.set(e.x,2,e.z);foe=e;EN.push(e);TG.push(e);place(e,0);state='brief';brief()});
  function fail(){try{parent.postMessage({gl:'duel2-fail'},'*')}catch(e){}}
  const zoneOf=(o,p)=>{const f=((p.x-o.x)*Math.sin(o.h)+(p.z-o.z)*Math.cos(o.h))/(o.L||CFG.shipLen);return f<-.27?{k:DC.zone.stern,n:'корма'}:f>.3?{k:DC.zone.bow}:{k:DC.zone.mid}};
  // высота корабля: средняя вода + посадка + часть гребня
  function ride(o,k){if(!C.sea)return DC.lift[k]||.5;const fx=Math.sin(o.h),fz=Math.cos(o.h),L=CFG.shipLen,H=(p,q)=>C.sea.height(o.x+fx*p+fz*q,o.z+fz*p-fx*q);let s=0,t=-9;for(const[p,q]of[[0,0],[L*.3,0],[-L*.3,0],[0,L*.13],[0,-L*.13],[L*.18,L*.1],[L*.18,-L*.1],[-L*.18,L*.1],[-L*.18,-L*.1]]){const h=H(p,q);s+=h/9;t=Math.max(t,h)}
    const want=(DC.lift[k]||.5)+(t-s)*DC.crest;o._lf=o._lf==null?want:o._lf+(want-o._lf)*.12;return o._lf}
  function place(e,dt){const r=C.sea?C.rideWave(e,e.x,e.z,e.h,e.L,dt):null;const q=Math.exp(-dt*3.2);e.kr=(e.kr||0)*q;e.kp=(e.kp||0)*q;
    e.g.position.set(e.x,(r?r.y:C.waveH(e.x,e.z)*.8)+ride(e,e.key)-esink*7,e.z);e.g.rotation.set(e.kp+(r?r.p:0)-esink*.5,e.h,-e.om*.2+e.kr+(r?r.r:0)+(1-e.hp/e.max)*.09+esink*.7,'YXZ');e.g.updateMatrixWorld(true)}

  /* ── пушки ── */
  const vb=o=>DC.ball[0]+o.kmh*DC.ball[1],pos=o=>o.ship?ship:o;
  // курс и возвышение на цель с упреждением lead (0…1)
  function solve(o,t,lead){const a=pos(o),b=pos(t),V=vb(o);let tf=Math.hypot(b.x-a.x,b.z-a.z)/V,x=b.x,z=b.z;for(let i=0;i<3;i++){x=b.x+((b.vx||0)*lead-(a.vx||0))*tf;z=b.z+((b.vz||0)*lead-(a.vz||0))*tf;tf=Math.hypot(x-a.x,z-a.z)/V}
    const d=Math.hypot(x-a.x,z-a.z);return{yaw:Math.atan2(x-a.x,z-a.z),pit:.5*Math.asin(Math.min(1,d*CFG.grav/(V*V))),d,tf}}
  const need=(o,i,yaw)=>wrap(yaw-pos(o).h-BASE[i]);
  function pick(o,yaw,cur){let b=-1,bv=1e9;for(let i=0;i<4;i++){const n=Math.abs(need(o,i,yaw));if(n>LIM[i])continue;const v=n/LIM[i]+(o.rl[i]>0?1+o.rl[i]:0)-(i===cur?.15:0)-(SIDE(i)?.25:0);if(v<bv){bv=v;b=i}}return b}
  const dirOf=(yaw,p)=>new T.Vector3(Math.sin(yaw)*Math.cos(p),Math.sin(p),Math.cos(yaw)*Math.cos(p));
  function muzzle(o,i,k){const s=pos(o),L=CFG.shipLen,hw=s.hw||L*.16,y=2.2,lp=i===1?[0,y,L*.46]:i===3?[0,y,-L*.46]:[(i===0?1:-1)*hw*.92,y,L*(.02+k*.2)],g=o.ship?ship.g:o.g;return g.localToWorld(v3().set(lp[0],lp[1],lp[2]))}
  const BG=new T.SphereGeometry(.62,12,9),BM=new T.MeshStandardMaterial({color:0x20232a,emissive:0x2a6a90,emissiveIntensity:.9,roughness:.4,metalness:.5}),BE=new T.MeshStandardMaterial({color:0x4a1210,emissive:0xd0301a,emissiveIntensity:1.1,roughness:.5});
  function shot(o,i,k,yaw,pit){const p=muzzle(o,i,k),d=dirOf(yaw,pit),s=pos(o),mm=new T.Mesh(BG,o.ship?BM:BE);p.addScaledVector(d,1.3);mm.position.copy(p);sc.add(mm);
    if(o.ship)G.stat.shots++;BALLS.push({m:mm,v:d.clone().multiplyScalar(vb(o)).add(new T.Vector3(s.vx||0,0,s.vz||0)),t:0,dmg:(SIDE(i)?DC.dmg.side:DC.dmg.end)*pm(o.pow)*o.dk*PK,team:o.ship?'p':'e'});C.boom(p,1.25,'muzzle',d);C.snd('sfx_cannon.mp3',o.ship?.45:.25)}
  function volley(o,i,yaw,pit,err){const e=()=>(Math.random()+Math.random()-1)*err*D2R,E=e(),P=e()*.12;
    if(SIDE(i))[-1,0,1].forEach((k,j)=>Qf.push({t:tNow+j*.07,f:()=>shot(o,i,k,yaw+E+(Math.random()-.5)*.012,pit+P)}));else shot(o,i,0,yaw+E,pit+P);
    o.rl[i]=(SIDE(i)?DC.cd.side:DC.cd.end)*(o.ai?o.ai.rl*(1+Math.random()*.2):1);
    const s=pos(o),K=SIDE(i)?.05:.02;if(o.ship)ship.roll+=(i===0?1:i===2?-1:0)*K;else o.kr=(o.kr||0)+(i===0?1:i===2?-1:0)*K}
  // лазер стоит на носу: бьёт, только когда соперник впереди; иначе карта не тратится
  const lzYaw=()=>solve(me,foe,0).yaw+offA*D2R,lzSee=()=>!!foe&&Math.abs(need(me,1,lzYaw()))<=LIM[1];
  function laser(yaw){const o=muzzle(me,1,0),d=dirOf(yaw,Math.atan2(2+foe.g.position.y-o.y,Math.hypot(foe.x-o.x,foe.z-o.z))),len=C.rayCut(o,d,260);let tb=-1;foe.sph().forEach(sp=>{const t=C.rayT(o,d,len,sp);if(t>=0&&(tb<0||t<tb))tb=t});G.stat.shots++;
    const lf=C.laserFx(o,d,tb>=0?tb:len,'p');if(lf){sc.add(lf.m);FX.push({m:lf.m,t:0,d:.5,k:'lz',lz:lf.upd,cl:()=>lf.mats.forEach(x=>x.dispose())})}C.boom(o.clone().addScaledVector(d,1.5),1.6,'muzzle',d);C.snd('sfx_laser.mp3',.6);
    if(tb>=0){foe.hit(DC.laser*pm(me.pow)*.8*PK,o.clone().addScaledVector(d,tb));G.stat.hits++}}

  /* ── мысли бота: куда плыть, когда стрелять ── */
  function clear(a,b){const o=v3().set(a.x,2.2,a.z),d=v3().set(b.x-a.x,0,b.z-a.z),L=d.length();d.normalize();return C.rayCut(o,d,L)>=L-1}
  function think(o,t,dt){const A=o.ai,a=pos(o),b=pos(t),dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz),psi=Math.atan2(dx,dz);
    o.orbT-=dt;if(o.orbT<=0){o.orbT=5+Math.random()*6;if(Math.random()<.45)o.orb=-o.orb}
    // держим дистанцию и подставляем борт; далеко — идём навстречу под углом
    const ang=clamp(90+(A.rng-d)*1.3,28,140)*D2R;let want=psi+o.orb*ang,v=1;
    const cur=Math.hypot(a.x,a.z);if(cur>DC.R-26){const c=Math.atan2(-a.x,-a.z),k=clamp((cur-(DC.R-26))/22,0,1);want=a.h+wrap(want-a.h);want+=wrap(c-want)*k;if(k>.6&&Math.abs(wrap(want-c))<.5)o.orb=wrap(want-psi)>0?1:-1}
    let av=0;for(const r of OB){const rx=r.pos.x-a.x,rz=r.pos.z-a.z,f=rx*Math.sin(want)+rz*Math.cos(want),s=rx*Math.cos(want)-rz*Math.sin(want),R=r.r+11;if(f>-4&&f<34+r.r&&Math.abs(s)<R){const k=(1-Math.abs(s)/R)*(1-Math.max(0,f)/(36+r.r))*2.2;if(k>Math.abs(av))av=(s>0?-1:1)*k}}
    want+=av;if(Math.abs(av)>.9)v=.6;
    const S=solve(o,t,A.lead),i=pick(o,S.yaw,-1);if(i>=0&&o.rl[i]<=0&&S.d<125&&(o.see=(o.see||0)+dt)>.25&&clear(a,b)){o.see=0;volley(o,i,S.yaw,S.pit,A.err);if(!o.ship)mark(S)}
    return{want,v}}
  // красный круг там, куда упадёт вражеский залп
  const RG=new T.RingGeometry(.82,1,40).rotateX(-Math.PI/2);
  function mark(S){const mm=new T.Mesh(RG,new T.MeshBasicMaterial({color:0xff4a34,transparent:true,opacity:.8,depthWrite:false,side:T.DoubleSide})),x=foe.x+Math.sin(S.yaw)*S.d+foe.vx*S.tf,z=foe.z+Math.cos(S.yaw)*S.d+foe.vz*S.tf;mm.position.set(x,C.waveH(x,z)*.8+.7,z);mm.scale.setScalar(7);sc.add(mm);FX.push({m:mm,t:0,d:Math.max(.5,S.tf+.15),k:'mark'})}
  function steer(o,want,v,dt){const df=wrap(want-o.h);o.om+=(clamp(df*1.9,-1,1)*o.turn*(.35+.65*Math.min(1,Math.abs(o.sp)/(o.v*.45)))-o.om)*Math.min(1,dt*3);o.h+=o.om*dt;
    const vT=o.v*v;o.sp+=clamp(vT-o.sp,-12*dt,8*dt);const k=Math.min(1,CFG.drift*dt);o.vx+=(Math.sin(o.h)*o.sp-o.vx)*k;o.vz+=(Math.cos(o.h)*o.sp-o.vz)*k;o.x+=o.vx*dt;o.z+=o.vz*dt;
    if(o.kx){o.x+=o.kx*dt;o.z+=o.kz*dt;const q=Math.exp(-dt*1.8);o.kx*=q;o.kz*=q}
    for(const r of OB)for(const kk of[.4,0,-.4]){const fx=Math.sin(o.h)*o.L*kk,fz=Math.cos(o.h)*o.L*kk,ex=o.x+fx-r.pos.x,ez=o.z+fz-r.pos.z,d=Math.hypot(ex,ez),mn=r.r+o.L*.2;if(d<mn&&d>.01){o.x+=ex/d*(mn-d);o.z+=ez/d*(mn-d);o.sp*=1-1.5*dt}}}
  function border(o,dt){const d=Math.hypot(o.x,o.z);if(d<=DC.R)return false;const k=(d-DC.R)*2.2*dt;o.vx-=o.x/d*k*4;o.vz-=o.z/d*k*4;if(d>DC.R+5){o.x*=(DC.R+5)/d;o.z*=(DC.R+5)/d}return true}

  /* ── ввод ── */
  const IN={x:0,y:0,ax:0,ay:0,fire:0,laser:0},TS={x:0,y:0,dx:0,dy:0,fire:0,laser:0};
  function padIdx(){try{const P=parent;if(P!==window&&P.PADTURN&&P.PAD){const t=P.PADTURN(),q=t>=0?P.PAD.map[t]:null;if(q!=null)return q}}catch(e){}return null}
  function pads(){const only=padIdx();if(only==='kb')return[];let l=[];try{l=[...navigator.getGamepads()].filter(Boolean)}catch(e){}return only==null?l:l.filter(p=>p.index===only)}
  let PADON=false;
  function input(){let x=TS.x,y=TS.y,ax=0,ay=0,f=TS.fire,l=TS.laser;TS.laser=0;if(TS.fire===2)TS.fire=0;
    for(const p of pads()){const b=i=>p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.4),dz=v=>Math.abs(v||0)>.16?v:0;x+=dz(p.axes[0]);y-=dz(p.axes[1]);if(b(14))x=-1;if(b(15))x=1;if(b(12))y=1;if(b(13))y=-1;ax+=dz(p.axes[2]);ay-=dz(p.axes[3]);if(b(7)||b(0)||b(5))f=1;if(b(6)||b(2)||b(1)||b(4))l=1;if(b(0)||b(7)||x||y)PADON=true}
    if(keys.KeyA||keys.ArrowLeft)x-=1;if(keys.KeyD||keys.ArrowRight)x+=1;if(keys.KeyW||keys.ArrowUp)y+=1;if(keys.KeyS||keys.ArrowDown)y-=1;if(keys.KeyJ)ax-=1;if(keys.KeyL)ax+=1;if(keys.KeyI)ay+=1;if(keys.KeyK)ay-=1;if(keys.Space)f=1;if(keys.KeyE||keys.KeyN)l=1;
    const n=Math.hypot(x,y);if(n>1){x/=n;y/=n}Object.assign(IN,{x,y,ax,ay,fire:f,laser:l})}
  let lzHeld=0,aimS=null;
  /* ── шаг игрока: вызывается вместо Рулевого и Канонира ── */
  function helm(dt){
    tNow+=dt;for(let i=Qf.length-1;i>=0;i--)if(Qf[i].t<=tNow){const q=Qf.splice(i,1)[0];if(state==='fight')q.f()}
    input();me.rl=me.rl.map(x=>Math.max(0,x-dt));lzT=Math.max(0,lzT-dt);
    if(state!=='fight'||!foe){ship.steer=0;ship.lever=state==='end'?0:.12;return}
    let want=ship.h,v=0;
    if(me.ai){const q=think(me,foe,dt);want=q.want;v=q.v*me.ai.v}
    else{v=Math.hypot(IN.x,IN.y);if(v>.12)want=camY+Math.atan2(-IN.x,IN.y);else v=0}
    const df=wrap(want-ship.h);ship.steer=v?clamp(-df*2.1-ship.om*.25,-1,1):0;ship.lever+=((v?v*(Math.abs(df)>1.9?.6:1):0)-ship.lever)*Math.min(1,dt*3);
    // прицел: сам держится на сопернике, стик или палец смещает
    if(!me.ai){if(IN.ax||IN.ay||TS.dx||TS.dy)idle=0;else idle+=dt;offA=clamp(offA-IN.ax*26*dt-TS.dx*.075,-DC.aim.yaw,DC.aim.yaw);offP=clamp(offP+IN.ay*4.5*dt-TS.dy*.014,-DC.aim.pit,DC.aim.pit);TS.dx=TS.dy=0;if(idle>DC.aim.back){const k=Math.exp(-dt*3);offA*=k;offP*=k}
      aimS=solve(me,foe,DC.assist);const yaw=aimS.yaw+offA*D2R,pit=Math.max(-.06,aimS.pit+offP*D2R),i=pick(me,yaw,m);if(i>=0)m=i;aimS.fy=yaw;aimS.fp=pit;
      if(IN.fire&&me.rl[m]<=0&&i>=0)volley(me,m,yaw,pit,.5);
      if(IN.laser&&!lzHeld&&LZN>0&&lzT<=0){if(lzSee()){LZN--;lzT=DC.lzCd;wT=0;laser(lzYaw())}else say('Лазер на носу: развернитесь к врагу носом')}lzHeld=IN.laser}
  }
  /* ── шаг соперника и боя: вместо updEnemies ── */
  function rival(dt){G.flash=Math.max(0,G.flash-dt*2.2);if(!foe)return;
    foe.rl=foe.rl.map(x=>Math.max(0,x-dt));
    if(state==='fight'){const q=think(foe,me,dt);steer(foe,q.want,q.v,dt);border(foe,dt);const out=border(ship,dt);warn(out);
      time-=dt;if(time<=0){time=0;finish(G.hp>foe.hp,true)}}
    else steer(foe,foe.h,state==='end'?0:.12,dt);
    if(state==='end'){if(res&&!res.time){if(res.win)esink=Math.min(1,esink+dt*.42);else sink=Math.min(1,sink+dt*.42)}endT+=dt;if(endT>(res&&res.time?.7:2.1)&&!res.shown)showRes()}
    place(foe,dt);buoyStep();
    [[ship,G.hp/G.maxhp],[foe,foe.hp/foe.max]].forEach(([o,k])=>{if(k>.45)return;o._sm=(o._sm||0)-dt;if(o._sm<=0){o._sm=.16+k*.7;C.boom(new T.Vector3(o.x+(Math.random()-.5)*4,5.5,o.z+(Math.random()-.5)*4),1.5,'smk',new T.Vector3(0,1,0))}})}
  // урон по игроку (вместо hurt)
  function hurt(d,p){if(state!=='fight')return;const z=zoneOf(ship,p),q=d*z.k;G.hp=Math.max(0,G.hp-q);G.flash=Math.min(1,.3+q*.07);C.SHK.v=Math.max(C.SHK.v,.35);C.boom(p,3,'hit',new T.Vector3(p.x-ship.x,1.5,p.z-ship.z));const K=C.kick(ship,p,ship.h,1.2);ship.roll-=K.r;ship.pitch-=K.p;num('−'+Math.max(1,Math.round(q))+(z.n?' '+z.n:''),p,'#ff8a78');if(G.hp<=0)finish(false)}
  // таран: кто бьёт носом, получает меньше
  function ram(k,pt){if(state!=='fight')return;const f=o=>((pt.x-o.x)*Math.sin(o.h)+(pt.z-o.z)*Math.cos(o.h))/CFG.shipLen>.25?.5:1;hurt(DC.ram.me*k*f(ship)*PK*1.6,pt);if(state==='fight')foe.hit(DC.ram.foe*k*f(foe)*PK*1.6,pt)}
  function finish(win,byTime){if(state!=='fight')return;state='end';endT=0;res={win,time:!!byTime};if(!byTime){ts=.32;setTimeout(()=>ts=1,1700);const o=win?foe:ship;C.boom(new T.Vector3(o.x,3,o.z),9,'big');C.boom(new T.Vector3(o.x+2,5,o.z-2),6,'big');C.SHK.v=1}}

  /* ── камера ── */
  const lk=v3();let ck=0;
  function camera(dt,wy){const W=innerWidth/innerHeight,c=W<1?DC.cam.tall:DC.cam.wide;let back=c[0],up=c[1],sd=c[2],fx=0,fz=1,far=20;
    if(foe){const dx=foe.x-ship.x,dz=foe.z-ship.z,d=Math.hypot(dx,dz);if(d>6){const df=wrap(Math.atan2(dx,dz)-camY),r=DC.cam.rate*dt*(state==='fight'?1:.6);camY+=clamp(df*Math.min(1,dt*3.2),-r,r)}far=clamp(d*.4,10,30);back+=clamp(d-60,0,60)*.08}
    if(state==='end'&&res&&res.shown)camY+=dt*.12;
    fx=Math.sin(camY);fz=Math.cos(camY);cam.fov=W<1?62:54;const bx=-fz*sd,bz=fx*sd;cam.position.set(ship.x-fx*back+bx,up+wy*.4,ship.z-fz*back+bz);lk.set(ship.x+fx*far+bx*.55,W<1?1.5:3.5,ship.z+fz*far+bz*.55);cam.lookAt(lk);
    // скала между камерой и кораблём не закрывает вид
    ROCKS.forEach(o=>{const dx=o.pos.x-cam.position.x,dz=o.pos.z-cam.position.z,f=dx*fx+dz*fz,s=Math.abs(dx*fz-dz*fx);o.m.visible=!(f>-o.r*1.6&&f<back-2&&s<o.r*1.5+3)})}

  /* ── экран ── */
  const css=document.createElement('style');css.textContent=`
  html,body{touch-action:none;overscroll-behavior:none}#hm,#gn,#mid,#xh,#prog,#top,#join,#shl{display:none!important}#hit{width:100%!important;z-index:2}
  .dg{background:rgba(14,22,34,.5);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.12);color:#eaf2f8}
  #dT{position:fixed;left:max(10px,env(safe-area-inset-left));right:max(10px,env(safe-area-inset-right));top:max(8px,env(safe-area-inset-top));z-index:4;display:flex;gap:8px;align-items:center;justify-content:center;pointer-events:none}
  .dH{flex:1;max-width:340px;min-width:0;padding:6px 11px 7px;border-radius:12px;font:600 12px system-ui}.dH div{display:flex;justify-content:space-between;gap:6px}.dH span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dH b{white-space:nowrap;font-weight:600;color:#b9cde0;font-variant-numeric:tabular-nums}
  .dH p{height:5px;margin:6px 0 0;border-radius:3px;background:rgba(255,255,255,.13);overflow:hidden}.dH i{display:block;height:100%;border-radius:3px;background:#5fd6a4;transition:width .25s}.dH.f i{background:#ff7a5c}
  #dC{padding:7px 11px;border-radius:99px;font:700 13px system-ui;font-variant-numeric:tabular-nums}#dC.r{color:#ff8a78}
  #pzo{top:auto!important;bottom:max(12px,env(safe-area-inset-bottom));left:max(12px,env(safe-area-inset-left));right:auto!important}
  .dB{position:fixed;z-index:5;border-radius:50%;padding:0;font:700 12px system-ui;letter-spacing:.03em;touch-action:none;display:none;overflow:hidden}.dB i{position:absolute;left:0;bottom:0;width:100%;background:rgba(255,255,255,.2);pointer-events:none}.dB span{position:relative}
  body.tc .dB{display:block}#dF{right:22px;bottom:26px;width:88px;height:88px;border-color:rgba(255,180,84,.8);color:#ffc77d}#dL{right:122px;bottom:30px;width:58px;height:58px;border-color:rgba(82,190,233,.8);color:#8fd8f5}#dL.off{opacity:.4}#dL.rdy{background:rgba(82,190,233,.38);color:#fff}#dZ.rdy{color:#fff;border-color:rgba(82,190,233,.9)}
  #dJ{position:fixed;z-index:4;width:116px;height:116px;margin:-58px;border-radius:50%;border:1.5px solid rgba(255,255,255,.3);background:rgba(255,255,255,.05);display:none;pointer-events:none}#dJ i{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px;border-radius:50%;background:rgba(255,255,255,.5)}
  #dG{position:fixed;left:50%;bottom:16px;width:92px;height:92px;margin-left:-46px;z-index:4;pointer-events:none}body.tc #dG{left:78px;bottom:auto;top:78px;margin-left:-66px}#dG canvas{position:static;width:92px;height:92px}
  #dZ{position:fixed;left:50%;bottom:52px;margin-left:58px;z-index:4;padding:4px 10px;border-radius:99px;font:600 12px system-ui;color:#8fd8f5;pointer-events:none;white-space:nowrap}body.tc #dZ{display:none}
  #dA{position:fixed;left:0;top:0;width:40px;height:40px;margin:-20px;z-index:3;pointer-events:none}#dA svg{display:block;width:40px;height:40px}
  .dN{position:fixed;z-index:4;pointer-events:none;font:700 17px system-ui;text-shadow:0 1px 5px rgba(0,0,0,.7);transform:translate(-50%,-50%);animation:dn 1.1s ease-out forwards;white-space:nowrap}@keyframes dn{0%{opacity:0;margin-top:6px}15%{opacity:1}100%{opacity:0;margin-top:-44px}}
  #dW{position:fixed;left:50%;top:76px;transform:translateX(-50%);z-index:4;padding:5px 12px;border-radius:99px;font:600 12px system-ui;color:#ffd27a;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap}
  body.tc #dW{top:168px}
  #brief,#res{position:fixed;inset:0;z-index:7;display:none;align-items:center;justify-content:center;background:rgba(6,12,22,.38)}.dP{width:min(360px,calc(100vw - 32px));padding:18px 18px 16px;border-radius:18px;text-align:center}.dP small{display:block;font:600 11px system-ui;letter-spacing:.09em;color:#8da0b4}.dP h2{margin:6px 0 8px;font:700 21px/1.15 system-ui}.dP p{margin:0 0 10px;font:500 13px/1.42 system-ui;color:#c3d3e2}.dP ul{margin:0 0 14px;padding:0;list-style:none;text-align:left;font:500 13px/1.4 system-ui;color:#dbe6f0}.dP li{padding:5px 0;border-top:1px solid rgba(255,255,255,.08)}.dP li b{color:#fff;font-weight:600}
  .dP button{width:100%;padding:11px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:#eaf2f8;font:600 14px system-ui;margin-top:7px}.dP button.go{background:#2f86c4;border-color:#4ea3df}.dP button.on{outline:2px solid #9ad4f7;outline-offset:2px}
  #dD{position:fixed;inset:0;z-index:3;touch-action:none}`;document.head.appendChild(css);
  const mk=h=>{const d=document.createElement('div');d.innerHTML=h.trim();const e=d.firstElementChild;document.body.appendChild(e);return e},esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const zone=mk('<div id="dD"></div>');mk('<div id="dLd" class="dg" style="position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:6;padding:9px 16px;border-radius:99px;font:600 13px system-ui">Корабли выходят в море…</div>');mk('<div id="dT"><div class="dH dg"><div><span>'+esc(my.n)+'</span><b id="dh1"></b></div><p><i id="db1"></i></p></div><div id="dC" class="dg">'+Math.floor(DC.time/60)+':'+String(DC.time%60).padStart(2,'0')+'</div><div class="dH f dg"><div><span>'+esc(F0.n)+'</span><b id="dh2"></b></div><p><i id="db2"></i></p></div></div>');
  const bF=mk('<button class="dB dg" id="dF"><i></i><span>ОГОНЬ</span></button>'),bL=mk('<button class="dB dg" id="dL"><i></i><span id="dLn">ЛАЗЕР</span></button>'),joy=mk('<div id="dJ"><i></i></div>');mk('<div id="dG"><canvas width="184" height="184"></canvas></div>');mk('<div id="dZ" class="dg"></div>');
  const cross=mk('<div id="dA"><svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="13" stroke="rgba(0,0,0,.35)" stroke-width="4"/><circle cx="20" cy="20" r="13" stroke="rgba(255,255,255,.35)" stroke-width="2"/><circle id="dAr" cx="20" cy="20" r="13" stroke="#fff" stroke-width="2.4" stroke-dasharray="82 82" transform="rotate(-90 20 20)"/><circle cx="20" cy="20" r="2" fill="#fff"/></svg></div>');
  mk('<div id="dW" class="dg">Граница боя: течение сносит назад</div>');const wEl=$('dW');let wT=0;function say(t,s=1.8){wEl.textContent=t;wT=s;wEl.style.opacity=1}
  function warn(on){if(on&&wT<=0)say('Граница боя: течение сносит назад',1.2);wEl.style.opacity=wT>0?1:0}
  const pv=v3();function toScr(p){pv.copy(p).project(cam);return pv.z<1?[(pv.x*.5+.5)*innerWidth,(.5-pv.y*.5)*innerHeight]:null}
  function num(t,p,c){if(DUEL.quiet)return;const s=toScr(p.clone().setY(p.y+3));if(!s)return;const e=document.createElement('div');e.className='dN';e.textContent=t;e.style.cssText='left:'+clamp(s[0]+(Math.random()-.5)*26,30,innerWidth-30)+'px;top:'+s[1]+'px;color:'+c;document.body.appendChild(e);setTimeout(()=>e.remove(),1150)}
  // траектория: точки от борта до места падения
  const TN=16,tg=new T.BufferGeometry(),ta=new Float32Array(TN*3);tg.setAttribute('position',new T.BufferAttribute(ta,3));const traj=new T.Points(tg,new T.PointsMaterial({color:0xffffff,size:4*Math.min(2,devicePixelRatio),sizeAttenuation:false,transparent:true,opacity:.5,depthWrite:false}));traj.frustumCulled=false;traj.layers.set(1);sc.add(traj);
  function drawTraj(){const on=state==='fight'&&aimS;traj.visible=!!on;cross.style.display=on?'block':'none';if(!on)return;const p=muzzle(me,m,0),d=dirOf(aimS.fy,aimS.fp).multiplyScalar(vb(me));d.x+=ship.vx;d.z+=ship.vz;const hit=v3(),T1=Math.max(.12,2*d.y/CFG.grav); /* до высоты борта соперника, а не до воды */
    for(let i=0;i<TN;i++){const t=T1*(i+1)/TN;ta[i*3]=p.x+d.x*t;ta[i*3+1]=p.y+d.y*t-.5*CFG.grav*t*t;ta[i*3+2]=p.z+d.z*t}tg.attributes.position.needsUpdate=true;const rl=me.rl[m]>0;traj.material.opacity=rl?.16:.55;
    const s=toScr(hit.set(ta[TN*3-3],ta[TN*3-2],ta[TN*3-1]));if(s)cross.style.transform='translate('+s[0].toFixed(1)+'px,'+s[1].toFixed(1)+'px)';const q=1-me.rl[m]/(SIDE(m)?DC.cd.side:DC.cd.end);$('dAr').setAttribute('stroke-dasharray',(82*clamp(q,0,1)).toFixed(1)+' 82');$('dAr').setAttribute('stroke',rl?'#ffb454':'#fff')}
  // схема корабля: четыре батареи и направление на соперника
  const gc=document.querySelector('#dG canvas').getContext('2d');
  function diagram(){const c=gc;c.clearRect(0,0,184,184);if(!foe||state!=='fight')return;c.save();c.translate(92,92);const rot=-wrap(ship.h-camY);c.rotate(rot);
    const sa=[-Math.PI/2,0,Math.PI/2,Math.PI];for(let i=0;i<4;i++){const a=sa[i]-Math.PI/2,L=LIM[i]*.9,cd=SIDE(i)?DC.cd.side:DC.cd.end,q=clamp(1-me.rl[i]/cd,0,1);c.lineWidth=i===m?15:10;c.strokeStyle='rgba(10,18,30,.45)';c.beginPath();c.arc(0,0,70,a-L,a+L);c.stroke();c.strokeStyle=q<1?'rgba(255,180,84,.75)':i===m?'#7fd4fa':'rgba(235,244,252,.5)';c.beginPath();c.arc(0,0,70,a-L,a-L+2*L*q);c.stroke();
      if(i===1&&LZN>0){c.lineWidth=4;c.strokeStyle=lzT<=0?'#52bee9':'rgba(82,190,233,.35)';c.beginPath();c.arc(0,0,84,a-L,a+L);c.stroke()}}
    c.fillStyle='rgba(235,244,252,.85)';c.beginPath();c.moveTo(0,-38);c.quadraticCurveTo(16,-14,12,30);c.lineTo(-12,30);c.quadraticCurveTo(-16,-14,0,-38);c.fill();c.restore();
    const b=-wrap(Math.atan2(foe.x-ship.x,foe.z-ship.z)-camY);c.save();c.translate(92,92);c.rotate(b);c.fillStyle='#ff7a5c';c.beginPath();c.moveTo(0,-54);c.lineTo(-8,-41);c.lineTo(8,-41);c.fill();c.restore()}
  function hud(dt){wT-=dt;if(wT<=0)wEl.style.opacity=0;$('dh1').textContent=Math.ceil(G.hp)+' / '+hpMax;$('db1').style.width=G.hp/hpMax*100+'%';if(foe){$('dh2').textContent=Math.ceil(foe.hp)+' / '+foe.max;$('db2').style.width=foe.hp/foe.max*100+'%'}
    const t=Math.ceil(time);$('dC').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');$('dC').classList.toggle('r',t<=15);
    bF.firstElementChild.style.height=clamp(me.rl[m]/(SIDE(m)?DC.cd.side:DC.cd.end),0,1)*100+'%';bL.firstElementChild.style.height=lzT/DC.lzCd*100+'%';$('dLn').textContent='ЛАЗЕР '+LZN;const see=state==='fight'&&LZN>0&&lzSee();bL.classList.toggle('off',!see);bL.classList.toggle('rdy',see&&lzT<=0);$('dZ').classList.toggle('rdy',see&&lzT<=0);bL.style.display=LZ0?'':'none';$('dZ').style.display=LZ0&&state==='fight'&&!document.body.classList.contains('tc')?'':'none';$('dZ').textContent='Лазер × '+LZN+(!LZN?'':lzT>0?' · '+Math.ceil(lzT)+' с':see?' · готов':' · с носа');
    document.body.classList.toggle('tc',C.TOUCH||(!PADON&&Q.get('pad')!=='1'));$('pzo').style.display=state==='fight'?'':'none';drawTraj();diagram();menuPad()}
  // касания: левая часть — куда плыть, правая — сместить прицел (в том числе ведя палец с кнопки «Огонь»)
  let j=null,r=null;const JR=46;
  zone.addEventListener('pointerdown',e=>{try{zone.setPointerCapture(e.pointerId)}catch(_){}if(e.clientX<innerWidth*.52&&!j){j={id:e.pointerId,x:e.clientX,y:e.clientY};joy.style.cssText='display:block;left:'+j.x+'px;top:'+j.y+'px'}else if(!r)r={id:e.pointerId,x:e.clientX,y:e.clientY};e.preventDefault()});
  const mv=e=>{if(j&&e.pointerId===j.id){let x=e.clientX-j.x,y=e.clientY-j.y,n=Math.hypot(x,y);if(n>JR){x*=JR/n;y*=JR/n}TS.x=x/JR;TS.y=-y/JR;joy.firstElementChild.style.transform='translate('+x+'px,'+y+'px)'}else if(r&&e.pointerId===r.id){TS.dx+=e.clientX-r.x;TS.dy+=e.clientY-r.y;r.x=e.clientX;r.y=e.clientY}};
  const up=e=>{if(j&&e.pointerId===j.id){j=null;TS.x=TS.y=0;joy.style.display='none';joy.firstElementChild.style.transform=''}if(r&&e.pointerId===r.id){r=null;if(TS.fire===1)TS.fire=0}};
  zone.addEventListener('pointermove',mv);['pointerup','pointercancel'].forEach(n=>zone.addEventListener(n,up));
  bF.addEventListener('pointerdown',e=>{TS.fire=1;try{bF.setPointerCapture(e.pointerId)}catch(_){}r={id:e.pointerId,x:e.clientX,y:e.clientY};e.preventDefault()});bF.addEventListener('pointermove',mv);const fu=e=>{TS.fire=TS.fire?2:0;if(r&&r.id===e.pointerId)r=null};bF.addEventListener('pointerup',fu);bF.addEventListener('pointercancel',fu);
  bL.addEventListener('pointerdown',e=>{TS.laser=1;e.preventDefault()});

  /* ── окна: перед боем и итог; геймпад: A — выбрать, вверх/вниз ── */
  let mi=0,mp={},mT=0;
  const box=()=>['brief','res'].map(i=>$(i)).find(e=>e&&e.style.display==='flex');
  function menuPad(){const b=box();if(!b){mT=performance.now();return}const l=[...b.querySelectorAll('button')];mi=clamp(mi,0,l.length-1);const show=PADON||pads().length;l.forEach((x,i)=>x.classList.toggle('on',!!show&&i===mi));
    pads().forEach(p=>{const q=mp[p.index]||(mp[p.index]={a:1}),B=i=>!!(p.buttons[i]&&p.buttons[i].pressed),y=p.axes[1]||0,c={a:B(0),u:B(12)||y<-.6,d:B(13)||y>.6};if(c.u&&!q.u)mi--;if(c.d&&!q.d)mi++;mi=clamp(mi,0,l.length-1);if(c.a&&!q.a&&performance.now()-mT>700)l[mi].click();mp[p.index]=c})}
  addEventListener('keydown',e=>{const b=box();if(b&&!e.repeat&&(e.code==='Enter'||e.code==='Space')&&performance.now()-mT>500){b.querySelector('button').click();e.preventDefault()}});
  const REW=Q.get('rew')!=null?+Q.get('rew')||0:B0.rew,GUARD=!MINI&&!FIN&&!es&&!REW; // испытание хранителя: без награды и тюрьмы
  const TAIL=w=>MINI||es||GUARD?'':FIN?(w?'':' Корабль разбит: нужен ремонт.'):w?' Награда +'+REW+' токенов.'+(FLAG?' Флаг остаётся.':''):' Тюрьма на 2 хода.'+(FLAG?' Флаг сгорел.':'');
  function brief(){$('dLd').remove();const tch=C.TOUCH,rule='Бой идёт '+DC.time+' секунд. Побеждает тот, кто потопит соперника или сохранит больше прочности.';
    const L=tch?[['Левый палец','куда плыть'],['«Огонь»','стреляет ближайшей к врагу батареей; ведите палец, чтобы сместить прицел'],['Лазер','стоит на носу: враг должен быть впереди']]:PADON||Q.get('pad')==='1'||pads().length?[['Левый стик','куда плыть'],['RT или A','огонь · правый стик смещает прицел'],['LT или X','лазер, он на носу: враг должен быть впереди']]:[['WASD','куда плыть'],['Пробел','огонь · IJKL смещают прицел'],['E','лазер, он на носу: враг должен быть впереди']];
    if(!LZ0){const k=L.findIndex(l=>/лазер/i.test(l[0]+l[1]));if(k>=0)L.splice(k,1)}
    L.push(['Борт','залп из трёх ядер, нос и корма бьют одним'],['Корма врага','урон в полтора раза больше'],['Скалы','закрывают от ядер']);
    mk('<div id="brief"><div class="dP dg"><small>'+(MINI?'МОРСКАЯ ДУЭЛЬ':FIN?'ПОСЛЕДНЕЕ ИСПЫТАНИЕ · '+FIN+' ИЗ 3':es?'МОРСКАЯ ДУЭЛЬ':GUARD?'ИСПЫТАНИЕ ХРАНИТЕЛЯ':'ОПЕРАЦИЯ «РУБЕЖ»')+'</small><h2>'+esc(F0.n)+'</h2><p>'+rule+(FIN?' Прочность между боями не восстанавливается.':MINI||es||GUARD?'':' Победа: +'+REW+' токенов. Поражение: тюрьма на 2 хода'+(FLAG?' и сгоревший флаг.':'.'))+'</p><ul>'+L.map(l=>'<li><b>'+l[0]+'</b> — '+l[1]+'</li>').join('')+'</ul><button class="go" id="bGo">В бой</button><button id="bGive">'+(MINI?'Выйти':'Сдаться')+'</button></div></div>');
    $('brief').style.display='flex';$('bGo').onclick=()=>{$('brief').style.display='none';go()};$('bGive').onclick=()=>{$('brief').style.display='none';give()}}
  function go(){state='fight';time=DC.time;mT=performance.now()}
  function give(){if(MINI){try{parent.postMessage({gl:'ship-exit'},'*')}catch(e){}if(parent===window)history.back();return}res={win:false,time:true,give:true,shown:true};state='end';out()}
  function out(){try{parent.postMessage({gl:'ship',win:!!(res&&res.win),lz:LZ0-LZN,hp:Math.max(0,Math.ceil(G.hp))},'*')}catch(e){}if(parent===window)location.reload()}
  function showRes(){res.shown=true;const w=res.win,st=G.stat,acc=st.shots?Math.round(st.hits/st.shots*100):0;
    const why=res.time?'Время вышло: у вас '+Math.ceil(G.hp)+', у соперника '+Math.ceil(foe.hp)+'.':w?F0.n+': корабль потоплен.':'Ваш корабль потоплен.';
    mk('<div id="res"><div class="dP dg"><small>'+(w?'ПОБЕДА':'ПОРАЖЕНИЕ')+'</small><h2 style="color:'+(w?'#7be0b0':'#ff9a88')+'">'+(w?'Море за вами':'Бой проигран')+'</h2><p>'+esc(why)+esc(TAIL(w))+(res.time?'':' Прочность: '+Math.ceil(G.hp)+' из '+hpMax+'.')+' Точность: '+acc+'%.</p><button class="go" id="rb">Дальше</button></div></div>');$('res').style.display='flex';mi=0;$('rb').onclick=()=>{$('rb').disabled=true;out()}}
  {const b=document.querySelector('.pzb[data-a="restart"]'),h=document.querySelector('.pzb[data-a="home"]'),x=document.querySelector('.pzb[data-a="exit"]');b.remove();h.remove();x.textContent=MINI?'Выйти':'Сдаться'}

  const DUEL={quiet:false,helm,rival,hurt,ram,camera,hud,give,get ts(){return ts},get dy(){return ride(ship,sid)-sink*7},get sink(){return sink},get state(){return state},get foe(){return foe},me,IN,TS,go,get time(){return time},set time(v){time=v},get m(){return m},DC,finish,get res(){return res},
    // проверка баланса: бой двух ботов без картинки, k — сложность бота за игрока
    sim(k,step){DUEL.quiet=true;me.ai=Object.assign({},DC.ai[k]);me.orb=1;me.orbT=5;$('brief').style.display='none';go();let n=0;while(state==='fight'&&n++<6000)step(1/30);return{win:res&&res.win,t:DC.time-time,hp:G.hp,fhp:foe.hp,hits:G.stat.hits,shots:G.stat.shots}}};
  return DUEL;
}
