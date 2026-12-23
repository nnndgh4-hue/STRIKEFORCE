/* ===== CHAT B: hg84 = the close knife-fight takedown =====
   1 in 6 knife attacks at arm's length turn into a struggle: the soldier tackles you to the floor, you flip him over,
   and you have to drive the knife down while he holds your wrists and pushes back (the view shakes). A button appears
   at a random spot on the screen each time you hit it. Fast enough: you stab him. Too slow: he flips you, takes the
   knife and stabs you; if that kills you, you are ELIMINATED. Nobody else can hurt either of you while it happens. */
const QT={on:false,b:null,ph:'',t:0,prog:0,n:0,el:null,C:null,d:null,sR:null,cd:new Map(),bd:null,kn:null,shake:0,need:16,lim:4.5,dir:null};
const QV=(x,y,z)=>new THREE.Vector3(x,y,z);
function qtUI(){if(QT.el)return QT.el;const st=document.createElement('style');st.textContent=`#qtmsg{position:fixed;z-index:60;left:0;right:0;top:20%;text-align:center;font:900 30px Inter,sans-serif;color:#fff;letter-spacing:.08em;text-shadow:0 0 10px #000,0 0 3px #000;display:none;pointer-events:none}#qtmsg small{display:block;font:700 15px Inter,sans-serif;opacity:.85;margin-top:6px;letter-spacing:.04em}
#qtbar{position:fixed;z-index:60;left:50%;bottom:16%;width:min(70vw,420px);height:20px;transform:translateX(-50%);border:3px solid #fff;border-radius:11px;background:rgba(0,0,0,.55);display:none;overflow:hidden;pointer-events:none}#qtbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#b31212,#ff5a3c)}
#qtel{position:fixed;inset:0;z-index:61;display:none;align-items:center;justify-content:center;font:900 64px Inter,sans-serif;color:#e21b1b;letter-spacing:.12em;text-shadow:0 0 20px #000,0 0 4px #000;pointer-events:none}`;document.head.appendChild(st);
 const msg=document.createElement('div');msg.id='qtmsg';msg.innerHTML='PRESS AS FAST AS YOU CAN!<small>tap the screen, click, or hit any key to fill the bar and drive the knife in</small>';document.body.appendChild(msg);
 const bar=document.createElement('div');bar.id='qtbar';bar.innerHTML='<i></i>';document.body.appendChild(bar);const el=document.createElement('div');el.id='qtel';el.textContent='ELIMINATED';document.body.appendChild(el);
 /* any press counts: mouse, keyboard, touch (taken before the game sees it so nothing else fires) */
 const hit=e=>{if(!(QT.on&&QT.ph==='fight'))return;if(e.repeat)return;e.preventDefault&&e.cancelable&&e.preventDefault();e.stopPropagation();QT.prog=Math.min(1.2,QT.prog+1/QT.need);QT.n++;QT.shake=1;try{snd(160+QT.n*14,.04,'square',.07)}catch(x){}};
 addEventListener('pointerdown',hit,true);addEventListener('touchstart',hit,{capture:true,passive:false});addEventListener('keydown',hit,true);
 return QT.el={b:msg,bar,el}}
function qtMove(){qtUI()}
function qtCanStart(b){return whOn()||true}
function qtStart(b){if(QT.on||!b||b.dead)return false;QT.on=true;QT.b=b;b.qte=1;QT.ph='push';QT.t=0;QT.prog=0;QT.n=0;P.qte=1;
 const d=QV(b.x-P.x,0,b.z-P.z);if(d.lengthSq()<1e-4)d.set(-Math.sin(P.yaw),0,-Math.cos(P.yaw));d.normalize();QT.d=d;QT.sR=QV().crossVectors(d,QV(0,1,0)).normalize();
 const gy=(()=>{try{return groundAt(P.x,P.z,(P.y||0)+.4,.3)}catch(e){return 0}})();const C0=QV((P.x+b.x)/2,gy,(P.z+b.z)/2);
 /* room to fall: find a direction where both bodies fit on open floor, or don't start */
 let ok=false;for(let k=0;k<8&&!ok;k++){const dd=d.clone().applyAxisAngle(QV(0,1,0),k*Math.PI/4*(k%2?1:-1)*Math.ceil(k/2)/ (k?Math.ceil(k/2):1));const ss=QV().crossVectors(dd,QV(0,1,0)).normalize();let free=true;
  for(const a of[-1.25,-.7,0,.7,1.1])for(const b2 of[-.55,0,.55]){const x=C0.x+dd.x*a+ss.x*b2,z=C0.z+dd.z*a+ss.z*b2;try{if(blocked(x,z,gy,gy+1.2,.15)||Math.abs(groundAt(x,z,gy+.4,.15)-gy)>.25){free=false}}catch(e){}}
  if(free){ok=true;d.copy(dd);QT.sR=ss}}
 if(!ok){QT.on=false;QT.b=null;b.qte=0;P.qte=0;return false}
 QT.d=d;QT.C=C0;
 QT.cur0=cur;cur=2;rel=0;ads=0;try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}
 if(!QT.kn&&SOL.knifeMake){QT.kn=SOL.knifeMake();QT.kn.traverse(o=>{if(o.isMesh)o.castShadow=true})}
 try{snd(120,.35,'sawtooth',.2)}catch(e){}return true}
