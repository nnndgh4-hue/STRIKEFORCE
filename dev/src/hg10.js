/* ===== part 4: online Hunger Games. The host's game publishes the arena; anyone can watch, see health/hunger/thirst, sponsor and call supply drops ===== */
const HGN={ws:null,ping:0,mode:'',t:0};
HGM.view=0;HGM.vs=null;HGM.net=0;
const hgWsUrl=()=>{const a=acApi();return a?a.replace(/^http/i,'ws')+'/ws':''};
function hgNetClose(){clearInterval(HGN.ping);const w=HGN.ws;HGN.ws=null;HGN.mode='';try{w&&w.close()}catch(e){}HGM.net=0}
function hgNetOpen(join,onmsg,onclose){if(!AX.tok||!acApi()){toast('LOG IN FIRST TO PLAY OR WATCH ONLINE');return null}hgNetClose();let ws;try{ws=new WebSocket(hgWsUrl())}catch(e){toast('COULD NOT CONNECT');return null}HGN.ws=ws;
 const to=setTimeout(()=>{if(HGN.ws===ws&&!HGN.ok){toast('THE SERVER DID NOT ANSWER');hgNetClose()}},30000);
 ws.onopen=()=>{if(HGN.ws!==ws)return;ws.send(JSON.stringify(Object.assign({t:'join',token:AX.tok,team:0,ch:0},join)));HGN.ping=setInterval(()=>{try{ws.send('{"t":"ping"}')}catch(e){}},10000)};
 ws.onmessage=e=>{if(HGN.ws!==ws)return;try{const m=JSON.parse(e.data);if(m.t==='w')HGN.ok=1;onmsg(m)}catch(x){console.error('hgnet',x)}};
 ws.onclose=()=>{clearTimeout(to);if(HGN.ws===ws){HGN.ws=null;onclose&&onclose()}};ws.onerror=()=>{};HGN.ok=0;return ws}
const hgSend=o=>{try{HGN.ws&&HGN.ws.readyState===1&&HGN.ws.send(JSON.stringify(o))}catch(e){}};
const r1=v=>Math.round(v*10)/10;
/* ---- host: play online, publish the arena ---- */
const hgLb=hgDiv('hglb');hgLb.style.cssText='position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;background:rgba(5,8,12,.88);color:#fff;font:700 13px Inter,sans-serif';
function hgLbShow(){hgLb.style.display='flex';hgLbUpd({pl:[],v:0,need:1})}
function hgLbHide(){hgLb.style.display='none'}
function hgLbUpd(m){const me=(m.pl||[]).find(p=>p.id===HGN.pid),voted=me&&me.v;
 hgLb.innerHTML='<div style="background:#10151c;border:1px solid #f2d98a;border-radius:14px;padding:18px 20px;min-width:min(340px,92vw);max-width:94vw;max-height:88vh;overflow:auto;text-align:center"><div style="font:900 18px Inter,sans-serif;color:#f2d98a;letter-spacing:.12em">HUNGER GAMES · WAITING AREA</div><div style="opacity:.8;margin:6px 0 10px;font-size:12px">The match starts when half of the tributes vote to start. One random tribute plays, everyone else watches live and can sponsor.</div><div style="text-align:left;margin:8px 0">'+(m.pl||[]).map(p=>'<div style="padding:5px 8px;border-bottom:1px solid #222;display:flex;justify-content:space-between"><span>'+String(p.n).replace(/[<>&]/g,'')+(p.id===HGN.pid?' (YOU)':'')+'</span><span style="color:'+(p.v?'#6fe08a':'#888')+'">'+(p.v?'READY':'WAITING')+'</span></div>').join('')+'</div><div style="margin:8px 0;color:#f2d98a">'+(m.v||0)+' / '+(m.need||1)+' VOTES NEEDED</div><button id="hglv" style="padding:12px 20px;margin:4px;border-radius:9px;border:0;background:'+(voted?'#555':'#2e9e4d')+';color:#fff;font:900 14px Inter,sans-serif;touch-action:manipulation">'+(voted?'CANCEL VOTE':'VOTE TO START')+'</button><button id="hgll" style="padding:12px 20px;margin:4px;border-radius:9px;border:0;background:#a33;color:#fff;font:900 14px Inter,sans-serif;touch-action:manipulation">LEAVE</button></div>';
 $('hglv').onclick=()=>hgSend({t:'hg',a:'vote',v:voted?0:1});$('hgll').onclick=()=>{hgNetClose();hgLbHide()}}
