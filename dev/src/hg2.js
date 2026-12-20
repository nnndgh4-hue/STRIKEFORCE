/* ---------- the tributes: rounded bodies, no weapons, arms and legs that swing ---------- */
const HGNAMES=['ROWAN','THESSA','MARCUS','ELARA','DAX','INES','JOSS','MARA','CORIN','SELENE','BRANT','WREN','TOBIAS','NIA','GARRICK','LYRA','FENN','ODESSA','KAEL','PETRA','SILAS','JUNO','RAMSEY'];
const HGKINDS=['berserker','berserker','berserker','berserker','hunter','hunter','hunter','hunter','scavenger','scavenger','scavenger','scavenger','scavenger','hider','hider','hider','hider','hider','survivor','survivor','survivor','schemer','schemer'];
const HGSKIN=[0xf0c8a0,0xd9a77e,0xb98560,0x8d5a3a,0x6b4128,0xe8b894],HGHAIR=[0x1a1410,0x3a2616,0x6b4a2a,0xb08a4a,0x8a2a1a,0x2a2a2e],HGSHIRT=[0x2f6d3a,0x6a4a2a,0x2a4a7a,0x7a2a2a,0x5a5a3a,0x3a3a44,0x7a5a1a,0x1f5a5a,0x5a2a6a,0x6a6a6a,0x4a7a3a,0x7a3a4a];
function hgMkBot(i,dist){const g=new THREE.Group(),M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.75}),skin=M(HGSKIN[(i*5+dist)%6]),shirt=M(HGSHIRT[(dist-1)%HGSHIRT.length]),pant=M(0x2b2a2a),shoe=M(0x161616),hair=M(HGHAIR[(i*7+3)%6]);
 const mk=(geo,m,x,y,z,p)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);(p||g).add(o);return o};
 const lim=(r1,r2,len)=>{const geo=new THREE.CylinderGeometry(r1,r2,len,10);geo.translate(0,-len/2,0);return geo};
 const body=new THREE.Group();body.position.y=.92;g.add(body);
 mk(new THREE.CylinderGeometry(.2,.17,.64,14),shirt,0,.34,0,body);mk(new THREE.SphereGeometry(.2,14,10),shirt,0,.64,0,body).scale.set(1.12,.62,.75);mk(new THREE.SphereGeometry(.165,12,8),pant,0,.0,0,body).scale.set(1.1,.7,.8);
 const neck=mk(new THREE.CylinderGeometry(.06,.07,.1,8),skin,0,.7,0,body),head=new THREE.Group();head.position.set(0,.84,0);body.add(head);
 mk(new THREE.SphereGeometry(.12,16,12),skin,0,0,0,head).scale.set(1,1.12,1.02);const hh=mk(new THREE.SphereGeometry(.13,14,10,0,6.283,0,1.7),hair,0,.015,-.01,head);hh.scale.set(1.04,1,1.06);
 [-1,1].forEach(s=>mk(new THREE.SphereGeometry(.014,6,5),M(0x151515),s*.045,.015,.108,head));
 const leg=s=>{const L=new THREE.Group();L.position.set(s*.105,.92,0);g.add(L);mk(lim(.088,.07,.46),pant,0,0,0,L);const K=new THREE.Group();K.position.y=-.46;L.add(K);mk(new THREE.SphereGeometry(.072,8,6),pant,0,0,0,K);mk(lim(.07,.055,.44),pant,0,0,0,K);mk(new THREE.BoxGeometry(.11,.07,.26),shoe,0,-.45,.05,K);L.K=K;return L};
 const arm=s=>{const A=new THREE.Group();A.position.set(s*.255,1.5,0);g.add(A);mk(new THREE.SphereGeometry(.075,8,6),shirt,0,0,0,A);mk(lim(.062,.052,.3),shirt,0,0,0,A);const E=new THREE.Group();E.position.y=-.3;A.add(E);mk(new THREE.SphereGeometry(.05,8,6),skin,0,0,0,E);mk(lim(.05,.04,.28),skin,0,0,0,E);mk(new THREE.SphereGeometry(.055,8,6),skin,0,-.3,0,E);A.E=E;return A};
 const lL=leg(-1),lR=leg(1),aL=arm(-1),aR=arm(1);g.traverse(o=>{if(o.isMesh)o.castShadow=false});
 return{g,body,head,lL,lR,aL,aR,skinC:HGSKIN[(i*5+dist)%6],hairC:HGHAIR[(i*7+3)%6]}}
