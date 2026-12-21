async()=>{const H=__hg,M=H.HGM,U=H.HGMU,o=[];H.S.gfx='low';H.applyGfx();M.mapSel='forest';M.seed=5;H.hgStart();M.ph='play';H.P.alive=true;H.P.hp=500;H.P.prot=0;
const step=s=>{for(let i=0;i<s*20;i++)H.hgPost(.05)};step(1);
H.hgMuttSpawn(5);o.push('summoned '+U.list.length+' rising: '+U.list.map(m=>m.st+'@'+m.t.toFixed(2)).join(' '));
const d0=U.list.map(m=>{const t=H.hgMuttTargets?0:0;return 0});step(4);o.push('after 4s states '+U.list.map(m=>m.st).join(''));
const dist=()=>U.list.map(m=>{let b=1e9;for(const q of M.bots)if(!q.dead)b=Math.min(b,Math.hypot(q.x-m.x,q.z-m.z));b=Math.min(b,Math.hypot(H.P.x-m.x,H.P.z-m.z));return Math.round(b)}).join(',');
o.push('distance to nearest tribute '+dist());const hp0=M.bots.reduce((s,b)=>s+(b.dead?0:b.hp),0)+H.P.hp;step(12);o.push('after 12s hunting: distance '+dist()+'; tribute health lost '+Math.round(hp0-(M.bots.reduce((s,b)=>s+(b.dead?0:b.hp),0)+H.P.hp))+'; mutt hp '+U.list.map(m=>Math.round(m.hp)).join(','));
// player hits a mutt in front with a sword
const m=U.list.find(q=>q.st===1);H.P.alive=true;H.P.hp=500;H.P.x=m.x;H.P.z=m.z-1.4;H.P.y=m.y;H.P.yaw=Math.PI;H.P.pitch=0;H.cam.position.set(H.P.x,H.P.y+1.6,H.P.z);H.cam.lookAt(m.x,H.P.y+1.2,m.z);H.cam.updateMatrixWorld();const h0=m.hp;H.hgMelee({rng:1.6,dmg:60});o.push('my sword hit: mutt hp '+Math.round(h0)+' -> '+Math.round(m.hp));
for(let i=0;i<8;i++)H.hgMuttHurt(m,60,0,0);o.push('mutt killed: state '+m.st);step(8);o.push('after 8s dead mutt removed: '+!U.list.includes(m)+', mutts left '+U.list.length);
H.hgMuttClear();o.push('remove all: states '+U.list.map(q=>q.st).join(''));step(4);o.push('after 4s: mutts left '+U.list.length+', effects '+U.fx.length);
// online host publishes, guest receives
H.hgMuttSpawn(3);step(4);M.net=1;H.HGN.mode='host';let st=null;H.HGN.ws={readyState:1,send(s){const q=JSON.parse(s);if(q.a==='st')st=q}};H.hgPublish();o.push('host state carries mutts: '+(st&&st.s.mt?st.s.mt.w.length+' wolves, '+st.s.mt.e.length+' gore events':'none'));
const net=st.s.mt.w;H.hgMuttClear();step(4);H.HGN.mode='guest';M.guest=1;let sent=[];H.HGN.ws={readyState:1,send(s){sent.push(JSON.parse(s))}};U.net=net;step(1);o.push('guest sees mutts: '+U.list.length);
const g=U.list[0];H.P.alive=true;H.P.x=g.x;H.P.z=g.z-1.3;H.P.y=g.y;H.P.yaw=Math.PI;H.cam.position.set(H.P.x,H.P.y+1.6,H.P.z);H.cam.lookAt(g.x,H.P.y+1.2,g.z);H.cam.updateMatrixWorld();H.hgMelee({rng:1.6,dmg:50});o.push('guest hit sends: '+JSON.stringify(sent.filter(q=>q.a==='mh')));
H.hgMuttCmd(4);o.push('guest admin summon sends: '+JSON.stringify(sent.filter(q=>q.a==='mut')));U.net=[];step(2);o.push('host removed them -> guest mutts '+U.list.length);
M.net=0;M.guest=0;H.HGN.mode='';H.HGN.ws=null;
// attacks and gore styles, offline
H.hgStart();M.ph='play';step(1);const kinds={};const styles=['throat','limbs','drag','frenzy'];
for(const sty of styles){U.gore=sty;const b=M.bots.find(q=>!q.dead);b.wep=null;b.x=18+styles.indexOf(sty)*6;b.z=-34;b.y=H.hgG(b.x,b.z);H.P.alive=false;M.bots.forEach(q=>{if(q!==b){q.x+=500}});b.hp=60;const w=H.hgMuttAdd(b.x+3,b.z);w.st=1;w.t=0;w.yaw=Math.atan2(b.x-w.x,b.z-w.z);
 const bx=b.x,bz=b.z;let ak={},sev0=0;for(let i=0;i<260&&!(b.dead&&!w.maul&&i>40);i++){if(!b.dead){b.x=bx;b.z=bz;b.goal=null}H.hgPost(.05);if(w.ak)ak[w.ak]=1}
 const bm=Math.hypot(b.x-bx,b.z-bz);o.push(sty+': killed '+b.dead+', attacks '+Object.keys(ak).join('/')+', limbs off '+Object.keys(b.sev||{}).join(',')+', body moved '+bm.toFixed(1)+' m, muzzle blood '+(w.blood||0).toFixed(2)+', events '+U.ev.length+', carrying '+!!w.carry);
 M.bots.forEach(q=>{if(q!==b&&q.x>300)q.x-=500});H.hgMuttReset()}
// you get bitten: screen effect
H.P.alive=true;H.P.hp=500;H.P.x=20;H.P.z=-30;H.P.y=H.hgG(20,-30);H.P.vy=0;M.bots.forEach(q=>{q.x+=500});const w2=H.hgMuttAdd(H.P.x+2,H.P.z);w2.st=1;w2.t=0;let sh=0;for(let i=0;i<80;i++){H.P.prot=0;H.hgPost(.05);sh=Math.max(sh,+document.querySelector('canvas[style*="z-index: 38"]').style.opacity||0)}o.push('you were attacked: health '+Math.round(H.P.hp)+', screen marks shown '+(sh>.3));
M.bots.forEach(q=>{q.x-=500});H.hgMuttReset();H.hgStart();o.push('new match clears: '+U.list.length);return o.join('\n')}
