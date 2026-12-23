/* ===== CHAT B: hg81 = WAREHOUSE loadout: the G34 pistol and the military knife only, real first-person arms (the soldier's own
   sleeves and gloves), a two-handed pistol grip like real body-cam footage, fast semi-auto fire with slide recoil,
   knife slashes and stabs, and no sliding on this map ===== */
const FPW={g:null,s:null,pis:null,kn:null,t:0,lastMag:-1,rec:0,sw:0,swT:0,swK:0,swPrev:0,saved:null,pick:null};
function fpArmsGeo(){if(FPW.geo)return FPW.geo;const g0=solGeo(),d=MZSOLD.sold,keep=new Set();d.bones.forEach((b,i)=>{if(/_(Forearm|Hand|Upperarm)$/.test(b[0]))keep.add(i)});
 const J=g0.attributes.skinIndex,Wt=g0.attributes.skinWeight,I=g0.index.array,out=[];const dom=v=>{let bi=0,bw=-1;for(let k=0;k<4;k++){const w=Wt.array[v*4+k];if(w>bw){bw=w;bi=J.array[v*4+k]}}return bi};
 for(let t=0;t<I.length;t+=3){if(keep.has(dom(I[t]))&&keep.has(dom(I[t+1]))&&keep.has(dom(I[t+2])))out.push(I[t],I[t+1],I[t+2])}
 const g=new THREE.BufferGeometry();['position','normal','uv','skinIndex','skinWeight'].forEach(a=>g.setAttribute(a,g0.attributes[a]));g.setIndex(out);g.computeBoundingSphere();return FPW.geo=g}
function fpMake(){if(FPW.g||!window.MZSOLD)return;const s=solMake(0);s.mesh.geometry=fpArmsGeo();s.mesh.castShadow=false;s.mesh.receiveShadow=false;
 const G=new THREE.Group();G.add(s.mesh);FPW.g=G;FPW.s=s;FPW.sh=new THREE.Vector3(0,-.3-1.447,.16+.063);s.bones[0].position.add(FPW.sh);
 FPW.pis=solPistol(true);FPW.pis.traverse(o=>{if(o.isMesh)o.castShadow=false});G.add(FPW.pis);
 FPW.kn=fpKnife();FPW.kn.scale.setScalar(1.35);G.add(FPW.kn);G.visible=false;gun.add(G);
 /* the first-person models are drawn without fog and never cut by the near plane */
 G.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.renderOrder=2}})}
function fpKnife(){const K=MZSOLD.wpn,L=new THREE.TextureLoader(),t=k=>{const x=L.load(K.ktex[k]);x.flipY=false;return x},col=t('col');col.encoding=THREE.sRGBEncoding;
 const m=new THREE.MeshStandardMaterial({map:col,normalMap:t('nor'),roughnessMap:t('rough'),metalnessMap:t('metal'),roughness:1,metalness:1});const G=new THREE.Group();
 K.knife.forEach(p=>{const P=solB64(p.p,Int16Array),N=solB64(p.n,Int8Array),U=solB64(p.u,Uint16Array),n=P.length/3,pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);for(let i=0;i<n*3;i++){pos[i]=P[i]/20000;nor[i]=N[i]/127}for(let i=0;i<n*2;i++)uv[i]=U[i]/65535;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));G.add(new THREE.Mesh(g,m))});return G}
