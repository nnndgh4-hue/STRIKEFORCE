/* ===== stage 3 core: bots that loot, fight, punch, talk, ally, and drop everything when they die ===== */
const HGFIGHT={berserker:{r:22,agr:.7},hunter:{r:18,agr:.5},scavenger:{r:10,agr:.25},schemer:{r:14,agr:.35},survivor:{r:8,agr:.15},hider:{r:4,agr:.04}};
const HGLINES={
 start:{berserker:['FOR THE GAMES!','NONE OF YOU WILL LEAVE.'],hunter:['STAY SHARP.','FIND A WEAPON, FAST.'],scavenger:['GRAB WHAT YOU CAN!','SUPPLIES FIRST.'],hider:['…','PLEASE, STAY AWAY.'],survivor:['JUST SURVIVE.','KEEP MOVING.'],schemer:['WATCH YOUR BACK.','ALLIANCES KEEP YOU ALIVE.']},
 loot:['GOT A WEAPON!','FINALLY, SOMETHING SHARP.','THIS WILL DO.','MINE NOW.'],
 hurt:['AGH!','THAT HURT!','MY ARM!','OW — STOP!','ARGH!'],low:['I CAN\'T TAKE MUCH MORE…','I\'M BLEEDING BADLY…','PLEASE… NO…'],
 kill:['ONE LESS.','SORRY, NOTHING PERSONAL.','NEXT.','THAT\'S WHAT YOU GET.'],see:['I SEE YOU!','COME ON THEN!','YOU\'RE DEAD!','STAY BACK!'],
 dodge:['TOO SLOW!','NICE TRY.','MISSED!'],ally:['WE STICK TOGETHER.','YOU WATCH MY BACK, I\'LL WATCH YOURS.'],betray:['SORRY, ONLY ONE VICTOR.','IT HAD TO BE YOU.'],
 reply:['I HEAR YOU.','WHO SAID THAT?','KEEP YOUR VOICE DOWN.','LET\'S WORK TOGETHER.','I\'M NOT YOUR ENEMY… YET.','GOOD LUCK OUT THERE.'],
 thirst:['SO THIRSTY…','I NEED WATER.'],hunger:['STARVING…']};
