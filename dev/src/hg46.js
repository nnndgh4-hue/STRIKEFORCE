// ===== hg46: base game: first-person arms and hands on firearms =====
const SZ={arms:null,cache:{}};
function szArmMesh(side){const v=((CH[SV.eq.ch]||CH[0]).v)||0,m=new THREE.Mesh(sgeo(side?'fL':'fR'),smat(v));m.frustumCulled=false;m.castShadow=false;m.renderOrder=5;return m}
function szArmsMake(){if(SZ.arms)return SZ.arms;const g=new THREE.Group();g.visible=false;const L=szArmMesh(1),R=szArmMesh(0);g.add(L,R);{const sl=new THREE.MeshStandardMaterial({color:0x2c4a72,roughness:.85});[L,R].forEach(m=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.036,.034,.72,12),sl);c.position.y=.36;c.scale.set(1.12,1,1.12);m.add(c)})}g.userData={L,R,v:((CH[SV.eq.ch]||CH[0]).v)||0};gun.add(g);SZ.arms=g;return g}
function szGrips(i){if(SZ.cache[i])return SZ.cache[i];const m=GM[i];if(!m)return null;gun.updateMatrixWorld(true);m.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m);bb.applyMatrix4(new THREE.Matrix4().copy(gun.matrixWorld).invert());if(!isFinite(bb.min.x)||bb.isEmpty())return null;
 const len=bb.max.z-bb.min.z,h=bb.max.y-bb.min.y,cx=(bb.min.x+bb.max.x)/2;
 const o={R:new THREE.Vector3(cx,bb.min.y+h*(len<.45?.5:.3),bb.max.z-len*(len<.45?.22:.3)),L:new THREE.Vector3(cx,bb.min.y+h*.52,bb.min.z+len*.36)};SZ.cache[i]=o;return o}
const szY=new THREE.Vector3(0,1,0),szA=new THREE.Vector3(),szB=new THREE.Vector3(),szC=new THREE.Vector3(),szD=new THREE.Vector3(),szM=new THREE.Matrix4();
function szPlace(mesh,hand,side){const f=szA.set(-side*.1,.26,-.45).normalize();const W=szB.copy(hand).addScaledVector(f,-.1),E=szC.copy(W).addScaledVector(f,-.286);mesh.position.copy(E);
 const up=szD.set(0,1,0);let z=up.clone().negate();z.addScaledVector(f,-z.dot(f));if(z.lengthSq()<.04)z.set(1,0,0);z.normalize();const x=new THREE.Vector3().crossVectors(f,z);z.crossVectors(x,f);szM.makeBasis(x,f.clone(),z);mesh.quaternion.setFromRotationMatrix(szM);mesh.scale.set(1.45,.286,1.45)}
function szArmsUpd(){try{const g=szArmsMake(),w=W[cur],ok=!HGM.on&&state==='play'&&P.alive&&w&&!w.melee&&!w.it&&gun.visible&&GM[cur]&&GM[cur].visible&&!(window.MAN&&MAN.on);
 const v=((CH[SV.eq.ch]||CH[0]).v)||0;if(g.userData.v!==v){g.userData.v=v;g.userData.L.material=g.userData.R.material=smat(v)}
 g.visible=!!ok;if(!ok)return;const o=szGrips(cur);if(!o){g.visible=false;return}szPlace(g.userData.R,o.R,-1);szPlace(g.userData.L,o.L,1)}catch(e){if(!SZ.er){SZ.er=1;console.log('szArms',e)}}}
