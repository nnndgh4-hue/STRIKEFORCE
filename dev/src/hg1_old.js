/* =====================================================================
   HUNGER GAMES · stage 1: the arena, the 24 platforms, the opening cutscene, hunger and thirst, ponds, the forest, day and night, 23 walking tributes
   ===================================================================== */
const HGM={on:0,map:0,ph:'',t:0,prev:'',starting:0,hun:100,thi:100,clock:60,bots:[],py:-6.2,me:0,plat:[],ponds:[],ch:[],cg:new Map(),acts:[],eHeld:0,eEdge:0,drinkT:0,gong:0,env:null,px:0,pz:0};
const HGR=124,HGPR=17.5,HGPN=24,HGTOP=.045,HGDEEP=6.4,HGRISE=7.5,HGCOUNT=10,HGDAY=300,HGNIGHT=180;
const hgss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const hgLerp=(a,b,t)=>a+(b-a)*t;
/* ---------- the land ---------- */
const HGP=[{x:-62,z:-70,r:5.2,d:1.5},{x:78,z:-48,r:4.6,d:1.4},{x:92,z:70,r:5.4,d:1.5},{x:-88,z:-14,r:4.8,d:1.4},{x:30,z:88,r:5,d:1.5},{x:-24,z:-86,r:4.4,d:1.3},{x:-70,z:62,r:23,d:3.5,big:1}];
function hgBase(x,z){const r=Math.hypot(x,z);let h=Math.sin(x*.031+1.3)*Math.cos(z*.027)*2.1+Math.sin(x*.057+z*.043)*1.2+Math.sin(z*.083-x*.05+2)*.65+Math.sin(x*.13+z*.11)*.28+2.4;return Math.max(.4,h)*hgss(34,64,r)}
function hgH(x,z){let h=hgBase(x,z);for(const p of HGP){const d=Math.hypot(x-p.x,z-p.z);if(d<p.r*2.1){const k=1-hgss(p.r*1.05,p.r*2,d);h+=(p.b0-h)*k;h-=p.d*(1-hgss(0,p.r*1.05,d))}}return h+hgss(100,122,Math.max(Math.abs(x),Math.abs(z)))*10}
HGP.forEach(p=>{p.b0=hgBase(p.x,p.z);p.L=p.b0-.55;p.sr=0;for(let d=0;d<p.r*2;d+=.1){if(hgH(p.x+d,p.z)>=p.L){p.sr=d;break}}});
function hgDepth(x,z){let m=0;for(const p of HGP){const d=Math.hypot(x-p.x,z-p.z);if(d<p.r*1.4){const w=p.L-hgH(x,z);if(w>m)m=w}}return m}
function hgPond(x,z,pad){let best=null,bd=1e9;for(const p of HGP){const d=Math.hypot(x-p.x,z-p.z)-p.sr;if(d<bd){bd=d;best=p}}return bd<=(pad||0)?{p:best,d:bd}:null}
const hgPlat=i=>{const a=i*6.2831853/HGPN;return[Math.cos(a)*HGPR,Math.sin(a)*HGPR]};
function hgOnPlat(x,z){for(let i=0;i<HGPN;i++){const p=hgPlat(i);if(Math.hypot(x-p[0],z-p[1])<1.62)return i}return -1}
function hgDais(x,z){const r=Math.hypot(x,z);return r<8?1.1:r<10.6?1.1*(10.6-r)/2.6:0}
function hgG(x,z){return Math.max(hgH(x,z),hgOnPlat(x,z)>=0?HGTOP:0,hgDais(x,z))}
/* ---------- trees and rocks: circles that people and tributes cannot walk through ---------- */
const hgCK=(x,z)=>(Math.floor(x/8)+40)*100+(Math.floor(z/8)+40);
function hgCAdd(x,z,r){const k=hgCK(x,z);let a=HGM.cg.get(k);if(!a)HGM.cg.set(k,a=[]);a.push([x,z,r])}
function hgHit(x,z,rad){const cx=Math.floor(x/8),cz=Math.floor(z/8);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=HGM.cg.get((cx+i+40)*100+(cz+j+40));if(a)for(const c of a){const dx=x-c[0],dz=z-c[1],rr=c[2]+rad;if(dx*dx+dz*dz<rr*rr)return c}}return null}
function hgPush(o,rad){for(let k=0;k<3;k++){const c=hgHit(o.x,o.z,rad);if(!c)return;let dx=o.x-c[0],dz=o.z-c[1],d=Math.hypot(dx,dz)||.01;const need=c[2]+rad-d+.02;o.x+=dx/d*need;o.z+=dz/d*need}}
function hgB64(b){const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer}
function hgGeo(d){const P=new Uint16Array(hgB64(d.p)),U=new Uint16Array(hgB64(d.u)),O=new Int8Array(hgB64(d.o)),I=new Uint16Array(hgB64(d.i)),pos=new Float32Array(d.n*3),uv=new Float32Array(d.n*2),nor=new Float32Array(d.n*3);
 for(let i=0;i<d.n;i++){for(let k=0;k<3;k++){pos[i*3+k]=d.mn[k]+(d.mx[k]-d.mn[k])*P[i*3+k]/65535;nor[i*3+k]=O[i*3+k]/127}uv[i*2]=U[i*2]/65535;uv[i*2+1]=U[i*2+1]/65535}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();return g}