const pick=a=>a[(Math.random()*a.length)|0];
/* speech bubbles above the head */
function hgBubble(b,txt){if(b.bub){b.g.remove(b.bub);b.bub=null}const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.font='700 34px Inter,sans-serif';const w=Math.min(500,g.measureText(txt).width+34);g.fillStyle='rgba(12,14,20,.82)';g.strokeStyle='#f2d98a';g.lineWidth=3;g.beginPath();g.roundRect?g.roundRect(256-w/2,10,w,58,14):g.rect(256-w/2,10,w,58);g.fill();g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,40);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));s.scale.set(2.6,.49,1);s.position.y=2.3;s.renderOrder=60;b.g.add(s);b.bub=s;b.bubT=3.6}
function hgBotSay(b,kind,txt,force){if(HGM.guest||HGM.view||b.human)return;if(b.dead||(!force&&(b.sayT||0)>0&&kind!=='hurt'&&kind!=='kill'))return;let L=HGLINES[kind];if(kind==='start')L=L[b.kind]||L.survivor;if(!L&&!txt)return;txt=txt||pick(L);b.sayT=4+Math.random()*3;try{hgSaySend(b,txt,force)}catch(e){}const d=Math.hypot(b.x-P.x,b.z-P.z),sp=HGM.spec&&HGM.spec.on&&HGM.spec.b===b;if(d<60||sp||force){if(d<45||sp||force)hgBubble(b,txt);hgChatLog(b.name,txt)}}
const hgCompass=(dx,dz)=>['NORTH','NORTH-EAST','EAST','SOUTH-EAST','SOUTH','SOUTH-WEST','WEST','NORTH-WEST'][((Math.round(Math.atan2(dx,-dz)/.7854)%8)+8)%8];
function hgReply(b,t){const k=b.kind,hostile=b.enemy===P&&b.rev>0;
 if(hostile)return pick(['SAVE YOUR BREATH.','YOU\'LL BLEED FOR THAT.','I\'M COMING FOR YOU.','NO MORE TALKING.']);
 if(/\b(follow|come here|give me|drop|go away|leave|obey|do as|stop)\b/.test(t))return pick(['I DON\'T TAKE ORDERS.','NOBODY COMMANDS ME.','ASK NICELY NEXT TIME.']);
 if(/(ally|alliance|team|together|partner|friend|truce|peace)/.test(t)){if(b.allyP||(b.pack&&HGM.packP))return'WE ALREADY HAVE A DEAL.';const ok=b.pack?(HGM.pack.hostileP?false:Math.random()<.12):k==='berserker'||k==='hunter'?Math.random()<.1:Math.random()<.4;if(ok){if(b.pack){HGM.packP=1;HGM.pack.m.forEach(o=>{if(!o.dead&&o.enemy===P)o.enemy=null})}else b.allyP=1;if(b.enemy===P)b.enemy=null;return pick(['DEAL. WE WATCH EACH OTHER.','ALLIES, THEN. DON\'T BETRAY ME.','FINE — FOR NOW.'])}return pick(k==='berserker'?['I DON\'T NEED FRIENDS.','ONLY ONE VICTOR.']:['I WORK ALONE.','NOT TRUSTING ANYONE.','MAYBE LATER.'])}
 if(/(kill|die|fight|attack|stupid|idiot|loser|dumb|weak)/.test(t))return k==='berserker'||k==='hunter'?pick(['TRY IT.','COME AND TRY.','BIG WORDS.']):k==='hider'?pick(['PLEASE… DON\'T.','I DON\'T WANT TROUBLE.']):pick(['EASY, TRIBUTE.','SAVE IT FOR THE ARENA.']);
 if(/(how many|left|remain|alive)/.test(t))return hgLeft()+' TRIBUTES ARE STILL ALIVE.';
 if(/(water|thirst|drink|pond|lake)/.test(t)){let best=null,bd=1e9;for(const p of HGP){const d=Math.hypot(p.x-b.x,p.z-b.z);if(d<bd){bd=d;best=p}}return best?'WATER: '+Math.round(bd)+' STEPS '+hgCompass(best.x-b.x,best.z-b.z)+' OF ME.':'I DON\'T KNOW.'}
 if(/(food|eat|berry|berries|hungry|hunger|bread)/.test(t))return pick(['BERRY BUSHES IN THE FOREST — AVOID THE DARK ONES.','THE CORNUCOPIA HAS BREAD. IT\'S A RISK.','SPONSORS SEND FOOD IF THEY LIKE YOU.']);
 if(/(weapon|sword|bow|axe|loot|cornucopia|horn|spear|knife|shield)/.test(t))return pick(['THE CORNUCOPIA HAS THE BEST GEAR. IT\'S ALSO DEADLY.','LOOK ON THE GROUND — FALLEN TRIBUTES DROP EVERYTHING.','A SHIELD STOPS ANYTHING FROM THE FRONT — BUT NOT YOUR HEAD OR LEGS.']);
 if(/\b(hi|hello|hey|yo|sup|greetings)\b/.test(t))return pick(k==='hider'?['…HELLO. QUIETLY.','SHH. HELLO.']:k==='berserker'?['WHAT DO YOU WANT?','HELLO, DEAD MAN.']:['HELLO, TRIBUTE.','HEY. STAY SAFE OUT HERE.','GOOD TO SEE A FRIENDLY FACE.']);
 if(/(thank|thx|ty)/.test(t))return pick(['ANYTIME.','DON\'T MENTION IT.']);
 if(/\?/.test(t))return pick(['NO IDEA, TRIBUTE.','WATCH THE SKY AT NIGHT — THE FACES TELL YOU WHO\'S GONE.','I\'M JUST TRYING TO SURVIVE.','ASK ME LATER.']);
 return pick(HGLINES.reply)}
function hgBotChat(txt){const t=txt.toLowerCase(),near=HGM.bots.filter(b=>!b.dead&&Math.hypot(b.x-P.x,b.z-P.z)<45).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z));
 if(!near.length){hgChatLog('','NOBODY IS CLOSE ENOUGH TO HEAR YOU',1);return}
 const named=near.find(b=>t.includes(b.name.toLowerCase())),who=named?[named]:near.slice(0,2);
 who.forEach((b,i)=>setTimeout(()=>{if(!b.dead)hgBotSay(b,'x',hgReply(b,t),true)},600+i*1200+Math.random()*700))}
