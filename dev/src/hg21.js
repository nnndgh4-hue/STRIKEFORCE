/* =====================================================================
   THE QUARTER QUELL · a second arena: 48 tributes on a huge grass valley, a volcano, a river, a thorn pass, a white fountain cornucopia
   ===================================================================== */
window.HGNAMES2=['HAYMITCH','ANDER','CASCADE','BRIAR','TALLIS','VESPER','ORLA','DRAVEN','MIRREN','KESTREL','ISOLDE','BARRIC','LENNOX','SABLE','QUILL','ROSAMUND','THANE','ELSPETH','CALLUM','FREYA','WYNN','DARIUS','ALDER','PIPPA','MORGAN'];
const HGQ={VX:-250,VZ:-60,VH:105,VR:125,CR:24,RX:188,RL:-5.2,BANK:-3.6,sites:[],lakes:[],cache:{},mapSel:'forest'};
HGQ.f={HGP:HGP.slice(),HGCL:HGCL.slice(),HGCV:HGCV.slice(),HGCB:HGCB.slice()};
const hgQRX=z=>HGQ.RX+14*Math.sin(z*.011+.5)+6*Math.sin(z*.027);
function hgQCone(d){const V=HGQ;if(d>=V.VR)return 0;if(d<V.CR){const hr=V.VH*Math.pow(1-V.CR/V.VR,1.45);return hr-14*(1-hgss(4,V.CR,d))}return V.VH*Math.pow(1-d/V.VR,1.45)}
function hgQBase0(x,z){const r=Math.hypot(x,z);
 let h=1.2+Math.sin(x*.021+1.3)*Math.cos(z*.019)*1.3+Math.sin(x*.047+z*.039)*.7+Math.sin(z*.071-x*.043)*.35;
 h-=hgss(60,175,x)*5.5;h+=hgss(215,300,x)*7+hgss(305,335,x)*4;
 {const k=hgss(-110,-190,x);h+=k*(5+20*hgRidge(x*1.2,z*.9))}
 h+=hgss(-100,-160,z)*(2.2+2.2*Math.sin(x*.03)*Math.sin(z*.025+1));
 {const m=hgss(190,250,z);let H=m*(16+44*hgRidge(x*.8+40,z*.7));const t=Math.round(H/16)*16;H=hgLerp(H,t,.5*hgss(20,40,H));h+=H}
 {const px=hgss(240,262,x)*(1-hgss(318,330,x)),side=hgss(30,52,Math.abs(z));h+=px*side*(14+10*Math.sin(z*.05)*Math.sin(x*.04))}
 h+=hgQCone(Math.hypot(x-HGQ.VX,z-HGQ.VZ));
 return hgLerp(.6,h,hgss(55,92,r))}
/* healing springs sit on flat ground, so their pools never hang over a slope */
HGQ.SPR=[[60,-150],[-140,-110],[150,150]];
function hgHQ(x,z){let h=hgQBase0(x,z);
 for(const c of HGQ.sites){const d=Math.hypot(x-c.x,z-c.z);if(d<22)h+=(c.h-h)*(1-hgss(9,21,d))}
 {const dx=Math.abs(x-hgQRX(z));if(dx<40){const rw=hgss(200,165,z)*hgss(-345,-315,z);h=hgLerp(h,HGQ.BANK,hgss(40,22,dx)*rw);h=hgLerp(h,HGQ.RL-1.8,hgss(14,5,dx)*rw)}}
 for(const p of HGQ.lakes){const d=Math.hypot(x-p.x,z-p.z);if(d<p.r*2.6){const k=1-hgss(p.r*1.5,p.r*2.55,d);h+=(p.b0-h)*k;h-=p.d*(1-hgss(0,p.r*1.05,d))}}
 h+=hgBorder(x,z)*(1-hgss(HGR-16,HGR-4,x));
 {const e=hgss(HGR-3,HGR+8,x);if(e>0){let basin=-46+3*Math.sin(x*.05+z*.04)+2*Math.sin(z*.07);const fl=hgss(HGR+25,HGR+40,x)*(1-hgss(HGR+100,HGR+112,x))*(1-hgss(60,90,Math.abs(z)));basin=hgLerp(basin,-46,fl);
  let mt=0;if(x>HGR+70){const u=hgss(HGR+84,HGR+205,x+14*Math.sin(z*.021)+8*Math.sin(z*.053+1)),rd=hgPeak(x*.0125+3,z*.0125);mt=Math.pow(u,1.25)*(62+150*rd)+hgss(HGR+84,HGR+120,x)*(5+16*hgPeak(x*.04,z*.04+9))*(1-u*.4)}h=hgLerp(h,basin+mt,e)}}
 return h}
