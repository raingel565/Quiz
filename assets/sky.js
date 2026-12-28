/* Небо гонки и заплыва (позже — и погоды): атмосфера, солнце с ореолом, облака и дымка считаются в шейдере по направлению взгляда, без развёртки — швов нет.
   Шум берётся из готовой текстуры, а не из формулы fract/sin: на мобильных видеочипах формула давала разный результат для соседних точек (квадраты и вертикальный шов).
   Настройки — SKYX.presets: sunElevation (градусы), цвета, облачность. Откат: ?sky=0 или localStorage sky=0 — прежнее небо. */
(function(){
var P={
 sunset:{sunElevation:7.2,sunSize:2.0,sun:[1,.66,.30],sunPower:1,horizon:[.80,.27,.065],mid:[.36,.095,.115],zenith:[.030,.030,.125],haze:[.86,.33,.085],hazeFar:[.25,.075,.11],hazeWidth:15,
   cloudCover:.50,cloudDensity:.94,cloudSpeed:.010,cloudLit:[.80,.23,.085],cloudShade:[.050,.018,.062],silver:[1.35,.62,.22],cirrus:.30,stars:0,exposure:.78},
 night:{sunElevation:13,sunSize:1.9,sun:[.62,.78,1],sunPower:.30,horizon:[.022,.062,.115],mid:[.010,.028,.072],zenith:[.002,.005,.018],haze:[.030,.085,.145],hazeFar:[.010,.030,.060],hazeWidth:12,
   cloudCover:.48,cloudDensity:.88,cloudSpeed:.010,cloudLit:[.050,.085,.15],cloudShade:[.004,.008,.020],silver:[.42,.60,.95],cirrus:.22,stars:1,exposure:.95},
 day:{sunElevation:25,sunSize:1.8,sun:[1,.93,.78],sunPower:.9,horizon:[.30,.47,.68],mid:[.085,.23,.55],zenith:[.020,.075,.30],haze:[.42,.56,.70],hazeFar:[.28,.43,.62],hazeWidth:12,
   cloudCover:.46,cloudDensity:.92,cloudSpeed:.012,cloudLit:[.80,.80,.80],cloudShade:[.17,.23,.34],silver:[1.1,1.05,.92],cirrus:.40,stars:0,exposure:1.0},
 storm:{sunElevation:16,sunSize:0,sun:[.45,.55,.70],sunPower:.10,horizon:[.055,.078,.10],mid:[.030,.043,.058],zenith:[.008,.012,.018],haze:[.070,.095,.118],hazeFar:[.042,.060,.078],hazeWidth:7,
   cloudCover:.74,cloudDensity:1,cloudSpeed:.030,cloudLit:[.090,.115,.145],cloudShade:[.006,.009,.014],silver:[.22,.28,.36],cirrus:0,stars:0,exposure:.62}};
var FOV=.80; // «фокус»: насколько широк угол обзора по вертикали
function on(){try{var m=/[?&]sky=([01])/.exec(location.search);return m?m[1]==='1':localStorage.getItem('sky')!=='0'}catch(e){return true}}
// один выбор из текстуры = гладкий шум; одинаково на любом чипе
var NOISE='uniform sampler2D NZ;\n'+
'float hs(vec2 p){return texture2D(NZ,(floor(p)+.5)/256.).r;}\n'+
'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}\n';
var TONE='vec3 tone(vec3 x){x*=EXPO;x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);return pow(x,vec3(1./2.2));}\n';
// цвет дымки на горизонте — общий для неба и воды, поэтому стык не виден. x — вбок от солнца
var HAZE='uniform vec3 cHz,cHf;uniform float EXPO;\nvec3 hazeAt(float x){float a=pow(max(1./sqrt(1.+x*x/('+(FOV*FOV).toFixed(4)+')),0.),5.);return mix(cHf,cHz,a);}\n';
var FS='precision highp float;uniform vec2 R;uniform float HZ,HH,T,CX,PR;uniform vec3 SD,cS,cH,cM,cZ,cL,cD,cV;uniform vec4 K1,K2;\n'+NOISE+HAZE+TONE+
'float fb3(vec2 p){return vn(p)*.55+vn(p*2.03+vec2(7.1,3.7))*.28+vn(p*4.1+vec2(1.3,9.2))*.17;}\n'+
'float fb4(vec2 p){return vn(p)*.46+vn(p*2.03+vec2(7.1,3.7))*.27+vn(p*4.13+vec2(1.3,9.2))*.16+vn(p*8.7+vec2(5.7,2.1))*.11;}\n'+
'void main(){float y=R.y-gl_FragCoord.y;vec3 d=normalize(vec3((gl_FragCoord.x-R.x*.5)/(HH*.5),(HZ-y)/(HH*.5),'+FOV.toFixed(2)+'));\n'+
'float h=max(d.y,0.),mu=max(dot(d,SD),0.);vec3 hz=hazeAt(d.x/d.z*'+FOV.toFixed(2)+');\n'+
// атмосфера: чем ближе к солнцу по азимуту, тем теплее низ неба
'float az=pow(max(dot(normalize(d.xz),normalize(SD.xz)),0.),6.);\n'+
'vec3 lo=mix(cM*.8+cHf*.35,cH,.35+.65*az);vec3 sky=mix(lo,cM,smoothstep(.0,.20+.07*az,h));sky=mix(sky,cZ,smoothstep(.10,.62,h));\n'+
// ореол Ми: широкий, средний и узкий
'float P0s=K1.w;sky+=cS*(pow(mu,10.)*.05+pow(mu,60.)*.16+pow(mu,300.)*.40+pow(mu,1500.)*1.1)*P0s;\n'+
'if(K2.w>.5){vec2 g=d.xy/d.z*150.;float s=hs(g);vec2 q=fract(g)-.5;sky+=vec3(.75,.86,1.)*smoothstep(.985,1.,s)*smoothstep(.30,.0,length(q))*(.55+.45*sin(T*2.+s*900.))*smoothstep(.05,.3,h);}\n'+
'float cov=0.;\n'+
'if(h>.004){float ip=1./(d.y+.075);vec2 w=vec2(T*K1.z,-T*K1.z*.35),uv=vec2(d.x*ip-(CX-.5)*.35,d.z*ip);\n'+
// высокие перистые: вытянутые полосы
'float ci=vn(uv*vec2(.9,3.4)+w*1.7+31.)*.6+vn(uv*vec2(2.3,8.)+w*2.4)*.4;ci=smoothstep(.50,.92,ci)*K2.x*smoothstep(.03,.16,h);sky=mix(sky,cL*.75+cV*pow(mu,5.)*.45,ci);\n'+
// кучевые: плотность, вторая проба в сторону солнца — освещённость
'vec2 p=uv*vec2(1.35,1.75)+w;float wr=vn(p*.55+vec2(3.1,8.4));p+=(wr-.5)*1.1;float n=fb4(p);vec2 sdv=normalize(vec2(SD.x*ip-uv.x*.35,1.4));float n2=fb3(p+sdv*.34);\n'+
'float c0=1.-K1.x;float den=smoothstep(c0*.72+.06,c0*.72+.36,n);cov=den*K1.y*smoothstep(.0,.085,h);\n'+
'float lit=clamp(.36+(n-n2)*3.6-den*.22,0.,1.);float und=smoothstep(.05,.5,h);\n'+
'vec3 cl=mix(cD,cL,lit*(1.-.45*und)*(.45+.55*az)+.10*(1.-und));cl=mix(cl,sky,.12);\n'+
// серебряная кромка: тонкий край облака, обращённый к солнцу
'float ed=den*(1.-den)*4.;cl+=cV*(ed*(.05+pow(mu,16.)*.85)*(.25+.75*lit)+pow(mu,70.)*(1.-den*.7)*.45)*P0s;\n'+
'sky=mix(sky,cl,cov);}\n'+
// диск солнца поверх атмосферы, тонкие облака его приглушают
'float an=acos(clamp(mu,0.,1.));sky+=cS*smoothstep(K2.y,K2.y*.72,an)*7.*P0s*(1.-cov*.82);\n'+
// дымка растворяет линию горизонта
'float hf=exp(-abs(d.y)*K2.z);sky=mix(sky,hz,hf);if(d.y<0.)sky=hz;\n'+
'vec3 o=tone(sky);o+=(hs(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(o,1.);}';
function noiseTex(gl){var n=256,d=new Uint8Array(n*n),s=1234567;for(var i=0;i<n*n;i++){s=(s*16807)%2147483647;d[i]=(s>>8)&255}
  var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,n,n,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,d);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);return t}
