/* =====================================================================
   HUNGER GAMES · stage 2: loot, inventory, weapons you can hold, bows and arrows, berries, food, medicine, climbing, blood
   ===================================================================== */
{const st=document.createElement('style');st.textContent='body.hg #mm,body.hg #br,body.hg #tRel,body.hg #tSw,body.hg #wn,body.hg #am{display:none!important}'
+'#hgh{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:44;display:none;gap:6px;align-items:flex-end;font-family:Inter,sans-serif;max-width:98vw}#hgh .s{position:relative;min-width:58px;padding:5px 6px 4px;background:#0b0f14d8;border:2px solid #4a5568;border-radius:9px;color:#fff;text-align:center;touch-action:manipulation;user-select:none;-webkit-user-select:none;cursor:pointer}#hgh .s.on{border-color:#f2d98a;background:#2a2410e8;transform:translateY(-6px)}#hgh .s b{display:block;font:900 20px Inter,sans-serif;line-height:1.1}#hgh .s i{display:block;font:800 8.5px Inter,sans-serif;letter-spacing:.06em;font-style:normal;opacity:.85}#hgh .s u{position:absolute;left:3px;top:1px;font:800 9px Inter,sans-serif;opacity:.55;text-decoration:none}#hgh .s em{position:absolute;right:4px;top:1px;font:900 11px Inter,sans-serif;font-style:normal;color:#f2d98a}'
+'#hgu{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);width:150px;height:8px;background:#0009;border:1px solid #fff5;border-radius:5px;overflow:hidden;z-index:44;display:none}#hgu i{display:block;height:100%;width:0;background:#f2d98a}'
+'#hgc{position:fixed;left:10px;bottom:90px;width:min(340px,70vw);z-index:43;pointer-events:none;font:700 12px Inter,sans-serif;color:#fff;text-shadow:0 1px 3px #000;display:none}#hgc div{margin-top:3px;background:#0007;padding:2px 7px;border-radius:6px;transition:opacity 1s}#hgcb{position:fixed;right:10px;top:54px;z-index:44;display:none;padding:6px 12px;background:#0b0f14d8;border:1px solid #fff5;border-radius:8px;color:#fff;font:800 11px Inter,sans-serif;letter-spacing:.1em;cursor:pointer;touch-action:manipulation}#hgci{position:fixed;left:10px;bottom:56px;width:min(340px,70vw);z-index:60;display:none;padding:8px;border-radius:8px;border:2px solid #f2d98a;background:#000c;color:#fff;font:700 14px Inter,sans-serif;outline:none}'
+'#hgv{position:fixed;inset:0;z-index:42;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,#0000 45%,#a0101099 100%);transition:opacity .25s}';document.head.appendChild(st)}
const hgH_=hgDiv('hgh'),hgU=hgDiv('hgu','<i></i>'),hgC=hgDiv('hgc'),hgCB=hgDiv('hgcb','CHAT'),hgV=hgDiv('hgv'),hgCI=document.createElement('input');hgCI.id='hgci';hgCI.maxLength=120;hgCI.placeholder='Say something… (Enter to send, Esc to close)';document.body.appendChild(hgCI);
/* ---------- the items ---------- */
const HGIT={
 knife:{n:'KNIFE',e:'🔪',t:'melee',dmg:45,rate:.42,rng:2.2,m:'knife',len:.4,w:5},
 sword:{n:'SWORD',e:'⚔',t:'melee',dmg:72,rate:.62,rng:2.9,m:'sword',len:1.0,w:5},
 axe:{n:'AXE',e:'🪓',t:'melee',dmg:100,rate:.95,rng:2.6,m:'axe',len:.95,w:4},
 hammer:{n:'WAR HAMMER',e:'🔨',t:'melee',dmg:140,rate:1.3,rng:2.7,m:'hammer',len:1.05,w:2},
 spear:{n:'SPEAR',e:'🔱',t:'melee',dmg:72,rate:.8,rng:3.9,m:'spear',len:2.1,w:4,thrust:1},
 trident:{n:'TRIDENT',e:'🔱',t:'melee',dmg:120,rate:.8,rng:4.2,m:null,len:2.1,w:0,thrust:1},
 tknife:{n:'THROWING KNIFE',e:'🗡',t:'throw',dmg:62,rate:.4,m:'tknife',len:.3,stack:1,w:4},
 bow:{n:'BOW',e:'🏹',t:'bow',dmg:125,m:'bow',len:1.05,w:3},
 shield:{n:'SHIELD',e:'🛡',t:'shield',m:'shield',len:.6,w:4},
 bread:{n:'BREAD',e:'🍞',t:'food',use:1.2,hun:38,hp:40,stack:1,w:7},
 apple:{n:'APPLE',e:'🍎',t:'food',use:.9,hun:18,thi:8,hp:20,stack:1,w:5},
 water:{n:'WATER BOTTLE',e:'💧',t:'food',use:1.5,thi:65,stack:1,w:8},
 medkit:{n:'MEDKIT',e:'➕',t:'food',use:2.6,hp:260,stack:1,w:4},
 survkit:{n:'SURVIVAL KIT',e:'🎒',t:'food',use:2.2,hun:25,thi:25,hp:120,stack:1,w:3},
 berry:{n:'RED BERRIES',e:'🍒',t:'food',use:.8,hun:7,hp:8,stack:1,w:0},
 nightlock:{n:'DARK BERRIES',e:'🫐',t:'food',use:.8,hun:7,hp:0,poison:1,stack:1,w:0},
 backpack:{n:'BACKPACK',e:'🎒',t:'pack',w:4}};
