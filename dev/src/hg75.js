/* ===== realistic movement: bots speed up and slow down, steps match the real walking speed, nobody walks through anybody ===== */
const RMX={acc:7,dec:12,rad:.36,er:0};
/* step length grows with speed; foot swing is sized so a planted foot moves back exactly as fast as the body moves forward (no skating) */
function rmxL(v){return .62+.17*Math.min(v,8)}
function rmxAmp(v,run){return Math.min(1.1,(rmxL(v)/Math.PI)/(.85*(.6+.35*(run?1:0))))}
{const _u=updBot;updBot=function(b,dt){
 if(b.dead||b.cl||b.isRag||b.boss||b.park||b.qte||HGM.on||!(dt>0)||dt>.2){b.hv=0;return _u.apply(this,arguments)}
 const ox=b.x,oz=b.z,oph=b.ph||0;const r=_u.apply(this,arguments);
 try{if(b.dead||b.cl||(b.ly||0)>.05)return r;let dx=b.x-ox,dz=b.z-oz;const dist=Math.hypot(dx,dz);if(dist>2){b.hv=0;return r}
  const sp=dist/dt;let vs=b.hv||0;const a=sp>vs?RMX.acc:RMX.dec;vs=Math.max(vs-a*dt,Math.min(vs+a*dt,sp));
  if(dist>1e-4)b.hd=Math.atan2(dx,dz);
  if(b.hd!==undefined&&vs>.02){const nx=ox+Math.sin(b.hd)*vs*dt,nz=oz+Math.cos(b.hd)*vs*dt;
   if(!blocked(nx,nz,0,1.8,.4)){b.x=nx;b.z=nz}else if(!blocked(nx,oz,0,1.8,.4)){b.x=nx;b.z=oz}else if(!blocked(ox,nz,0,1.8,.4)){b.x=ox;b.z=nz}else{b.x=ox;b.z=oz;vs=0}
   b.g.position.set(b.x,b.g.position.y,b.z)}
  b.hv=vs;
  if(vs>.9&&b.hd!==undefined)b.g.rotation.y=b.hd; /* body faces the way it runs (the turn limiter in hg85 eases it round) */
  if(vs>.06){const amp=Math.min(1,vs/.9)*rmxAmp(vs,b.run);b.ph=oph+dt*Math.PI*vs/rmxL(vs);b.mvv=amp;b.m.pose(skel(b.ph,amp,b))}else b.mvv=0
 }catch(e){if(!RMX.er){RMX.er=1;console.log('rmx',e)}}return r}}
/* nobody walks through anybody: bots, the player and other online players push apart (small overlap per frame) */
function rmxSep(dt){if(HGM.on||state!=='play')return;const A=[];for(const b of bots)if(!b.dead&&!b.park&&!b.cl&&b.g&&b.g.visible!==false&&(b.ly||0)<.6)A.push(b);const R2=RMX.rad*2;
 for(let i=0;i<A.length;i++){const a=A[i];for(let j=i+1;j<A.length;j++){const c=A[j],dx=c.x-a.x,dz=c.z-a.z,d=Math.hypot(dx,dz);if(d<R2&&d>1e-4){const p=(R2-d)*.5,ux=dx/d,uz=dz/d;
   if(!blocked(a.x-ux*p,a.z-uz*p,0,1.8,.4)){a.x-=ux*p;a.z-=uz*p}if(!blocked(c.x+ux*p,c.z+uz*p,0,1.8,.4)){c.x+=ux*p;c.z+=uz*p}a.g.position.x=a.x;a.g.position.z=a.z;c.g.position.x=c.x;c.g.position.z=c.z}
   else if(d<=1e-4){c.x+=.05;a.x-=.05}}}
 if(P.alive){for(const a of A){if(Math.abs(P.y-(a.ly||0))>1.3)continue;const dx=P.x-a.x,dz=P.z-a.z,d=Math.hypot(dx,dz),R3=RMX.rad+.32;if(d<R3&&d>1e-4){const p=R3-d,ux=dx/d,uz=dz/d;
   // the player is pushed out first, the bot only gives way a little
   if(!blocked(P.x+ux*p*.8,P.z,P.y,P.y+1.7,.3))P.x+=ux*p*.8;if(!blocked(P.x,P.z+uz*p*.8,P.y,P.y+1.7,.3))P.z+=uz*p*.8;
   if(!blocked(a.x-ux*p*.2,a.z-uz*p*.2,0,1.8,.4)){a.x-=ux*p*.2;a.z-=uz*p*.2;a.g.position.x=a.x;a.g.position.z=a.z}}}
  try{if(MP.on)for(const id in MP.pl){const q=MP.pl[id];if(!q.init||!q.al||q.rag)continue;if(Math.abs(P.y-q.y)>1.3)continue;const dx=P.x-q.x,dz=P.z-q.z,d=Math.hypot(dx,dz),R3=.64;if(d<R3&&d>1e-4){const p=(R3-d)*.5,ux=dx/d,uz=dz/d;if(!blocked(P.x+ux*p,P.z+uz*p,P.y,P.y+1.7,.3)){P.x+=ux*p;P.z+=uz*p}}}}catch(e){}}}
/* online players: foot cadence matches their real speed */
function rmxMP(dt){try{if(!MP.on)return;for(const id in MP.pl){const p=MP.pl[id];if(!p.init||p.rag||!p.al)continue;const sp=Math.min(p.sp||0,7);const want=Math.PI*sp/rmxL(sp),had=7*(p.mv||0)*((p.sp||0)>6?1.5:1);if(!p.sl&&!p.cr)p.ph+=dt*(want-had)*(sp>.2?1:0)}}catch(e){}}
{const _m=mfUpd;let lt=performance.now();mfUpd=function(){_m();const n=performance.now(),dt=Math.min(.1,(n-lt)/1000);lt=n;try{rmxSep(dt);rmxMP(dt)}catch(e){if(!RMX.er2){RMX.er2=1;console.log('rmxSep',e)}}}}
