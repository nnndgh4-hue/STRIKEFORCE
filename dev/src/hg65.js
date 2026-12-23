/* ===== CHAT B · MAPS: hg65 = realism pass for NEON, FROSTPOINT and OUTPOST (same layouts): real ground, Blender crates, real trees, and clutter along the walls that never blocks a path ===== */
const MNREAL=['neon','frost','outpost','arena','dock'];
const mnRealMap=()=>MNREAL.includes(mzBase(MZ.id||''));
/* crates are the Blender crate on these maps (collision follows its parts) */
{const _cr=Cr;Cr=function(x,z,y,s,m){if(mnRealMap()){s=s||1.2;mnM('crate',x,z,{y:y||0,s:[s,s,s],r:(Math.random()*4)|0});return}return _cr(x,z,y,s,m)}}
/* trees made of cones become real trees (the trunk keeps its collision) */
{const _cy=Cy;Cy=function(x,z,r,y0,y1,mat,o){if(mnRealMap()&&(mat==='bark'||mat==='pine')){o=Object.assign({},o||{},{fl:'fbn'});if(mat==='bark'&&!MZ.dry&&!MNN.skip)MNN.t.push([x*MZ.sg,z*MZ.sz,(y1-y0)*4.1,2])}return _cy(x,z,r,y0,y1,mat,o)}}
/* ---------- better ground: deep snow, wind-rippled sand, wet asphalt with puddles ---------- */
{const T=(kind,draw,us)=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let s=kind.length*7919+3;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};draw(g,r);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;MZPT[kind]=t;if(us)MZUS[kind]=us};
 const blob=(g,x,y,R,c0)=>{const gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,c0);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)};
 T('snow',(g,r)=>{g.fillStyle='#f2f6fa';g.fillRect(0,0,512,512);for(let i=0;i<90;i++)blob(g,r()*512,r()*512,30+r()*110,`rgba(${150+r()*40|0},${170+r()*40|0},${200+r()*30|0},${.08+r()*.12})`);
  for(let i=0;i<40;i++){g.strokeStyle=`rgba(170,190,215,${.06+r()*.08})`;g.lineWidth=2+r()*6;g.beginPath();const y=r()*512;g.moveTo(0,y);g.bezierCurveTo(170,y+r()*30-15,340,y+r()*30-15,512,y+r()*30-15);g.stroke()}
  for(let i=0;i<5000;i++){g.fillStyle=`rgba(255,255,255,${r()*.8})`;g.fillRect(r()*512,r()*512,1,1)}for(let i=0;i<1600;i++){g.fillStyle=`rgba(120,140,170,${r()*.18})`;g.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}},.12);
 T('sand',(g,r)=>{g.fillStyle='#d8bd8a';g.fillRect(0,0,512,512);for(let i=0;i<70;i++)blob(g,r()*512,r()*512,30+r()*120,`rgba(${150+r()*60|0},${110+r()*50|0},${60+r()*40|0},${.1+r()*.15})`);
  for(let y=0;y<512;y+=6+r()*5){g.strokeStyle=`rgba(${r()<.5?110:250},${r()<.5?80:230},${r()<.5?40:190},${.1+r()*.12})`;g.lineWidth=1.5+r()*2;g.beginPath();g.moveTo(0,y);for(let x=0;x<=512;x+=32)g.lineTo(x,y+Math.sin(x*.02+y)*4+r()*2);g.stroke()}
  for(let i=0;i<9000;i++){const v=r();g.fillStyle=v<.5?`rgba(90,60,30,${r()*.35})`:`rgba(255,245,220,${r()*.35})`;g.fillRect(r()*512,r()*512,1,1)}for(let i=0;i<180;i++){g.fillStyle=`rgba(110,90,70,${.4+r()*.4})`;g.beginPath();g.arc(r()*512,r()*512,1+r()*2.5,0,6.283);g.fill()}},.12);
 T('asph',(g,r)=>{g.fillStyle='#5e6066';g.fillRect(0,0,512,512);for(let i=0;i<14000;i++){const v=40+r()*90;g.fillStyle=`rgba(${v},${v},${v+4},.55)`;g.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}
  for(let i=0;i<4;i++){/* small puddles: dark and glossy */const x=r()*512,y=r()*512;g.filter='blur(3px)';g.fillStyle='rgba(25,28,36,.45)';g.beginPath();g.ellipse(x,y,8+r()*22,5+r()*12,r()*3,0,6.283);g.fill();g.filter='none'}
  g.strokeStyle='rgba(20,20,24,.6)';for(let i=0;i<16;i++){let x=r()*512,y=r()*512;g.lineWidth=.8+r()*1.5;g.beginPath();g.moveTo(x,y);for(let k=0;k<10;k++){x+=r()*30-15;y+=r()*30-15;g.lineTo(x,y)}g.stroke()}
  for(let i=0;i<8;i++)blob(g,r()*512,r()*512,40+r()*80,'rgba(40,30,20,.2)')},.09);
 T('conc',(g,r)=>{g.fillStyle='#a3a5a6';g.fillRect(0,0,512,512);for(let i=0;i<80;i++)blob(g,r()*512,r()*512,20+r()*90,`rgba(${r()<.5?60:200},${r()<.5?60:200},${r()<.5?60:200},${.05+r()*.08})`);for(let i=0;i<12000;i++){const v=130+r()*70;g.fillStyle=`rgba(${v},${v},${v},.18)`;g.fillRect(r()*512,r()*512,1,1)}
  g.strokeStyle='rgba(50,50,52,.5)';g.lineWidth=2;for(let k=0;k<=512;k+=256){g.beginPath();g.moveTo(k,0);g.lineTo(k,512);g.moveTo(0,k);g.lineTo(512,k);g.stroke()}g.strokeStyle='rgba(50,50,52,.22)';for(let i=0;i<4;i++){let x=r()*512,y=r()*512;g.lineWidth=.6;g.beginPath();g.moveTo(x,y);for(let q=0;q<6;q++){x+=r()*24-12;y+=r()*24-12;g.lineTo(x,y)}g.stroke()}for(let i=0;i<6;i++)blob(g,r()*512,r()*512,15+r()*40,'rgba(30,25,20,.35)')},.16);
 try{delete SZG.frost;delete SZG.outpost;delete SZG.neon;delete SZG.arena;delete SZG.dock}catch(e){}}
{const _bm=buildMap;buildMap=function(k){const r=_bm.apply(this,arguments);try{if(MNREAL.includes(mzBase(k))&&MAPS[k]&&MAPS[k].gm){const gm=MAPS[k].gm;gm.userData.pt=1;if(mzBase(k)==='neon'){gm.roughness=.55;gm.metalness=.15;gm.needsUpdate=true}}}catch(e){}return r}}
/* ---------- clutter along walls: only where it leaves at least a body width of path, never in doorways or on the spawn lines ---------- */
const MNCLUT={neon:[['dumpster',3,['#2e5a3a','#3a4a6a','#5a3a2a']],['trashcan',4],['bags',5],['boxes',4],['cone',2],['pallet',3],['drum',3,['#2a3a5a','#5a5f66','#7a2a22']],['tyres',2]],
 frost:[['drift',7],['drum',5,['#d86a20','#2a6a9a','#c8c8c8']],['tank',2],['generator',2],['pallet',4],['boxes',3],['planks',3],['jerry',2]],
 arena:[['drum',3,['#3a5a7a','#8a8a8a','#7a2a22']],['pallet',4],['boxes',3],['planks',2],['tank',2],['generator',2]],
 dock:[['pallet',5],['drum',4,['#2a4a7a','#8a3a22','#5a6a3a']],['tyres',3],['boxes',3],['planks',2],['cone',2],['dumpster',1,['#3a4a6a']],['jerry',2]],
 outpost:[['rocks',4],['sandbags',6],['jerry',4],['tyres',3],['drum',4,['#5a6a3a','#7a4a2a','#4a4a3a']],['pallet',3],['planks',3],['generator',1],['boxes',3]]};