function hgQBio(x,z,h){const dV=Math.hypot(x-HGQ.VX,z-HGQ.VZ),vm=1-hgss(HGQ.VR*.55,HGQ.VR*1.25,dV),lh=hgss(-110,-190,x),sm=hgss(190,250,z),rr=hgss(240,300,x),f=hgss(-105,-150,z);
 const val=Math.max(0,1-Math.max(vm,lh,sm,rr,f)),foot=hgss(HGQ.VR*.7,HGQ.VR*1.1,dV)*(1-hgss(HGQ.VR*1.5,HGQ.VR*1.9,dV));
 const pat=hgss(.45,.85,.5+.5*Math.sin(x*.021+1)*Math.sin(z*.017-.6)+.25*Math.sin(x*.05+z*.04));let tr=f*.95+val*(.02+.13*pat)+lh*(1-vm)*.03+foot*.14;tr=Math.min(1,tr)*(1-vm*.9);if(h!=null)tr*=1-hgss(7,20,h);tr*=1-sm*.9;
 const rk=1+3*(vm+sm)+2*rr+lh*2,bu=.72+f*.5-vm*.4;
 let rw=Math.max(vm*.8,sm*.7,lh*.6,rr*.4,f*.22,hgss(HGR-4,HGR+30,x)*.9);if(h!=null)rw=Math.max(rw,hgss(18,30,h)*.7);
 return{tr,rk,bu,rw,bad:Math.max(vm,lh*.6,rr*.4,sm*.5),mtn:sm,val,pl:0}}
function hgQTint(x,z,h){const dV=Math.hypot(x-HGQ.VX,z-HGQ.VZ),ash=1-hgss(HGQ.VR*.35,HGQ.VR*.95,dV),hot=1-hgss(HGQ.CR*.7,HGQ.CR+6,dV),dr=Math.abs(x-hgQRX(z)),sand=1-hgss(9,24,dr);
 let r=1,g=1,b=1;r*=hgLerp(1,.52,ash);g*=hgLerp(1,.46,ash);b*=hgLerp(1,.44,ash);r*=hgLerp(1,1.9,hot);g*=hgLerp(1,.9,hot);b*=hgLerp(1,.35,hot);
 if(z<190&&z>-320){r*=hgLerp(1,1.14,sand);g*=hgLerp(1,1.06,sand);b*=hgLerp(1,.84,sand)}
 g*=1.06;
 {const f=hgss(-70,-185,z)*(.78+.22*Math.sin(x*.045)*Math.sin(z*.05+1)),sp=.5+.5*Math.sin(x*.19+z*.13)*Math.sin(x*.07-z*.11);r*=hgLerp(1,.82+.1*sp,f);g*=hgLerp(1,.6+.08*sp,f);b*=hgLerp(1,.52,f)}
 {const e=hgss(HGR-4,HGR+14,x);r*=hgLerp(1,.55,e);g*=hgLerp(1,.55,e);b*=hgLerp(1,.58,e)}
 return[r,g,b]}
function hgQSnow(x,z,h){return hgss(HGQ.VR*1.0,HGQ.VR*1.2,Math.hypot(x-HGQ.VX,z-HGQ.VZ))}
{const _h=hgH,_b=hgBio,_d=hgDais;hgH=function(x,z){return HGM.q?hgHQ(x,z):_h(x,z)};hgBio=function(x,z,h){return HGM.q?hgQBio(x,z,h):_b(x,z,h)};
 hgDais=function(x,z){if(!HGM.q)return _d(x,z);const r=Math.hypot(x,z);return r<16.2?1:r<20?(20-r)/3.8:-1e9}}
/* choose the map before a game: lakes, the river, caves, huts */
function hgQApply(id){const q=id==='quell';HGM.q=q?1:0;const f=HGQ.f;HGP.length=0;HGCV.length=0;HGCB.length=0;HGCL.length=0;
 if(!q){HGR=176;HGEXT=52;HGPR=17.5;HGPN=24;HGTOP=.045;HGM.fogMul=1;cam.far=220;cam.updateProjectionMatrix();f.HGP.forEach(p=>HGP.push(p));f.HGCL.forEach(p=>HGCL.push(p));f.HGCV.forEach(p=>HGCV.push(p));f.HGCB.forEach(p=>HGCB.push(p));HGQ.sites=[];HGQ.lakes=[];return}
 HGR=352;HGEXT=215;HGPR=35;HGPN=48;HGTOP=.75;HGM.fogMul=5.8;cam.far=900;cam.updateProjectionMatrix();
 const cv=[[-170,-130],[-150,120],[240,-200],[120,265],[-60,240],[-215,40],[-60,-175],[110,-180],[238,-302],[-170,-290]],cb=[[-120,-190,.3],[-40,-240,-.4],[40,-200,.2],[120,-285,-.3],[228,-242,.5],[-205,-215,-.2],[0,-305,.1],[-85,-290,.4],[150,80,-.5],[-130,170,.3]];
 cv.forEach(c=>HGCV.push({x:c[0],z:c[1],yaw:Math.atan2(-c[0],-c[1])}));cb.forEach(c=>HGCB.push({x:c[0],z:c[1],yaw:c[2]}));
 HGQ.sites=HGCV.concat(HGCB,HGQ.SPR.map(p=>({x:p[0],z:p[1],spr:1})));HGQ.sites.forEach(c=>{c.h=hgQBase0(c.x,c.z)});
 HGQ.lakes=[{x:-90,z:-215,r:16,d:3},{x:75,z:-255,r:12,d:2.6},{x:127,z:-224,r:10,d:2.4},{x:-195,z:-255,r:14,d:2.8}];
 HGQ.lakes.forEach(p=>{p.b0=hgQBase0(p.x,p.z);p.L=p.b0-.55;p.sr=0;HGP.push(p)});
 HGQ.lakes.forEach(p=>{for(let d=0;d<p.r*2;d+=.1){if(hgHQ(p.x+d,p.z)>=p.L){p.sr=d;break}}});
 for(let z=-325;z<=160;z+=12){HGP.push({x:hgQRX(z),z,r:10,d:0,L:HGQ.RL,sr:8.5,b0:HGQ.RL,river:1})}}
