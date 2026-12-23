/* ===== stage 2.5b: hotbar keys, weapons, bow, arrows, shields, limbs, bodies, blood, falls, sponsors ===== */
{const st=document.createElement('style');st.textContent='body.hg #wbar,body.hg #dash,body.hg #mm{display:none!important}';document.head.appendChild(st)}
const hgUp=new THREE.Vector3(0,1,0);
function hgNormal(x,z){const d=.45,nx=hgG(x-d,z)-hgG(x+d,z),nz=hgG(x,z-d)-hgG(x,z+d),l=Math.hypot(nx,2*d,nz);return new THREE.Vector3(nx/l,2*d/l,nz/l)}
/* ---- keys: 1-9 select, R or Q drops. Hooked into the game's own key handler so nothing swallows them ---- */
function hgKeyIn(e){if(HGM.on&&HGM.kitOn&&!HGM.typing&&!e.__hgk&&state==='play'){hgKitKey(e);return}if(!HGM.on||HGM.kitOn||HGM.typing||e.__hgk||state!=='play'||!P.alive)return;const c=e.code||'';if(c.startsWith('Digit')){const n=+c.slice(5);if(n>=1&&n<=9){e.__hgk=1;e.preventDefault();e.stopImmediatePropagation();if(HGM.ph==='play')hgSelect(n-1===HGM.sel?-1:n-1)}}else if((c==='KeyR'||c==='KeyQ')&&HGM.ph==='play'){e.__hgk=1;e.preventDefault();e.stopImmediatePropagation();hgDropItem()}}
{const _v=window.__v99in;window.__v99in=function(down,code,mouse,e){try{if(down&&!mouse&&e&&!e.repeat)hgKeyIn(e)}catch(x){console.error(x)}return _v&&_v.apply(this,arguments)}}
addEventListener('keydown',e=>{if(!e.repeat)hgKeyIn(e)},true);
function hgDropItem(){const s=HGM.inv[HGM.sel];if(!s||HGM.ph!=='play')return;const id=s.id,it=HGIT[id];let n=1,arrs;if(id==='bow'){arrs=HGM.arrows;HGM.arrows=0}if(it.stack&&s.n>1){s.n--;HGM.useT=0}else{if(it.stack)n=s.n;HGM.inv.splice(HGM.sel,1);HGM.sel=-1;HGM.atkT=0;hgSetHeld()}
 const f=hgFwd(),x=P.x+f[0]*1.4,z=P.z+f[1]*1.4,rec=hgGround(id,n,hgHit(x,z,.4,1)?P.x:x,hgHit(x,z,.4,1)?P.z:z,null);rec.arrs=arrs;hgBarDirty();try{snd(260,.06,'triangle',.1)}catch(e){}}
/* ---- fall damage only from real heights ---- */
function hgFallDmg(dt){if(!P.alive||HGM.ph!=='play')return;if(!P.ground){if(HGM.fpk==null||P.y>HGM.fpk)HGM.fpk=P.y;HGM.wasAir=1}else{if(HGM.wasAir&&HGM.fpk!=null){const drop=HGM.fpk-P.y;if(drop>6){const dmg=Math.round((drop-6)*34);P.hp-=dmg;HGM.cod='YOU FELL TO YOUR DEATH';try{snd(70,.3,'sine',.4)}catch(e){}hgBlood(P.x,P.y+.3,P.z,0,0,10);toast('FALL DAMAGE  -'+dmg);if(P.hp<=0)hgFall()}}HGM.wasAir=0;HGM.fpk=null}}
{const _d=damageP;damageP=function(d,by){if(HGM.on&&HGM.map&&state==='play'&&by==null)return;return _d.apply(this,arguments)}}
/* ---- blood that lies flat on whatever is under it ---- */
let hgSmT=null;function hgSmearTex(){if(hgSmT)return hgSmT;const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(80,2,4,.0)');gr.addColorStop(.25,'rgba(90,3,5,.85)');gr.addColorStop(1,'rgba(70,0,0,.9)');g.fillStyle=gr;g.beginPath();g.ellipse(32,70,22,56,0,0,6.283);g.fill();hgSmT=new THREE.CanvasTexture(c);return hgSmT}
function hgPlaceDecal(m,x,z,rot){/* on steps, rocks and edges the ground jumps: lay the blood flat on the surface and small enough to stay on it, never tilted into the air */
 const gp=m.geometry&&m.geometry.parameters,w=(gp&&gp.width||1)*(m.scale.x||1),hc=hgG(x,z),sp=r=>Math.max(...[[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,-r*.7],[r*.7,-r*.7],[-r*.7,r*.7]].map(o=>Math.abs(hgG(x+o[0],z+o[1])-hc)));
 if(sp(w*.5)>.1){let k=1;while(k>.2&&sp(w*.5*k)>.06)k*=.6;m.userData.fk=k;m.scale.multiplyScalar(k);m.visible=k>.2;m.rotation.set(-Math.PI/2,0,rot);m.position.set(x,hc+.03,z);return}
 const n=hgNormal(x,z),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),n);m.quaternion.copy(q).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),rot));m.position.set(x,hgG(x,z),z).addScaledVector(n,.04)}
