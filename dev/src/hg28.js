/* ===== sound and stealth: how visible you are and how loud you are ===== */
HGM.vis=1;HGM.nz=0;HGM.nzB=0;HGM.nzBase=0;HGM.stT=0;HGM.inBush=0;
const hgNzBump=r=>{HGM.nzB=Math.max(HGM.nzB||0,r)};
function hgInBush(x,z){for(const b of HGM.bushRaw||[]){const dx=b.x-x;if(dx>1.8||dx<-1.8)continue;const dz=b.z-z;if(dz>1.8||dz<-1.8)continue;if(Math.hypot(dx,dz)<(b.s||1)*.8+.55)return 1}return 0}
{const _m=hgMelee;hgMelee=function(){hgNzBump(20);return _m.apply(this,arguments)}}
{const _s=hgShoot;hgShoot=function(){hgNzBump(26);return _s.apply(this,arguments)}}
{const _h=hgHitP;hgHitP=function(){hgNzBump(16);return _h.apply(this,arguments)}}
{const _c=hgCraft;hgCraft=function(){hgNzBump(6);return _c.apply(this,arguments)}}
{const _t=hgNodeTake;hgNodeTake=function(o){if(!o.gone&&HGM.ph==='play')hgNzBump(4);return _t(o)}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(!HGM.on||HGM.ph!=='play')return;
 HGM.nzB=Math.max(0,HGM.nzB-dt*22);HGM.stT-=dt;
 if(HGM.stT<=0){const step=.25;HGM.stT=step;const lx=HGM.lx==null?P.x:HGM.lx,lz=HGM.lz==null?P.z:HGM.lz,spd=Math.hypot(P.x-lx,P.z-lz)/step;HGM.lx=P.x;HGM.lz=P.z;
  const crouch=P.crouch>.5,still=spd<.6,sprint=spd>6;let vis=1;if(crouch)vis*=.6;if(still)vis*=.75;if(sprint)vis*=1.35;
  let nf=false;for(const f of HGM.fires||[])if(Math.hypot(P.x-f.x,P.z-f.z)<9){nf=true;break}
  if(HGM.k<.5)vis*=nf?1.25:.7;else if(nf)vis*=1.1;
  HGM.inBush=hgInBush(P.x,P.z);if(HGM.inBush)vis*=.5;
  HGM.vis=Math.max(.3,Math.min(1.5,vis));
  let nz=sprint?12:0;if(hgDepth(P.x,P.z)>.3&&!still)nz=Math.max(nz,crouch?8:14);HGM.nzBase=nz;HGM.mv=!still}
 HGM.nz=Math.max(HGM.nzBase,HGM.nzB);
 /* bots that hear something go and look (host only) */
 if(!HGM.guest&&!HGM.view){HGM.hearT=(HGM.hearT||0)-dt;if(HGM.hearT<=0){HGM.hearT=1;const src=[];if(P.alive&&HGM.nz>2)src.push({x:P.x,z:P.z,r:HGM.nz});for(const o of HGM.bots)if(o.human&&!o.dead&&o.nz>2)src.push({x:o.x,z:o.z,r:o.nz});
  if(src.length)for(const b of HGM.bots){if(b.dead||b.human||b.enemy||b.why==='flee'||b.why==='drink')continue;for(const s of src){const d=Math.hypot(b.x-s.x,b.z-s.z),r=s.r*(b.kind==='hunter'?1.25:b.kind==='hider'?.8:1);if(d<r&&d>3.5&&Math.random()<.35){b.goal=[s.x+(Math.random()-.5)*6,s.z+(Math.random()-.5)*6];b.why='loot';b.gt=7;b.idle=0;if(Math.random()<.12)try{hgBotSay(b,'react',pick(['WHAT WAS THAT?','I HEARD SOMETHING...','WHO\'S THERE?','SOMEONE IS CLOSE.']))}catch(e){}break}}}}}
 /* you can hear them too: footsteps and the crackle of fires get louder as they get closer */
 if(P.alive||HGM.spec&&HGM.spec.on){HGM.fsT=(HGM.fsT||0)-dt;if(HGM.fsT<=0){HGM.fsT=.42;let n=0;for(const b of HGM.bots){if(b.dead||n>=5)continue;const d=Math.hypot(b.x-P.x,b.z-P.z);if(d<16&&(b.sp||0)>1.5){n++;try{snd(50+Math.random()*30+(b.sp>5?12:0),.05,'triangle',(1-d/16)*(b.sp>5?.13:.08))}catch(e){}}}
   for(const f of HGM.fires||[]){const d=Math.hypot(f.x-P.x,f.z-P.z);if(d<10&&Math.random()<.6)try{snd(1500+Math.random()*900,.02,'square',.02*(1-d/10))}catch(e){}}}}
}catch(e){console.error('stealth',e)}}}
/* how easy you are to see and how loud you are: added to the tributes row so the panel never grows */
{const _h=hgHud;hgHud=function(){_h.apply(this,arguments);try{if(!P.alive||HGM.ph!=='play'||HGM.spec&&HGM.spec.on)return;const v=HGM.vis,n=HGM.nz,vt=v<.5?'HIDDEN':v<.8?'HARD TO SEE':v<1.15?'VISIBLE':'EASY TO SEE',nt=n>=13?'LOUD':n>=8?'NOISY':HGM.mv?'QUIET':'SILENT',col=v<.8?'#7be07f':v>1.15?'#ff8a8a':'#cfd3d8',t=hgS.querySelectorAll('.tm');if(t.length>1)t[1].insertAdjacentHTML('afterend','<div class="tm" style="font-size:9.5px;opacity:.95;color:'+col+'">👁 '+vt+' · 🔊 '+nt+'</div>')}catch(e){}}}

/* messages such as injuries and fall damage must never sit on top of the status panel */
{const _h=hgHud;hgHud=function(){_h.apply(this,arguments);try{if(!HGM.on||!HGM.map||hgS.style.display==='none')return;const sr=hgS.getBoundingClientRect(),w=tEl.offsetWidth||0,half=w/2,cx=innerWidth/2;if(cx-half<sr.right+8)tEl.style.top=Math.max(innerHeight*.22,sr.bottom+8)+'px';else tEl.style.top='22%'}catch(e){}}}