SOL.knifeMake=fpKnife;
/* place one FP arm: shoulder S, wrist target T, hand rotation Qh (all in the FP group space) */
function fpArm(sd,S,T,Qh,pole){const s=FPW.s,ix=s.ix,H=s.H,B=s.bones,iu=ix[sd+'_Upperarm'],ifo=ix[sd+'_Forearm'],ih=ix[sd+'_Hand'],ic=ix[sd+'_Clavicle'];
 const la=H[ifo].distanceTo(H[iu]),lf=H[ih].distanceTo(H[ifo]);const E=solIK(S,T,pole,la,lf),Tr=S.clone().add(T.clone().sub(S).normalize().multiplyScalar(Math.min(S.distanceTo(T),la+lf-.004)));
 const bRaw=E.clone().sub(S.clone().add(Tr).multiplyScalar(.5)),bl=bRaw.length();const bend=bl>.03?bRaw.multiplyScalar(1/bl):pole.clone().sub(S).normalize();
 const Qu=solAim(new THREE.Vector3().subVectors(H[ifo],H[iu]),new THREE.Vector3(0,0,-1),E.clone().sub(S),bend,new THREE.Quaternion()),Qf=solAim(new THREE.Vector3().subVectors(H[ih],H[ifo]),new THREE.Vector3(0,0,-1),Tr.clone().sub(E),bend,new THREE.Quaternion());
 /* ancestors stay at rest (no rotation), so the clavicle sits at its rest point */
 const iqU=Qu.clone().invert(),iqF=Qf.clone().invert();B[iu].position.copy(S).sub(H[ic]).sub(FPW.sh);B[iu].quaternion.copy(Qu);
 B[ifo].position.copy(E).sub(S).applyQuaternion(iqU);B[ifo].quaternion.copy(iqU).multiply(Qf);B[ih].position.copy(Tr).sub(E).applyQuaternion(iqF);B[ih].quaternion.copy(iqF).multiply(Qh)}
function fpHandQ(sd,gf,gu,kn){/* gf: gun forward, gu: gun up (camera space). Returns the hand rotation, its knuckle direction and the fist-centre offset */
 const gs=new THREE.Vector3().crossVectors(gf,gu).normalize();/* to the right */
 const gripUp=kn?gf.clone():gu.clone().multiplyScalar(.94).addScaledVector(gf,.34).normalize();
 const r=sd==='R'?solGripQ('R',gripUp,gs.clone().negate(),kn?null:gf):solGripQ('L',gripUp,gs.clone(),kn?null:gf);return{q:r.q,d:r.d,palm:r.n,off:r.off}}
