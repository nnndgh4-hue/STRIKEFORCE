/* =====================================================================
   HUNGER GAMES · the arena: forest, rocky badlands, mountains, a valley, a cliff plateau, caves and cabins
   ===================================================================== */
const HGM={on:0,map:0,ph:'',t:0,prev:'',starting:0,hun:100,thi:100,clock:60,bots:[],py:-6.2,me:0,plat:[],ponds:[],ch:[],cg:new Map(),ze:174,zt:174,acts:[],eHeld:0,eEdge:0,drinkT:0,gong:0,env:null,px:0,pz:0,caves:[],cabins:[],rocks:0,bushRaw:[],treeRaw:[]};
let HGR=176,HGEXT=52,HGPR=17.5,HGPN=24,HGTOP=.045;const HGDEEP=6.4,HGRISE=7.5,HGCOUNT=10,HGDAY=300,HGNIGHT=180;
/* drawing things must never use up the shared random numbers, so every player gets the same arena on any graphics setting */
const hgRnd0=Math.random;function hgQuiet(f){const r=Math.random;Math.random=hgRnd0;try{return f()}finally{Math.random=r}}
const hgss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const hgLerp=(a,b,t)=>a+(b-a)*t;
/* places that are flattened or cleared */
const HGCL=[[-40,10,20],[62,-10,18],[0,-84,16],[100,100,22],[-110,110,20],[96,-112,18],[-20,120,14]];
const HGCV=[{x:-46,z:-118,yaw:Math.PI},{x:40,z:-126,yaw:Math.PI},{x:126,z:-64,yaw:-Math.PI/2},{x:-150,z:-20,yaw:Math.PI/2},{x:140,z:70,yaw:-Math.PI/2},{x:-120,z:-78,yaw:Math.PI/2}];
const HGCB=[{x:-40,z:10,yaw:.3},{x:62,z:-10,yaw:-.4},{x:100,z:100,yaw:.2},{x:-110,z:110,yaw:-.3}];
const HGP=[{x:-62,z:-70,r:5.2,d:1.5},{x:78,z:-48,r:4.6,d:1.4},{x:92,z:70,r:5.4,d:1.5},{x:-88,z:-14,r:4.8,d:1.4},{x:30,z:88,r:5,d:1.5},{x:-24,z:-86,r:4.4,d:1.3},{x:-15,z:145,r:4.8,d:1.4},{x:140,z:8,r:5,d:1.4},{x:-70,z:62,r:23,d:3.5,big:1}];
function hgRidge(x,z){return (1-Math.abs(Math.sin(x*.043+z*.012+.7)))*.7+.3*Math.abs(Math.sin(x*.11+z*.07))}
function hgBase0(x,z){const r=Math.hypot(x,z),val=hgss(95,130,z),mtn=hgss(-96,-146,z),pl=hgss(100,128,-x);
 let h=Math.sin(x*.031+1.3)*Math.cos(z*.027)*2.1+Math.sin(x*.057+z*.043)*1.2+Math.sin(z*.083-x*.05+2)*.65+Math.sin(x*.13+z*.11)*.28+2.4;
 h=Math.max(.4,h*(1-.62*val)-val*2.2)*hgss(34,64,r);
 h+=mtn*(8+24*hgRidge(x,z));
 {const u=-x,steep=hgss(127,132,u),gen=hgss(100,170,u),ramp=hgss(10,16,z)*(1-hgss(44,52,z));h+=14*(steep+(gen-steep)*ramp)}
 {const w=hgss(60,100,x)*hgss(-20,-60,z),n=.5+.5*Math.sin(x*.045+1)*Math.sin(z*.055+.4)+.2*Math.sin(x*.12)*Math.cos(z*.1);h+=w*(4+8*hgss(.25,.55,n))}
 h+=hgss(95,125,x)*hgss(-35,-5,z)*(1-hgss(55,85,z))*(1-hgss(HGR-8,HGR+10,Math.abs(z)))*8*(.5+.5*Math.sin(x*.07)*Math.sin(z*.09+1));
 return h}
