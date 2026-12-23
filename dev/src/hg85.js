/* ===== CHAT B: hg85 = soldiers that move like soldiers, and the warehouse rules =====
   - turning takes time and the feet step round instead of the body spinning on the spot
   - a tactical walk: knees bent, weight low, chest over the gun; deeper, forward-leaning crouch
   - bots take cover when they are hit or someone is aiming at them, then come back out
   - warehouse: at most 6 per side (you + 5 on your side), no weapons dropped, pistol and knife icons, easy-to-see ammo cans,
     the enemy's pistol falls out of his hands in the knife struggle, and no weapon swap during it */
const MOV={},P_=P;
/* ---- 1) body turning + stepping, gait and crouch (applied to the pose points before the soldier is posed) ---- */
{const _sd=solDrive;solDrive=function(r,P){let b=r.bot;if(!b&&typeof PB!=='undefined'&&r===PB&&P&&P[0]){/* your own body (your shadow, and what others see) walks the same way */b=r.pbProxy||(r.pbProxy={g:PB.g,dead:false});b.x=P_.x;b.z=P_.z;b.cr=P_.crouch||0;b.dead=!P_.alive}if(!b||b.dead||!P||!P[0]||(typeof QT!=='undefined'&&QT.on&&QT.b===b))return _sd(r,P);
 try{const now=performance.now(),dt=Math.min(.05,(now-(b.mvT||now))/1000);b.mvT=now;
  /* how fast is he turning and moving? */
  const yaw=b.g.rotation.y,ty=b.tYaw!=null?b.tYaw:yaw;const turn=b.turnRate||0;const sp=Math.hypot((b.x-(b.px0??b.x)),(b.z-(b.pz0??b.z)))/Math.max(dt,1e-3);b.px0=b.x;b.pz0=b.z;b.spS=(b.spS||0)+(Math.min(7,sp)-(b.spS||0))*Math.min(1,dt*6);
  const Q=P.map(p=>p.clone());const mv=Math.min(1,b.spS/3.5),cr=b.cr||0;
  /* tactical posture: knees bent, hips low, chest forward over the weapon */
  const sink=.035+.03*mv,lean=.05+.07*mv+.12*cr;for(let i=0;i<10;i++){Q[i].y-=sink;Q[i].z+=lean*Math.max(0,(Q[i].y-.9))/.6}for(let i=10;i<12;i++)Q[i].y-=sink;for(let i=12;i<14;i++){Q[i].z+=.04+.03*mv}
  /* stepping round while turning on the spot */
  if(Math.abs(turn)>.8&&mv<.35){b.stp=(b.stp||0)+dt*Math.min(9,Math.abs(turn)*3);const s1=Math.max(0,Math.sin(b.stp)),s2=Math.max(0,-Math.sin(b.stp)),dir=Math.sign(turn);
   Q[14].y+=s1*.09;Q[14].x+=s1*.05*dir;Q[12].y+=s1*.05;Q[12].z+=s1*.06;Q[15].y+=s2*.09;Q[15].x+=s2*.05*dir;Q[13].y+=s2*.05;Q[13].z+=s2*.06}
  return _sd(r,Q)}catch(e){return _sd(r,P)}}}
/* turning speed limit: the game points the body straight at its goal; we ease toward it (about 200 degrees a second, faster when far off) */
{const _u=updBot;updBot=function(b,dt){const prev=b.yS;const r=_u.apply(this,arguments);try{if(!b.dead&&b.g&&!(b.qte)){const want=b.g.rotation.y;let cur_=prev==null?want:prev;let d=Math.atan2(Math.sin(want-cur_),Math.cos(want-cur_));const mx=(3.6+Math.abs(d)*2.5)*dt;const st=Math.max(-mx,Math.min(mx,d));cur_+=st;b.yS=cur_;b.turnRate=st/Math.max(dt,1e-3);b.g.rotation.y=cur_}else b.yS=null}catch(e){}return r}}
/* ---- 2) taking cover: when hit, or when you hold your aim on them, they move to cover for a moment and then fight again ---- */
{const _n=navStep;navStep=function(b,a,mv,dt){try{const now=performance.now();if(b.hpP!=null&&b.hp<b.hpP)b.hitT=now;b.hpP=b.hp;
  let want=false;if(b.tg&&now-(b.hitT||0)<2600)want=true;
  if(b.tg&&b.tg.p&&P.alive&&!want&&(b.aimChk=(b.aimChk||0)-dt)<=0){b.aimChk=.5;const d=new THREE.Vector3();cam.getWorldDirection(d);const tx=b.x-P.x,tz=b.z-P.z,L=Math.hypot(tx,tz)||1;if(L<40&&(tx*d.x+tz*d.z)/L>.97&&Math.random()<.35)b.hitT=now-1200}
  if(want&&!b.inj){const hp=b.hp;b.hp=Math.min(b.hp,35);const r=_n.apply(this,arguments);b.hp=hp;b.inj=0;b.run=true;return r}}catch(e){}return _n.apply(this,arguments)}}
