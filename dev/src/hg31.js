/* ===== many more crafting options: weapons, ranged, defence, medicine/food, traps and tools ===== */
HGIT.club={n:'WOODEN CLUB',e:'🏏',t:'melee',dmg:54,rate:.7,rng:2.5,m:'hammer',len:.85,w:0};
HGIT.vest={n:'BARK VEST',e:'🥋',t:'gear',w:0};HGIT.ivest={n:'IRONBARK ARMOUR',e:'🦺',t:'gear',w:0};
HGIT.poult={n:'HERBAL POULTICE',e:'🌿',t:'food',use:2,hp:75,stack:1,w:0};
HGIT.dew={n:'DEW WATER',e:'💧',t:'food',use:1,thi:38,stack:1,w:0};
HGIT.paste={n:'FORAGED PASTE',e:'🥣',t:'food',use:1.6,hun:30,hp:12,stack:1,w:0};
{const _m=hgModel;hgModel=function(id,s){const C={poult:0x4f8a3a,dew:0x7fc4ec,paste:0xb8a070};if(!C[id])return _m(id,s);const S=s||1,g=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(.07*S,10,8),new THREE.MeshStandardMaterial({color:C[id],roughness:.7}));b.scale.y=.75;g.add(b);return g}}
{const _a=hgApply;hgApply=function(s,it){_a(s,it);try{if(it===HGIT.poult){const I=hgInj();if(I.bleed){hgInjClear(false);toast('THE POULTICE STOPPED THE BLEEDING')}}}catch(e){}}}
HGM.armH=0;HGM.traps=[];HGM.smokes=[];
function hgMkNew(k,i){const r=HGREC[i];return r}
HGREC.length=0;
[
 ['WEAPONS',{k:'sknife',n:'STONE KNIFE',e:'🔪',d:'QUICK AND WEAK',c:{stick:1,flint:1}},
  {k:'cspear',n:'SHARP SPEAR',e:'🔱',d:'LONG REACH',c:{stick:2,flint:1,vine:1}},
  {k:'club',n:'WOODEN CLUB',e:'🏏',d:'SOLID AND CHEAP',c:{stick:3,vine:1}}],
 ['RANGED',{k:'bowc',n:'BOW + 6 ARROWS',e:'🏹',d:'SHOOT FROM A DISTANCE',c:{stick:3,vine:2},run(){if(!hgAdd('bow',1,false,6)){toast('INVENTORY FULL');return false}}},
  {k:'arrows',n:'6 ARROWS',e:'➳',d:'FOR ANY BOW',c:{stick:2,flint:1},run(){HGM.arrows+=6;toast('+6 ARROWS');hgBarDirty()}},
  {k:'tk2',n:'2 THROWING KNIVES',e:'🗡',d:'THROW THEM AT RANGE',c:{stick:1,flint:2},run(){if(!hgAdd('tknife',2)){toast('INVENTORY FULL');return false}}}],
 ['DEFENCE AND STORAGE',{k:'shield',n:'WOODEN SHIELD',e:'🛡',d:'BLOCK WITH IT',c:{stick:4,vine:2}},
  {k:'vest',n:'BARK VEST',e:'🥋',d:'WEAR IT IN INVENTORY · SOAKS 35% OF DAMAGE UNTIL IT BREAKS',c:{stick:3,vine:3,moss:1}},
  {k:'ivest',n:'IRONBARK ARMOUR',e:'🦺',d:'HEAVY ARMOUR · WEAR IT IN INVENTORY · SOAKS 55% OF DAMAGE AND LASTS 2.5× LONGER THAN THE BARK VEST',c:{stick:10,vine:8,moss:5,flint:6}},
  {k:'sack',n:'SACK',e:'👝',d:'+2 STORAGE SLOTS IN YOUR INVENTORY',c:{vine:3,moss:2,stick:1},run(){if(HGM.sack){toast('YOU ALREADY HAVE A SACK');return false}HGM.sack=[null,null];toast('SACK: 2 EXTRA STORAGE SLOTS (OPEN INVENTORY)');HGM.invDirty=1}}],
 ['MEDICINE AND FOOD',{k:'bandage',n:'BANDAGE',e:'🩹',d:'STOPS BLEEDING',c:{moss:2,vine:1}},
  {k:'poult',n:'HERBAL POULTICE',e:'🌿',d:'HEALS AND STOPS BLEEDING',c:{moss:3,vine:1}},
  {k:'dew',n:'DEW WATER',e:'💧',d:'A SIP OF CLEAN WATER',c:{moss:2,vine:1}},
  {k:'paste',n:'FORAGED PASTE',e:'🥣',d:'FILLS YOUR STOMACH A LITTLE',c:{moss:2,stick:1}}],
 ['TRAPS AND TOOLS',{k:'fire',n:'CAMPFIRE',e:'🔥',d:'LIGHT AND WARMTH',c:{stick:3,flint:1}},
  {k:'snare',n:'SNARE TRAP',e:'🪤',d:'HURTS AND MAY BREAK A LEG',c:{stick:2,vine:2},run(){return hgTrapPlace(0)}},
  {k:'alarm',n:'TRIPWIRE ALARM',e:'🔔',d:'RINGS WHEN SOMEONE WALKS THROUGH',c:{stick:1,vine:2,flint:1},run(){return hgTrapPlace(1)}},
  {k:'smoke',n:'SMOKE POT',e:'💨',d:'A CLOUD THAT HIDES YOU FOR 25 S',c:{moss:3,stick:1,flint:1},run(){return hgTrapPlace(2)}}]
].forEach(g=>{g.slice(1).forEach((r,j)=>{r.cat=j===0?g[0]:null;HGREC.push(r)})});
function hgTrapPlace(kind){const f=hgFwd();let x=P.x+f[0]*1.8,z=P.z+f[1]*1.8;if(hgDepth(x,z)>.05||hgHit(x,z,.4)){toast('NO ROOM HERE');return false}hgTrapMake(kind,x,z,null,1);return true}
function hgTrapMake(kind,x,z,u,send){u=u||('t'+Math.random().toString(36).slice(2,8));if(HGM.traps.some(t=>t.u===u)||HGM.smokes.some(t=>t.u===u))return;const y=hgG(x,z),g=new THREE.Group();g.position.set(x,y,z);
 if(kind===2){const ms=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1.3+Math.random()*.9,8,6),new THREE.MeshBasicMaterial({color:0xb8bcc0,transparent:true,opacity:.2,depthWrite:false}));m.position.set((Math.random()-.5)*5,.6+Math.random()*1.8,(Math.random()-.5)*5);g.add(m);ms.push(m)}
  sc.add(g);HGM.smokes.push({u,x,z,m:g,ms,end:HGM.clock+25,r:6.5})}
 else{const gm=new THREE.MeshStandardMaterial({color:kind?0x6a5a3a:0x3f5a2a,roughness:1});
  if(kind===0){const t=new THREE.Mesh(new THREE.TorusGeometry(.55,.05,5,14),gm);t.rotation.x=Math.PI/2;t.position.y=.06;g.add(t);for(let i=0;i<4;i++){const a=i*1.57,p=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,.3,5),new THREE.MeshStandardMaterial({color:0x5a4028}));p.position.set(Math.cos(a)*.55,.13,Math.sin(a)*.55);p.rotation.z=.2;g.add(p)}}
  else{for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,.7,5),new THREE.MeshStandardMaterial({color:0x5a4028}));p.position.set(s*.9,.35,0);g.add(p)}const w=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,1.8,4),gm);w.rotation.z=Math.PI/2;w.position.y=.3;g.add(w);const b=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshStandardMaterial({color:0xd8b040,metalness:.6,roughness:.4}));b.position.set(.45,.22,0);g.add(b)}
  sc.add(g);HGM.traps.push({u,k:kind,x,z,m:g,own:send?1:0,t:send?3:0,end:HGM.clock+420})}
 if(send&&HGM.net&&!HGM.view)try{hgSend({t:'hg',a:'thn',i:3100+kind,x:Math.round(x*100)/100,z:Math.round(z*100)/100,u})}catch(e){}}