// ---- weapon feel: sprint pose, recoil kick, landing dip, wider view while sprinting, reload with the left hand ----
Object.assign(SZ,{spr:0,fov:0,land:0,pg:true,pvy:0,rt:0,mag:null,kick:0,pfl:0});
{const _f=fire;fire=function(){if(SZ.spr>.12&&!HGM.on)return;const a=ammo[cur],m0=a?a.mag:0;const r=_f.apply(this,arguments);if(a&&a.mag<m0)window.__szlf=performance.now();return r}}
{const _r=reload;reload=function(){const was=rel;_r.apply(this,arguments);if(rel>0&&was<=0)SZ.rt=rel}}
function szMagMesh(){if(SZ.mag)return SZ.mag;const m=new THREE.Mesh(new THREE.BoxGeometry(.035,.11,.06),new THREE.MeshStandardMaterial({color:0x1d1f22,roughness:.5,metalness:.4}));m.visible=false;m.renderOrder=6;gun.add(m);SZ.mag=m;return m}
function szFeel(dt){try{const w=W[cur];if(!w||state!=='play'||!P.alive||HGM.on)return;const gunOk=!w.melee&&!w.it;
 const sp=Math.hypot(P.vx,P.vz),want=(false&&gunOk&&P.ground&&sp>6.2&&ads<.05&&rel<=0&&!(SL&&SL.t>0)&&!(window.MAN&&MAN.on))?1:0;SZ.spr+=((mb[0]&&gunOk?0:want)-SZ.spr)*Math.min(1,dt*(mb[0]?20:9));
 const k=SZ.spr;
 if(k>.01){gun.position.x-=.07*k;gun.position.y-=.1*k;gun.position.z+=.02*k;gun.rotation.x+=.35*k;gun.rotation.y+=.55*k;gun.rotation.z-=.18*k}
 // inertia: the gun lags behind quick turns and settles back, and breathes slowly when you stand still
 {let dy=P.yaw-(SZ.py===undefined?P.yaw:SZ.py);SZ.py=P.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));let dp=P.pitch-(SZ.pp===undefined?P.pitch:SZ.pp);SZ.pp=P.pitch;
  SZ.lx=((SZ.lx||0)*Math.max(0,1-dt*9))+Math.max(-.05,Math.min(.05,dy*.35));SZ.ly=((SZ.ly||0)*Math.max(0,1-dt*9))+Math.max(-.04,Math.min(.04,dp*.3));
  const ad=1-ads*.75,br=Math.hypot(P.vx,P.vz)<.5&&gunOk?Math.sin(performance.now()/1100)*.004:0;
  gun.rotation.x+=br*ad;gun.position.y+=br*.6*ad}
 // kick: gun jumps back and up for a moment after every shot
 if(fl>SZ.pfl+.001)SZ.kick=1;SZ.pfl=fl;SZ.kick=Math.max(0,SZ.kick-dt*9);if(gunOk&&SZ.kick>0){const kk=SZ.kick*SZ.kick;gun.position.z+=.045*kk*(1-ads*.6);gun.position.y+=.012*kk;gun.rotation.x+=.05*kk*(1-ads*.5)}
 // landing: the view dips and recovers
 if(P.ground&&!SZ.pg&&SZ.pvy<-4)SZ.land=Math.min(1,-SZ.pvy/14);SZ.pg=P.ground;SZ.pvy=P.vy;SZ.land*=Math.max(0,1-dt*7);if(SZ.land>.01){cam.position.y-=.1*SZ.land;gun.position.y-=.03*SZ.land}
}catch(e){}}
function szReload(){try{const g=SZ.arms;const w=W[cur];if(!g||!g.visible||!(rel>0)||!SZ.rt)return false;const p=Math.max(0,Math.min(1,1-rel/SZ.rt)),ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 // gun: tilt up and roll toward you while the magazine is swapped
 const tilt=ss(0,.15,p)-ss(.85,1,p);gun.rotation.x=.18*tilt+.06;gun.rotation.z=-.5*tilt;gun.rotation.y=.25*tilt;gun.position.y=-.2+(-.03*tilt);gun.position.x=.12*(1-tilt*.4);
 const o=szGrips(cur);if(!o)return false;const L=g.userData.L,low=ss(.12,.34,p)-ss(.44,.5,p)+ss(.5,.56,p)*0-ss(.5,.52,p)*0;
 // left hand: down to the magazine, out, new one in, back to the handguard
 const down=ss(.12,.32,p)*(1-ss(.34,.4,p))+ss(.4,.7,p)*(1-ss(.72,.84,p));
 const hand=o.L.clone();hand.y-=.2*down;hand.z+=.12*down;hand.x-=.03*down;szPlace(L,hand,1);
 const mg=szMagMesh();mg.visible=p>.38&&p<.78;mg.position.copy(hand);mg.position.y+=.035;mg.position.z-=.01;mg.rotation.set(.1,0,0);
 return true}catch(e){return false}}
{const _m=mfUpd;mfUpd=function(){_m();let dt=.016;try{const n=performance.now();dt=Math.min(.05,Math.max(.001,(n-(SZ.t||n))/1000)||.016);SZ.t=n}catch(e){}
 try{const w=W[cur];if(w&&!w.melee&&!w.it&&!HGM.on){gun.position.y+=.05*(1-ads);gun.position.x-=.03*(1-ads)}}catch(e){}
 szFeel(dt);szArmsUpd();if(SZ.mag&&!(rel>0))SZ.mag.visible=false;if(!HGM.on)szReload()}}
