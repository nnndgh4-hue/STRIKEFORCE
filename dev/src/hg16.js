/* ===== skins and special abilities for the melee weapons (normal game modes) ===== */
{const ids=[12,IAX,ISC,IMA].concat(window.__HGW||[]);ids.forEach(i=>{if(W[i]&&SKW.indexOf(i)<0)SKW.push(i)})}
{const _g=gunModel;gunModel=function(i){const g=_g(i);try{const w=W[i];if(w&&(w.mk||w.hgw)&&!g.userData.skid){if(w.hgw){const m=g.children[0]&&g.children[0].children[0];if(m){applySkin(m,i);g.userData.skid=m.userData.skid}}else applySkin(g,i)}}catch(e){console.log('mskin',e)}return g}}
const HGABF=()=>{const f=new V3();cam.getWorldDirection(f);f.y=0;if(f.lengthSq()<.001)f.set(0,0,-1);return f.normalize()};
function abDash(sp,dur){DSH.sp=sp;DSH.dur=dur;DSH.cus=1;dashStart()}
function abHit(fwd,R,dmg,ringOnly){const f=HGABF(),cx=P.x+f.x*fwd,cz=P.z+f.z*fwd,hv=2.6;let n=0;
 try{smashFx(cx,cz)}catch(e){}
 bots.forEach(b=>{if(b.dead||b.team===0||b.park)return;const dx=b.x-cx,dz=b.z-cz;if(Math.hypot(dx,dz)>R||Math.abs((b.ly||0)-P.y)>hv)return;n++;b.hp-=b.boss?dmg*.8:dmg;try{dmgNum&&dmgNum(b,dmg)}catch(e){}if(b.hp<=0&&!b.dead)killBot(b,P,new V3(dx,0,dz).normalize(),0)});
 if(window.MP&&MP.on){let q=0;for(const id in MP.pl){const p=MP.pl[id];if(!p||!p.al||!p.init||p.rag||p.tm===MP.my)continue;if(Math.hypot(p.x-cx,p.z-cz)>R||Math.abs(p.y-P.y)>hv)continue;if(MP.pvp&&MP.ph&&MP.ph!=='play')continue;n++;const pid=p.id;try{blood(new V3(p.x,p.y+1,p.z),10)}catch(e){}setTimeout(()=>{try{mpSend({t:'hit',to:pid,d:dmg,hs:0});if(typeof dmgNumAt==='function')dmgNumAt(p.x,p.y+2,p.z,dmg)}catch(e){}},28*(q++))}}
 try{if(n)hitmark(false)}catch(e){}try{shk=Math.min(.08,(shk||0)+.04)}catch(e){}try{snd(n?110:180,.25,'sawtooth',.16)}catch(e){}return n}
const HGAB={
 vx:{n:'LUNGE',cd:6,f(w){abDash(24,.24);setTimeout(()=>{if(P.alive)abHit(1.6,2.6,95)},200)}},
 nf:{n:'WHIRL',cd:8,f(w){manStart(w,'sr',.5);abHit(0,(typeof HGM!=='undefined'&&HGM.on&&HGM.map)?4:4.4,(typeof HGM!=='undefined'&&HGM.on&&HGM.map)?95:105)}},
 sk:{n:'CHARGE',cd:9,f(w){abDash(31,.34);setTimeout(()=>{if(P.alive)abHit(2,3,150)},300)}},
 hs:{n:'EXECUTE',cd:10,f(w){manStart(w,'ch',.6);setTimeout(()=>{if(P.alive)abHit(2.2,3.4,225)},260)}},
 bk:{n:'QUAKE',cd:(typeof HGM!=='undefined'&&HGM.on&&HGM.map)?22:14,f(w){manStart(w,'ch',.8);setTimeout(()=>{if(P.alive)abHit(0,(typeof HGM!=='undefined'&&HGM.on&&HGM.map)?3.6:6.5,(typeof HGM!=='undefined'&&HGM.on&&HGM.map)?105:165)},400)}},
 ts:{n:'RIPTIDE',cd:12,f(w){abDash(30,.3);setTimeout(()=>{if(P.alive)abHit(1.5,3.8,135)},280)}},
 ra:{n:'RAGE',cd:11,f(w){[0,230,460].forEach((t,i)=>setTimeout(()=>{if(!P.alive)return;manStart(w,i%2?'dl':'dr',.3);abHit(1.9,3,85)},t))}}};
{const map={tknife:'vx',sword:'nf',spear:'sk',axe:'hs',hammer:'bk',trident:'ts'};
 (window.__HGW||[]).forEach(i=>{const k=map[W[i].hgw.k];if(k)W[i].abx=k});W[IAX].abx='ra';
 [].concat(window.__HGW||[],[IAX]).forEach(i=>{const k=W[i].abx;if(!k)return;W[i].ab='x_'+k;CDM['x_'+k]=HGAB[k].cd;CDS['x_'+k]=0})}
{const _a=abTry;abTry=function(kind){const w=W[cur],X=w&&w.abx&&HGAB[w.abx];if(!X)return _a(kind);const key='x_'+w.abx;
  if((typeof HGM!=='undefined'&&HGM.on)||abPaused()||CDS[key]>0||DSH.on||MAN.sm)return false;X.f(w);CDS[key]=X.cd;try{snd(260,.18,'triangle',.14)}catch(e){}return true};window.__abTry=abTry}
{const _l=abLabel;abLabel=function(w){return w&&w.abx&&HGAB[w.abx]?HGAB[w.abx].n:_l(w)}}
{const _m=mfUpd;mfUpd=function(){_m();try{const n=performance.now(),dt=Math.min(.1,(n-(HGAB.t0||n))/1000);HGAB.t0=n;const paused=cp.style.display!=='none';if(!paused)for(const k in CDS)if(k.startsWith('x_'))CDS[k]=Math.max(0,CDS[k]-dt);if(!DSH.on&&DSH.cus){DSH.sp=27;DSH.dur=.42;DSH.cus=0}}catch(e){}}}
{const _sp=spawnP;spawnP=function(){for(const k in CDS)if(k.startsWith('x_'))CDS[k]=0;return _sp.apply(this,arguments)}}
{const _st=start;start=function(){for(const k in CDS)if(k.startsWith('x_'))CDS[k]=0;return _st.apply(this,arguments)}}