function hgDistOf(slot){return (slot>>(HGPN>24?2:1))+1}
function hgBots(){HGM.bots.forEach(b=>{try{sc.remove(b.g)}catch(e){}});HGM.bots=[];const idx=[...Array(HGPN).keys()];for(let i=idx.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[idx[i],idx[j]]=[idx[j],idx[i]]}
 if(HGM.forceMe!=null&&idx.indexOf(HGM.forceMe)>0){idx.splice(idx.indexOf(HGM.forceMe),1);idx.unshift(HGM.forceMe)}HGM.me=idx[0];HGM.slot=idx;const ks=(HGPN>24?HGKINDS.concat(HGKINDS,['hunter']):HGKINDS).slice().sort(()=>Math.random()-.5);
 for(let n=0;n<HGPN-1;n++){const slot=idx[n+1],dist=hgDistOf(slot),m=hgMkBot(slot,dist),p=hgPlat(slot);
  const b=Object.assign(m,{n,slot,dist,name:(slot<23||!window.HGNAMES2?HGNAMES[slot%HGNAMES.length]:window.HGNAMES2[(slot-23)%window.HGNAMES2.length]),kind:ks[n],x:p[0],z:p[1],y:HGTOP,yaw:Math.atan2(-p[0],-p[1]),hp:500,st:'wait',goal:null,gt:0,ph:Math.random()*6,sp:0,thi:100,hun:100,idle:0,sx:p[0],sz:p[1],sT:0,dead:false,drink:0,first:1,lean:0});
  b.g.position.set(b.x,b.y,b.z);b.g.rotation.y=b.yaw;sc.add(b.g);HGM.bots.push(b)}}
function hgFree(x,z){if(Math.max(Math.abs(x),Math.abs(z))>HGR-4)return false;if(hgHit(x,z,.5))return false;if(hgDepth(x,z)>.7)return false;if(hgSlope(x,z)>1.5)return false;return true}
function hgPickGoal(b){const dc=Math.hypot(b.x,b.z);let gx,gz,why='wander';
 if(b.thi<42){const w=hgPond(b.x,b.z,70)||{p:HGP[0]};let best=null,bd=1e9;for(const p of HGP){const d=Math.hypot(p.x-b.x,p.z-b.z);if(d<bd){bd=d;best=p}}const a=Math.atan2(b.z-best.z,b.x-best.x),r=best.sr+.9;gx=best.x+Math.cos(a)*r;gz=best.z+Math.sin(a)*r;why='drink';b.pond=best}
 else if(b.first){b.first=0;const aggr=b.kind==='hider'?Math.random()<.2:Math.random()>.07;
  if(aggr){const a=Math.atan2(b.z,b.x)+(Math.random()-.5)*.8,r=3+Math.random()*6;gx=Math.cos(a)*r;gz=Math.sin(a)*r;why='horn'}
  else{const a=Math.atan2(b.z,b.x)+(Math.random()-.5)*1.6,r=70+Math.random()*90;gx=Math.cos(a)*r;gz=Math.sin(a)*r;why='flee'}}
 else{const a=Math.random()*6.283,r=14+Math.random()*34;gx=b.x+Math.cos(a)*r;gz=b.z+Math.sin(a)*r;if(b.kind==='hider'||b.kind==='survivor'){if(Math.hypot(gx,gz)<50){gx*=1.7;gz*=1.7}}}
 gx=Math.max(-HGR+6,Math.min(HGR-6,gx));gz=Math.max(-HGR+6,Math.min(HGR-6,gz));
 for(let k=0;k<8&&!hgFree(gx,gz)&&why!=='drink';k++){gx+=(Math.random()-.5)*6;gz+=(Math.random()-.5)*6}
 b.goal=[gx,gz];b.why=why;b.gt=why==='drink'?140:why==='horn'||why==='flee'?60:25;b.stuck=0;b.sx=b.x;b.sz=b.z;b.sT=0}