/* ----- world cache: the forest and the Quell are each built once ----- */
const HGQF=['cg','plat','ch','waters','caves','cabins','bushRaw','treeRaw','rockRaw','terM','ff','ffp','tx','wtx','corn','horn','thorns','treeN','lavaM','crates','springs'];
{const _s=hgStart;hgStart=function(){const sd=HGM.seed,fm=HGM.forceMe;if(HGM.on)hgCleanup();HGM.seed=sd;HGM.forceMe=fm;const id=HGM.mapSel==='quell'?'quell':'forest';hgQApply(id);
  if(HGQ.cache[id]){HGQF.forEach(k=>{HGM[k]=HGQ.cache[id][k]})}else{HGM.cg=new Map();HGM.ffp=[];HGM.thorns=null}
  const r=_s.apply(this,arguments);
  if(!HGQ.cache[id]){const o={};HGQF.forEach(k=>{o[k]=HGM[k]});HGQ.cache[id]=o}
  try{hgBb.querySelector('.b').textContent=HGPN+' TRIBUTES · ONE VICTOR'}catch(e){}return r}}
{const _c=hgCleanup;hgCleanup=function(){_c();hgQApply('forest')}}
MD.hgq=Object.assign({},MD.hg,{n:'THE QUARTER QUELL',d:'A valley, a volcano and a white fountain.'});
Object.defineProperty(MAPS,'hgq',{value:{n:MD.hgq.n,d:MD.hgq.d,gc:MD.hgq.gc,fog:MD.hgq.fog},enumerable:false,writable:true,configurable:true});
{const _s=setMap;setMap=function(k){_s(k);['hg','hgq'].forEach(id=>{const m=MAPS[id];if(m&&m.o)m.o.forEach(o=>o.visible=(id===k))});HGM.map=(k==='hg'||k==='hgq');if(HGM.map)ground.visible=false}}
/* ----- the white fountain with no roof ----- */
function hgQCorn(tx){const white=new THREE.MeshStandardMaterial({color:0xf3f1ec,roughness:.55,side:THREE.DoubleSide}),cream=new THREE.MeshStandardMaterial({color:0xe6e1d4,roughness:.7}),water=new THREE.MeshStandardMaterial({color:0x8fd0ff,roughness:.1,metalness:.2,transparent:true,opacity:.8,emissive:0x153a55,emissiveIntensity:.35});
 const G=new THREE.Group(),st=new THREE.Mesh(new THREE.CylinderGeometry(16.2,20,1,56),cream);st.position.y=.5;G.add(st);
 const prof=[[15.2,1],[15.5,2.2],[15.9,3.8],[16,5],[15.8,6],[14.6,6],[14.5,5],[14.3,3],[14.2,1]].map(p=>new THREE.Vector2(p[0],p[1])),gap=.22;
 for(let k=0;k<4;k++){const g=new THREE.Mesh(new THREE.LatheGeometry(prof,14,k*Math.PI/2+gap,Math.PI/2-2*gap),white);G.add(g);
  [-1,1].forEach(s=>{const a=k*Math.PI/2+s*(gap+.02),p=new THREE.Mesh(new THREE.CylinderGeometry(.55,.65,7.6,12),white),c=new THREE.Mesh(new THREE.SphereGeometry(.7,10,8),white);p.position.set(Math.sin(a)*15.1,4.8,Math.cos(a)*15.1);c.position.set(p.position.x,8.7,p.position.z);G.add(p,c);hgCAdd(p.position.x,p.position.z,.8)})}
 for(let i=0;i<72;i++){const a=i/72*6.2832;let near=false;for(let k=0;k<4;k++){let d=Math.abs(((a-k*Math.PI/2+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI);if(d<gap+.03)near=true}if(!near)hgCAdd(Math.sin(a)*15.1,Math.cos(a)*15.1,.9)}
 const b1=new THREE.Mesh(new THREE.CylinderGeometry(5.2,4.6,1.4,40),white);b1.position.y=1.7;G.add(b1);const w1=new THREE.Mesh(new THREE.CircleGeometry(4.7,36),water);w1.rotation.x=-Math.PI/2;w1.position.y=2.35;G.add(w1);
 const col=new THREE.Mesh(new THREE.CylinderGeometry(.5,.8,5.4,16),white);col.position.y=4.6;G.add(col);
 const b2=new THREE.Mesh(new THREE.CylinderGeometry(3.3,2.8,1,32),white);b2.position.y=3.6;G.add(b2);const w2=new THREE.Mesh(new THREE.CircleGeometry(3,28),water);w2.rotation.x=-Math.PI/2;w2.position.y=4.1;G.add(w2);
 const b3=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.4,.8,24),white);b3.position.y=5.6;G.add(b3);const w3=new THREE.Mesh(new THREE.CircleGeometry(1.5,24),water);w3.rotation.x=-Math.PI/2;w3.position.y=6;G.add(w3);
 const jet=new THREE.Mesh(new THREE.ConeGeometry(.28,3,10),water);jet.position.y=7.5;G.add(jet);hgCAdd(0,0,5.5);
 sc.add(G);HGM.corn=G;HGM.horn={x:0,y:3,z:0,r:3}}
