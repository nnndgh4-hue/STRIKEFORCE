/* ===== CHAT B: hg80 = the tactical soldier on every main map (bots, online players and your own body/shadow) =====
   Model: "Soldier Full Tactical Gear" by DanlyVostok (Sketchfab, CC-BY 4.0), cut down in Blender to ~18k triangles,
   one 2048 texture atlas + normal map, 20 bones. The game's own pose (skel points) drives the bones: spine and head follow
   the body, arms reach the gun with real two-bone IK, legs plant the feet with knee IK, the feet roll heel-to-toe.
   Team colour: only the hook-and-loop ID panel on the front of the plate carrier is tinted blue or red (texture kept). */
const SOLV=3,SOL={ld:null,geo:null,mats:{},tx:null,nx:null,on:false};
window.SZCREDITS=(window.SZCREDITS||[]).concat(['Soldier: "Soldier Full Tactical Gear" by DanlyVostok (CC-BY 4.0)','Pistol: "low-poly G34 Gen6" by D_U (CC-BY 4.0)','Knife: "Military Knife" by MarcosBritoJR (CC-BY 4.0)','Warehouse textures: Poly Haven (CC0)']);
function solLoad(cb){if(window.MZSOLD){cb&&cb();return}if(SOL.ld){cb&&SOL.ld.push(cb);return}SOL.ld=cb?[cb]:[];const s=document.createElement('script');s.src='mzsold.js?v='+SOLV;s.onload=()=>{const l=SOL.ld;SOL.ld=null;l.forEach(f=>{try{f()}catch(e){console.error('mzsold',e)}})};s.onerror=()=>{SOL.ld=null};document.head.appendChild(s)}
function solB64(s,T){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)}
function solGeo(){if(SOL.geo)return SOL.geo;const d=MZSOLD.sold,n=d.n,g=new THREE.BufferGeometry();
 const P=solB64(d.p,Int16Array),pos=new Float32Array(n*3);for(let i=0;i<n*3;i++)pos[i]=P[i]/2000;
 const N=solB64(d.nr,Int8Array),nor=new Float32Array(n*3);for(let i=0;i<n*3;i++)nor[i]=N[i]/127;
 const U=solB64(d.uv,Uint16Array),uv=new Float32Array(n*2);for(let i=0;i<n*2;i++)uv[i]=U[i]/65535;
 const J=solB64(d.j,Uint8Array),Wt=solB64(d.w,Uint8Array),ji=new Uint16Array(n*4),wi=new Float32Array(n*4);for(let i=0;i<n*4;i++){ji[i]=J[i];wi[i]=Wt[i]/255}
 /* weights must add up to exactly 1, or a body far from the world origin gets pulled into spikes */
 for(let v=0;v<n;v++){let t=0;for(let k=0;k<4;k++)t+=wi[v*4+k];if(t>0)for(let k=0;k<4;k++)wi[v*4+k]/=t;else{wi[v*4]=1}}
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
 g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(ji,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(wi,4));g.setIndex(new THREE.BufferAttribute(solB64(d.i,Uint16Array),1));
 /* team marker: an arm band on both upper arms and the ID panel on the chest (colour only, the fabric stays) */
 {const tm=new Float32Array(n),names=d.bones.map(b=>b[0]),iu=[names.indexOf('L_Upperarm'),names.indexOf('R_Upperarm')],sp=names.indexOf('Spine02');let zmax=-9;
  for(let v=0;v<n;v++){let bi=0,bw=-1;for(let k=0;k<4;k++)if(wi[v*4+k]>bw){bw=wi[v*4+k];bi=ji[v*4+k]}const y=pos[v*3+1],x=pos[v*3],z=pos[v*3+2];if(bi===sp&&y>1.22&&y<1.38&&Math.abs(x)<.12&&z>zmax)zmax=z;tm[v]=bi*1000+0}
  for(let v=0;v<n;v++){const bi=Math.floor(tm[v]/1000),y=pos[v*3+1],x=pos[v*3],z=pos[v*3+2];let m=0;if(iu.includes(bi)&&y>1.245&&y<1.305)m=1;if(bi===sp&&y>1.25&&y<1.33&&Math.abs(x)<.065&&z>zmax-.035)m=1;tm[v]=m}
  g.setAttribute('tm',new THREE.BufferAttribute(tm,1))}
 g.computeBoundingSphere();g.boundingSphere.radius=2;return SOL.geo=g}
