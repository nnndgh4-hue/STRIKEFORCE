/* ===== believable blood (Medium/High get the full version; Low keeps the simple one) =====
   wet, glossy blood that catches light and slowly goes matte and dark as it dries; a raised rim where pools meet the ground;
   sharper, finer splatter; drops that fly stretched along their path and splat where they land; pools that run downhill;
   red mist on hits; wet wounds; blood on your screen that runs down and fades */
function hgGoreNrm(kind,v){const k='n'+kind+v;if(HGGT[k])return HGGT[k];const src=hgGoreTex(kind,v).image,W=src.width,c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d');
 g.filter='blur('+Math.max(1,W/96)+'px)';g.drawImage(src,0,0);g.filter='none';const d=g.getImageData(0,0,W,W).data,o=g.createImageData(W,W),A=(x,y)=>{x=x<0?0:x>=W?W-1:x;y=y<0?0:y>=W?W-1:y;const a=d[(y*W+x)*4+3]/255;return a*a*(3-2*a)};
 for(let y=0;y<W;y++)for(let x=0;x<W;x++){const dx=(A(x-1,y)-A(x+1,y))*3.2,dy=(A(x,y-1)-A(x,y+1))*3.2,l=Math.hypot(dx,dy,1),i=(y*W+x)*4;o.data[i]=(dx/l*.5+.5)*255;o.data[i+1]=(-dy/l*.5+.5)*255;o.data[i+2]=(1/l*.5+.5)*255;o.data[i+3]=255}
 g.putImageData(o,0,0);return HGGT[k]=new THREE.CanvasTexture(c)}
/* fresh: deep red and glassy; tacky: darker, softer shine; dried: brown-black and matte */
const HGBLWET=[{c:0x6e3434,r:.12,e:.6},{c:0x5a2e2b,r:.36,e:.45},{c:0x3c2a26,r:.82,e:.05}];
{const _gm=hgGoreMat;hgGoreMat=function(kind,v,st,dbl){if(!hgWorldOn())return _gm(kind,v,st,dbl);const k='w'+kind+v+'_'+st+(dbl?'d':'');if(HGGM[k])return HGGM[k];const W=HGBLWET[st];
 const mt=hgGoreTex(kind,v);if(mt.encoding!==THREE.sRGBEncoding){mt.encoding=THREE.sRGBEncoding;mt.needsUpdate=true}const m=new THREE.MeshStandardMaterial({map:mt,normalMap:hgGoreNrm(kind,v),normalScale:new THREE.Vector2(1.4,1.4),color:W.c,roughness:W.r,metalness:0,envMap:hgEnvTex(),envMapIntensity:W.e,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,opacity:st===0?.97:.93,side:dbl?THREE.DoubleSide:THREE.FrontSide});
 m.userData.lin=1;return HGGM[k]=m}}
/* pools on a slope run downhill: longer, pointing down the slope, and creep that way as they grow */
{const _ga=hgGoreAdd;hgGoreAdd=function(kind,x,z,size,rot,asp){if(kind==='pool'&&asp==null&&rot==null&&Math.abs(hgG(x,z)-hgH(x,z))<.05&&hgDais(x,z)<=0){const e=.6,gx=(hgH(x+e,z)-hgH(x-e,z))/(2*e),gz=(hgH(x,z+e)-hgH(x,z-e))/(2*e),s=Math.hypot(gx,gz);
  if(s>.035&&s<.9){const a=Math.min(1.3,s*9),dx=-gx/s,dz=-gz/s;const m=_ga.call(this,kind,x+dx*size*.22*a,z+dz*size*.22*a,size,0,1+a);if(m){hgAlignDown(m,dx,dz)}return m}}
 return _ga.apply(this,arguments)}}
/* turn a decal about its own normal so its long side points along (dx,dz) on the ground */
function hgAlignDown(m,dx,dz){const n=new THREE.Vector3(0,0,1).applyQuaternion(m.quaternion),y=new THREE.Vector3(0,1,0).applyQuaternion(m.quaternion),want=new THREE.Vector3(dx,0,dz);want.addScaledVector(n,-want.dot(n)).normalize();
 const ang=Math.atan2(new THREE.Vector3().crossVectors(y,want).dot(n),y.dot(want));m.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),ang))}
/* flying drops: glossy, stretched along their path, more of them leave a splat where they land, pointing the way they flew */
try{if(typeof hgPM2!=='undefined'&&hgPM2.isMeshBasicMaterial){hgPM2.color.setHex(0x6a0408)}}catch(e){}
const HGDROPM=new THREE.MeshStandardMaterial({color:0x5c0307,roughness:.12,metalness:0});
{const _u=hgPtcUpd;hgPtcUpd=function(dt){try{const wo=hgWorldOn(),V=new THREE.Vector3();for(const p of HGM.ptc){if(!p.m)continue;if(wo&&p.m.material===hgPM2)p.m.material=HGDROPM;
  const sp=Math.hypot(p.vx,p.vy,p.vz);if(sp>.5){V.set(p.m.position.x+p.vx,p.m.position.y+p.vy,p.m.position.z+p.vz);p.m.lookAt(V);const k=Math.min(3.2,.8+sp*.28);p.m.scale.z=Math.max(p.m.scale.z*.9,k)}
  const ny=p.m.position.y+(p.vy-11*dt)*dt,nx=p.m.position.x+p.vx*dt,nz=p.m.position.z+p.vz*dt;if(!p.spl&&ny<=hgG(nx,nz)+.02&&Math.random()<.4){p.spl=1;const h=Math.hypot(p.vx,p.vz)||1;hgGoreAdd('spl',nx,nz,.1+Math.random()*.18+Math.min(.2,h*.03),Math.atan2(-p.vx,p.vz)+Math.PI/2,1+Math.min(1.6,h*.25))}}}catch(e){}return _u(dt)}}
