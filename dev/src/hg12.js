/* ===== real shared-arena multiplayer =====
   Every player builds the same arena from one seed. The host's computer runs the bots, the force field and the ground items; the other
   players are real tributes who send their own position and swings to the host. The host sends everyone the positions of all 24 tributes. */
{const _l=hgLoot;hgLoot=function(){hgSeeded(()=>_l())}}
{const _b=hgBerryBushes;hgBerryBushes=function(){hgSeeded(()=>_b())}}
/* names and who is a real player */
{const _b=hgBots;hgBots=function(){_b();if(HGM.seed!=null&&HGN.sl){const inv={};for(const k in HGN.sl)inv[HGN.sl[k]]=+k;for(const b of HGM.bots){const nm=HGN.nm&&HGN.nm[b.slot];if(nm){b.name=String(nm).toUpperCase();if(HGN.mode!=='view')b.human=inv[b.slot]||0;b.kind='human';b.dist=hgDistOf(b.slot)}}}}}
{const _a=hgViewAddHost;hgViewAddHost=function(n){_a(n);const b=HGM.bots[HGM.bots.length-1];if(b&&HGN.nm)for(const bb of HGM.bots){const nm=HGN.nm[bb.slot];if(nm)bb.name=String(nm).toUpperCase()}}}
const hgNetHost=()=>HGM.net&&HGN.mode==='host'&&HGN.live;
const hgNetGuest=()=>HGM.net&&HGM.guest;
const hgNoRep=()=>HGN.evMode;
/* ground items get one number everywhere so a pick-up on one screen removes it on all */
{const _g=hgGround;hgGround=function(id,n,x,z,y,mesh,noGlow){const rec=_g(id,n,x,z,y,mesh,noGlow);if(HGM.seed==null||mesh)return rec;
  if(HGN.evU!=null)rec.uid=HGN.evU;else if(HGN.live&&HGN.mode==='guest')rec.uid=-(++HGN.tmp);else rec.uid=HGN.uid++;
  if(!HGN.evMode&&HGN.live){const tmp=rec.uid;setTimeout(()=>{if(HGM.gi.indexOf(rec)<0)return;
    if(HGN.mode==='host')hgSend({t:'hg',a:'ia',u:rec.uid,id,n:rec.n,x:r1(rec.x),z:r1(rec.z),y:r1(rec.y),ar:rec.arrs|0,f:rec.from||0,tmp:rec.tmpFrom||0});
    else if(HGN.mode==='guest')hgSend({t:'hg',a:'drop',id,n:rec.n,x:r1(rec.x),z:r1(rec.z),y:r1(rec.y),ar:rec.arrs|0,tmp:Math.abs(tmp)})},0)}
  return rec}}
{const _r=hgGiRemove;hgGiRemove=function(r){_r(r);if(!HGM.net||HGN.evMode||!HGN.live||r.uid==null)return;if(HGN.mode==='host')hgSend({t:'hg',a:'ir',u:r.uid});else if(HGN.mode==='guest'&&r.uid>=0)hgSend({t:'hg',a:'pk',u:r.uid})}}
{const _h=hgBerryHide;hgBerryHide=function(b){_h(b);if(!HGM.net||HGN.evMode||!HGN.live)return;const i=HGM.bush.indexOf(b);if(i<0)return;if(HGN.mode==='host')hgSend({t:'hg',a:'bg',i});else if(HGN.mode==='guest')hgSend({t:'hg',a:'bp',i})}}
{const _s=hgBerryShow;hgBerryShow=function(b){_s(b);b.got=0}}
/* hits: players send them to the host, the host decides who is hurt */
{const _h=hgHurtBot;hgHurtBot=function(b,dmg,dx,dz,why){
  if(HGM.net&&HGM.guest){if(b.dead)return false;try{hgBlood(b.x,b.y+1.1,b.z,dx,dz,Math.min(34,8+dmg/6));snd(180+Math.random()*60,.1,'sawtooth',.12)}catch(e){}
   const hz=HGM.hz;HGM.hz=null;hgSend({t:'hg',a:'hit',s:b.slot,d:Math.round(Math.min(200,dmg)),dx:Math.round(dx*100)/100,dz:Math.round(dz*100)/100,w:String(why||'').slice(0,40),z:hz&&hz.z||'',sv:hz&&hz.sev||0});return false}
  if(HGM.net&&b.human){if(b.dead)return false;const hz=HGM.hz;HGM.hz=null;try{hgBlood(b.x,b.y+1.1,b.z,dx,dz,Math.min(34,8+dmg/6))}catch(e){}
   hgSend({t:'hg',a:'hurt',to:b.human,d:Math.round(dmg),sx:r1(b.x-dx*3),sz:r1(b.z-dz*3),sy:r1(b.y+(hz&&hz.z==='head'?1.7:hz&&hz.z==='legs'?.4:1.1)),w:String(why||'').slice(0,60),z:hz&&hz.z||''});return false}
  return _h.apply(this,arguments)}}
