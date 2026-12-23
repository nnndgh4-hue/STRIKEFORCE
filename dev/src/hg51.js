/* ===== THIRD PERSON (Hunger Games only): H key or the 👁 button switches first person → over the shoulder → further back ===== */
const HGTP={m:0,d:0};try{HGTP.m=Math.max(0,Math.min(2,+localStorage.hgTP||0))}catch(e){}
function hgTPOn(){return !!(HGTP.m&&HGM.on&&HGM.map&&P.alive&&HGM.ph!=='fly'&&!HGM.view&&!(HGM.spec&&HGM.spec.on)&&!HGFC.on&&state==='play')}
function hgTPSet(v){HGTP.m=((v|0)+3)%3;try{localStorage.hgTP=HGTP.m}catch(e){}HGTP.d=0;toast(['FIRST PERSON','THIRD PERSON','THIRD PERSON · FAR'][HGTP.m]);hgTPBtn.textContent='👁 '+['1ST','3RD','FAR'][HGTP.m]+' (H)'}
addEventListener('keydown',e=>{if(!HGM.on||!HGM.map||HGM.typing||e.code!=='KeyH'||e.repeat)return;e.preventDefault();e.stopImmediatePropagation();hgTPSet(HGTP.m+1)},true);
const hgTPBtn=document.createElement('div');hgTPBtn.id='hgtpb';hgTPBtn.textContent='👁 '+['1ST','3RD','FAR'][HGTP.m]+' (H)';document.body.appendChild(hgTPBtn);
{const st=document.createElement('style');st.textContent='#hgtpb{position:fixed;right:10px;top:128px;z-index:44;display:none;padding:7px 11px;border-radius:9px;background:#10141ce8;border:1.5px solid #9fc8f2;color:#9fc8f2;font:900 11px Inter,sans-serif;letter-spacing:.08em;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation}';document.head.appendChild(st)}
hgTPBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hgTPSet(HGTP.m+1)});
/* the button sits under the inventory button; the admin panel moves down to make room */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{const show=HGM.on&&HGM.map&&P.alive&&HGM.ph!=='fly'&&!HGM.view&&!HGM.typing&&!HGFC.on&&!(HGM.spec&&HGM.spec.on);hgTPBtn.style.display=show?'block':'none';
 if(show){const ib=hgInB.style.display==='block',t=(parseInt(hgInB.style.top)||92)+(ib?36:0);hgTPBtn.style.top=t+'px';hgAP.style.top=(t+40)+'px'}
 /* your body: real colours in third person, invisible (shadow only) in first person */
 const b=HGSELF.m;if(b&&!b.low&&b.om){const tp=hgTPOn(),M=HGSELF.mat;if(b.tpS!==tp){b.tpS=tp;for(const k in b.rl.ms){const m=b.rl.ms[k];if(k==='eye'||k==='lash'||k==='brow'){m.visible=tp;if(tp&&b.om[k])m.material=b.om[k];continue}m.material=tp?b.om[k]:(k==='skin'?M[0]:M[1])}}
  if(b.sh&&b.shTp!==tp+'|'+b.sh.uuid){b.shTp=tp+'|'+b.sh.uuid;b.sh.traverse(o=>{if(o.isMesh&&o.userData.om)o.material=tp?o.userData.om:M[2]})}}}catch(e){console.error('tp',e)}}}