const hgGeoC=d=>{const g=hgGeo(Object.assign({u:btoa(String.fromCharCode(...new Uint8Array(d.n*4)))},d));const C=new Uint8Array(hgB64(d.c)),a=new Float32Array(d.n*3);for(let i=0;i<d.n*3;i++)a[i]=C[i]/255;g.setAttribute('color',new THREE.BufferAttribute(a,3));return g};
const HGMAT=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.35});
function hgModel(id,scaleMul){const it=HGIT[id],S=scaleMul||1,g=new THREE.Group(),M=(c,r,m)=>new THREE.MeshStandardMaterial({color:c,roughness:r==null?.7:r,metalness:m||0});
 const add=(geo,mat,x,y,z)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x||0,y||0,z||0);g.add(o);return o};
 if(it.m&&HGI[it.m]){const d=HGI[it.m],geo=hgGeoC(d),mesh=new THREE.Mesh(geo,HGMAT);const h=d.mx[1]-d.mn[1],lg=(it.m==='arrow'?d.mx[2]-d.mn[2]:it.m==='shield'?2:h),s=it.len*S/lg;
  if(it.m==='shield'){mesh.scale.setScalar(s)}else{mesh.scale.setScalar(s);if(it.m==='bow')mesh.position.set(-d.mx[0]*s,0,0);else mesh.position.y=-d.mn[1]*s}g.add(mesh);return g}
 if(id==='trident'){const gold=M(0xc9a64a,.35,.8);add(new THREE.CylinderGeometry(.018,.018,1.9*S,8),gold,0,.95*S,0);[-1,0,1].forEach(k=>{add(new THREE.CylinderGeometry(.012,.012,.42*S,6),gold,k*.12*S,2.1*S,0);add(new THREE.ConeGeometry(.03*S,.12*S,6),gold,k*.12*S,2.37*S,0)});add(new THREE.BoxGeometry(.28*S,.025*S,.025*S),gold,0,1.9*S,0);return g}
 if(id==='bread'){const o=add(new THREE.SphereGeometry(.14*S,12,8),M(0xb9803a,.9),0,.08*S,0);o.scale.set(1.5,.7,.8);return g}
 if(id==='water'){add(new THREE.CylinderGeometry(.045*S,.045*S,.2*S,12),new THREE.MeshStandardMaterial({color:0x8fd0ff,transparent:true,opacity:.75,roughness:.1}),0,.1*S,0);add(new THREE.CylinderGeometry(.02*S,.025*S,.05*S,8),M(0x2a6ea8),0,.225*S,0);return g}
 if(id==='medkit'){add(new THREE.BoxGeometry(.28*S,.18*S,.1*S),M(0xeeeeee,.5),0,.09*S,0);add(new THREE.BoxGeometry(.16*S,.05*S,.105*S),M(0xd02020),0,.09*S,0);add(new THREE.BoxGeometry(.05*S,.14*S,.105*S),M(0xd02020),0,.09*S,0);return g}
 if(id==='survkit'){add(new THREE.BoxGeometry(.3*S,.18*S,.18*S),M(0x56603a,.9),0,.09*S,0);add(new THREE.BoxGeometry(.32*S,.03*S,.06*S),M(0x2c3220),0,.1*S,0);return g}
 if(id==='backpack'){add(new THREE.BoxGeometry(.3*S,.4*S,.16*S),M(0x6a5a2e,.9),0,.2*S,0);add(new THREE.BoxGeometry(.24*S,.14*S,.06*S),M(0x4a3e1e,.9),0,.12*S,.1*S);add(new THREE.BoxGeometry(.3*S,.03*S,.17*S),M(0x2a2412),0,.36*S,0);return g}
 if(id==='berry'||id==='nightlock'){const c=id==='berry'?0xc8202a:0x2a1038;for(let i=0;i<5;i++)add(new THREE.SphereGeometry(.035*S,8,6),M(c,.3),(i%3-1)*.05*S,.04*S,(i>>1)*.05*S-.03*S);return g}
 if(id==='apple'){const d=HGI.apple,mesh=new THREE.Mesh(hgGeoC(d),HGMAT),s=.17*S/.19;mesh.scale.setScalar(s);g.add(mesh);return g}
 return g}
/* ---------- the inventory ---------- */
Object.assign(HGM,{inv:[],cap:5,sel:-1,arrows:0,gi:[],proj:[],ptc:[],dec:[],bush:[],climb:null,atk:0,atkT:0,useT:0,draw:0,cool:0,hit:0,block:0,hold:null,barDirty:1,chat:[],tl:[]});
const hgHas=id=>HGM.inv.findIndex(s=>s.id===id);
function hgAdd(id,n,force,arr){n=n||1;const it=HGIT[id];
 if(id==='backpack'){if(HGM.cap>5){toast('YOU ALREADY HAVE A BACKPACK');return false}HGM.cap=9;toast('BACKPACK: 9 SLOTS');HGM.barDirty=1;return true}
 if(id==='bow'){const add=arr==null?25:arr;if(hgHas('bow')>=0){HGM.arrows+=add;toast('+'+add+' ARROWS');hgBarDirty();return true}HGM.arrows+=add;n=1;HGM.bowAdd=add}
 const i=it.stack?hgHas(id):-1;if(i>=0){HGM.inv[i].n+=n}else{if(HGM.inv.length>=HGM.cap&&!force){if(id==='bow')HGM.arrows-=HGM.bowAdd;toast('INVENTORY FULL');return false}HGM.inv.push({id,n})}
 hgBarDirty();return true}