function hgBeginNow(){clearTimeout(HGN.bt);if(HGM.on&&HGM.bar){HGM.bar=0;HGN.live=1;toast('MAY THE ODDS BE EVER IN YOUR FAVOR')}else if(HGM.on)HGN.live=1}
function hgGoGame(m){HGN.started=1;HGN.ended=0;hgLbHide();HGN.sl=m.sl||{};HGN.nm=m.nm||{};HGM.seed=m.seed;HGM.forceMe=HGN.sl[HGN.pid];HGN.myName=HGN.nm[HGM.forceMe]||'YOU';HGN.uid=0;HGN.tmp=0;HGN.live=0;
 HGM.keepNet=1;hgStart();HGM.keepNet=0;HGM.net=1;HGM.hz=null;clearTimeout(HGN.bt);
 if(m.seed!=null){HGM.bar=1;HGN.bt=setTimeout(hgBeginNow,20000);toast('WAITING FOR THE OTHER TRIBUTES TO LOAD…')}else{HGM.bar=0;HGN.live=1}
 if(m.host===HGN.pid){HGN.mode='host';toast('THE GAMES ARE ABOUT TO BEGIN — YOU HOST THE ARENA')}else{HGN.mode='guest';HGM.guest=1;HGM.z5=HGM.z3=1;toast('THE GAMES ARE ABOUT TO BEGIN')}
 hgSend({t:'hg',a:'rdy'})}
function hgOnlineMsg(m,spec){
 if(m.t==='err'){toast(String(m.m||'CANNOT JOIN').toUpperCase());const v=HGM.view,g=HGM.guest;hgNetClose();hgLbHide();if(v||g)hgViewEnd(1);return}
 if(m.t==='w'){if(!spec&&!HGN.started){HGN.pid=m.id;hgLbShow()}return}
 if(m.t!=='hg')return;
 if(m.a==='lobby'){if(!HGN.started&&!spec)hgLbUpd(m);return}
 if(m.a==='go'&&!HGN.started&&!spec){hgGoGame(m);return}
 if(m.a==='meta'&&spec&&!HGN.started){HGN.started=1;HGN.sl=m.sl||{};HGN.nm=m.nm||{};HGM.seed=m.seed;HGM.forceMe=null;hgViewBegin(HGN.nm[(HGN.sl||{})[m.host]]||'TRIBUTE 24');return}
 if(m.a==='begin'){hgBeginNow();return}
 if(m.a==='end'){hgOnEnd(m);return}
 if(m.a==='host'){if(m.host===HGN.pid&&HGM.guest)hgBecomeHost(m);else if(HGM.guest||HGN.mode==='host')toast('THE HOST LEFT — THE GAME CONTINUES');return}
 if(m.a==='chat'){hgChatLog(String(m.who||'').toUpperCase(),String(m.txt||''),0,1);try{hgChatBubble(m.who,m.txt)}catch(e){}return}
 if(m.a==='say'){if(HGN.mode!=='host')hgSayRecv(m);return}
 if(HGN.mode==='host'&&HGM.on){hgHostMsg(m);return}
 if(HGM.guest){hgGuestMsg(m);return}
 if(HGM.view){
  if(m.a==='st'){HGM.vs=m.s;const s=m.s;if(Math.abs(HGM.clock-s.c)>2)HGM.clock=s.c;HGM.zt=s.ze;hgWeatherSync(s);
   if(s.o&&!HGM.over){HGM.over=1;toast((s.w||'SOMEONE')+' IS THE VICTOR')}}
  else if(m.a==='wait'){toast('SUPPLY DROP READY IN '+m.s+' S')}}}
function hgHostOnline(){if(!AX.tok){toast('LOG IN TO PLAY ONLINE');return}
 HGN.started=0;HGN.pid=0;hgNetOpen({hg:1},m=>hgOnlineMsg(m,0),()=>{hgLbHide();if(HGM.on&&HGN.mode==='host'){toast('DISCONNECTED FROM THE SERVER — THE GAME CONTINUES OFFLINE');HGM.net=0;HGN.mode=''}else if(HGM.view||HGM.guest){toast('THE MATCH HAS ENDED');hgViewEnd(1)}})}