/* ----- flowers, thorn pass, factory, lava, force field on the cliff ----- */
function hgQExtras(tx){const rnd=Math.random,fl=[];const PU=[0x7a3fc8,0x9b59d6,0x6a2fa8],YE=[0xf7d71c,0xffe14a,0xf2c200];
 const ring=(r,col)=>{const n=Math.floor(2*Math.PI*r/1.1);for(let i=0;i<n;i++){const a=i/n*6.2832,x=Math.cos(a)*r,z=Math.sin(a)*r;if(hgHit(x,z,.3))continue;fl.push([x,z,col[i%3]])}};
 [21,23.4,25.8,28.2,30.6].forEach((r,i)=>ring(r,i%2?YE:PU));[39,41.4,43.8,46.2].forEach((r,i)=>ring(r,i%2?PU:YE));
 for(let i=0;i<900;i++){const x=(rnd()*2-1)*(HGR-20),z=-110-rnd()*(HGR-30);if(hgHit(x,z,.3)||hgDepth(x,z)>.2||hgSlope(x,z)>.6)continue;const c=rnd()<.45?PU:rnd()<.8?YE:[0xffffff,0xff9ac8,0xff7a4a];fl.push([x,z,c[(rnd()*3)|0]])}
 const hg=new THREE.SphereGeometry(.17,7,5),sg=new THREE.CylinderGeometry(.018,.022,.5,4);sg.translate(0,.25,0);const hm=new THREE.InstancedMesh(hg,new THREE.MeshStandardMaterial({roughness:.7}),fl.length),sm=new THREE.InstancedMesh(sg,new THREE.MeshStandardMaterial({color:0x3f7a2c,roughness:1}),fl.length),m4=new THREE.Matrix4(),c3=new THREE.Color();
 fl.forEach((f,i)=>{const y=hgH(f[0],f[1]);m4.makeTranslation(f[0],y+.5,f[1]);hm.setMatrixAt(i,m4);c3.setHex(f[2]);hm.setColorAt(i,c3);m4.makeTranslation(f[0],y,f[1]);sm.setMatrixAt(i,m4)});
 hm.instanceMatrix.needsUpdate=true;sm.instanceMatrix.needsUpdate=true;if(hm.instanceColor)hm.instanceColor.needsUpdate=true;hm.frustumCulled=false;sm.frustumCulled=false;sc.add(hm,sm);HGM.flw=[hm,sm,fl];
 /* the thorn pass */
 {const body=new THREE.IcosahedronGeometry(1.5,1),bm=new THREE.MeshStandardMaterial({color:0x2c4a1c,roughness:1,flatShading:true}),th=new THREE.ConeGeometry(.11,.9,5);th.translate(0,.45,0);const tmt=new THREE.MeshStandardMaterial({color:0x7a3a22,roughness:.8}),list=[];
  [286,290.5,295].forEach(x=>{for(let z=-35;z<=35.1;z+=3.1)list.push({x:x+(rnd()-.5)*.8,z:z+(rnd()-.5)*.8})});
  const TN=14,ib=new THREE.InstancedMesh(body,bm,list.length),it=new THREE.InstancedMesh(th,tmt,list.length*TN),up=new THREE.Vector3(0,1,0);
  list.forEach((b,i)=>{b.i=i;b.y=hgH(b.x,b.z);b.hp=b.max=90;b.dead=0;b.th=[];for(let k=0;k<TN;k++){const d=new THREE.Vector3(rnd()-.5,rnd()*.9+.1,rnd()-.5).normalize();b.th.push(d)}hgCAdd(b.x,b.z,1.7);const arr=HGM.cg.get(hgCK(b.x,b.z));b.ent=arr[arr.length-1]});
  HGM.thorns={list,ib,it,TN};ib.frustumCulled=false;it.frustumCulled=false;sc.add(ib,it);list.forEach(hgThornVis);ib.instanceMatrix.needsUpdate=true;it.instanceMatrix.needsUpdate=true}
 /* the factory: in the basin at the foot of the cliff, mountains behind it */
 {const fx=HGR+64,y0=-46,g=new THREE.Group(),mat=new THREE.MeshStandardMaterial({color:0x6a6e74,roughness:.8,metalness:.3}),rust=new THREE.MeshStandardMaterial({color:0x7a4a32,roughness:.9}),dk=new THREE.MeshStandardMaterial({color:0x3a3d42,roughness:.9}),win=new THREE.MeshBasicMaterial({color:0xffd070}),box=(w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||mat);o.position.set(x,y,z);g.add(o);return o};
  box(90,30,52,0,15,0);box(60,18,34,-6,39,0,rust);box(34,14,22,58,7,-26,rust);box(26,10,18,56,5,30);box(40,22,26,-62,11,-34,dk);box(28,16,20,-60,8,38,rust);
  for(let r=0;r<2;r++)for(let i=0;i<14;i++)box(2.4,3.2,.3,-39+i*6,10+r*9,26.2,win);
  [[-30,-10],[0,-10],[30,-10],[-15,16],[15,16]].forEach(c=>{const ch=new THREE.Mesh(new THREE.CylinderGeometry(3.4,4.4,64,14),rust);ch.position.set(c[0],30+32,c[1]);g.add(ch);const sm=new THREE.Mesh(new THREE.SphereGeometry(9,10,8),new THREE.MeshBasicMaterial({color:0x7a7a7a,transparent:true,opacity:.4,fog:true}));sm.position.set(c[0]+8,104,c[1]);g.add(sm)});
  for(let i=0;i<6;i++){const t=new THREE.Mesh(new THREE.CylinderGeometry(7,7,18,18),mat);t.position.set(-30+i*12,9,-48);g.add(t)}
  for(let i=0;i<5;i++){const pp=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,70,8),dk);pp.rotation.z=Math.PI/2;pp.position.set(0,6+i*3,34+i*1.6);g.add(pp)}
  for(let i=0;i<10;i++){const c=box(8,3.6,3,-40+i*9,2.2,-70,i%2?rust:dk)}
  g.position.set(fx,y0,0);g.rotation.y=-Math.PI/2;sc.add(g);HGM.fac=g}

 /* the crater: a lake of lava and a warm light */
 {const lv=new THREE.Mesh(new THREE.CircleGeometry(HGQ.CR*.85,40),new THREE.MeshBasicMaterial({color:0xff5a14}));lv.rotation.x=-Math.PI/2;lv.position.set(HGQ.VX,hgHQ(HGQ.VX,HGQ.VZ)+.4,HGQ.VZ);sc.add(lv);HGM.lavaM=lv;
  const li=new THREE.PointLight(0xff7a30,1.4,220,1.5);li.position.set(HGQ.VX,lv.position.y+12,HGQ.VZ);sc.add(li)}}

