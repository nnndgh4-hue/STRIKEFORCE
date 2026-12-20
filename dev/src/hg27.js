/* ===== gathering and crafting ===== */
HGIT.bandage={n:'BANDAGE',e:'🩹',t:'food',use:1.5,hp:25,stack:1,w:0};
HGIT.sknife={n:'STONE KNIFE',e:'🔪',t:'melee',dmg:36,rate:.42,rng:2.1,m:'knife',len:.4,w:0};
HGIT.cspear={n:'SHARP SPEAR',e:'🔱',t:'melee',dmg:58,rate:.82,rng:3.6,m:'spear',len:2.0,thrust:1,w:0};
try{hgSharp.sknife=.1;hgSharp.cspear=.06}catch(e){}
{const _m=hgModel;hgModel=function(id,s){if(id!=='bandage')return _m(id,s);const S=s||1,g=new THREE.Group(),r=new THREE.Mesh(new THREE.CylinderGeometry(.07*S,.07*S,.13*S,14),new THREE.MeshStandardMaterial({color:0xf2efe6,roughness:.9}));r.rotation.z=Math.PI/2;g.add(r);const b=new THREE.Mesh(new THREE.CylinderGeometry(.072*S,.072*S,.03*S,14),new THREE.MeshStandardMaterial({color:0xc8403a,roughness:.8}));b.rotation.z=Math.PI/2;g.add(b);return g}}
const HGRES={stick:{n:'STICK',e:'🪵',p:'STICKS'},flint:{n:'FLINT',e:'🪨',p:'FLINT'},vine:{n:'VINE',e:'🌿',p:'VINES'},moss:{n:'MOSS',e:'🍃',p:'MOSS'}};
const HGREC=[
 {k:'bandage',n:'BANDAGE',e:'🩹',d:'STOPS BLEEDING',c:{moss:2,vine:1}},
 {k:'sknife',n:'STONE KNIFE',e:'🔪',d:'A QUICK, WEAK BLADE',c:{stick:1,flint:1}},
 {k:'cspear',n:'SHARP SPEAR',e:'🔱',d:'LONG REACH, GOOD DAMAGE',c:{stick:2,flint:1,vine:1}},
 {k:'fire',n:'CAMPFIRE',e:'🔥',d:'LIGHT AND A PLACE TO GATHER FOR A WHILE',c:{stick:3,flint:1}}];
