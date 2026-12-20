/* ===== shared arrows, shared weather, smarter shield and bow bots ===== */
function hgFlatMesh(m){let g;if(m.id==='arrow')g=hgArrowMesh();else g=hgModel(m.id,1);g.position.set(+m.x,+m.y,+m.z);if(m.q)g.quaternion.set(m.q[0],m.q[1],m.q[2],m.q[3]);g.traverse(o=>{if(o.isMesh)o.frustumCulled=false});sc.add(g);return g}
{const _a=hgArrowRec;hgArrowRec=function(m,x,z,y,id){const rec=_a(m,x,z,y,id);if(HGM.seed==null||HGN.mode==='view')return rec;
  if(HGN.evU!=null)rec.uid=HGN.evU;else if(HGN.live&&HGN.mode==='guest')rec.uid=-(++HGN.tmp);else rec.uid=HGN.uid++;
  if(!HGN.evMode&&HGN.live&&(HGN.mode==='host'||HGN.mode==='guest')&&(rec.id==='arrow'||rec.id==='tknife')){const q=m.quaternion,msg={fl:1,id:rec.id,x:r1(m.position.x),z:r1(m.position.z),y:r1(m.position.y),q:[q.x,q.y,q.z,q.w].map(v=>Math.round(v*1000)/1000)};
   if(HGN.mode==='host')hgSend(Object.assign({t:'hg',a:'ia',u:rec.uid,f:rec.from||0,tmp:rec.tmpFrom||0},msg));else hgSend(Object.assign({t:'hg',a:'drop',tmp:Math.abs(rec.uid)},msg))}
  return rec}}
/* storm and fog the admin starts are felt by everybody */
function hgWeatherSync(s){if(s.sv>0&&!(HGM.storm>0)){HGM.storm=s.sv;toast('A STORM ROLLS IN')}if(s.fg>0&&!(HGM.fogT>0))HGM.fogT=s.fg}
/* a shield bot turns to face whoever hits it, so the shield actually does its job */
{const _h=hgHurtBot;hgHurtBot=function(b,dmg,dx,dz,why){if(b&&b.shield&&!b.dead&&!b.human&&!HGM.guest&&!HGM.view){const a=HGM.atkr||P;if(a&&Math.random()<.75){const t=Math.atan2(a.x-b.x,a.z-b.z);b.yaw=t}}return _h.apply(this,arguments)}}
/* bow bots: keep their distance, and walk over to pick their arrows back up */
function hgBotBowCare(b,dt){if(b.dead||!b.wep||HGIT[b.wep].t!=='bow'||HGM.ph!=='play')return;b.bowT=(b.bowT||0)-dt;if(b.bowT>0)return;b.bowT=.7;
 const e=b.enemy;if(e&&!e.dead){const d=Math.hypot(e.x-b.x,e.z-b.z);if(d<5.2&&(b.arrows||0)>0&&!(b.hp<150)){const dx=b.x-e.x,dz=b.z-e.z,l=Math.hypot(dx,dz)||1,gx=b.x+dx/l*12,gz=b.z+dz/l*12;if(hgFree(gx,gz)){b.goal=[gx,gz];b.why='flee';b.gt=1.6;b.idle=0}}return}
 if((b.arrows||0)<4){let best=null,bd=32;for(const r of HGM.gi){if(r.id!=='arrow')continue;const d=Math.hypot(r.x-b.x,r.z-b.z);if(d<bd){bd=d;best=r}}
  if(best){if(bd<1.6){b.arrows=(b.arrows||0)+1;hgGiRemove(best)}else{b.goal=[best.x,best.z];b.why='horn';b.gt=3;b.idle=0}}}}
{const _o=hgBotUpd;hgBotUpd=function(b,dt){if(!HGM.view&&!HGM.guest&&!b.human){try{hgBotBowCare(b,dt)}catch(e){}}_o(b,dt)}}