/* thorn bushes: touch them and they cut you; slash them enough and they clear */
function hgThornVis(b){const T=HGM.thorns;if(!T)return;const s=b.dead?0:.45+.55*b.hp/b.max,m=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),one=new THREE.Vector3(1,1,1);
 m.compose(new THREE.Vector3(b.x,b.y+1.1*s,b.z),new THREE.Quaternion(),new THREE.Vector3(s,s*.85,s));T.ib.setMatrixAt(b.i,m);
 for(let k=0;k<T.TN;k++){const d=b.th[k];q.setFromUnitVectors(up,d);m.compose(new THREE.Vector3(b.x+d.x*1.35*s,b.y+1.1*s+d.y*1.15*s,b.z+d.z*1.35*s),q,new THREE.Vector3(s,s,s));T.it.setMatrixAt(b.i*T.TN+k,m)}
 T.ib.instanceMatrix.needsUpdate=true;T.it.instanceMatrix.needsUpdate=true}
/* big warning at the top of the screen */
let hgThE=null;function hgThornMsg(){if(!hgThE){hgThE=document.createElement('div');hgThE.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 74px);transform:translateX(-50%);z-index:60;pointer-events:none;display:none;align-items:center;gap:10px;padding:8px 18px 8px 12px;border-radius:999px;background:rgba(40,8,6,.82);border:1.5px solid #ff5a3c;color:#fff;font:800 18px/1.1 system-ui,sans-serif;letter-spacing:.08em;white-space:nowrap;box-shadow:0 4px 18px rgba(0,0,0,.5)';hgThE.innerHTML='<span style="display:inline-flex;width:26px;height:26px;border-radius:50%;background:#ff5a3c;color:#fff;align-items:center;justify-content:center;font-weight:900;font-size:19px">!</span><span>THORNY BUSH!</span>';document.body.appendChild(hgThE)}hgThE.style.display='flex';clearTimeout(hgThE._t);hgThE._t=setTimeout(()=>{hgThE.style.display='none'},1600)}
function hgThornSet(i,hp){const T=HGM.thorns;if(!T)return;const b=T.list[i];if(!b||hp>=b.hp)return;b.hp=hp;if(hp<=0&&!b.dead){b.dead=1;const a=HGM.cg.get(hgCK(b.x,b.z));if(a){const k=a.indexOf(b.ent);if(k>=0)a.splice(k,1)}}hgThornVis(b)}
function hgThornReset(){const T=HGM.thorns;if(!T)return;T.list.forEach(b=>{b.hp=b.max;if(b.dead){b.dead=0;const a=HGM.cg.get(hgCK(b.x,b.z));if(a&&a.indexOf(b.ent)<0)a.push(b.ent)}hgThornVis(b)})}
function hgThornHit(it){if(!(HGM.on&&HGM.q&&HGM.ph==='play'&&P.alive&&HGM.thorns))return;const f=hgFwd(),R=(it&&it.rng||2.2)+.9;let any=0;
 for(const b of HGM.thorns.list){if(b.dead)continue;const dx=b.x-P.x,dz=b.z-P.z,d=Math.hypot(dx,dz);if(d>R+1.3)continue;if(d>2.3&&(dx*f[0]+dz*f[1])/d<.35)continue;
  b.hp-=Math.max(4,(it&&it.dmg||6)*.9);any=1;if(b.hp<=0){b.hp=0;b.dead=1;const a=HGM.cg.get(hgCK(b.x,b.z));if(a){const k=a.indexOf(b.ent);if(k>=0)a.splice(k,1)}}hgThornVis(b);if(HGM.net)hgSend({t:'hg',a:'thn',i:b.i,hp:Math.round(b.hp)})}
 if(any){hgThornMsg();try{snd(180,.08,'sawtooth',.1)}catch(e){}}}
{const _m=hgMelee;hgMelee=function(it,style){try{hgThornHit(it)}catch(e){}return _m(it,style)}}
{const _o=hgOnlineMsg;hgOnlineMsg=function(m,spec){if(m&&m.t==='hg'){if(m.a==='go'||m.a==='meta')HGM.mapSel=m.map==='quell'?'quell':'forest';
  if(m.a==='thn'){if((m.i|0)>=1000)hgCrateOpen((m.i|0)-1000,0);else hgThornSet(m.i|0,+m.hp||0);if(HGN.mode==='host'&&m.f)hgSend({t:'hg',a:'thn',i:m.i|0,hp:+m.hp||0});return}}return _o(m,spec)}}
{const _h=hgHostMsg;hgHostMsg=function(m){if(m.a==='thn'){if((m.i|0)>=1000)hgCrateOpen((m.i|0)-1000,0);else hgThornSet(m.i|0,+m.hp||0);hgSend({t:'hg',a:'thn',i:m.i|0,hp:+m.hp||0});return}return _h(m)}}
/* thorns cut whoever touches them */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(!(HGM.q&&HGM.thorns&&HGM.ph==='play'))return;HGM.thT=(HGM.thT||0)-dt;if(HGM.thT>0)return;HGM.thT=.5;
  for(const b of HGM.thorns.list){if(b.dead)continue;if(P.alive&&Math.hypot(P.x-b.x,P.z-b.z)<2.1&&Math.abs(P.y-b.y)<2.5){P.hp-=4;hgThornMsg();HGM.cod='CUT DOWN BY THORNS';try{snd(240,.1,'sawtooth',.12)}catch(e){}if(P.hp<=0)hgFall()}
   if(!HGM.guest&&!HGM.view)for(const o of HGM.bots){if(!o.dead&&!o.human&&Math.hypot(o.x-b.x,o.z-b.z)<2.1)hgHurtBot(o,4,0,0,'thorn')}}}catch(e){}}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();try{hgThornReset()}catch(e){}}}