function hgBotUpd(b,dt){if(b.dead){if(b.fall==null||b.fall<1)hgFallAnim(b,dt);return}const lock=HGM.ph==='rise'||HGM.ph==='count'||HGM.ph==='fly';
 if(lock){const o=hgPlat(b.slot);b.x=o[0];b.z=o[1];b.y=HGM.py;b.sp=0}
 else{b.thi=Math.max(0,b.thi-dt*.16);b.hun-=dt*.09;
  if(b.st==='wait'){b.st='go';b.first=1;b.idle=Math.random()*.9}
  if(b.idle>0){b.idle-=dt;b.sp+=(0-b.sp)*Math.min(1,dt*6)}
  else{if(!b.goal||b.gt<=0)hgPickGoal(b);b.gt-=dt;
   let dx=b.goal[0]-b.x,dz=b.goal[1]-b.z,d=Math.hypot(dx,dz);
   if(d<(b.why==='drink'?.7:1.3)){if(b.why==='drink'){b.drink=4;b.idle=4.2;b.thi=Math.min(100,b.thi+55);b.leanT=1}else b.idle=1+Math.random()*(b.kind==='hider'?9:4);b.goal=null;b.why=''}
   else{const want=(b.why==='horn'||b.why==='flee')?5.4:b.why==='drink'?3.6:(b.kind==='hider'?2.2:2.0),tgt=Math.atan2(dx,dz);let best=tgt,ok=false;const offs=[0,.4,-.4,.8,-.8,1.2,-1.2,1.7,-1.7,2.3,-2.3];
    for(const o of offs){const a=tgt+o,px=b.x+Math.sin(a)*1.7,pz=b.z+Math.cos(a)*1.7;if(hgFree(px,pz)&&hgFree(b.x+Math.sin(a)*.8,b.z+Math.cos(a)*.8)&&Math.abs(hgG(px,pz)-b.y)<1.3){best=a;ok=true;break}}
    let da=best-b.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));b.yaw+=da*Math.min(1,dt*(ok?7:3));
    const fac=ok?Math.max(.2,Math.cos(da)):.15;b.sp+=(want*fac-b.sp)*Math.min(1,dt*3.5);
    b.x+=Math.sin(b.yaw)*b.sp*dt;b.z+=Math.cos(b.yaw)*b.sp*dt;
    b.sT+=dt;if(b.sT>1.6){if(Math.hypot(b.x-b.sx,b.z-b.sz)<.5)b.goal=null;b.sx=b.x;b.sz=b.z;b.sT=0}}}
  /* keep apart from each other, from the player and from trees and rocks; never end up in deep water */
  for(const o of HGM.bots){if(o===b||o.dead)continue;const dx=b.x-o.x,dz=b.z-o.z,d=Math.hypot(dx,dz);if(d<.8&&d>.001){const k=(.8-d)*.5;b.x+=dx/d*k;b.z+=dz/d*k}}
  {const dx=b.x-P.x,dz=b.z-P.z,d=Math.hypot(dx,dz);if(d<.8&&d>.001){const k=(.8-d)*.6;b.x+=dx/d*k;b.z+=dz/d*k}}
  hgPush(b,.38);b.x=Math.max(-HGR+2,Math.min(HGR-2,b.x));b.z=Math.max(-HGR+2,Math.min(HGR-2,b.z));
  const gy=hgG(b.x,b.z)+.03;b.y+=(gy-b.y)*Math.min(1,dt*18);if(Math.abs(gy-b.y)>.4)b.y=gy;
  if(b.drink>0)b.drink-=dt}
 /* limbs */
 const sp=b.sp,k=Math.min(1,sp/5.4),amp=.35+.6*k;b.ph+=dt*(sp>.15?Math.max(3,1.25*sp/(.92*amp)):0);const s=Math.sin(b.ph),c=Math.cos(b.ph),mv=sp>.15?1:0;
 b.lL.rotation.x=s*amp*mv;b.lR.rotation.x=-s*amp*mv;b.lL.K.rotation.x=Math.max(0,-c)*(.4+k*1.1)*mv;b.lR.K.rotation.x=Math.max(0,c)*(.4+k*1.1)*mv;
 b.aL.rotation.x=-s*amp*.9*mv;b.aR.rotation.x=s*amp*.9*mv;b.aL.E.rotation.x=-(.12+k*1.0)*mv-.05;b.aR.E.rotation.x=-(.12+k*1.0)*mv-.05;
 const idleS=Math.sin(performance.now()*.0016+b.n);b.aL.rotation.z=.07+(1-mv)*.02*idleS;b.aR.rotation.z=-.07-(1-mv)*.02*idleS;
 b.body.position.y=.92+Math.abs(s)*.035*mv*(1+k)+(mv?0:idleS*.006);b.body.rotation.x=.12*k+(b.drink>0?.75:0);b.body.rotation.y=s*.12*mv;b.head.rotation.x=-.12*k-(b.drink>0?.5:0);
 if(b.drink>0){b.lL.rotation.x=-.5;b.lR.rotation.x=-.3;b.aL.rotation.x=.6;b.aR.rotation.x=.6}
 b.g.position.set(b.x,b.y+(b.flinch>0?0:0),b.z);b.g.rotation.y=b.yaw;b.g.visible=true;if(b.flinch>0)b.body.rotation.x-=.5*b.flinch}