const HGFL=HGCV.concat(HGCB);
HGFL.forEach(c=>{c.h=hgBase0(c.x,c.z)});
function hgBase(x,z){let h=hgBase0(x,z);for(const c of HGFL){const d=Math.hypot(x-c.x,z-c.z);if(d<22){const k=1-hgss(9,21,d);h+=(c.h-h)*k}}return h}
/* rugged mountain shapes: sharp ridges and gullies at many sizes */
function hgVn(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,h=(a,b)=>{let n=(a*374761393+b*668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296},u=f*f*(3-2*f),v=g*g*(3-2*g);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v}
function hgPeak(x,y){const x0=x,y0=y,wx=(hgVn(x*.9+5,y*.9)-.5)*1.1,wy=(hgVn(x*.9,y*.9+8)-.5)*1.1;let s=0,a=.6,p=1;for(let o=0;o<5;o++){const v=hgVn((x+wx)+o*17.3,(y+wy)-o*9.1)*2-1,n=1-Math.sqrt(v*v+.018);s+=a*n*n*p;p=Math.min(1,Math.max(0,n*1.35));x*=2.03;y*=2.03;a*=.42}
 /* broad massifs under the ridges, so peaks rise out of mountains instead of standing alone like needles */
 const m=hgVn(x0*.33+11,y0*.33-4);return s*.72+m*m*.38}
function hgBorder(x,z){const m=Math.max(Math.abs(x),Math.abs(z)),b=hgss(HGR-14,HGR+30,m);return b?b*(40+8*Math.sin(x*.08+z*.06))+(m>HGR+4?hgss(HGR+4,HGR+46,m)*(hgPeak(x*.021+50,z*.021)*(HGM.q?95:46)-10):0):0}
function hgH(x,z){let h=hgBase(x,z);for(const p of HGP){const d=Math.hypot(x-p.x,z-p.z);if(d<p.r*2.1){const k=1-hgss(p.r*1.05,p.r*2,d);h+=(p.b0-h)*k;h-=p.d*(1-hgss(0,p.r*1.05,d))}}return h+hgBorder(x,z)}
HGP.forEach(p=>{p.b0=hgBase(p.x,p.z);p.L=p.b0-.55;p.sr=0;for(let d=0;d<p.r*2;d+=.1){if(hgH(p.x+d,p.z)>=p.L){p.sr=d;break}}});
function hgDepth(x,z){let m=0;for(const p of HGP){const d=Math.hypot(x-p.x,z-p.z);if(d<p.r*1.4){const w=p.L-hgH(x,z);if(w>m)m=w}}return m}
function hgPond(x,z,pad){let best=null,bd=1e9;for(const p of HGP){const d=Math.hypot(x-p.x,z-p.z)-p.sr;if(d<bd){bd=d;best=p}}return bd<=(pad||0)?{p:best,d:bd}:null}
function hgBio(x,z,h){let tr=1,rk=1,bu=1;const mtn=hgss(-96,-140,z),bad=hgss(60,100,x)*hgss(-20,-60,z),val=hgss(95,130,z),pl=hgss(100,128,-x);
 tr=Math.max(0,1-bad*.92-mtn*.8-val*.88-pl*.62);rk=1+bad*3.6+mtn*2.6+pl*2.4;bu=1+val*.8-bad*.5;
 for(const c of HGCL){const d=Math.hypot(x-c[0],z-c[1]);tr*=hgss(c[2]*.8,c[2]*1.2,d);if(d<c[2])rk*=.5}
 let rw=Math.max(bad*.9,mtn*.85,pl*.8);if(h!=null){rw=Math.max(rw,hgss(11,18,h)*.7)}
 return{tr,rk,bu,rw,bad,mtn,val,pl}}
/* trees and rocks: circles for people and tributes; rocks are also small hills you can climb */
const hgCK=(x,z)=>(Math.floor(x/8)+60)*200+(Math.floor(z/8)+60);
function hgCAdd(x,z,r,rock,h,name,s,yaw,baseY){const k=hgCK(x,z);let a=HGM.cg.get(k);if(!a)HGM.cg.set(k,a=[]);a.push([x,z,r,rock?1:0,h||0,name,s,yaw,baseY])}
function hgHit(x,z,rad,noRock){const cx=Math.floor(x/8),cz=Math.floor(z/8);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=HGM.cg.get((cx+i+60)*200+(cz+j+60));if(a)for(const c of a){if(noRock&&c[3])continue;const dx=x-c[0],dz=z-c[1],rr=c[2]+rad;if(dx*dx+dz*dz<rr*rr)return c}}return null}
const HGRM={};
function hgRockMap(name){let m=HGRM[name];if(m)return m;const d=HGA.m[name],P=new Uint16Array(hgB64(d.p)),I=new Uint16Array(hgB64(d.i)),G=32,g=new Float32Array(G*G).fill(-1e9),sx=(d.mx[0]-d.mn[0]),sz=(d.mx[2]-d.mn[2]),sy=(d.mx[1]-d.mn[1]);
 const X=i=>d.mn[0]+sx*P[i*3]/65535,Y=i=>d.mn[1]+sy*P[i*3+1]/65535,Z=i=>d.mn[2]+sz*P[i*3+2]/65535,cx=x=>(x-d.mn[0])/sx*(G-1),cz=z=>(z-d.mn[2])/sz*(G-1);
 for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2],ax=cx(X(a)),az=cz(Z(a)),bx=cx(X(b)),bz=cz(Z(b)),qx=cx(X(c)),qz=cz(Z(c)),ay=Y(a),by=Y(b),qy=Y(c);
  const x0=Math.max(0,Math.floor(Math.min(ax,bx,qx))),x1=Math.min(G-1,Math.ceil(Math.max(ax,bx,qx))),z0=Math.max(0,Math.floor(Math.min(az,bz,qz))),z1=Math.min(G-1,Math.ceil(Math.max(az,bz,qz))),den=(bz-qz)*(ax-qx)+(qx-bx)*(az-qz);
  for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++){let y;if(Math.abs(den)<1e-9){y=Math.max(ay,by,qy)}else{const l1=((bz-qz)*(i-qx)+(qx-bx)*(j-qz))/den,l2=((qz-az)*(i-qx)+(ax-qx)*(j-qz))/den,l3=1-l1-l2;if(l1<-.02||l2<-.02||l3<-.02)continue;y=l1*ay+l2*by+l3*qy}if(y>g[j*G+i])g[j*G+i]=y}}
 return HGRM[name]={g,G,x0:d.mn[0],z0:d.mn[2],sx,sz}}
