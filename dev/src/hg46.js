// ===== hg46: base game: first-person arms and hands on firearms =====
const SZ={arms:null,cache:{}};
function szArmMesh(side){const v=((CH[SV.eq.ch]||CH[0]).v)||0,m=new THREE.Mesh(sgeo(side?'fL':'fR'),smat(v));m.frustumCulled=false;m.castShadow=false;m.renderOrder=5;return m}
function szArmsMake(){if(SZ.arms)return SZ.arms;const g=new THREE.Group();g.visible=false;const L=szArmMesh(1),R=szArmMesh(0);g.add(L,R);g.userData={L,R,v:((CH[SV.eq.ch]||CH[0]).v)||0};gun.add(g);SZ.arms=g;return g}
function szGrips(i){if(SZ.cache[i])return SZ.cache[i];const m=GM[i];if(!m)return null;gun.updateMatrixWorld(true);m.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m);bb.applyMatrix4(new THREE.Matrix4().copy(gun.matrixWorld).invert());if(!isFinite(bb.min.x)||bb.isEmpty())return null;
 const len=bb.max.z-bb.min.z,h=bb.max.y-bb.min.y,cx=(bb.min.x+bb.max.x)/2;
 const o={R:new THREE.Vector3(cx,bb.min.y+h*.3,bb.max.z-len*.3),L:new THREE.Vector3(cx,bb.min.y+h*.52,bb.min.z+len*.36)};SZ.cache[i]=o;return o}
const szY=new THREE.Vector3(0,1,0),szA=new THREE.Vector3(),szB=new THREE.Vector3(),szC=new THREE.Vector3(),szD=new THREE.Vector3(),szM=new THREE.Matrix4();
function szPlace(mesh,hand,side){const f=szA.set(-side*.1,.26,-.45).normalize();const W=szB.copy(hand).addScaledVector(f,-.1),E=szC.copy(W).addScaledVector(f,-.286);mesh.position.copy(E);
 const up=szD.set(0,1,0);let z=up.clone().negate();z.addScaledVector(f,-z.dot(f));if(z.lengthSq()<.04)z.set(1,0,0);z.normalize();const x=new THREE.Vector3().crossVectors(f,z);z.crossVectors(x,f);szM.makeBasis(x,f.clone(),z);mesh.quaternion.setFromRotationMatrix(szM);mesh.scale.set(1.45,.286,1.45)}
function szArmsUpd(){try{const g=szArmsMake(),w=W[cur],ok=state==='play'&&P.alive&&w&&!w.melee&&!w.it&&gun.visible&&GM[cur]&&GM[cur].visible&&!(window.MAN&&MAN.on);
 const v=((CH[SV.eq.ch]||CH[0]).v)||0;if(g.userData.v!==v){g.userData.v=v;g.userData.L.material=g.userData.R.material=smat(v)}
 g.visible=!!ok;if(!ok)return;const o=szGrips(cur);if(!o){g.visible=false;return}szPlace(g.userData.R,o.R,-1);szPlace(g.userData.L,o.L,1)}catch(e){if(!SZ.er){SZ.er=1;console.log('szArms',e)}}}
{const _m=mfUpd;mfUpd=function(){_m();try{const w=W[cur];if(w&&!w.melee&&!w.it){gun.position.y+=.05*(1-ads);gun.position.x-=.03*(1-ads)}}catch(e){}szArmsUpd()}}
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