function mnFoot(n){const P=MNC[n];let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];P.forEach(p=>{for(let i=0;i<3;i++){a[i]=Math.min(a[i],p[i]);b[i]=Math.max(b[i],p[i+3])}});return{w:b[0]-a[0],h:b[1]-a[1],d:b[2]-a[2]}}
function mnFree(x0,z0,x1,z1,y0,y1,skip){for(const c of cols){if(c===skip)continue;if(c.a<x1&&c.b>x0&&c.c<z1&&c.d>z0&&c.lo<y1&&c.hi>y0)return false}return true}
function mnClutter(key,dens){const L=MNCLUT[key];if(!L||MZ.dry)return;const bag=[];L.forEach(([n,w,cs])=>{for(let i=0;i<w;i++)bag.push([n,cs])});
 const walls=cols.filter(c=>c.hi-c.lo>2.2&&c.lo<.1&&Math.max(c.b-c.a,c.d-c.c)>2.6&&Math.min(c.b-c.a,c.d-c.c)<1.6).slice();let placed=0;
 for(const wl of walls){const ax=wl.b-wl.a>wl.d-wl.c,len=ax?wl.b-wl.a:wl.d-wl.c;
  for(const side of[1,-1])for(let u=1.2;u<len-1.2;u+=2.4+Math.random()*1.6){if(Math.random()>dens||placed>70)continue;const pick=bag[(Math.random()*bag.length)|0],n=pick[0],f=mnFoot(n),dep=f.d+.04,wid=f.w;
   let x,z,r,fx0,fz0,fx1,fz1,cx0,cz0,cx1,cz1;
   if(ax){x=wl.a+u;z=side>0?wl.d+dep/2+.02:wl.c-dep/2-.02;r=side>0?0:1;fx0=x-wid/2;fx1=x+wid/2;fz0=z-dep/2;fz1=z+dep/2;cx0=fx0;cx1=fx1;cz0=side>0?fz1:fz0-1.3;cz1=side>0?fz1+1.3:fz0}
   else{z=wl.c+u;x=side>0?wl.b+dep/2+.02:wl.a-dep/2-.02;r=side>0?2:3;fz0=z-wid/2;fz1=z+wid/2;fx0=x-dep/2;fx1=x+dep/2;cz0=fz0;cz1=fz1;cx0=side>0?fx1:fx0-1.3;cx1=side>0?fx1+1.3:fx0}
   if(Math.abs(x)>47.5||Math.abs(z)>47.5||(Math.abs(Math.abs(x)-45)<2.2&&Math.abs(z)<36))continue;
   if(!mnFree(fx0-.1,fz0-.1,fx1+.1,fz1+.1,.02,2.2,wl))continue;/* room for the prop */
   if(!mnFree(cx0-.2,cz0-.2,cx1+.2,cz1+.2,.02,2.2,wl))continue;/* a free path in front of it */
   if(groundAt(x,z,0,.2)>.05)continue;
   const cs=pick[1],c=cs?cs[(Math.random()*cs.length)|0]:undefined;mnM(n,x,z,{r,c:n==='drift'?'#eef3f8':c,hi:n==='drift'});placed++}}
 return placed}
