/* Ощущение скорости в гонке. Всё считается от одного числа speedRatio (0…1) и поворота turn (−1…1).
   Все пороги, кривые и силы — в CFG ниже. Откат: ?speed=0 или localStorage speed=0. Проверка без разгона: ?sr=0.8 (зафиксировать speedRatio).
   Брызги, пыль и линии живут в одном холсте: набор частиц создаётся один раз, двигает их видеокарта (instancing), на кадр — три вызова отрисовки. */
(function(){
var CFG={
 ratio:{top:1.3,from:.35,up:1.7,down:3.2},               // top — предел относительно стартового полного хода (к финишу гонка сама ускоряется в 1,55 раза, поэтому эффект нарастает по ходу гонки); from — доля полного хода, с которой начинается 0; up/down — скорость нарастания и спада, 1/с
 turn:{smooth:3.5,curve:.35},                            // сглаживание поворота; вклад изгиба трассы
 camera:{fovMin:64,fovMax:78,ease:'inOut',lane:.5,roll:1.1,      // угол обзора, градусы; lane — насколько за ним следует дорожка; roll — наклон камеры в вираже, градусы
  shakeFrom:.82,shake:1.5,shakeEase:'in',vpTurn:.16,vpRoll:.05}, // тряска: порог и размах в точках при высоте экрана 750; сдвиг точки схода, доли полувысоты экрана
 sea:{stretch:.55,flow:.60,wake:.75,bow:1,foam:.45,ease:'inOut'},       // растяжение и ускорение ряби и пены, кильватер, боковой бурун, полосы пены
 blur:{from:.35,max:.17,ease:'in',clear:.40,full:1.05,side:.05,taps:[8,5,0]}, // порог, длина размытия, чёткий центр и полная сила (радиусы), снос в повороте, проб на точку по уровням качества
 lines:{from:.60,ease:'out',alpha:.42,clear:.62,count:[46,30,14],speed:1.5}, // линии по краям кадра
 drops:{from:.15,ease:'inOut',alpha:.60,clear:.34,count:[230,140,60]},       // капли и водяная пыль, летящие мимо камеры
 bow:{from:.10,ease:'out',alpha:.85,count:[90,56,26]},                       // веер брызг у носа
 hull:{trim:.055,trimEase:'inOut',accel:.55,bank:.75}};                      // дифферент на ходу (рад), добавка от разгона, добавка к крену в вираже
var E={linear:function(x){return x},in:function(x){return x*x},out:function(x){return 1-(1-x)*(1-x)},inOut:function(x){return x*x*(3-2*x)}};
function cl(x,a,b){return Math.max(a,Math.min(b,x))}
function part(x,from,ease){return E[ease||'linear'](cl((x-from)/(1-from),0,1))}
var Q=new URLSearchParams(location.search),on=true;try{on=Q.get('speed')!=null?Q.get('speed')!=='0':localStorage.getItem('speed')!=='0'}catch(e){}
var fix=Q.has('sr')?cl(+Q.get('sr')||0,0,1):null,fixT=Q.has('turn')?cl(+Q.get('turn')||0,-1,1):null,calm=false;try{calm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
var S={on:on,cfg:CFG,r:0,turn:0,zoomK:1,foc:.8,sx:0,sy:0,roll:0,vpx:0,vpy:0,stretch:0,flow:0,wake:0,bow:0,foam:0,blur:0,taps:0,clear:CFG.blur.clear,full:CFG.blur.full,side:0,trail:0,slam:null};
var F0=Math.tan(CFG.camera.fovMin*Math.PI/360);
// i: v — скорость, vm — полный ход, turn — руль −1…1, curve — изгиб трассы −1…1, run — гонка идёт, tier — уровень качества 0…2, T — время
S.update=function(dt,i){if(!on)return S;var c=CFG,t=i.run?cl((i.v/i.vm-c.ratio.from)/(1-c.ratio.from),0,1):0;if(fix!=null)t=fix;
 S.r+=(t-S.r)*(1-Math.exp(-dt*(t>S.r?c.ratio.up:c.ratio.down)));var tt=cl((i.run?i.turn:0)+i.curve*c.turn.curve,-1,1);if(fixT!=null)tt=fixT;S.turn+=(tt-S.turn)*(1-Math.exp(-dt*c.turn.smooth));
 var r=S.r,k=calm?0:1,C=c.camera,fk=E[C.ease](r)*k,fov=C.fovMin+(C.fovMax-C.fovMin)*fk,m=F0/Math.tan(fov*Math.PI/360);S.foc=.8*m;S.zoomK=1+(m-1)*C.lane;
 var a=part(r,C.shakeFrom,C.shakeEase)*C.shake*k,T=i.T;S.sx=a*(Math.sin(T*47)*.6+Math.sin(T*71+1.3)*.4);S.sy=a*(Math.sin(T*53+2)*.6+Math.sin(T*83)*.4);
 S.roll=S.turn*C.roll*fk;S.vpx=(S.turn*C.vpTurn)*(.4+.6*r);S.vpy=Math.abs(S.turn)*C.vpRoll*r;
 var s=E[c.sea.ease](r);S.stretch=s*c.sea.stretch;S.flow=s*c.sea.flow;S.wake=s*c.sea.wake;S.bow=s*c.sea.bow;S.foam=s*c.sea.foam;
 S.tier=i.tier;S.taps=c.blur.taps[Math.min(2,i.tier)];S.blur=S.taps?part(r,c.blur.from,c.blur.ease)*c.blur.max*k:0;S.side=S.turn*c.blur.side*r;S.trail=(S.trail+dt*i.v*(.8+.9*r))%5500;return S};
// наклон корпуса: r — скорость этого корабля 0…1, av — ускорение, rz — его крен
S.hull=function(r,av,rz){if(!on)return[0,0];var h=CFG.hull;return[-h.trim*E[h.trimEase](cl(r,0,1))-cl(av*.0035,-.05,.05)*h.accel,rz*h.bank]};
// ---------- частицы ----------
var VS='attribute vec2 a;attribute vec4 s;uniform float KIND,T,TR,A,AS,PX,CLR,R0;uniform vec2 VP;uniform vec4 BW;varying vec3 u;varying float al;\n'+
'void main(){vec2 h,t;float w=1.,z=0.;u=vec3(a,0.);\n'+
' if(KIND<.5){float c=TR/55.+s.z,k=fract(c);vec3 q=fract(s.xyw+floor(c)*vec3(.618,.414,.732));z=1.6+(1.-k)*53.4;float X=(q.x<.5?-1.:1.)*(2.2+20.*fract(q.x*2.)),Y=-12.5+17.*q.y;bool d=s.w>.80;float L=d?.4+1.5*R0:.5+3.4*R0*(.5+q.z);\n'+ // капля летит на камеру, хвост позади неё
'  h=vec2(X,Y)*1.6/z;t=vec2(X,Y)*1.6/(z+L);w=d?max(.42*1.6/z,.004):max(.030*1.6/z,1.1*PX);if(d)u.z=1.;al=A*(d?.13:1.)*smoothstep(55.,34.,z)*smoothstep(1.6,3.2,z)*min(1.,.35+6./z);}\n'+
' else if(KIND<1.5){float c=T*(.55+.7*s.w)+s.y,k=fract(c),an=fract(s.x+floor(c)*.618)*6.2832;vec2 e=vec2(cos(an),sin(an)*.8);float q=mix(.55,1.9,k*k);float L=.10+.34*R0*(.4+k);h=e*(q+L);t=e*q;w=(1.0+1.1*s.z)*PX;al=A*sin(k*3.1416)*(.45+.55*s.z);}\n'+
' else{float c=T*(1.25+.8*s.w)+s.y,k=fract(c);vec3 q=fract(s.xzw+floor(c)*vec3(.618,.414,.732));float sd=q.x<.5?-1.:1.,t1=k*(.42+.30*q.y),t0=max(0.,t1-.016);vec2 v=vec2(sd*(.16+.62*q.y+.25*R0),.42+.85*q.z);vec2 o=BW.xy+vec2(sd*BW.z*(.13+.09*q.z),BW.z*.10*(q.y-.5));\n'+ // веер у носа: баллистика, продольный снос назад вдоль борта
'  h=o+v*t1*BW.z*1.9-vec2(0.,1.9*t1*t1+.25*t1*R0)*BW.z*1.5;t=o+v*t0*BW.z*1.9-vec2(0.,1.9*t0*t0+.25*t0*R0)*BW.z*1.5;bool m=s.z>.70;w=m?BW.z*(.04+.13*k):(1.1+1.5*q.y)*PX;if(m)u.z=1.;al=A*(1.-k)*(m?.22:.95);}\n'+
' vec2 b=KIND<1.5?VP:vec2(0.);h+=b;t+=b;vec2 d2=h-t;float l=length(d2);vec2 n=l>1e-5?d2/l:vec2(0.,1.);if(u.z>.5){vec2 c2=(h+t)*.5;h=c2+n*max(l*.5,w);t=c2-n*max(l*.5,w);}vec2 p=mix(t,h,a.y)+vec2(-n.y,n.x)*a.x*w;\n'+
' if(KIND<1.5){vec2 e2=(p-vec2(0.,-.18))/vec2(max(AS,.75),1.);al*=smoothstep(CLR,CLR+.45,length(e2));}\n'+
' gl_Position=vec4(p.x/AS,p.y,0.,1.);}';
var FS='precision mediump float;varying vec3 u;varying float al;uniform vec3 C;void main(){float f=u.z>.5?smoothstep(1.,0.,length(vec2(u.x,u.y*2.-1.))):(1.-u.x*u.x)*smoothstep(0.,.75,u.y)*smoothstep(1.,.90,u.y);float a=al*f;gl_FragColor=vec4(C*a,a*.55);}';
var P=null;
S.make=function(night){if(!on||P)return P&&P.cv;var cv=document.createElement('canvas'),o={alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true},gl=cv.getContext('webgl2',o),I=null;if(!gl){gl=cv.getContext('webgl',o);I=gl&&gl.getExtension('ANGLE_instanced_arrays');if(!I)return null}
 function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.warn('speedfx',gl.getShaderInfoLog(x));return null}return x}
 var a=sh(gl.VERTEX_SHADER,VS),b=sh(gl.FRAGMENT_SHADER,FS);if(!a||!b)return null;var pr=gl.createProgram();gl.attachShader(pr,a);gl.attachShader(pr,b);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn('speedfx',gl.getProgramInfoLog(pr));return null}gl.useProgram(pr);
 var A=gl.getAttribLocation(pr,'a'),B=gl.getAttribLocation(pr,'s'),n=256,d=new Float32Array(n*4),r=9173;for(var i=0;i<d.length;i++){r=(r*16807)%2147483647;d[i]=r/2147483647}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,0,1,0,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(A);gl.vertexAttribPointer(A,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(B);gl.vertexAttribPointer(B,4,gl.FLOAT,false,0,0);I?I.vertexAttribDivisorANGLE(B,1):gl.vertexAttribDivisor(B,1);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);var U={};['KIND','T','TR','A','AS','PX','CLR','R0','VP','BW','C'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});gl.uniform3fv(U.C,night?[.66,.84,1]:[1,.93,.86]);
 cv.id='spdfx';P={cv:cv,gl:gl,U:U,clear:true,go:function(c){I?I.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP,0,4,c):gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,c)}};return cv};