/* ----- the fly-over once the platforms are up: five slow seconds high above the valley ----- */
{const _p=hgPost;hgPost=function(dt,me){const was=HGM.ph;_p(dt,me);if(!HGM.q||HGM.view)return;
  if(was==='rise'&&HGM.ph==='count'){HGM.ph='fly';HGM.flyT=0;[hgCt,hgS,hgH_,hgCB,hgC,hgBt,hgBb].forEach(e=>e.style.display='none')}
  if(HGM.ph==='fly'){HGM.flyT+=dt;P.x=me[0];P.z=me[1];P.y=HGTOP;P.vx=P.vz=P.vy=0;P.ground=true;P.prot=1e6;const t=HGM.flyT;
   cam.fov=78;cam.updateProjectionMatrix();cam.position.set(-15+t*1.2,125,230-t*2);cam.lookAt(0,6,-30);cam.updateMatrixWorld();
   if(t>=5){HGM.ph='count';HGM.t=0;cam.fov=S.fov;cam.updateProjectionMatrix();hgCt.style.display='block';hgS.style.display='block';hgH_.style.display='flex';hgCB.style.display='block';hgC.style.display='block'}}}}
/* ----- choose your arena: offline menu and the vote in the waiting area ----- */
function hgPickMap(cb){let d=document.getElementById('hgpm');if(d)d.remove();d=hgDiv('hgpm');d.style.cssText='position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;background:rgba(5,8,12,.88);color:#fff;font:700 13px Inter,sans-serif';
 const card=(id,t,s,c)=>'<div data-m="'+id+'" style="cursor:pointer;touch-action:manipulation;width:min(250px,80vw);padding:16px;border:2px solid '+c+';border-radius:14px;background:#10151c;text-align:center"><div style="font:900 17px Inter,sans-serif;color:'+c+';letter-spacing:.1em">'+t+'</div><div style="opacity:.8;margin-top:6px;font-size:12px">'+s+'</div></div>';
 d.innerHTML='<div style="display:flex;flex-direction:column;gap:12px;align-items:center;max-height:94vh;overflow:auto"><div style="font:900 18px Inter,sans-serif;color:#f2d98a;letter-spacing:.14em">CHOOSE YOUR ARENA</div><div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center">'+card('forest','THE FOREST','24 tributes · forest, mountains, a cliff plateau','#8fd08a')+card('quell','THE QUARTER QUELL','48 tributes · huge valley, volcano, river, white fountain','#f2a45a')+'</div><button id="hgpc" style="padding:10px 22px;border-radius:9px;border:0;background:#555;color:#fff;font:900 13px Inter,sans-serif">CANCEL</button></div>';
 d.querySelectorAll('[data-m]').forEach(e=>e.onclick=()=>{d.remove();cb(e.dataset.m)});$('hgpc').onclick=()=>d.remove()}