HGM.onChat=hgBotChat;
/* what a bot carries, and how it holds it */
function hgBotEquip(b,id){const it=HGIT[id];if(!it)return;if(it.t==='shield'){if(b.shield)return;b.shield=1;const m=hgModel('shield',1);m.rotation.set(0,0,0);m.position.set(.06,-.2,.1);b.aL.E.add(m);b.shM=m;return}
 if(it.t==='melee'||it.t==='bow'||it.t==='throw'){if(b.wep){hgBotDropOne(b,b.wep)}b.wep=id;if(b.wepM){b.aR.E.remove(b.wepM)}const m=hgModel(id,1);const w=new THREE.Group();w.add(m);if(it.t==='bow'){w.rotation.set(0,-Math.PI/2,0);w.position.set(0,-.25,.08);b.aL.E.add(w);b.wepSide='L'}else{w.rotation.x=Math.PI/2;w.position.set(0,-.27,0);b.aR.E.add(w);b.wepSide='R'}b.wepM=w;if(it.t==='bow')b.arrows=(b.arrows||0)+25}
 else if(it.t==='food'){b.inv=b.inv||[];b.inv.push(id)}}
function hgBotDropOne(b,id){const a=Math.random()*6.283;hgGround(id,1,b.x+Math.cos(a)*1.2,b.z+Math.sin(a)*1.2,null)}
function hgBotGift(b,id,n){if(!b||b.dead)return;const it=HGIT[id];if(!it)return;if(it.t==='food'){hgBotUse(b,id)}else hgBotEquip(b,id);toast('A SPONSOR GIFT FELL BESIDE '+b.name)}
/* bots keep spare food and use it when they actually need it: drink when thirsty, eat when hungry, patch up when hurt and nobody is close */
function hgBotNeeds(b,id){const it=HGIT[id];return!!it&&((it.hp&&b.hp<(id==='medkit'?300:400))||(it.hun&&b.hun<58)||(it.thi&&b.thi<62))}
function hgBotKeep(b,id){if(hgBotNeeds(b,id)){hgBotUse(b,id);b.drink=Math.max(b.drink||0,1.2)}else{b.inv=b.inv||[];if(b.inv.length<6)b.inv.push(id)}}
function hgBotSelfCare(b,e,dt){b.careT=(b.careT||0)-dt;if(b.careT>0||!b.inv||!b.inv.length)return;b.careT=1.2;
 const near=e&&Math.hypot(e.x-b.x,e.z-b.z)<(b.hp<150?3:11);if(near&&b.hp>=150)return;
 const i=b.inv.findIndex(x=>hgBotNeeds(b,x)&&!(near&&x!=='medkit'));if(i<0)return;const id=b.inv[i];b.inv.splice(i,1);hgBotUse(b,id);b.drink=Math.max(b.drink||0,id==='medkit'||id==='survkit'?2:1.2);b.idle=Math.max(b.idle||0,.8);if(Math.random()<.3)hgBotSay(b,'x',id==='water'?'*GULP*':id==='medkit'?'PATCHING UP.':'*MUNCH*',true)}
function hgBotUse(b,id){const it=HGIT[id];b.hp=Math.min(500,b.hp+(it.hp||0)*1.2);b.hun=Math.min(100,b.hun+(it.hun||0));b.thi=Math.min(100,b.thi+(it.thi||0));if(id==='medkit'||id==='survkit')b.bleed=0}
function hgDropAll(x,z,y,list){list.forEach((e,i)=>{const a=i*2.1+Math.random(),r=.9+Math.random()*1.3,gx=x+Math.cos(a)*r,gz=z+Math.sin(a)*r,rec=hgGround(e[0],e[1]||1,hgHit(gx,gz,.4,1)?x:gx,hgHit(gx,gz,.4,1)?z:gz,null);if(e[2])rec.arrs=e[2]})}
function hgBotDeath(b){const L=[];if(b.wep)L.push([b.wep,1,HGIT[b.wep].t==='bow'?b.arrows||0:0]);if(b.shield)L.push(['shield',1]);(b.inv||[]).forEach(i=>L.push([i,1]));if(L.length)hgDropAll(b.x,b.z,b.y,L);
 if(b.wepM){b.wepM.parent&&b.wepM.parent.remove(b.wepM);b.wepM=null}b.wep=null;b.shield=0;if(b.shM){b.shM.parent&&b.shM.parent.remove(b.shM);b.shM=null}if(b.bub){b.g.remove(b.bub);b.bub=null}}
{const _h=hgHurtBot;hgHurtBot=function(b,dmg,dx,dz,why){const was=b.dead,hp0=b.hp,byP=!HGM.atkr,r=_h(b,dmg,dx,dz,why);if(byP&&!was&&dmg>0&&b.pack&&HGM.packP)hgPackBetray();if(byP&&!was&&dmg>0&&b.allyP&&!b.pack){b.allyP=0;b.enemy=P;b.rev=40}if(!was&&!r){if(b.dead){hgBotDeath(b);HGM.lastK=null}else if(dmg>0){b.rev=20;b.revP=(why&&why.k)?why.k:'P';if(b.hp<150)hgBotSay(b,'low');else hgBotSay(b,'hurt')}}return r}}
{const _f=hgFall;hgFall=function(){if(!P.alive){_f();return}const L=HGM.inv.map(s=>[s.id,HGIT[s.id].stack?s.n:1,s.id==='bow'?HGM.arrows:0]);HGM.inv=[];HGM.sel=-1;HGM.arrows=0;try{hgSetHeld();hgBarDirty()}catch(e){}_f();hgDropAll(P.x,P.z,P.y,L)}}
/* alliances */
function hgAlliances(){const fighters=HGM.bots.filter(b=>b.kind==='berserker'||b.kind==='hunter').sort(()=>Math.random()-.5),n=Math.random()<.5?3:4,pack=fighters.slice(0,n);HGM.pack={m:pack,rollT:0,spareUntil:0,hostileP:0};HGM.packP=0;
 HGM.bots.forEach(b=>{b.ally=null;b.pack=0;b.dodge=({berserker:.26,hunter:.28,scavenger:.2,schemer:.26,survivor:.22,hider:.15})[b.kind]||.18;b.armor=.6;b.skill=.8+Math.random()*.4;b.cdT=0;b.atkT=0});
 pack.forEach(b=>{b.pack=1;b.armor=.5;b.dodge+=.05;b.ally=pack.filter(o=>o!==b).map(o=>o.n)})}