S.size=function(W,H,hz){if(!P)return;var k=Math.min(1.25,window.devicePixelRatio||1);if(W*k>1280)k=1280/W;P.W=W;P.H=H;P.hz=hz;P.cv.style.cssText='position:absolute;left:0;top:0;width:'+W+'px;height:'+H+'px;pointer-events:none;z-index:2';P.cv.width=Math.round(W*k);P.cv.height=Math.round(H*k);P.gl.viewport(0,0,P.cv.width,P.cv.height);P.clear=true};
// b: x,y — нос корабля на экране, h — его высота, точки; hide — ничего не рисовать
S.draw=function(T,b,hide){if(!P||!P.W)return;var gl=P.gl,U=P.U,c=CFG,q=Math.min(2,S.tier|0),r=S.r,H=P.H,W=P.W,d=part(r,c.drops.from,c.drops.ease),l=part(r,c.lines.from,c.lines.ease),w=Math.min(1.25,part(r,c.bow.from,c.bow.ease)*(S.slam==null?1:.55)+(S.slam||0)*.8);
 if(hide||d+l+w<.004){if(!P.clear){gl.clear(gl.COLOR_BUFFER_BIT);P.clear=true}return}P.clear=false;gl.clear(gl.COLOR_BUFFER_BIT);
 gl.uniform1f(U.T,T%1000);gl.uniform1f(U.TR,S.trail);gl.uniform1f(U.AS,W/H);gl.uniform1f(U.PX,2/P.cv.height);gl.uniform1f(U.R0,r);gl.uniform2f(U.VP,S.vpx,1-2*P.hz/H+S.vpy);gl.uniform4f(U.BW,(b.x-W/2)/(H/2),1-2*b.y/H,2*b.h/H,0);
 function go(k,x,n,clr){if(x<.004)return;gl.uniform1f(U.KIND,k);gl.uniform1f(U.A,x);gl.uniform1f(U.CLR,clr);P.go(n)}
 go(0,d*c.drops.alpha,c.drops.count[q],c.drops.clear);if(!calm)go(1,l*c.lines.alpha,c.lines.count[q],c.lines.clear);go(2,w*c.bow.alpha,c.bow.count[q],0)};
window.SPDFX=S;
})();