function hgTex(src,rep,srgb){const t=new THREE.TextureLoader().load(src);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);if(srgb!==false)t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
function hgHoles(mat){mat.onBeforeCompile=sh=>{sh.uniforms.hgP={value:Array.from({length:HGPN},(_,i)=>{const p=hgPlat(i);return new THREE.Vector2(p[0],p[1])})};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vHgW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvHgW=(modelMatrix*vec4(transformed,1.0)).xz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vHgW;uniform vec2 hgP['+HGPN+'];').replace('void main() {','void main() {\nfor(int i=0;i<'+HGPN+';i++){if(distance(vHgW,hgP[i])<1.62)discard;}')};mat.customProgramCacheKey=()=>'hgholes'+(mat.map?1:0);return mat}
/* ---------- the map ---------- */
MD.hg={n:'THE ARENA',d:'A huge forest with a cornucopia in the middle.',gc:'#4f7a3a',gk:'conc',
 sky:['#6fb0ee','#a8d4f2','#e8f0e0'],fog:0x9cc8ea,fn:22,ff:118,sun:[0xfff0d0,1.1,[50,80,-30]],hemi:[0xcfe6ff,0x4a5a38,.75],
 T:{step:['#9aa1a8','conc'],cover:['#9fa6ad','conc'],crate:['#b88a4a','wood'],dark:'#33373c',rail:['#8a6a44','wood']},
 crt:[],zones:[[0,0]],bar:[],pvp:{hx:21,hz:17,sp:[[-18.5,0],[18.5,0]],build(){}},
 pve(){if(typeof MZ!=='undefined'&&MZ.dry)return;HGM.cg.clear();HGM.plat=[];HGM.ch=[];HGM.waters=[];
  const A=HGA.tex,tx={ter:hgTex(A.ter,[1,1]),metal:hgTex(A.metal,[2,2]),rock:hgTex(A.rock,[3,1]),dirt:hgTex(A.dirt,[6,6]),atlas:hgTex(A.atlas,null)};tx.atlas.flipY=true;HGM.tx=tx;
  /* terrain */
  {const S=250,N=200,geo=new THREE.PlaneGeometry(S,S,N,N);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position,uv=geo.attributes.uv,col=new Float32Array(pos.count*3);
   for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),h=hgH(x,z);pos.setY(i,h);uv.setXY(i,x/7,z/7);const dm=Math.max(Math.abs(x),Math.abs(z)),n=(Math.sin(x*.9)*Math.cos(z*.8)+Math.sin(x*.31+z*.37))*.035;let r=1,g=1,b=1;
    const pd=hgPond(x,z,3.2);if(pd){const k=1-Math.max(0,pd.d)/3.2;r=1-.45*k;g=1-.55*k;b=1-.62*k}
    if(h>5.2){const k=hgss(5.2,8,h);r=hgLerp(r,.78,k);g=hgLerp(g,.76,k);b=hgLerp(b,.7,k)}
    if(dm>104){const k=hgss(104,118,dm);r=hgLerp(r,.6,k);g=hgLerp(g,.58,k);b=hgLerp(b,.52,k)}
    col[i*3]=r+n;col[i*3+1]=g+n;col[i*3+2]=b+n}
   geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.computeVertexNormals();
   const ter=new THREE.Mesh(geo,hgHoles(new THREE.MeshStandardMaterial({map:tx.ter,vertexColors:true,roughness:1})));ter.receiveShadow=true;sc.add(ter);solids.push(ter);{const gi=solids.indexOf(ground);if(gi>=0)solids.splice(gi,1)};HGM.terM=ter}
  /* the packed dirt around the cornucopia */
  {const pg=new THREE.Mesh(new THREE.CircleGeometry(31,72),hgHoles(new THREE.MeshStandardMaterial({map:tx.dirt,roughness:1,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,color:0xd8c8a8})));pg.rotation.x=-Math.PI/2;pg.position.y=.012;sc.add(pg)}
  /* water: the same water as capture the flag */
  {const wt=new THREE.TextureLoader().load('data:image/jpeg;base64,'+WTR.img);wt.wrapS=wt.wrapT=THREE.MirroredRepeatWrapping;wt.encoding=THREE.sRGBEncoding;wt.anisotropy=4;HGM.wtx=wt;
   HGP.forEach(p=>{wt.repeat.set(1,1);const m=new THREE.Mesh(new THREE.CircleGeometry(p.r*1.5,48),new THREE.MeshStandardMaterial({map:wt,color:0xbfe4ff,transparent:true,opacity:.82,roughness:.12,metalness:.15,side:THREE.DoubleSide,depthWrite:false,emissive:0x0a2a44,emissiveIntensity:.5}));m.geometry.attributes.uv.array.forEach((v,i,a)=>{a[i]=v*(p.big?5:1.6)});m.rotation.x=-Math.PI/2;m.position.set(p.x,p.L,p.z);m.renderOrder=3;sc.add(m);HGM.waters.push(m)})}
  /* the 24 platforms: a shaft, a lift and a ring that hides the edge of the hole */
  {const mm=new THREE.MeshStandardMaterial({map:tx.metal,color:0x9aa0a8,roughness:.45,metalness:.7}),shaft=new THREE.MeshStandardMaterial({map:tx.metal,color:0x555a62,roughness:.6,metalness:.6,side:THREE.BackSide,emissive:0x0a0a0c}),glow=new THREE.MeshBasicMaterial({color:0xffc864}),dk=new THREE.MeshStandardMaterial({color:0x0e0f12,roughness:1});
   for(let i=0;i<HGPN;i++){const[x,z]=hgPlat(i),g=new THREE.Group();g.position.set(x,0,z);
    const sh=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,HGDEEP,28,1,true),shaft);sh.position.y=-HGDEEP/2;g.add(sh);
    const fl=new THREE.Mesh(new THREE.CircleGeometry(1.6,24),dk);fl.rotation.x=-Math.PI/2;fl.position.y=-HGDEEP;g.add(fl);
    [1.1,2.5,3.9,5.3].forEach(y=>{const r=new THREE.Mesh(new THREE.TorusGeometry(1.57,.035,6,28),glow);r.rotation.x=Math.PI/2;r.position.y=-y;g.add(r)});
    const disc=new THREE.Mesh(new THREE.CylinderGeometry(1.58,1.58,.4,32),mm);g.add(disc);
    const edge=new THREE.Mesh(new THREE.TorusGeometry(1.44,.03,6,32),glow);edge.rotation.x=Math.PI/2;g.add(edge);
    const rim=new THREE.Mesh(new THREE.RingGeometry(1.5,2.1,40),new THREE.MeshStandardMaterial({map:tx.metal,color:0x8d939b,roughness:.5,metalness:.6,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));rim.rotation.x=-Math.PI/2;rim.position.y=.03;g.add(rim);
    sc.add(g);HGM.plat.push({g,disc,edge,x,z})}
   hgPlatY(HGTOP)}
  HGM.bushRaw=[];HGM.treeRaw=[];hgCornucopia(tx);hgForest(tx)}};
Object.defineProperty(MAPS,'hg',{value:{n:MD.hg.n,d:MD.hg.d,gc:MD.hg.gc,fog:MD.hg.fog},enumerable:false,writable:true,configurable:true});
function hgPlatY(y){HGM.py=y;HGM.plat.forEach(p=>{p.disc.position.y=y-.2;p.edge.position.y=y+.012})}
/* ---------- the cornucopia: a huge metal horn on a stone ring ---------- */
function hgCornucopia(tx){const gold=new THREE.MeshStandardMaterial({map:tx.metal,color:0xd6b45a,roughness:.32,metalness:.85,side:THREE.DoubleSide}),stone=new THREE.MeshStandardMaterial({map:tx.rock,color:0xb8b2a6,roughness:.9});
 const G=new THREE.Group(),ring=new THREE.Mesh(new THREE.CylinderGeometry(8,10.6,1.1,64),stone);ring.position.y=.55;G.add(ring);
 /* the horn: 16 pieces along a curve, wider and wider, the mouth open towards +x and the sky */
 const pts=[],N=16;for(let i=0;i<=N;i++){const t=i/N;pts.push({x:-6.5+Math.sin(t*1.5)*10.8+t*2,y:1.3+t*t*4.6+Math.sin(t*3)*.4,z:-2.5+t*3.2-t*t*2.6,r:.55+t*t*3.6})}
 for(let i=0;i<N;i++){const a=pts[i],b=pts[i+1],dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,len=Math.hypot(dx,dy,dz),seg=new THREE.Mesh(new THREE.CylinderGeometry(b.r,a.r,len*1.04,24,1,true),gold);seg.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);seg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx,dy,dz).normalize());G.add(seg);
  if(a.y-a.r<2.6){cols.push({a:a.x-a.r*.85,b:a.x+a.r*.85,c:a.z-a.r*.85,d:a.z+a.r*.85,lo:0,hi:Math.max(.9,a.y+a.r*.5)});hgCAdd(a.x,a.z,a.r*.9)}}
 const mouth=pts[N],lip=new THREE.Mesh(new THREE.TorusGeometry(mouth.r,.22,8,36),gold);lip.position.set(mouth.x,mouth.y,mouth.z);lip.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(pts[N].x-pts[N-1].x,pts[N].y-pts[N-1].y,pts[N].z-pts[N-1].z).normalize());G.add(lip);
 HGM.horn={x:mouth.x,y:mouth.y,z:mouth.z,r:mouth.r};
 /* a glow inside the mouth so it reads from far away, and some stone pillars around the ring */
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.4,p=new THREE.Mesh(new THREE.CylinderGeometry(.5,.62,2.2+(i%2)*.7,10),stone);p.position.set(Math.cos(a)*11.8,1.1+(i%2)*.35,Math.sin(a)*11.8);G.add(p);hgCAdd(p.position.x,p.position.z,.6)}
 sc.add(G);HGM.corn=G}