let hgDM=null,hgSM=null;const hgDG={},hgPG1=(w,h)=>{w=Math.round(w*8)/8;h=Math.round(h*8)/8;const k=w+'x'+h;return hgDG[k]||(hgDG[k]=new THREE.PlaneGeometry(w,h))};
const HGDMAX=1500;/* blood stays for the whole game; only an enormous pile of it ever gets thinned out */
function hgDecal(x,z,size,life){while(HGM.dec.length>hgDMax()){const o=HGM.dec.shift();sc.remove(o.m)}if(!hgDM)hgDM=new THREE.MeshBasicMaterial({map:hgBloodTex(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,opacity:.9});const m=new THREE.Mesh(hgPG1(size,size),hgDM);hgPlaceDecal(m,x,z,Math.random()*6.283);sc.add(m);HGM.dec.push({m,t:1e9})}
function hgSmear(x,z,dx,dz,size){while(HGM.dec.length>hgDMax()){const o=HGM.dec.shift();sc.remove(o.m)}if(!hgSM)hgSM=new THREE.MeshBasicMaterial({map:hgSmearTex(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,opacity:.85});const m=new THREE.Mesh(hgPG1(size*.55,size*1.4),hgSM);hgPlaceDecal(m,x,z,Math.atan2(-dx,dz)+Math.PI);sc.add(m);HGM.dec.push({m,t:1e9})}
/* ---- bodies: lie on the slope, and slide down it leaving a smear ---- */
function hgFallAnim(b,dt){b.fall=Math.min(1,(b.fall||0)+dt*1.8);const e=b.fall*b.fall*(3-2*b.fall),n=hgNormal(b.x,b.z),qa=new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.5*e,b.yaw+(b.sy||0),0,'YXZ')),qn=new THREE.Quaternion().setFromUnitVectors(hgUp,n);qn.slerp(new THREE.Quaternion(),1-e);b.g.quaternion.copy(qn).multiply(qa);
 b.g.position.set(b.x,hgG(b.x,b.z)+.2*e,b.z);b.lL.rotation.x=b.lR.rotation.x=0;b.aL.rotation.z=.3*e;b.aR.rotation.z=-.3*e}
function hgCorpse(b,dt){hgFallAnim(b,dt);if(b.fall<1)return;const n=hgNormal(b.x,b.z),sl=Math.hypot(n.x,n.z)/n.y;let v=b.cv||(b.cv=[0,0]);
 if(sl>.55){const l=Math.hypot(n.x,n.z)||1;v[0]+=n.x/l*sl*7*dt;v[1]+=n.z/l*sl*7*dt}
 const sp=Math.hypot(v[0],v[1]);if(sp>.05){const f=Math.max(0,1-(sl>.55?.5:2.4)*dt);v[0]*=f;v[1]*=f;if(sp>8){v[0]*=8/sp;v[1]*=8/sp}
  const nx=b.x+v[0]*dt,nz=b.z+v[1]*dt;if(hgHit(nx,nz,.4,1)||hgDepth(nx,nz)>1.2||Math.abs(nx)>(HGM.ze||170)||Math.abs(nz)>(HGM.ze||170)){v[0]=v[1]=0}else{b.x=nx;b.z=nz;b.y=hgG(nx,nz);if(sl>.75)b.sy=(b.sy||0)+sp*dt*.15;b.sm=(b.sm||0)+sp*dt;if(b.sm>.45&&(b.bl||0)>0){b.sm=0;b.bl-=1;hgSmear(b.x,b.z,v[0],v[1],.7)}}}else{v[0]=v[1]=0}}