function hgBarDirty(){HGM.barDirty=1}
function hgBar(){HGM.barDirty=0;hgH_.innerHTML='';HGM.inv.forEach((s,i)=>{const it=HGIT[s.id],d=document.createElement('div');d.className='s'+(i===HGM.sel?' on':'');d.innerHTML='<u>'+(i+1)+'</u><b>'+it.e+'</b><i>'+it.n+'</i>'+(s.n>1?'<em>x'+s.n+'</em>':(s.id==='bow'?'<em>'+HGM.arrows+'</em>':''));d.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hgSelect(i===HGM.sel?-1:i)});hgH_.appendChild(d)})}
function hgSelect(i){if(i>=HGM.inv.length)return;if(i===HGM.sel)return;HGM.sel=i;HGM.draw=0;HGM.useT=0;HGM.atk=0;HGM.block=0;hgSetHeld();hgBarDirty();try{snd(500,.04,'square',.08)}catch(e){}}
function hgSetHeld(){const G=hgArms();['R','L'].forEach(k=>{const E=G[k].E;if(E.item){E.remove(E.item);E.item=null}});const s=HGM.sel>=0?HGM.inv[HGM.sel]:null;HGM.hold=s?s.id:null;if(!s)return;const it=HGIT[s.id],m=hgModel(s.id,1);
 const hand=it.t==='shield'?G.L.E:G.R.E;m.traverse(o=>{if(o.isMesh){o.renderOrder=41;o.frustumCulled=false}});
 const w=new THREE.Group();w.add(m);
 if(it.t==='shield'){w.rotation.x=Math.PI/2;w.position.set(.05,-.12,0)}else if(it.t==='bow'){w.rotation.set(-Math.PI/2,0,Math.PI/2);w.position.set(0,-.28,.0)}else if(it.t==='melee'||it.t==='throw'){w.rotation.x=-Math.PI/2+(it.thrust?.5:.1);w.position.set(0,-.28,0)}else{w.rotation.x=-.3;w.position.set(0,-.3,0)}
 hand.add(w);hand.item=w}
/* a one-key way to cycle: wheel, and keys 1-9 */
addEventListener('keydown',e=>{if(!HGM.on||HGM.kitOn||e.__hgk||document.activeElement===hgCI)return;if(e.code.startsWith('Digit')){const n=+e.code.slice(5);if(n>=1&&n<=9){e.stopImmediatePropagation();hgSelect(n-1===HGM.sel?-1:n-1)}}if(e.code==='KeyT'||e.code==='Enter'){e.preventDefault();e.stopImmediatePropagation();hgChatOpen()}if(e.code==='KeyQ'&&HGM.sel>=0&&HGM.ph==='play'){e.stopImmediatePropagation();hgDropItem()}},true);
addEventListener('wheel',e=>{if(!HGM.on||!HGM.inv.length)return;const d=e.deltaY>0?1:-1;let n=HGM.sel+d;if(n>=HGM.inv.length)n=-1;if(n<-1)n=HGM.inv.length-1;hgSelect(n)},{passive:true});
function hgDropOld(){const s=HGM.inv[HGM.sel];if(!s)return;const id=s.id;let n=1;if(id==='bow'){HGM.arrows=0}if(--s.n<=0||!HGIT[id].stack){HGM.inv.splice(HGM.sel,1);HGM.sel=-1;hgSetHeld()}hgGround(id,n,P.x-Math.sin(P.yaw)*1.4,P.z-Math.cos(P.yaw)*1.4,null);hgBarDirty()}
/* ---------- things lying on the ground ---------- */
const hgGlow=new THREE.MeshBasicMaterial({color:0xf2d98a,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide});
function hgGround(id,n,x,z,y,mesh,noGlow){const it=HGIT[id]||{n:'ARROW'},m=mesh||hgModel(id,1.5),yy=y==null?hgG(x,z):y,g=new THREE.Group();g.add(m);const rec={id,n,m:g,x,z,y:yy,spin:Math.random()*6,flat:!!mesh,phase:Math.random()*6};
 g.position.set(x,yy+(mesh?0:.45),z);if(!mesh){m.rotation.z=(it.t==='melee'||it.t==='bow'||it.t==='throw')?1.35:0}
 if(!noGlow&&!mesh){const r=new THREE.Mesh(new THREE.RingGeometry(.28,.5,24),hgGlow);r.rotation.x=-Math.PI/2;r.position.set(x,yy+.04,z);sc.add(r);rec.ring=r}
 sc.add(g);HGM.gi.push(rec);return rec}