function hgTrapGone(u,send){const i=HGM.traps.findIndex(t=>t.u===u);if(i>=0){sc.remove(HGM.traps[i].m);HGM.traps.splice(i,1)}if(send&&HGM.net&&!HGM.view)try{hgSend({t:'hg',a:'thn',i:3199,x:0,z:0,u})}catch(e){}}
{const _n=hgNetThn;hgNetThn=function(m){const i=m.i|0;if(i>=3100&&i<3200){if(i===3199)hgTrapGone(String(m.u),0);else if(m.u)hgTrapMake(i-3100,+m.x,+m.z,String(m.u),0);return true}return _n(m)}}
function hgTrapFire(t,who,b){const f=t.k;
 if(f===0){if(b){hgHurtBot(b,75,0,0,'trap');b.limp=1;b.bleed=(b.bleed||0)+22;b.trapT=2.5;hgBlood(b.x,b.y+.3,b.z,0,0,10)}
  else{hgHitP(70,t.x,t.z,P.y+.3,'YOU WERE CAUGHT IN A SNARE');const I=hgInj();if(!I.leg&&P.alive&&Math.random()<.6){I.leg=HGM.clock+2*HGINJD;toast('YOUR LEG IS BROKEN')}else toast('SNARED!');hgNzBump(18)}
  try{snd(160,.2,'sawtooth',.25)}catch(e){}}
 else{try{snd(1400,.5,'sine',.22);setTimeout(()=>snd(1100,.5,'sine',.2),180)}catch(e){}if(!b)hgNzBump(30);if(t.own||Math.hypot(t.x-P.x,t.z-P.z)<45)toast(t.own?'🔔 YOUR ALARM RANG':'🔔 A BELL RINGS NEARBY');if(b&&t.own)b.alarmed=1}
 hgTrapGone(t.u,1)}