/* ---- limbs ---- */
HGM.parts=[];
function hgSever(b,part,dx,dz){const o=b[part];if(!o||(b.sev&&b.sev[part]))return;b.sev=b.sev||{};b.sev[part]=1;b.g.updateMatrixWorld(true);const c=o.clone(true),wp=new THREE.Vector3(),wq=new THREE.Quaternion(),ws=new THREE.Vector3();o.matrixWorld.decompose(wp,wq,ws);c.position.copy(wp);c.quaternion.copy(wq);c.scale.copy(ws);sc.add(c);
 o.visible=false;const rm=new THREE.MeshStandardMaterial({color:0x7a0a0a,roughness:.35});let st;if(part==='head'){st=new THREE.Group();const cap=new THREE.Mesh(new THREE.CylinderGeometry(.062,.062,.012,10),rm);cap.position.y=-.088;const pool=new THREE.Mesh(new THREE.CylinderGeometry(.095,.095,.008,12),rm);pool.position.y=-.094;st.add(cap,pool);st.position.copy(o.position)}else{st=new THREE.Mesh(new THREE.SphereGeometry(.065,8,6),rm);st.position.copy(o.position);st.position.y-=.04}o.parent.add(st);
 if(HGM.parts.length>14){const q=HGM.parts.shift();sc.remove(q.m)}
 HGM.parts.push({m:c,v:new THREE.Vector3(dx*3+(Math.random()-.5)*2,3+Math.random()*2,dz*3+(Math.random()-.5)*2),w:new THREE.Vector3(Math.random()*8-4,Math.random()*8-4,Math.random()*8-4),rest:0});
 hgBlood(wp.x,wp.y,wp.z,dx,dz,24);try{snd(110,.2,'sawtooth',.25)}catch(e){}
 if(part!=='head'){b.bleed=(b.bleed||0)+22;if(part==='lL'||part==='lR')b.limp=1;if(part==='aL'||part==='aR'){b.noArm=(b.noArm||0)+1}}
 HGM.sevN=(HGM.sevN||0)+1}
function hgPartsUpd(dt){for(const p of HGM.parts){if(p.rest)continue;p.v.y-=12*dt;p.m.position.addScaledVector(p.v,dt);p.m.rotation.x+=p.w.x*dt;p.m.rotation.y+=p.w.y*dt;p.m.rotation.z+=p.w.z*dt;const g=hgG(p.m.position.x,p.m.position.z)+.12;if(p.m.position.y<g){p.m.position.y=g;if(Math.abs(p.v.y)>1.2){p.v.y*=-.3;p.v.x*=.6;p.v.z*=.6;p.w.multiplyScalar(.5);hgBlood(p.m.position.x,g,p.m.position.z,0,0,2)}else{p.rest=1;hgDecal(p.m.position.x,p.m.position.z,.9,120)}}}}
/* ---- shields: they stop anything from the front unless it hits the legs or the head ---- */
function hgZoneOf(rel,low){return rel>1.5?'head':rel<(low||.85)?'legs':'torso'}
function hgSpark(x,y,z){for(let i=0;i<6;i++){const m=new THREE.Mesh(hgPG,new THREE.MeshBasicMaterial({color:0xffe6a0}));m.position.set(x,y,z);m.scale.setScalar(1.6);sc.add(m);HGM.ptc.push({m,vx:(Math.random()-.5)*4,vy:Math.random()*3,vz:(Math.random()-.5)*4,t:.4})}try{snd(1500,.06,'square',.2);snd(700,.1,'triangle',.18)}catch(e){}}
/* player takes a hit from (sx,sy,sz); stage 3 bots call this */
function hgHitP(dmg,sx,sz,sy,why){if(!P.alive||P.prot>0)return false;const rel=(sy==null?P.y+1.2:sy)-P.y,zone=rel>1.45?'head':rel<.8?'legs':'torso';
 if((HGM.shieldOn||HGM.hold==='shield')&&zone==='torso'){const dx=sx-P.x,dz=sz-P.z,d=Math.hypot(dx,dz)||1,f=hgFwd();if((dx*f[0]+dz*f[1])/d>.2){hgSpark(P.x+f[0]*.6,P.y+1.2,P.z+f[1]*.6);HGM.shk=.2;return true}}
 P.hp-=dmg;HGM.cod=why||'YOU WERE KILLED';try{hgV.style.opacity=1;setTimeout(()=>{hgV.style.opacity=0},180);snd(110,.15,'sawtooth',.25)}catch(e){}hgBlood(P.x,P.y+1.1,P.z,0,0,8);if(P.hp<=0)hgFall();return false}