// ---- base game look: clean tiled floors per map and a brighter, more saturated picture (not on LOW) ----
const SZG={arena:['#8d97a3','#737d89'],dock:['#9a8f7b','#7d7360'],metro:['#6f747c','#585d65'],neon:['#2c3360','#1d2347'],frost:['#cfdbe6','#a9b9c8'],outpost:['#cdb27a','#a98f5c'],rng:['#8f9289','#74776e']};
function szGroundTex(k){const c=SZG[k]||SZG.arena,cv=document.createElement('canvas');cv.width=cv.height=512;const g=cv.getContext('2d');g.fillStyle=c[0];g.fillRect(0,0,512,512);
 // soft light and dark patches, no cracks
 for(let i=0;i<140;i++){g.fillStyle=`rgba(${i%2?255:0},${i%2?255:0},${i%2?255:0},${.015+Math.random()*.03})`;const r=20+Math.random()*60;g.beginPath();g.arc(Math.random()*512,Math.random()*512,r,0,6.283);g.fill()}
 g.strokeStyle=c[1];g.lineWidth=3;g.globalAlpha=.7;g.strokeRect(1,1,510,510);g.globalAlpha=.25;g.lineWidth=2;g.beginPath();g.moveTo(256,0);g.lineTo(256,512);g.moveTo(0,256);g.lineTo(512,256);g.stroke();g.globalAlpha=1;
 const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(26,26);t.anisotropy=4;t.encoding=THREE.sRGBEncoding;return t}
