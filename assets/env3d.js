// Карта окружения для 3D-моделей палубы: металл и мокрое дерево ловят блики неба и моря (PBR-карты металла/шероховатости без неё почти не видны).
// Общая для deck3d.js, rex3d.js, aspid3d.js. Откат: ?pbr=0 или localStorage pbr=0
export function addEnv(THREE,R,sc,o){
  try{if(/[?&]pbr=0/.test(location.search)||localStorage.getItem('pbr')==='0')return false}catch(e){}
  try{
    const c=h=>new THREE.Color(h),es=new THREE.Scene(),m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{a:{value:c(o.hor)},b:{value:c(o.top)},s:{value:c(o.sea)},g:{value:c(o.sun)},d:{value:new THREE.Vector3(...o.dir).normalize()}},
      vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec3 vD;uniform vec3 a,b,s,g,d;void main(){vec3 v=normalize(vD);float y=v.y;vec3 k=y>0.?mix(a,b,smoothstep(0.,.7,y)):mix(a*.45,s,smoothstep(0.,-.35,y));k+=g*(pow(max(dot(v,d),0.),50.)*5.+pow(max(dot(v,d),0.),6.)*.5);gl_FragColor=vec4(k,1.);}'});
    es.add(new THREE.Mesh(new THREE.SphereGeometry(50,32,16),m));const p=new THREE.PMREMGenerator(R);sc.environment=p.fromScene(es,.03).texture;sc.environmentIntensity=o.k;p.dispose();
    sc.traverse(l=>{if(l.isHemisphereLight)l.intensity*=o.hemi});return true
  }catch(e){return false}}