/* every hit: a fine red mist hangs for a moment; heavier hits throw more */
{const _b=hgBlood;hgBlood=function(x,y,z,dx,dz,amt,pool){_b.apply(this,arguments);try{if(!hgWorldOn()||typeof hgSpr!=='function')return;const a=amt||12,n=Math.min(4,1+(a/10)|0);
  for(let i=0;i<n;i++)hgSpr(x+(Math.random()-.5)*.2,y+(Math.random()-.5)*.2,z+(Math.random()-.5)*.2,(dx||0)*(.8+Math.random()*1.6)+(Math.random()-.5)*.6,.15+Math.random()*.5,(dz||0)*(.8+Math.random()*1.6)+(Math.random()-.5)*.6,.35+Math.random()*.3,.06+Math.random()*.07+a*.0015,[.32,.01,.02],1)}catch(e){}}}
/* wounds look wet */
{const _w=hgWoundMat;hgWoundMat=function(l,v){const m=_w(l,v);if(!hgWorldOn()||m.userData.wet)return m;if(m.map&&m.map.encoding!==THREE.sRGBEncoding){m.map.encoding=THREE.sRGBEncoding;m.map.needsUpdate=true}const k=l+'_'+v,s=new THREE.MeshStandardMaterial({map:m.map,roughness:.2,metalness:0,envMap:hgEnvTex(),envMapIntensity:.7,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:THREE.DoubleSide});s.userData.wet=1;s.userData.lin=1;HGWM[k]=s;return s}}
/* your screen: drops of blood land on it, run down leaving thin trails, then fade */
const hgSB=document.createElement('canvas');hgSB.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:37;filter:blur(.6px)';document.body.appendChild(hgSB);const HGSB={d:[],on:0};
function hgScreenBlood(dmg){if(!HGM.on)return;const n=Math.min(14,2+(dmg/8)|0);for(let i=0;i<n;i++){const edge=Math.random();let x,y;if(edge<.4){x=Math.random();y=Math.random()*.35}else if(edge<.7){x=Math.random()<.5?Math.random()*.2:1-Math.random()*.2;y=Math.random()*.8}else{x=.2+Math.random()*.6;y=.05+Math.random()*.5}
 HGSB.d.push({x,y,y0:y,r:.012+Math.random()*.022*(1+dmg/50),v:Math.random()<.6?.01+Math.random()*.035:0,t:0,life:3.5+Math.random()*2.5,sat:[]});
 for(let k=0;k<4;k++)HGSB.d[HGSB.d.length-1].sat.push([(Math.random()-.5)*.05,(Math.random()-.5)*.05,.002+Math.random()*.004])}if(HGSB.d.length>70)HGSB.d.splice(0,HGSB.d.length-70);HGSB.on=1}
function hgScreenBloodUpd(dt){if(!HGSB.on)return;const W=Math.max(1,(innerWidth||800)>>1),H=Math.max(1,(innerHeight||600)>>1);if(hgSB.width!==W||hgSB.height!==H){hgSB.width=W;hgSB.height=H}const g=hgSB.getContext('2d');g.clearRect(0,0,W,H);
 const S=Math.min(W,H);for(let i=HGSB.d.length-1;i>=0;i--){const d=HGSB.d[i];d.t+=dt;if(d.t>d.life){HGSB.d.splice(i,1);continue}if(d.v&&d.y<1.05){d.y+=d.v*dt*(1-Math.min(.85,d.t/d.life))}
  const a=Math.min(1,(d.life-d.t)/1.4)*(d.t<.08?d.t/.08:1),px=d.x*W,py=d.y*H,r=d.r*S;
  if(d.y>d.y0+.003){const tr=g.createLinearGradient(px,d.y0*H,px,py);tr.addColorStop(0,'rgba(70,0,4,'+(.25*a)+')');tr.addColorStop(1,'rgba(95,2,6,'+(.75*a)+')');g.strokeStyle=tr;g.lineWidth=Math.max(1,r*.55);g.lineCap='round';g.beginPath();g.moveTo(px,d.y0*H);g.lineTo(px,py);g.stroke()}
  const gr=g.createRadialGradient(px-r*.3,py-r*.3,r*.1,px,py,r);gr.addColorStop(0,'rgba(170,30,34,'+(.9*a)+')');gr.addColorStop(.45,'rgba(105,4,9,'+(.92*a)+')');gr.addColorStop(1,'rgba(60,0,4,'+(.85*a)+')');g.fillStyle=gr;g.beginPath();g.ellipse(px,py,r,r*(d.v?1.25:1),0,0,6.283);g.fill();
  g.fillStyle='rgba(255,210,210,'+(.35*a)+')';g.beginPath();g.ellipse(px-r*.35,py-r*.4,r*.22,r*.14,-.5,0,6.283);g.fill();
  for(const s of d.sat){g.fillStyle='rgba(90,2,6,'+(.8*a)+')';g.beginPath();g.arc(px+s[0]*S,py+s[1]*S,s[2]*S,0,6.283);g.fill()}}
 if(!HGSB.d.length){HGSB.on=0;g.clearRect(0,0,W,H)}}
{const _h=hgHitP;hgHitP=function(d){const hp=P.hp,r=_h.apply(this,arguments);try{const lost=hp-P.hp;if(lost>3&&HGM.on&&HGM.map)hgScreenBlood(lost)}catch(e){}return r}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{hgScreenBloodUpd(dt)}catch(e){}}}
{const _c=hgCleanup;hgCleanup=function(){const r=_c.apply(this,arguments);HGSB.d=[];HGSB.on=0;try{hgSB.getContext('2d').clearRect(0,0,hgSB.width,hgSB.height)}catch(e){}return r}}