function hazeU(gl,pr,c){gl.uniform1i(gl.getUniformLocation(pr,'NZ'),0);gl.uniform3fv(gl.getUniformLocation(pr,'cHz'),c.haze);gl.uniform3fv(gl.getUniformLocation(pr,'cHf'),c.hazeFar);gl.uniform1f(gl.getUniformLocation(pr,'EXPO'),c.exposure)}
if(on()){var st=document.createElement('style');st.textContent='html.skyn .vig{background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 55%,rgba(0,0,0,.42) 100%)}';document.head.appendChild(st);document.documentElement.classList.add('skyn')}
window.SKYX={on:on(),presets:P,cur:'sunset',
 // небо: тот же интерфейс, что у прежнего SKYGL
 make:function(id,name){this.cur=name;var cv=document.createElement('canvas');cv.id=id;var gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl)return null;
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn('sky',gl.getShaderInfoLog(o));return null}return o}
  var a=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),b=sh(gl.FRAGMENT_SHADER,FS);if(!a||!b)return null;var pr=gl.createProgram();gl.attachShader(pr,a);gl.attachShader(pr,b);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);noiseTex(gl);
  var U={};['R','HZ','HH','T','CX','PR','SD','cS','cH','cM','cZ','cL','cD','cV','K1','K2'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});var q=.6,fr=0;
  function set(c){var e=c.sunElevation*Math.PI/180;hazeU(gl,pr,c);gl.uniform3f(U.SD,0,Math.sin(e),Math.cos(e));[['cS','sun'],['cH','horizon'],['cM','mid'],['cZ','zenith'],['cL','cloudLit'],['cD','cloudShade'],['cV','silver']].forEach(function(k){gl.uniform3fv(U[k[0]],c[k[1]])});
   gl.uniform4f(U.K1,c.cloudCover,c.cloudDensity,c.cloudSpeed,c.sunPower);gl.uniform4f(U.K2,c.cirrus,c.sunSize*Math.PI/180,c.hazeWidth,c.stars)}
  set(P[name]);
  return{cv:cv,set:function(c){set(c);fr=0},setTier:function(t){q=[.6,.45,.34][Math.min(2,t)];if(this.W)this.size(this.W,this.H,this.hz)},
   size:function(W,H,hz){var h=hz+H*.13;this.W=W;this.H=H;this.hz=hz;cv.style.cssText='position:absolute;left:0;top:0;width:'+W+'px;height:'+h+'px;pointer-events:none';var k=q*Math.min(1.5,Math.max(1,900/Math.max(W,1)*.75));if(W*k>1100)k=1100/W;this.k=k;cv.width=Math.round(W*k);cv.height=Math.round(h*k);gl.viewport(0,0,cv.width,cv.height);fr=0},
   draw:function(T,CX,PR){if((fr++&1)&&fr>2)return;var k=this.k;gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.HZ,this.hz*k);gl.uniform1f(U.HH,this.H*k);gl.uniform1f(U.T,T%3600);gl.uniform1f(U.CX,CX);gl.uniform1f(U.PR,PR);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}},
 // вода: шум из текстуры и та же дымка у горизонта, что у неба
 sea:function(fs){var a=fs.indexOf('float hs(vec2 p)'),b=fs.indexOf('float fb(vec2 p)');fs=fs.slice(0,a)+NOISE+HAZE+TONE+fs.slice(b);
  var i=fs.indexOf('float wk=0.;float wd=0.;');return fs.slice(0,i)+'{vec3 hc=tone(hazeAt(pxw));float hm=exp(-v*13.);col=mix(col,hc,clamp(hm*1.02,0.,1.));col+=hc*exp(-v*4.5)*exp(-pxw*pxw*5.)*.16;}\n'+fs.slice(i)},
 seaBind:function(gl,pr,name){noiseTex(gl);hazeU(gl,pr,P[name])}};
})();