HGM.mats={stick:0,flint:0,vine:0,moss:0};HGM.nodes=[];HGM.fires=[];
function hgNodesClear(){(HGM.nodeMs||[]).forEach(m=>{try{sc.remove(m);m.geometry.dispose()}catch(e){}});HGM.nodeMs=[];HGM.nodes=[]}
function hgNodesBuild(){hgNodesClear();if(HGM.view)return;const Q=HGM.q?2:1,rnd=Math.random,T=HGM.treeRaw||[],B=HGM.bushRaw||[],Rk=HGM.rockRaw||[];
 const ok=(x,z)=>Math.hypot(x,z)>(HGM.q?30:34)&&Math.abs(x)<HGR-10&&Math.abs(z)<HGR-10&&hgDepth(x,z)<.05&&!hgHit(x,z,.35)&&!(HGM.q&&hgOnLava&&hgOnLava(x,z));
 const out=[],near=(arr,k,n,rmin,rmax,fn)=>{let t=0;for(let c=0;c<n&&t<n*12;t++){const o=arr.length?arr[(rnd()*arr.length)|0]:null;if(!o)break;const a=rnd()*6.283,r=rmin+rnd()*(rmax-rmin),x=o.x+Math.cos(a)*r,z=o.z+Math.sin(a)*r;if(!ok(x,z)||(fn&&!fn(x,z)))continue;out.push({k,x,z,y:hgG(x,z),yaw:rnd()*6.283,n:k==='moss'||k==='stick'?1+((rnd()*2)|0):1});c++}};
 near(T,'stick',HGM.q?330:120,1.2,3,null);near(T,'vine',HGM.q?170:60,.8,2.2,null);near(B,'vine',HGM.q?90:30,.6,1.6,null);
 near(Rk,'flint',26*Q,1.3,2.8,null);
 if(HGM.q){let c=0;for(let t=0;t<900&&c<30;t++){const x=(rnd()-.5)*2*(HGR-14),z=(rnd()-.5)*2*(HGR-14);if(hgH(x,z)>8&&ok(x,z)){out.push({k:'flint',x,z,y:hgG(x,z),yaw:rnd()*6.283,n:1});c++}}}
 const ps=(HGP||[]).filter(p=>p.r>2);if(ps.length){let c=0;for(let t=0;t<600&&c<26*Q;t++){const p=ps[(rnd()*ps.length)|0],a=rnd()*6.283,r=p.r*1.15+.8+rnd()*1.6,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(ok(x,z)){out.push({k:'moss',x,z,y:hgG(x,z),yaw:rnd()*6.283,n:2});c++}}}
 const defs={stick:[new THREE.CylinderGeometry(.035,.045,.95,6),new THREE.MeshStandardMaterial({color:0x6b4a2a,roughness:1})],flint:[new THREE.OctahedronGeometry(.16,0),new THREE.MeshStandardMaterial({color:0x4a4f58,roughness:.6,metalness:.2})],vine:[new THREE.TorusGeometry(.2,.035,6,14),new THREE.MeshStandardMaterial({color:0x3f7a34,roughness:.9})],moss:[hgMossGeo(),new THREE.MeshStandardMaterial({color:hgWorldOn()?0x4a6a24:0x5f9a3a,roughness:1,vertexColors:true})]};
 const M4=new THREE.Matrix4(),Q4=new THREE.Quaternion(),E=new THREE.Euler(),S3=new THREE.Vector3(),P3=new THREE.Vector3();
 for(const k in defs){const L=out.filter(o=>o.k===k);if(!L.length)continue;const im=new THREE.InstancedMesh(defs[k][0],defs[k][1],L.length);im.frustumCulled=false;L.forEach((o,i)=>{o.im=im;o.i=i;if(k==='stick')E.set(Math.PI/2,0,o.yaw),S3.set(1,1,1),P3.set(o.x,o.y+.05,o.z);else if(k==='flint')E.set(rnd(),o.yaw,rnd()),S3.set(1,.55,1),P3.set(o.x,o.y+.08,o.z);else if(k==='vine')E.set(Math.PI/2,0,o.yaw),S3.set(1,1,1),P3.set(o.x,o.y+.04,o.z);else E.set(0,o.yaw,0),S3.set(1.3,.4,1.3),P3.set(o.x,o.y+.05,o.z);Q4.setFromEuler(E);M4.compose(P3,Q4,S3);im.setMatrixAt(i,M4);o.mat=M4.clone()});im.instanceMatrix.needsUpdate=true;sc.add(im);HGM.nodeMs.push(im)}
 out.forEach((o,i)=>o.idx=i);HGM.nodes=out;HGM.botTook=0}
function hgNodeSend(o){try{if(HGM.net&&!HGM.view)hgSend({t:'hg',a:'thn',i:2000+o.idx})}catch(e){}}
function hgNodeTake(o){if(o.gone)return;o.gone=1;const M=new THREE.Matrix4().makeScale(0,0,0);o.im.setMatrixAt(o.i,M);o.im.instanceMatrix.needsUpdate=true}
{const _l=hgLoot;hgLoot=function(){_l.apply(this,arguments);try{HGM.mats={stick:0,flint:0,vine:0,moss:0};hgSeeded(()=>hgNodesBuild());hgFireLightInit()}catch(e){console.error('nodes',e)}}}
HGM.acts.push(dt=>{if(!P.alive||HGM.ph!=='play'||HGM.climb||!HGM.nodes.length)return null;let best=null,bd=2;for(const o of HGM.nodes){if(o.gone)continue;const dx=o.x-P.x,dz=o.z-P.z;if(Math.abs(dx)>bd||Math.abs(dz)>bd)continue;const d=Math.hypot(dx,dz);if(d<bd&&Math.abs(o.y-P.y)<2.4){bd=d;best=o}}
 if(!best)return null;const R=HGRES[best.k];return{t:'GATHER '+R.n,f(){if(best.gone)return;hgNodeTake(best);hgNodeSend(best);HGM.mats[best.k]+=best.n;toast('+'+best.n+' '+(best.n>1?R.p:R.n));try{snd(260,.08,'triangle',.12)}catch(e){}if(HGM.crOpen)hgCraftUI()}}});
