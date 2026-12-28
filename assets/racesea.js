/* Море гонки и заплыва — то же, что на палубе (wxaqua.js/sea3d.js), но одним проходом без three.js: волны с объёмом, рябь, отражение неба, солнечная дорожка, кружевная пена.
   Небо и дымку берёт из sky.js, поэтому горизонт сходится. Откат: ?rsea=0 или localStorage rsea=0 — прежняя вода. lift(x,y) — на сколько пикселей волна поднимает точку экрана. */
(function(){
function on(){try{var m=/[?&]rsea=([01])/.exec(location.search);return m?m[1]==='1':localStorage.getItem('rsea')!=='0'}catch(e){return true}}
var LEN=[72,43,23,11],DIR=[.14,-.36,.62,-.95],MIX=[.50,.29,.14,.07],RUN=[.26,.40,.75,1],CAM=14,FOC=.8,FLOW=.55; // RUN — с какой долей скорости набегает волна: длинная зыбь идёт попутно и подходит медленно; длины волн, м; отклонение от встречного курса, рад; доли высоты; высота глаз; «фокус» как в sky.js; доля скорости корабля, с которой бежит вода
var LOOK={sunset:{deep:[.005,.012,.030],mid:[.016,.036,.064],thin:[.15,.105,.085],foam:[.96,.86,.80],sun:1},
 night:{deep:[.0015,.007,.017],mid:[.005,.022,.042],thin:[.018,.075,.115],foam:[.40,.54,.68],sun:1.5}};
var K=LEN.map(function(l){return 2*Math.PI/l}),W4=new Float32Array(16),P4=new Float32Array(4),SK=new Float32Array(4);
var FS='precision highp float;uniform vec2 R;uniform float HZ,YB,HH,CX,ZOOM,T,SP,P0,ZMAX,ST,LOW,FL;uniform vec3 CK,SD,cS,cH,cM,cZ,cL,cD,cHz,cHf,wD,wM,wT,wF;uniform float EXPO,SUNK,FO,EY,SX,SW,SB,SF;uniform vec3 SH[4];uniform vec4 OB[8];uniform vec4 WV[4];uniform vec4 PH;uniform sampler2D NZ,RT,FT;\n'+
'float hs(vec2 p){return texture2D(NZ,(floor(p)+.5)/256.).r;}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}\n'+
'vec3 tone(vec3 x){x*=EXPO;x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);return pow(x,vec3(1./2.2));}\n'+
'vec3 hazeAt(float x){return mix(cHf,cHz,pow(1./sqrt(1.+x*x/.64),5.));}\n'+
// волна Стокса: острый гребень, пологая ложбина. xyz — наклон x, наклон z, высота; w — близость к гребню
'vec4 wave(vec2 q,float D){vec4 o=vec4(0.);for(int i=0;i<4;i++){vec4 a=WV[i];float ph=i==0?PH.x:i==1?PH.y:i==2?PH.z:PH.w;float f=clamp(1.3-D*a.z*.018,0.,1.),th=a.z*dot(a.xy,q)+ph,c=cos(th),s=sin(th),e=a.z*a.w*2.2,A=a.w*f;o.z+=A*(c+e*(c*c-.5));float g=-A*a.z*(s+2.*e*s*c);o.xy+=a.xy*g;o.w+=A*a.z*c;}return o;}\n'+
'vec3 skyR(vec3 d){float h=max(d.y,0.),mu=max(dot(d,SD),0.),az=pow(max(dot(normalize(d.xz),normalize(SD.xz)),0.),6.);vec3 lo=mix(cM*.8+cHf*.35,cH,.35+.65*az),s=mix(mix(lo,cM,smoothstep(0.,.24,h)),cZ,smoothstep(.10,.62,h));\n'+
' if(LOW<.5){vec2 u=d.xz/(d.y+.12);float n=vn(u*vec2(1.3,1.7)+T*.012)*.65+vn(u*vec2(2.7,3.6)+7.)*.35;s=mix(s,mix(cD,cL,.30+.45*az),smoothstep(.45,.80,n)*.62*smoothstep(.02,.2,h));}\n'+
' s=mix(s,hazeAt(d.x/max(d.z,.05)*.8),exp(-h*13.));return s+cS*SUNK*(pow(mu,14.)*.10+pow(mu,90.)*.28);}\n'+
'vec2 foam(vec2 q,float am,float lf){vec4 a=texture2D(FT,q),b=texture2D(FT,q*2.63+vec2(.37,.11));float h=a.g*.62+b.g*.38,k=1.02-am*1.08,d=smoothstep(k,k+.2,h*.72+a.b*.28),l=max(a.r,b.r*.55)*smoothstep(.04,.46,am)*(1.-d)*lf;return vec2(clamp(d+l*.78,0.,1.),.55+.45*h+.15*b.a);}\n'+
'void main(){float y=R.y-gl_FragCoord.y,v=(y-HZ)/(YB-HZ);vec2 r0=vec2((gl_FragCoord.x-R.x*.5)/(HH*.5),-max(y-HZ,.35)/(HH*.5));vec3 d=vec3(r0,FO);float pan=(CX-.5)*9.;\n'+
// луч взгляда встречает не плоскость, а саму волну: два шага уточнения дают рельеф и перекрытие гребней
' float t0=EY/-d.y;vec2 q=d.xz*t0;vec4 w=wave(q+vec2(pan,0.),q.y);for(int i=0;i<2;i++){q=d.xz*((EY-w.z)/-d.y);w=wave(q+vec2(pan,0.),q.y);}float D=q.y;vec2 g=q+vec2(pan,0.);vec3 V=-normalize(d);\n'+
' float nr=1.-smoothstep(25.,260.,D);vec2 gz=vec2(g.x,g.y/(1.+SX)+FL);vec2 r1=texture2D(RT,gz*vec2(.041,.033)+vec2(T*.013,T*.02)).rg-.5,r2=texture2D(RT,vec2(gz.y,-gz.x)*vec2(.093,.107)+vec2(T*.03,-T*.02)).rg-.5,r3=texture2D(RT,gz*vec2(.27,.23)+vec2(-T*.05,T*.04)).rg-.5;\n'+
' vec2 rp=(r1*.95+vec2(-r2.y,r2.x)*.62+r3*.30*(1.-smoothstep(12.,60.,D)))*(.62+.5*ST)*mix(.30,1.,nr);\n'+
// лодочные координаты: по ним стоят корабли, мины и скалы
' float p=pow(clamp(v,0.,1.),1./1.55),z=ZMAX*(1.-p/P0),cof=z*z*(CK.x*.5+z*(CK.y/6.+z*CK.z/12.));float wx=CX+(gl_FragCoord.x-R.x*.5)/(R.x*ZOOM*(.28+.72*p))-cof;\n'+
' float am=0.,dk=0.;for(int i=0;i<4;i++){vec3 s=SH[i];if(s.z>0.){float e=s.y-.6-z,ax=abs(wx-s.x);if(e>-3.&&e<36.){float dd=max(e,0.),n=texture2D(FT,vec2(wx*1.7,(z+FL*1.8)*.045)).g;\n'+
'  float tw=.050+(.0030+.0012*SW)*dd,tb=smoothstep(tw,tw*.25,ax+(n-.5)*.03)*(1.-smoothstep(2.,28.,dd))*smoothstep(-3.,-.4,e),aw=.058+(.0046+.0022*SW)*dd,arm=smoothstep(.022+.0011*dd,0.,abs(ax-aw+(n-.5)*.012))*(1.-smoothstep(5.,36.,dd))*smoothstep(-1.5,2.,e);\n'+
'  am=max(am,(tb*mix(.92,.44,smoothstep(0.,14.,dd))+arm*(.60+.30*SW)*mix(1.,.55,smoothstep(3.,26.,dd)))*(.45+.55*s.z));if(SB>.01){float bw=smoothstep(.030,.0,abs(ax-.060-.016*(e+3.)*.35+(n-.5)*.03))*smoothstep(-3.,-2.,e)*(1.-smoothstep(1.,6.,e));am=max(am,bw*SB*s.z*.95);rp.x+=bw*SB*sign(wx-s.x)*.5;}dk+=tb*.35;rp.x+=arm*sign(wx-s.x)*.35;}}}\n'+
' for(int i=0;i<8;i++){vec4 o=OB[i];if(o.z>0.){vec2 e=vec2((wx-o.x)/o.z,(z-o.y)/(o.z*26.));float r=length(e),n=texture2D(FT,vec2(wx*1.3,(z+FL*1.8)*.05)).g;am=max(am,(1.-smoothstep(.42,.86,r+(n-.5)*.34))*.74*o.w);dk+=(1.-smoothstep(.3,1.1,r))*.35*o.w;}}\n'+
' vec3 N=normalize(vec3(-w.x-rp.x,1.,-w.y-rp.y));float nv=max(dot(N,V),.0),fr=.025+.975*pow(1.-nv,4.8);vec3 rf=reflect(-V,N);rf.y=abs(rf.y);vec3 sk=skyR(rf);\n'+
' float cr=smoothstep(.10,.55,w.w);vec3 c=mix(wM,wD,smoothstep(4.,70.,D));c+=wT*(cr*.42+smoothstep(-.4,1.6,w.z)*.12)*(.5+.5*max(dot(normalize(d.xz),normalize(SD.xz)),0.));c*=1.-clamp(dk,0.,.5)*.5;c=mix(c,sk,fr);\n'+
// солнечная дорожка: искры на гранях ряби
' float mu=max(dot(rf,SD),0.);c+=cS*SUNK*(pow(mu,520.)*5.+pow(mu,70.)*.42)*(1.-ST*.85);\n'+
' float caps=smoothstep(.34-.10*ST,.80-.22*ST,w.w+(vn(gz*.33)-.5)*.42)*(.42+.40*ST)*(1.-smoothstep(60.,170.,D)),ln=smoothstep(.60,.88,vn(vec2(gz.x*.52,gz.y*.055)))*(.16+.26*SP+.18*ST+SF)*(1.-smoothstep(18.,70.,D));\n'+
' am=clamp(max(am,max(caps,ln)),0.,1.);if(am>.03){vec2 f=foam(gz*vec2(.105,.066)+(r1*.05),am,1.-.85*smoothstep(22.,80.,D));float far=1.-smoothstep(50.,200.,D);vec3 amb=cM*.45+cH*.30+cS*SUNK*.20*(.4+.6*max(N.y-.3-w.y,0.))+.06;amb=mix(amb,vec3(dot(amb,vec3(.4,.42,.18)))*vec3(1.06,1.,1.04),.62)*1.45;vec3 fc=wF*f.y*amb;c=mix(c,c*.75+wT*.10,clamp(am,0.,.7)*far);c=mix(c,fc,f.x*.90*far);}\n'+
' if(ST>.01){float l=dot(c,vec3(.3,.59,.11));c=mix(c,mix(c,vec3(l),.55)*vec3(.72,.86,1.),ST*.8);}\n'+
' c=mix(c,hazeAt(r0.x),clamp(exp(-v*15.)*1.02,0.,1.));\n'+
' vec3 o=tone(c);float vg=smoothstep(.62,1.,v);o*=1.-.22*vg;\n'+
// световые границы дорожки
' float bw=.004+.012*(1.-(1.-smoothstep(0.,.9,v))),wx2=wx+(N.x)*.010,dl=abs(wx2-.06),dr=abs(wx2-.94),pu=.8+.2*sin((z+FL*1.8)*.6-T*3.),lf=.25+.75*smoothstep(0.,.9,v);float ll=(exp(-pow(dl/bw,2.))*1.1+exp(-pow(dl/(bw*7.),2.))*.40)*pu,lr=(exp(-pow(dr/bw,2.))*1.1+exp(-pow(dr/(bw*7.),2.))*.40)*pu;\n'+
' o+=vec3(1.,.18,.12)*ll*lf*1.2+vec3(.2,1.,.45)*lr*lf*1.2;o=mix(o,vec3(1.,.9,.85),clamp(exp(-pow(dl/(bw*.35),2.))+exp(-pow(dr/(bw*.35),2.)),0.,1.)*.5*lf);\n'+
' o+=(hs(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(o,1.);}';
var BL='precision highp float;uniform sampler2D S,NZ;uniform vec2 R,VP;uniform float K,SD,AS,C0,C1,TP;void main(){vec2 u=gl_FragCoord.xy/R;vec2 e=(u-vec2(.5,.52))*2.*vec2(min(AS,1.4)/1.4*1.15,.92);float m=smoothstep(C0,C1,length(e))*K;if(m<.002){gl_FragColor=vec4(texture2D(S,u).rgb,1.);return;}\n'+
'vec2 d=(VP-u)*m+vec2(SD*m/max(K,.001),0.);float j=texture2D(NZ,gl_FragCoord.xy/256.).r;vec3 c=vec3(0.);float n=0.;for(int i=0;i<8;i++){if(float(i)>=TP)break;c+=texture2D(S,clamp(u+d*((float(i)+j)/TP-.35),.002,.998)).rgb;n+=1.;}gl_FragColor=vec4(c/n,1.);}';
// бесшовные текстуры: шум, наклоны ряби, пена (r — кружево, g — толщина, b — пятна, a — пузырьки)
function noise(){var n=256,d=new Uint8Array(n*n*4),s=1234567;for(var i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=(s>>8)&255}return[n,d]}
function ripple(){var S=256,L=[],s=77,i,x,y;function r(){s=(s*16807)%2147483647;return s/2147483647}for(i=0;i<34;i++){var f=3+Math.floor(Math.pow(r(),1.6)*26),a=r()*6.283;L.push([Math.round(Math.cos(a)*f),Math.round(Math.sin(a)*f),r()*6.283,1/Math.pow(f,1.15)])}
 var X=new Float32Array(S*S),Z=new Float32Array(S*S),m=0,cs=new Float32Array(S);L.forEach(function(q){if(!q[0]&&!q[1])return;for(i=0;i<S;i++)cs[i]=Math.cos(2*Math.PI*i/S+q[2])*q[3];for(y=0;y<S;y++)for(x=0;x<S;x++){var c=cs[(q[0]*x+q[1]*y)&255],k=y*S+x;X[k]+=q[0]*c;Z[k]+=q[1]*c}});
 for(i=0;i<S*S;i++)m=Math.max(m,Math.abs(X[i]),Math.abs(Z[i]));var d=new Uint8Array(S*S*4);for(i=0;i<S*S;i++){d[i*4]=(X[i]/m*.5+.5)*255;d[i*4+1]=(Z[i]/m*.5+.5)*255;d[i*4+3]=255}return[S,d]}
function foamT(){var S=256,d=new Uint8Array(S*S*4),s=4242;function r(){s=(s*16807)%2147483647;return s/2147483647}function ss(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
 function cells(n){var P=new Float32Array(n*n*2);for(var i=0;i<P.length;i++)P[i]=r();return function(x,y){var u=x*n,v=y*n,i=Math.floor(u),j=Math.floor(v),a=9,b=9;for(var q=-1;q<=1;q++)for(var p=-1;p<=1;p++){var k=(((j+q)%n+n)%n)*n+((i+p)%n+n)%n,dx=i+p+P[k*2]-u,dy=j+q+P[k*2+1]-v,e=dx*dx+dy*dy;if(e<a){b=a;a=e}else if(e<b)b=e}return[Math.sqrt(a),Math.sqrt(b)]}}
 function vn(n){var P=new Float32Array(n*n);for(var i=0;i<P.length;i++)P[i]=r();return function(x,y){var u=x*n,v=y*n,i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j;f=f*f*(3-2*f);g=g*g*(3-2*g);function q(a,b){return P[((j+b)%n+n)%n*n+((i+a)%n+n)%n]}return(q(0,0)*(1-f)+q(1,0)*f)*(1-g)+(q(0,1)*(1-f)+q(1,1)*f)*g}}
 var c1=cells(9),c2=cells(21),c3=cells(46),n1=vn(5),n2=vn(11),n3=vn(27),n4=vn(63);
 for(var y=0;y<S;y++)for(var x=0;x<S;x++){var u=x/S,v=y/S,wx=u+(n2(u,v)-.5)*.075+(n3(u,v)-.5)*.022,wy=v+(n2(v,u)-.5)*.075+(n3(v,u)-.5)*.022,a=c1(wx,wy),b=c2(wx,wy),c=c3(u,v),big=n1(u,v)*.45+n2(u,v)*.3+n3(u,v)*.16+n4(u,v)*.09,
  lace=Math.max(1-ss(.02,.20+.10*n3(u,v),a[1]-a[0]),(1-ss(.02,.24,b[1]-b[0]))*.72*ss(.35,.62,n2(v,u))),bub=1-ss(0,.62,c[0]),th=big*.55+(1-ss(0,.7,b[0]))*.22+bub*.23,k=(y*S+x)*4;
  d[k]=255*Math.min(1,lace*(.62+.5*n4(u,v)));d[k+1]=255*Math.min(1,Math.max(0,(th-.18)*1.55));d[k+2]=255*Math.min(1,Math.max(0,(big-.22)*1.8));d[k+3]=255*bub}return[S,d]}
function make(nm){
 if(!on()||!window.SKYX||!SKYX.on)return null;var cv=document.createElement('canvas');cv.id='seac';var gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
 function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn('racesea',gl.getShaderInfoLog(o));return null}return o}
 var a=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),b=sh(gl.FRAGMENT_SHADER,FS);if(!a||!b)return null;var pr=gl.createProgram();gl.attachShader(pr,a);gl.attachShader(pr,b);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn('racesea',gl.getProgramInfoLog(pr));return null}gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 var U={},c=SKYX.presets[nm]||SKYX.presets.sunset,L=LOOK[nm]||LOOK.sunset;function u(n){return U[n]===undefined?U[n]=gl.getUniformLocation(pr,n):U[n]}function f1(n,x){gl.uniform1f(u(n),x)}
 var ext=gl.getExtension('EXT_texture_filter_anisotropic');[['NZ',noise(),0],['RT',ripple(),1],['FT',foamT(),1]].forEach(function(q,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,q[1][0],q[1][0],0,gl.RGBA,gl.UNSIGNED_BYTE,q[1][1]);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(q[2]){gl.generateMipmap(gl.TEXTURE_2D);if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,q[2]?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.uniform1i(u(q[0]),i)});
 var bp=null,fb=null,ft=null,BU={};(function(){var x=sh(gl.FRAGMENT_SHADER,BL);if(!x)return;var q=gl.createProgram();gl.attachShader(q,a);gl.attachShader(q,x);gl.bindAttribLocation(q,al,'a');gl.linkProgram(q);if(!gl.getProgramParameter(q,gl.LINK_STATUS))return;bp=q;['S','NZ','R','VP','K','SD','AS','C0','C1','TP'].forEach(function(n){BU[n]=gl.getUniformLocation(q,n)});ft=gl.createTexture();fb=gl.createFramebuffer()})();
 function fbSize(w,h){if(!bp)return;gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,ft);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR)});[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)});gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ft,0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)bp=null;gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 gl.useProgram(pr);var e=c.sunElevation*Math.PI/180;gl.uniform3f(u('SD'),0,Math.sin(e),Math.cos(e));[['cS','sun'],['cH','horizon'],['cM','mid'],['cZ','zenith'],['cL','cloudLit'],['cD','cloudShade'],['cHz','haze'],['cHf','hazeFar']].forEach(function(k){gl.uniform3fv(u(k[0]),c[k[1]])});
 [['wD','deep'],['wM','mid'],['wT','thin'],['wF','foam']].forEach(function(k){gl.uniform3fv(u(k[0]),L[k[1]])});f1('EXPO',c.exposure);f1('SUNK',c.sunPower*L.sun);
 var Q=[.85,.6,.42],q=Q[0],wt=0,lt=0,amp=0,mv=0,ls=null,FC=FOC,NF={foc:FOC,stretch:0,flow:0,wake:0,bow:0,foam:0,blur:0},OBS=new Float32Array(32);
 function step(T,S,ST,X){var dt=lt?Math.min(.1,Math.max(0,T-lt)):0;lt=T;wt+=dt*(1+.25*ST);var ds=ls==null?0:S-ls;ls=S;if(ds<0||ds>12)ds=0;mv+=ds*FLOW*(1+X.flow);amp=1.0+1.05*ST;for(var i=0;i<4;i++){var x=Math.sin(DIR[i]),z=Math.cos(DIR[i]),k=K[i];W4[i*4]=x;W4[i*4+1]=z;W4[i*4+2]=k;W4[i*4+3]=amp*MIX[i];P4[i]=(k*z*mv*RUN[i]+Math.sqrt(9.8*k)*wt+i*1.7)%(2*Math.PI)}}
 return{cv:cv,tier:0,rich:true,setTier:function(t){this.tier=t;q=Q[Math.min(2,t)];this.size(this.W,this.H,this.hz,this.yb)},
  size:function(W,H,hz,yb){cv.style.cssText='position:absolute;left:0;top:'+hz+'px;width:'+W+'px;height:'+(H-hz)+'px';var k=q;if(W*k>1400)k=1400/W;this.k=k;cv.width=Math.round(W*k);cv.height=Math.round((H-hz)*k);gl.viewport(0,0,cv.width,cv.height);fbSize(cv.width,cv.height);this.W=W;this.H=H;this.hz=hz;this.yb=yb},
  // высота воды (м) в точке: X — вбок, D — вперёд от глаз
  wh:function(X,D){for(var h=0,i=0;i<4;i++){var k=K[i],A=W4[i*4+3]*Math.max(0,Math.min(1,1.3-D*k*.018)),c=Math.cos(k*(W4[i*4]*X+W4[i*4+1]*D)+P4[i]);h+=A*(c+k*W4[i*4+3]*2.2*(c*c-.5))}return h},
  at:function(x,y){var dy=(y-this.hz)/(this.H*.5);if(dy<.03||!amp)return null;var E=this.eye||CAM,D=E*FC/dy;return{X:(x-this.W*.5)/(this.H*.5)*E/dy+((this.cx||.5)-.5)*9,D:D,px:FC/D*this.H*.5}},
  // подъём воды в точке экрана (x,y), пиксели: по нему качается мелочь — мины и бочки
  lift:function(x,y){var q=this.at(x,y);return q?this.wh(q.X,q.D)*q.px:0},
  draw:function(S,CX,ZOOM,T,SP,P0,ZMAX,SHP,ST,ob,fx){var k=this.k,X=fx&&fx.on?fx:NF;ST=ST||0;this.cx=CX;FC=X.foc;step(T,S,ST,X);f1('FO',FC);f1('EY',this.eye||CAM);f1('SX',X.stretch);f1('SW',X.wake);f1('SB',Math.min(1.6,X.bow+(X.slam||0)));f1('SF',X.foam);for(var i=0;i<4;i++)SHP[i*3+1]-=S;gl.uniform3fv(u('SH[0]'),SHP);OBS.fill(0);if(ob)for(i=0;i<Math.min(8,ob.length);i++)OBS.set(ob[i],i*4);gl.uniform4fv(u('OB[0]'),OBS);gl.uniform4fv(u('WV[0]'),W4);gl.uniform4fv(u('PH'),P4);
   gl.uniform2f(u('R'),cv.width,cv.height+this.hz*k);f1('HZ',this.hz*k);f1('YB',this.yb*k);f1('HH',this.H*k);f1('CX',CX);f1('ZOOM',ZOOM);f1('T',T%2000);f1('SP',SP);f1('P0',P0);f1('ZMAX',ZMAX);f1('ST',ST);f1('LOW',this.tier>=2?1:0);f1('FL',mv%2000);gl.uniform3f(u('CK'),CRV[0],CRV[1],CRV[2]);if(!bp||X.blur<.004){gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return}
   gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,ft);
   gl.useProgram(bp);gl.uniform1i(BU.S,3);gl.uniform1i(BU.NZ,0);gl.uniform2f(BU.R,cv.width,cv.height);gl.uniform2f(BU.VP,.5+X.vpx*this.H*.5/this.W,1);gl.uniform1f(BU.K,X.blur);gl.uniform1f(BU.SD,X.side*X.blur);gl.uniform1f(BU.AS,this.W/(this.H-this.hz));gl.uniform1f(BU.C0,X.clear);gl.uniform1f(BU.C1,X.full);gl.uniform1f(BU.TP,X.taps);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.useProgram(pr)}}}