function hgGiRemove(r){sc.remove(r.m);if(r.ring)sc.remove(r.ring);const i=HGM.gi.indexOf(r);if(i>=0)HGM.gi.splice(i,1)}
function hgLoot(){HGM.gi.forEach(r=>{sc.remove(r.m);if(r.ring)sc.remove(r.ring)});HGM.gi=[];const bag=[];const add=(id,c)=>{for(let i=0;i<c;i++)bag.push(id)};
 const J=n=>Math.max(0,n+((Math.random()*3)|0)-1)*(HGM.q?2:1);add('bow',J(2));add('sword',J(3));add('axe',J(3));add('spear',J(3));add('hammer',J(2));add('knife',J(4));add('tknife',J(3));add('shield',J(4));add('medkit',J(4));add('water',J(7));add('bread',J(6));add('apple',J(5));add('survkit',J(4));add('backpack',J(4));
 for(let i=bag.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[bag[i],bag[j]]=[bag[j],bag[i]]}
 const placed=[];let tries=0;for(const id of bag){let x,z,ok=0;for(let k=0;k<60&&!ok;k++){const a=Math.random()*6.283,out=Math.random()<.55,r=out?(HGM.q?16+Math.random()*52:10.8+Math.random()*21):(HGM.q?2+Math.random()*8:1.8+Math.random()*5.9);x=Math.cos(a)*r;z=Math.sin(a)*r;ok=!hgHit(x,z,.7)&&hgOnPlat(x,z)<0&&(Math.abs(r-HGPR)>3.2||!out)&&placed.every(p=>Math.hypot(p[0]-x,p[1]-z)>1.4)}if(!ok)continue;placed.push([x,z]);hgGround(id,id==='tknife'?5:1,x,z)}
 for(const c of HGM.caves){const pool=['water','bread','apple','medkit','survkit','knife','tknife','water','bread'];for(let i=0;i<3;i++){const p=c.W((i%2?1:-1)*1.3,-4.6+i*3.4);hgGround(pool[(Math.random()*pool.length)|0],1,p[0],p[1])}}
 for(const c of HGM.cabins){const pool=['water','bread','apple','survkit','knife','sword','spear','axe','tknife','backpack','medkit'];for(let i=0;i<4;i++){const p=c.W(-1.9+i*1.3,-1.2+(i%2)*1.2);hgGround(pool[(Math.random()*pool.length)|0],1,p[0],p[1])}}}
