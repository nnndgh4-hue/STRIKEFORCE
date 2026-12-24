/* ===== CHAT B: hg83 = darker, real-looking blood (same amount); dirty Hunger Games medkits and real ammo cans you pick up
   with a first-person animation on the warehouse; and the knife-fight takedown (1 in 6 close knife fights) ===== */
/* ---------- blood: deep dark red, wet and clotted, with darker dried rims (only the look changes, not how much) ---------- */
const BLD={done:new Set()};
function bldPatch(m){if(!m||!m.material||BLD.done.has(m.material))return;BLD.done.add(m.material);if(!m.material.map)return;const mt=m.material;mt.color=new THREE.Color(.5,.36,.36);
 mt.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nfloat bh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float bn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bh(i),bh(i+vec2(1,0)),f.x),mix(bh(i+vec2(0,1)),bh(i+vec2(1,1)),f.x),f.y);}')
  .replace('#include <map_fragment>',`#include <map_fragment>
  {float n=bn(vUv*9.)*.55+bn(vUv*23.)*.3+bn(vUv*61.)*.15;float a=diffuseColor.a;
   /* clotted darker blobs, a thin dried rim at the edge, a faint wet sheen in the middle */
   diffuseColor.rgb*=mix(.55,1.1,n);diffuseColor.rgb*=mix(.55,1.,smoothstep(.15,.55,a));diffuseColor.rgb+=vec3(.05,.015,.015)*smoothstep(.75,1.,a)*smoothstep(.6,.9,n);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.75,.85,.85),.3);}`)};mt.customProgramCacheKey=()=>'bld';mt.needsUpdate=true}
(function bldLoop(){requestAnimationFrame(bldLoop);try{if(typeof SB!=='undefined'&&SB.ok){(SB.ms||[]).forEach(bldPatch);if(SB.pm)bldPatch(SB.pm)}if(typeof DEC!=='undefined')bldPatch(DEC);if(typeof bMat!=='undefined'&&!bMat._bld){bMat._bld=1;bMat.color.setHex(0x3a0405)}}catch(e){}})();
/* ---------- pickups: dirty, used-looking models ---------- */
function pkGrime(o,k){o.traverse(x=>{if(!x.isMesh||!x.material||x.material._grime)return;const m=x.material=x.material.clone();m._grime=1;m.roughness=Math.min(1,(m.roughness||.6)+.2);
 m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 pkP;').replace('#include <begin_vertex>','#include <begin_vertex>\npkP=position;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 pkP;float ph(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}float pn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(ph(i),ph(i+vec3(1,0,0)),f.x),mix(ph(i+vec3(0,1,0)),ph(i+vec3(1,1,0)),f.x),f.y),mix(mix(ph(i+vec3(0,0,1)),ph(i+vec3(1,0,1)),f.x),mix(ph(i+vec3(0,1,1)),ph(i+vec3(1,1,1)),f.x),f.y),f.z);}')
   .replace('#include <color_fragment>',`#include <color_fragment>
   {float g=pn(pkP*38.)*.6+pn(pkP*110.)*.4;float d=smoothstep(.45,.85,g);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.55,.48,.4)+vec3(.04,.03,.02),d*${(k||.55).toFixed(2)});diffuseColor.rgb*=.86+.14*pn(pkP*9.);}`)};m.customProgramCacheKey=()=>'pk'+k;m.needsUpdate=true})}