/* ---- hurting bots: shields, zones, limbs ---- */
const hgSharp={knife:.14,sword:.15,axe:.2,tknife:0};
function hgHurtBot(b,dmg,dx,dz,why){if(b.dead)return false;const hz=HGM.hz;HGM.hz=null;
 if(b.dodge&&dmg>0&&why!=='bleed'&&Math.random()<b.dodge){b.flinch=0;b.x+=dz*.6;b.z-=dx*.6;HGM.hz=null;hgBotSay&&hgBotSay(b,'dodge');return true}
 if(hz&&hz.z==='torso'&&b.shield){const fx=Math.sin(b.yaw),fz=Math.cos(b.yaw);if(-(dx*fx+dz*fz)>.2){hgSpark(b.x-dx*.5,b.y+1.1,b.z-dz*.5);b.flinch=.15;b.guard=1;return true}}
 let part=null;if(hz&&hz.sev){const r=Math.random();if(hz.z==='head'&&r<hz.sev&&!(HGM.hdT&&performance.now()-HGM.hdT<900)){part='head';HGM.hdT=performance.now()}else if(hz.z==='torso'&&r<hz.sev*.55)part=Math.random()<.5?'aL':'aR';else if(hz.z==='legs'&&r<hz.sev*.5)part=Math.random()<.5?'lL':'lR'}
 if(hz){if(hz.z==='head')dmg*=1.5;else if(hz.z==='legs')dmg*=.8}
 if(part==='head')dmg=b.hp+50;else dmg*=(b.armor||1);
 b.hp-=dmg;b.flinch=.3;b.bl=14;const h=b.y+1.1;hgBlood(b.x,h,b.z,dx,dz,Math.min(34,8+dmg/6));b.x+=dx*.35;b.z+=dz*.35;b.idle=0;b.goal=[b.x+dx*30,b.z+dz*30];b.why='flee';b.gt=7;try{snd(180+Math.random()*60,.1,'sawtooth',.12)}catch(e){}
 if(part)hgSever(b,part,dx,dz);
 if(b.hp<=0){b.dead=true;b.fall=0;b.sp=0;b.drink=0;b.cv=[dx*2.2,dz*2.2];b.bl=30;hgBlood(b.x,b.y+.6,b.z,dx,dz,40,true);hgCannon();HGM.fallen=(HGM.fallen||[]);HGM.fallen.push({n:b.name,dist:b.dist,skinC:b.skinC,hairC:b.hairC});toast('A CANNON SOUNDS — '+b.name+' (DISTRICT '+b.dist+') HAS FALLEN'+(part==='head'?' (BEHEADED)':''));hgChatLog('',b.name+' HAS FALLEN',1)}return false}
{const _o=hgBotUpd;hgBotUpd=function(b,dt){if(b.dead){hgCorpse(b,dt);hgArrRel(b,dt);return}
  const x0=b.x,z0=b.z;_o(b,dt);if(b.limp){b.x=x0+(b.x-x0)*.45;b.z=z0+(b.z-z0)*.45}
  if(b.bleed){b.hp-=b.bleed*dt;b.bt=(b.bt||0)-dt;if(b.bt<=0){b.bt=.4;hgBlood(b.x,b.y+.9,b.z,0,0,4);hgDecal(b.x+(Math.random()-.5),b.z+(Math.random()-.5),.5,60)}if(b.hp<=0)hgHurtBot(b,0,0,0)}
  hgArrRel(b,dt)}}
