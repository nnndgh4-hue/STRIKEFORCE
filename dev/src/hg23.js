/* =====================================================================
   FREE CAM · admins any time, everyone else while spectating: fly anywhere over the arena
   ===================================================================== */
const HGFC={on:0,x:0,y:0,z:0,fast:0,p:{f:0,b:0,l:0,r:0,u:0,d:0},in:null};
{const st=document.createElement('style');st.textContent='#hgfcb{position:fixed;right:12px;top:96px;z-index:62;display:none;padding:9px 14px;border-radius:10px;border:2px solid #7fd0ff;background:#0c1016ee;color:#fff;font:900 12px Inter,sans-serif;letter-spacing:.1em;touch-action:manipulation;user-select:none;-webkit-user-select:none}'
 +'#hgfcp{position:fixed;inset:0;z-index:61;pointer-events:none;display:none;font-family:Inter,sans-serif}#hgfcp .k{position:absolute;pointer-events:auto;width:54px;height:54px;border-radius:12px;background:#0c1016cc;border:2px solid #7fd0ff88;color:#fff;font:900 18px Inter,sans-serif;display:flex;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none}#hgfcp .k.on{background:#2a6a9acc}'
 +'#hgfcp .h{position:absolute;left:50%;top:54px;transform:translateX(-50%);color:#fff;font:800 11px Inter,sans-serif;letter-spacing:.1em;text-shadow:0 1px 4px #000;text-align:center;white-space:nowrap;opacity:.85}';document.head.appendChild(st)}
const hgFcB=hgDiv('hgfcb'),hgFcP=hgDiv('hgfcp');
hgFcP.innerHTML='<div class="h">FREE CAM · WASD MOVE · SPACE UP · C DOWN · SHIFT FAST · V EXIT</div>';
[['f','▲',70,150,'l'],['b','▼',70,20,'l'],['l','◀',10,85,'l'],['r','▶',130,85,'l'],['u','⤒',10,150,'r'],['d','⤓',10,85,'r'],['fast','⚡',10,20,'r']].forEach(a=>{const k=document.createElement('div');k.className='k';k.textContent=a[1];k.style.bottom=a[3]+'px';k.style[a[4]==='l'?'left':'right']=a[2]+'px';
 const set=v=>{if(a[0]==='fast')HGFC.fast=v;else HGFC.p[a[0]]=v;k.classList.toggle('on',!!v)};k.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{k.setPointerCapture(e.pointerId)}catch(x){}set(1)});['pointerup','pointercancel'].forEach(n=>k.addEventListener(n,()=>set(0)));hgFcP.appendChild(k)});
function hgFcAllowed(){return !!(HGM.on&&HGM.map&&state==='play'&&!(HGM.ph==='rise'||HGM.ph==='count'||HGM.ph==='fly')&&(hgAdminOn()||HGM.view||(HGM.spec&&HGM.spec.on)||!P.alive))}
function hgFcSet(on){if(on&&!hgFcAllowed())return;if(on===!!HGFC.on)return;HGFC.on=on?1:0;HGM.fcOn=HGFC.on;
 if(on){const c=cam.position;HGFC.x=c.x;HGFC.y=Math.max(c.y,hgG(c.x,c.z)+3);HGFC.z=c.z;toast('FREE CAM — FLY AROUND THE ARENA')}else{for(const k in HGFC.p)HGFC.p[k]=0;HGFC.fast=0;[...hgFcP.querySelectorAll('.k')].forEach(k=>k.classList.remove('on'))}
 hgFcP.style.display=on?'block':'none';hgFcB.textContent=on?'🎥 EXIT FREE CAM':'🎥 FREE CAM';
 try{if(on){const e=new THREE.Euler().setFromQuaternion(cam.quaternion,'YXZ');P.yaw=e.y;P.pitch=Math.max(-1.5,Math.min(1.5,e.x));hgSp.style.display='none'}else if(HGM.spec&&HGM.spec.on)hgSp.style.display='flex'}catch(er){}}