const FPV=(x,y,z)=>new THREE.Vector3(x,y,z);
function fpUpdate(dt){if(!FPW.g)return;const on=whOn()&&state==='play'&&P.alive&&(cur===1||cur===2)&&!FPW.lock;FPW.g.visible=on;if(!on){if(FPW.hid){FPW.hid.forEach(ch=>ch.visible=true);FPW.hid=null}return}
 try{GM.forEach(m=>m.visible=false);gun.children.forEach(ch=>{if(ch!==FPW.g&&!ch.isLight&&!(ch.material&&ch.material.transparent)){if(ch.visible)(FPW.hid=FPW.hid||new Set()).add(ch);ch.visible=false}})}catch(e){}
 const s=FPW.s;FPW.t+=dt;const ad=ads||0;
 /* the gun group sits to the right for the old models: pull ours to the centre, like a real two-handed hold */
 {const yr=(P.yaw||0)-(FPW.ly??(P.yaw||0)),pr=(P.pitch||0)-(FPW.lp??(P.pitch||0));FPW.ly=P.yaw||0;FPW.lp=P.pitch||0;FPW.lag=(FPW.lag||new THREE.Vector2()).lerp(new THREE.Vector2(Math.max(-.06,Math.min(.06,yr/Math.max(dt,1e-3)*.012)),Math.max(-.05,Math.min(.05,pr/Math.max(dt,1e-3)*.01))),Math.min(1,dt*10));
 FPW.g.quaternion.copy(gun.quaternion).invert().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-FPW.lag.y*(1-ads*.7),-FPW.lag.x*(1-ads*.7),0)));const gp=gun.position;FPW.g.position.set(-gp.x+(gp.x-.22)*.35,-gp.y+(gp.y+.22)*.35,-gp.z+(gp.z+.45)*.35)}
 /* fired? slide kicks back and the hands climb a little */
 const a=ammo[1];if(a&&cur===1){if(FPW.lastMag>=0&&a.mag<FPW.lastMag)FPW.rec=1;FPW.lastMag=a.mag}FPW.rec=Math.max(0,FPW.rec-dt*14);
 let rw=FPV(-.1,-.33,.12),lw=FPV(.1,-.33,.12);/* shoulders, a little below and behind the eyes (camera space; +x = right of screen?) */
 const gf=FPV(0,0,-1),gu=FPV(0,1,0);
 if(cur===1){FPW.pis.visible=true;FPW.kn.visible=false;
  /* reload: the pistol tilts in, the left hand drops to the belt, brings a fresh magazine up and seats it, then racks back to the grip */
  const RL=W[1].rl||1.3;let rk=rel>0?1-rel/RL:-1;FPW.rk=rk;
  const k=FPW.rec,wb=Math.sin(bob||0),hip=FPV(.025,-.145+Math.abs(wb)*.006,-.4).add(FPV(wb*.006,0,0)),aim=FPV(0,-.087,-.38),grip=hip.clone().lerp(aim,ad).add(FPV(0,k*.012,k*.03));
  let qG=new THREE.Quaternion().setFromAxisAngle(FPV(1,0,0),k*.22);/* muzzle flip */
  let tilt=0;if(rk>=0){tilt=Math.sin(Math.min(1,rk*1.15)*Math.PI);qG=new THREE.Quaternion().setFromEuler(new THREE.Euler(.3*tilt,0,.55*tilt));grip.add(FPV(-.02*tilt,-.03*tilt,.04*tilt))}const f2=gf.clone().applyQuaternion(qG),u2=gu.clone().applyQuaternion(qG);
  FPW.pis.position.copy(grip);FPW.pis.quaternion.copy(qG).multiply(new THREE.Quaternion().setFromAxisAngle(FPV(0,1,0),Math.PI));FPW.pis.userData.slide.position.z=-.028*Math.min(1,k*1.6);
  const R_=fpHandQ('R',f2,u2),L_=fpHandQ('L',f2,u2);const gs=new THREE.Vector3().crossVectors(f2,u2).normalize();
  const Tr=grip.clone().sub(R_.off),Tl=grip.clone().addScaledVector(gs,-.013).addScaledVector(u2,-.012).addScaledVector(f2,.012).sub(L_.off);
  let TL=Tl,QL=L_.q;if(rk>=0){/* 0-.3 hand drops away, .3-.6 comes up with the magazine under the grip, .6-.8 seats it, then back */
   const down=rk<.3?rk/.3:rk<.6?1-(rk-.3)/.3:0,seat=rk>=.6&&rk<.8?(rk-.6)/.2:rk>=.8?1:0,ret=rk>=.8?(rk-.8)/.2:0;
   const under=grip.clone().addScaledVector(u2,-.16).addScaledVector(f2,-.01);const belt=FPV(-.2,-.55,.05);
   const magP=rk<.3?belt:rk<.6?belt.clone().lerp(under,(rk-.3)/.3):under.clone().lerp(grip.clone().addScaledVector(u2,-.07),seat);
   TL=ret>0?magP.clone().lerp(Tl,ret):magP.clone().addScaledVector(u2,-.04);if(!FPW.mag){FPW.mag=new THREE.Mesh(new THREE.BoxGeometry(.026,.12,.035),new THREE.MeshStandardMaterial({color:0x1a1b1d,roughness:.5,metalness:.2}));FPW.mag.renderOrder=2;FPW.mag.frustumCulled=false;FPW.g.add(FPW.mag)}
   FPW.mag.visible=rk>.25&&rk<.8;FPW.mag.position.copy(magP);FPW.mag.quaternion.copy(FPW.pis.quaternion)}else if(FPW.mag)FPW.mag.visible=false;
  fpArm('R',FPV(.16,-.35,.05),Tr,R_.q,FPV(.45,-.7,.1));fpArm('L',FPV(-.2,-.36,.07),TL,QL,FPV(-.6,-.75,.05));
  /* the pistol stays in the right hand even if the arm can't quite reach the target */
  FPW.s.mesh.updateMatrixWorld(true);const hb=FPW.s.bones[FPW.s.ix.R_Hand],hw=new THREE.Vector3();hb.getWorldPosition(hw);FPW.g.worldToLocal(hw);FPW.pis.position.copy(hw).add(R_.off).addScaledVector(u2,.022).addScaledVector(f2,-.05)}
 else{FPW.pis.visible=false;FPW.kn.visible=true;
  /* knife: right hand holds it out front, left hand up as a guard; each attack is a slash or a stab */
  if(swing>.9&&FPW.swPrev<.9&&!KNF.stab){FPW.swT=0;FPW.swK=0}FPW.swPrev=swing;FPW.swT+=dt;const DUR=FPW.swK===1?.6:.36;
  const t=Math.min(1,FPW.swT/DUR),e=t<.35?t/.35:1-(t-.35)/.65,ease=e*e*(3-2*e);
  let hp=FPV(.13,-.15,-.36),hf=FPV(-.2,.45,-1).normalize(),hu=FPV(-.15,1,.1).normalize();
  if(FPW.swT<DUR){if(FPW.swK===0){/* slash right to left */const a=t<.25?-(t/.25)*.4:Math.min(1,(t-.25)/.3),sw=a<0?a:a*a*(3-2*a);hp=FPV(.16-sw*.3,-.12+ (a<0?-a*.05:0)-sw*.1,-.33-Math.sin(Math.max(0,sw)*Math.PI)*.14);hf=FPV(.5-sw*1.1,.25-sw*.45,-1).normalize();hu=FPV(-.4-sw*.5,1,.2).normalize()}
   else{/* stab: draw back, then drive straight in and hold, then pull out */const back=t<.3?t/.3:0,thr=t<.3?0:t<.55?(t-.3)/.25:t<.75?1:1-(t-.75)/.25,e2=thr*thr*(3-2*thr);hp=FPV(.11-e2*.08,-.16+back*.02+e2*.02,-.3+back*.08-e2*.36);hf=FPV(-.08,.02,-1).normalize();hu=FPV(-.2,1,0).normalize()}}
  FPW.kn.position.copy(hp);const m=new THREE.Matrix4(),x=new THREE.Vector3().crossVectors(hu,hf).normalize(),y=new THREE.Vector3().crossVectors(hf,x).normalize();m.makeBasis(x,y,hf.clone());FPW.kn.quaternion.setFromRotationMatrix(m).multiply(new THREE.Quaternion().setFromAxisAngle(FPV(0,0,1),-.9));
  /* the knife sits in the palm with the blade forward: fingers wrap the handle, palm facing in */
  const R_=fpHandQ('R',hf,hu,1);const gsK=new THREE.Vector3().crossVectors(hf,hu).normalize();const Tr=hp.clone().sub(R_.off);
  fpArm('R',FPV(.15,-.29,.03),Tr,R_.q,FPV(.5,-.6,.2));FPW.s.mesh.updateMatrixWorld(true);{const hb=FPW.s.bones[FPW.s.ix.R_Hand],hw=new THREE.Vector3();hb.getWorldPosition(hw);FPW.g.worldToLocal(hw);FPW.kn.position.copy(hw).add(R_.off)}
  /* left hand: low at the side, just in view, rising and falling with each step; it lifts a little on an attack */
  const wb=Math.sin(bob||0),at=FPW.swT<DUR?ease:0,gp=FPV(-.2+at*.03,-.43+Math.abs(wb)*.025+at*.05,-.3+wb*.012),L_=fpHandQ('L',FPV(.15,-.35,-1).normalize(),FPV(0,1,0),1);fpArm('L',FPV(-.15,-.29,.03),gp,L_.q,FPV(-.6,-.4,.3))}
 FPW.s.mesh.updateMatrixWorld(true)}