function solTex(){if(SOL.tx)return;const L=new THREE.TextureLoader();SOL.tx=L.load(MZSOLD.sold.tex);SOL.tx.encoding=THREE.sRGBEncoding;SOL.tx.flipY=true;SOL.tx.anisotropy=4;SOL.nx=L.load(MZSOLD.sold.nrm);SOL.nx.flipY=true}
/* team -1 = no patch colour */
function solMat(team){const k='t'+team;if(SOL.mats[k])return SOL.mats[k];solTex();const low=S.gfx==='low';
 const m=new THREE.MeshStandardMaterial({map:SOL.tx,normalMap:low?null:SOL.nx,roughness:.86,metalness:0,skinning:true});m.normalScale&&m.normalScale.set(1,-1);
 const tc=team===1?new THREE.Color(0xb3261e):team===0?new THREE.Color(0x1f56c4):null,R_=MZSOLD.sold.team;
 if(tc){m.onBeforeCompile=sh=>{sh.uniforms.tC={value:tc.convertSRGBToLinear()};sh.uniforms.tR={value:new THREE.Vector4(R_[0],R_[1],R_[2],R_[3])};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float tm;varying float vTm;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTm=tm;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 tC;uniform vec4 tR;varying float vTm;').replace('#include <map_fragment>',`vec4 texelColor=texture2D(map,vUv);texelColor=mapTexelToLinear(texelColor);
   {float a=smoothstep(.35,.75,vTm);float l=dot(texelColor.rgb,vec3(.3,.59,.11));texelColor.rgb=mix(texelColor.rgb,tC*clamp(l*4.,.08,1.2),a*.92);}
   diffuseColor*=texelColor;`)};m.customProgramCacheKey=()=>'sol'+team+(low?'l':'')}
 return SOL.mats[k]=m}
function solMake(team){const d=MZSOLD.sold,bones=[],H=[];
 d.bones.forEach((b,i)=>{const bn=new THREE.Bone();bn.name=b[0];H.push(new THREE.Vector3(b[2],b[3],b[4]));bones.push(bn)});
 d.bones.forEach((b,i)=>{const p=b[1];if(p>=0){bones[p].add(bones[i]);bones[i].position.copy(H[i]).sub(H[p])}else bones[i].position.copy(H[i])});
 const mesh=new THREE.SkinnedMesh(solGeo(),solMat(team));mesh.add(bones[0]);mesh.updateMatrixWorld(true);mesh.bind(new THREE.Skeleton(bones));mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=S.gfx!=='low';
 const ix={};d.bones.forEach((b,i)=>ix[b[0]]=i);return{mesh,bones,H,ix,par:d.bones.map(b=>b[1])}}
/* the hand's own axes at rest (measured from the model): d = wrist to middle knuckle, a = pinky to index knuckle (the axis through a closed fist), n = palm normal (pointing in) */
const SOLHAND={R:{d:new THREE.Vector3(.08,-.77,.63).normalize(),a:new THREE.Vector3(-.36,.33,.87).normalize(),n:new THREE.Vector3(-.88,-.3,-.25).normalize()},L:{d:new THREE.Vector3(-.13,-.85,.51).normalize(),a:new THREE.Vector3(.39,.14,.91).normalize(),n:new THREE.Vector3(.84,-.32,-.32).normalize()}};
/* rotate a hand so its fist axis runs along 'axis' and its palm faces 'palm'; returns the rotation and where the fist centre sits from the wrist */
function solGripQ(sd,axis,palm,fwd){const H0=SOLHAND[sd];let q=solAim(H0.a,H0.n,axis,palm,new THREE.Quaternion());let d=H0.d.clone().applyQuaternion(q);
 /* the knuckles must point forward (back of the hand toward the shooter, fingers round the front of the grip) */
 if(fwd&&d.dot(fwd)<0){q=solAim(H0.a,H0.n,axis.clone().negate(),palm,new THREE.Quaternion());d=H0.d.clone().applyQuaternion(q)}const n=H0.n.clone().applyQuaternion(q);return{q,d,n,off:d.clone().multiplyScalar(.08).addScaledVector(n,.026)}}
/* ---- pose solver ---- */
const _v=()=>new THREE.Vector3(),_q=()=>new THREE.Quaternion();
const SV1=_v(),SV2=_v(),SV3=_v(),SQ1=_q(),SQ2=_q(),SM=new THREE.Matrix4();
function solFrame(y,z,out){/* rotation whose +y is y and whose +z is z made perpendicular */const Y=y.clone().normalize(),Z=z.clone().addScaledVector(Y,-z.dot(Y));if(Z.lengthSq()<1e-6)Z.set(0,0,1).addScaledVector(Y,-Y.z);Z.normalize();const X=new THREE.Vector3().crossVectors(Y,Z);SM.makeBasis(X,Y,Z);return out.setFromRotationMatrix(SM)}
function solAim(r0d,r0z,d,z,out){/* world rotation taking rest direction r0d (with side ref r0z) to d (with ref z) */const a=solFrame(r0d,r0z,_q()),b=solFrame(d,z,_q());return out.copy(b).multiply(a.invert())}
function solIK(S,T,pole,a,b){const d=T.clone().sub(S);let l=d.length()||.001;const dn=d.multiplyScalar(1/l);l=Math.max(Math.abs(a-b)+.01,Math.min(a+b-.004,l));const ca=(a*a+l*l-b*b)/(2*a*l),sa=Math.sqrt(Math.max(0,1-ca*ca));const pp=pole.clone().sub(S);pp.addScaledVector(dn,-pp.dot(dn));if(pp.lengthSq()<1e-8)pp.set(0,0,1);pp.normalize();return S.clone().addScaledVector(dn,a*ca).addScaledVector(pp,a*sa)}
function solPose(s,P,o){o=o||{};const B=s.bones,H=s.H,ix=s.ix,W=new Array(B.length),Q=new Array(B.length);
 const up=_v().subVectors(P[1],P[0]).normalize(),hx=_v().subVectors(P[11],P[10]);hx.addScaledVector(up,-hx.dot(up)).normalize();const fw=_v().crossVectors(hx,up).normalize();
 const qHip=solFrame(up,fw,_q());
 const sx=_v().subVectors(P[5],P[4]);const cu=up.clone();sx.addScaledVector(cu,-sx.dot(cu)).normalize();const cf=_v().crossVectors(sx,cu).normalize();let qChest=solFrame(cu,cf,_q());
 /* small counter-rotation of the chest against the hips while walking (natural gait) */
 if(o.sway){qChest=qChest.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),o.sway))}
 const hd=_v().subVectors(P[2],P[1]).normalize(),qHead=solFrame(hd,cf.clone().add(_v().set(0,0,0)),_q());
 const set=(n,q)=>{Q[ix[n]]=q};
 set('Hip',qHip);set('Waist',qHip.clone().slerp(qChest,.3));set('Spine01',qHip.clone().slerp(qChest,.62));set('Spine02',qChest);set('NeckTwist01',qChest.clone().slerp(qHead,.45));set('Head',qHead);
 set('L_Clavicle',qChest);set('R_Clavicle',qChest);
 /* forward kinematics helper: world position of bone i from parent chain using Q */
 const pos=new Array(B.length);pos[ix.Hip]=P[0].clone().add(_v().copy(H[ix.Hip]).sub(_v().set(0,.93,0)).applyQuaternion(qHip));
 const fk=i=>{if(pos[i])return pos[i];const p=s.par[i];fk(p);if(!Q[p])Q[p]=Q[s.par[p]]||qHip;pos[i]=pos[p].clone().add(_v().subVectors(H[i],H[p]).applyQuaternion(Q[p]));return pos[i]};
 ['Waist','Spine01','Spine02','NeckTwist01','Head','L_Clavicle','R_Clavicle'].forEach(n=>fk(ix[n]));
 /* arms: R (+x) reaches the right wrist target P[9], L reaches P[8] */
 const gf=o.gunF||_v().subVectors(P[8],P[9]).normalize(),gu=_v().set(0,1,0);gu.addScaledVector(gf,-gu.dot(gf)).normalize();const gs=_v().crossVectors(gu,gf).normalize();/* +x side */
 [['R',9,7,1],['L',8,6,-1]].forEach(([sd,wi,ei,sg])=>{const iu=ix[sd+'_Upperarm'],ifo=ix[sd+'_Forearm'],ih=ix[sd+'_Hand'];Q[ix[sd+'_Clavicle']]=qChest;const S=fk(iu);
  const la=H[ifo].distanceTo(H[iu]),lf=H[ih].distanceTo(H[ifo]);const T=o[sd+'w']||P[wi];const pole=(o[sd+'p']||P[ei]).clone().add(_v().set(sg*.15,-.25,-.15).applyQuaternion(qChest));
  const E=solIK(S,T,pole,la,lf),Tr=S.clone().add(T.clone().sub(S).normalize().multiplyScalar(Math.min(S.distanceTo(T),la+lf-.004)));
  /* elbow direction; when the arm is almost straight it is undefined, so fall back to 'behind the body' (no sudden 180-degree twist) */
  const bRaw=E.clone().sub(S.clone().add(Tr).multiplyScalar(.5)),bl=bRaw.length(),back=cf.clone().negate().addScaledVector(_v().set(0,-1,0),.3).normalize();const bend=bl>.04?bRaw.multiplyScalar(1/bl):back.lerp(bl>1e-4?bRaw.multiplyScalar(1/bl):back,bl/.04).normalize();
  const r0u=_v().subVectors(H[ifo],H[iu]),r0f=_v().subVectors(H[ih],H[ifo]);
  Q[iu]=solAim(r0u,_v().set(0,0,-1),E.clone().sub(S),bend,_q());pos[ifo]=E;Q[ifo]=solAim(r0f,_v().set(0,0,-1),Tr.clone().sub(E),bend,_q());pos[ih]=Tr;
  /* hands: the right hand closes round the pistol grip (fist axis up the grip, palm against its side); the left hand
     closes round the handguard (rifle) or over the right hand (pistol) */
  if(o.relax)Q[ih]=Q[ifo].clone();else if(o[sd+'hq'])Q[ih]=o[sd+'hq'];else{const gripUp=gu.clone().multiplyScalar(.94).addScaledVector(gf,.34).normalize();
   Q[ih]=sd==='R'?solGripQ('R',gripUp,gs.clone().negate(),gf).q:(o.pist?solGripQ('L',gripUp,gs.clone(),gf).q:solGripQ('L',gf.clone(),gs.clone().multiplyScalar(.6).addScaledVector(gu,.8).normalize()).q)}});
 /* legs: thigh IK to the foot target, knee toward P knee */
 [['R',11,13,15],['L',10,12,14]].forEach(([sd,hi,ki,fi])=>{const it=ix[sd+'_Thigh'],ic=ix[sd+'_Calf'],ifo=ix[sd+'_Foot'];const S=fk(it);const lt=H[ic].distanceTo(H[it]),lc=H[ifo].distanceTo(H[ic]);
  const T=P[fi].clone();T.y+=.11;const pole=P[ki].clone().addScaledVector(fw,.3);const K=solIK(S,T,pole,lt,lc);const Tr=S.clone().add(T.clone().sub(S).normalize().multiplyScalar(Math.min(S.distanceTo(T),lt+lc-.004)));
  Q[it]=solAim(_v().subVectors(H[ic],H[it]),_v().set(0,0,1),K.clone().sub(S),fw,_q());pos[ic]=K;Q[ic]=solAim(_v().subVectors(H[ifo],H[ic]),_v().set(0,0,1),Tr.clone().sub(K),fw,_q());pos[ifo]=Tr;
  /* foot: flat on the ground, toe lifts when the foot swings back (heel-to-toe roll) */
  const back=Math.max(0,-(Tr.clone().sub(S).dot(fw)));const air=Math.max(0,P[fi].y-.02);const pitch=Math.min(.7,back*1.4)*(air>.01?1:.35)-Math.min(.35,air*2.5)*(Tr.clone().sub(S).dot(fw)>0?1:0);
  const yaw=solFrame(_v().set(0,1,0),fw.clone().setY(0).lengthSq()>1e-4?fw.clone().setY(0):_v().set(0,0,1),_q());Q[ifo]=yaw.multiply(new THREE.Quaternion().setFromAxisAngle(_v().set(1,0,0),pitch))});
 /* write local transforms */
 for(let i=0;i<B.length;i++){if(!Q[i])Q[i]=Q[s.par[i]]||qHip;const p=s.par[i];if(p<0){B[i].position.copy(pos[i]);B[i].quaternion.copy(Q[i])}else{const iq=Q[p].clone().invert();B[i].quaternion.copy(iq).multiply(Q[i]);const wp=pos[i]||fk(i);B[i].position.copy(wp).sub(pos[p]||fk(p)).applyQuaternion(iq)}}
 return{pos,Q}}
/* ---- put the soldier on a character ---- */
function solOK(){return !!window.MZSOLD&&!(typeof HGM!=='undefined'&&HGM.on)}
function solAttach(r,c){if(!r||!r.g||r.sol||!window.MZSOLD)return r;try{
 const team=c&&c.team!==undefined?c.team:(c&&c.shirt===0x7a2a2a?1:c&&c.shirt===0x2a4a7a?0:-1);
 const s=solMake(team);r.sol=s;r.solTeam=team;
 r.g.children.forEach(o=>{if(o.isMesh)o.visible=false});if(r.real&&r.real.g)r.real.g.visible=false;
 r.g.add(s.mesh);
 /* the pistol in the right hand (used on the warehouse) */
 const pg=solPistol(false);pg.visible=false;s.bones[s.ix.R_Hand].add(pg);s.pistol=pg;
 const p0=r.pose;r.pose=function(P){p0.apply(this,arguments);try{solDrive(r,P)}catch(e){if(!solDrive.err){solDrive.err=1;console.error('sol pose',e)}}};
 r.hm=r.hm||r.hit&&r.hit[1];
 }catch(e){console.error('solAttach',e)}return r}
function solDrive(r,P){const s=r.sol;if(!s)return;const wh=typeof whOn==='function'&&whOn();
 let o={};
 /* find the rifle/pistol group of the base character */
 if(!r.gun){r.g.children.forEach(x=>{if(!r.gun&&!x.isMesh&&x.userData&&x.userData.cm)r.gun=x})}
 if(r.gun&&!r.gunClean){r.gunClean=1;/* the old gun model carries its own blocky hands: the soldier's real hands hold it now */r.gun.traverse(m=>{if(m.isMesh&&m.material&&m.material.color){const c=m.material.color;if(c.r>.45&&c.g>.25&&c.b>.15&&c.r>c.b*1.25&&c.r>c.g)m.visible=false}})}
 const gun=r.gun;
 if(wh){/* pistol: both hands forward at chest height, two-handed grip */
  const up=_v().subVectors(P[1],P[0]).normalize(),sx=_v().subVectors(P[5],P[4]).normalize(),fw=_v().crossVectors(sx,up).normalize();
  const base=P[1].clone().addScaledVector(up,-.12).addScaledVector(fw,.4).addScaledVector(sx,.04);const aimF=_v().subVectors(P[8],P[9]).normalize();
  o.gunF=aimF.lengthSq()>0?aimF.clone().lerp(fw,.6).normalize():fw;o.Rw=base.clone();o.Lw=base.clone().addScaledVector(sx,-.055).addScaledVector(up,-.035).addScaledVector(fw,-.02);
  if(gun)gun.visible=false;s.pistol.visible=true}
 else{if(gun)gun.visible=true;s.pistol.visible=false}
 o.sway=Math.max(-.18,Math.min(.18,((P[15].z||0)-(P[14].z||0))*.28));o.pist=wh;solPose(s,P,o);
 /* the rifle sits in the right hand instead of where the old arms were */
 if(!wh&&gun){r.g.updateMatrixWorld(true);const h=s.bones[s.ix.R_Hand];const wp=_v();h.getWorldPosition(wp);r.g.worldToLocal(wp);const dir=_v().subVectors(P[8],P[9]).normalize();
  const gp=wp.clone().addScaledVector(dir,.05).add(_v().set(0,-.02,0));gun.position.copy(gp);
  /* second pass: the left hand goes onto the rifle's handguard where the rifle really is */
  solPose(s,P,{sway:o.sway,gunF:dir,Lw:gp.clone().addScaledVector(dir,.3).add(_v().set(0,-.045,0))})}}
/* G34 model (shared geometry) */
function solPistolGeo(){if(SOL.pg)return SOL.pg;const L=[];MZSOLD.wpn.g34.forEach(p=>{const P=solB64(p.p,Int16Array),N=solB64(p.n,Int8Array),n=P.length/3,pos=new Float32Array(n*3),nor=new Float32Array(n*3);for(let i=0;i<n*3;i++){pos[i]=P[i]/20000;nor[i]=N[i]/127}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.computeBoundingSphere();
 const c=new THREE.Color(p.c[0],p.c[1],p.c[2]);const m=p.em?new THREE.MeshBasicMaterial({color:0xff3020}):new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(p.m>.5?1.4:1),roughness:Math.max(.32,p.r*.8),metalness:p.m>.5?.75:.15});L.push({g,m,part:p.g})});return SOL.pg=L}
function solPistol(fp){const G=new THREE.Group(),sl=new THREE.Group();G.add(sl);solPistolGeo().forEach(p=>{const m=new THREE.Mesh(p.g,p.m);m.castShadow=!fp;(p.part==='slide'?sl:G).add(m)});G.userData.slide=sl;
 if(!fp){/* in a third-person hand: grip in the palm, muzzle along the fingers' forward direction */G.position.set(-.012,-.078,.012);G.rotation.set(.49,0,0)}return G}
/* ---- wire in: new characters get the soldier; when the model arrives, existing ones are converted ---- */
{const _b=buildChar;buildChar=function(c){const use=solOK()&&!(c&&c.noreal);const sv=SZR.no;if(use)SZR.no=1;let r;try{r=_b.apply(this,arguments)}finally{SZR.no=sv}if(use)solAttach(r,c);return r}}
function solConvertAll(){try{if(typeof HGM!=='undefined'&&HGM.on)return;bots.forEach((b,i)=>{if(b.m&&!b.m.sol){solAttach(b.m,{team:BTI(i)});try{b.m.pose(skel(0,0))}catch(e){}}});
 if(typeof makePlayerBody==='function'&&typeof PB!=='undefined'&&PB&&!PB.sol){makePlayerBody()}}catch(e){console.error('solConvertAll',e)}}
solLoad(()=>{solGeo();solTex();solPistolGeo();SOL.on=true;solConvertAll()});