/* Тяжёлый корабль: вода давит на всю длину корпуса, а масса отвечает с опозданием. Короткие волны он режет носом, на длинных медленно поднимается и оседает.
   st — память корабля; возвращает y (подъём, пиксели), p (нос вверх, рад), r (правый борт вверх, рад), im (насколько вода выше корпуса, пиксели), slam (удар носом о волну 0…1). Откат: ?heavy=0 или localStorage heavy=0 */
var BODY={len:25,beam:8,heave:[1.75,.72],pitch:[1.6,.62],roll:[1.25,.55],pitchK:1.5,rollK:.9,maxP:.13,maxR:.10,slam:[.60,1.45]}; // длина и ширина, м; [собственная частота, рад/с; затухание]; усиление наклонов; порог и полная сила удара, м
function heavy(){try{var m=/[?&]heavy=([01])/.exec(location.search);return m?m[1]==='1':localStorage.getItem('heavy')!=='0'}catch(e){return true}}
function spring(o,k,t,c,dt){o[k+'v']+=(c[0]*c[0]*(t-o[k])-2*c[1]*c[0]*o[k+'v'])*dt;o[k]+=o[k+'v']*dt}
function float(st,sea,x,y,dt,seed){var q=sea&&sea.at?sea.at(x,y):null,T=performance.now()/1000,B=BODY,L=B.len/2,h;if(q)h=function(a,b){return sea.wh(q.X+a,q.D+b)};else{q={px:st.px0||6};h=function(a,b){return .7*Math.sin(T*.9+seed*1.7-b*.09)+.3*Math.sin(T*.6+seed+a*.12)}} // без нового моря — спокойная длинная зыбь
 var f=(h(0,L)+h(0,L*.55))/2,m=h(0,0),a=(h(0,-L)+h(0,-L*.55))/2,l=h(-B.beam/2,0),r=h(B.beam/2,0),Y=(f+m*1.4+a)/3.4,tp=Math.max(-.2,Math.min(.2,(f-a)/(L*1.55)*B.pitchK)),tr=Math.max(-.2,Math.min(.2,(r-l)/B.beam*B.rollK));
 if(st.h==null){st.h=Y;st.hv=0;st.a=tp;st.av=0;st.b=tr;st.bv=0;st.sl=0}
 for(var n=Math.max(1,Math.ceil(dt/.02)),i=0,d=dt/n;i<n;i++){spring(st,'h',Y,B.heave,d);spring(st,'a',tp,B.pitch,d);spring(st,'b',tr,B.roll,d)}
 var dig=h(0,L)-(st.h+st.a/B.pitchK*L),k=Math.max(0,Math.min(1,(dig-B.slam[0])/(B.slam[1]-B.slam[0])));st.hit=k>.3&&!st.on;if(k>.3)st.on=1;else if(k<.1)st.on=0;if(st.hit)st.sl=Math.max(st.sl,.45+.55*k);st.sl*=Math.exp(-dt*1.7);
 return{y:st.h*q.px,p:Math.max(-B.maxP,Math.min(B.maxP,st.a)),r:Math.max(-B.maxR,Math.min(B.maxR,st.b)),im:(m-st.h)*q.px,slam:st.sl,hit:st.hit}}
window.RSEA={on:on(),make:make,heavy:heavy(),float:float,BODY:BODY};
})();