function hgRockTop(x,z){const cx=Math.floor(x/8),cz=Math.floor(z/8);let m=-1e9;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=HGM.cg.get((cx+i+60)*200+(cz+j+60));if(a)for(const c of a){if(!c[3])continue;const dx=x-c[0],dz=z-c[1];if(dx*dx+dz*dz>c[2]*c[2])continue;const cs=Math.cos(c[7]),sn=Math.sin(c[7]),s=c[6],lx=(dx*cs-dz*sn)/s,lz=(dx*sn+dz*cs)/s,M=hgRockMap(c[5]),u=(lx-M.x0)/M.sx*(M.G-1),v=(lz-M.z0)/M.sz*(M.G-1);if(u<0||v<0||u>M.G-1||v>M.G-1)continue;
  const i0=Math.floor(u),j0=Math.floor(v),i1=Math.min(M.G-1,i0+1),j1=Math.min(M.G-1,j0+1),fu=u-i0,fv=v-j0,a00=M.g[j0*M.G+i0],a10=M.g[j0*M.G+i1],a01=M.g[j1*M.G+i0],a11=M.g[j1*M.G+i1];let y;
  if(a00>-1e8&&a10>-1e8&&a01>-1e8&&a11>-1e8)y=(a00*(1-fu)+a10*fu)*(1-fv)+(a01*(1-fu)+a11*fu)*fv;else y=Math.max(a00,a10,a01,a11);if(y<-1e8)continue;const t=c[8]+y*s;if(t>m)m=t}}return m}
function hgPush(o,rad){for(let k=0;k<3;k++){const c=hgHit(o.x,o.z,rad);if(!c)return;let dx=o.x-c[0],dz=o.z-c[1],d=Math.hypot(dx,dz)||.01;const need=c[2]+rad-d+.02;o.x+=dx/d*need;o.z+=dz/d*need}}
const hgPlat=i=>{const a=i*6.2831853/HGPN;return[Math.cos(a)*HGPR,Math.sin(a)*HGPR]};
function hgOnPlat(x,z){for(let i=0;i<HGPN;i++){const p=hgPlat(i);if(Math.hypot(x-p[0],z-p[1])<1.62)return i}return -1}
function hgDais(x,z){const r=Math.hypot(x,z);return r<8?1.1:r<10.6?1.1*(10.6-r)/2.6:0}
function hgG(x,z){const h=hgH(x,z);if(h<0&&!HGM.q&&hgDepth(x,z)>.01){const r=hgRockTop(x,z),d=hgDais(x,z);return Math.max(h,r>0?r:-1e9,d>0?d:-1e9,hgOnPlat(x,z)>=0?HGTOP:-1e9)}return Math.max(h,hgRockTop(x,z),hgOnPlat(x,z)>=0?HGTOP:(HGM.q?-1e9:0),hgDais(x,z))}
function hgSlope(x,z){return Math.hypot(hgG(x+.6,z)-hgG(x-.6,z),hgG(x,z+.6)-hgG(x,z-.6))/1.2}
function hgB64(b){const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer}
function hgGeo(d){const P=new Uint16Array(hgB64(d.p)),U=new Uint16Array(hgB64(d.u)),O=new Int8Array(hgB64(d.o)),I=new Uint16Array(hgB64(d.i)),pos=new Float32Array(d.n*3),uv=new Float32Array(d.n*2),nor=new Float32Array(d.n*3);
 for(let i=0;i<d.n;i++){for(let k=0;k<3;k++){pos[i*3+k]=d.mn[k]+(d.mx[k]-d.mn[k])*P[i*3+k]/65535;nor[i*3+k]=O[i*3+k]/127}uv[i*2]=U[i*2]/65535;uv[i*2+1]=U[i*2+1]/65535}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();return g}