/* the camera: behind and over the right shoulder, pulled in when the ground, a rock or a tree is in the way */
function hgTPPlace(){const e=cam.position,f=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),r=new THREE.Vector3(1,0,0).applyQuaternion(cam.quaternion),D=HGTP.m===2?5.4:3.1,side=HGTP.m===2?.35:.55,up=.28;
 const tx=e.x-f.x*D+r.x*side,ty=e.y-f.y*D+up,tz=e.z-f.z*D+r.z*side;let k=1;const N=16;
 for(let i=1;i<=N;i++){const u=i/N,x=e.x+(tx-e.x)*u,y=e.y+(ty-e.y)*u,z=e.z+(tz-e.z)*u;if(hgG(x,z)+.3>y||(y<e.y+2.5&&u*D>.6&&hgHit(x,z,.18))){k=Math.max(0,(i-1)/N);break}}
 HGTP.d=k<HGTP.d?k:HGTP.d+(k-HGTP.d)*.12;const q=Math.max(.12,HGTP.d);cam.position.set(e.x+(tx-e.x)*q,e.y+(ty-e.y)*q,e.z+(tz-e.z)*q);const g=hgG(cam.position.x,cam.position.z)+.25;if(cam.position.y<g)cam.position.y=g}
{const _r=R.render.bind(R);R.render=function(s,c){if(c!==cam||!hgTPOn())return _r(s,c);const p=cam.position.clone(),A=HGM.arms,K=HGM.kitM,av=A&&A.visible,kv=K&&K.visible;
 if(A)A.visible=false;if(K)K.visible=false;let out;try{hgTPPlace();cam.updateMatrixWorld();out=_r(s,c)}finally{cam.position.copy(p);cam.updateMatrixWorld();if(A)A.visible=av;if(K)K.visible=kv}return out}}
/* ===== the admin panel scrolls when it is taller than the screen; buttons fire on a tap, not when a swipe starts on them ===== */
{const st=document.createElement('style');st.textContent='#hgap{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:none;max-height:calc(100vh - 140px);scrollbar-width:thin}#hgap>*{flex-shrink:0;touch-action:none}#hgap::-webkit-scrollbar{width:5px}#hgap::-webkit-scrollbar-thumb{background:#f668;border-radius:3px}';document.head.appendChild(st)}
{let st=null,tgt=null,pass=false;
 hgAP.addEventListener('pointerdown',e=>{if(pass)return;e.stopPropagation();e.stopImmediatePropagation();st={x:e.clientX,y:e.clientY,s:hgAP.scrollTop,id:e.pointerId};tgt=e.target},true);
 hgAP.addEventListener('pointerup',e=>{if(!st||e.pointerId!==st.id)return;const moved=Math.hypot(e.clientX-st.x,e.clientY-st.y)>9||Math.abs(hgAP.scrollTop-st.s)>4,t=tgt;st=null;tgt=null;e.stopPropagation();if(moved||!t||!t.isConnected)return;
  pass=true;try{t.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:e.pointerType}))}catch(er){try{t.dispatchEvent(new MouseEvent('pointerdown',{bubbles:true,cancelable:true}))}catch(e2){}}pass=false},true);
 hgAP.addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;e.stopPropagation();if(e.pointerType!=='mouse'||e.buttons)hgAP.scrollTop=st.s-(e.clientY-st.y)},true);
 hgAP.addEventListener('pointercancel',()=>{st=null;tgt=null},true);
 ['touchstart','touchmove','touchend'].forEach(n=>hgAP.addEventListener(n,e=>{e.stopPropagation();if(n==='touchmove'&&e.cancelable)e.preventDefault()},{passive:false}));
 hgAP.addEventListener('wheel',e=>{e.stopPropagation()},{passive:true});}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(hgAP.style.display==='flex'){const H=innerHeight||600;let t=parseInt(hgAP.style.top)||124;if(H-t<300){t=10;hgAP.style.top='10px';hgAP.style.right=((hgAB.offsetWidth||0)>0?Math.max(hgAB.offsetWidth,hgInB.offsetWidth||0,hgTPBtn.offsetWidth||0)+20:140)+'px'}else hgAP.style.right='10px';hgAP.style.maxHeight=(H-t-10)+'px'}}catch(e){}}}
/* the camera (POV) button must disappear as soon as you leave or finish the Hunger Games, also on the home page */
setInterval(()=>{try{if(!(HGM.on&&HGM.map&&state==='play'))hgTPBtn.style.display='none'}catch(e){hgTPBtn.style.display='none'}},250);