/* the crafting panel */
{const st=document.createElement('style');st.textContent='#hgcr{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:70;display:none;width:min(92vw,400px);max-height:84vh;overflow:auto;padding:14px;background:#10141cf2;border:2px solid #f2d98a;border-radius:14px;color:#fff;font-family:Inter,sans-serif}#hgcr h3{margin:0 0 6px;font:900 15px Inter,sans-serif;letter-spacing:.2em;color:#f2d98a}#hgcr .m{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px;font:800 11px Inter,sans-serif;letter-spacing:.08em}#hgcr .m span{padding:4px 8px;background:#1e2633;border-radius:6px}#hgcr .r{display:flex;align-items:center;gap:8px;margin-bottom:7px;padding:8px;background:#1a2230;border-radius:9px;touch-action:manipulation}#hgcr .r b{font:900 12px Inter,sans-serif;letter-spacing:.08em}#hgcr .r i{display:block;font:600 10px Inter,sans-serif;opacity:.75;font-style:normal;margin-top:2px}#hgcr .r .go{margin-left:auto;padding:8px 12px;background:#2f7d3a;border-radius:7px;font:900 11px Inter,sans-serif;letter-spacing:.1em;cursor:pointer;user-select:none}#hgcr .r.no .go{background:#444;opacity:.5;cursor:default}#hgcr .x{margin-top:6px;padding:9px;text-align:center;background:#3a2020;border-radius:8px;font:900 11px Inter,sans-serif;letter-spacing:.14em;cursor:pointer}';document.head.appendChild(st)}
const hgCr=hgDiv('hgcr');
function hgCan(r){for(const k in r.c)if((HGM.mats[k]||0)<r.c[k])return false;return true}
function hgCraftUI(){if(!HGM.crOpen){hgCr.style.display='none';return}const M=HGM.mats;hgCr.innerHTML='<h3>🔨 CRAFTING</h3><div class="m">'+Object.keys(HGRES).map(k=>'<span>'+HGRES[k].e+' '+HGRES[k].p+' '+M[k]+'</span>').join('')+'</div>'+HGREC.map((r,i)=>'<div class="r'+(hgCan(r)?'':' no')+'" data-i="'+i+'"><div style="font-size:22px">'+r.e+'</div><div><b>'+r.n+'</b><i>'+r.d+' · '+Object.keys(r.c).map(k=>r.c[k]+' '+HGRES[k].n).join(' + ')+'</i></div><div class="go">MAKE</div></div>').join('')+'<div class="x">CLOSE (X)</div>';hgCr.style.display='block'}
hgCr.addEventListener('pointerdown',e=>{e.stopPropagation();const g=e.target.closest('.go'),x=e.target.closest('.x');if(x){hgCraftToggle(false);return}if(g){const i=+g.parentNode.dataset.i;hgCraft(HGREC[i])}});
function hgCraftToggle(on){if(on===undefined)on=!HGM.crOpen;if(on&&!(HGM.on&&HGM.map&&P.alive&&HGM.ph==='play'&&!HGM.view))return;HGM.crOpen=on;if(on){try{document.exitPointerLock()}catch(e){}}hgCraftUI()}
function hgCraft(r){if(!hgCan(r)){toast('NOT ENOUGH MATERIALS');return}
 if(r.k==='fire'){const f=hgFwd();let x=P.x+f[0]*1.6,z=P.z+f[1]*1.6;if(hgDepth(x,z)>.05||hgHit(x,z,.4)){toast('NO ROOM FOR A FIRE HERE');return}hgFireMake(x,z,null,1)}
 else{const ok=hgAdd(r.k,1);if(!ok){const f=hgFwd();hgGround(r.k,1,P.x+f[0]*1.2,P.z+f[1]*1.2)}}
 for(const k in r.c)HGM.mats[k]-=r.c[k];toast('CRAFTED '+r.n);try{snd(420,.12,'triangle',.14)}catch(e){}hgCraftUI()}