/* only the pistol and the knife on the warehouse */
{const _so=slotOf;slotOf=function(){if(whOn())return[1,2,1,2];return _so.apply(this,arguments)}}
{const _sw=swapW;swapW=function(){if(whOn()){selW(cur===1?2:1);return}return _sw.apply(this,arguments)}}
{const _se=selW;selW=function(i){if(whOn()&&i!==1&&i!==2)i=cur===1?2:1;return _se.call(this,i)}}
{const _st=slideStep;slideStep=function(){if(whOn()){try{SL.t=0;SL.k=0}catch(e){}return}return _st.apply(this,arguments)}}
function fpStats(on){const w=W[1];if(on&&!FPW.saved){FPW.saved={n:w.n,mag:w.mag,res:w.res,rate:w.rate,auto:w.auto,sp:w.sp,rc:w.rc,len:w.len};Object.assign(w,{n:'G34 GEN6',mag:17,res:85,rate:.085,auto:1,sp:.008,rc:.014,len:.2});try{if(ammo[1]&&ammo[1].mag>17)ammo[1].mag=17}catch(e){}}
 else if(!on&&FPW.saved){Object.assign(W[1],FPW.saved);FPW.saved=null}}
(function fpLoop(){let last=performance.now();const L=()=>{requestAnimationFrame(L);const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;try{const on=whOn()&&state==='play';fpStats(on);if(on&&cur!==1&&cur!==2){cur=1;rel=0}}catch(e){}};L()})();
/* posed right before every frame is drawn, after the game moved the gun */
{const r1=R.render;let last=performance.now();R.render=function(s_,c_){if(s_===sc&&R.getRenderTarget()===null){const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;try{if(!FPW.g&&window.MZSOLD)fpMake();fpUpdate(dt)}catch(e){if(!fpUpdate.err){fpUpdate.err=1;window.__fperr=e.stack;console.error('fp',e)}}}return r1.apply(this,arguments)}}
{const _st=start;start=function(){const r=_st.apply(this,arguments);try{if(whOn()){fpStats(true);resetAmmo();cur=1}}catch(e){}return r}}
/* knife on the warehouse: a click is a slash (about 4 to kill), R or right-click is a slower, stronger stab (2 to kill) */
const KNF={stab:0,pend:null};
function knStats(on){const w=W[2];if(on&&!KNF.sv){KNF.sv={dmg:w.dmg,rate:w.rate,rng:w.rng};Object.assign(w,{dmg:27,rate:.42,rng:2.3})}else if(!on&&KNF.sv){Object.assign(W[2],KNF.sv);KNF.sv=null}}
function knStab(){if(!whOn()||state!=='play'||!P.alive||cur!==2||cd>0||(typeof QT!=='undefined'&&QT.on))return;cd=.95;swing=1;FPW.swK=1;FPW.swT=0;FPW.swPrev=1;KNF.stab=1;try{snd(260,.12,'triangle',.15)}catch(e){}
 /* the blade lands a moment after the thrust starts */setTimeout(()=>{try{if(state!=='play'||!P.alive)return;const d=new THREE.Vector3();cam.getWorldDirection(d);shoot(cam.position,d,Object.assign({},W[2],{dmg:55,rng:2.6,stab:1}))}catch(e){}},170)}
addEventListener('keydown',e=>{if((e.key==='r'||e.key==='R')&&!e.repeat&&whOn()&&cur===2){knStab();e.stopPropagation()}},true);
addEventListener('mousedown',e=>{if(e.button===2&&whOn()&&cur===2&&state==='play'){knStab()}},true);
/* a normal click on the knife is always a slash */
{const _fu=fpUpdate;fpUpdate=function(dt){if(swing>.9&&FPW.swPrev<.9&&!KNF.stab){FPW.swT=0;FPW.swK=0;FPW.swPrev=swing}if(KNF.stab&&FPW.swT>.5)KNF.stab=0;return _fu(dt)}}
(function knLoop(){requestAnimationFrame(knLoop);try{knStats(whOn()&&state==='play')}catch(e){}})();