function hgBotGift(b,id,n){if(!b||b.dead)return;const it=HGIT[id];if(!it)return;if(it.t==='food'){b.hp=Math.min(500,b.hp+(it.hp||0)*1.2);b.hun=Math.min(100,b.hun+(it.hun||0));b.thi=Math.min(100,b.thi+(it.thi||0));if(id==='medkit')b.bleed=0}else{b.gift=b.gift||[];b.gift.push(id);if(it.t==='shield')b.shield=1;else b.wep=id}toast('A SPONSOR GIFT FELL BESIDE '+b.name)}
/* ---- arrows ---- */
function hgArrowMesh(){const g=new THREE.Group(),d=HGI.arrow,m=new THREE.Mesh(hgGeoC(d),HGMAT),s=.95/(d.mx[2]-d.mn[2]);m.scale.set(s*1.9,s*1.9,s);m.position.z=-d.mn[2]*s;m.frustumCulled=false;g.add(m);return g}
function hgArrowRec(m,x,z,y,id){const rec={id:id||'arrow',n:1,m,x,z,y,flat:true,phase:0},r=new THREE.Mesh(new THREE.RingGeometry(.2,.36,20),hgGlow);r.rotation.x=-Math.PI/2;r.position.set(x,hgG(x,z)+.05,z);sc.add(r);rec.ring=r;HGM.gi.push(rec);return rec}
function hgEmbed(b,m){b.g.updateMatrixWorld(true);const lp=b.g.worldToLocal(m.position.clone()),qi=b.g.getWorldQuaternion(new THREE.Quaternion()).invert();m.quaternion.premultiply(qi);m.position.copy(lp);b.g.add(m);(b.arr=b.arr||[]).push({m,t:0})}
function hgArrRel(b,dt){if(!b.arr||!b.arr.length)return;for(let i=b.arr.length-1;i>=0;i--){const a=b.arr[i];a.t+=dt;if(a.t>25||(b.dead&&b.fall>=1&&a.t>1.5)){const p=new THREE.Vector3(),q=new THREE.Quaternion();a.m.getWorldPosition(p);a.m.getWorldQuaternion(q);sc.add(a.m);const gy=hgG(p.x,p.z)+.03;a.m.position.set(p.x,gy,p.z);a.m.quaternion.copy(q);const e=new THREE.Euler().setFromQuaternion(q,'YXZ');a.m.rotation.set(0,e.y,0);hgArrowRec(a.m,p.x,p.z,gy);b.arr.splice(i,1)}}}
function hgProjUpd(dt){for(let i=HGM.proj.length-1;i>=0;i--){const p=HGM.proj[i],pos=p.m.position;p.t+=dt;let done=0,hitB=null;const steps=4,h=dt/steps;
  for(let s=0;s<steps&&!done;s++){p.v.y-=(p.kind==='arrow'?9.5:14)*h;pos.x+=p.v.x*h;pos.y+=p.v.y*h;pos.z+=p.v.z*h;
   for(const b of HGM.bots){if(b.dead)continue;const dx=pos.x-b.x,dz=pos.z-b.z;if(dx*dx+dz*dz<.22&&pos.y>b.y&&pos.y<b.y+1.85){hitB=b;done=2;break}}
   if(done)break;if(pos.y<=hgG(pos.x,pos.z)+.02){done=1;break}
   if(pos.y<6&&hgHit(pos.x,pos.z,.05,1)){done=1;break}
   if(Math.abs(pos.x)>(HGM.ze||HGR)+3||Math.abs(pos.z)>(HGM.ze||HGR)+3||pos.y>140||pos.y<-20){done=3;break}}
  if(!done){if(p.kind==='arrow')hgOrient(p.m,p.v);else p.m.rotation.x+=dt*18;continue}
  HGM.proj.splice(i,1);if(done===3){sc.remove(p.m);continue}
  const d=p.v.clone().normalize(),l=Math.hypot(p.v.x,p.v.z)||1;
  if(done===2){HGM.hz={z:hgZoneOf(pos.y-hitB.y),sev:0};const blocked=hgHurtBot(hitB,p.dmg,p.v.x/l,p.v.z/l);HGM.hit=.15;
   if(blocked||p.kind!=='arrow'){const x=hitB.x+d.x*-.8,z=hitB.z+d.z*-.8,gy=hgG(x,z)+.03;p.m.position.set(x,gy,z);p.m.rotation.set(0,Math.random()*6.28,p.kind==='arrow'?0:Math.PI/2);hgArrowRec(p.m,x,z,gy,p.kind==='arrow'?'arrow':'tknife')}
   else{hgArrowRec;hgEmbed(hitB,p.m)}continue}
  if(p.kind==='arrow'){hgOrient(p.m,p.v);pos.addScaledVector(d,-.3)}else{p.m.rotation.set(0,Math.random()*6.28,Math.PI/2)}
  hgArrowRec(p.m,pos.x,pos.z,pos.y,p.kind==='arrow'?'arrow':'tknife');try{snd(900,.05,'square',.08)}catch(e){}}}
