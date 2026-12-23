/* ===== CHAT B: hg82 = realistic deaths for the soldiers: the knees give, the body falls away from the shot (to a side that
   has room), hits the floor and stays still in a natural lying pose: arms on the floor, legs bent a little, nothing in the air ===== */
const DTH={V:(x,y,z)=>new THREE.Vector3(x,y,z)};
/* relaxed body, standing, local frame (facing +z), feet on y=0; same point order as skel() */
function dthRelax(s){const V=DTH.V,a=s.arm,k=s.knee;return[V(0,.95,0),V(0,1.36,.02),V(0,1.53,.03),V(0,1.68,.04),V(-.2,1.45,0),V(.2,1.45,0),V(-.25-a*.08,1.2,-.06),V(.25+a*.06,1.2,-.06),V(-.29-a*.14,.98,.07+a*.06),V(.29+a*.1,.98,.08),V(-.12,.93,0),V(.12,.93,0),V(-.14,.5,.04+k*.12),V(.13,.5,.03),V(-.15,.06,-.02+k*.1),V(.15,.06,0)]}
function dthStart(b,dir){try{if(!b||!b.m||!b.m.sol)return;const P0=skel(b.ph||0,b.mvv||0);const yaw=b.g.rotation.y||0;/* startRag has already moved g to the origin: keep where he stood */
 const x=b.pts?b.pts[0].x:b.x,z=b.pts?b.pts[0].z:b.z;let d=new THREE.Vector3(dir?dir.x:0,0,dir?dir.z:1);if(d.lengthSq()<1e-4)d.set(Math.sin(yaw),0,Math.cos(yaw)).negate();d.normalize();
 /* pick a direction with room to fall into (away from the shot first) */
 const tries=[0,.6,-.6,1.2,-1.2,Math.PI];let fd=d.clone();for(const a of tries){const t=d.clone().applyAxisAngle(DTH.V(0,1,0),a);let ok=true;for(const r of[.6,1.1,1.6]){const px=x+t.x*r,pz=z+t.z*r;try{if(blocked(px,pz,0,.9,.22)){ok=false;break}}catch(e){}}if(ok){fd=t;break}}
 const g0=(()=>{try{return groundAt(x,z,(b.ly||0)+.3,.3)}catch(e){return 0}})();
 const st={arm:Math.random(),knee:Math.random()};const kneel=false;
 b.death={t0:performance.now(),t:0,dur:kneel?1.25:.95,kneel,x,z,y:g0,yaw,fd,P0:P0.map(p=>p.clone()),st,side:Math.random()<.5?-1:1}}catch(e){console.error('dthStart',e)}}
function dthPose(b){const D=b.death;const t=Math.min(1,D.t/D.dur);const V=DTH.V;
 /* local frame: body forward (+z local) is the soldier's facing; the fall direction is expressed in that frame */
 const cy=Math.cos(D.yaw),sy=Math.sin(D.yaw);const toL=v=>V(v.x*cy-v.z*sy,0,v.x*sy+v.z*cy);const fl=toL(D.fd);/* fall dir in local */
 const R=dthRelax(D.st);
 /* phase 1: legs give way (crouch), arms drop; phase 2: the body tips over the feet and accelerates to the floor */
 const p1=D.kneel?.45:.22;const a=Math.min(1,t/p1),ea=a*a*(3-2*a);const b2=Math.max(0,(t-p1)/(1-p1)),fall=b2*b2;
 const drop=D.kneel?.45*ea:.18*ea;
 const axis=V(fl.z,0,-fl.x).normalize();/* tip around this axis, pivot at the feet */const ang=fall*Math.PI/2*.98;const piv=V(-fl.x*.05,0,-fl.z*.05);
 const out=R.map((p,i)=>{const q=D.P0[i].clone().lerp(p,Math.min(1,ea*1.2));/* start pose blended into the relaxed one */
  if(i<10)q.y-=drop;else if(i<12)q.y-=drop;else if(i<14){q.y-=drop*.55;q.addScaledVector(fl,-drop*.35*(D.kneel?-1:1))}
  if(D.kneel&&i>=12&&i<14){q.addScaledVector(fl,.25*ea)}
  const r=q.clone().sub(piv);if(i>=14){r.applyAxisAngle(axis,ang*.15)}else if(i>=12){r.applyAxisAngle(axis,ang*(D.kneel?.4:.75))}else r.applyAxisAngle(axis,ang);return r.add(piv)});
 /* on the floor: nothing below the ground, nothing high in the air; arms and legs rest on the ground */
 const rest=[.14,.15,.13,.12,.14,.14,.07,.07,.05,.05,.13,.13,.1,.1,.07,.07];
 out.forEach((p,i)=>{const lo=rest[i];if(b2>.85){const k=(b2-.85)/.15;p.y=p.y+(Math.min(p.y,lo+.08)-p.y)*k}if(p.y<lo)p.y=lo});
 /* local -> world */
 return out.map(p=>V(p.x*cy+p.z*sy+D.x,p.y+D.y,-p.x*sy+p.z*cy+D.z))}
{const _r=startRag;startRag=function(b,dir){const r=_r.apply(this,arguments);if(b&&b.m&&b.m.sol)dthStart(b,dir);return r}}
{const _sb=spawnBot;spawnBot=function(b){try{if(b&&b.m){b.m.bot=b;if(b.death&&b.dead&&b.m.sol){b.death.t=1e3;b.m.pose(dthPose(b))}}}catch(e){}if(b)b.death=null;return _sb.apply(this,arguments)}}
/* drive the pose while dying (the ragdoll points are ignored for the soldier) */
{const _sd=solDrive;solDrive=function(r,P){const b=r.bot;if(b&&b.dead&&b.death){b.death.t=Math.max(b.death.t,(performance.now()-b.death.t0)/1000);const Pd=dthPose(b);if(r.gun)r.gun.visible=false;if(r.sol.pistol)r.sol.pistol.visible=false;solPose(r.sol,Pd,{relax:1});return}return _sd(r,P)}}
(function dthLoop(){requestAnimationFrame(dthLoop);try{for(const b of bots){if(b.dead&&b.death&&b.death.t<b.death.dur+.2&&b.m&&b.m.sol)b.m.pose(b.pts||skel(0,0))}}catch(e){}})();
