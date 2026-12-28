/* Живая вода для палубной сцены: шейдер моря из гонки (assets/race/index.html), цвета берутся с фона сцены.
   DKSEA.update(o) вызывается после каждой отрисовки палубы; холст живёт между перерисовками. */
(function(g){
var FS='precision highp float;uniform vec2 R;uniform float HZ,YB,S,CX,ZOOM,T,P0,ZMAX;uniform vec3 SH,CD,CM,CH;\n'+
'uniform sampler2D NZ;float hs(vec2 p){return texture2D(NZ,(floor(p)+.5)/256.).r;}\n'+ // шум из текстуры: формула на мобильных чипах давала квадраты
'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NZ,(i+f+.5)/256.).r;}\n'+
'float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}\n'+
'float H(vec2 q){return fb(q*vec2(3.2,.16))+.45*fb(q*vec2(7.,.5)+vec2(T*.15,0.));}\n'+
'void main(){float y=R.y-gl_FragCoord.y;float v=(y-HZ)/(YB-HZ);if(v<=0.){gl_FragColor=vec4(CH,1.);return;}\n'+
'float p=pow(clamp(v,0.,1.),1./1.55);float z=ZMAX*(1.-p/P0);float wz=S+z;\n'+
'float k=R.x*ZOOM*(.28+.72*p);float wx=CX+(gl_FragCoord.x-R.x*.5)/k;\n'+
'vec2 q=vec2(wx,wz);float e=.03;float h0=H(q);float hx=H(q+vec2(e,0.))-h0;float hz=H(q+vec2(0.,e*6.))-h0;\n'+
'float far=1.-smoothstep(0.,.9,v);\n'+
'vec3 col=mix(CD,CM,smoothstep(.25,.85,h0));\n'+
'float sx=(gl_FragCoord.x/R.x-.5);float cone=exp(-sx*sx*(5.+30.*v));\n'+
'float gls=pow(clamp(.5+(hx*9.+hz*3.),0.,1.),5.)*cone*(1.6-v)*1.5;\n'+
'col+=(CH*.9+.2)*gls*(.18+.4*far);\n'+
'col=mix(col,CH,pow(far,2.0)*.55);\n'+
'float cr=smoothstep(.62,.9,h0)*smoothstep(.3,.7,fb(q*vec2(10.,1.6)));col+=vec3(.75,.85,.9)*cr*(.3+.35*(1.-far));\n'+
'float wk=0.,wd=0.;if(SH.z>0.){float d=SH.y-.8-wz;float dx=wx-SH.x;float f=SH.z;\n'+
'if(d>-2.8&&d<34.){float dd=max(d,0.);float ad=abs(dx);\n'+
'float n1=fb(vec2(wx*26.+T*.35,wz*1.3));float n2=fb(vec2(wx*55.-T*.2,wz*2.6+3.));\n'+
'float tw=.05+.0042*dd;float turb=smoothstep(tw,tw*.35,ad)*(1.-smoothstep(1.,26.,dd))*smoothstep(-2.8,0.,d);\n'+
'float foam=turb*smoothstep(.2,.5,n1*.65+n2*.5)*1.7;\n'+
'float w=.075+.0034*dd;float arm=smoothstep(.026+.001*dd,0.,abs(ad-w))*(1.-smoothstep(4.,34.,dd))*smoothstep(0.,3.,d);\n'+
'foam+=arm*smoothstep(.25,.55,n1*.55+n2*.55)*1.4;\n'+
'float sp=smoothstep(.07+.003*dd,.02,abs(ad-w*1.5))*(1.-smoothstep(2.,30.,dd))*smoothstep(.5,4.,d);foam+=sp*smoothstep(.62,.84,n2)*.8;\n'+
'wk+=foam*f;wd+=turb*.5*f;}}\n'+
'col*=1.-clamp(wd,0.,.5)*.3;col=mix(col,vec3(.92,.96,1.),clamp(wk,0.,1.)*.8);\n'+
'col*=1.-.3*smoothstep(.55,1.,v)*(1.-cone);\n'+
'gl_FragColor=vec4(col,1.);}';
var P0=.68,ZMAX=62,ZOOM=1.7,Q=.6,FPS=28;
var cv=null,gl=null,U=null,ok=null,S0=0,T0=0,last=0,raf=0,SAIL=null,st={W:0,H:0,Yh:0,sy:0,sx:.5,on:0,Z:ZOOM},cache={},cols={d:[.03,.07,.1],m:[.07,.17,.22],h:[.5,.3,.2]};
function init(){
  if(ok!==null)return ok;
  try{cv=document.createElement('canvas');cv.className='dksea';
    gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return ok=false;
    function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return null}return o}
    var a=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),b=sh(gl.FRAGMENT_SHADER,FS);if(!a||!b)return ok=false;
    var pr=gl.createProgram();gl.attachShader(pr,a);gl.attachShader(pr,b);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return ok=false;gl.useProgram(pr);
    (function(){var n=256,d=new Uint8Array(n*n),s=1234567,t=gl.createTexture();for(var i=0;i<n*n;i++){s=(s*16807)%2147483647;d[i]=(s>>8)&255}gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,n,n,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,d);[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(function(f){gl.texParameteri(gl.TEXTURE_2D,f,gl.LINEAR)});[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(f){gl.texParameteri(gl.TEXTURE_2D,f,gl.REPEAT)});gl.uniform1i(gl.getUniformLocation(pr,'NZ'),0)})();
    var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
    U={};['R','HZ','YB','S','CX','ZOOM','T','P0','ZMAX','SH','CD','CM','CH'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});
    cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ok=false;if(cv.parentNode)cv.remove()});
    return ok=true}catch(e){return ok=false}}