function hgTex(src,rep,srgb){const t=new THREE.TextureLoader().load(src);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);if(srgb!==false)t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
function hgHoles(mat,rockTex){const NP=HGPN,PL=Array.from({length:NP},(_,i)=>{const p=hgPlat(i);return new THREE.Vector2(p[0],p[1])});mat.onBeforeCompile=sh=>{sh.uniforms.hgP={value:PL};
  let vs=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vHgW;'+(rockTex?'\nattribute float rockw;\nvarying float vRockW;':'')).replace('#include <begin_vertex>','#include <begin_vertex>\nvHgW=(modelMatrix*vec4(transformed,1.0)).xz;'+(rockTex?'\nvRockW=rockw;':''));
  let fs=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vHgW;uniform vec2 hgP['+NP+'];'+(rockTex?'\nvarying float vRockW;\nuniform sampler2D tRock;':'')).replace('void main() {','void main() {\nfor(int i=0;i<'+NP+';i++){if(distance(vHgW,hgP[i])<1.62)discard;}');
  if(rockTex){sh.uniforms.tRock={value:rockTex};fs=fs.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(tRock,vHgW*0.22).rgb*0.95,vRockW);')}
  sh.vertexShader=vs;sh.fragmentShader=fs};const kk='hgholes'+(rockTex?'r':'p')+NP;mat.customProgramCacheKey=()=>kk;return mat}
/* ---------- the map ---------- */
MD.hg={n:'THE ARENA',d:'A huge forest with a cornucopia in the middle.',gc:'#4f7a3a',gk:'conc',
 sky:['#6fb0ee','#a8d4f2','#e8f0e0'],fog:0x9cc8ea,fn:22,ff:118,sun:[0xfff0d0,1.1,[50,80,-30]],hemi:[0xcfe6ff,0x4a5a38,.75],
 T:{step:['#9aa1a8','conc'],cover:['#9fa6ad','conc'],crate:['#b88a4a','wood'],dark:'#33373c',rail:['#8a6a44','wood']},
 crt:[],zones:[[0,0]],bar:[],pvp:{hx:21,hz:17,sp:[[-18.5,0],[18.5,0]],build(){}},
 pve(){if(typeof MZ!=='undefined'&&MZ.dry)return;HGM.cg.clear();HGM.plat=[];HGM.ch=[];HGM.waters=[];HGM.caves=[];HGM.cabins=[];HGM.bushRaw=[];HGM.treeRaw=[];HGM.rockRaw=[];
  const A=HGA.tex,tx={ter:hgTex(A.ter,[1,1]),metal:hgTex(A.metal,[2,2]),rock:hgTex(A.rock,[3,1]),rock2:hgTex(A.rock,[1,1]),dirt:hgTex(A.dirt,[6,6]),atlas:hgTex(A.atlas,null),bark:hgTex(A.bark,[2,2])};tx.atlas.flipY=true;HGM.tx=tx;
  /* terrain: reaches well past the playable edge so there is never a void */
  {const S=2*(HGR+HGEXT),N=HGM.q?420:304,geo=new THREE.PlaneGeometry(S,S,N,N);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position,uv=geo.attributes.uv,col=new Float32Array(pos.count*3),rw=new Float32Array(pos.count);
   for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),h=hgH(x,z);pos.setY(i,h);uv.setXY(i,x/7,z/7);const bio=hgBio(x,z,h),n=(Math.sin(x*.9)*Math.cos(z*.8)+Math.sin(x*.31+z*.37))*.035;let r=1,g=1,b=1;
    const pd=hgPond(x,z,3.2);if(pd){const k=1-Math.max(0,pd.d)/3.2;r=1-.45*k;g=1-.55*k;b=1-.62*k}
    r=hgLerp(r,r*1.16,bio.bad);g=hgLerp(g,g*.86,bio.bad);b=hgLerp(b,b*.7,bio.bad);
    r=hgLerp(r,r*.98,bio.val);g=hgLerp(g,g*1.14,bio.val);b=hgLerp(b,b*.84,bio.val);
    const sn=hgss(25,33,h)*(HGM.q?hgQSnow(x,z,h):1);r=hgLerp(r,1.75,sn);g=hgLerp(g,1.78,sn);b=hgLerp(b,1.9,sn);
    const dm=Math.max(Math.abs(x),Math.abs(z)),eb=hgss(HGR-10,HGR+20,dm);r=hgLerp(r,.62,eb*.5);g=hgLerp(g,.6,eb*.5);b=hgLerp(b,.58,eb*.5);
    if(HGM.q){const tq=hgQTint(x,z,h);r*=tq[0];g*=tq[1];b*=tq[2]}col[i*3]=r+n;col[i*3+1]=g+n;col[i*3+2]=b+n;rw[i]=Math.max(bio.rw,sn,eb*.8)}
   geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.setAttribute('rockw',new THREE.BufferAttribute(rw,1));geo.computeVertexNormals();if(hgWorldOn())hgForestW(geo);
   const tmt=hgHoles(new THREE.MeshStandardMaterial({map:tx.ter,vertexColors:true,roughness:1}),tx.rock2),ter=new THREE.Mesh(geo,hgWorldOn()?hgGroundReal(tmt,tx):tmt);ter.receiveShadow=true;sc.add(ter);solids.push(ter);{const gi=solids.indexOf(ground);if(gi>=0)solids.splice(gi,1)};HGM.terM=ter}
  /* the packed dirt around the cornucopia */
  {const pg=new THREE.Mesh(new THREE.CircleGeometry(HGM.q?24:31,72),hgHoles(new THREE.MeshStandardMaterial({map:tx.dirt,roughness:1,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,color:hgWorldOn()?0x8d867c:0xd8c8a8})));pg.rotation.x=-Math.PI/2;pg.position.y=.012;if(!hgWorldOn())sc.add(pg)}
  /* the force field round the arena: only shows up when you are close to it */
  {const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#3a8cff22';g.fillRect(0,0,128,128);g.strokeStyle='#9fd0ff';g.lineWidth=3;for(let i=0;i<=128;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,128);g.moveTo(0,i);g.lineTo(128,i);g.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(30,3);
   const m=new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}),E=HGR-2,L=2*E;HGM.ff=m;
   [[0,-E,0],[0,E,0],[-E,0,Math.PI/2],[E,0,Math.PI/2]].forEach(a=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(L,HGM.q?70:34),m);p.position.set(a[0],15,a[1]);p.rotation.y=a[2];p.renderOrder=5;sc.add(p);(HGM.ffp=HGM.ffp||[]).push([p,a[0],a[1]])})}
  /* water: the same water as capture the flag */
  {const wt=new THREE.TextureLoader().load('data:image/jpeg;base64,'+WTR.img);wt.wrapS=wt.wrapT=THREE.MirroredRepeatWrapping;wt.encoding=THREE.sRGBEncoding;wt.anisotropy=4;HGM.wtx=wt;
   HGP.forEach(p=>{const SEG=72,pos=new Float32Array((SEG+2)*3),uv=new Float32Array((SEG+2)*2),nor=new Float32Array((SEG+2)*3),idx=[];nor[1]=1;uv[0]=.5;uv[1]=.5;
    for(let i=0;i<SEG;i++){const a=i/SEG*6.2832;let r=.5;while(r<p.r*(p.river?4:2.4)&&hgH(p.x+Math.cos(a)*r,p.z+Math.sin(a)*r)<p.L)r+=.12;r=Math.max(.6,r-.2);const x=Math.cos(a)*r,z=Math.sin(a)*r,k=i+1;pos[k*3]=x;pos[k*3+1]=Math.min(0,hgH(p.x+x,p.z+z)-p.L+.02);pos[k*3+2]=z;nor[k*3+1]=1;const sc2=p.big?.09:.22;uv[k*2]=.5+x*sc2*.2;uv[k*2+1]=.5+z*sc2*.2;idx.push(0,k,k%SEG+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(idx);
    const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:wt,color:0xbfe4ff,transparent:true,opacity:.82,roughness:.12,metalness:.15,side:THREE.DoubleSide,depthWrite:false,emissive:0x0a2a44,emissiveIntensity:.5}));m.position.set(p.x,p.L,p.z);m.renderOrder=3;sc.add(m);HGM.waters.push(m)})}
  /* the 24 platforms */
  {const mm=new THREE.MeshStandardMaterial({map:tx.metal,color:0x9aa0a8,roughness:.45,metalness:.7}),shaft=new THREE.MeshStandardMaterial({map:tx.metal,color:0x555a62,roughness:.6,metalness:.6,side:THREE.BackSide,emissive:0x0a0a0c}),glow=new THREE.MeshBasicMaterial({color:0xffc864}),dk=new THREE.MeshStandardMaterial({color:0x0e0f12,roughness:1});
   for(let i=0;i<HGPN;i++){const[x,z]=hgPlat(i),g=new THREE.Group();g.position.set(x,0,z);
    const th=Math.max(0,hgH(x,z))+.25,sh=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,HGDEEP+th,28,1,true),shaft);sh.position.y=(th-HGDEEP)/2;g.add(sh);
    const fl=new THREE.Mesh(new THREE.CircleGeometry(1.6,24),dk);fl.rotation.x=-Math.PI/2;fl.position.y=-HGDEEP;g.add(fl);
    [1.1,2.5,3.9,5.3].forEach(y=>{const r=new THREE.Mesh(new THREE.TorusGeometry(1.57,.035,6,28),glow);r.rotation.x=Math.PI/2;r.position.y=-y;g.add(r)});
    const disc=new THREE.Mesh(new THREE.CylinderGeometry(1.58,1.58,.4,32),mm);g.add(disc);
    const edge=new THREE.Mesh(new THREE.TorusGeometry(1.44,.03,6,32),glow);edge.rotation.x=Math.PI/2;g.add(edge);
    const rim=new THREE.Mesh(new THREE.RingGeometry(1.5,2.1,40),new THREE.MeshStandardMaterial({map:tx.metal,color:0x8d939b,roughness:.5,metalness:.6,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));rim.rotation.x=-Math.PI/2;rim.position.y=.03;g.add(rim);
    rim.position.y=HGM.q?.64:.03;sc.add(g);HGM.plat.push({g,disc,edge,x,z})}
   hgPlatY(HGTOP)}
  if(HGM.q)hgQCorn(tx);else hgCornucopia(tx);hgForest(tx);if(HGM.q)hgQExtras(tx);hgCaves(tx);hgCabins(tx)}};