function hgPackLeader(){const m=HGM.pack&&HGM.pack.m.filter(b=>!b.dead&&b.pack);return m&&m[0]}
function hgPackBetray(){if(!HGM.packP)return;HGM.packP=0;const pk=HGM.pack;pk.hostileP=1;toast('YOU BETRAYED THE CAREERS — THE WHOLE PACK HUNTS YOU');let d=null;if(Math.random()<.15){const m=pk.m.filter(b=>!b.dead&&b.pack);if(m.length>1){d=m[(Math.random()*m.length)|0];d.pack=0;d.allyP=1;d.defect=1;pk.m.forEach(o=>{if(o.ally)o.ally=o.ally.filter(n=>n!==d.n)});d.ally=null;setTimeout(()=>hgBotSay(d,'x','NO — I\'M WITH YOU. WE TAKE THEM DOWN TOGETHER.',true),400)}}
 pk.m.forEach(b=>{if(b.dead||!b.pack)return;b.enemy=d&&Math.random()<.5?d:P;b.rev=60;b.revP='P';setTimeout(()=>hgBotSay(b,'betray'),300+Math.random()*900)})}
const hgAlly=(a,o)=>a.ally&&a.ally.includes(o.n)&&!a.betray&&!o.defect;
/* the bot's mind: runs before its normal walking */
function hgBotMind(b,dt){if(HGM.ph!=='play')return;b.sayT=Math.max(0,(b.sayT||0)-dt);b.rev=Math.max(0,(b.rev||0)-dt);b.cdT=Math.max(0,(b.cdT||0)-dt);if(b.bubT>0){b.bubT-=dt;if(b.bubT<=0&&b.bub){b.g.remove(b.bub);b.bub=null}}
 if(!b.said){b.said=1;if(Math.random()<.55)setTimeout(()=>hgBotSay(b,'start'),1200+Math.random()*3000)}
 if(HGM.t<.2)return;b.mt=(b.mt||0)-dt;
 if(b.pack&&HGM.pack){const pk=HGM.pack;if(P.alive&&!HGM.packP&&!pk.hostileP&&pk.rollT<=HGM.t&&Math.hypot(P.x-b.x,P.z-b.z)<18&&HGM.t>20){pk.rollT=HGM.t+120;if(Math.random()<.25){pk.spareUntil=HGM.t+70;hgBotSay(b,'x',pick(['KEEP WALKING, TRIBUTE. NOT TODAY.','WE\'LL LET YOU LIVE — ONCE.','MOVE ALONG.']),true)}else{pk.spareUntil=0;hgBotSay(b,'see')}}if(b.idle>.8)b.idle=.3}
 /* looking for weapons: bots must walk to an item and pick it up before they can use it */
 if(b.mt<=0){b.mt=.9+Math.random()*.4;b.lootRec=null;const need=!b.wep||!b.shield||b.hp<260||b.hun<30||b.thi<35;if(need&&!b.enemy){let best=null,bd=(b.kind==='scavenger'?34:26);for(const r of HGM.gi){const it=HGIT[r.id];if(!it||r.taken)continue;const want=(!b.wep&&(it.t==='melee'||it.t==='bow'||it.t==='throw'))||(!b.shield&&it.t==='shield')||(it.t==='food'&&(b.hp<260&&r.id==='medkit'||b.hun<30&&(r.id==='bread'||r.id==='apple'||r.id==='survkit')||b.thi<35&&r.id==='water'));if(!want)continue;const d=Math.hypot(r.x-b.x,r.z-b.z);if(d<bd){bd=d;best=r}}b.lootRec=best}}
 if(b.lootRec){const r=b.lootRec;if(HGM.gi.indexOf(r)<0)b.lootRec=null;else{const d=Math.hypot(r.x-b.x,r.z-b.z);if(d<1.5){const it=HGIT[r.id];hgGiRemove(r);b.lootRec=null;if(it.t==='food'){hgBotKeep(b,r.id)}else{hgBotEquip(b,r.id);if(it.t!=='shield')hgBotSay(b,'loot')}b.idle=.3}else if(!b.enemy){b.goal=[r.x,r.z];b.why='horn';b.gt=3;b.idle=0}}}
 /* picking a fight */
 const F=HGFIGHT[b.kind]||HGFIGHT.survivor;if(b.enemy&&(b.enemy.dead||(b.enemy===P&&!P.alive))){b.enemy=null;b.noFight=HGM.t+6;b.idle=Math.max(b.idle||0,1.5+Math.random()*3.5);b.goal=null;b.atkT=0}
 if((b.mt<=0||!b.enemy)&&HGM.t>=(b.kind==='berserker'?16:26)||b.rev>0&&(b.mt<=0||!b.enemy)){let best=null,bd=1e9;const eye=b.rev>0?F.r+14:F.r*(b.wep?1:.7);const cand=[];if(P.alive&&P.prot<=0&&!hgAllyP(b)&&!(b.pack&&HGM.pack&&HGM.pack.spareUntil>HGM.t&&!HGM.pack.hostileP))cand.push(P);for(const o of HGM.bots)if(o!==b&&!o.dead&&!hgAlly(b,o))cand.push(o);
  for(const o of cand){const d=Math.hypot(o.x-b.x,o.z-b.z)/(o===P?(HGM.vis||1):(o.human?(o.vis||1):1));if(d<eye&&d<bd){bd=d;best=o}}
  /* unarmed bots only start fights they can win */
  if(best&&!b.wep&&best.wep&&b.rev<=0&&b.kind!=='berserker')best=null;if(best&&b.rev<=0&&best!==b.enemy){if(HGM.t<(b.noFight||0)||Math.random()>F.agr){best=null;b.noFight=HGM.t+14}}
  if(best&&best!==b.enemy)if(Math.random()<.5)hgBotSay(b,'see');b.enemy=best}
 if(!b.enemy&&HGM.t>10&&b.ally&&!b.betray){const o=HGM.bots.find(q=>!q.dead&&q.enemy&&!q.enemy.dead&&(q.enemy!==P||P.alive)&&b.ally.includes(q.n)&&q.enemy!==b&&Math.hypot(q.x-b.x,q.z-b.z)<28&&!(q.enemy!==P&&hgAlly(b,q.enemy))&&!(q.enemy===P&&hgAllyP(b)));if(o){b.enemy=o.enemy;if(Math.random()<.4)hgBotSay(b,'ally')}}
 if(b.enemy&&(b.enemy.dead||(b.enemy===P&&!P.alive)))b.enemy=null;
 const e=b.enemy;
 /* low health: use medicine, then run */
 hgBotSelfCare(b,e,dt);
 if(e&&b.hp<(b.kind==='berserker'?170:290)){b.goal=[b.x+(b.x-e.x)*3,b.z+(b.z-e.z)*3];b.why='flee';b.gt=6;b.enemy=null;b.noFight=HGM.t+25;b.rev=0;return}
 if(b.hp<500&&b.hun>40&&b.thi>40&&b.rev<=0)b.hp=Math.min(500,b.hp+dt*1.6)
 if(e){const dx=e.x-b.x,dz=e.z-b.z,d=Math.hypot(dx,dz),it=b.wep?HGIT[b.wep]:null,rng=it&&it.t!=='bow'&&it.t!=='throw'?it.rng-.6:1.7;
  if(b.atkT>0){b.atkT-=dt;const u=1-b.atkT/b.atkD;if(!b.atkHit&&u>=.5){b.atkHit=1;hgBotStrike(b,e)}if(b.atkT<=0)b.atkT=0}
  const ranged=it&&(it.t==='bow'||it.t==='throw');
  if(ranged&&d>5&&d<34&&(b.arrows>0||it.t==='throw')){b.idle=.0;const tg=Math.atan2(dx,dz);let da=tg-b.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));b.yaw+=da*Math.min(1,dt*8);b.goal=null;b.sp*=.8;if(b.cdT<=0&&Math.abs(da)<.3){b.cdT=1.5+Math.random()*1.2;b.aimT=.55;hgBotShoot(b,e)}b.stop=1;return}
  if(d>rng){b.goal=[e.x+dx/d*2.5,e.z+dz/d*2.5];b.why='horn';b.gt=2;b.idle=0}
  else{b.goal=null;b.sp*=.7;b.idle=.1;const tg=Math.atan2(dx,dz);let da=tg-b.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));b.yaw+=da*Math.min(1,dt*12);
   if(b.cdT<=0&&b.atkT<=0&&Math.abs(da)<.6){const rate=it&&it.t==='melee'?it.rate*1.7:.85;b.cdT=rate+Math.random()*.4;b.atkD=Math.min(.6,Math.max(.34,rate*.8));b.atkT=b.atkD;b.atkHit=0;b.atkStyle=!it||it.t!=='melee'?'punch':it.thrust?'stab':'swing'}}}
 b.bant=(b.bant||(30+Math.random()*60))-dt;if(b.bant<=0){b.bant=45+Math.random()*80;if(!b.enemy&&b.rev<=0){const o=HGM.bots.find(q=>q!==b&&!q.dead&&!(q.enemy)&&Math.hypot(q.x-b.x,q.z-b.z)<14);if(o){hgBotSay(b,'x',pick(['QUIET OUT HERE.','HEARD THE CANNONS?','HOW MANY ARE LEFT?','WATCH THE TREELINE.','I NEED WATER SOON.']),true);setTimeout(()=>hgBotSay(o,'x',pick(['TOO QUIET.','COUNTING THE FACES AT NIGHT.','STAY ALERT.','FEWER EVERY DAY.']),true),1800)}}}
 /* a rare betrayal when few are left */
 if(b.ally&&!b.betray&&hgLeft()<=8&&b.kind==='schemer'&&Math.random()<dt*.012){b.betray=1;hgBotSay(b,'betray')}}