for(const k of MNREAL){const d=MD[k];if(!d)continue;const p0=d.pve,b0=d.pvp&&d.pvp.build;d.pve=function(){p0.apply(this,arguments);try{mnClutter(k,.68)}catch(e){console.error('clutter',e)}};if(b0)d.pvp.build=function(){b0.apply(this,arguments);try{mnClutter(k,.5)}catch(e){console.error('clutter',e)}}}
/* frost: less glare so the snow shows its shape; a colder, softer light */
try{MD.frost.sun=[0xe4eeff,1.0,[30,55,-30]];MD.frost.hemi=[0xd0def4,0x8a98aa,.78];MD.frost.fog=0xd4e0ec}catch(e){}
/* neon: posters and graffiti on the brick walls (looks only) */
{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');let s=99;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 for(let i=0;i<4;i++){const x=i*128;g.fillStyle=['#1c2a4a','#5a1a2a','#e8d8b8','#1a3a2a'][i];g.fillRect(x+6,10,116,236);g.fillStyle=['#ff3fb0','#ffd23a','#222','#4affc8'][i];g.font='900 34px sans-serif';g.fillText(['LIVE','NOIR','2087','DRIFT'][i],x+14,70);g.fillRect(x+14,90,96,6);g.font='700 13px sans-serif';g.fillText('NEON DISTRICT',x+14,120);
  for(let k=0;k<30;k++){g.fillStyle=`rgba(0,0,0,${r()*.25})`;g.fillRect(x+6+r()*116,10+r()*236,2+r()*12,1+r()*4)}g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x+6+r()*60,200,60,40)}
 const t=new THREE.CanvasTexture(c);MZPT.poster=t;MZUS.poster=1}
{const _m=MD.neon.pve;MD.neon.pve=function(){_m.apply(this,arguments);if(MZ.dry)return;let n=0;for(const w of cols.slice()){if(n>26)break;if(w.hi-w.lo<3||w.lo>.1)continue;const ax=w.b-w.a>w.d-w.c,len=ax?w.b-w.a:w.d-w.c;if(len<3||Math.random()<.55)continue;const u=1+Math.random()*(len-2),y=1.2+Math.random()*.4,s=Math.random()<.5?1:-1;
  if(ax){const x=w.a+u,z=s>0?w.d+.012:w.c-.012;if(!mnFree(x-.5,z-.05,x+.5,z+.05,y,y+1,w))continue;Bn(x-.45,z-.006,x+.45,z+.006,y,y+1.3,['#ffffff','poster'])}else{const z=w.c+u,x=s>0?w.b+.012:w.a-.012;if(!mnFree(x-.05,z-.5,x+.05,z+.5,y,y+1,w))continue;Bn(x-.006,z-.45,x+.006,z+.45,y,y+1.3,['#ffffff','poster'])}n++}}}