function hgPubEntry(b){return[r1(b.x),r1(b.y),r1(b.z),Math.round(b.yaw*100)/100,Math.round(b.hp),Math.round(b.hun),Math.round(b.thi),b.dead?1:0,b.wep||'',b.shield?1:0,b.atkT>0?1:0]}
const hgMeEntry=()=>[r1(P.x),r1(P.y),r1(P.z),Math.round((P.yaw+Math.PI)*100)/100,Math.round(P.hp),Math.round(HGM.hun),Math.round(HGM.thi),P.alive?0:1,HGM.hold==='shield'?'':(HGM.hold||''),(HGM.shieldOn||HGM.hold==='shield')?1:0,HGM.atkT>0?1:0,(SL&&SL.k>.3)?1:0];
function hgPublish(){if(!HGN.ws||HGN.mode!=='host')return;const arr=new Array(HGPN).fill(null);HGM.bots.forEach(b=>{if(b.slot!=null)arr[b.slot]=hgPubEntry(b)});arr[HGM.me]=hgMeEntry();
 hgSend({t:'hg',a:'st',s:{l:hgLeft(),c:Math.round(HGM.clock),d:Math.floor(HGM.clock/480)+1,ze:Math.round(HGM.ze),ph:HGM.ph,sv:Math.round(HGM.storm||0),fg:Math.round(HGM.fogT||0),o:HGM.over?1:0,w:HGM.winner?HGM.winner.name:HGM.won?(HGN.myName||'YOU'):'',b:arr,mt:hgMuttPub()}})}
function hgPosePub(dt){HGN.pt=(HGN.pt||0)-dt;if(HGN.pt>0)return;HGN.pt=.1;hgSend({t:'hg',a:'p',d:hgMeEntry(),v:Math.round((HGM.vis||1)*100)/100,nz:Math.round(HGM.nz||0),av:(HGM.armor&&HGM.armH>0)?1:0})}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(HGM.net&&HGN.mode==='host'){HGN.t-=dt;if(HGN.t<=0){HGN.t=.1;hgPublish()}}
  if(HGM.net&&HGN.mode==='guest'&&HGN.live)hgPosePub(dt);if(HGM.view||HGM.guest){hgViewZone(dt)}}catch(e){console.error('hg10',e)}}}
{const _c=hgCleanup;hgCleanup=function(){_c();if(!HGM.keepNet)hgNetClose();HGM.view=0;HGM.guest=0;HGM.vs=null;HGM.bar=0;HGM.seed=null;HGM.forceMe=null;HGN.live=0;HGN.mode=''}}
/* ---- viewer: watch the arena, sponsor, call supply drops ---- */
function hgViewEnd(f){if(HGM.view||f){HGM.view=0;HGM.guest=0;try{$('bMenu').onclick()}catch(e){}}}
function hgViewAddHost(name){const b=hgMkBot(HGM.me,hgDistOf(HGM.me)),p=hgPlat(HGM.me);Object.assign(b,{n:23,slot:HGM.me,dist:1,name:(name||'TRIBUTE 24').toUpperCase(),kind:'survivor',x:p[0],z:p[1],y:HGTOP,yaw:0,hp:500,st:'wait',goal:null,gt:0,ph:0,sp:0,thi:100,hun:100,idle:0,dead:false,drink:0,lean:0,isHost:1});b.g.position.set(b.x,b.y,b.z);sc.add(b.g);HGM.bots.push(b)}
function hgViewBegin(name){HGN.ended=0;HGM.keepNet=1;hgStart();HGM.keepNet=0;HGM.view=1;HGM.net=1;HGN.mode='view';HGM.ph='view';P.alive=false;P.prot=1e6;[hgBt,hgBb,hgCt,hgH_,hgU,hgCB].forEach(e=>e.style.display='none');hgS.style.display='block';try{HGM.arms.visible=false}catch(e){}
 hgViewAddHost(name||'TRIBUTE 24');hgSpecOn();toast('WATCHING THE HUNGER GAMES')}