const hgAllyP=b=>!!b.allyP||(b.pack&&!!HGM.packP);
/* nobody stays stuck between a tree and the force field */
function hgFreeSpot(x,z){const Z=(HGM.ze||170)-1.4;for(let r=.7;r<=7;r+=.7){let best=null,bd=1e9;for(let k=0;k<16;k++){const a=k/16*6.2832,cx=x+Math.cos(a)*r,cz=z+Math.sin(a)*r;if(Math.abs(cx)>Z||Math.abs(cz)>Z)continue;if(hgHit(cx,cz,.5,1)||hgDepth(cx,cz)>.8||hgSlope(cx,cz)>1.5)continue;const d=Math.hypot(cx,cz);if(d<bd){bd=d;best=[cx,cz]}}if(best)return best}return null}
function hgUnstick(dt){if(HGM.ph!=='play'||!P.alive||(HGM.spec&&HGM.spec.on))return;const intent=!!(keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight||(typeof TJ!=='undefined'&&(Math.abs(TJ.x)>.2||Math.abs(TJ.y)>.2)));
 const u=HGM.us||(HGM.us={x:P.x,z:P.z,t:0});if(hgHit(P.x,P.z,.28,1)){u.o=(u.o||0)+dt;if(u.o>.25){u.o=0;const s=hgFreeSpot(P.x,P.z);if(s){P.x=s[0];P.z=s[1];P.vx=P.vz=0}}}else u.o=0;
 if(!intent||Math.hypot(P.x-u.x,P.z-u.z)>.4){u.x=P.x;u.z=P.z;u.t=0;return}u.t+=dt;if(u.t>1.2){u.t=0;const s=hgFreeSpot(P.x,P.z);if(s){P.x=s[0];P.z=s[1];P.vx=P.vz=0;u.x=P.x;u.z=P.z;toast('YOU WRIGGLE FREE')}}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{hgUnstick(dt)}catch(e){}}}
