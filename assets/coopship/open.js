/* Открытое море (бета): сцена кооператива (море, корабль, Рексус, Аспид) вместо палубы основной партии. Адрес: index.html?open=1&ship=…, живёт в iframe внутри игры.
   Правила считает игра (index.html, объект __OS): что где лежит, чей ход, сколько ОД. Здесь только плавание, острова на местах из карты мира, корабли соперников, погода и кнопка высадки.
   Чтобы поставить настоящую 3D-модель острова: положить GLB в assets/opensea/ и вписать в MODELS. */
export const OC={sc:2.4,v:40,accel:13,turn:1.0,isl:66,near:34,leave:62,riv:60,edge:120};
export const MODELS={/* base:'base.glb?v=1', event:'event.glb?v=1', … */};
const ART={fort:[900,594,.80],start:[720,418,.86],base:[720,354,.88],event:[720,430,.86,.8],market:[720,432,.86],battle:[720,335,.88],jail:[720,348,.88],dozor:[720,361,.88],pon:[720,440,.86,.7],port:[720,324,.90,1.1],fin:[761,1100,.97,1.5],fog:[720,424,.80],dock:[548,353,.72,.95],qloc:[560,499,.72,.8],portice:[1100,498,.9,1.1],portlava:[1100,672,.8,1.1],portgrav:[1100,666,.8,1.1]};
// цвет точки на карте моря
const DOT={fog:'#8fa3b5',base:'#7fd08a',start:'#5be08a',event:'#ffb054',market:'#c58bff',battle:'#ff6b5a',jail:'#8d99a8',dozor:'#5b9bff',port:'#ff5a4a',pon:'#ffd76a',dock:'#4fd6d0',qloc:'#e0a0ff',fort:'#7fe0d0',fin:'#ff7ad0'};
const LK={still:'sunset',storm:'storm',belt:'belt',aqua:'aqua',tarai:'tarai',buster:'buster'};
export const LOOKS2={
 sunset:{c:{hor:0xf2a878,mid:0xb87a80,top:0x3a4474,sunCol:0xffb468,cl:0xf0ab86,cd:0x54364f,fog:0xe0987a,deep:0x103052,shal:0x3b7490,hemS:0xffd2b0,hemG:0x44445c,sunL:0xffb878},n:{cover:.8,storm:0,amp:1,fogN:90,fogF:600,hemI:2.5,sunI:2.8,exp:1,rain:0,sx:.32,sy:.13,sz:.94,lx:-.4,ly:.55,lz:-.6}},
 belt:{c:{hor:0x9fb4b8,mid:0x8ba3a8,top:0x6d868c,sunCol:0xc8d8d8,cl:0xa9bcc0,cd:0x6f858b,fog:0x9db3b7,deep:0x173c46,shal:0x3b7076,hemS:0xcfe0e2,hemG:0x3a5258,sunL:0xd8e6e6},n:{cover:1,storm:.12,amp:.8,fogN:20,fogF:210,hemI:2,sunI:1.5,exp:1,rain:0,sx:.3,sy:.4,sz:.86,lx:.3,ly:.8,lz:-.4}},
 aqua:{c:{hor:0x8fb8c8,mid:0x47788f,top:0x1c3a50,sunCol:0xd0ecff,cl:0x8fb0c0,cd:0x27434f,fog:0x7ea6b6,deep:0x07324a,shal:0x23788c,hemS:0xc4e2ee,hemG:0x24465a,sunL:0xdaf0ff},n:{cover:.95,storm:.3,amp:1.4,fogN:80,fogF:470,hemI:1.8,sunI:2,exp:1.05,rain:0,sx:-.3,sy:.4,sz:.86,lx:-.4,ly:.7,lz:-.4}},
 tarai:{c:{hor:0xa9b8c8,mid:0x5f7288,top:0x26344a,sunCol:0xdce8f8,cl:0x9fb0c4,cd:0x2c3a50,fog:0x8fa1b4,deep:0x0b2a44,shal:0x2f6a84,hemS:0xc8d8ea,hemG:0x2c4056,sunL:0xe4eefc},n:{cover:1,storm:.45,amp:1.7,fogN:80,fogF:520,hemI:1.8,sunI:1.9,exp:1.05,rain:.4,sx:.2,sy:.35,sz:.9,lx:.3,ly:.7,lz:-.5}},
 buster:{c:{hor:0xe0885a,mid:0x7a5560,top:0x2b2c40,sunCol:0xffa060,cl:0xb07060,cd:0x332a38,fog:0xb87a60,deep:0x14283c,shal:0x3f6070,hemS:0xffc0a0,hemG:0x3a3444,sunL:0xffb080},n:{cover:1,storm:.2,amp:1.2,fogN:80,fogF:460,hemI:1.8,sunI:2.2,exp:.95,rain:0,sx:.3,sy:.12,sz:.94,lx:-.5,ly:.5,lz:-.6}}};
