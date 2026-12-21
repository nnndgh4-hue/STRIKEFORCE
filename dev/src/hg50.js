/* ===== armour helpers, wolf meat from mutts, cooking it on a campfire ===== */
function hgIsArm(id){return id==='vest'||id==='ivest'}
function hgArmMax(id){return id==='ivest'?560:220}
HGIT.rmeat={n:'RAW WOLF MEAT',e:'🥩',t:'food',use:1.6,hun:30,hp:-50,stack:1,w:0};
HGIT.cmeat={n:'COOKED WOLF MEAT',e:'🍖',t:'food',use:1.6,hun:60,stack:1,w:0};
/* the meat: a marbled slab with a bone; raw is wet pink-red, cooked is dark brown and drier */
function hgMeatTex(){if(HGM.meatTex)return HGM.meatTex;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),R=hgRng(808);g.fillStyle='#d9737c';g.fillRect(0,0,128,128);
 for(let i=0;i<260;i++){const x=R()*128,y=R()*128,r=3+R()*10,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,R()<.5?'rgba(170,40,52,.5)':'rgba(232,140,140,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
 g.lineCap='round';for(let i=0;i<14;i++){g.strokeStyle='rgba(250,232,222,'+(.45+R()*.4)+')';g.lineWidth=1+R()*3;g.beginPath();let x=R()*128,y=R()*128;g.moveTo(x,y);for(let k=0;k<5;k++){x+=(R()-.5)*30;y+=(R()-.5)*30;g.lineTo(x,y)}g.stroke()}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;return HGM.meatTex=t}