/* ---------- the forest: thousands of low poly trees, bushes and rocks drawn as groups ---------- */
function hgForest(tx){const M=HGA.m,rnd=Math.random,mat=new THREE.MeshStandardMaterial({map:tx.atlas,roughness:.95,side:THREE.DoubleSide});
 const G={},kinds={tree:['Tree_1_A','Tree_1_B','Tree_2_A','Tree_2_C','Tree_3_A','Tree_4_A'],bare:['Tree_Bare_1_A','Tree_Bare_2_A'],bush:['Bush_2_A','Bush_3_A','Bush_4_A'],rock:['Rock_3_A','Rock_3_F','Rock_1_A'],boulder:['Rock_1_K']};
 const CS=40,list={};const put=(name,x,z,s,yaw,r)=>{if(name.startsWith('Bush'))HGM.bushRaw.push({x,z,s});else if(name.startsWith('Tree_')&&!name.startsWith('Tree_Bare'))HGM.treeRaw.push({x,z,r:r||.5,yaw});const cx=Math.floor((x+HGR+2)/CS),cz=Math.floor((z+HGR+2)/CS),k=name+'|'+cx+'|'+cz;(list[k]=list[k]||{name,cx,cz,a:[]}).a.push([x,z,s,yaw]);if(r)hgCAdd(x,z,r)};
 const free=(x,z,pad)=>{if(Math.hypot(x,z)<40)return false;for(const p of HGP)if(Math.hypot(x-p.x,z-p.z)<p.r*1.55+pad)return false;return Math.max(Math.abs(x),Math.abs(z))<HGR-3};
 const CELL=3.7;for(let x=-HGR+2;x<HGR-2;x+=CELL)for(let z=-HGR+2;z<HGR-2;z+=CELL){const px=x+(rnd()-.5)*CELL*.9,pz=z+(rnd()-.5)*CELL*.9,r=Math.hypot(px,pz);if(!free(px,pz,1.5))continue;const dens=hgss(40,66,r)*.62+.12;
  const q=rnd();if(q<dens){const bare=rnd()<.11,nm=(bare?kinds.bare:kinds.tree)[(rnd()*(bare?2:6))|0],s=1.55+rnd()*1.1;put(nm,px,pz,s,rnd()*6.283,.3*s+.2)}
  else if(q<dens+.14){const nm=kinds.bush[(rnd()*3)|0],s=2.4+rnd()*1.6;put(nm,px,pz,s,rnd()*6.283,0)}
  else if(q<dens+.17){const big=rnd()<.28,nm=big?'Rock_1_K':kinds.rock[(rnd()*3)|0],s=big?.9+rnd()*.7:3.2+rnd()*2.6;put(nm,px,pz,s,rnd()*6.283,big?1.35*s:.5*s)}}
 /* a few scattered rocks and bushes on the open dirt, but never where the platforms are */
 for(let i=0;i<46;i++){const a=rnd()*6.283,r=24+rnd()*13,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(r-HGPR)<3.6)continue;put('Rock_3_A',x,z,3+rnd()*2,rnd()*6.283,1.3)}
 const geos={},m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),v3=new THREE.Vector3(),s3=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);let count=0;
 const bySlot={};for(const k in list)(bySlot[list[k].cx+'|'+list[k].cz]=bySlot[list[k].cx+'|'+list[k].cz]||[]).push(list[k]);
 for(const key in bySlot){const arr=bySlot[key],cx=arr[0].cx,cz=arr[0].cz,meshes=[];
  for(const e of arr){const g=geos[e.name]||(geos[e.name]=hgGeo(M[e.name])),im=new THREE.InstancedMesh(g,mat,e.a.length);
   e.a.forEach((o,i)=>{const y=hgH(o[0],o[1])-.12*o[2];q4.setFromAxisAngle(up,o[3]);m4.compose(v3.set(o[0],y,o[1]),q4,s3.set(o[2],o[2],o[2]));im.setMatrixAt(i,m4)});
   im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;sc.add(im);meshes.push(im);count+=e.a.length}
  const mx=-HGR-2+(cx+.5)*CS,mz=-HGR-2+(cz+.5)*CS;HGM.ch.push({s:new THREE.Sphere(new THREE.Vector3(mx,4,mz),CS*.78+6),m:meshes})}
 HGM.treeN=count}