/* ---- 3) warehouse rules ---- */
const WHCAP=6;
{const _u=updBot;updBot=function(b,dt){try{if(whOn()&&!(typeof MP!=='undefined'&&MP.on)){const i=bots.indexOf(b),slot=i%BTN,team=BTI(i),lim=team===0?WHCAP-1:WHCAP;
  if(slot>=lim){/* every frame: a respawn elsewhere must not bring an extra soldier back */b.whPark=1;b.park=1;b.dead=true;b.rt=1e9;b.rag=0;b.death=null;b.g.visible=false;b.g.position.y=-200;return}}else if(b.whPark){b.whPark=0;b.park=0;b.dead=true;b.rt=0;b.g.position.y=0;spawnBot(b)}}catch(e){}return _u.apply(this,arguments)}}
{const _d=dropItem;dropItem=function(kind,val,x,z){if(kind==='gun'&&whOn())return;return _d.apply(this,arguments)}}
/* only the pistol and the knife in the weapon bar, with pictures of the real models */
{const _w=wbList;wbList=function(){if(whOn())return[1,2];return _w.apply(this,arguments)}}
const WICON={};
function wIcon(i){if(WICON[i]||!window.MZSOLD)return WICON[i];try{const S_=new THREE.Scene(),c=new THREE.OrthographicCamera(-.13,.13,.065,-.065,-1,1);S_.add(new THREE.HemisphereLight(0xffffff,0x444444,1.4));const dl=new THREE.DirectionalLight(0xffffff,1.2);dl.position.set(.5,1,1);S_.add(dl);
  const m=i===1?solPistol(true):SOL.knifeMake();m.rotation.set(0,i===1?Math.PI/2:-Math.PI/2,i===2?.25:0);if(i===1)m.position.set(-.07,-.005,0);else m.position.set(.085,0,0);S_.add(m);
  const rt=new THREE.WebGLRenderTarget(256,128),px=new Uint8Array(256*128*4),cv=document.createElement('canvas');cv.width=256;cv.height=128;const sv=R.getRenderTarget(),ac=R.getClearColor(new THREE.Color()),aa=R.getClearAlpha();R.setRenderTarget(rt);R.setClearColor(0x000000,0);R.clear();R.__r?R.__r(S_,c):R.render(S_,c);R.readRenderTargetPixels(rt,0,0,256,128,px);R.setRenderTarget(sv);R.setClearColor(ac,aa);
  const g=cv.getContext('2d'),im=g.createImageData(256,128);for(let y=0;y<128;y++)for(let x=0;x<256;x++){const s=((127-y)*256+x)*4,d=(y*256+x)*4;for(let k=0;k<4;k++)im.data[d+k]=px[s+k]}g.putImageData(im,0,0);rt.dispose();return WICON[i]=cv.toDataURL('image/png')}catch(e){console.error('wIcon',e);return null}}
{const _t=thumb;thumb=function(t,i){if(t==='w'&&(i===1||i===2)&&typeof whOn==='function'&&whOn()){const u=wIcon(i);if(u)return u}return _t.apply(this,arguments)}}
{const _s=setMap;setMap=function(){const r=_s.apply(this,arguments);try{wbSig=''}catch(e){}return r}}
/* ammo cans you can't miss: bigger, a slow amber glow and a light beam */
function ammoBeacon(){const c=document.createElement('canvas');c.width=64;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(255,190,60,0)');gr.addColorStop(.7,'rgba(255,190,60,.35)');gr.addColorStop(1,'rgba(255,200,80,.8)');g.fillStyle=gr;const hg=g.createLinearGradient(0,0,64,0);g.fillRect(0,0,64,256);const im=g.getImageData(0,0,64,256);for(let x=0;x<64;x++){const f=Math.pow(Math.sin(x/63*Math.PI),2);for(let y=0;y<256;y++)im.data[(y*64+x)*4+3]*=f}g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);return t}
(function ammoLoop(){requestAnimationFrame(ammoLoop);try{if(!whOn()||!crates)return;const t=performance.now()/1000;crates.forEach(c=>{if(!c.pk)return;if(!c.beam){const tx=ammoBeacon.t||(ammoBeacon.t=ammoBeacon());const m=new THREE.Mesh(new THREE.PlaneGeometry(.7,3.2),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));m.position.y=1.6;c.pk.add(m);const m2=m.clone();m2.rotation.y=Math.PI/2;c.pk.add(m2);
   const ring=new THREE.Mesh(new THREE.RingGeometry(.42,.55,32),new THREE.MeshBasicMaterial({color:0xff8a10,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.03;c.pk.add(ring);c.beam=[m,m2,ring];c.pk.scale.setScalar(1.7)}
  const a=.55+.35*Math.sin(t*3+c.x);c.beam.forEach(o=>o.material.opacity=o.geometry.type==='RingGeometry'?.4+.4*a:a)})}catch(e){}})();
/* ---- 4) knife struggle extras: his pistol falls out of his hands; no weapon swap while it happens ---- */
{const _st=qtStart;qtStart=function(b){const r=_st.apply(this,arguments);if(r){try{const s=b.m&&b.m.sol;const g=solPistol(false);const w=new THREE.Vector3();if(s){s.bones[s.ix.R_Hand].getWorldPosition(w)}else w.set(b.x,1.2,b.z);g.position.copy(w);g.rotation.set(Math.random()*3,Math.random()*3,0);sc.add(g);
  const gy=(()=>{try{return groundAt(w.x,w.z,1,.1)}catch(e){return 0}})();QT.drop={g,v:new THREE.Vector3((Math.random()-.5)*2,1.2,(Math.random()-.5)*2),w:new THREE.Vector3(Math.random()*8,Math.random()*8,Math.random()*8),gy,t:0}}catch(e){console.error(e)}}return r}}
(function qtDropLoop(){let last=performance.now();const L=()=>{requestAnimationFrame(L);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;const d=QT.drop;if(!d)return;d.t+=dt;
 if(d.g.position.y>d.gy+.03){d.v.y-=9.8*dt;d.g.position.addScaledVector(d.v,dt);d.g.rotation.x+=d.w.x*dt;d.g.rotation.z+=d.w.z*dt;if(d.g.position.y<=d.gy+.03){d.g.position.y=d.gy+.03;d.g.rotation.set(Math.PI/2,d.g.rotation.y,0);d.v.set(0,0,0)}}
 if(d.t>12||(!QT.on&&d.t>4)){sc.remove(d.g);QT.drop=null}};L()})();
{const _se=selW;selW=function(i){if(typeof QT!=='undefined'&&QT.on)return;return _se.apply(this,arguments)}}
{const _sw=swapW;swapW=function(){if(typeof QT!=='undefined'&&QT.on)return;return _sw.apply(this,arguments)}}
/* ---- 5) first-person arms: closed at the wrist (no seeing into the glove), sleeves sit a little lower ---- */
(function fpMatLoop(){requestAnimationFrame(fpMatLoop);try{if(FPW.s&&!FPW.matDone){FPW.matDone=1;const m=FPW.s.mesh.material.clone();m.side=THREE.DoubleSide;m.color=new THREE.Color(.82,.82,.8);m.onBeforeCompile=FPW.s.mesh.material.onBeforeCompile;FPW.s.mesh.material=m}}catch(e){}})();

/* first-person wrists: a short glove cuff on each hand bone closes the gap between sleeve and glove */
(function fpCuffLoop(){requestAnimationFrame(fpCuffLoop);try{if(!FPW.s||FPW.cuffs)return;FPW.cuffs=1;const m=new THREE.MeshStandardMaterial({color:0x34362f,roughness:.95});
 ['R','L'].forEach(sd=>{const b=FPW.s.bones[FPW.s.ix[sd+'_Hand']],d=SOLHAND[sd].d.clone(),g=new THREE.CylinderGeometry(.026,.03,.06,14,1,false);const c=new THREE.Mesh(g,m);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);c.position.copy(d).multiplyScalar(.012);c.renderOrder=2;c.frustumCulled=false;c.castShadow=false;b.add(c)})}catch(e){}})();
/* warehouse ammo cans: they were dropped from the sky and landed on the roof - put each one on the floor under it */
(function pkFloorLoop(){requestAnimationFrame(pkFloorLoop);try{if(!whOn()||!crates)return;crates.forEach(c=>{if(!c.pk||c.pkFloor)return;let y=0;try{y=groundAt(c.x,c.z,1.2,.3)}catch(e){}if(!(y>-1&&y<1.2))y=0;c.pk.position.y=y;c.pkFloor=1})}catch(e){}})();
