/* ---------- starting, running and leaving a game ---------- */
const bHg=document.createElement('button');bHg.id='bHg';bHg.style.cssText='display:none';document.body.appendChild(bHg);bHg.onclick=()=>hgStart();
/* every player of an online match builds the same forest, rocks, loot and berries from one seed */
function hgSeeded(fn){if(HGM.seed==null)return fn();const R=Math.random;let a=(HGM.seed>>>0)||1;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return fn()}finally{Math.random=R}}
function hgStart(){const _sd=HGM.seed,_fm=HGM.forceMe;if(HGM.on)hgCleanup();HGM.seed=_sd;HGM.forceMe=_fm;HGM.prev=SV.map;HGM.on=1;HGM.starting=1;SV.map=HGM.q?'hgq':'hg';RANGE=false;try{if(typeof BR!=='undefined'&&BR.on)brCleanup()}catch(e){}
 try{hgSeeded(()=>start())}catch(e){console.error('hg start',e)}SV.map=HGM.prev;HGM.starting=0;
 bots.forEach(b=>{b.park=true;b.dead=true;b.rt=9e7;b.hp=0;b.g.visible=false});
 try{mis.forEach(m=>sc.remove(m.g));mis.length=0}catch(e){}HGM.fogT=0;HGM.storm=0;HGM.clock=30;HGM.hun=100;HGM.thi=100;HGM.t=0;HGM.ph='rise';HGM.gong=0;HGM.ip=null;HGM.k=1;
 hgBots();hgPlatY(-HGDEEP+.2);hgS2Reset();
 const me=hgPlat(HGM.me);P.x=me[0];P.z=me[1];P.y=HGM.py;P.vx=P.vz=P.vy=0;P.yaw=Math.atan2(me[0],me[1]);P.pitch=.5;P.hp=500;P.alive=true;P.prot=1e6;P.k=P.d=0;
 hgArms();$('hud').classList.remove('h');
 try{$('sc').style.visibility='hidden';$('tm').style.visibility='hidden'}catch(e){}
 document.body.classList.add('hg');hgBt.style.display=hgBb.style.display='block';hgBb.style.display='flex';hgBt.style.transform=hgBb.style.transform='none';hgS.style.display='none';hgCt.style.display='none';hgD.style.display='none';
 HGM.tone=0;toast('THE GAMES ARE ABOUT TO BEGIN')}
function hgCleanup(){HGM.on=0;document.body.classList.remove('hg');hgS2Clear();HGM.ph='';HGM.bots.forEach(b=>{try{sc.remove(b.g)}catch(e){}});HGM.bots=[];if(HGM.arms){try{cam.remove(HGM.arms)}catch(e){}HGM.arms=null}
 hgEnvOff();[hgBt,hgBb,hgCt,hgS,hgI,hgD,hgH_,hgU,hgC,hgCB,hgCI,hgV].forEach(e=>e.style.display='none');try{gun.visible=true;$('sc').style.visibility='';$('tm').style.visibility='';cam.fov=S.fov;cam.updateProjectionMatrix()}catch(e){}
 bots.forEach(b=>{b.park=false});HGM.eHeld=0}
{const _b=$('bMenu').onclick;$('bMenu').onclick=function(){if(HGM.on)hgCleanup();return _b.apply(this,arguments)}}
/* the map, the ground and the trees and rocks */
{const _s=setMap;setMap=function(k){_s(k);HGM.map=(curMap==='hg'||curMap==='hgq');if(HGM.map)ground.visible=false}}
{const _g=groundAt;groundAt=function(x,z,f,r){const v=_g(x,z,f,r);if(!HGM.map)return v;if((HGM.ph==='rise'||HGM.ph==='count'||HGM.ph==='fly')&&Math.hypot(x-hgPlat(HGM.me)[0],z-hgPlat(HGM.me)[1])<1.65)return HGM.py;return HGM.q?hgG(x,z):Math.max(v,hgG(x,z))}}
{const _bl=blocked;blocked=function(x,z,f,t,r){if(HGM.map&&HGM.on){if(hgHit(x,z,r,1))return true;const g=hgG(x,z);if(g>f+.6)return true;if(g>f+.12&&hgSlope(x,z)>1.7)return true;return false}return _bl(x,z,f,t,r)}}
{const _a=abTry;abTry=function(){if(HGM.on)return false;return _a.apply(this,arguments)};window.__abTry=abTry}
{const _l=launch;launch=function(){if(HGM.on)return;return _l.apply(this,arguments)}}
{const _g=gunSnd;gunSnd=function(){if(HGM.on)return;return _g.apply(this,arguments)}}
{const _h=window.__hpm;window.__hpm=()=>HGM.on?500:(_h?_h():100)}
{const _f=fire;fire=function(){if(HGM.on)return;return _f.apply(this,arguments)}}
{const _r=reload;reload=function(){if(HGM.on)return;return _r.apply(this,arguments)}}
/* ---------- every frame of a game ---------- */
const HGSND={beep(n){try{snd(n<=3?880:620,.12,'sine',.22)}catch(e){}},gong(){try{snd(98,2.4,'sine',.5);snd(196,1.6,'triangle',.3);setTimeout(()=>snd(147,1.8,'sine',.3),120)}catch(e){}},rumble(){try{snd(48+Math.random()*14,.5,'sawtooth',.06)}catch(e){}}};
{const _m=mfUpd;let t0=performance.now();mfUpd=function(){const n=performance.now(),dt=Math.min(.1,(n-t0)/1000);t0=n;
  if(!(HGM.on&&HGM.map&&state==='play')){_m();return}
  const lock=HGM.ph==='rise'||HGM.ph==='count'||HGM.ph==='fly'||(HGM.spec&&HGM.spec.on);const me=hgPlat(HGM.me);
  if(lock){for(const k in keys)keys[k]=0;mb[0]=mb[1]=mb[2]=0;try{TJ.x=0;TJ.y=0}catch(e){}}
  HGM.px=P.x;HGM.pz=P.z;
  _m();
  try{hgFallDmg(dt)}catch(e){}
  try{hgPost(dt,me)}catch(e){console.error('hg',e)}}}