/* ---- holding things ---- */
function hgSetHeld(){const G=hgArms();['R','L'].forEach(k=>{const E=G[k].E;if(E.item){E.remove(E.item);E.item=null}});HGM.bw=null;const s=HGM.sel>=0?HGM.inv[HGM.sel]:null;HGM.hold=s?s.id:null;if(!s)return;const it=HGIT[s.id],m=hgModel(s.id,1);
 m.traverse(o=>{if(o.isMesh){o.renderOrder=41;o.frustumCulled=false}});const w=new THREE.Group();w.add(m);let hand=G.R.E;const V=(a,b,c)=>new THREE.Vector3(a,b,c),bs=(x,y,z)=>w.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));
 const blade=phi=>{const c=Math.cos(phi),s2=Math.sin(phi);bs(V(1,0,0),V(0,-c,-s2),V(0,s2,-c))};
 if(it.t==='shield'){hand=G.L.E;const th=2.4,c=Math.cos(th),s2=Math.sin(th);bs(V(-1,0,0),V(0,c,-s2),V(0,-s2,-c));w.position.set(0,-.2,-.03)}
 else if(it.t==='bow'){hand=G.L.E;bs(V(0,1,0),V(0,0,-1),V(-1,0,0));w.position.set(0,-.28,0);
  const d=HGI.bow,sB=it.len/(d.mx[1]-d.mn[1]),mat=new THREE.MeshBasicMaterial({color:0xf0ead8}),mk=()=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,1,4),mat);c.frustumCulled=false;c.renderOrder=42;m.add(c);return c},ar=hgArrowMesh();ar.traverse(o=>{if(o.isMesh){o.renderOrder=42;o.frustumCulled=false}});ar.rotation.y=Math.PI/2;m.add(ar);HGM.bw={s1:mk(),s2:mk(),ar,hy:it.len/2,tx:(d.mn[0]-d.mx[0])*sB}}
 else if(it.t==='melee'||it.t==='throw'){blade(it.thrust?.12:it.t==='throw'?.5:.8);w.position.set(0,-.27,0);if(!it.thrust)m.rotation.y=1.15}
 else{blade(1.2);w.position.set(0,-.28,0)}
 hand.add(w);hand.item=w}
function hgSeg(c,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||.001;c.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,0);c.scale.set(1,L,1);c.rotation.set(0,0,Math.atan2(-dx,dy))}
/* swing poses of the right arm: [upper x, upper y(turn), upper z(roll), elbow, forward/back] */
const hgIdle=[.7,0,0,.9,-.2];
const HGSW={slashRL:[[.55,-1.05,.5,.85,-.12],[1.05,1.05,-.45,.5,-.4]],slashLR:[[.6,1.0,-.45,.85,-.12],[1.05,-1.05,.5,.5,-.4]],overhead:[[2.35,0,0,.5,-.05],[.85,0,0,.4,-.42]],diag:[[1.95,-.85,.45,.5,-.1],[.55,.75,-.45,.55,-.4]],stab:[[.95,0,0,.55,.06],[1.3,0,0,.2,-.82]],throw:[[2.1,0,0,.4,-.05],[1.05,0,0,.2,-.4]]};
function hgPickStyle(it){HGM.cmb=(HGM.cmb||0)+1;const c=HGM.cmb;if(it.t==='throw')return'throw';if(it.thrust)return'stab';const L=it===HGIT.knife?['slashRL','stab','slashLR','diag']:it===HGIT.hammer?['overhead','slashRL','slashLR','slashRL']:it===HGIT.axe?['overhead','diag','slashRL','slashLR']:['slashRL','slashLR','diag','overhead'];return L[c%L.length]}
function hgMelee(it,style){const f=hgFwd();let hit=0;const one=it===HGIT.hammer&&style==='overhead',dm=(one?.75:1)*(HGM.inj&&HGM.inj.arm?.6:1);const wide=style==='slashRL'||style==='slashLR'||style==='diag'?.3:.55;
 for(const b of (one?HGM.bots.slice().sort((a,c)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(c.x-P.x,c.z-P.z)):HGM.bots)){if(b.dead||(one&&hit))continue;const dx=b.x-P.x,dz=b.z-P.z,d=Math.hypot(dx,dz);if(d>it.rng+.35||d<.01)continue;if((dx*f[0]+dz*f[1])/d<wide)continue;const tp=Math.tan(Math.max(-1.2,Math.min(1.2,P.pitch||0)));let rel=(P.y+1.6+tp*d)-b.y;if(style==='overhead')rel+=.3;if(style==='diag')rel+=(Math.random()-.5)*.8;if(rel<-.4||rel>2.4)continue;
  const z=hgZoneOf(rel);HGM.hz={z,sev:hgSharp[Object.keys(HGIT).find(k=>HGIT[k]===it)]||0};hgHurtBot(b,it.dmg*dm*(.9+Math.random()*.2),dx/d,dz/d);hit++;HGM.hit=.15}
 try{snd(hit?150:700,.1,hit?'sawtooth':'triangle',hit?.2:.08)}catch(e){}return hit}