Object.defineProperty(MAPS,'hg',{value:{n:MD.hg.n,d:MD.hg.d,gc:MD.hg.gc,fog:MD.hg.fog},enumerable:false,writable:true,configurable:true});
function hgPlatY(y){HGM.py=y;HGM.plat.forEach(p=>{p.disc.position.y=y-.2;p.edge.position.y=y+.012})}
/* ---------- the cornucopia: a huge metal horn on a stone ring ---------- */
function hgCornucopia(tx){const gold=new THREE.MeshStandardMaterial({map:tx.metal,color:0xd6b45a,roughness:.32,metalness:.85,side:THREE.DoubleSide}),stone=new THREE.MeshStandardMaterial({map:tx.rock,color:0xb8b2a6,roughness:.9});
 const G=new THREE.Group(),ring=new THREE.Mesh(new THREE.CylinderGeometry(8,10.6,1.1,64),stone);ring.position.y=.55;G.add(ring);
 /* the horn: 16 pieces along a curve, wider and wider, the mouth open towards +x and the sky */
 const pts=[],N=16;for(let i=0;i<=N;i++){const t=i/N;pts.push({x:-6.5+Math.sin(t*1.5)*10.8+t*2,y:1.3+t*t*4.6+Math.sin(t*3)*.4,z:-2.5+t*3.2-t*t*2.6,r:.55+t*t*3.6})}
 for(let i=0;i<N;i++){const a=pts[i],b=pts[i+1],dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,len=Math.hypot(dx,dy,dz),seg=new THREE.Mesh(new THREE.CylinderGeometry(b.r,a.r,len*1.04,24,1,true),gold);seg.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);seg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx,dy,dz).normalize());G.add(seg);
  if(a.y-a.r<2.6){hgCAdd(a.x,a.z,a.r*.8)}}
 const mouth=pts[N],lip=new THREE.Mesh(new THREE.TorusGeometry(mouth.r,.22,8,36),gold);lip.position.set(mouth.x,mouth.y,mouth.z);lip.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(pts[N].x-pts[N-1].x,pts[N].y-pts[N-1].y,pts[N].z-pts[N-1].z).normalize());G.add(lip);
 HGM.horn={x:mouth.x,y:mouth.y,z:mouth.z,r:mouth.r};
 /* a glow inside the mouth so it reads from far away, and some stone pillars around the ring */
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.4,p=new THREE.Mesh(new THREE.CylinderGeometry(.5,.62,2.2+(i%2)*.7,10),stone);p.position.set(Math.cos(a)*11.8,1.1+(i%2)*.35,Math.sin(a)*11.8);G.add(p);hgCAdd(p.position.x,p.position.z,.6)}
 sc.add(G);HGM.corn=G}