/* allies walk together and help each other */
{const _g=hgPickGoal;hgPickGoal=function(b){_g(b);if(b.why!=='wander'&&b.why!=='horn'&&b.why!=='flee')return;if(b.allyP&&!b.pack&&P.alive&&b.why==='wander'&&Math.random()<.8){const a=Math.random()*6.283,r=3+Math.random()*5;b.goal=[P.x+Math.cos(a)*r,P.z+Math.sin(a)*r];return}
  if(b.pack&&HGM.pack&&HGM.t>25){const L=hgPackLeader();if(!L)return;if(b===L){if(HGM.packP&&P.alive&&Math.random()<.5){const a=Math.random()*6.283;b.goal=[P.x+Math.cos(a)*8,P.z+Math.sin(a)*8]}else{const Z=(HGM.ze||170)-12,a=Math.random()*6.283,r=30+Math.random()*70,gx=Math.max(-Z,Math.min(Z,b.x+Math.cos(a)*r)),gz=Math.max(-Z,Math.min(Z,b.z+Math.sin(a)*r));if(hgFree(gx,gz))b.goal=[gx,gz]}b.why='wander';b.gt=40}else{const a=Math.random()*6.283,r=3+Math.random()*4,gx=L.x+Math.cos(a)*r,gz=L.z+Math.sin(a)*r;if(hgFree(gx,gz)){b.goal=[gx,gz];b.why='horn';b.gt=8}}}}}