function hgViewStart(id){if(!AX.tok){toast('LOG IN FIRST TO WATCH');return}
 HGN.started=0;hgNetOpen({spec:id},m=>hgOnlineMsg(m,1),()=>{if(HGM.view){toast('THE MATCH HAS ENDED');hgViewEnd()}})}
function hgViewBot(b,dt,dd){const s=HGM.vs;if(!dd&&!s)return;const d=dd||s.b[b.slot];if(!d)return;const k=Math.min(1,dt*7),dx=d[0]-b.x,dz=d[2]-b.z,sp=Math.hypot(dx,dz)/Math.max(dt,.001);
 b.x+=dx*k;b.z+=dz*k;b.y+=(d[1]-b.y)*k;let da=d[3]-b.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));b.yaw+=da*k;b.hp=d[4];b.hun=d[5];b.thi=d[6];
 if(d[7]&&!b.dead){b.dead=true;b.fall=0;b.cv=[0,0];b.bl=0;try{hgCannon();hgChatLog('',b.name+' HAS FALLEN',1);HGM.fallen=(HGM.fallen||[]);HGM.fallen.push({n:b.name,dist:b.dist,skinC:b.skinC,hairC:b.hairC})}catch(e){}if(b.wepM){b.wepM.parent&&b.wepM.parent.remove(b.wepM);b.wepM=null}}
 if(b.dead){hgFallAnim(b,dt);return}
 if((d[8]||'')!==(b.vw||'')){b.vw=d[8]||'';const id=b.vw;if(b.wepM){b.wepM.parent&&b.wepM.parent.remove(b.wepM);b.wepM=null}b.wep=null;if(id&&HGIT[id]&&HGIT[id].t!=='food'&&HGIT[id].t!=='shield')hgBotEquip(b,id);else b.held=id}
 if(d[9]&&!b.shield)hgBotEquip(b,'shield');
 b.sp+=(Math.min(6,sp)-b.sp)*Math.min(1,dt*4);b.atkT=d[10]?.3:0;b.atkD=.5;b.atkStyle=HGIT[b.wep||'']&&HGIT[b.wep].thrust?'stab':b.wep?'swing':'punch';
 const spd=b.sp,kk=Math.min(1,spd/5.4),amp=.35+.6*kk,mv=spd>.15?1:0;b.ph+=dt*(spd>.15?Math.max(3,1.25*spd/(.92*amp)):0);const sn=Math.sin(b.ph),cs=Math.cos(b.ph);
 b.lL.rotation.x=sn*amp*mv;b.lR.rotation.x=-sn*amp*mv;b.lL.K.rotation.x=Math.max(0,-cs)*(.4+kk*1.1)*mv;b.lR.K.rotation.x=Math.max(0,cs)*(.4+kk*1.1)*mv;b.aL.rotation.x=-sn*amp*.9*mv;b.aR.rotation.x=sn*amp*.9*mv;b.aL.E.rotation.x=-(.12+kk)*mv-.05;b.aR.E.rotation.x=-(.12+kk)*mv-.05;
 b.body.position.y=.92+Math.abs(sn)*.035*mv;b.body.rotation.x=.12*kk;b.g.position.set(b.x,b.y,b.z);b.g.rotation.y=b.yaw;b.g.visible=true;try{hgBotArms(b,dt)}catch(e){}}
{const _o=hgBotUpd;hgBotUpd=function(b,dt){if(HGM.view||HGM.guest){hgViewBot(b,dt);return}if(b.human&&HGM.net){if(b.pd)hgViewBot(b,dt,b.pd);return}_o(b,dt)}}
function hgViewZone(dt){const s=HGM.vs;if(!s)return;HGM.ze+=(s.ze-HGM.ze)*Math.min(1,dt*2);(HGM.ffp||[]).forEach(f=>{const p=f[0],ze=HGM.ze;p.scale.x=ze/174;if(f[1]===0)p.position.z=Math.sign(f[2])*ze;else p.position.x=Math.sign(f[1])*ze})}
{const _l=hgLeft;hgLeft=function(){return (HGM.view||HGM.guest)&&HGM.vs?HGM.vs.l:_l()}}
/* spectators' sponsor buttons send a request to the host through the server */
{const _s=hgSponsor;hgSponsor=function(id,price){if(!HGM.view)return _s(id,price);const sp=HGM.spec,b=sp&&sp.b;if(!(sp&&sp.on&&b&&!b.dead))return;if((SV.coins||0)<price){toast('NOT ENOUGH COINS (NEED '+price+')');return}SV.coins-=price;try{sv()}catch(e){}hgSend({t:'hg',a:'spon',item:id,bi:b.slot});toast('SPONSORED '+b.name+': '+HGIT[id].n+' (-'+price+' COINS)')}}
{const _s=hgSpecSupply;hgSpecSupply=function(){if(!HGM.view)return _s();const sp=HGM.spec,b=sp&&sp.b;if(!b)return;hgSend({t:'hg',a:'sup',bi:b.slot});toast('SUPPLY DROP REQUESTED')}}
/* menu entries */
{const a=document.createElement('button');a.id='bHgO';a.style.display='none';document.body.appendChild(a);a.onclick=()=>hgHostOnline();
 const w=document.createElement('button');w.id='bHgW';w.style.display='none';document.body.appendChild(w);w.onclick=()=>hgWatchList()}