function hgLootUpd(dt,t){for(const r of HGM.gi){if(r.flat)continue;r.m.rotation.y=r.spin+t*.9;r.m.position.y=r.y+.45+Math.sin(t*2+r.phase)*.06}}
/* ---------- blood ---------- */
let hgBT=null;function hgBloodTex(){if(hgBT)return hgBT;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');for(let i=0;i<26;i++){const a=Math.random()*6.283,r=Math.random()*44,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r,s=3+Math.random()*(20-r*.2),gr=g.createRadialGradient(x,y,0,x,y,s);gr.addColorStop(0,'rgba(110,4,6,.95)');gr.addColorStop(.75,'rgba(70,2,4,.85)');gr.addColorStop(1,'rgba(60,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,s,0,6.283);g.fill()}for(let i=0;i<14;i++){const a=Math.random()*6.283,l=20+Math.random()*40;g.strokeStyle='rgba(90,3,5,.8)';g.lineWidth=1+Math.random()*2.5;g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.cos(a)*l,64+Math.sin(a)*l);g.stroke()}hgBT=new THREE.CanvasTexture(c);return hgBT}
const hgPG=new THREE.SphereGeometry(.03,5,4),hgPM2=new THREE.MeshBasicMaterial({color:0x8a0606});
function hgDecal(x,z,size,life){if(HGM.dec.length>70){const o=HGM.dec.shift();sc.remove(o.m)}const m=new THREE.Mesh(new THREE.PlaneGeometry(size,size),new THREE.MeshBasicMaterial({map:hgBloodTex(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,opacity:.9}));m.rotation.x=-Math.PI/2;m.rotation.z=Math.random()*6.283;m.position.set(x,hgG(x,z)+.035,z);sc.add(m);HGM.dec.push({m,t:life||90})}
function hgBlood(x,y,z,dx,dz,amt,pool){amt=amt||12;for(let i=0;i<amt&&HGM.ptc.length<150;i++){const m=new THREE.Mesh(hgPG,hgPM2);m.position.set(x,y,z);const sp=1.2+Math.random()*3.8;m.scale.setScalar(.6+Math.random()*1.4);sc.add(m);HGM.ptc.push({m,vx:dx*sp*.6+(Math.random()-.5)*2.4,vy:1+Math.random()*3.2,vz:dz*sp*.6+(Math.random()-.5)*2.4,t:1.6})}
 const n=pool?3:1;for(let i=0;i<n;i++)hgDecal(x+(Math.random()-.5)*1.6*(pool?2:1),z+(Math.random()-.5)*1.6*(pool?2:1),pool?1.4+Math.random()*1.5:.5+Math.random()*.7,pool?150:70)}
function hgPtcUpd(dt){for(let i=HGM.ptc.length-1;i>=0;i--){const p=HGM.ptc[i];p.vy-=11*dt;p.m.position.x+=p.vx*dt;p.m.position.y+=p.vy*dt;p.m.position.z+=p.vz*dt;const g=hgG(p.m.position.x,p.m.position.z);p.t-=dt;if(p.m.position.y<=g+.02||p.t<=0){if(p.m.position.y<=g+.05&&Math.random()<.2)hgDecal(p.m.position.x,p.m.position.z,.22+Math.random()*.3,60);sc.remove(p.m);HGM.ptc.splice(i,1)}}
 for(let i=HGM.dec.length-1;i>=0;i--){const d=HGM.dec[i];d.t-=dt;if(d.t<4)d.m.material.opacity=Math.max(0,d.t/4*.9);if(d.t<=0){sc.remove(d.m);HGM.dec.splice(i,1)}}}
/* ---------- tributes get hurt and fall ---------- */
function hgCannon(){try{snd(62,1.3,'sawtooth',.5);snd(40,1.6,'sine',.6);setTimeout(()=>{snd(80,.5,'square',.22);snd(55,1,'sine',.3)},120);setTimeout(()=>{snd(50,1.2,'sine',.15)},900)}catch(e){}}
function hgHurtBot(b,dmg,dx,dz,why){if(b.dead)return;b.hp-=dmg;b.flinch=.3;const h=b.y+1.1;hgBlood(b.x,h,b.z,dx,dz,Math.min(34,8+dmg/6));b.x+=dx*.35;b.z+=dz*.35;b.idle=0;b.goal=[b.x+dx*30,b.z+dz*30];b.why='flee';b.gt=7;try{snd(180+Math.random()*60,.1,'sawtooth',.12)}catch(e){}
 if(b.hp<=0){b.dead=true;b.fall=0;b.sp=0;b.drink=0;hgBlood(b.x,b.y+.6,b.z,dx,dz,40,true);hgCannon();HGM.fallen=(HGM.fallen||[]);HGM.fallen.push({n:b.name,dist:b.dist,skinC:b.skinC,hairC:b.hairC});toast('A CANNON SOUNDS — '+b.name+' (DISTRICT '+b.dist+') HAS FALLEN');hgChatLog('',b.name+' HAS FALLEN',1)}}
function hgFallAnim(b,dt){b.fall=Math.min(1,(b.fall||0)+dt*1.8);const e=b.fall*b.fall*(3-2*b.fall);b.g.rotation.order='YXZ';b.g.rotation.y=b.yaw;b.g.rotation.x=-1.5*e;b.g.position.set(b.x,b.y+.2*e,b.z);b.lL.rotation.x=b.lR.rotation.x=0;b.aL.rotation.z=.3*e;b.aR.rotation.z=-.3*e}
/* ---------- fighting ---------- */
const hgFwd=()=>[-Math.sin(P.yaw),-Math.cos(P.yaw)];
function hgMelee(it){const f=hgFwd();let hit=0;for(const b of HGM.bots){if(b.dead)continue;const dx=b.x-P.x,dz=b.z-P.z,d=Math.hypot(dx,dz);if(d>it.rng+.35||d<.01)continue;if((dx*f[0]+dz*f[1])/d<.55)continue;if(Math.abs((b.y+.9)-(P.y+1.5))>2.4)continue;hgHurtBot(b,it.dmg*(.9+Math.random()*.2),dx/d,dz/d);hit++;HGM.hit=.15}
 try{snd(hit?150:700,.1,hit?'sawtooth':'triangle',hit?.2:.08)}catch(e){}return hit}
function hgShoot(kind,power){const d=new THREE.Vector3();cam.getWorldDirection(d);const it=kind==='arrow'?HGIT.bow:HGIT.tknife;const m=kind==='arrow'?hgArrowMesh():hgModel('tknife',1);m.traverse(o=>{if(o.isMesh)o.frustumCulled=false});const sp=kind==='arrow'?18+power*44:26;
 const p={m,kind,dmg:kind==='arrow'?it.dmg*(.35+.65*power):it.dmg,v:d.clone().multiplyScalar(sp),t:0};m.position.copy(cam.position).addScaledVector(d,.7);m.position.y-=.12;sc.add(m);HGM.proj.push(p);try{snd(kind==='arrow'?320:600,.12,'triangle',.14)}catch(e){}}
let hgAM=null;function hgArrowMesh(){const g=new THREE.Group(),m=new THREE.Mesh(hgGeoC(HGI.arrow),HGMAT),d=HGI.arrow,s=.75/(d.mx[2]-d.mn[2]);m.scale.setScalar(s);m.position.z=-d.mn[2]*s;g.add(m);return g}
function hgOrient(m,v){const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),v.clone().normalize());m.quaternion.copy(q)}
function hgProjUpd(dt){for(let i=HGM.proj.length-1;i>=0;i--){const p=HGM.proj[i],pos=p.m.position;p.t+=dt;let done=0;const steps=3,h=dt/steps;
  for(let s=0;s<steps&&!done;s++){p.v.y-=(p.kind==='arrow'?9.5:14)*h;pos.x+=p.v.x*h;pos.y+=p.v.y*h;pos.z+=p.v.z*h;
   for(const b of HGM.bots){if(b.dead)continue;const dx=pos.x-b.x,dz=pos.z-b.z;if(dx*dx+dz*dz<.2&&pos.y>b.y&&pos.y<b.y+1.85){const l=Math.hypot(p.v.x,p.v.z)||1;hgHurtBot(b,p.dmg,p.v.x/l,p.v.z/l);HGM.hit=.15;done=2;break}}
   if(done)break;const g=hgG(pos.x,pos.z);if(pos.y<=g+.03){pos.y=g+.03;done=1;break}
   if(pos.y<5.5&&hgHit(pos.x,pos.z,.05)){done=1;break}
   if(Math.abs(pos.x)>HGR||Math.abs(pos.z)>HGR){done=3;break}}
  if(p.kind==='arrow'&&!done)hgOrient(p.m,p.v);else if(!done){p.m.rotation.x+=dt*18}
  if(done){HGM.proj.splice(i,1);if(done===3){sc.remove(p.m);continue}
   if(done===2){const g=hgG(pos.x,pos.z);pos.y=g+.03;pos.x+=(Math.random()-.5)*1.2;pos.z+=(Math.random()-.5)*1.2;pos.y=hgG(pos.x,pos.z)+.03}
   if(p.kind==='arrow')p.m.rotation.set(.12,Math.random()*6.28,0);else{p.m.rotation.set(0,Math.random()*6.28,Math.PI/2)}
   const rec={id:p.kind==='arrow'?'arrow':'tknife',n:1,m:p.m,x:pos.x,z:pos.z,y:pos.y,flat:true,phase:0};HGM.gi.push(rec);try{snd(900,.05,'square',.08)}catch(e){}}}}