/* triggers, trap visibility, smoke cover, vest */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(!HGM.on||!HGM.traps)return;HGM.trT=(HGM.trT||0)-dt;
  for(const b of HGM.bots){if(b.trapT>0){b.trapT-=dt;b.flinch=Math.max(b.flinch||0,.3)}}
  const ins=HGM.smokes.some(s=>Math.hypot(P.x-s.x,P.z-s.z)<s.r);if(ins&&HGM.vis!=null)HGM.vis=Math.max(.25,HGM.vis*.4);
  for(let i=HGM.smokes.length-1;i>=0;i--){const s=HGM.smokes[i];const left=s.end-HGM.clock;s.ms.forEach((m,j)=>{m.position.y+=dt*.12;m.material.opacity=Math.max(0,Math.min(.2,left/5*.2));m.scale.setScalar(1+(25-left)*.012)});if(left<=0){sc.remove(s.m);HGM.smokes.splice(i,1)}}
  if(HGM.trT>0)return;HGM.trT=.12;
  for(let i=HGM.traps.length-1;i>=0;i--){const t=HGM.traps[i];if(t.t>0)t.t-=.12;
   if(HGM.clock>t.end){hgTrapGone(t.u,0);continue}
   const d=Math.hypot(P.x-t.x,P.z-t.z);t.m.visible=t.own||d<10||HGM.view||!P.alive;
   if(P.alive&&HGM.ph==='play'&&d<(t.k?1.6:.95)&&t.t<=0&&P.y<hgG(t.x,t.z)+1.2&&!(t.k===0&&P.crouch>.6)){hgTrapFire(t,'p',null);continue}
   if(!HGM.guest&&!HGM.view){for(const b of HGM.bots){if(b.dead||b.human||b.hp==null)continue;if(Math.abs(b.x-t.x)<(t.k?1.6:.95)&&Math.abs(b.z-t.z)<(t.k?1.6:.95)&&t.t<=0){hgTrapFire(t,'b',b);break}}}}
 }catch(e){console.error('trap',e)}}}
/* the bark vest soaks part of every hit */
{const _h=hgHitP;hgHitP=function(dmg,sx,sz,sy,why){try{if(HGM.armor&&HGM.armH>0&&dmg>0){const iv=HGM.armor==='ivest',ab=Math.min(HGM.armH,dmg*(iv?.55:.35));HGM.armH-=ab;dmg-=ab;if(HGM.armH<=0){HGM.armH=0;HGM.armor=null;HGM.invDirty=1;toast(iv?'YOUR IRONBARK ARMOUR CRACKED AND FELL APART':'YOUR BARK VEST BROKE AND FELL APART')}}}catch(e){}return _h.call(this,dmg,sx,sz,sy,why)}}
{const _h=hgHud;hgHud=function(){_h.apply(this,arguments);try{if(HGM.armor&&HGM.armH>0){const el=document.getElementById('hgs');if(el)el.insertAdjacentHTML('beforeend','<div class="inj" style="border-left-color:#6aa8e0;background:#0c1a2ad0">🛡 '+(HGM.armor==='ivest'?'IRONBARK ARMOUR':'BARK VEST')+' · '+Math.round(HGM.armH)+'</div>')}}catch(e){}}}
/* a categorised crafting list */
function hgCraftUI(){if(!HGM.crOpen){hgCr.style.display='none';return}const M=HGM.mats;hgCr.innerHTML='<h3>🔨 CRAFTING</h3><div class="m">'+Object.keys(HGRES).map(k=>'<span>'+HGRES[k].e+' '+HGRES[k].p+' '+M[k]+'</span>').join('')+'</div>'+HGREC.map((r,i)=>(r.cat?'<div style="margin:10px 0 3px;font:900 10px Inter,sans-serif;letter-spacing:.2em;color:#f2d98a">'+r.cat+'</div>':'')+'<div class="r'+(hgCan(r)?'':' no')+'" data-i="'+i+'"><div style="font-size:22px">'+r.e+'</div><div><b>'+r.n+'</b><i>'+r.d+' · '+Object.keys(r.c).map(k=>r.c[k]+' '+HGRES[k].n).join(' + ')+'</i></div><div class="go">MAKE</div></div>').join('')+'<div class="x">CLOSE (X)</div>';hgCr.style.display='block'}
{const _c=hgCraft;hgCraft=function(r){if(!r||!r.run)return _c.apply(this,arguments);if(!hgCan(r)){toast('NOT ENOUGH MATERIALS');return}if(r.run()===false)return;for(const k in r.c)HGM.mats[k]-=r.c[k];toast('CRAFTED '+r.n);try{snd(420,.12,'triangle',.14)}catch(e){}hgCraftUI()}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();(HGM.traps||[]).forEach(t=>sc.remove(t.m));(HGM.smokes||[]).forEach(t=>sc.remove(t.m));HGM.traps=[];HGM.smokes=[];HGM.armH=0;HGM.armor=null;HGM.lh=null;HGM.sack=null}}