// цвета воды с самой картинки фона: полоса у горизонта, середина, низ
function sample(src,hf,done){
  if(cache[src]){done(cache[src]);return}
  var im=new Image();im.onload=function(){try{var c=document.createElement('canvas');c.width=6;c.height=40;var x=c.getContext('2d');x.drawImage(im,0,0,6,40);
    function row(f){var y=Math.max(0,Math.min(39,Math.round(f*40))),d=x.getImageData(0,y,6,1).data,r=0,g1=0,b=0;for(var i=0;i<6;i++){r+=d[i*4];g1+=d[i*4+1];b+=d[i*4+2]}return[r/1530,g1/1530,b/1530]}
    var c1={h:row(hf+.03),m:row(hf+(1-hf)*.45),d:row(.97)};
    // вода темнее картинки: подтягиваем низ вниз, середину слегка
    c1.d=c1.d.map(function(v){return v*.45});c1.m=c1.m.map(function(v){return v*.7});cache[src]=c1;done(c1)}catch(e){}};
  im.src=src}
function size(){
  var w=st.W,h=Math.max(8,st.H-st.Yh);
  cv.style.cssText='position:absolute;left:0;top:'+st.Yh+'px;width:'+w+'px;height:'+h+'px;pointer-events:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 17%);mask-image:linear-gradient(180deg,transparent,#000 17%)';
  var nw=Math.round(w*Q),nh=Math.round(h*Q);if(cv.width!==nw||cv.height!==nh){cv.width=nw;cv.height=nh}gl.viewport(0,0,cv.width,cv.height)}
function draw(now){
  raf=0;if(!cv||!cv.isConnected||document.hidden||!cv.offsetParent){st.on=0;return}
  raf=requestAnimationFrame(draw);if(window.WX3ON||now-last<1000/FPS)return;var dt=Math.min(.1,(now-last)/1000);last=now;S0+=dt*1.6;T0+=dt;
  var k=Q,v=Math.max(.05,Math.min(1,(st.sy-st.Yh)/(st.H-st.Yh))),p=Math.pow(v,1/1.55),z=ZMAX*(1-p/P0);
  gl.uniform2f(U.R,cv.width,cv.height+st.Yh*k);gl.uniform1f(U.HZ,st.Yh*k);gl.uniform1f(U.YB,st.H*k);
  gl.uniform1f(U.S,S0);gl.uniform1f(U.CX,.5);gl.uniform1f(U.ZOOM,st.Z);gl.uniform1f(U.T,T0);gl.uniform1f(U.P0,P0);gl.uniform1f(U.ZMAX,ZMAX);
  var sx=st.sx,sy=st.sy,f=st.sy>0?.6:0;
  if(SAIL){var t=(performance.now()-SAIL.t0)/SAIL.dur;if(t>=1){SAIL=null}else{var e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,py=SAIL.y0+(SAIL.y1-SAIL.y0)*e,px=SAIL.x0+(SAIL.x1-SAIL.x0)*e;if(SAIL.at){var a=SAIL.at(t);px=SAIL.x0+a.x;py=SAIL.y0+a.y}
    var vv=Math.max(.05,Math.min(1,(py-st.Yh)/(st.H-st.Yh))),pp=Math.pow(vv,1/1.55);sy=py;sx=.5+(px-st.W/2)/(st.W*st.Z*(.28+.72*pp));f=Math.min(1,.6+t*3)}}
  if(sy!==st.sy){var v2=Math.max(.05,Math.min(1,(sy-st.Yh)/(st.H-st.Yh))),p2=Math.pow(v2,1/1.55);z=ZMAX*(1-p2/P0)}
  gl.uniform3f(U.SH,sx,S0+z+.8,f);gl.uniform3fv(U.CD,cols.d);gl.uniform3fv(U.CM,cols.m);gl.uniform3fv(U.CH,cols.h);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
g.DKSEA={
  // o: z — контейнер сцены (.dkz), before — узел, перед которым вставить холст, W,H,Yh — размеры/горизонт в px,
  //    sy — y ватерлинии корабля игрока (px), sx — его x в долях ширины, bg — путь картинки фона, hf — доля горизонта на ней
  update:function(o){
    if(!init()||!o||!o.z)return false;
    st.W=o.W;st.H=o.H;st.Z=ZOOM*(o.W/o.H>1?.5/(o.W/o.H):1);/* широкий экран (консоль): масштаб воды по высоте, как на телефоне, иначе рябь растягивается по горизонтали */st.Yh=o.Yh+o.H*.035;st.sy=o.sy||0;st.sx=o.sx==null?.5:o.sx;
    if(cv.parentNode!==o.z||(o.before&&cv.nextSibling!==o.before))o.z.insertBefore(cv,o.before||null);
    size();
    if(o.bg)sample(o.bg,o.hf||.4,function(c){cols.d=c.d;cols.m=c.m;cols.h=c.h});
    if(!raf){st.on=1;last=0;raf=requestAnimationFrame(draw)}
    return true},
  // кильватер плывущего корабля: ватерлиния идёт из (x0,y0) в (x1,y1) за dur мс; true — вода включена и след рисует шейдер
  sail:function(o){if(!ok||!cv||!cv.isConnected||!cv.offsetParent||!o)return false;SAIL={t0:performance.now(),dur:o.dur,x0:o.x0,y0:o.y0,x1:o.x1,y1:o.y1,at:o.at};return true},
  off:function(){if(cv&&cv.parentNode)cv.remove();if(raf){cancelAnimationFrame(raf);raf=0}},
  get ok(){return ok}};
})(window);