/* campfires */
function hgFireMake(x,z,u,send){u=u||('f'+Math.random().toString(36).slice(2,8));if(HGM.fires.some(f=>f.u===u))return;const g=new THREE.Group(),y=hgG(x,z),lg=new THREE.MeshStandardMaterial({color:0x4a3220,roughness:1}),fm=new THREE.MeshBasicMaterial({color:0xff8a20,transparent:true,opacity:.9}),fm2=new THREE.MeshBasicMaterial({color:0xffd060,transparent:true,opacity:.9});
 for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,.7,6),lg);l.rotation.z=Math.PI/2;l.rotation.y=i*1.05;l.position.y=.08;g.add(l)}
 const f1=new THREE.Mesh(new THREE.ConeGeometry(.2,.6,7),fm),f2=new THREE.Mesh(new THREE.ConeGeometry(.12,.4,6),fm2);f1.position.y=.4;f2.position.y=.34;g.add(f1,f2);g.position.set(x,y,z);sc.add(g);
 HGM.fires.push({u,x,z,y,m:g,f1,f2,end:HGM.clock+170,ph:Math.random()*6});if(send&&HGM.net&&!HGM.view)try{hgSend({t:'hg',a:'thn',i:3000,x:Math.round(x*100)/100,z:Math.round(z*100)/100,u})}catch(e){}}
/* one pooled light for the nearest campfire, so the light count never changes in play */
function hgFireLightInit(){if(HGM.fl)try{sc.remove(HGM.fl)}catch(e){}HGM.fl=new THREE.PointLight(0xff8a30,0,20,1.6);HGM.fl.position.set(0,-50,0);sc.add(HGM.fl)}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{for(let i=HGM.fires.length-1;i>=0;i--){const f=HGM.fires[i];f.ph+=dt*9;const s=1+.18*Math.sin(f.ph)+.1*Math.sin(f.ph*2.3),left=f.end-HGM.clock;if(left<12)f.m.scale.setScalar(Math.max(.1,left/12));f.f1.scale.set(1,s,1);f.f2.scale.set(1,2-s,1);
  if(left<=0){sc.remove(f.m);HGM.fires.splice(i,1);continue}
  }
  if(HGM.fl){let nf=null,nd=1e9;for(const f of HGM.fires){const d=Math.hypot(cam.position.x-f.x,cam.position.z-f.z);if(d<nd){nd=d;nf=f}}if(nf&&nd<90){HGM.fl.position.set(nf.x,nf.y+1.3,nf.z);HGM.fl.intensity=1.5+.35*Math.sin(nf.ph*1.7)}else{HGM.fl.intensity=0;HGM.fl.position.y=-50}}
  hgBotGather(dt)}catch(e){console.error('fires',e)}}}