const hgE=u=>u*u*(3-2*u),hgMix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const HGFIST={n:'FISTS',t:'melee',dmg:7,rate:.45,rng:1.9};
function hgHeldUpd(dt){if(HGM.typing&&hgCI.style.display==='none')HGM.typing=0;const G=hgArms(),R=G.R,L=G.L;R.rotation.order=L.rotation.order='YXZ';HGM.cool=Math.max(0,HGM.cool-dt);HGM.hit=Math.max(0,HGM.hit-dt);const s=HGM.sel>=0?HGM.inv[HGM.sel]:null,it=s?HGIT[s.id]:null,down=!!mb[0]&&!HGM.typing&&P.alive&&HGM.ph==='play';
 HGM.block=(it&&it.t==='shield'&&!!mb[2])?1:0;
 if(it&&(it.t==='melee'||it.t==='throw')&&down&&HGM.cool<=0&&HGM.atkT<=0){HGM.cool=it.rate;HGM.atkD=Math.max(.36,Math.min(.7,it.rate*.85));HGM.atkT=HGM.atkD;HGM.atkHit=0;HGM.atkIt=it;HGM.atkS=s;HGM.style=hgPickStyle(it);try{snd(420+Math.random()*120,.12,'triangle',.06)}catch(e){}}
 if(!it&&down&&HGM.sel<0&&HGM.cool<=0&&HGM.atkT<=0){HGM.cool=.45;HGM.atkD=.34;HGM.atkT=.34;HGM.atkHit=0;HGM.atkIt=HGFIST;HGM.atkS=null;HGM.style='punch';HGM.pH=1-(HGM.pH||0);try{snd(300,.08,'triangle',.05)}catch(e){}}
 let u=0;if(HGM.atkT>0){HGM.atkT-=dt;u=1-Math.max(0,HGM.atkT)/HGM.atkD;if(!HGM.atkHit&&u>=.46){HGM.atkHit=1;const a=HGM.atkIt;if(a.t==='throw'){const q=HGM.atkS;if(q&&q.n>0&&HGM.inv.includes(q)){hgShoot('tknife',1);q.n--;if(q.n<=0){HGM.inv.splice(HGM.inv.indexOf(q),1);HGM.sel=-1;hgSetHeld()}hgBarDirty()}}else hgMelee(a,HGM.style)}if(HGM.atkT<=0){HGM.atkT=0;u=0}}
 if(it&&it.t==='bow'){if(down&&HGM.arrows>0&&HGM.cool<=0){HGM.draw=Math.min(1,HGM.draw+dt/.85);HGM.drawing=1}else if(HGM.drawing&&!down){if(HGM.draw>.15&&HGM.arrows>0){hgShoot('arrow',HGM.draw);HGM.arrows--;HGM.cool=.35;hgBarDirty();HGM.snap=.12}HGM.draw=0;HGM.drawing=0}else if(!down){HGM.draw=0;HGM.drawing=0}if(down&&HGM.arrows<=0&&HGM.cool<=0){toast('NO ARROWS');HGM.cool=1}}
 else if(it&&it.t==='food'){if(down){HGM.useT+=dt;if(HGM.useT>=it.use){HGM.useT=0;hgApply(s,it)}}else HGM.useT=0}else{HGM.useT=0;HGM.draw=0}
 HGM.snap=Math.max(0,(HGM.snap||0)-dt);
 hgU.style.display=(HGM.useT>0||HGM.draw>0)?'block':'none';hgU.firstChild.style.width=(it&&it.t==='food'?HGM.useT/it.use:HGM.draw)*100+'%';
 const t=it?it.t:'',mv=Math.min(1,Math.hypot(P.vx||0,P.vz||0)/7),sw=Math.sin(HGM.aph||0);
 if(t==='melee'||t==='throw'){let p=hgIdle.slice();p[0]+=sw*.1*mv;p[3]+=Math.sin(performance.now()*.002)*.02;if(HGM.atkT>0||u>0){const W=HGSW[HGM.style]||HGSW.slashRL;if(u<.3)p=hgMix(p,W[0],hgE(u/.3));else if(u<.5)p=hgMix(W[0],W[1],hgE((u-.3)/.2));else if(u<.62)p=W[1].slice();else p=hgMix(W[1],hgIdle,hgE((u-.62)/.38))}
  R.rotation.x=p[0];R.rotation.y=p[1];R.rotation.z=p[2];R.E.rotation.x=p[3];R.position.z=p[4];R.position.x=.27;R.position.y=-.2}
 else if(t==='bow'){const d=HGM.draw,bw=HGM.bw;L.rotation.set(1.5,.18,0);L.E.rotation.x=.1;L.position.set(-.27+.06,-.17,-.4);R.rotation.set(1.3,.7-d*.1,.3);R.E.rotation.x=.55+d*.55;R.position.set(.27-d*.04,-.17,-.2+d*.12);
  if(bw){const nx=bw.tx+d*.13;hgSeg(bw.s1,[bw.tx,bw.hy],[HGM.snap>0?bw.tx:nx,0]);hgSeg(bw.s2,[HGM.snap>0?bw.tx:nx,0],[bw.tx,-bw.hy]);bw.ar.visible=HGM.arrows>0&&HGM.snap<=0;bw.ar.position.set(nx,0,0)}}
 else if(t==='shield'){const b=HGM.block;L.rotation.set(.85+b*.2,-.25+b*.3,0);L.E.rotation.x=1.55+b*.1;L.position.set(-.2+b*.1,-.14+b*.1,-.25-b*.1);R.rotation.set(.55,0,0)}
 else if(t==='food'){const k=it.use?HGM.useT/it.use:0;R.rotation.x=.7+k*.9;R.rotation.y=0;R.rotation.z=0;R.E.rotation.x=.9+k*1.0;R.position.y=-.2+k*.28;R.position.z=-.2}
 else{R.rotation.y=R.rotation.z=L.rotation.y=L.rotation.z=0;R.position.set(.27,-.2,R.position.z);L.position.set(-.27,-.2,L.position.z)}
 if(t!=='bow'&&t!=='shield'){L.rotation.y=L.rotation.z=0;L.position.set(-.27,L.position.y>-.15?-.2:L.position.y,L.position.z)}
 if(!it&&HGM.atkT>0&&HGM.style==='punch'){const A=HGM.pH?L:R,sg=HGM.pH?-1:1,I=[.55,0,0,.95,-.2],W=[.8,sg*.3,0,1.35,-.02],S=[1.45,-sg*.18,0,.12,-.66];let q;if(u<.3)q=hgMix(I,W,hgE(u/.3));else if(u<.55)q=hgMix(W,S,hgE((u-.3)/.25));else q=hgMix(S,I,hgE((u-.55)/.45));A.rotation.set(q[0],q[1],q[2]);A.E.rotation.x=q[3];A.position.z=q[4];A.position.x=sg*.27}}