hgFcB.textContent='🎥 FREE CAM';hgFcB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hgFcSet(!HGFC.on)});
addEventListener('keydown',e=>{if(!HGM.on||HGM.typing||e.code!=='KeyV'||e.repeat)return;if(HGFC.on||hgFcAllowed()){e.preventDefault();e.stopImmediatePropagation();hgFcSet(!HGFC.on)}},true);
HGFC.kd={};addEventListener('keydown',e=>{if(HGFC.on&&!HGM.typing){HGFC.kd[e.code]=1;if(/^(KeyW|KeyA|KeyS|KeyD|Space|KeyC|ShiftLeft|ShiftRight|ArrowUp|ArrowDown|ArrowLeft|ArrowRight|ControlLeft)$/.test(e.code))e.preventDefault()}},true);addEventListener('keyup',e=>{HGFC.kd[e.code]=0},true);addEventListener('blur',()=>{HGFC.kd={}});
{const _m=mfUpd;mfUpd=function(){if(HGFC.on&&HGM.on){HGFC.in={k:Object.assign({},keys),jx:(TJ&&TJ.x)||0,jy:(TJ&&TJ.y)||0};for(const k in keys)keys[k]=0;mb[0]=mb[1]=mb[2]=0;try{TJ.x=0;TJ.y=0}catch(e){}}return _m.apply(this,arguments)}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{const ok=hgFcAllowed();hgFcB.style.display=ok&&!HGM.typing?'block':'none';hgFcB.style.right='10px';hgFcB.style.top=(hgAB.style.display==='block'?'128px':'96px');hgAP.style.top='170px';
  if(HGFC.on&&!ok)hgFcSet(false);
  if(!(HGFC.on&&HGM.on))return;const K=Object.assign({},(HGFC.in&&HGFC.in.k)||{},HGFC.kd),p=HGFC.p,jx=HGFC.in?HGFC.in.jx:0,jy=HGFC.in?HGFC.in.jy:0;
  let f=(K.KeyW||K.ArrowUp||p.f?1:0)-(K.KeyS||K.ArrowDown||p.b?1:0)-jy,s=(K.KeyD||K.ArrowRight||p.r?1:0)-(K.KeyA||K.ArrowLeft||p.l?1:0)+jx,u=(K.Space||p.u?1:0)-(K.KeyC||K.ControlLeft||p.d?1:0);
  const sp=(HGFC.fast||K.ShiftLeft||K.ShiftRight?95:32)*dt;cam.updateMatrixWorld();const d=new THREE.Vector3();cam.getWorldDirection(d);const r=new THREE.Vector3().crossVectors(d,new THREE.Vector3(0,1,0)).normalize();
  HGFC.x+=(d.x*f+r.x*s)*sp;HGFC.y+=(d.y*f+r.y*s+u*.9)*sp;HGFC.z+=(d.z*f+r.z*s)*sp;const L=HGR+80;HGFC.x=Math.max(-L,Math.min(L,HGFC.x));HGFC.z=Math.max(-L,Math.min(L,HGFC.z));HGFC.y=Math.max(hgG(HGFC.x,HGFC.z)+1.2,Math.min(420,HGFC.y));
  cam.position.set(HGFC.x,HGFC.y,HGFC.z);cam.rotation.z=0;try{hgSp.style.display='none'}catch(e){}cam.updateMatrixWorld();if(P.alive)P.prot=Math.max(P.prot||0,2);try{if(HGM.arms)HGM.arms.visible=false}catch(e){}}catch(e){console.error('fc',e)}}}
{const _c=hgCleanup;hgCleanup=function(){_c();try{hgFcSet(false);hgFcB.style.display='none'}catch(e){}}}
/* looking around in free cam while dead or spectating (the base game only turns the view for living players) */
{let lt=null;const kk=()=>.005*((typeof S!=='undefined'&&S.sens)||1),clampP=v=>Math.max(-1.5,Math.min(1.5,v));
addEventListener('touchstart',e=>{if(!(HGFC.on&&!P.alive))return;if(e.target.closest&&e.target.closest('#hgfcp,#hgfcb,#hga,#hgap,#tj,#jb,button'))return;const t=e.changedTouches[0];lt={id:t.identifier,x:t.clientX,y:t.clientY}},true);
addEventListener('touchmove',e=>{if(!lt||!(HGFC.on&&!P.alive))return;for(const t of e.changedTouches)if(t.identifier===lt.id){P.yaw-=(t.clientX-lt.x)*kk();P.pitch=clampP(P.pitch-(t.clientY-lt.y)*kk());lt.x=t.clientX;lt.y=t.clientY}},true);
addEventListener('touchend',e=>{if(lt)for(const t of e.changedTouches)if(t.identifier===lt.id)lt=null},true);
addEventListener('mousemove',e=>{if(!(HGFC.on&&!P.alive))return;const k=.0022*((typeof S!=='undefined'&&S.sens)||1);if(document.pointerLockElement===R.domElement||(e.buttons&1)){P.yaw-=e.movementX*k;P.pitch=clampP(P.pitch-e.movementY*k)}},true)}
