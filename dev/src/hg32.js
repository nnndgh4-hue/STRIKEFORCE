/* ===== bodies never fall into walls/trees, and blood sprays onto them, hugging the real surface ===== */
function hgFallPick(b){const Y=b.yaw+(b.sy||0),offs=[0,.5,-.5,1,-1,1.5,-1.5,2.2,-2.2,Math.PI];let best=Y,bs=-1e9;
 for(const o of offs){const A=Y+o,hx=-Math.sin(A),hz=-Math.cos(A);let free=0;for(const d of[.45,.85,1.25,1.65,2.0]){const x=b.x+hx*d,z=b.z+hz*d;if(hgHit(x,z,.3)||hgDepth(x,z)>1.2)break;free++}
  const sc2=free*10-Math.abs(o);if(sc2>bs){bs=sc2;best=A}if(free===5)break}
 if(Math.abs(best-Y)>.01)b.fyT=best}
{const _f=hgFallAnim;hgFallAnim=function(b,dt){try{if(!b.fyD){b.fyD=1;hgFallPick(b)}if(b.fyT!=null){const Y=b.yaw+(b.sy||0),d=((b.fyT-Y+Math.PI)%(2*Math.PI)+4*Math.PI)%(2*Math.PI)-Math.PI;const lf=1-(b.fall||0);if(lf<=.12||Math.abs(d)<.02){b.fyT=null}else b.yaw+=d*Math.min(1,dt*2.6/lf)}}catch(e){}return _f(b,dt)}}
/* a body that slides after death can't end up inside a tree, rock or wall either */
{const _c=hgCorpse;hgCorpse=function(b,dt){const x0=b.x,z0=b.z;_c(b,dt);try{if(hgHit(b.x,b.z,.35)&&!hgHit(x0,z0,.35)){b.x=x0;b.z=z0;b.y=hgG(x0,z0);if(b.cv)b.cv[0]=b.cv[1]=0}}catch(e){}}}
/* ---- blood on walls and trees: find the real surface with a ray, then build a patch whose corners are each projected onto it ---- */
const hgRC=new THREE.Raycaster(),hgWV=new THREE.Vector3(),hgWN=new THREE.Vector3(),hgWM=new THREE.Matrix4();
function hgWList(){const bg=new Set(HGM.bots.map(b=>b.g));if(HGM.wl&&HGM.wlT>performance.now()-60000)return HGM.wl;const L=[];(function walk(o){if(o.userData&&o.userData.nr)return;if(bg.has(o)||o.isLight||o.isSprite||o.isPoints||o===cam)return;if(o.isMesh&&o.visible!==false&&o.geometry&&o.geometry.attributes&&o.geometry.attributes.position){const m=o.material,mm=Array.isArray(m)?m[0]:m;if(!(o.geometry.attributes.position.count>20000&&!o.isInstancedMesh)&&!(mm&&mm.transparent&&mm.opacity<.85))L.push(o)}for(const c of o.children)walk(c)})(sc);HGM.wl=L;HGM.wlT=performance.now();return L}
function hgHitNormal(h,out){const o=h.object;if(h.instanceId!=null&&o.getMatrixAt){o.getMatrixAt(h.instanceId,hgWM);hgWM.premultiply(o.matrixWorld)}else hgWM.copy(o.matrixWorld);out.copy(h.face.normal).transformDirection(hgWM);return out}
function hgWallPatch(ox,oy,oz,dx,dy,dz,far,half,kind,flow){
 hgWV.set(ox,oy,oz);const dir=new THREE.Vector3(dx,dy,dz).normalize();hgRC.set(hgWV,dir);hgRC.far=far;
 const hit=hgRC.intersectObjects(hgWList(),false)[0];if(!hit||!hit.face)return false;
 const n=hgHitNormal(hit,new THREE.Vector3());if(n.dot(dir)>0)n.negate();if(Math.abs(n.y)>.72)return false;
 const t1=new THREE.Vector3(0,1,0).cross(n);if(t1.lengthSq()<.01)return false;t1.normalize();const t2=new THREE.Vector3().crossVectors(n,t1).normalize();
 let U=t1,V=t2;if(flow){U=t2.clone().negate();V=t1}else{const a=Math.random()*6.283,c=Math.cos(a),s=Math.sin(a);U=t1.clone().multiplyScalar(c).addScaledVector(t2,s);V=t2.clone().multiplyScalar(c).addScaledVector(t1,-s)}
 const N=hgWorldOn()?7:4,pos=[],uv=[],idx=[],ok=[],p=hit.point,rn=new THREE.Vector3(),pt=new THREE.Vector3(),od=new THREE.Vector3().copy(n).negate();let miss=0;
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const a=(i/N-.5)*2*half,b=(j/N-.5)*2*half;pt.copy(p).addScaledVector(U,a).addScaledVector(V,b);
  hgRC.set(new THREE.Vector3().copy(pt).addScaledVector(n,.5),od);hgRC.far=1.0;const hh=hgRC.intersectObject(hit.object,false)[0];
  if(hh&&hh.face&&Math.abs(hh.distance-.5)<.35){hgHitNormal(hh,rn);if(rn.dot(od)>0)rn.negate();pt.copy(hh.point).addScaledVector(rn,.014);ok.push(1)}else{miss++;pt.addScaledVector(n,.014);ok.push(0)}
  pos.push(pt.x,pt.y,pt.z);uv.push(i/N,j/N)}
 if(miss>(N+1)*(N+1)*.36)return false;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;if(ok[a]&&ok[a+1]&&ok[a+N+1])idx.push(a,a+1,a+N+1);if(ok[a+1]&&ok[a+N+2]&&ok[a+N+1])idx.push(a+1,a+N+2,a+N+1)}if(idx.length<6)return false;
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);
 if(HGM.dec.length>HGDMAX){const o=HGM.dec.shift();sc.remove(o.m)}
 const v=(Math.random()*(kind==='spl'?4:2))|0,m=new THREE.Mesh(g,hgGoreMat(kind,v,0,1));m.userData.nr=1;m.frustumCulled=false;sc.add(m);HGM.dec.push({m,t:1e9,kind,v,born:HGM.clock||0,st:0,dbl:1});
 return {p:p.clone(),n}}