/* a real 9mm ammo can: olive drab steel, latch, handle, stencil, scuffs */
function pkAmmoTex(){if(pkAmmoTex.t)return pkAmmoTex.t;const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle='#4b5131';g.fillRect(0,0,256,128);
 for(let i=0;i<500;i++){g.fillStyle=`rgba(${Math.random()<.5?'30,30,18':'110,100,70'},${Math.random()*.12})`;g.fillRect(Math.random()*256,Math.random()*128,1+Math.random()*4,1+Math.random()*3)}
 g.fillStyle='#d7c25a';g.font='bold 20px monospace';g.fillText('CTG 9MM',58,52);g.font='bold 12px monospace';g.fillText('BALL M882  1000 RDS',42,74);g.fillText('LOT WCC-24A',72,92);
 for(let i=0;i<40;i++){g.strokeStyle=`rgba(170,160,130,${Math.random()*.35})`;g.lineWidth=.5+Math.random();g.beginPath();const x=Math.random()*256,y=Math.random()*128;g.moveTo(x,y);g.lineTo(x+Math.random()*30-15,y+Math.random()*10-5);g.stroke()}
 for(let i=0;i<14;i++){const x=Math.random()*256,y=Math.random()*128,r=3+Math.random()*10,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(110,55,25,.55)');gr.addColorStop(1,'rgba(110,55,25,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return pkAmmoTex.t=t}
function pkAmmoCan(){const G=new THREE.Group(),od=new THREE.MeshStandardMaterial({color:0x6f8a30,map:pkAmmoTex(),roughness:.7,metalness:.3}),dk=new THREE.MeshStandardMaterial({color:0x3b3f28,roughness:.6,metalness:.45});
 const b=new THREE.Mesh(new THREE.BoxGeometry(.28,.18,.12),od);b.position.y=.09;G.add(b);const lid=new THREE.Mesh(new THREE.BoxGeometry(.29,.025,.13),dk);lid.position.y=.19;G.add(lid);
 const h=new THREE.Mesh(new THREE.TorusGeometry(.045,.008,6,14,Math.PI),dk);h.position.set(0,.2,0);G.add(h);const la=new THREE.Mesh(new THREE.BoxGeometry(.03,.05,.02),dk);la.position.set(.15,.16,0);G.add(la);
 G.traverse(o=>{if(o.isMesh)o.castShadow=true});pkGrime(G,.45);return G}
/* medkits: the Hunger Games first-aid kit, dirty and used */
{const _m=mnMedModel;mnMedModel=function(kind){let g;try{if(kind==='medpack'&&typeof hgKitMesh==='function'){g=hgKitMesh();g.scale.setScalar(1.05)}else g=_m(kind)}catch(e){g=_m(kind)}pkGrime(g,.6);return g}}
/* ammo packs on the warehouse: swap the pack model for an ammo can when the map is built */
(function pkSwapLoop(){requestAnimationFrame(pkSwapLoop);try{if(!whOn()||!crates)return;crates.forEach(c=>{if(c.pkCan||!c.pk)return;c.pkCan=1;c.pk.children.forEach(o=>o.visible=false);const can=pkAmmoCan();can.scale.setScalar(1.25);c.pk.add(can)})}catch(e){}})();
/* ---------- first-person pickup animation (warehouse): the left hand brings the item up, uses it, puts it away ---------- */
const PKA={t:-1,kind:'',m:null};
{const _t=toast;toast=function(s){try{if(whOn()&&state==='play'&&typeof s==='string'){const k=/MED PACK/.test(s)?'medpack':/BANDAGE/.test(s)?'bandage':/PAINKILLER/.test(s)?'pills':/AMMO/.test(s)?'ammo':'';if(k)pkStart(k)}}catch(e){}return _t.apply(this,arguments)}}
function pkStart(k){if(!FPW.g)return;if(PKA.m){FPW.g.remove(PKA.m);PKA.m=null}PKA.kind=k;PKA.t=0;let m;try{m=k==='ammo'?pkAmmoCan():mnMedModel(k)}catch(e){m=new THREE.Group()}m.scale.multiplyScalar(k==='ammo'?.55:.75);m.traverse(o=>{if(o.isMesh){o.castShadow=false;o.frustumCulled=false;o.renderOrder=2}});FPW.g.add(m);PKA.m=m;try{snd(k==='ammo'?520:340,.12,'triangle',.12)}catch(e){}}
function pkUpdate(dt){if(PKA.t<0||!PKA.m)return null;PKA.t+=dt;const T=PKA.kind==='ammo'?1.0:1.25,t=PKA.t/T;if(t>=1){FPW.g.remove(PKA.m);PKA.m=null;PKA.t=-1;return null}
 /* up from below the screen, hold and turn (open / tear / pop), then down and away */
 const up=Math.min(1,t/.28),dn=Math.max(0,(t-.72)/.28),e=up*up*(3-2*up)*(1-dn*dn);const p=FPV(-.11+e*.03,-.45+e*.27,-.32+e*.02);const m=PKA.m;m.position.copy(p);m.rotation.set(-.6+e*.4+Math.sin(t*14)*.04*e,.5-e*.3,(PKA.kind==='ammo'?.2:0)+Math.sin(t*9)*.05);
 return{p:p.clone().add(FPV(0,-.05,.04)),e}}
{const _fu=fpUpdate;fpUpdate=function(dt){_fu(dt);try{if(!FPW.g||!FPW.g.visible)return;const r=pkUpdate(dt);if(r&&r.e>.02){/* the left hand holds the item; the pistol dips a little */const L_=fpHandQ('L',FPV(.2,.4,-1).normalize(),FPV(0,1,0),1);fpArm('L',FPV(-.15,-.29,.03),r.p,L_.q,FPV(-.6,-.5,.2));FPW.pis.position.y-=.03*r.e;FPW.s.mesh.updateMatrixWorld(true)}}catch(e){}}}