const SZL={};
function szLook(k){try{if(typeof curMap==='undefined'||HGM.on)return;
 const m=MAPS[k];if(m&&m.gm&&SZG[k]){if(!SZL[k])SZL[k]=szGroundTex(k);if(m.gm.map!==SZL[k]){m.gm.map=SZL[k];m.gm.bumpMap=null;m.gm.color.setHex(0xffffff);m.gm.roughness=.9;m.gm.needsUpdate=true}}
 const hm=sc.children.find(o=>o.isHemisphereLight);if(hm&&!hm.userData.sz){hm.userData.sz=1;hm.intensity*=1.05}if(!sun.userData.sz){sun.userData.sz=1;sun.intensity*=1.08}
 {const aj=(k==='arena'||k==='rng');R.toneMappingExposure=aj?.8:.95;if(aj){const hm2=sc.children.find(o=>o.isHemisphereLight);if(hm2)hm2.intensity*=.72}}
 if(S.gfx!=='low'){const done=new Set();sc.traverse(o=>{try{if(!o.isMesh||!o.geometry||o.geometry.type!=='BoxGeometry'||o.isSkinnedMesh)return;const m=o.material;if(!m||!m.isMeshStandardMaterial||m.map||done.has(m)||m.userData.szd)return;done.add(m);m.userData.szd=1;const ob=m.onBeforeCompile;m.onBeforeCompile=function(sh){if(ob)ob.apply(this,arguments);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 szWP;').replace('#include <begin_vertex>','#include <begin_vertex>\nszWP=(modelMatrix*vec4(transformed,1.)).xyz;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 szWP;float szH(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}float szN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(szH(i),szH(i+vec3(1,0,0)),f.x),mix(szH(i+vec3(0,1,0)),szH(i+vec3(1,1,0)),f.x),f.y),mix(mix(szH(i+vec3(0,0,1)),szH(i+vec3(1,0,1)),f.x),mix(szH(i+vec3(0,1,1)),szH(i+vec3(1,1,1)),f.x),f.y),f.z);}').replace('#include <color_fragment>','#include <color_fragment>\nfloat szg=szN(szWP*7.)*.5+szN(szWP*23.)*.35+szN(szWP*90.)*.15;float szl=smoothstep(.0,.03,abs(fract(szWP.y/1.1)-.5)-.47)*.18;float szv=smoothstep(.0,.04,abs(fract((szWP.x+szWP.z)/2.2)-.5)-.465)*.1;diffuseColor.rgb*=(.8+.4*szg)*(1.-szl-szv)*mix(.92,1.04,smoothstep(0.,3.,szWP.y));');};m.needsUpdate=true}catch(e){}})}
 const low=S.gfx==='low';R.domElement.style.filter=low?'':'saturate(1.2) contrast(1.07) brightness(1.03)'}catch(e){}}
{const _s=setMap;setMap=function(k){_s.apply(this,arguments);szLook(typeof curMap!=='undefined'?curMap:k)}}
// ---- better helmets for every soldier: shaped shell, front peak, nape guard, chin strap, goggle mount ----
function szHelm(r){try{const head=r.hm;if(!head||head.userData.szh)return;const old=head.children.filter(o=>o.geometry&&(o.geometry.type==='SphereGeometry'||o.geometry.type==='CylinderGeometry')).slice(0,2);if(old.length<2)return;
 const col=old[0].material.color.getHex();old.forEach(o=>head.remove(o));head.userData.szh=1;
 const mt=new THREE.MeshStandardMaterial({color:col,roughness:.55,metalness:.18}),dk=new THREE.MeshStandardMaterial({color:0x1a1c1f,roughness:.8,metalness:.1}),g=new THREE.Group();
 const shell=new THREE.Mesh(new THREE.SphereGeometry(.165,24,16,0,6.283,0,1.62),mt);shell.scale.set(.88,.92,1.0);shell.position.set(0,.158,-.025);g.add(shell);
 const peak=new THREE.Mesh(new THREE.BoxGeometry(.2,.012,.07),mt);peak.position.set(0,.168,.15);peak.rotation.x=.2;g.add(peak);
 const nape=new THREE.Mesh(new THREE.CylinderGeometry(.152,.13,.07,20,1,true,2.0,2.3),mt);nape.material=mt.clone();nape.material.side=THREE.DoubleSide;nape.position.set(0,.112,-.03);nape.scale.x=.9;g.add(nape);
 [-1,1].forEach(s=>{const rl=new THREE.Mesh(new THREE.BoxGeometry(.012,.02,.1),dk);rl.position.set(s*.148,.165,-.025);g.add(rl)});
 const nv=new THREE.Mesh(new THREE.BoxGeometry(.05,.035,.03),dk);nv.position.set(0,.215,.13);g.add(nv);
 head.add(g)}catch(e){}}
{const _b=buildChar;buildChar=function(c){const r=_b.apply(this,arguments);szHelm(r);return r}}
// ---- map palettes: more colour contrast so buildings stand out from the haze ----
try{const A=MD.arena;if(A&&A.T){Object.assign(A.T,{wall:['#b3c3d6','conc'],para:['#f4f6f8','conc'],roof:['#7f8c9b','tile'],rail:['#e8742a','metal'],ramp:['#6f87a3','conc'],step:['#7d92ab','conc'],cover:['#5f7f9f','conc'],cb:['#4f6d8c','conc'],met:['#6f7a86','metal']});A.fn=60;A.ff=240;A.sky=['#3f7fd0','#8fc0ee','#dfe6ee']}}catch(e){}
// ---- gear: every soldier carries a backpack with a bedroll, and a chest rig pouch row ----
function szGear(r,c){try{const tor=r.hit&&r.hit[0];if(!tor||tor.userData.szg)return;tor.userData.szg=1;const col=(c&&c.vest!=null)?c.vest:0x2a2f36,mat=new THREE.MeshStandardMaterial({color:col,roughness:.85,metalness:.05}),dk=new THREE.MeshStandardMaterial({color:0x1b1d20,roughness:.9}),g=new THREE.Group();
 const pk=new THREE.Mesh(new THREE.BoxGeometry(.25,.3,.12),mat);pk.position.set(0,.3,-.16);g.add(pk);
 const roll=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.3,10),dk);roll.rotation.z=Math.PI/2;roll.position.set(0,.5,-.18);g.add(roll);
 [-1,1].forEach(s=>{const sd=new THREE.Mesh(new THREE.BoxGeometry(.07,.16,.07),mat);sd.position.set(s*.1,.27,-.23);g.add(sd)});
 for(let i=-1;i<=1;i++){const po=new THREE.Mesh(new THREE.BoxGeometry(.065,.09,.04),dk);po.position.set(i*.085,.22,.115);g.add(po)}
 // team colours: a plate carrier on the chest and a stripe on the helmet in the team colour (blue team / red team)
 {const sh=(c&&c.shirt!=null)?c.shirt:0x2a4a7a,red=((sh>>16)&255)>((sh)&255),tc=red?0xd23a30:0x2f6fe0,tm=new THREE.MeshStandardMaterial({color:tc,roughness:.6,metalness:.1});
  const pl=new THREE.Mesh(new THREE.BoxGeometry(.25,.27,.05),tm);pl.position.set(0,.33,.115);g.add(pl);
  [-1,1].forEach(s2=>{const st=new THREE.Mesh(new THREE.BoxGeometry(.05,.07,.15),tm);st.position.set(s2*.11,.5,0);g.add(st)});
  const hm=r.hm;if(hm&&!hm.userData.szs){hm.userData.szs=1;const sp=new THREE.Mesh(new THREE.BoxGeometry(.035,.012,.3),tm);sp.position.set(0,.285,-.01);hm.add(sp)}}
 // torso mesh is stretched along its length: undo that so the gear keeps its shape
 const sy=tor.scale.y||1;g.scale.set(1,1/sy,1);g.position.y=0;tor.add(g)}catch(e){}}
{const _b2=buildChar;buildChar=function(c){const r=_b2.apply(this,arguments);szGear(r,c);return r}}

// ---- slide: wider view burst, speed lines at the screen edge, dust at your feet ----
{const sl=document.createElement('div');sl.id='szsl';sl.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:6;opacity:0;background:radial-gradient(ellipse at center,rgba(255,255,255,0) 52%,rgba(255,255,255,.0) 60%,rgba(220,235,255,.28) 100%);mix-blend-mode:screen';document.body.appendChild(sl);SZ.sl=sl;SZ.sfv=0;SZ.dust=[];
 const dc=document.createElement('canvas');dc.width=dc.height=32;const dg=dc.getContext('2d'),gr=dg.createRadialGradient(16,16,1,16,16,16);gr.addColorStop(0,'rgba(200,190,170,.7)');gr.addColorStop(1,'rgba(200,190,170,0)');dg.fillStyle=gr;dg.fillRect(0,0,32,32);SZ.dtx=new THREE.CanvasTexture(dc)}
{const _m=mfUpd;mfUpd=function(){_m();try{if(HGM.on||state!=='play'){SZ.sl.style.opacity=0;return}
 const k=Math.max(0,Math.min(1,SL.k||0));SZ.sfv+=((k>.2?7:0)-SZ.sfv)*.18;if(SZ.sfv>.05){cam.fov+=SZ.sfv;cam.updateProjectionMatrix()}
 SZ.sl.style.opacity=(S.gfx==='low'?0:Math.min(1,k*1.2)).toFixed(2);
 // dust puffs behind your feet while sliding
 if(k>.5&&P.ground&&S.gfx!=='low'&&Math.random()<.6&&SZ.dust.length<14){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:SZ.dtx,transparent:true,depthWrite:false,opacity:.55}));sp.position.set(P.x-(SL.dx||0)*.4+(Math.random()-.5)*.5,P.y+.12,P.z-(SL.dz||0)*.4+(Math.random()-.5)*.5);sp.scale.setScalar(.35);sp.userData.l=.5;sc.add(sp);SZ.dust.push(sp)}
 for(let i=SZ.dust.length-1;i>=0;i--){const d=SZ.dust[i];d.userData.l-=.02;d.scale.addScalar(.03);d.position.y+=.012;d.material.opacity=Math.max(0,d.userData.l*1.1);if(d.userData.l<=0){sc.remove(d);d.material.dispose();SZ.dust.splice(i,1)}}
}catch(e){}}}

/* skins tab: moving accessories (spinning halos, pulsing glow) on or off */
window.szSkMv=function(){S.skmv=S.skmv===false?true:false;try{save()}catch(e){}try{loadP()}catch(e){}};
{const _s=skinPanel;skinPanel=function(){let h=_s.apply(this,arguments);return h+`<h3>OPTIONS</h3><div class='row'><button onclick='szSkMv()'>MOVING ACCESSORIES: ${S.skmv===false?'OFF':'ON'}</button></div><small>Turns the spinning halos and pulsing glow on skins on or off.</small>`}}