/* ---- every frame: limbs, plus spectators sponsoring ---- */
{const _s=hgS2;hgS2=function(dt){_s(dt);hgPartsUpd(dt)}}
{const _c=hgS2Clear;hgS2Clear=function(){_c();HGM.parts.forEach(p=>sc.remove(p.m));HGM.parts=[];HGM.dec.forEach(o=>sc.remove(o.m));HGM.dec=[]}}
/* sponsor and supply-drop buttons for spectators */
{const row=document.createElement('div');row.className='row';row.style.flexWrap='wrap';row.style.justifyContent='center';[['🍞 BREAD 100','bread',100],['💧 WATER 50','water',50],['➕ MEDKIT 200','medkit',200],['🔱 TRIDENT 350','trident',350]].forEach(a=>{const d=document.createElement('div');d.className='bt g';d.textContent=a[0];d.onclick=()=>hgSponsor(a[1],a[2]);row.appendChild(d)});const sd=document.createElement('div');sd.className='bt g';sd.textContent='📦 SUPPLY DROP';sd.onclick=()=>hgSpecSupply();row.appendChild(sd);hgSp.appendChild(row)}
function hgSponsor(id,price){const s=HGM.spec,b=s&&s.b;if(!(s&&s.on&&b&&!b.dead))return;if((SV.coins||0)<price){toast('NOT ENOUGH COINS (NEED '+price+')');return}SV.coins-=price;try{sv()}catch(e){}hgDrop(b.x+(Math.random()-.5)*2.6,b.z+(Math.random()-.5)*2.6,[[id,1]],false,b);toast('SPONSORED '+b.name+': '+HGIT[id].n+' (-'+price+' COINS)')}
function hgSpecSupply(){const s=HGM.spec,b=s&&s.b;if(!(s&&s.on&&b))return;if(HGM.sdT&&HGM.clock-HGM.sdT<90){toast('SUPPLY DROP READY IN '+Math.ceil(90-(HGM.clock-HGM.sdT))+' S');return}HGM.sdT=HGM.clock;const a=Math.random()*6.283,r=12+Math.random()*14;hgDrop(b.x+Math.cos(a)*r,b.z+Math.sin(a)*r,[['medkit',1],['water',2],['bread',2],[['sword','axe','spear','bow','hammer','shield'][(Math.random()*6)|0],1]],false);toast('A SUPPLY PARACHUTE IS FALLING NEAR '+b.name)}