function qtEnd(){const b=QT.b;QT.on=false;P.qte=0;if(b){b.qte=0;b.tg=null}const u=qtUI();u.b.style.display='none';u.bar.style.display='none';if(QT.kn&&QT.kn.parent)QT.kn.parent.remove(QT.kn);QT.b=null;cur=QT.cur0===1||QT.cur0===2?QT.cur0:cur;
 try{P.x=QT.C.x-QT.d.x*.5;P.z=QT.C.z-QT.d.z*.5}catch(e){}}
/* bot poses (world points, skel order) */
function qtUnder(F){const C=QT.C,d=QT.d,s=QT.sR,y=v=>QV(0,v,0),at=(a,b2,h)=>C.clone().addScaledVector(d,a).addScaledVector(s,b2).add(y(h));
 const hR=F?F.R:at(.45,.12,.55),hL=F?F.L:at(.45,-.12,.55);
 return[at(0,0,.15),at(.42,0,.17),at(.58,0,.16),at(.75,0,.14),at(.5,-.2,.16),at(.5,.2,.16),at(.5,-.33,.32),at(.5,.33,.32),hL,hR,at(0,-.12,.14),at(0,.12,.14),at(-.4,-.17,.32),at(-.4,.17,.3),at(-.78,-.2,.07),at(-.78,.2,.07)]}
function qtOver(k,stab){const C=QT.C,d=QT.d,s=QT.sR,y=v=>QV(0,v,0),at=(a,b2,h)=>C.clone().addScaledVector(d,a).addScaledVector(s,b2).add(y(h));
 const lean=.25+.1*k,hR=stab!=null?at(-.55,.06,.95-stab*.7):at(-.62,.12,.28),hL=stab!=null?at(-.6,-.1,.32):at(-.62,-.12,.28);
 return[at(-.05,0,.56),at(-lean,0,.9),at(-lean-.08,0,1.02),at(-lean-.15,0,1.12),at(-lean,-.2,.95),at(-lean,.2,.95),at(-lean-.2,-.3,.62),at(-lean-.15,.3,.62+(stab!=null?.3*(1-stab):0)),hL,hR,at(-.05,-.12,.55),at(-.05,.12,.55),at(.05,-.18,.08),at(.05,.18,.08),at(.45,-.16,.07),at(.45,.16,.07)]}
/* camera: lying on the back under him, or on top looking down at him */
function qtCam(ph,t,out){const C=QT.C,d=QT.d,s=QT.sR,up=QV(0,1,0);let pos,look,roll=0;
 const lie=()=>({p:C.clone().addScaledVector(d,-1.05).add(QV(0,.22,0)),l:C.clone().addScaledVector(d,-.25).add(QV(0,1.0,0))}),top=()=>({p:C.clone().addScaledVector(d,.12).add(QV(0,.95,0)),l:C.clone().addScaledVector(d,.44).add(QV(0,.15,0))}),stand=()=>({p:QV(P.x,(P.y||0)+1.7,P.z),l:C.clone().add(QV(0,1.2,0)).addScaledVector(d,.6)});
 const mix=(a,b,k)=>({p:a.p.clone().lerp(b.p,k),l:a.l.clone().lerp(b.l,k)});const e=k=>k*k*(3-2*k);
 let v;if(ph==='push'){v=mix(stand(),lie(),e(Math.min(1,t/.55)))}else if(ph==='flip'){const k=e(Math.min(1,t/.6));v=mix(lie(),top(),k);roll=Math.sin(k*Math.PI)*1.3}else if(ph==='fight'||ph==='win'){v=top()}else if(ph==='lose'){v=mix(top(),lie(),e(Math.min(1,t/.5)));roll=-Math.sin(Math.min(1,t/.5)*Math.PI)*1.2}else{v=mix(QT.last||top(),{p:QV(QT.C.x-QT.d.x*.5,QT.C.y+1.7,QT.C.z-QT.d.z*.5),l:QT.C.clone().addScaledVector(QT.d,2).add(QV(0,1.5,0))},e(Math.min(1,t/.6)))}
 out.position.copy(v.p);out.up.set(0,1,0);out.lookAt(v.l);if(roll)out.rotateZ(roll);
 if(QT.shake>0||ph==='fight'){const a=(ph==='fight'?.012+.02*QT.shake:0);out.rotateX((Math.random()-.5)*a);out.rotateY((Math.random()-.5)*a);out.position.add(QV((Math.random()-.5)*a*.3,(Math.random()-.5)*a*.3,0))}
 if(ph!=='getup')QT.last=v}