function hgPost(dt,me){mt=1e9;try{TK[0]=TK[1]=0}catch(e){}
 if(!P.alive)P.resp=1e9;
 const t=HGM.t+=(HGM.bar?0:dt);
 if(HGM.ph==='rise'){
  const u=Math.min(1,t/HGRISE),e=hgss(0,1,u),y=-HGDEEP+.2+(HGTOP+HGDEEP-.2)*e;hgPlatY(y);
  P.x=me[0];P.z=me[1];P.y=y;P.vx=P.vz=P.vy=0;P.ground=true;P.prot=1e6;
  const sway=Math.sin(t*.7)*.12*(1-e);P.yaw=Math.atan2(me[0],me[1])+sway;P.pitch=.55*(1-e)+Math.sin(t*.5)*.03;
  HGM.rt=(HGM.rt||0)-dt;if(HGM.rt<=0){HGM.rt=.4;HGSND.rumble()}
  const bp=hgss(HGRISE-2.2,HGRISE,t);hgBt.style.transform='translateY('+(-100*bp)+'%)';hgBb.style.transform='translateY('+(100*bp)+'%)';
  hgBb.style.opacity=1-hgss(HGRISE-1.6,HGRISE-.4,t);
  if(u>=1){HGM.ph='count';HGM.t=0;hgBt.style.display=hgBb.style.display='none';hgPlatY(HGTOP);try{snd(70,.3,'square',.3)}catch(e){}hgCt.style.display='block';hgS.style.display='block';hgH_.style.display='flex';hgCB.style.display='block';hgC.style.display='block'}}
 else if(HGM.ph==='count'){
  P.x=me[0];P.z=me[1];P.y=HGTOP;P.vx=P.vz=0;P.vy=0;P.ground=true;P.prot=1e6;
  const left=Math.max(0,HGCOUNT-t),n=Math.ceil(left);hgCt.querySelector('.l').textContent='THE GAMES BEGIN IN';hgCt.querySelector('.n').textContent=n;
  if(n!==HGM.lastN){HGM.lastN=n;if(n>0)HGSND.beep(n)}
  if(left<=0){HGM.ph='play';HGM.t=0;HGSND.gong();hgCt.querySelector('.l').textContent='';hgCt.querySelector('.n').textContent='GO';setTimeout(()=>{hgCt.style.display='none'},1400);P.prot=3;try{ctfBanner('MAY THE ODDS BE EVER IN YOUR FAVOUR','#f2d98a',3200)}catch(e){toast('THE GAMES HAVE BEGUN')}}}
 else if(HGM.ph==='play'){
  /* water slows you down, trees and rocks stop you */
  const d=hgDepth(P.x,P.z);if(d>.4){const k=d>1?.45:.65;P.x=HGM.px+(P.x-HGM.px)*k;P.z=HGM.pz+(P.z-HGM.pz)*k}
  {const Z=HGM.ze||HGR-2;P.x=Math.max(-Z,Math.min(Z,P.x));P.z=Math.max(-Z,Math.min(Z,P.z))}
  /* hunger and thirst */
  if(P.alive){let spr=0;try{spr=sprint&&Math.hypot(P.vx,P.vz)>5?1:0}catch(e){}HGM.hun=Math.max(0,HGM.hun-dt*.095*(spr?2.3:1));HGM.thi=Math.max(0,HGM.thi-dt*.16*(spr?2.7:1));
   if(HGM.hun<=0||HGM.thi<=0){P.hp-=dt*((HGM.hun<=0?60:0)+(HGM.thi<=0?25:0))}
   else if(HGM.hun>30&&HGM.thi>30&&P.hp<500){P.hp=Math.min(500,P.hp+dt*(HGM.hun>60&&HGM.thi>60?1.4:.7))}
   if(P.hp<=0)hgFall()}
  hgInteract(dt)}
 /* bots, arms, hud */
 for(const b of HGM.bots)hgBotUpd(b,dt);
 try{hgArmsUpd(dt);if(HGM.ph==='play'||HGM.ph==='dead')hgS2(dt)}catch(e){console.error('hg2',e)}
 try{const w=Math.max(0,Math.min(100,P.hp/5));$('hp').style.width=w+'%';$('hp').style.background=w>50?'#4caf50':w>25?'#e0a020':'#d03030'}catch(e){}
 HGM.hudT=(HGM.hudT||0)-dt;if(HGM.hudT<=0){HGM.hudT=.2;hgHud()}}