function hgWallSplat(x,y,z,dx,dz,amt,death){if(!HGM.on||!HGM.dec||!HGM.cg)return;const now=performance.now();if(now<(HGM.wsT||0))return;HGM.wsT=now+(death?60:220);
 const big=Math.min(1,amt/40),half=.28+big*.4;let n=0;
 /* along the blow */
 if(dx||dz){const L=Math.hypot(dx,dz)||1,r=hgWallPatch(x,y,z,dx/L,.03,dz/L,7,half,'spl');if(r){n++;if(amt>=24)hgWallPatch(r.p.x+r.n.x*.3,r.p.y-.35,r.p.z+r.n.z*.3,-r.n.x,-.02,-r.n.z,.8,half*.7,'drip',1)}}
 /* toward the nearest few obstacles around a body */
 if(death){const cx=Math.floor(x/8),cz=Math.floor(z/8),cs=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=HGM.cg.get((cx+i+60)*200+(cz+j+60));if(a)for(const c of a){const ddx=c[0]-x,ddz=c[1]-z,d=Math.hypot(ddx,ddz);if(d<c[2]+3.4&&d>.2)cs.push([d-c[2],ddx/d,ddz/d])}}
  cs.sort((a,b)=>a[0]-b[0]);for(let k=0;k<Math.min(3,cs.length);k++){const c=cs[k],jit=(Math.random()-.5)*.5;const r=hgWallPatch(x,y+.2+Math.random()*.7,z,c[1]+jit*-c[2],-.05,c[2]+jit*c[1],c[0]+2.4,half*(1.1-c[0]*.12),'spl');if(r){n++;if(Math.random()<.7)hgWallPatch(r.p.x+r.n.x*.3,r.p.y-.4,r.p.z+r.n.z*.3,-r.n.x,-.02,-r.n.z,.8,half*.7,'drip',1)}}}
 return n}
{const _b=hgBlood;hgBlood=function(x,y,z,dx,dz,amt,pool){_b(x,y,z,dx,dz,amt,pool);try{amt=amt||12;if(pool||amt>=24)hgWallSplat(x,y+(pool?.4:0),z,dx,dz,amt,!!pool)}catch(e){console.error('wallblood',e)}}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();HGM.wl=null}}