function qtTick(dt){if(!QT.on)return;const b=QT.b;QT.t+=dt;QT.shake=Math.max(0,QT.shake-dt*4);for(const k in keys)keys[k]=0;mb[0]=mb[1]=mb[2]=0;P.vx=P.vz=0;
 if(!b||(b.dead&&QT.ph!=='win'&&QT.ph!=='getup')){qtEnd();return}b.hp=Math.max(b.hp,1);
 const u=qtUI();
 if(QT.ph==='push'&&QT.t>.75){QT.ph='flip';QT.t=0}
 else if(QT.ph==='flip'&&QT.t>.65){QT.ph='fight';QT.t=0;u.b.style.display='block';u.bar.style.display='block';qtMove()}
 else if(QT.ph==='fight'){QT.prog=Math.max(0,QT.prog-dt*.22);u.bar.firstChild.style.width=Math.min(100,QT.prog*100)+'%';
  if(QT.prog>=1){QT.ph='win';QT.t=0;u.b.style.display='none';u.bar.style.display='none'}else if(QT.t>QT.lim){QT.ph='lose';QT.t=0;u.b.style.display='none';u.bar.style.display='none';try{snd(90,.4,'sawtooth',.2)}catch(e){}}}
 else if(QT.ph==='win'&&!QT.killed&&QT.t>.18){QT.killed=1;const p=b.m.sol?(()=>{const w=QV();b.m.sol.bones[b.m.sol.ix.Spine02].getWorldPosition(w);return w})():QV(b.x,.3,b.z);try{blood(p,10);splat(p.x,p.z)}catch(e){}QT.allow=1;try{b.qte=0;killBot(b,P,QT.d.clone(),0)}catch(e){}QT.allow=0;b.qte=1;try{snd(70,.25,'square',.2)}catch(e){}}
 else if(QT.ph==='win'&&QT.t>.75){QT.ph='getup';QT.t=0;QT.killed=0}
 else if(QT.ph==='lose'&&!QT.stabbed&&QT.t>1.05){QT.stabbed=1;try{blood(QV(QT.C.x-QT.d.x*.6,.3,QT.C.z-QT.d.z*.6),8)}catch(e){}QT.allow=1;try{damageP(72,b)}catch(e){}QT.allow=0;
  if(!P.alive){const el=u.el;el.style.display='flex';setTimeout(()=>el.style.display='none',2600)}}
 else if(QT.ph==='lose'&&QT.t>1.5){QT.stabbed=0;if(!P.alive){qtEnd();return}QT.ph='getup';QT.t=0}
 else if(QT.ph==='getup'&&QT.t>.65){qtEnd();return}
 /* the soldier's body */
 if(b.m&&b.m.sol&&!b.dead){let Pp;const F=qtFPHands();if(QT.ph==='push'){const k=Math.min(1,QT.t/.6);Pp=qtOver(k)}else if(QT.ph==='flip'){const k=Math.min(1,QT.t/.6);const A=qtOver(1),B2=qtUnder(F);Pp=A.map((p,i)=>p.clone().lerp(B2[i],k*k*(3-2*k)))}else if(QT.ph==='lose'){const k=Math.min(1,QT.t/.5);const A=qtUnder(F),B2=qtOver(1,QT.t>.6?Math.min(1,(QT.t-.6)/.45):0);Pp=A.map((p,i)=>p.clone().lerp(B2[i],k*k*(3-2*k)))}else Pp=qtUnder(F);
  b.g.position.set(0,0,0);b.g.rotation.set(0,0,0);b.x=QT.C.x;b.z=QT.C.z;solPose(b.m.sol,Pp,{relax:1});if(b.m.gun)b.m.gun.visible=false;if(b.m.sol.pistol)b.m.sol.pistol.visible=false;
  if(QT.kn){const hb=b.m.sol.bones[b.m.sol.ix.R_Hand];if(QT.ph==='lose'){if(QT.kn.parent!==hb){hb.add(QT.kn);QT.kn.position.set(0,-.08,.02);QT.kn.rotation.set(Math.PI/2,0,0)}}else if(QT.kn.parent)QT.kn.parent.remove(QT.kn)}}}