/* ---------- the forest, the rocks and the bushes: thousands of low poly pieces drawn in groups ---------- */
function hgForest(tx){const M=HGA.m,rnd=Math.random,mat=new THREE.MeshStandardMaterial({map:tx.atlas,roughness:.95,side:THREE.DoubleSide});
 const kinds={tree:['Tree_1_A','Tree_1_B','Tree_2_A','Tree_2_C','Tree_3_A','Tree_4_A'],bare:['Tree_Bare_1_A','Tree_Bare_2_A'],bush:['Bush_2_A','Bush_3_A','Bush_4_A'],rock:['Rock_3_A','Rock_3_F','Rock_1_A','Rock_2_A'],boulder:['Rock_1_K']};
 const CS=40,list={};
 const put=(name,x,z,s,yaw,r,rk)=>{let by=null;
  if(rk){const d=M[name],ex=Math.hypot(d.mx[0]-d.mn[0],d.mx[2]-d.mn[2])*.5*s*.8;let lo=hgH(x,z),hi=lo;for(let i=0;i<8;i++){const h=hgH(x+Math.cos(i*.785)*ex,z+Math.sin(i*.785)*ex);if(h<lo)lo=h;if(h>hi)hi=h}
   const round=name==='Rock_1_K';if(!round&&hi-lo>.2*s)return;if(!round)by=lo-.12*s;/* flat-based rocks never sit on slopes or cliff sides */
   if(round&&hi-lo>.15*s)by=lo-.12*s-Math.min(.45*s,(hi-lo)*.5);/* round boulders sink into the slope so they grow out of the cliff */}
  if(name.startsWith('Rock'))HGM.rockRaw.push({x,z});if(name.startsWith('Bush'))HGM.bushRaw.push({x,z,s});else if(name.startsWith('Tree_')&&!name.startsWith('Tree_Bare'))HGM.treeRaw.push({x,z,r:r||.5,yaw});
  const cx=Math.floor((x+HGR+HGEXT)/CS),cz=Math.floor((z+HGR+HGEXT)/CS),k=name+'|'+cx+'|'+cz;(list[k]=list[k]||{name,cx,cz,a:[]}).a.push([x,z,s,yaw,by]);
  if(rk){const d=M[name],ex=Math.hypot(d.mx[0]-d.mn[0],d.mx[2]-d.mn[2])*.5*s;hgCAdd(x,z,ex,1,0,name,s,yaw,by!==null?by:hgH(x,z)-.12*s)}else if(r)hgCAdd(x,z,r)};
 const sites=HGCV.concat(HGCB);
 const free=(x,z,pad)=>{if(Math.hypot(x,z)<(HGM.q?62:40))return false;for(const p of HGP)if(Math.hypot(x-p.x,z-p.z)<p.r*1.55+pad)return false;for(const c of sites)if(Math.hypot(x-c.x,z-c.z)<(c.yaw!==undefined&&HGCV.includes(c)?13:10))return false;return Math.max(Math.abs(x),Math.abs(z))<HGR-6};
 const CELL=HGM.q?4.3:3.7;for(let x=-HGR+2;x<HGR-2;x+=CELL)for(let z=-HGR+2;z<HGR-2;z+=CELL){const px=x+(rnd()-.5)*CELL*.9,pz=z+(rnd()-.5)*CELL*.9,r=Math.hypot(px,pz);if(!free(px,pz,1.5))continue;const h=hgH(px,pz);if(h>24)continue;const bio=hgBio(px,pz,h),dens=(HGM.q?.85:(hgss(40,66,r)*.62+.12))*bio.tr;
  const q=rnd();if(q<dens){if(hgSlope(px,pz)>.9)continue;const bare=rnd()<.11,nm=(bare?kinds.bare:kinds.tree)[(rnd()*(bare?2:6))|0],s=1.55+rnd()*1.1;put(nm,px,pz,s,rnd()*6.283,.19*s+.06)}
  else if(q<dens+.13*bio.bu){if(hgSlope(px,pz)>.7)continue;const nm=kinds.bush[(rnd()*3)|0],s=2.4+rnd()*1.6;put(nm,px,pz,s,rnd()*6.283,0)}
  else if(q<dens+.13*bio.bu+.03*bio.rk){const big=rnd()<(.28+bio.bad*.2+bio.mtn*.3),nm=big?'Rock_1_K':kinds.rock[(rnd()*4)|0],s=big?.9+rnd()*.9:2.6+rnd()*2.6;put(nm,px,pz,s,rnd()*6.283,0,1)}}
 for(let i=0;i<(HGM.q?0:46);i++){const a=rnd()*6.283,r=24+rnd()*13,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(r-HGPR)<3.6||r<12)continue;put('Rock_3_A',x,z,2.6+rnd()*2,rnd()*6.283,0,1)}
 /* standing stones on the cliff top and in the badlands: tall rock pillars to climb round */
 for(let i=0;i<(HGM.q?0:40);i++){const x=-HGR+8+rnd()*34,z=-HGR+10+rnd()*(2*HGR-20);if(!free(x,z,2))continue;put('Rock_1_K',x,z,1.2+rnd()*1.2,rnd()*6.283,0,1)}
 hgQuiet(()=>{const RW=hgWorldOn(),rockM=RW?hgTriRock(tx.rock2):null;const geos={},m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),v3=new THREE.Vector3(),s3=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);let count=0;
 const bySlot={};for(const k in list)(bySlot[list[k].cx+'|'+list[k].cz]=bySlot[list[k].cx+'|'+list[k].cz]||[]).push(list[k]);
 for(const key in bySlot){const arr=bySlot[key],cx=arr[0].cx,cz=arr[0].cz,meshes=[];
  for(const e of arr){const setM=im=>{e.a.forEach((o,i)=>{const y=o[4]!=null?o[4]:hgH(o[0],o[1])-.12*o[2];q4.setFromAxisAngle(up,o[3]);m4.compose(v3.set(o[0],y,o[1]),q4,s3.set(o[2],o[2],o[2]));im.setMatrixAt(i,m4)});im.instanceMatrix.needsUpdate=true};
   if(RW&&hgRealInst(e.name,e.a,setM,meshes)){count+=e.a.length;continue}
   const rk=RW&&e.name.startsWith('Rock'),g=geos[e.name]||(geos[e.name]=hgGeo(M[e.name])),im=new THREE.InstancedMesh(g,rk?rockM:mat,e.a.length);if(rk){im.castShadow=im.receiveShadow=true;im.userData.lod='n';const gl=geos[e.name+'l']||(geos[e.name+'l']=hgRockLow(e.name,g)),il=new THREE.InstancedMesh(gl,rockM,e.a.length);il.instanceMatrix=im.instanceMatrix;il.frustumCulled=false;il.userData.lod='r';il.receiveShadow=true;sc.add(il);meshes.push(il)}
   e.a.forEach((o,i)=>{const y=o[4]!=null?o[4]:hgH(o[0],o[1])-.12*o[2];q4.setFromAxisAngle(up,o[3]);m4.compose(v3.set(o[0],y,o[1]),q4,s3.set(o[2],o[2],o[2]));im.setMatrixAt(i,m4)});
   im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;sc.add(im);meshes.push(im);count+=e.a.length}
  if(RW)hgFarFlush(meshes);
  const mx=-HGR-HGEXT+(cx+.5)*CS,mz=-HGR-HGEXT+(cz+.5)*CS;HGM.ch.push({s:new THREE.Sphere(new THREE.Vector3(mx,6,mz),CS*.78+8),m:meshes})}
 HGM.treeN=count})}