/* bots: a few gather and craft, and curious ones walk to a campfire (host only, kept small) */
function hgBotGather(dt){if(HGM.guest||HGM.view||HGM.ph!=='play')return;HGM.bgT=(HGM.bgT||0)-dt;if(HGM.bgT>0)return;HGM.bgT=1.5;
 for(const b of HGM.bots){if(b.dead||b.human||b.park)continue;b.gm=b.gm||{stick:0,flint:0,vine:0,moss:0};
  /* a bot with a bandage kit stops its own bleeding, one with stick and flint makes a stone knife */
  if(b.bleed>0&&b.gm.moss>=2&&b.gm.vine>=1){b.gm.moss-=2;b.gm.vine-=1;b.bleed=0;continue}
  if(!b.wep&&b.gm.stick>=1&&b.gm.flint>=1){b.gm.stick--;b.gm.flint--;b.wep='sknife';try{hgBotSay(b,'loot')}catch(e){}continue}
  const need=b.bleed>0?(b.gm.moss<2?'moss':'vine'):(!b.wep?(b.gm.stick<1?'stick':'flint'):null);
  if(need&&(b.gmN||0)<4&&HGM.botTook<12){let best=null,bd=16;for(const o of HGM.nodes){if(o.gone||o.k!==need)continue;const d=Math.hypot(o.x-b.x,o.z-b.z);if(d<bd){bd=d;best=o}}
   if(best){if(bd<1.6){hgNodeTake(best);hgNodeSend(best);b.gm[best.k]+=best.n;b.gmN=(b.gmN||0)+1;HGM.botTook++;b.goal=null}else if(!b.enemy&&(b.why===''||b.why==='loot'||!b.why)){b.goal=[best.x,best.z];b.why='loot';b.gt=6}}}
  else if(HGM.fires.length&&b.kind!=='hider'&&!b.enemy&&!b.goal&&Math.random()<.12){const f=HGM.fires[(Math.random()*HGM.fires.length)|0];if(Math.hypot(b.x-f.x,b.z-f.z)<32){b.goal=[f.x+(Math.random()-.5)*8,f.z+(Math.random()-.5)*8];b.why='loot';b.gt=8}}}}
addEventListener('keydown',e=>{if(e.code!=='KeyX'||e.repeat||!HGM.on||HGM.typing)return;e.preventDefault();hgCraftToggle()},true);
/* the craft tile in the hotbar */
{const _b=hgBar;hgBar=function(){_b();try{if(!(HGM.on&&HGM.map)||HGM.view)return;const d=document.createElement('div');d.className='s';d.innerHTML='<u>X</u><b>🔨</b><i>CRAFT</i>';d.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hgCraftToggle()});hgH_.appendChild(d)}catch(e){}}}
/* a bandage stops the bleeding */
{const _a=hgApply;hgApply=function(s,it){_a(s,it);try{if(it===HGIT.bandage){const I=hgInj();if(I.bleed){hgInjClear(false);toast('YOU BANDAGED THE WOUND')}else toast('YOU HAD NO BLEEDING')}}catch(e){}}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();HGM.mats={stick:0,flint:0,vine:0,moss:0};HGM.fires.forEach(f=>sc.remove(f.m));HGM.fires=[];HGM.crOpen=0;hgCr.style.display='none'}}
{const _c=hgCleanup;hgCleanup=function(){_c();try{hgNodesClear();if(HGM.fl){sc.remove(HGM.fl);HGM.fl=null}HGM.fires.forEach(f=>sc.remove(f.m));HGM.fires=[];HGM.crOpen=0;hgCr.style.display='none'}catch(e){}}}

/* global: one gather or one campfire is seen by everybody */
function hgNetThn(m){const i=m.i|0;if(i>=3000){if(m.u)hgFireMake(+m.x,+m.z,String(m.u),0);return true}if(i>=2000){const o=HGM.nodes&&HGM.nodes[i-2000];if(o)hgNodeTake(o);return true}return false}
{const _o=hgOnlineMsg;hgOnlineMsg=function(m,spec){if(m&&m.a==='thn'&&(m.i|0)>=2000){hgNetThn(m);if(HGN.mode==='host'&&m.f)hgSend({t:'hg',a:'thn',i:m.i|0,x:m.x,z:m.z,u:m.u});return}return _o(m,spec)}}
{const _h=hgHostMsg;hgHostMsg=function(m){if(m&&m.a==='thn'&&(m.i|0)>=2000){hgNetThn(m);hgSend({t:'hg',a:'thn',i:m.i|0,x:m.x,z:m.z,u:m.u});return}return _h(m)}}

function hgMossGeo(){const g=new THREE.IcosahedronGeometry(.25,4),p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.sin(x*23+z*17)*Math.cos(z*21-x*9),b=Math.sin(x*97+y*61)*Math.sin(z*89+y*43),k=1+.17*a+.07*b;p.setXYZ(i,x*k*1.1,y*k*1.15,z*k*1.1);const v=.65+.3*a+.35*b;c[i*3]=v*1.05;c[i*3+1]=v;c[i*3+2]=v*.8}g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();return g}