function hgHud(){if(HGM.ph==='rise')return;const c=((HGM.clock%480)+480)%480,night=c>=305||c<0,rem=night?480-c:(c<305?305-c:0);const day=Math.floor(HGM.clock/480)+1;
 hgS.innerHTML='<div class="tm">DAY '+day+' · '+(HGM.k<.5?'NIGHT':'DAY')+'</div><div class="tm" style="opacity:.8">TRIBUTES '+(HGM.bots.filter(b=>!b.dead).length+(P.alive?1:0))+'</div>'
  +'<div class="r'+(HGM.hun<20?' low':'')+'"><b>HUNGER</b><span class="t"><i class="i" style="width:'+HGM.hun+'%"></i></span></div><div class="r'+(HGM.thi<20?' low':'')+'"><b>THIRST</b><span class="t"><i class="w" style="width:'+HGM.thi+'%"></i></span></div>'}
function hgInteract(dt){HGM.ip=null;
 const near=hgPond(P.x,P.z,1.5);if(near&&P.alive&&HGM.thi<99.5)HGM.ip={t:'DRINK',hold:1,f(dt){HGM.thi=Math.min(100,HGM.thi+30*dt);HGM.drinkT-=dt;if(HGM.drinkT<=0){HGM.drinkT=.42;try{snd(300+Math.random()*120,.1,'sine',.12)}catch(e){}}}};
 for(const a of HGM.acts){const r=a(dt);if(r){HGM.ip=r;break}}
 const ip=HGM.ip;if(ip&&P.alive&&HGM.ph==='play'){hgI.style.display='flex';hgI.querySelector('.t').textContent=(TOUCH?'TAP TO ':'PRESS E TO ')+ip.t;if(ip.hold){if(HGM.eHeld)ip.f(dt)}else if(HGM.eEdge)ip.f(dt)}else hgI.style.display='none';HGM.eEdge=0}
function hgFall(){if(!P.alive)return;P.alive=false;HGM.ph='dead';hgCannon();hgBlood(P.x,P.y+.5,P.z,0,0,30,true);try{snd(120,.8,'sawtooth',.3)}catch(e){}hgI.style.display='none';document.getElementById('hgdt').textContent=HGM.cod||(HGM.hun<=0&&HGM.thi<=0?'YOU STARVED AND DIED OF THIRST':HGM.hun<=0?'YOU STARVED':'YOU DIED OF THIRST');hgD.style.display='flex';try{document.exitPointerLock()}catch(e){}}
