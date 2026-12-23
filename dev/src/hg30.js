/* ===== stage 5: realistic gore =====
   soft irregular blood textures (splatter, spray streaks, drips, pools), blood that darkens as it dries,
   pools that spread under bodies, bloody footprints, drip trails from badly hurt tributes, heavier impact spray */
function hgGRng(seed){let a=seed>>>0||1;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296}}
const HGGT={};
function hgGoreTex(kind,v){const k=kind+v;if(HGGT[k])return HGGT[k];const W=kind==='pool'?160:128,c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d'),R=hgGRng(kind.length*911+v*37+11),h=W/2;
 const blob=(x,y,r,a,dark)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba('+(dark?'78,2,5':'118,6,9')+','+a+')');gr.addColorStop(.65,'rgba('+(dark?'92,3,6':'124,8,10')+','+a*.85+')');gr.addColorStop(1,'rgba(110,6,8,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.283);g.fill()};
 const tear=(x,y,ang,len,w,a)=>{g.save();g.translate(x,y);g.rotate(ang);const gr=g.createLinearGradient(0,0,len,0);gr.addColorStop(0,'rgba(104,4,7,'+a+')');gr.addColorStop(.7,'rgba(96,3,6,'+a*.8+')');gr.addColorStop(1,'rgba(90,3,6,0)');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.3,-w,len*.75,-w*.35);g.quadraticCurveTo(len,0,len*.75,w*.35);g.quadraticCurveTo(len*.3,w,0,0);g.fill();blob(len*.86,0,w*.5,a,1);g.restore()};
 if(kind==='spl'){const n=3+((R()*3)|0);for(let i=0;i<n;i++){const a=R()*6.283,d=R()*14;blob(h+Math.cos(a)*d,h+Math.sin(a)*d,10+R()*13,.82,R()<.5)}
  const m=8+((R()*7)|0);for(let i=0;i<m;i++){const a=R()*6.283,d=14+R()*38;tear(h+Math.cos(a)*d*.35,h+Math.sin(a)*d*.35,a,d*.8,1.4+R()*3.2,.85)}
  for(let i=0;i<22;i++){const a=R()*6.283,d=22+R()*40;blob(h+Math.cos(a)*d,h+Math.sin(a)*d,.9+R()*2.4,.9)}}
 else if(kind==='drip'){tear(h-26,h,0,50,5+R()*3,.9);for(let i=0;i<4;i++)blob(h+10+R()*36,h+(R()-.5)*14,1.4+R()*2.2,.9);blob(h-22,h,6,.85,1)}
 else if(kind==='foot'){g.fillStyle='rgba(98,4,7,.8)';g.beginPath();g.ellipse(h,h+6,13,27,0,0,6.283);g.fill();g.beginPath();g.ellipse(h+1,h-26,10,10,0,0,6.283);g.fill();blob(h,h+2,20,.4,1)}
 else{ /* pool: lobed outline, dark thick centre, lighter thin rim, glossy highlight */
  const lob=[R()*6.283,R()*6.283,R()*6.283,R()*6.283],rad=t=>1+.16*Math.sin(3*t+lob[0])+.1*Math.sin(5*t+lob[1])+.06*Math.sin(9*t+lob[2])+.04*Math.sin(14*t+lob[3]);
  g.shadowColor='rgba(110,6,8,.9)';g.shadowBlur=9;g.beginPath();for(let i=0;i<=48;i++){const t=i/48*6.283,r=h*.62*rad(t);i?g.lineTo(h+Math.cos(t)*r,h+Math.sin(t)*r):g.moveTo(h+Math.cos(t)*r,h+Math.sin(t)*r)}g.closePath();
  const gr=g.createRadialGradient(h,h,2,h,h,h*.66);gr.addColorStop(0,'rgba(58,1,4,.97)');gr.addColorStop(.55,'rgba(86,3,6,.93)');gr.addColorStop(1,'rgba(128,10,12,.78)');g.fillStyle=gr;g.fill();g.shadowBlur=0;
  for(let i=0;i<5;i++){const a=R()*6.283,d=h*.58+R()*h*.1;tear(h+Math.cos(a)*d*.8,h+Math.sin(a)*d*.8,a,10+R()*20,2+R()*3,.8)}
  for(let i=0;i<14;i++){const a=R()*6.283,d=h*.7+R()*h*.2;blob(h+Math.cos(a)*d,h+Math.sin(a)*d,.8+R()*2.2,.85)}
  g.fillStyle='rgba(255,170,160,.22)';g.beginPath();g.ellipse(h-h*.18,h-h*.2,h*.16,h*.07,-.6,0,6.283);g.fill()}
 return HGGT[k]=new THREE.CanvasTexture(c)}