/* where the player's hands are (world), so the soldier under you can grab your wrists */
function qtFPHands(){try{if(!FPW.s||!FPW.g.visible)return null;const s=FPW.s,R_=QV(),L_=QV();s.bones[s.ix.R_Hand].getWorldPosition(R_);s.bones[s.ix.L_Hand].getWorldPosition(L_);return{R:R_.add(QV(0,-.03,0)),L:L_.add(QV(0,-.03,0))}}catch(e){return null}}
/* first-person view in the struggle: both hands on the knife, the blade pointing down at his chest */
{const _fu=fpUpdate;fpUpdate=function(dt){if(!QT.on)return _fu(dt);if(!FPW.g)return;const show=QT.ph==='fight'||QT.ph==='win'||(QT.ph==='flip'&&QT.t>.4);FPW.g.visible=show;try{GM.forEach(m=>m.visible=false)}catch(e){}if(!show)return;
 FPW.g.position.set(-gun.position.x,-gun.position.y,-gun.position.z);gun.rotation.set(0,0,0);FPW.pis.visible=false;FPW.kn.visible=true;
 const k=QT.ph==='win'?Math.min(1,QT.t/.15):QT.prog,sh=QT.ph==='fight'?(Math.random()-.5)*(.006+.012*QT.shake):0;
 const grip=FPV(sh,-.1+sh,-.4-.18*k),kf=FPV(0,.45,-1).normalize(),ku=FPV(1,0,0);
 FPW.kn.position.copy(grip);const m=new THREE.Matrix4(),x=new THREE.Vector3().crossVectors(ku,kf).normalize(),y=new THREE.Vector3().crossVectors(kf,x).normalize();m.makeBasis(x,y,kf.clone());FPW.kn.quaternion.setFromRotationMatrix(m);
 const R_=fpHandQ('R',kf,ku,1),L_=fpHandQ('L',kf,ku,1);fpArm('R',FPV(.15,-.29,.03),grip.clone().sub(R_.off),R_.q,FPV(.5,-.6,.2));fpArm('L',FPV(-.15,-.29,.03),grip.clone().add(FPV(-.01,.0,.06)).sub(L_.off),L_.q,FPV(-.5,-.6,.2));FPW.s.mesh.updateMatrixWorld(true)}}
/* start: a knife swing at arm's length, 1 in 6 */
{const _s=shoot;shoot=function(o,dir,w){try{if(o===cam.position&&w&&w.melee&&state==='play'&&P.alive&&!QT.on&&!(typeof HGM!=='undefined'&&HGM.on)&&!(typeof MP!=='undefined'&&MP.on)){
  let best=null,bd=2.3;for(const b of bots){if(b.dead||b.park||b.team===0||!b.g.visible)continue;const dx=b.x-P.x,dz=b.z-P.z,dd=Math.hypot(dx,dz);if(dd>bd)continue;if((dx*dir.x+dz*dir.z)/(dd||1)<.4)continue;best=b;bd=dd}
  if(best){const last=QT.cd.get(best)||0;if(performance.now()-last>8000){QT.cd.set(best,performance.now());if(Math.random()<1/6&&qtStart(best))return}}}}catch(e){console.error('qt',e)}return _s(o,dir,w)}}
/* nobody else can hurt either of you while it happens */
{const _d=damageP;damageP=function(d,by){if(QT.on&&!QT.allow)return;return _d.apply(this,arguments)}}
{const _k=killBot;killBot=function(v,by,dir,hs){if(v&&v.qte&&!QT.allow){v.hp=Math.max(v.hp||0,30);return}return _k.apply(this,arguments)}}
{const _t=targets;targets=function(){const L=_t.apply(this,arguments);if(!QT.on||!QT.b)return L;const hid=new Set(QT.b.hit||[]);return L.filter(m=>!hid.has(m)&&!(m.userData&&m.userData.bot===QT.b))}}
{const _u=updBot;updBot=function(b,dt){if(b.qte&&!b.dead)return;return _u.apply(this,arguments)}}
/* drive it every frame and take over the camera while drawing */
(function qtLoop(){let last=performance.now();const L=()=>{requestAnimationFrame(L);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;try{if(QT.on)qtTick(dt)}catch(e){console.error('qtTick',e);qtEnd()}};L()})();
{const r1=R.render;R.render=function(s_,c_){if(QT.on&&s_===sc&&R.getRenderTarget()===null&&c_===cam){const p=c_.position.clone(),q=c_.quaternion.clone(),u=c_.up.clone();try{qtCam(QT.ph,QT.t,c_);c_.updateMatrixWorld(true);return r1.apply(this,arguments)}finally{c_.position.copy(p);c_.quaternion.copy(q);c_.up.copy(u);c_.updateMatrixWorld(true)}}return r1.apply(this,arguments)}}