/* a real player dying, as the host sees it */
function hgPuppetDie(b){if(b.dead)return;b.dead=true;b.fall=0;b.sp=0;b.hp=0;b.wep=null;b.shield=0;b.inv=[];try{hgBlood(b.x,b.y+.6,b.z,0,0,40,true);hgCannon();HGM.fallen=(HGM.fallen||[]);HGM.fallen.push({n:b.name,dist:b.dist,skinC:b.skinC,hairC:b.hairC});toast('A CANNON SOUNDS — '+b.name+' (DISTRICT '+b.dist+') HAS FALLEN');hgChatLog('',b.name+' HAS FALLEN',1)}catch(e){}}
/* ----- the host receives ----- */
function hgHostMsg(m){const f=m.f,pup=()=>HGM.bots.find(b=>b.human===f);
 if(m.a==='spon'){const it=HGIT[m.item];if(!it)return;const bi=m.bi|0,b=HGM.bots.find(x=>x.slot===bi);
   if(bi===HGM.me||!b||b.dead){if(P.alive)hgDrop(P.x+(Math.random()-.5)*3,P.z+(Math.random()-.5)*3,[[m.item,1]],true);toast((m.from||'A SPECTATOR').toUpperCase()+' SPONSORED YOU')}
   else if(b.human){hgSend({t:'hg',a:'gift',to:b.human,item:m.item,from:m.from||'A SPECTATOR'})}
   else{hgDrop(b.x+(Math.random()-.5)*3,b.z+(Math.random()-.5)*3,[[m.item,1]],false,b);toast((m.from||'A SPECTATOR').toUpperCase()+' SPONSORED '+b.name)}return}
 if(m.a==='sup'){const b=HGM.bots.find(x=>x.slot===(m.bi|0)),tx=b?b.x:P.x,tz=b?b.z:P.z,a=Math.random()*6.283,r=12+Math.random()*14;hgDrop(tx+Math.cos(a)*r,tz+Math.sin(a)*r,[['medkit',1],['water',2],['bread',2],[['sword','axe','spear','bow','hammer','shield'][(Math.random()*6)|0],1]],false);toast('A SPECTATOR SENT A SUPPLY PARACHUTE');return}
 if(m.a==='left'){const b=pup();if(b){hgPuppetDie(b);hgChatLog('',b.name+' LEFT THE GAMES',1)}return}
 const b=pup();if(!b)return;
 if(m.a==='p'&&Array.isArray(m.d)){const d=m.d.slice(0,11);if(d.length<8||d.some((v,i)=>(i<7&&typeof v!=='number')))return;b.pd=d;b.hp=d[4];b.vis=Math.max(.3,Math.min(1.5,+m.v||1));b.nz=Math.max(0,Math.min(40,+m.nz||0));b.av=+m.av?1:0;if(d[7]&&!b.dead)hgPuppetDie(b);return}
 if(b.dead)return;
 if(m.a==='hit'){const tb=m.s===HGM.me?null:HGM.bots.find(x=>x.slot===m.s),d=Math.max(0,Math.min(200,+m.d||0));if(Math.hypot((tb?tb.x:P.x)-b.x,(tb?tb.z:P.z)-b.z)>14)return;
  if(m.s===HGM.me){hgHitP(d,b.x,b.z,P.y+(m.z==='head'?1.7:m.z==='legs'?.4:1.1),'KILLED BY '+b.name+' (DISTRICT '+b.dist+')');return}
  if(!tb||tb.dead||tb===b)return;HGM.hz={z:m.z||'torso',sev:+m.sv||0};HGM.atkr=b;hgHurtBot(tb,d,+m.dx||0,+m.dz||0,m.w);HGM.atkr=null;return}
 if(m.a==='pk'){const r=HGM.gi.find(x=>x.uid===m.u);if(r&&Math.hypot(r.x-b.x,r.z-b.z)<8)hgGiRemove(r);return}
 if(m.a==='drop'){if(m.fl){const mm=hgFlatMesh(m);const rec=hgArrowRec(mm,+m.x,+m.z,+m.y,m.id);rec.from=f;rec.tmpFrom=m.tmp|0;return}if(!HGIT[m.id])return;const rec=hgGround(m.id,Math.max(1,Math.min(9,m.n|0)),+m.x,+m.z,+m.y);if(m.ar)rec.arrs=m.ar|0;rec.from=f;rec.tmpFrom=m.tmp|0;return}
 if(m.a==='bp'){const bu=HGM.bush[m.i|0];if(bu&&!bu.got){bu.got=1;bu.gotAt=HGM.clock;bu.regrow=480*(1+Math.random());hgBerryHide(bu)}return}}