/* ---------- using and holding things, every frame ---------- */
function hgHeldUpd(dt){const G=hgArms();HGM.cool=Math.max(0,HGM.cool-dt);HGM.hit=Math.max(0,HGM.hit-dt);const s=HGM.sel>=0?HGM.inv[HGM.sel]:null,it=s?HGIT[s.id]:null,down=!!mb[0]&&!HGM.typing&&P.alive&&HGM.ph==='play'&&!HGM.climb;
 HGM.block=(it&&it.t==='shield'&&!!mb[2])?1:0;
 if(HGM.atkT>0){HGM.atkT-=dt;const k=1-HGM.atkT/HGM.atkD;if(!HGM.atkHit&&k>.4){HGM.atkHit=1;hgMelee(HGM.atkIt)}if(HGM.atkT<=0)HGM.atkT=0}
 if(it&&it.t==='melee'||it&&it.t==='throw'){if(down&&HGM.cool<=0&&HGM.atkT<=0){HGM.cool=it.rate;HGM.atkT=HGM.atkD=Math.min(.5,it.rate*.8);HGM.atkHit=it.t==='throw';HGM.atkIt=it;if(it.t==='throw'){setTimeout(()=>{if(s.n>0){hgShoot('tknife',1);s.n--;if(s.n<=0){const i=HGM.inv.indexOf(s);HGM.inv.splice(i,1);HGM.sel=-1;hgSetHeld()}hgBarDirty()}},150)}}}
 else if(it&&it.t==='bow'){if(down&&HGM.arrows>0&&HGM.cool<=0){HGM.draw=Math.min(1,HGM.draw+dt/.85);HGM.drawing=1}else if(HGM.drawing&&!down){if(HGM.draw>.15&&HGM.arrows>0){hgShoot('arrow',HGM.draw);HGM.arrows--;HGM.cool=.35;hgBarDirty()}HGM.draw=0;HGM.drawing=0}else if(!down){HGM.draw=0;HGM.drawing=0}if(down&&HGM.arrows<=0&&HGM.cool<=0){toast('NO ARROWS');HGM.cool=1}}
 else if(it&&it.t==='food'){if(down){HGM.useT+=dt;if(HGM.useT>=it.use){HGM.useT=0;hgApply(s,it)}}else HGM.useT=0}
 else HGM.useT=0,HGM.draw=0;
 hgU.style.display=(HGM.useT>0||HGM.draw>0)?'block':'none';hgU.firstChild.style.width=(it&&it.t==='food'?HGM.useT/it.use:HGM.draw)*100+'%';
 /* arm poses over the walking swing */
 const R=G.R,L=G.L,t=it?it.t:'';
 if(t==='melee'||t==='throw'){const k=HGM.atkT>0?1-HGM.atkT/HGM.atkD:0;if(it.thrust){R.rotation.x=.55-.15*Math.sin(Math.PI*k)*0-(k<.5?k*.6:(1-k)*.6)*1;R.position.z=-.2-Math.sin(Math.PI*k)*.55;R.E.rotation.x=.95-.3*Math.sin(Math.PI*k)}else{R.rotation.x=.3-Math.sin(k*Math.PI)*1.0+(k>.5?(k-.5)*2.2:0)-k*.2;R.E.rotation.x=.95+Math.sin(k*Math.PI)*.2;R.rotation.z=-.1-Math.sin(k*Math.PI)*.1}}
 else if(t==='bow'){R.rotation.x=.55+(.1);R.E.rotation.x=.95;R.position.z=-.2+HGM.draw*.05;L.rotation.x=.4;L.E.rotation.x=1.15-HGM.draw*.1;L.position.z=-.2-.2*HGM.draw;L.position.x=-.27+.12}
 else if(t==='shield'){const b=HGM.block;L.rotation.x=.5+b*.5;L.E.rotation.x=.9+b*.3;L.position.x=-.27+b*.2;L.position.y=-.2+b*.12}
 else if(t==='food'){const k=it.use?HGM.useT/it.use:0;R.rotation.x=.55+k*.9;R.E.rotation.x=.95+k*1.0;R.position.y=-.2+k*.28}
 if(t!=='bow'){L.position.x=-.27;if(t!=='shield')L.position.y=L.position.y}
 if(t!=='food'&&R.position.y>-.19&&t!=='shield')R.position.y=-.2}