const hgWl=hgDiv('hgwl');hgWl.style.cssText='position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;background:rgba(5,8,12,.88);color:#fff;font:700 13px Inter,sans-serif';
async function hgWatchList(){if(!AX.tok||!acApi()){toast('LOG IN FIRST TO WATCH');return}
 hgWl.style.display='flex';const box=t=>{hgWl.innerHTML='<div style="background:#10151c;border:1px solid #f2d98a;border-radius:14px;padding:18px 20px;min-width:min(360px,92vw);max-width:94vw;max-height:88vh;overflow:auto;text-align:center"><div style="font:900 18px Inter,sans-serif;color:#f2d98a;letter-spacing:.12em">WATCH HUNGER GAMES</div>'+t+'<div style="margin-top:10px"><button id="hgwr" style="padding:10px 16px;margin:4px;border-radius:9px;border:0;background:#345;color:#fff;font:900 13px Inter,sans-serif">REFRESH</button><button id="hgwx" style="padding:10px 16px;margin:4px;border-radius:9px;border:0;background:#a33;color:#fff;font:900 13px Inter,sans-serif">CLOSE</button></div></div>';$('hgwr').onclick=hgWatchList;$('hgwx').onclick=()=>{hgWl.style.display='none'}};
 box('<p style="opacity:.7">Looking for games…</p>');
 try{const r=await fetch(acApi()+'/api/hg'),j=await r.json(),e=x=>String(x||'').replace(/[<>&]/g,''),lv=j.live||[],lb=j.lobbies||[];
  box((lv.length?lv.map(g=>'<div style="display:flex;gap:10px;align-items:center;justify-content:space-between;padding:8px;border-bottom:1px solid #222;text-align:left"><span><b>'+e(g.hn||'TRIBUTE')+'</b> is playing<br><small style="opacity:.7">'+(g.st?g.st.l+' tributes left · ':'')+Math.floor(g.el/60000)+' min · '+g.n+' tribute'+(g.n==1?'':'s')+' · '+g.sp+' watching</small></span><button data-id="'+e(g.id)+'" class="hgwb" style="padding:10px 14px;border-radius:9px;border:0;background:#2e9e4d;color:#fff;font:900 13px Inter,sans-serif">WATCH</button></div>').join(''):'<p style="opacity:.75">No Hunger Games are running right now.</p>')+(lb.length?'<div style="margin-top:10px;opacity:.8">WAITING AREAS: '+lb.map(g=>g.n+' waiting').join(' · ')+'</div><button id="hgwj" style="margin-top:6px;padding:10px 14px;border-radius:9px;border:0;background:#c9a64a;color:#000;font:900 13px Inter,sans-serif">JOIN A WAITING AREA</button>':''));
  hgWl.querySelectorAll('.hgwb').forEach(b=>b.onclick=()=>{hgWl.style.display='none';hgViewStart(b.dataset.id)});const jb=$('hgwj');if(jb)jb.onclick=()=>{hgWl.style.display='none';hgHostOnline()}}
 catch(e){box('<p>Could not reach the server.</p>')}}