/* three ages: fresh and wet, tacky, dried dark brown */
const HGGM={},HGAGE=[0xffffff,0xd9a8a4,0x8e605a];
function hgGoreMat(kind,v,st,dbl){const k=kind+v+'_'+st+(dbl?'d':'');return HGGM[k]||(HGGM[k]=new THREE.MeshBasicMaterial({map:hgGoreTex(kind,v),color:HGAGE[st],transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,opacity:st===0?.95:.9,side:dbl?THREE.DoubleSide:THREE.FrontSide}))}
/* each blood mark is its own draw, so keep only a sensible number (the oldest fade out first) */
function hgDMax(){return typeof S!=='undefined'&&S.gfx==='high'?220:S&&S.gfx==='low'?60:130}
function hgGoreAdd(kind,x,z,size,rot,asp){if(!HGM.dec)return null;while(HGM.dec.length>hgDMax()){const o=HGM.dec.shift();sc.remove(o.m)}const v=(Math.random()*(kind==='pool'?3:kind==='spl'?4:2))|0,m=new THREE.Mesh(hgPG1(size,size*(asp||1)),hgGoreMat(kind,v,0));hgPlaceDecal(m,x,z,rot==null?Math.random()*6.283:rot);sc.add(m);HGM.dec.push({m,t:1e9,kind,v,born:HGM.clock||0,st:0});return m}
function hgDecal(x,z,size,life){return hgGoreAdd(size>1.1?'pool':'spl',x,z,size)}
function hgSmear(x,z,dx,dz,size){return hgGoreAdd('drip',x,z,size*1.3,Math.atan2(-dx,dz)+Math.PI/2)}
/* pools grow outwards under a body over about half a minute */
{const _b=hgBlood;hgBlood=function(x,y,z,dx,dz,amt,pool){_b(x,y,z,dx,dz,amt,pool);try{amt=amt||12;const gx=hgG(x,z);
  if(pool){if(!HGM.pools)HGM.pools=[];if(HGM.pools.length>44)HGM.pools.shift();const sz=1.9+Math.random()*1.3,m=hgGoreAdd('pool',x+dx*.3,z+dz*.3,sz);if(m){m.scale.setScalar(.22*(m.userData.fk||1));HGM.pools.push({m,x,z,t:0,r:sz*.42,b:HGM.clock||0})}}
  /* heavier impact: streaking droplets thrown along the blow and sprayed spatter on the ground ahead */
  if(amt>=10&&HGM.ptc&&HGM.ptc.length<185){const n=Math.min(10,(amt/3)|0);for(let i=0;i<n;i++){const m=new THREE.Mesh(hgPG,hgPM2);m.position.set(x,y,z);const sp=3+Math.random()*5;m.scale.set(.45,.45,1.5+Math.random()*1.2);sc.add(m);HGM.ptc.push({m,vx:dx*sp+(Math.random()-.5)*1.6,vy:.6+Math.random()*2.6,vz:dz*sp+(Math.random()-.5)*1.6,t:1.3})}}
  if(amt>=14&&(dx||dz)){const k=amt>=30?3:1;for(let i=0;i<k;i++){const d=1+Math.random()*3.2;hgGoreAdd('spl',x+dx*d+(Math.random()-.5)*.8,z+dz*d+(Math.random()-.5)*.8,.4+Math.random()*.6)}}
 }catch(e){}}}
/* every few seconds: grow pools, dry the old blood, drip trails and bloody footprints */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(!HGM.on||!HGM.dec)return;HGM.gT=(HGM.gT||0)-dt;if(HGM.gT>0)return;const st=.5-HGM.gT;HGM.gT=.5;const ck=HGM.clock||0;
  if(HGM.pools)for(const p of HGM.pools){if(!p.m.parent)continue;p.t+=st;const f=Math.min(1,.22+.78*(1-Math.pow(1-Math.min(1,p.t/32),2)));p.m.scale.setScalar(f*(p.m.userData.fk||1))}
  HGM.gA=(HGM.gA||0)+st;if(HGM.gA>=4){HGM.gA=0;for(const o of HGM.dec){if(o.born==null)continue;const a=ck-o.born,s=a<20?0:a<110?1:2;if(s!==o.st){o.st=s;o.m.material=hgGoreMat(o.kind,o.v,s,o.dbl)}}}
  /* trails */
  const trail=(e,hurt,isP)=>{const lx=e.gLx,lz=e.gLz;e.gLx=e.x;e.gLz=e.z;if(lx==null)return;const mv=Math.hypot(e.x-lx,e.z-lz);if(mv<.35)return;
   if(e.gF>0){e.gF--;hgGoreAdd('foot',e.x,e.z,.34,Math.atan2(-(e.x-lx),e.z-lz)+Math.PI)}
   else if(hurt){hgGoreAdd('drip',e.x,e.z,.26+Math.random()*.2,Math.atan2(-(e.x-lx),e.z-lz)+Math.PI/2)}
   if(HGM.pools)for(const p of HGM.pools){if(p.t>40)continue;if(Math.hypot(e.x-p.x,e.z-p.z)<p.r*.8){e.gF=9;break}}};
  for(const b of HGM.bots){if(b.dead||b.hp==null||b.x==null)continue;trail(b,b.hp<150&&!b.human,false)}
  if(P.alive)trail(P,P.hp<110||(HGM.inj&&HGM.inj.bleed>0),true)
 }catch(e){console.error('gore',e)}}}