const TINT={sunset:[1.04,.90,.82],storm:[.50,.56,.66],belt:[.86,.93,.94],aqua:[.78,.90,.98],tarai:[.74,.82,.92],buster:[.96,.78,.70],day:[1,1,1]};
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export function open(X){
 const{T,CFG,G,Q,ship,sc,cam,OB,keys,sea,mkShoal,pbrMat,loadModel,setLook,look,snd,rideWave,GLTFLoader,TOUCH,NOISE,NZT,CU}=X;
 const HOST=(()=>{try{return parent!==window&&parent.__OS||null}catch(e){return null}})()||window.__OSFAKE;
 CFG.vMax=OC.v;CFG.accel=OC.accel;CFG.turn=OC.turn;
 const O={st:null,ver:-1,isl:{},riv:{},away:false,course:null,sea:null,pos:{},who:null,loc:null,wait:null,lock:0,tt:0};
 // ───── интерфейс
 const css=document.createElement('style');css.textContent=`#hm,#gn,#mid,#xh,#prog,#pzo,#tm,#join,#top{display:none!important}
 #tl{top:auto!important;height:210px;bottom:112px!important;right:12px!important;width:56px!important}#tk{right:12px!important;bottom:44px!important;width:56px!important;height:56px!important;font-size:11px!important}#tz{top:24%!important}
 .oslb{position:fixed;left:0;top:0;z-index:2;pointer-events:none;text-align:center;font:600 11px/1.25 system-ui;color:#f2f7fb;text-shadow:0 1px 3px #000,0 0 8px rgba(0,0,0,.6);white-space:nowrap;will-change:transform}
 .oslb small{display:block;font:500 10px system-ui;opacity:.85}.oslb i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:4px;vertical-align:1px}
 #osm{position:fixed;left:10px;top:10px;z-index:5;border-radius:12px;background:rgba(10,18,30,.5);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);touch-action:manipulation}
 #osi{position:fixed;right:10px;top:10px;z-index:5;display:flex;flex-direction:column;gap:4px;align-items:flex-end;font:600 11px system-ui;color:#eaf2f8;pointer-events:none}#osi span{padding:5px 9px;border-radius:99px;background:rgba(10,18,30,.5);border:1px solid rgba(255,255,255,.12)}
 #osb{position:fixed;left:50%;bottom:44px;transform:translateX(-50%);z-index:6;display:flex;flex-direction:column;gap:6px;align-items:center;width:max-content;max-width:66%}
 #osb button{padding:10px 16px;border-radius:14px;border:1px solid rgba(150,215,255,.55);background:rgba(30,110,170,.78);color:#fff;font:650 13px/1.25 system-ui;box-shadow:0 4px 16px rgba(0,0,0,.35)}#osb{flex-flow:row wrap!important;justify-content:center}#osb button{white-space:nowrap}#osb button.d:not(.s){white-space:normal}#osb button.s{padding:9px 12px}#osb button.r{background:rgba(170,50,42,.82);border-color:rgba(255,160,140,.6)}#osb button.d{background:rgba(20,30,44,.72);border-color:rgba(255,255,255,.2);color:#c3d0dc}
 #osb p{margin:0;padding:6px 11px;border-radius:11px;background:rgba(10,18,30,.58);color:#dbe7f1;font:500 12px/1.3 system-ui;text-align:center}
 #osc{position:fixed;left:50%;top:92px;z-index:4;transform:translateX(-50%);font:600 11px system-ui;color:#ffe08a;text-shadow:0 1px 3px #000;pointer-events:none;text-align:center}#osc b{display:block;font-size:22px;line-height:1}
 #ost{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:7;pointer-events:none;font:700 17px system-ui;color:#fff;text-shadow:0 2px 12px #000;opacity:0;transition:opacity .35s;text-align:center;width:80%}`;document.head.appendChild(css);
 const el=(id,t='div')=>{const e=document.createElement(t);e.id=id;document.body.appendChild(e);return e};
 const mapC=el('osm','canvas'),inf=el('osi'),box=el('osb'),crs=el('osc'),msg=el('ost');let big=false,msgT=0;const say=(t,s=2.4)=>{msg.textContent=t;msg.style.opacity=1;clearTimeout(msgT);msgT=setTimeout(()=>msg.style.opacity=0,s*1000)};
 // ───── координаты: север вверху карты = +Z, восток = −X
 const wx=n=>-(n-O.st.box[0]-O.st.box[2]/2)*OC.sc,wz=n=>-(n-O.st.box[1]-O.st.box[3]/2)*OC.sc;
 // ───── острова
 const TX={},ld=new T.TextureLoader(),tex=a=>TX[a]||(TX[a]=(()=>{const t=ld.load(HOST.art(a));t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t})()),GL={};
 const beach=(r,seed,dark)=>{const A=44,B=9,P=[],I=[];for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){const a=i/A*6.28318,k=j/B,w=1+.07*Math.sin(a*3+seed)+.05*Math.sin(a*5-seed*2),R=r*k*w;P.push(Math.cos(a)*R,1.35-k*k*3.1+.18*Math.sin(R*.7+a*4),Math.sin(a)*R*.86);if(j<B&&i<A){const q=j*(A+1)+i;I.push(q,q+1,q+A+1,q+1,q+A+2,q+A+1)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();if(g.attributes.normal.getY((A+1)*3)<0){for(let i=0;i<I.length;i+=3){const q=I[i];I[i]=I[i+1];I[i+1]=q}g.setIndex(I);g.computeVertexNormals()}
  const m=pbrMat(new T.MeshStandardMaterial({roughness:1}),{s:.12,b:.8,mode:0});if(dark)m.color.setRGB(.34,.36,.38);else m.color.setRGB(1.25,.98,.66);return new T.Mesh(g,m)};
 function mkIsl(d){const g=new T.Group(),A=ART[d.a]||ART.base,W=OC.isl*(A[3]||1),r=W*.40,seed=(d.n||1)*1.7;g.position.set(wx(d.x),0,wz(d.y));sc.add(g);
  const o={d,g,r,W,a:d.a,obs:{pos:g.position,r:r*.92,m:null},x:g.position.x,z:g.position.z,sh:null};OB.push(o.obs);
  const L=document.createElement('div');L.className='oslb';document.body.appendChild(L);o.L=L;skin(o);if(d.a!=='fin'){g.add(beach(r*1.12,seed,/jail|port|dock|qloc|fort|dozor/.test(d.a)));o.sh=mkShoal(o.x,o.z,r*.95,seed)}return o}
 function skin(o){const d=o.d,A=ART[d.a]||ART.base,W=OC.isl*(A[3]||1),H=W*A[1]/A[0];if(o.pic){o.g.remove(o.pic);o.pic=null}o.a=d.a;o.H=H;
  const file=MODELS[d.a];if(file){(GL[file]||(GL[file]=new Promise(res=>new GLTFLoader().load('../opensea/'+file,q=>res(q.scene),undefined,()=>res(null))))).then(m=>{if(!m){bill(o,A,W,H);return}if(o.a!==d.a||o.dead)return;const c=m.clone(true),b=new T.Box3().setFromObject(c),s=b.getSize(new T.Vector3()),e=b.getCenter(new T.Vector3()),k=W*1.12/Math.max(s.x,s.z),w=new T.Group();c.position.sub(e);w.add(c);w.scale.setScalar(k);w.position.y=s.y*k/2-s.y*k*.06;w.rotation.y=(d.n||1)*1.1;o.g.add(w);o.pic=w;o.bill=false;o.H=s.y*k});return}
  bill(o,A,W,H)}
 function bill(o,A,W,H){const m=new T.Mesh(new T.PlaneGeometry(W,H).translate(0,H*(A[2]-.5),0),new T.MeshBasicMaterial({map:tex(o.a),transparent:true,alphaTest:.06,side:T.DoubleSide}));m.position.y=.6;m.renderOrder=1;o.g.add(m);o.pic=m;o.bill=true}
 function drop(o){o.dead=true;sc.remove(o.g);if(o.sh)sc.remove(o.sh);o.L.remove();const i=OB.indexOf(o.obs);if(i>=0)OB.splice(i,1)}
 // ───── столб воды (Длань Морей)
 const col=(()=>{const g=new T.CylinderGeometry(1,1,1,40,30,true).translate(0,.5,0),m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:{value:0},NZ:{value:NZT},c:CU.hor},vertexShader:'uniform float t;varying vec2 u;varying float f;void main(){u=uv;vec3 p=position;float h=p.y,r=mix(17.,62.,pow(h,1.8))*(1.+.10*sin(h*9.-t*2.)+.05*sin(atan(p.x,p.z)*3.+t*3.));p=vec3(p.x*r+sin(h*4.+t*.7)*9.*h,h*270.,p.z*r+cos(h*3.+t*.6)*9.*h);vec4 q=modelMatrix*vec4(p,1.);vec3 n=normalize(vec3(position.x,0.,position.z));f=abs(dot(n,normalize(cameraPosition-q.xyz)));gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:'uniform float t;uniform vec3 c;varying vec2 u;varying float f;'+NOISE+'void main(){vec2 p=vec2(u.x*14.+u.y*7.-t*1.4,u.y*7.-t*1.7);float n=ns(p)*.55+ns(p*2.7+3.)*.3+ns(vec2(u.x*70.,u.y*5.-t*3.))*.15;vec3 k=mix(vec3(.20,.34,.44),vec3(.88,.95,1.),smoothstep(.35,.8,n));gl_FragColor=vec4(mix(k,c,.25+u.y*.35),(.35+.65*n)*smoothstep(.0,.45,f)*smoothstep(1.,.7,u.y)*.92);}'}));m.frustumCulled=false;m.visible=false;m.renderOrder=2;sc.add(m);return m})();
 // ───── соперники
 function rivals(){const seen={};for(const q of O.st.riv){seen[q.i]=1;let r=O.riv[q.i];if(!r){const L=document.createElement('div');L.className='oslb';document.body.appendChild(L);r=O.riv[q.i]={i:q.i,g:new T.Group(),L,x:null,z:0,h:0,sp:0,ph:q.i*2,om:0,key:null};sc.add(r.g)}
   if(r.key!==q.key){r.key=q.key;loadModel(q.key).then(m=>m||loadModel('base')).then(m=>{if(!m||r.key!==q.key)return;r.g.clear();const w=m.wrap.clone(true);w.position.y=m.off;r.g.add(w)})}
   r.q=q;const h=O.isl[q.loc];r.home=h||null;if(r.x==null&&h){r.x=h.x+Math.sin(r.ph)*(h.r+30);r.z=h.z+Math.cos(r.ph)*(h.r+30)}
   r.L.innerHTML='<i style="background:'+q.col+'"></i>'+q.name.replace(/</g,'&lt;')}
  for(const i in O.riv)if(!seen[i]){sc.remove(O.riv[i].g);O.riv[i].L.remove();delete O.riv[i]}}
 function rivStep(dt){for(const i in O.riv){const r=O.riv[i],h=r.home;r.g.visible=!!h&&r.x!=null&&Math.hypot(r.x-ship.x,r.z-ship.z)<700;if(!h||r.x==null)continue;const R=h.r+34,dx=h.x-r.x,dz=h.z-r.z,d=Math.hypot(dx,dz)||1;let want,v;
   if(d>R+60){want=Math.atan2(dx,dz);v=46;for(const k in O.isl){const o=O.isl[k];if(o===h)continue;const ax=o.x-r.x,az=o.z-r.z,q=Math.hypot(ax,az);if(q<o.r+55&&Math.abs(wrap(Math.atan2(ax,az)-want))<1.1){want+=(wrap(Math.atan2(ax,az)-want)>0?-1:1)*1.2}}}
   else{want=Math.atan2(dx,dz)+Math.PI/2-cl((d-R)/30,-1,1)*.9;v=6}
   r.om=cl(wrap(want-r.h)*1.5,-.7,.7);r.h+=r.om*dt;r.sp+=(v-r.sp)*Math.min(1,dt*.9);r.x+=Math.sin(r.h)*r.sp*dt;r.z+=Math.cos(r.h)*r.sp*dt;
   for(const k in O.isl){const o=O.isl[k],ax=r.x-o.x,az=r.z-o.z,q=Math.hypot(ax,az),m=o.r+9;if(q<m&&q>.1){r.x=o.x+ax/q*m;r.z=o.z+az/q*m}}
   {const ax=r.x-ship.x,az=r.z-ship.z,q=Math.hypot(ax,az);if(q<13&&q>.1){r.x=ship.x+ax/q*13;r.z=ship.z+az/q*13;if(ship.spd>12){ship.sp*=.6;ship.vx*=.6;ship.vz*=.6}}}
   const e=sea?rideWave(r,r.x,r.z,r.h,CFG.enemyLen,dt):{y:0,p:0,r:0};r.g.position.set(r.x,e.y,r.z);r.g.rotation.set(e.p,r.h,-r.om*.2+e.r,'YXZ')}}
 // ───── Рексус и Аспид встают туда, где они на карте
 function beasts(){const s=O.st,Rx=X.rex(),A=X.asp();
  if(Rx){const h=s.zun&&{x:wx(s.zun.x),z:wz(s.zun.y)};Rx.holder.visible=!!h;Rx.r=h?Rx.k*.45:-99;const ob=OB.find(o=>o.m===Rx.holder);if(ob)ob.r=Rx.r;if(h&&(!Rx.hm||Rx.hm.x!==h.x||Rx.hm.z!==h.z||Rx.sea!==O.sea)){Rx.hm=h;Rx.sea=O.sea;Rx.holder.position.set(h.x,0,h.z);Rx.tx=null}O.rex=h?Rx:null}
  if(A){const h=s.asp&&O.isl[s.asp];A.a.g.visible=!!h;if(h){const C=CFG.asp;C.near=170;if(A.hm!==s.asp+O.sea){A.hm=s.asp+O.sea;C.r=h.r+30;C.x=h.x;C.z=h.z;A.cx=h.x;A.cz=h.z;A.x=h.x+C.r;A.z=h.z;A.d=0;A.h=0;A.tr=[];for(let i=0;i<180;i++){const g=-i/C.r;A.tr.push([C.x+Math.cos(g)*C.r,C.z+Math.sin(g)*C.r])}}}else{A.hm=null;for(const o of A.ob)o.pos.set(0,-50,0)}O.asp=h?A:null}}
 // ───── состояние из игры
 function place(loc){const o=O.isl[loc],h=loc==='Z'&&O.st.zun?{x:wx(O.st.zun.x),z:wz(O.st.zun.y),r:60}:o;if(!h)return;const a=Math.atan2(-h.x,-h.z)+.5;ship.x=h.x+Math.sin(a)*(h.r+22);ship.z=h.z+Math.cos(a)*(h.r+22);ship.h=wrap(a+Math.PI-.75);ship.sp=ship.vx=ship.vz=ship.om=0;ship.lever=0;X.ts.lever=0;X.recam()}
 function sync(){const v=HOST.ver();if(v===O.ver)return;O.ver=v;const s=HOST.state();if(!s)return;const s0=O.st;O.st=s;
  const seaCh=O.sea!==s.sea||O.key!==s.key;if(seaCh){for(const k in O.isl)drop(O.isl[k]);O.isl={};for(const i in O.riv)O.riv[i].x=null;O.sea=s.sea;O.key=s.key;O.course=null}
  const seen={};for(const d of s.isl){seen[d.id]=1;const o=O.isl[d.id];if(!o)O.isl[d.id]=mkIsl(d);else{o.d=d;if(o.a!==d.a)skin(o)}}for(const k in O.isl)if(!seen[k]){drop(O.isl[k]);delete O.isl[k]}
  for(const k in O.isl){const o=O.isl[k],d=o.d;o.L.innerHTML=(d.fc?'<i style="background:'+d.fc+'"></i>':'')+d.t+(d.s?'<small style="color:'+(d.c||'#cfe')+'">'+d.s+'</small>':'')}
  rivals();beasts();
  if(O.who!==s.me.i){if(O.who!=null)O.pos[O.who]={x:ship.x,z:ship.z,h:ship.h,sea:s0&&s0.sea,loc:O.loc};O.who=s.me.i;const p=O.pos[s.me.i];if(p&&p.sea===s.sea&&p.loc===s.me.loc){ship.x=p.x;ship.z=p.z;ship.h=p.h;ship.sp=ship.vx=ship.vz=0;X.recam()}else place(s.me.loc);O.loc=s.me.loc}
  else if(O.loc!==s.me.loc||seaCh){const own=O.wait===s.me.loc&&!seaCh;O.loc=s.me.loc;if(!own){X.fade(1);setTimeout(()=>X.fade(0),380);place(s.me.loc)}}
  O.wait=null;const lk=LK[s.wk]||'sunset';if(O.lk!==lk){const first=O.lk==null;O.lk=lk;setLook(lk);if(first){look(0,true);let n=0;try{n=+localStorage.os_hint||0;localStorage.os_hint=n+1}catch(e){}if(n<3)say(TOUCH?'Рычаг справа — ход, палец слева — руль. Подплыви к острову и высаживайся':'W/S — ход, A/D — руль. Подплыви к острову и высаживайся',6)}}
  if(s.me.jail&&!(s0&&s0.me.jail))say('Ты в тюрьме: корабль стоит на якоре');if(O.course&&(!O.isl[O.course]||O.course===s.me.loc))O.course=null;O.btn=null}
 // ───── шаг: границы моря, тюрьма, столб, близость
 O.step=dt=>{if(!HOST)return;O.tt+=dt;if((O.pt=(O.pt||0)-dt)<=0){O.pt=.15;sync()}const s=O.st;if(!s)return;const bk=(X.rex()?1:0)+(X.asp()?2:0);if(bk!==O.bk){O.bk=bk;beasts()} // звери догружаются позже моря
  if(s.me.jail){ship.lever=0;X.ts.lever=0;ship.stopHard=1}
  const hx=s.box[2]/2*OC.sc+OC.edge,hz=s.box[3]/2*OC.sc+OC.edge,ox=Math.max(0,Math.abs(ship.x)-hx),oz=Math.max(0,Math.abs(ship.z)-hz);if(ox||oz){ship.vx-=Math.sign(ship.x)*ox*dt*1.6;ship.vz-=Math.sign(ship.z)*oz*dt*1.6;ship.x-=Math.sign(ship.x)*Math.max(0,ox-24);ship.z-=Math.sign(ship.z)*Math.max(0,oz-24);if((O.et||0)<O.tt){O.et=O.tt+9;say('Дальше край моря. В другое море ведут острова-проходы ⛰',3.2)}}
  col.visible=O.lk==='tarai';if(col.visible){const a=O.tt*.012+1,px=Math.sin(a)*hx*.62,pz=Math.cos(a*1.3)*hz*.55;col.position.set(px,-1,pz);col.material.uniforms.t.value=O.tt;const dx=ship.x-px,dz=ship.z-pz,d=Math.hypot(dx,dz)||1;if(d<190){const k=ss(190,40,d)*dt;ship.vx+=(dz/d*26-dx/d*9)*k;ship.vz+=(-dx/d*26-dz/d*9)*k;if(d<34){ship.vx+=dx/d*70*dt;ship.vz+=dz/d*70*dt}}if(sea&&(O.wt=(O.wt||0)-dt)<0){O.wt=1.6;sea.spawnWave(px,pz,1.6,70)}}
  rivStep(dt);
  // ближайший остров
  let nb=null,nd=1e9;for(const k in O.isl){const o=O.isl[k],d=Math.hypot(ship.x-o.x,ship.z-o.z)-o.r;if(d<nd){nd=d;nb=o}}if(O.rex){const p=O.rex.holder.position,d=Math.hypot(ship.x-p.x,ship.z-p.z)-O.rex.k*.45-14;if(d<nd){nd=d;nb={d:s.zun,r:60,x:p.x,z:p.z}}}
  O.nb=nd<OC.near?nb:null;const h=s.me.loc==='Z'?(O.rex?{x:O.rex.holder.position.x,z:O.rex.holder.position.z,r:O.rex.k*.45+14}:null):O.isl[s.me.loc];const aw=h?Math.hypot(ship.x-h.x,ship.z-h.z)-h.r>(O.away?OC.near+4:OC.leave):false;if(aw!==O.away){O.away=aw;HOST.away(aw)}
  let r0=null,rd=1e9;for(const i in O.riv){const r=O.riv[i];if(!r.g.visible)continue;const d=Math.hypot(ship.x-r.x,ship.z-r.z);if(d<rd){rd=d;r0=r}}O.rv=rd<OC.riv?r0:null;
  ui()};
 const act=(loc,kind)=>{const r=HOST.act(kind,loc);if(r===true){if(kind==='move'){O.wait=loc;X.ts.lever=0;ship.lever=0;ship.stopHard=1;setTimeout(()=>{if(O.wait===loc)O.wait=null},4000)}}else if(r)say(r);O.btn=null};
 function ui(){const s=O.st,B=[];const n=O.nb,ap=s.ap;
  if(s.me.jail)B.push(['p','Ты в тюрьме']);else if(!s.mine)B.push(['p',s.wait||'Ходит соперник. Плавать можно, высадка — в свой ход']);
  else{if(n){const d=n.d,me=d.id===s.me.loc;if(me){B.push(['p','⚓ Ты у острова'+(d.t?': '+d.t:'')]);if((s.pass||[]).length){B.push(['p','Пройти в другое море · 1 ОД']);for(const p of s.pass)B.push([p.ok?'s':'d s',p.t,()=>act(p.id,'move')])}}
     else if(d.ok)B.push(['',(d.id==='Z'?'🦖 Забраться на Рексуса':d.id==='L'?'🌀 Войти в Бездну':'⚓ Высадиться: '+d.t)+' · 1 ОД',()=>act(d.id,'move')]);
     else B.push(['d',d.why||'Сюда сейчас нельзя',()=>say(d.why||'Сюда сейчас нельзя')])}
   if(O.rv&&!s.me.jail){const q=O.rv.q;if(q.nd===''&&ap>0)B.push(['r','⚔ Напасть: '+q.name+' · 1 ОД',()=>act(q.i,'naval')]);else if(q.nd!=null)B.push(['d','⚔ '+q.name+': '+(q.nd||'нужен 1 ОД'),()=>{}])}
   if(!B.length&&ap<=0)B.push(['p','ОД закончились. Заверши ход или плыви дальше'])}
  const k=JSON.stringify(B.map(b=>[b[0],b[1]]));if(k!==O.btn){O.btn=k;box.innerHTML='';for(const[c,t,f]of B){const e=document.createElement(c==='p'?'p':'button');e.textContent=t;if(c&&c!=='p')e.className=c;if(f)e.onclick=f;box.appendChild(e)}}
  const i=s.name+'|'+s.wn+'|'+ap+'/'+s.apMax;if(i!==O.ik){O.ik=i;inf.innerHTML='<span>'+s.name+(s.wn?' · '+s.wn:'')+'</span><span>ОД '+'●'.repeat(Math.max(0,ap))+'○'.repeat(Math.max(0,s.apMax-ap))+'</span>'}}
 // ───── подписи, карта моря, курс
 const v=new T.Vector3(),W2=()=>innerWidth/2,H2=()=>innerHeight/2;
 function lab(L,x,y,z,far){v.set(x,y,z);const d=Math.hypot(x-cam.position.x,z-cam.position.z);v.project(cam);if(v.z>1||Math.abs(v.x)>1.15||d>far){L.style.display='none';return}L.style.display='block';L.style.opacity=(1-ss(far*.75,far,d))*.95;L.style.transform='translate('+(v.x*W2()+W2()).toFixed(1)+'px,'+Math.max(66,H2()-v.y*H2()).toFixed(1)+'px) translate(-50%,-100%)'}
 function map(){const s=O.st,k=big?Math.min(innerWidth-20,340)/s.box[2]:118/s.box[2],w=s.box[2]*k,h=s.box[3]*k,D=2;if(mapC.width!==Math.round(w*D)){mapC.width=w*D;mapC.height=h*D;mapC.style.width=w+'px';mapC.style.height=h+'px'}const c=mapC.getContext('2d');c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,w,h);const px=x=>w/2-x/OC.sc*k,py=z=>h/2-z/OC.sc*k;
  for(const i in O.isl){const o=O.isl[i],r=big?6:3;c.fillStyle=DOT[o.d.a]||'#9ab';c.globalAlpha=o.d.a==='fog'?.75:1;c.beginPath();c.arc(px(o.x),py(o.z),r,0,7);c.fill();c.globalAlpha=1;if(o.d.fc){c.strokeStyle=o.d.fc;c.lineWidth=big?2.5:1.5;c.stroke()}if(o.d.id===s.me.loc){c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.arc(px(o.x),py(o.z),r+2.5,0,7);c.stroke()}if(O.course===i){c.strokeStyle='#ffd76a';c.lineWidth=2;c.beginPath();c.arc(px(o.x),py(o.z),r+4,0,7);c.stroke()}if(big){c.fillStyle='#eaf2f8';c.font='600 10px system-ui';c.textAlign='center';c.fillText(o.d.n?(o.d.a==='fog'?'?':'')+o.d.n:'',px(o.x),py(o.z)-9)}}
  if(O.rex){const p=O.rex.holder.position;c.fillStyle='#4fe0c0';c.fillRect(px(p.x)-3,py(p.z)-3,6,6)}if(O.asp){c.fillStyle='#3ad0ff';c.beginPath();c.arc(px(O.asp.x),py(O.asp.z),big?4:2.5,0,7);c.fill()}if(col.visible){c.strokeStyle='#dff';c.lineWidth=1.5;c.beginPath();c.arc(px(col.position.x),py(col.position.z),big?7:4,0,7);c.stroke()}
  for(const i in O.riv){const r=O.riv[i];if(!r.home||r.x==null)continue;c.fillStyle=r.q.col;c.beginPath();c.arc(px(r.x),py(r.z),big?5:3,0,7);c.fill();c.strokeStyle='#000';c.lineWidth=.7;c.stroke()}
  c.save();c.translate(px(ship.x),py(ship.z));c.rotate(-ship.h);c.fillStyle='#fff';c.beginPath();const q=big?8:5;c.moveTo(0,-q);c.lineTo(-q*.6,q*.7);c.lineTo(q*.6,q*.7);c.closePath();c.fill();c.restore();O.mp=[w,h,k]}
 mapC.onclick=e=>{const s=O.st;if(!s)return;inf.style.opacity=big?1:0;if(!big){big=true;O.mt=0;return}const b=mapC.getBoundingClientRect(),x=(b.width/2-(e.clientX-b.left))/O.mp[2]*OC.sc,z=(b.height/2-(e.clientY-b.top))/O.mp[2]*OC.sc;let n=null,d=70;for(const i in O.isl){const q=Math.hypot(O.isl[i].x-x,O.isl[i].z-z);if(q<d){d=q;n=i}}if(n&&n!==s.me.loc){O.course=O.course===n?null:n}big=false};
 O.hud=dt=>{const s=O.st;if(!s)return;const t=TINT[O.lk]||TINT.day,yaw=Math.atan2(cam.position.x-ship.x,cam.position.z-ship.z);
  for(const k in O.isl){const o=O.isl[k],vs=Math.hypot(o.x-cam.position.x,o.z-cam.position.z)<760;o.g.visible=vs;if(o.sh)o.sh.visible=vs; // дальше — сплошной туман
   if(o.bill&&o.pic){o.pic.rotation.y=Math.atan2(cam.position.x-o.x,cam.position.z-o.z);const c=o.pic.material.color;c.lerp(O.tc||(O.tc=new T.Color()),1).setRGB(t[0]*1,t[1]*1,t[2]*1)}lab(o.L,o.x,o.H*.86+7,o.z,O.lk==='belt'?230:560)}
  for(const i in O.riv){const r=O.riv[i];if(r.g.visible)lab(r.L,r.x,13,r.z,O.lk==='belt'?180:420);else r.L.style.display='none'}
  if((O.mt=(O.mt||0)-dt)<=0){O.mt=big?.05:.12;map()}
  if(O.course&&O.isl[O.course]){const o=O.isl[O.course],a=wrap(Math.atan2(o.x-ship.x,o.z-ship.z)-X.camH());crs.innerHTML='<b style="transform:rotate('+(-a*57.3).toFixed(0)+'deg)">⬆</b>'+(o.d.t||'')+' · '+Math.round(Math.hypot(o.x-ship.x,o.z-ship.z)-o.r)+' м'}else if(crs.innerHTML)crs.innerHTML=''};
 // камера повыше и подальше: видно, куда плыть
 O.camera=(h,y)=>{const tall=innerHeight>innerWidth,b=tall?33:29,u=tall?15:12.5;cam.position.set(ship.x-Math.sin(h)*b,u+y*.4,ship.z-Math.cos(h)*b);cam.lookAt(ship.x+Math.sin(h)*16,tall?5.5:4.5,ship.z+Math.cos(h)*16)};
 let warm=0;O.sleep=()=>{if(warm<40&&O.st&&ship.mdl)warm++;if(warm<40)return false;try{return !!(HOST&&HOST.sleep&&HOST.sleep())}catch(e){return false}};
 O.rexHome=()=>O.st&&O.st.zun?O.rex&&O.rex.hm:null;
 window.__open=O;return O}