bHg.onclick=()=>hgPickMap(m=>{HGM.mapSel=m;hgStart()});
{const _l=hgLbUpd;hgLbUpd=function(m){_l(m);try{const me=(m.pl||[]).find(p=>p.id===HGN.pid),mine=me&&me.mp||'',mv=m.mv||{forest:0,quell:0};let s=document.getElementById('hgmv');if(s)s.remove();s=document.createElement('div');s.id='hgmv';
  s.style.cssText='position:absolute;right:max(10px,env(safe-area-inset-right));top:50%;transform:translateY(-50%);width:min(190px,36vw);max-width:calc(100vw - 20px);box-sizing:border-box;overflow:hidden;background:#10151c;border:1px solid #f2d98a;border-radius:12px;padding:10px;text-align:center';
  const btn=(id,t,c)=>'<button data-m="'+id+'" style="display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;margin:6px 0;padding:10px 4px;overflow:hidden;border-radius:9px;border:2px solid '+(mine===id?c:'#333')+';background:'+(mine===id?'#1d2a22':'#161b22')+';color:#fff;font:800 12px Inter,sans-serif;touch-action:manipulation">'+t+'<br><span style="color:'+c+'">'+(mv[id]||0)+' VOTES</span></button>';
  s.innerHTML='<div style="font:900 12px Inter,sans-serif;color:#f2d98a;letter-spacing:.12em">VOTE: ARENA</div>'+btn('forest','THE FOREST<br>24 TRIBUTES','#8fd08a')+btn('quell','QUARTER QUELL<br>48 TRIBUTES','#f2a45a')+'<div style="opacity:.6;font-size:10px">No votes = the Forest</div>';
  s.querySelectorAll('button').forEach(b=>b.onclick=()=>hgSend({t:'hg',a:'mvote',map:mine===b.dataset.m?'':b.dataset.m}));hgLb.appendChild(s)}catch(e){console.error(e)}}}

/* the Gamemakers close the Quell in over time, since it is twice the size */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(HGM.q&&HGM.ph==='play'&&!HGM.over&&!HGM.guest&&!HGM.view){const k=Math.floor((HGM.t-300)/180);if(k>=0&&k>(HGM.zk==null?-1:HGM.zk)){HGM.zk=k;hgShrink(.2,'THE GAMEMAKERS')}}}catch(e){}}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();HGM.zk=null}}

