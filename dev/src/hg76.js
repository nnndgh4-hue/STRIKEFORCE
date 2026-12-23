/* ===== CHAT B · MAPS: hg76 = atmosphere: neon glow and wet-street reflections, icicles and snow on frost, sand drifts on outpost, sunbeams in the mansion (looks only) ===== */
function mnGlowTex(){if(mnGlowTex.t)return mnGlowTex.t;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.35,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return mnGlowTex.t=new THREE.CanvasTexture(c)}
function mnStreakTex(){if(mnStreakTex.t)return mnStreakTex.t;const c=document.createElement('canvas');c.width=32;c.height=128;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.filter='blur(3px)';g.fillRect(6,0,20,128);return mnStreakTex.t=new THREE.CanvasTexture(c)}
/* neon: every glowing strip and sign gets a soft halo, and a coloured streak on the wet street below it */
function mnNeonGlow(){if(MZ.dry||S.gfx==='low')return;let n=0;
 for(const r of MZ.rec){if(r[7]!=='e'||n>90)continue;const x=(r[0]+r[2])/2,y=(r[4]+r[5])/2,z=(r[1]+r[3])/2,w=Math.max(r[2]-r[0],r[3]-r[1]);if(w<.3)continue;const col=new THREE.Color(r[6]);
  const h=new THREE.Mesh(new THREE.PlaneGeometry(w+1.4,1.6),new THREE.MeshBasicMaterial({map:mnGlowTex(),color:col,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,fog:true}));h.position.set(x,y,z);h.userData.bill=1;sc.add(h);
  if(y<9&&groundAt(x,z,0,.3)<.05){const s=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w,3)+.4,Math.min(6,y*1.4)),new THREE.MeshBasicMaterial({map:mnStreakTex(),color:col,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false}));
   s.rotation.x=-Math.PI/2;s.position.set(x,.03,z);s.userData.streak=1;sc.add(s)}n++}}
/* halos face the camera; streaks run toward the camera like real reflections */
(function mnBill(){requestAnimationFrame(mnBill);try{if(typeof curMap==='undefined'||mzBase(curMap)!=='neon'||!MAPS[curMap]||!MAPS[curMap].o)return;for(const o of MAPS[curMap].o){if(o.userData.bill)o.quaternion.copy(cam.quaternion);else if(o.userData.streak){const dx=cam.position.x-o.position.x,dz=cam.position.z-o.position.z;o.rotation.set(-Math.PI/2,0,Math.atan2(dx,dz)+Math.PI)}}}catch(e){}})();
/* frost: snow lying on top of walls and roofs, icicles hanging from roof edges */
function mnFrostSnow(){if(MZ.dry)return;let n=0;for(const r of MZ.rec.slice()){if(r[7]==='g'||r[7]==='e'||n>320)continue;const w=r[2]-r[0],d=r[3]-r[1];if(r[5]<1||w*d<.2)continue;
  /* snow on top */Bn(r[0]-.03,r[1]-.03,r[2]+.03,r[3]+.03,r[5],r[5]+.06+Math.random()*.05,['#f4f8fc','snow']);n++;
  /* icicles under edges of roofs above head height */if(r[4]>2.2&&r[5]-r[4]<.8&&Math.min(w,d)>2){const ax=w>d;for(const sd of[0,1]){const L=ax?w:d;for(let u=.3;u<L-.3;u+=.25+Math.random()*.5){if(Math.random()<.45)continue;const h=.12+Math.random()*.38,x=ax?r[0]+u:(sd?r[2]:r[0]),z=ax?(sd?r[3]:r[1]):r[1]+u;Cy(x,z,.025+Math.random()*.02,r[4]-h,r[4],['#dfeefa','conc','gl'],{n:5,r1:.002,nc:1})}}}}}
/* outpost: sand blown up against walls */
function mnSandDrifts(){if(MZ.dry||S.gfx==='low')return;let n=0;for(const c of cols.slice()){if(n>40)break;if(c.hi-c.lo<2.2||c.lo>.1)continue;const ax=c.b-c.a>c.d-c.c,len=ax?c.b-c.a:c.d-c.c;if(len<3||Math.random()<.5)continue;const sd=Math.random()<.5?1:-1,u=1.3+Math.random()*(len-2.6);
  const x=ax?c.a+u:(sd>0?c.b+.55:c.a-.55),z=ax?(sd>0?c.d+.55:c.c-.55):c.c+u,r=ax?(sd>0?0:1):(sd>0?2:3);if(!mnFree(x-1.2,z-1.2,x+1.2,z+1.2,.02,1.8,c)||groundAt(x,z,0,.3)>.05)continue;mnM('drift',x,z,{r,c:'#d9be8c',hi:1});n++}}
/* mansion: dusty sunbeams through the windows (on the sunny side) */
function mnBeams(){if(MZ.dry||S.gfx==='low')return;const c=document.createElement('canvas');c.width=64;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(255,240,210,.0)');gr.addColorStop(.15,'rgba(255,240,210,.55)');gr.addColorStop(1,'rgba(255,240,210,0)');g.fillStyle=gr;g.fillRect(0,0,64,256);const t=new THREE.CanvasTexture(c);
 const mat=new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
 /* the sun comes from (-35,45,28): beams through the front windows (z = +16) slanting into the rooms */
 const D=16,xs=[-20.5,-14.3,-11,-4.5,4.5,11,14.3,20.5];for(const fy of[0,3.6])for(const x of xs){if(Math.random()<.35)continue;const L=4.5,m=new THREE.Mesh(new THREE.PlaneGeometry(1.3,L),mat);m.position.set(x+.9,fy+1.75-.9,D-L*.38);m.rotation.set(-.95,0,0);m.rotation.y=.35;sc.add(m);
  const m2=m.clone();m2.rotation.y=.35+Math.PI/2;sc.add(m2)}}
{const add=(k,f)=>{const d=MD[k];if(!d)return;const p0=d.pve;d.pve=function(){p0.apply(this,arguments);try{f()}catch(e){console.error('atmos',e)}}};
 add('neon',mnNeonGlow);add('frost',mnFrostSnow);add('outpost',mnSandDrifts);add('metro',mnBeams)}