function hgApply(s,it){const o=[];if(it.poison){if(P.hp<100){P.hp=0;HGM.cod='YOU ATE POISONOUS BERRIES';try{snd(100,.8,'sawtooth',.3)}catch(e){}hgFall()}else{HGM.poison=P.hp-100;toast('THOSE BERRIES WERE POISONED!');HGM.pT=3}}
 else{if(it.hun)HGM.hun=Math.min(100,HGM.hun+it.hun);if(it.thi)HGM.thi=Math.min(100,HGM.thi+it.thi);if(it.hp)P.hp=Math.min(500,P.hp+it.hp);try{snd(it.hp>100?640:420,.14,'sine',.15)}catch(e){}}
 if(--s.n<=0){const i=HGM.inv.indexOf(s);HGM.inv.splice(i,1);HGM.sel=-1;hgSetHeld()}hgBarDirty()}
function hgPoisonUpd(dt){if(HGM.pT>0&&HGM.poison>0){const d=Math.min(HGM.poison,HGM.poison/HGM.pT*dt*1.2);P.hp-=d;HGM.poison-=d;HGM.pT-=dt;hgV.style.opacity=.8;hgV.style.background='radial-gradient(ellipse at center,#0000 35%,#24a01899 100%)'}else{HGM.pT=0;if(!HGM.hurtV){hgV.style.opacity=0}}}
/* ---------- berries and climbable trees ---------- */
function hgBerryBushes(){HGM.bush.forEach(b=>{if(b.m){sc.remove(b.m)}});const list=HGM.bushRaw||[];HGM.bush=[];const gs=new THREE.SphereGeometry(.042,7,5),mR=new THREE.MeshStandardMaterial({color:0xd0202c,roughness:.3}),mN=new THREE.MeshStandardMaterial({color:0x2d1240,roughness:.3});const ins={r:[],n:[]};
 for(const b of list){if(Math.random()>.2)continue;const poison=Math.random()<.42,off=[];const k=7+((Math.random()*4)|0);for(let i=0;i<k;i++){const a=Math.random()*6.283,rr=.2+Math.random()*.55;{const q=b.s*(.25+rr*.14);off.push([Math.cos(a)*q,.1*b.s+Math.random()*.14*b.s,Math.sin(a)*q])}}const rec={x:b.x,z:b.z,y:b.y,poison,got:0,idx:[],pos:[],list:poison?ins.n:ins.r};off.forEach(o=>{rec.idx.push(rec.list.length);const pp=[b.x+o[0],hgH(b.x,b.z)+o[1],b.z+o[2]];rec.pos.push(pp);rec.list.push(pp)});HGM.bush.push(rec)}
 const mk=(arr,mat)=>{const im=new THREE.InstancedMesh(gs,mat,Math.max(1,arr.length)),m4=new THREE.Matrix4();arr.forEach((p,i)=>{m4.makeTranslation(p[0],p[1],p[2]);im.setMatrixAt(i,m4)});im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;sc.add(im);return im};HGM.imR=mk(ins.r,mR);HGM.imN=mk(ins.n,mN);HGM.bush.forEach(b=>{b.im=b.poison?HGM.imN:HGM.imR})}
function hgBerryHide(b){const m4=new THREE.Matrix4().makeScale(0,0,0);b.idx.forEach(i=>b.im.setMatrixAt(i,m4));b.im.instanceMatrix.needsUpdate=true}
function hgBerryShow(b){const m4=new THREE.Matrix4();b.idx.forEach((i,k)=>{m4.makeTranslation(b.pos[k][0],b.pos[k][1],b.pos[k][2]);b.im.setMatrixAt(i,m4)});b.im.instanceMatrix.needsUpdate=true;b.got=0}
function hgPegs(){return;if(HGM.pegIM)sc.remove(HGM.pegIM);const T=HGM.treeRaw||[];HGM.clm=[];const pts=[];for(const t of T){if(Math.random()>.06)continue;HGM.clm.push(t);for(let i=0;i<5;i++){const a=i*1.9+t.yaw;pts.push([t.x+Math.cos(a)*(t.r*.9),hgH(t.x,t.z)+.9+i*.85,t.z+Math.sin(a)*(t.r*.9),a])}}
 const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.07,.07),new THREE.MeshStandardMaterial({color:0xe0c070,roughness:.8}),Math.max(1,pts.length)),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),sc1=new THREE.Vector3(1,1,1);pts.forEach((p,i)=>{q.setFromAxisAngle(up,-p[3]);m4.compose(new THREE.Vector3(p[0],p[1],p[2]),q,sc1);im.setMatrixAt(i,m4)});im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;sc.add(im);HGM.pegIM=im}