/* ----- more to find on the Quell: Gamemaker crates, healing springs, the fountain ----- */
function hgQPlaces(tx){const rnd=Math.random,wood=new THREE.MeshStandardMaterial({map:tx.bark,color:0xa8845a,roughness:.9}),band=new THREE.MeshStandardMaterial({color:0x8a8f96,roughness:.5,metalness:.7});HGM.crates=[];HGM.springs=[];
 const spots=[[120,40],[-100,100],[200,-40],[-60,-60],[60,-110],[-150,-30],[30,150],[240,100],[-210,-150],[-30,-200],[130,-230],[-140,-250],[290,-90],[0,-330]];
 spots.forEach((p,k)=>{let x=p[0]+(rnd()-.5)*14,z=p[1]+(rnd()-.5)*14;if(hgHit(x,z,1.2)||hgDepth(x,z)>0)return;const y=hgH(x,z),g=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(1.4,.9,1),wood);b.position.y=.45;g.add(b);
  const lid=new THREE.Group(),l=new THREE.Mesh(new THREE.BoxGeometry(1.46,.2,1.06),wood);l.position.set(0,.1,.5);lid.add(l);lid.position.set(0,.9,-.5);g.add(lid);
  const bd=new THREE.Mesh(new THREE.BoxGeometry(.2,.96,1.06),band);bd.position.set(0,.45,0);g.add(bd);const gl=new THREE.Mesh(new THREE.BoxGeometry(.3,.1,.1),new THREE.MeshBasicMaterial({color:0xf2d98a}));gl.position.set(0,.95,.55);g.add(gl);
  g.position.set(x,y,z);g.rotation.y=rnd()*6.283;sc.add(g);hgCAdd(x,z,.85);HGM.crates.push({x,z,y,lid,opened:0,k:HGM.crates.length})});
 HGQ.SPR.forEach(p=>{const x=p[0],z=p[1],y=hgH(x,z),g=new THREE.Group(),d=new THREE.Mesh(new THREE.CircleGeometry(2.4,28),new THREE.MeshBasicMaterial({color:0x6af0d0,transparent:true,opacity:.65,fog:false}));d.rotation.x=-Math.PI/2;d.position.y=.15;g.add(d);
  for(let i=0;i<8;i++){const a=i/8*6.283,s=new THREE.Mesh(new THREE.DodecahedronGeometry(.55,0),new THREE.MeshStandardMaterial({color:0x9a968c,roughness:1}));s.position.set(Math.cos(a)*2.7,.3,Math.sin(a)*2.7);g.add(s)}
  g.position.set(x,y,z);sc.add(g);HGM.springs.push({x,z,y,t:0})})}
function hgCrateOpen(k,send){const c=HGM.crates&&HGM.crates[k];if(!c||c.opened)return;c.opened=1;c.lid.rotation.x=-1.9;try{snd(260,.12,'triangle',.14)}catch(e){}
 if(send&&HGM.net)hgSend({t:'hg',a:'thn',i:1000+k,hp:0});
 if(!HGM.guest&&!HGM.view){const pool=['medkit','water','bread','apple','sword','axe','spear','bow','shield','backpack','survkit','knife','hammer'];for(let i=0;i<2;i++){const id=pool[(Math.random()*pool.length)|0];hgGround(id,id==='tknife'?5:1,c.x+(i?.9:-.9),c.z+(Math.random()-.5)*.8)}}}
HGM.acts.push(dt=>{if(!HGM.q||!HGM.crates||HGM.ph!=='play'||HGM.climb)return null;let best=null,bd=2.5;for(const c of HGM.crates){if(c.opened)continue;const d=Math.hypot(c.x-P.x,c.z-P.z);if(d<bd&&Math.abs(c.y-P.y)<3){bd=d;best=c}}if(!best)return null;
 return{t:'OPEN GAMEMAKER CRATE',f(){if(HGM.guest){best.opened=1;best.lid.rotation.x=-1.9;hgSend({t:'hg',a:'thn',i:1000+best.k,hp:0})}else hgCrateOpen(best.k,1)}}});
HGM.acts.push(dt=>{if(!HGM.q||HGM.ph!=='play'||!HGM.springs)return null;for(const s of HGM.springs){if(Math.hypot(s.x-P.x,s.z-P.z)<3.4&&P.alive){if(HGM.clock-(s.t||-999)<45)return{t:'SPRING IS RESTING…',f(){}};return{t:'DRINK FROM THE HEALING SPRING',f(){s.t=HGM.clock;P.hp=Math.min(500,P.hp+140);HGM.thi=Math.min(100,HGM.thi+25);try{snd(660,.2,'sine',.12);toast('THE SPRING HEALS YOU')}catch(e){}}}}}return null});
{const _r=hgS2Reset;hgS2Reset=function(){_r();try{(HGM.crates||[]).forEach(c=>{c.opened=0;c.lid.rotation.x=0});(HGM.springs||[]).forEach(s=>s.t=-999)}catch(e){}}}
{const _x=hgQExtras;hgQExtras=function(tx){_x(tx);hgQPlaces(tx)}}
