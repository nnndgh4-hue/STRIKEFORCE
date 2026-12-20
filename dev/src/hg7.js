/* ===== stage 2.5: shrinking arena, spectating, the victor ===== */
HGM.spec=null;HGM.won=0;
const hgSpCSS=document.createElement('style');hgSpCSS.textContent='#hgsp{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:60;display:none;flex-direction:column;align-items:center;gap:6px;padding:10px 14px;background:rgba(10,12,18,.82);border:1px solid #f2d98a;border-radius:12px;color:#fff;font:800 12px Inter,sans-serif;letter-spacing:.1em;min-width:250px;max-width:94vw;text-align:center;touch-action:manipulation}#hgsp .nm{font:900 15px Inter,sans-serif;color:#f2d98a}#hgsp .bar{width:100%;display:flex;align-items:center;gap:6px;font-size:10px}#hgsp .bar b{width:56px;text-align:left}#hgsp .bar span{flex:1;height:7px;background:#ffffff22;border-radius:4px;overflow:hidden}#hgsp .bar i{display:block;height:100%}#hgsp .row{display:flex;gap:8px}#hgsp .bt{padding:8px 16px;border-radius:8px;background:#f2d98a;color:#000;font:900 12px Inter,sans-serif;cursor:pointer;user-select:none}#hgsp .bt.g{background:#ffffff22;color:#fff}';document.head.appendChild(hgSpCSS);
const hgSp=hgDiv('hgsp');
hgSp.innerHTML='<div class="nm"></div><div class="info" style="opacity:.8"></div><div class="bar"><b>HEALTH</b><span><i style="background:#4caf50" id="hgsh"></i></span><em id="hgsht" style="font-style:normal;width:34px"></em></div><div class="bar"><b>HUNGER</b><span><i style="background:#d8a04a" id="hgsu"></i></span><em id="hgsut" style="font-style:normal;width:34px"></em></div><div class="bar"><b>THIRST</b><span><i style="background:#4aa8f0" id="hgsw"></i></span><em id="hgswt" style="font-style:normal;width:34px"></em></div><div class="left" style="font-size:12px"></div><div class="row"><div class="bt g" id="hgsp1">◀ PREV</div><div class="bt g" id="hgsp2">NEXT ▶</div><div class="bt" id="hgsp3">MENU</div></div>';
function hgTargets(){return HGM.bots.filter(b=>!b.dead)}
function hgLeft(){return HGM.bots.filter(b=>!b.dead).length+(P.alive?1:0)}
function hgSpecNext(d){const t=hgTargets();if(!t.length)return;let i=t.indexOf(HGM.spec.b);i=i<0?0:(i+d+t.length)%t.length;HGM.spec.b=t[i]}
function hgSpecOn(){if(!HGM.spec)HGM.spec={on:1,b:null,ang:0,drag:0,lx:0,ly:0,last:null};HGM.spec.on=1;if(!HGM.spec.b||HGM.spec.b.dead)hgSpecNext(1);hgSp.style.display='flex';hgD.style.display='none';hgI.style.display='none';try{HGM.arms&&(HGM.arms.visible=false)}catch(e){}}
function hgSpecOff(){if(HGM.spec)HGM.spec.on=0;hgSp.style.display='none';try{HGM.arms&&(HGM.arms.visible=true)}catch(e){}}
$('hgsp1').onclick=()=>hgSpecNext(-1);$('hgsp2').onclick=()=>hgSpecNext(1);$('hgsp3').onclick=()=>{hgSpecOff();hgSp.style.display='none';$('hgdb').onclick()};
{const b=document.createElement('div');b.className='b';b.id='hgsb';b.textContent='SPECTATE';b.onclick=()=>hgSpecOn();hgD.insertBefore(b,$('hgdb'))}
addEventListener('keydown',e=>{if(!(HGM.on&&HGM.spec&&HGM.spec.on)||HGM.typing||(typeof HGFC!=='undefined'&&HGFC.on))return;if(e.code==='ArrowLeft'||e.code==='KeyQ'){hgSpecNext(-1)}else if(e.code==='ArrowRight'||e.code==='KeyE'){hgSpecNext(1)}else return;e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('pointerdown',e=>{const s=HGM.spec;if(!(HGM.on&&s&&s.on)||e.target.closest&&e.target.closest('#hgsp,#hga,#hgap'))return;s.drag=1;s.lx=e.clientX;s.ly=e.clientY},true);
addEventListener('pointermove',e=>{const s=HGM.spec;if(!(HGM.on&&s&&s.on&&s.drag))return;s.ang-=(e.clientX-s.lx)*.006;s.lx=e.clientX;s.ly=e.clientY},true);
addEventListener('pointerup',()=>{if(HGM.spec)HGM.spec.drag=0},true);
/* spectator camera + info */
{const _r=R.render.bind(R);R.render=function(s,c){try{hgSpecCam()}catch(e){}return _r(s,c)}}
function hgSpecCam(){const s=HGM.spec;if(!(HGM.on&&HGM.map&&s&&s.on))return;if(HGFC.on)return;const b=s.b;if(!b||b.dead){hgSpecNext(1);return}
 if(s.last){const dx=b.x-s.last[0],dz=b.z-s.last[1];if(dx*dx+dz*dz>.0004){const a=Math.atan2(dx,dz);let d=a-s.fa;if(isNaN(d))d=0;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;s.fa=(s.fa||0)+d*.03}}else s.fa=b.yaw||0;s.last=[b.x,b.z];
 const a=(s.fa||0)+s.ang,D=4.6,tx=b.x-Math.sin(a)*D,tz=b.z-Math.cos(a)*D,ty=Math.max(hgG(tx,tz)+.9,b.y+2.1);cam.position.set(tx,ty,tz);cam.lookAt(b.x,b.y+3.1,b.z);try{cam.updateMatrixWorld()}catch(e){}}
function hgSpecHud(){const s=HGM.spec;if(!(s&&s.on))return;const b=s.b;if(!b)return;const hp=Math.max(0,b.hp);
 hgSp.querySelector('.nm').textContent=b.name+'  ·  DISTRICT '+b.dist;hgSp.querySelector('.info').textContent=(b.wep||b.held||'EMPTY-HANDED').toString().toUpperCase();
 $('hgsh').style.width=Math.min(100,hp/5)+'%';$('hgsht').textContent=Math.round(hp);$('hgsu').style.width=Math.max(0,b.hun)+'%';$('hgsut').textContent=Math.round(Math.max(0,b.hun));$('hgsw').style.width=Math.max(0,b.thi)+'%';$('hgswt').textContent=Math.round(Math.max(0,b.thi));
 hgSp.querySelector('.left').textContent='TRIBUTES REMAINING: '+hgLeft();$('hgsp3').textContent=P.alive?'STOP':'MENU';$('hgsp3').onclick=()=>{if(P.alive&&!HGM.over){hgSpecOff();P.prot=3}else{hgSpecOff();$('hgdb').onclick()}}}
/* the arena shrinks: the force field walks in */
function hgShrink(f,why){const to=Math.max(50,Math.round(HGM.ze*(1-f)));if(to>=HGM.zt-1)return;HGM.zt=to;toast((why||'THE FORCE FIELD')+' IS CLOSING IN — ARENA '+Math.round(to/(HGR-2)*100)+'%');try{HGSND.gong()}catch(e){}}
function hgZone(dt){const z=HGM.ze;if(HGM.zt<z){HGM.ze=Math.max(HGM.zt,z-dt*3.2*(HGM.q?1.8:1))}
 (HGM.ffp||[]).forEach(f=>{const p=f[0],ze=HGM.ze;p.scale.x=ze/(HGR-2);if(f[1]===0)p.position.z=Math.sign(f[2])*ze;else p.position.x=Math.sign(f[1])*ze});
 const Z=HGM.ze-1;for(const b of HGM.bots){if(b.dead)continue;if(b.x>Z)b.x=Z;if(b.x<-Z)b.x=-Z;if(b.z>Z)b.z=Z;if(b.z<-Z)b.z=-Z;if(b.goal){b.goal[0]=Math.max(-Z+3,Math.min(Z-3,b.goal[0]));b.goal[1]=Math.max(-Z+3,Math.min(Z-3,b.goal[1]))}}
 const n=hgLeft();if(HGM.ph==='play'&&!HGM.over){if(n<=5&&!HGM.z5){HGM.z5=1;hgShrink(.5,'FIVE TRIBUTES LEFT: THE FORCE FIELD')}if(n<=3&&!HGM.z3){HGM.z3=1;HGM.zt=Math.min(HGM.zt,HGM.q?95:52);toast('THREE TRIBUTES LEFT — THE ARENA CLOSES ON THE CORNUCOPIA');try{HGSND.gong()}catch(e){}}}}
/* the victor */
function hgWinRewards(){if(HGM.won)return;HGM.won=1;HGM.over=1;SV.pts=(SV.pts||0)+8000;SV.coins=(SV.coins||0)+8000;try{giveXP(3000)}catch(e){}try{SV.st.w=(SV.st.w||0)+1;SV.st.m=(SV.st.m||0)+1}catch(e){}try{sv()}catch(e){}HGSND.gong();
  hgD.querySelector('h2').textContent='VICTOR!';hgD.querySelector('h2').style.color='#f2d98a';document.getElementById('hgdt').innerHTML='YOU WON THE HUNGER GAMES<br>+8,000 POINTS · +8,000 COINS · +3,000 XP';$('hgsb').style.display='none';setTimeout(()=>{hgD.style.display='flex';try{document.exitPointerLock()}catch(e){}},2500);try{ctfBanner('VICTOR OF THE HUNGER GAMES','#f2d98a',4000)}catch(e){}}
function hgVictor(){if(HGM.over||HGM.ph!=='play'&&HGM.ph!=='dead')return;const n=hgLeft();if(n>1)return;HGM.over=1;
 if(P.alive){hgWinRewards()}
 else{const w=HGM.bots.find(b=>!b.dead);if(w){HGM.winner=w;toast(w.name+' (DISTRICT '+w.dist+') IS THE VICTOR');if(HGM.spec&&HGM.spec.on)HGM.spec.b=w}}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(HGM.ph==='play'||HGM.ph==='dead'){hgZone(dt);hgVictor()}if(HGM.spec&&HGM.spec.on){P.prot=Math.max(P.prot||0,2);HGM.specT=(HGM.specT||0)-dt;if(HGM.specT<=0){HGM.specT=.15;hgSpecHud()}}}catch(e){console.error('hg7',e)}}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();HGM.ze=HGM.zt=HGR-2;HGM.z5=HGM.z3=0;HGM.over=0;HGM.won=0;HGM.winner=null;HGM.spec=null;hgSp.style.display='none';hgD.querySelector('h2').textContent='YOU HAVE FALLEN';hgD.querySelector('h2').style.color='#c33';$('hgsb').style.display='';(HGM.ffp||[]).forEach(f=>{f[0].scale.x=1;if(f[1]===0)f[0].position.z=Math.sign(f[2])*174;else f[0].position.x=Math.sign(f[1])*174})}}
{const _c=hgCleanup;hgCleanup=function(){_c();hgSp.style.display='none';HGM.spec=null}}
/* admin: shrink the arena, spectate, remove a tribute */
function hgAdminBtns(){[['🔻 SHRINK 10%',.1],['🔻 SHRINK 25%',.25],['🔻 SHRINK 50%',.5],['🔻 SHRINK 75%',.75]].forEach(a=>{const d=document.createElement('div');d.textContent=a[0];d.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();hgShrink(a[1],'THE ADMIN')});hgAP.appendChild(d)});
 [['👁 SPECTATE / STOP',()=>{if(HGM.spec&&HGM.spec.on){hgSpecOff()}else hgSpecOn()}],['☠ ELIMINATE A TRIBUTE',()=>{const t=hgTargets();if(t.length)hgHurtBot(t[(Math.random()*t.length)|0],9999,0,0)}]].forEach(a=>{const d=document.createElement('div');d.textContent=a[0];d.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();try{a[1]()}catch(er){console.error(er)}});hgAP.appendChild(d)})}
hgAdminBtns();
