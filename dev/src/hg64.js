/* ===== CHAT B · MAPS: hg64 = tracks in the snow (FROSTPOINT) and sand (OUTPOST): boot prints, slide streaks and landing marks that stay a while ===== */
const MNTR={maps:{frost:{c:0x8796ac,o:.62},outpost:{c:0x7a5e3a,o:.55}},ims:null,n:[0,0,0],last:new Map(),air:0,minVy:0,k:null};
function mnTrTex(kind){const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');
 if(kind===0){/* boot print: sole with lugs and a heel, soft edges */g.filter='blur(1.2px)';g.fillStyle='#fff';g.beginPath();g.ellipse(32,40,17,30,0,0,6.283);g.fill();g.beginPath();g.ellipse(32,100,14,18,0,0,6.283);g.fill();g.filter='none';
  g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.45)';for(let y=18;y<66;y+=8)for(let x=20;x<46;x+=9)g.fillRect(x,y,5,3);for(let y=90;y<112;y+=7)for(let x=22;x<44;x+=8)g.fillRect(x,y,4,3)}
 else if(kind===1){/* slide: a long smeared trench with grooves */g.filter='blur(2px)';const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.2,'#fff');gr.addColorStop(.85,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(8,0,48,128);g.filter='none';g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.35)';for(let x=12;x<54;x+=6)g.fillRect(x,0,2,128)}
 else{/* landing: two deep prints side by side and a scuffed ring */g.filter='blur(1.5px)';g.fillStyle='#fff';[22,42].forEach(x=>{g.beginPath();g.ellipse(x,52,9,24,0,0,6.283);g.fill();g.beginPath();g.ellipse(x,94,8,11,0,0,6.283);g.fill()});g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=5;g.beginPath();g.ellipse(32,70,28,52,0,0,6.283);g.stroke()}
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function mnTrInit(){if(MNTR.ims)return;const sz=[[.16,.32],[.55,1.0],[.62,.95]],N=S.gfx==='high'?420:S.gfx==='low'?70:220;MNTR.N=N;
 MNTR.ims=[0,1,2].map(k=>{const g=new THREE.PlaneGeometry(sz[k][0],sz[k][1]);g.rotateX(-Math.PI/2);const m=new THREE.MeshLambertMaterial({map:mnTrTex(k),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,color:0x8796ac,opacity:.62}),im=new THREE.InstancedMesh(g,m,k?Math.max(20,N/6|0):N);
  im.count=0;im.frustumCulled=false;im.receiveShadow=true;im.renderOrder=1;sc.add(im);return im})}
const mnTrO=new THREE.Object3D();
function mnTrAdd(k,x,z,yaw,s){const im=MNTR.ims[k],cap=im.instanceMatrix.count;const i=MNTR.n[k]%cap;MNTR.n[k]++;mnTrO.position.set(x,.014+(MNTR.n[k]%7)*.0004,z);mnTrO.rotation.set(0,yaw,0);mnTrO.scale.setScalar(s||1);mnTrO.updateMatrix();im.setMatrixAt(i,mnTrO.matrix);im.count=Math.min(cap,MNTR.n[k]);im.instanceMatrix.needsUpdate=true}
/* a walker leaves a print every step, alternating feet; sliding leaves streaks */
/* only outdoors on the open ground: nothing under a roof */
function mnTrOpen(x,z){for(const c of cols)if(x>c.a&&x<c.b&&z>c.c&&z<c.d&&c.lo>1.6)return false;return true}
function mnTrWalker(id,x,y,z,slide){if(y>.08)return;const L=MNTR.last.get(id);if(!L){MNTR.last.set(id,{x,z,f:0});return}const dx=x-L.x,dz=z-L.z,d=Math.hypot(dx,dz);if(d>4){L.x=x;L.z=z;return}
 const need=slide?.38:.72;if(d<need)return;const yaw=Math.atan2(dx,dz);if(!mnTrOpen(x,z)){L.x=x;L.z=z;return}
 if(slide)mnTrAdd(1,x-dx/d*.25,z-dz/d*.25,yaw,1);else{L.f^=1;const sx=Math.cos(yaw)*(L.f?.13:-.13),sz=-Math.sin(yaw)*(L.f?.13:-.13);mnTrAdd(0,x+sx,z+sz,yaw,.95+Math.random()*.1)}L.x=x;L.z=z}
(function mnTrLoop(){requestAnimationFrame(mnTrLoop);try{const k=typeof curMap!=='undefined'?curMap:'',base=mzBase(k),cfg=MNTR.maps[base];
 if(MNTR.ims){const on=!!cfg&&state==='play'&&!(typeof HGM!=='undefined'&&HGM.on);MNTR.ims.forEach(im=>im.visible=on)}
 if(k!==MNTR.k){MNTR.k=k;if(MNTR.ims){MNTR.n=[0,0,0];MNTR.ims.forEach(im=>im.count=0)}MNTR.last.clear()}
 if(!cfg||state!=='play')return;mnTrInit();MNTR.ims.forEach(im=>{if(im.material.color.getHex()!==cfg.c){im.material.color.setHex(cfg.c);im.material.opacity=cfg.o}});
 /* you */if(P.alive){const sl=typeof SL!=='undefined'&&SL.k>.3;mnTrWalker('P',P.x,P.y||0,P.z,sl);
  if(!P.ground){MNTR.air=1;MNTR.minVy=Math.min(MNTR.minVy,P.vy||0)}else if(MNTR.air){if(MNTR.minVy<-6&&(P.y||0)<.08&&mnTrOpen(P.x,P.z))mnTrAdd(2,P.x,P.z,P.yaw||0,1);MNTR.air=0;MNTR.minVy=0}}
 /* bots (not on Low) */if(S.gfx!=='low')for(const b of bots){if(b.dead||!b.g||!b.g.visible)continue;mnTrWalker(b,b.x,b.g.position.y||0,b.z,false)}}catch(e){}})();
