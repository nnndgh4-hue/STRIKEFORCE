/* ===== a shield you carry works while you hold a weapon, and online matches end with the victor's rewards ===== */
const hgShieldCalc=()=>{const sel=HGM.sel>=0?HGM.inv[HGM.sel]:null,bow=sel&&HGIT[sel.id]&&HGIT[sel.id].t==='bow';return HGM.lh==='shield'&&!bow};
{const _s=hgSetHeld;hgSetHeld=function(){_s();HGM.shieldOn=hgShieldCalc();const sel=HGM.sel>=0?HGM.inv[HGM.sel]:null;
  if(HGM.shieldOn&&!(sel&&sel.id==='shield')){const E=hgArms().L.E;if(E.item){E.remove(E.item);E.item=null}const m=hgModel('shield',1);m.traverse(o=>{if(o.isMesh){o.renderOrder=41;o.frustumCulled=false}});const w=new THREE.Group();w.add(m);const th=2.4,c=Math.cos(th),s2=Math.sin(th);
   w.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1,0,0),new THREE.Vector3(0,c,-s2),new THREE.Vector3(0,-s2,-c)));w.position.set(0,-.2,-.03);E.add(w);E.item=w}}}
{const _h=hgHeldUpd;hgHeldUpd=function(dt){_h(dt);try{const sel=HGM.sel>=0?HGM.inv[HGM.sel]:null,t=sel?HGIT[sel.id].t:'';if(HGM.shieldOn&&t!=='shield'&&t!=='bow'){const L=hgArms().L,b=(mb[2]&&P.alive)?1:0;L.rotation.set(.9,0,0);L.E.rotation.x=1.5;L.position.set(-.4+b*.1,-.34+b*.12,-.24-b*.08)}}catch(e){}}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(HGM.on&&HGM.arms&&P.alive&&hgShieldCalc()!==!!HGM.shieldOn)hgSetHeld();
  if(HGN.mode==='host'&&HGM.over&&!HGN.ended&&HGM.net){HGN.ended=1;const w=HGM.won?{n:HGN.myName||'YOU',p:HGN.pid}:HGM.winner?{n:HGM.winner.name,p:HGM.winner.human||0}:{n:'',p:0};
   hgSend({t:'hg',a:'end',w:w.n,wp:w.p});setTimeout(()=>{if(HGM.on&&HGN.mode==='host')hgViewEnd(1)},15000)}}catch(e){console.error('hg17',e)}}}
function hgOnEnd(m){if(HGN.ended)return;HGN.ended=1;HGM.over=1;const me=m.wp&&m.wp===HGN.pid;
 if(me)hgWinRewards();else{toast(String(m.w||'SOMEONE').toUpperCase()+' IS THE VICTOR');hgChatLog('',String(m.w||'SOMEONE').toUpperCase()+' WON THE HUNGER GAMES',1)}
 setTimeout(()=>{if(HGM.on&&(HGM.guest||HGM.view))hgViewEnd(1)},15000)}