const HGMEAT_RAW=new THREE.Color(1,1,1),HGMEAT_CK=new THREE.Color(.27,.15,.08);
function hgMeatMesh(id,s){s=s||1;const G=new THREE.Group(),ck=id==='cmeat',m=new THREE.MeshStandardMaterial({map:hgMeatTex(),color:ck?HGMEAT_CK:HGMEAT_RAW,roughness:ck?.62:.28,metalness:0}),geo=new THREE.SphereGeometry(.13,16,10),p=geo.attributes.position,R=hgRng(17);
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=1+(Math.sin(x*31+z*17)*.08+Math.sin(z*23)*.06);p.setXYZ(i,x*1.25*w,y*.38*w,z*.95*w)}geo.computeVertexNormals();const slab=new THREE.Mesh(geo,m);slab.castShadow=true;G.add(slab);
 const bm=new THREE.MeshStandardMaterial({color:ck?0xcfbda0:0xeae2d2,roughness:.5}),bone=new THREE.Mesh(new THREE.CylinderGeometry(.018,.02,.26,8),bm);bone.rotation.z=Math.PI/2;bone.position.set(.05,.01,.02);G.add(bone);[-1,1].forEach(k=>{const kn=new THREE.Mesh(new THREE.SphereGeometry(.032,8,6),bm);kn.position.set(.05+k*.135,.01,.02);kn.scale.set(.8,1,1.2);G.add(kn)});
 const fat=new THREE.Mesh(new THREE.TorusGeometry(.13,.018,6,20,Math.PI*1.1),new THREE.MeshStandardMaterial({color:ck?0x8a6038:0xf2e2d4,roughness:.4}));fat.rotation.x=Math.PI/2;fat.scale.set(1.25,.95,1);fat.position.y=.005;G.add(fat);
 m.userData.meatSlab=1;fat.material.userData.meatFat=1;bm.userData.meatBone=1;G.scale.setScalar(s);G.userData.meat={m,fat:fat.material,bone:bm};HGM.lastMeat=G.userData.meat;return G}
{const _g=hgGround;hgGround=function(id){HGM.lastMeat=null;const r=_g.apply(this,arguments);if(r&&(id==='rmeat'||id==='cmeat'))r.mt=HGM.lastMeat;return r}}
{const _m=hgModel;hgModel=function(id,s){if(id==='rmeat'||id==='cmeat')return hgMeatMesh(id,s);return _m(id,s)}}
/* eating raw wolf meat hurts */
{const _a=hgApply;hgApply=function(s,it){const raw=it===HGIT.rmeat;const r=_a.apply(this,arguments);try{if(raw){toast('RAW WOLF MEAT — YOU FEEL SICK (−50 HEALTH)');hgV.style.opacity=.7;setTimeout(()=>{hgV.style.opacity=0},400);if(P.hp<=0&&P.alive){P.hp=0;HGM.cod='YOU ATE RAW WOLF MEAT';hgFall()}}else if(it===HGIT.cmeat)toast('COOKED WOLF MEAT — +60 HUNGER')}catch(e){}return r}}
/* a dead mutt leaves two pieces of meat (the host or an offline game makes them; everyone else is sent them) */
function hgMuttMeat(m){if(HGM.net&&HGN.mode!=='host')return;for(let k=0;k<2;k++){const a=m.yaw+(k?1.9:-1.2),x=m.x+Math.sin(a)*.9,z=m.z+Math.cos(a)*.9;if(hgDepth(x,z)>.3)continue;try{hgGround('rmeat',1,x,z)}catch(e){console.error('meat',e)}}}
{const _h=hgMuttHurt;hgMuttHurt=function(m,d,dx,dz){const was=m&&m.st;const r=_h.apply(this,arguments);try{if(m&&was<2&&m.st===2&&!m.meat){m.meat=1;hgMuttMeat(m)}}catch(e){}return r}}
/* cooking: raw meat lying on or right beside a burning campfire sizzles, steams and browns, then becomes cooked meat */
const HGCOOK=6;
function hgMeatOf(r){if(r.mmL)return r.mmL;const L={m:[],fat:[],bone:[]};try{r.m&&r.m.traverse(o=>{const q=o.material;if(!q||!q.userData)return;if(q.userData.meatSlab)L.m.push(q);else if(q.userData.meatFat)L.fat.push(q);else if(q.userData.meatBone)L.bone.push(q)})}catch(e){}if(!L.m.length&&r.mt){L.m.push(r.mt.m);L.fat.push(r.mt.fat);L.bone.push(r.mt.bone)}return r.mmL=L}
function hgCookUpd(dt){if(!HGM.gi||!HGM.fires||!HGM.fires.length)return;for(const r of HGM.gi){if(r.id!=='rmeat'||!r.m)continue;let near=null;for(const f of HGM.fires){if(f.end-HGM.clock<=0)continue;if(Math.hypot(r.x-f.x,r.z-f.z)<1.5){near=f;break}}
  if(!near){continue}r.ck=(r.ck||0)+dt;const k=Math.min(1,r.ck/HGCOOK),mt=hgMeatOf(r);
  for(const q of mt.m){q.color.copy(HGMEAT_RAW).lerp(HGMEAT_CK,k);q.roughness=.28+.34*k}for(const q of mt.fat)q.color.setRGB(.95-.4*k,.89-.51*k,.83-.61*k)
  r.sz=(r.sz||0)-dt;if(r.sz<=0){r.sz=.22+Math.random()*.2;const d=Math.hypot(r.x-P.x,r.z-P.z);if(d<16){try{hgMuttNoise(.18+Math.random()*.2,5200+Math.random()*2500,.7,.16*(1-k*.4),r.x,r.z);if(Math.random()<.3)hgMuttNoise(.05,2400,2,.2,r.x,r.z)}catch(e){}}
   if(typeof hgSpr==='function')for(let i=0;i<2;i++)hgSpr(r.x+(Math.random()-.5)*.3,r.m.position.y+.1,r.z+(Math.random()-.5)*.3,(Math.random()-.5)*.2,.5+Math.random()*.5,(Math.random()-.5)*.2,1.6,.25+Math.random()*.2,[.85,.85,.85],1)}
  if(r.ck>=HGCOOK){r.id='cmeat';r.ck=0;for(const q of mt.m){q.color.copy(HGMEAT_CK);q.roughness=.62}for(const q of mt.bone)q.color.set(0xcfbda0);try{hgMuttNoise(.5,4200,.8,.2,r.x,r.z)}catch(e){}if(Math.hypot(r.x-P.x,r.z-P.z)<14)toast('THE WOLF MEAT IS COOKED')}}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(HGM.on)hgCookUpd(dt)}catch(e){if(!HGM.ckErr){HGM.ckErr=1;console.error('cook',e)}}}}
