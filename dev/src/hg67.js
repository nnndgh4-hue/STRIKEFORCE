/* ===== CHAT B · MAPS: hg67 = no floating signs: every sign is pressed onto the wall behind it, or gets a bracket / post that holds it up ===== */
const MNSG=[];
{const _sg=Sg;Sg=function(txt,x,y,z,ry,w,h,fg,bg,o){const n0=sc.children.length;_sg.apply(this,arguments);if(MZ.dry)return;const m=sc.children[sc.children.length-1];if(sc.children.length>n0&&m&&m.isMesh)MNSG.push({m,w,h})}}
function mnInCol(x,y,z){/* visible solid geometry only (not glass, glow strips or collision-only boxes) */for(const r of MZ.rec){if(r[7]==='g'||r[7]==='e')continue;if(x>r[0]&&x<r[2]&&z>r[1]&&z<r[3]&&y>r[4]&&y<r[5])return{hi:r[5]}}return null}
function mnFixSigns(){for(const s of MNSG){const m=s.m,p=m.position,ry=m.rotation.y,nx=Math.sin(ry),nz=Math.cos(ry),tx=Math.cos(ry),tz=-Math.sin(ry),hw=s.w*.42;let y=p.y;
  const touch=(dir,off,yy)=>[-hw,0,hw].every(u=>mnInCol(p.x+tx*u+nx*dir*off,yy,p.z+tz*u+nz*dir*off));
  let hit=null;
  /* a wall right behind (or in front of) it, at its height or anywhere below it */
  for(let dy=0;dy<=5&&!hit;dy+=.1)for(const dir of[1,-1]){for(let off=.03;off<=.7;off+=.03)if(touch(dir,off,y-dy)){hit={dir,off,dy};break}if(hit)break}
  const plate=(yy)=>Bn(p.x-Math.abs(tx)*s.w/2-Math.abs(nx)*.05,p.z-Math.abs(tz)*s.w/2-Math.abs(nz)*.05,p.x+Math.abs(tx)*s.w/2+Math.abs(nx)*.05,p.z+Math.abs(tz)*s.w/2+Math.abs(nz)*.05,yy-s.h/2-.05,yy+s.h/2+.05,'#15151b');
  if(hit){const c=mnInCol(p.x+nx*hit.dir*hit.off,y-hit.dy,p.z+nz*hit.dir*hit.off),top=c?c.hi:y;
   /* press it onto the wall face, text facing out */
   const t=hit.off-.03;p.x+=nx*hit.dir*t;p.z+=nz*hit.dir*t;if(hit.dir>0)m.rotation.y+=Math.PI;
   if(y+s.h/2>top-.1){const ny=top-s.h/2-.18;if(ny-s.h/2>=1.4){y=ny}else{/* wall too low: a rooftop sign frame */[-1,1].forEach(k=>{const x=p.x+tx*k*s.w*.42,z=p.z+tz*k*s.w*.42;Bn(x-.05,z-.05,x+.05,z+.05,top,y-s.h/2,'#2c2f36')});Bn(p.x-Math.abs(tx)*s.w/2,p.z-Math.abs(tz)*s.w/2,p.x+Math.abs(tx)*s.w/2,p.z+Math.abs(tz)*s.w/2,y-s.h/2-.12,y-s.h/2-.05,'#2c2f36')}}
   p.y=y;/* plate sits between the sign and the wall */const bx=p.x,bz=p.z;p.x-=nx*hit.dir*.0;plate(y);const out=-hit.dir;p.x=bx+nx*out*.06;p.z=bz+nz*out*.06;continue}
  /* nothing to sit on: hang it from what is above, or stand it on posts */
  let top=null;for(let t=.1;t<6;t+=.1)if(mnInCol(p.x,y+s.h/2+t,p.z)){top=y+s.h/2+t;break}
  plate(y);const ends=[-1,1].map(k=>[p.x+tx*k*s.w*.4,p.z+tz*k*s.w*.4]);p.x+=nx*.07;p.z+=nz*.07;
  if(top)ends.forEach(([x,z])=>Bn(x-.02,z-.02,x+.02,z+.02,y+s.h/2,top,'#3a3d44'));
  else ends.forEach(([x,z])=>B(x-.06,z-.06,x+.06,z+.06,0,y-s.h/2,'#3a3d44',{cat:'p'}))}
 MNSG.length=0}
for(const k in MD){const d=MD[k];if(!d||!d.pve)continue;const p0=d.pve;d.pve=function(){MNSG.length=0;p0.apply(this,arguments);try{if(!MZ.dry&&!window.MNSGOFF)mnFixSigns()}catch(e){console.error('signs',e)}};
 if(d.pvp&&d.pvp.build){const b0=d.pvp.build;d.pvp.build=function(){MNSG.length=0;b0.apply(this,arguments);try{if(!MZ.dry&&!window.MNSGOFF)mnFixSigns()}catch(e){console.error('signs',e)}}}}