/* ---------- caves: a rock tunnel with its mouth open, loot inside ---------- */
function hgWall(x1,z1,x2,z2,r){const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.ceil(L/(r*1.2)));for(let i=0;i<=n;i++)hgCAdd(x1+(x2-x1)*i/n,z1+(z2-z1)*i/n,r)}
function hgCaves(tx){const rk=new THREE.MeshStandardMaterial({map:tx.rock,color:0x9a968c,roughness:1,side:THREE.DoubleSide}),dk=new THREE.MeshStandardMaterial({map:tx.dirt,color:0x6a6258,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 for(const c of HGCV){const R=3.4,Ln=14,g=new THREE.Group(),fy=c.h;
  const tun=new THREE.Mesh(new THREE.CylinderGeometry(R,R,Ln,22,1,true,Math.PI/2,Math.PI),rk);tun.rotation.x=Math.PI/2;tun.position.y=0;g.add(tun);
  const cap=new THREE.Mesh(new THREE.CircleGeometry(R,22,0,Math.PI),rk);cap.position.z=-Ln/2;g.add(cap);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(2*R,Ln),dk);fl.rotation.x=-Math.PI/2;fl.position.y=.04;g.add(fl);
  for(let i=0;i<9;i++){const a=Math.PI*i/8,b=new THREE.Mesh(new THREE.DodecahedronGeometry(1.1+Math.random()*.7,0),rk);b.position.set(Math.cos(a)*(R+.2),Math.sin(a)*(R+.2),-Ln/2+Math.random()*Ln*.9);b.scale.set(1,1,1.6);g.add(b)}
  [-1,1].forEach(s=>{const b=new THREE.Mesh(new THREE.DodecahedronGeometry(1.7,0),rk);b.position.set(s*(R+.5),.9,Ln/2-.2);g.add(b)});
  g.position.set(c.x,fy,c.z);g.rotation.y=c.yaw;sc.add(g);
  const sn=Math.sin(c.yaw),cs=Math.cos(c.yaw),W=(lx,lz)=>[c.x+lx*cs+lz*sn,c.z-lx*sn+lz*cs];
  [-1,1].forEach(s=>{const a=W(s*(R+.55),-Ln/2),b=W(s*(R+.55),Ln/2-1.6);hgWall(a[0],a[1],b[0],b[1],.65)});{const a=W(-R-.5,-Ln/2-.6),b=W(R+.5,-Ln/2-.6);hgWall(a[0],a[1],b[0],b[1],.7)}
  c.W=W;HGM.caves.push(c)}}
/* ---------- cabins: four wooden huts with a door and some supplies ---------- */
function hgCabins(tx){const wood=new THREE.MeshStandardMaterial({map:tx.bark,color:0xb8956a,roughness:.95}),roof=new THREE.MeshStandardMaterial({map:tx.bark,color:0x5a4430,roughness:1});
 for(const c of HGCB){const g=new THREE.Group(),w=6.4,d=5,hh=2.9,t=.3,fy=c.h,box=(sx,sy,sz,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m||wood);o.position.set(x,y,z);g.add(o);return o};
  box(w,hh,t,0,hh/2,-d/2);box(t,hh,d,-w/2,hh/2,0);box(t,hh,d,w/2,hh/2,0);box((w-2)/2,hh,t,-(w+2)/4,hh/2,d/2);box((w-2)/2,hh,t,(w+2)/4,hh/2,d/2);box(2.2,.55,t,0,hh-.27,d/2);
  box(w+.8,.28,d+.8,0,hh+.14,0,roof);box(w-.2,.12,d-.2,0,.06,0,roof);
  g.position.set(c.x,fy,c.z);g.rotation.y=c.yaw;sc.add(g);
  const sn=Math.sin(c.yaw),cs=Math.cos(c.yaw),W=(lx,lz)=>[c.x+lx*cs+lz*sn,c.z-lx*sn+lz*cs];
  let a=W(-w/2,-d/2),b=W(w/2,-d/2);hgWall(a[0],a[1],b[0],b[1],.5);a=W(-w/2,-d/2);b=W(-w/2,d/2);hgWall(a[0],a[1],b[0],b[1],.5);a=W(w/2,-d/2);b=W(w/2,d/2);hgWall(a[0],a[1],b[0],b[1],.5);a=W(-w/2,d/2);b=W(-1.15,d/2);hgWall(a[0],a[1],b[0],b[1],.5);a=W(1.15,d/2);b=W(w/2,d/2);hgWall(a[0],a[1],b[0],b[1],.5);
  c.W=W;HGM.cabins.push(c)}}