function hgBotStrike(b,e){const it=b.wep?HGIT[b.wep]:null,fist=!it||(it.t!=='melee');let dmg=(fist?7:it.dmg)*(b.skill||1)*.8*(.9+Math.random()*.2);const rel=Math.random(),z=rel<.1?'head':rel<.25?'legs':'torso';
 if(e===P){const dx=e.x-b.x,dz=e.z-b.z;if(Math.hypot(dx,dz)>(it&&it.rng?it.rng+.4:2.2))return;const was=P.alive;hgHitP(dmg,b.x,b.z,P.y+(z==='head'?1.7:z==='legs'?.4:1.1),'KILLED BY '+b.name+' (DISTRICT '+b.dist+')');try{snd(fist?200:150,.1,'sawtooth',.18)}catch(er){}if(was&&!P.alive)hgBotSay(b,'kill')}
 else{const dx=e.x-b.x,dz=e.z-b.z,d=Math.hypot(dx,dz)||1;if(d>(it&&it.rng?it.rng+.4:2.2))return;const was=e.dead;if(b.betray&&e.ally&&e.ally.includes(b.n))e.betray=1;HGM.hz={z,sev:fist?0:(hgSharp[b.wep]||0)};HGM.atkr=b;hgHurtBot(e,dmg,dx/d,dz/d);HGM.atkr=null;if(!was&&e.dead)hgBotSay(b,'kill')}}
function hgBotShoot(b,e){const it=HGIT[b.wep],kind=it.t==='bow'?'arrow':'tknife';if(kind==='arrow'){if(b.arrows<=0)return;b.arrows--}const d=Math.hypot(e.x-b.x,e.z-b.z),T=Math.max(.25,d/38),from=new THREE.Vector3(b.x+Math.sin(b.yaw)*.4,b.y+1.45,b.z+Math.cos(b.yaw)*.4);
 const ty=(e===P?P.y+1.1:e.y+1.1),to=new THREE.Vector3(e.x,ty,e.z);const miss=Math.random()>Math.max(.15,.62*(b.skill||1)-d*.008);if(miss){to.x+=(Math.random()-.5)*5;to.z+=(Math.random()-.5)*5;to.y=hgG(to.x,to.z)+.1}
 const m=kind==='arrow'?hgArrowMesh():hgModel('tknife',1);m.traverse(o=>{if(o.isMesh)o.frustumCulled=false});m.position.copy(from);sc.add(m);const v=to.clone().sub(from).multiplyScalar(1/T);v.y+=4.9*T;
 (HGM.bp=HGM.bp||[]).push({m,v,t:0,T,from,to,miss,e,b,kind,dmg:(it.dmg||70)*(b.skill||1)*(.35+.65*Math.min(1,d/20)),side:e===P});try{snd(320,.1,'triangle',.12)}catch(er){}}
