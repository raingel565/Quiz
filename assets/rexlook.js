// Внешность Рексуса, общая для палубы (rex3d.js) и кооператива (coopship): рельеф из текстуры, затенение снизу, холодные тени и тёплый свет, контровой край.
// U — настройки сцены: uHz — цвет и сила воздуха, uRm/uRd — цвет и направление контрового света, uYb — высоты затенения (мир), uTn — сила цветного тонирования, uBs — масштаб модели для рельефа
import * as THREE from 'three';
export const U={uHz:{value:new THREE.Vector4()},uRm:{value:new THREE.Vector3()},uRd:{value:new THREE.Vector3()},uYb:{value:new THREE.Vector2()},uT:{value:0},uTn:{value:1},uBs:{value:1}};
// лепка формы: рельеф из текстуры, затенение снизу и в складках, холодные тени и тёплый свет, контровой край, воздух у воды
export function sculpt(m){const ob=m.onBeforeCompile,kk=m.customProgramCacheKey();
  m.onBeforeCompile=function(sh,re){ob&&ob.call(this,sh,re);Object.assign(sh.uniforms,U);
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform vec4 uHz;uniform vec3 uRm,uRd;uniform vec2 uYb;uniform float uTn,uBs;')
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);vec3 g=sign(dt)*(dFdx(l)*r1+dFdy(l)*r2);normal=normalize(max(abs(dt),1e-9)*normal-clamp(g*.016*uBs,-abs(dt)*.9,abs(dt)*.9));}`)
     .replace('#include <lights_physical_fragment>',`{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,1.12);diffuseColor.rgb*=mix(.78,1.,smoothstep(.02,.20,l))*1.3;}
#include <lights_physical_fragment>`)
     .replace('#include <opaque_fragment>',`{vec3 wn=inverseTransformDirection(normal,viewMatrix);float h=smoothstep(uYb.x,uYb.y,vWp.y),ao=mix(.50,1.,h)*mix(.60,1.,smoothstep(-.9,.35,wn.y));outgoingLight=(outgoingLight-totalEmissiveRadiance)*ao;
float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);outgoingLight+=uRm*pow(1.-nv,3.2)*smoothstep(-.15,.75,dot(wn,uRd))*.55;
float L=dot(outgoingLight,vec3(.3,.59,.11));outgoingLight*=mix(mix(vec3(1.02,.98,1.),vec3(.80,.86,1.22),uTn),vec3(1.05,1.,.95),smoothstep(.02,.42,L));outgoingLight+=totalEmissiveRadiance*.62;
outgoingLight=mix(outgoingLight,uHz.rgb,uHz.a*mix(2.3,.75,smoothstep(uYb.x,uYb.x+.42,vWp.y)));}
#include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>'rexs-'+kk;m.needsUpdate=true;return m}