/* ---------- the interact prompts ---------- */
HGM.acts.length=0;
HGM.acts.push(dt=>{if(0)return{t:'CLIMB DOWN',f(){const c=HGM.climb;HGM.climb=null;P.x=c.x+Math.sin(P.yaw)*(c.r+1.1);P.z=c.z+Math.cos(P.yaw)*(c.r+1.1);P.y=hgG(P.x,P.z);P.vy=0}};return null});
HGM.acts.push(dt=>{if(HGM.climb)return null;let best=null,bd=2.6;for(const r of HGM.gi){const d=Math.hypot(r.x-P.x,r.z-P.z);if(d<bd&&Math.abs(r.y-P.y)<3.2){bd=d;best=r}}if(!best)return null;const nm=best.id==='arrow'?'ARROW':HGIT[best.id].n;return{t:'PICK UP '+nm,f(){if(best.id==='arrow'){HGM.arrows++;hgBarDirty()}else if(!hgAdd(best.id,best.n,false,best.arrs))return;hgGiRemove(best);try{snd(700,.06,'sine',.12)}catch(e){}}}});
HGM.acts.push(dt=>{let best=null,bd=2.3;for(const b of HGM.bush){if(b.got)continue;const d=Math.hypot(b.x-P.x,b.z-P.z);if(d<bd){bd=d;best=b}}if(!best)return null;return{t:'PICK BERRIES',f(){if(!hgAdd(best.poison?'nightlock':'berry',3))return;best.got=1;best.gotAt=HGM.clock;best.regrow=480*(1+Math.random());hgBerryHide(best);try{snd(520,.05,'sine',.1)}catch(e){}}}});
HGM.acts.push(dt=>{if(1||HGM.climb||!HGM.clm)return null;let best=null,bd=2.4;for(const t of HGM.clm){const d=Math.hypot(t.x-P.x,t.z-P.z)-t.r;if(d<bd){bd=d;best=t}}if(!best)return null;return{t:'CLIMB TREE',f(){HGM.climb=best;try{snd(300,.1,'triangle',.12)}catch(e){}}}});
/* ---------- chat that works with nobody else around ---------- */
function hgChatLog(who,txt,sys,pl){const d=document.createElement('div');if(pl&&who){const n=document.createElement('b');n.textContent='\u2605 '+who;n.style.color='#ffd86a';d.appendChild(n);d.appendChild(document.createTextNode(': '+txt))}else d.textContent=(who?who+': ':'')+txt;if(sys)d.style.color='#f2d98a';hgC.appendChild(d);while(hgC.children.length>7)hgC.removeChild(hgC.firstChild);setTimeout(()=>{d.style.opacity=0},12000);setTimeout(()=>{if(d.parentNode)d.parentNode.removeChild(d)},13200);HGM.chat.push({who,txt});if(HGM.chat.length>60)HGM.chat.shift()}
function hgChatOpen(){if(!HGM.on||HGM.typing)return;try{for(const k in keys)keys[k]=0;mb[0]=mb[1]=mb[2]=0}catch(e){}HGM.eHeld=0;hgCI.style.display='block';hgCI.value='';HGM.typing=1;HGM.chatT=performance.now();setTimeout(()=>hgCI.focus(),30)}
function hgChatClose(relock){hgCI.value='';hgCI.style.display='none';HGM.typing=0;hgCI.blur();if(relock!==false&&!TOUCH&&HGM.on){try{lock()}catch(e){}}}
document.addEventListener('pointerlockchange',()=>{if(HGM.typing&&document.pointerLockElement!==R.domElement)hgChatClose(false)});
hgCI.addEventListener('blur',()=>{if(HGM.typing&&performance.now()-(HGM.chatT||0)>400)hgChatClose(false)});
hgCB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hgChatOpen()});
hgCI.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){const t=hgCI.value.trim();if(t){hgChatLog('YOU',t,0,1);try{if(HGM.onChat)HGM.onChat(t)}catch(er){}}hgChatClose()}else if(e.key==='Escape')hgChatClose()},true);hgCI.addEventListener('keyup',e=>e.stopPropagation(),true);
/* ---------- every frame of stage 2 ---------- */
let hgT2=0;function hgS2(dt){hgT2+=dt;
 if(HGM.climb){const c=HGM.climb;P.x=c.x+Math.sin(P.yaw)*.05;P.z=c.z;P.y=hgH(c.x,c.z)+5.6;P.vx=P.vz=P.vy=0}
 hgDropUpd(dt);hgLootUpd(dt,hgT2);hgProjUpd(dt);hgPtcUpd(dt);hgHeldUpd(dt);hgPoisonUpd(dt);if(HGM.barDirty)hgBar();
 if(HGM.hit>0){hgV.style.opacity=0}
 for(const b of HGM.bots){if(b.flinch>0)b.flinch-=dt}
 for(const b of HGM.bush)if(b.got&&HGM.clock-b.gotAt>b.regrow)hgBerryShow(b)}

function hgS2Reset(){hgS2Clear();HGM.inv=[];HGM.cap=5;HGM.sel=-1;HGM.arrows=0;HGM.poison=0;HGM.pT=0;HGM.climb=null;HGM.hold=null;HGM.cod='';HGM.fallen=[];HGM.atkT=0;HGM.useT=0;HGM.draw=0;HGM.typing=0;hgC.innerHTML='';hgBerryBushes();hgLoot();hgBar();HGM.fq=[];HGM.nightPrev=0;HGM.fs=0;HGM.admShow()}
function hgS2Clear(){HGM.gi.forEach(r=>{sc.remove(r.m);if(r.ring)sc.remove(r.ring)});HGM.gi=[];HGM.proj.forEach(p=>sc.remove(p.m));HGM.proj=[];HGM.ptc.forEach(p=>sc.remove(p.m));HGM.ptc=[];HGM.dec.forEach(d=>sc.remove(d.m));HGM.dec=[];[HGM.imR,HGM.imN,HGM.pegIM].forEach(o=>{if(o)sc.remove(o)});HGM.imR=HGM.imN=HGM.pegIM=null;HGM.bush=[];hgH_.innerHTML='';(HGM.drops||[]).forEach(d=>sc.remove(d.g));HGM.drops=[];try{[hgF,hgR,hgL,hgAB,hgAP].forEach(e=>e.style.display='none')}catch(e){}}