function hgBotProj(dt){const L=HGM.bp;if(!L||!L.length)return;for(let i=L.length-1;i>=0;i--){const p=L[i];p.t+=dt;p.v.y-=9.8*dt;p.m.position.addScaledVector(p.v,dt);if(p.kind==='arrow')hgOrient(p.m,p.v);else p.m.rotation.x+=dt*18;
  if(p.t>=p.T||p.m.position.y<=hgG(p.m.position.x,p.m.position.z)+.03){L.splice(i,1);const pos=p.m.position,e=p.e;
   if(!p.miss&&e&&!e.dead&&(e!==P||P.alive)){if(e===P){const blocked=hgHitP(p.dmg,p.b.x,p.b.z,P.y+(Math.random()<.15?1.7:1.1),'SHOT BY '+p.b.name);if(!P.alive)hgBotSay(p.b,'kill');if(p.kind==='arrow'&&!blocked){sc.remove(p.m)}else{const gy=hgG(P.x,P.z)+.03;p.m.position.set(P.x+(Math.random()-.5),gy,P.z+(Math.random()-.5));hgArrowRec(p.m,p.m.position.x,p.m.position.z,gy,p.kind==='arrow'?'arrow':'tknife')}}
    else{const dx=e.x-p.b.x,dz=e.z-p.b.z,d=Math.hypot(dx,dz)||1,was=e.dead;HGM.hz={z:hgZoneOf(1.1+(Math.random()-.5)*1.2),sev:0};HGM.atkr=p.b;const bl=hgHurtBot(e,p.dmg,dx/d,dz/d);HGM.atkr=null;if(!was&&e.dead)hgBotSay(p.b,'kill');if(p.kind==='arrow'&&!bl&&!e.dead){hgEmbed(e,p.m)}else{const gy=hgG(e.x,e.z)+.03;p.m.position.set(e.x+(Math.random()-.5),gy,e.z+(Math.random()-.5));hgArrowRec(p.m,p.m.position.x,p.m.position.z,gy,p.kind==='arrow'?'arrow':'tknife')}}}
   else{const gy=hgG(pos.x,pos.z)+.03;pos.y=gy;hgArrowRec(p.m,pos.x,pos.z,gy,p.kind==='arrow'?'arrow':'tknife')}}}}
/* arms while attacking or aiming (after the normal walking pose) */
function hgBotArms(b,dt){const a=b.atkT>0?1-b.atkT/b.atkD:0;
 if(b.atkT>0){const hand=b.atkStyle==='punch'&&(b.n&1)?b.aL:b.aR,E=hand.E;if(b.atkStyle==='swing'){const ph=a<.35?hgE(a/.35):a<.6?1-hgE((a-.35)/.25)*1.0:0;const up=a<.35?-2.6*hgE(a/.35):a<.6?-2.6+2.35*hgE((a-.35)/.25):-.25*(1-hgE((a-.6)/.4));hand.rotation.x=up;E.rotation.x=-.2}else if(b.atkStyle==='stab'){hand.rotation.x=-1.45*(a<.35?hgE(a/.35):a<.6?1:1-hgE((a-.6)/.4));E.rotation.x=-.05;hand.position.z=0}else{const k=a<.3?-hgE(a/.3)*.5:a<.6?-.5-hgE((a-.3)/.3)*1.0:-1.5*(1-hgE((a-.6)/.4));hand.rotation.x=k;E.rotation.x=-.1}
  if(b.shield&&b.aL!==hand)b.aL.rotation.x=-.9}
 else if(b.shield){b.aL.rotation.x=-.9;b.aL.E.rotation.x=-1.0}
 if(b.aimT>0){b.aimT-=dt;b.aL.rotation.x=-1.5;b.aL.E.rotation.x=-.1;b.aR.rotation.x=-1.3;b.aR.E.rotation.x=-.9}
 if(b.wep&&HGIT[b.wep].t==='bow'&&!b.aimT&&b.enemy){b.aL.rotation.x=-1.2;b.aL.E.rotation.x=-.15}}
{const _o=hgBotUpd;hgBotUpd=function(b,dt){if(!b.dead&&!b.mindOn){b.mindOn=1;if(!HGM.alliesDone){HGM.alliesDone=1;hgAlliances()}}
  if(!b.dead){try{hgBotMind(b,dt)}catch(e){console.error('mind',e)}}
  _o(b,dt);if(!b.dead){try{hgBotArms(b,dt)}catch(e){console.error('arms',e)}}}}
{const _s=hgS2;hgS2=function(dt){_s(dt);hgBotProj(dt)}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();HGM.alliesDone=0;HGM.packP=0;HGM.pack=null;(HGM.bp||[]).forEach(p=>sc.remove(p.m));HGM.bp=[]}}