/* ----- a joined player receives ----- */
function hgGuestMsg(m){
 if(m.a==='st'){HGM.vs=m.s;const s=m.s;if(Math.abs(HGM.clock-s.c)>2)HGM.clock=s.c;HGM.zt=s.ze;hgWeatherSync(s);return}
 if(m.a==='ia'){HGN.evMode=1;HGN.evU=m.u;try{const mine=m.f===HGN.pid&&m.tmp?HGM.gi.find(r=>r.uid===-(m.tmp|0)):null;if(!mine){if(m.fl){hgArrowRec(hgFlatMesh(m),m.x,m.z,m.y,m.id)}else{const rec=hgGround(m.id,m.n,m.x,m.z,m.y);if(m.ar)rec.arrs=m.ar}}else mine.uid=m.u}finally{HGN.evMode=0;HGN.evU=null}return}
 if(m.a==='ir'){const r=HGM.gi.find(x=>x.uid===m.u);if(r){HGN.evMode=1;try{hgGiRemove(r)}finally{HGN.evMode=0}}return}
 if(m.a==='bg'){const bu=HGM.bush[m.i|0];if(bu&&!bu.got){HGN.evMode=1;try{bu.got=1;bu.gotAt=HGM.clock;bu.regrow=480*(1+Math.random());hgBerryHide(bu)}finally{HGN.evMode=0}}return}
 if(m.a==='hurt'){if(!P.alive)return;try{hgHitP(+m.d||0,+m.sx||P.x,+m.sz||P.z,+m.sy||P.y+1.1,String(m.w||'KILLED'))}catch(e){}return}
 if(m.a==='gift'){try{hgAdd(m.item,1,true);toast(String(m.from||'A SPECTATOR').toUpperCase()+' SPONSORED YOU')}catch(e){}return}}
/* chat reaches the other players */
{const _c=HGM.onChat;HGM.onChat=function(t){if(HGM.net&&(HGN.mode==='host'||HGM.guest))hgSend({t:'hg',a:'chat',txt:String(t).slice(0,120)});if(HGM.guest)return;return _c&&_c.apply(this,arguments)}}
/* a watcher has no use for the loot lying around */
{const _v=hgViewBegin;hgViewBegin=function(n){_v(n);HGM.gi.slice().forEach(r=>{HGN.evMode=1;try{hgGiRemove(r)}finally{HGN.evMode=0}})}}
