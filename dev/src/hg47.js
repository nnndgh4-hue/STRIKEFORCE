/* real people as soldiers in the normal modes */
const SZR={n:0,tj:null,no:0},szV=(a,b,c)=>new THREE.Vector3(a,b,c);
{const _w=hgWho;hgWho=function(s,d){const o=_w(s,d);if(SZR.tj){o.jacket=SZR.tj[0];o.pants=SZR.tj[1];o.shirt=SZR.tj[2]}return o}}
function szIK(S,T,pole,a,b){const d=T.clone().sub(S);let l=d.length();const dn=d.clone().normalize();l=Math.max(Math.abs(a-b)+.02,Math.min(a+b-.005,l));const ca=(a*a+l*l-b*b)/(2*a*l),sa=Math.sqrt(Math.max(0,1-ca*ca));let pp=pole.clone().sub(S);pp.addScaledVector(dn,-pp.dot(dn));if(pp.lengthSq()<1e-6)pp.set(0,0,1);pp.normalize();return S.clone().addScaledVector(dn,a*ca).addScaledVector(pp,a*sa)}
const szQ=new THREE.Quaternion(),szQ2=new THREE.Quaternion();
function szRealChar(r0,c){
 if(!hgRealOn()||SZR.no||(c&&c.noreal))return r0;
 try{
 const team=c&&c.team!==undefined?c.team:(c&&c.shirt===0x7a2a2a?1:0);
 SZR.tj=team===1?[0x6e2c27,0x34302b,0x4a2a26]:[0x2c4a72,0x2c3036,0x24364f];
 const id=((SZR.n++)*2)%22,rg=hgMkBot(id,1+(id%7));hgRealize(rg,id,1+(id%7));SZR.tj=null;
 const I=window.HGREAL.hum.id[rg.rl.o.id].piv,J=n=>szV(I[n][0],I[n][1],I[n][2]);
 /* helmet and gear move to the real body */
 const hm=r0.hm,tor=r0.hit&&r0.hit[0];
 r0.g.children.slice().forEach(o=>{if(o.isMesh)o.visible=false});
 rg.g.traverse(o=>{if(o.isSkinnedMesh)o.frustumCulled=false});rg.g.scale.setScalar(1);r0.g.add(rg.g);
 try{if(rg.rl.ms.hair)rg.rl.ms.hair.visible=false}catch(e){}
 {const hd=hm&&hm.children.slice()||[],c0=hd.find(o=>o.material&&o.material.color),hc=team===1?0x4d3a34:0x34414f,hmt=new THREE.MeshStandardMaterial({color:hc,roughness:.45,metalness:.15,side:THREE.DoubleSide}),tc=team===1?0xd23a30:0x2f6fe0,tmt=new THREE.MeshStandardMaterial({color:tc,roughness:.55});
  const g=new THREE.SphereGeometry(1,48,30,0,6.2832,0,2.4),pp=g.attributes.position;
  for(let i=0;i<pp.count;i++){const x=pp.getX(i),y=pp.getY(i),z=pp.getZ(i),ph=Math.acos(Math.max(-1,Math.min(1,y))),az=Math.atan2(x,z),bk=(1-Math.cos(az))/2,lim=1.2+(2.35-1.2)*bk*bk*(3-2*bk),np=Math.min(ph,lim),sn=Math.sin(np);pp.setXYZ(i,Math.sin(az)*sn,Math.cos(np),Math.cos(az)*sn)}
  g.computeVertexNormals();const sh=new THREE.Mesh(g,hmt);sh.scale.set(.112,.128,.142);sh.position.set(0,.118,.05);rg.head.add(sh);
  const st=new THREE.Mesh(new THREE.BoxGeometry(.03,.006,.12),tmt);st.position.set(0,.2475,.05);rg.head.add(st);
  const nv=new THREE.Mesh(new THREE.BoxGeometry(.05,.04,.03),new THREE.MeshStandardMaterial({color:0x1b1d20,roughness:.7}));nv.position.set(0,.162,.192);rg.head.add(nv)}
 const tg=tor&&tor.children.slice()||[];tg.forEach(o=>{rg.body.add(o);o.scale.set(1,1,1);o.position.y+=.0});
 const A0={aL:J('aL'),aR:J('aR'),eL:J('eL'),eR:J('eR'),kL:J('kL'),kR:J('kR'),lL:J('lL'),lR:J('lR'),wL:J('wL'),wR:J('wR')};
 const dA=s=>A0['e'+s].clone().sub(A0['a'+s]).normalize(),dF=s=>A0['w'+s].clone().sub(A0['e'+s]).normalize(),dT=s=>A0['k'+s].clone().sub(A0['l'+s]).normalize();
 const la=A0.eL.distanceTo(A0.aL),lf=A0.wL.distanceTo(A0.eL),lt=A0.kL.distanceTo(A0.lL)+.0,B0=szV(0,.92,0);
 const hipB={L:rg.lL.position.clone(),R:rg.lR.position.clone()};
 const bq=new THREE.Quaternion(),ibq=new THREE.Quaternion();
 const p0=r0.pose;
 r0.pose=function(P){p0(P);
  const sx=P[5].clone().sub(P[4]).normalize(),sy=P[1].clone().sub(P[0]).normalize(),sz=new THREE.Vector3().crossVectors(sx,sy).normalize();sx.crossVectors(sy,sz);
  bq.setFromRotationMatrix(new THREE.Matrix4().makeBasis(sx,sy,sz));ibq.copy(bq).invert();
  rg.body.quaternion.copy(bq);rg.body.position.set(P[0].x,P[0].y-.05,P[0].z);
  [['L',4,6,8],['R',5,7,9]].forEach(([s,si,ei,wi])=>{const A=rg['a'+s],E=A.E,S=A.position.clone().applyQuaternion(bq).add(rg.body.position),T=P[wi],El=szIK(S,T,P[ei],la,lf),u=El.clone().sub(S).normalize().applyQuaternion(ibq),f=T.clone().sub(El).normalize().applyQuaternion(ibq);
   A.quaternion.setFromUnitVectors(dA(s),u);szQ.copy(A.quaternion).invert();f.applyQuaternion(szQ);E.quaternion.setFromUnitVectors(dF(s),f)});
  [['L',10,12,14],['R',11,13,15]].forEach(([s,hi,ki,fi])=>{const Lg=rg['l'+s],K=Lg.K;Lg.position.set(hipB[s].x+(P[hi].x-(s==='L'?-.12:.12)),hipB[s].y+(P[hi].y-.93),hipB[s].z+P[hi].z);const S=Lg.position.clone(),T=P[fi].clone();T.y+=.09;const Kn=szIK(S,T,P[ki],lt,lt),u=Kn.clone().sub(S).normalize(),f=T.clone().sub(Kn).normalize();Lg.quaternion.setFromUnitVectors(dT(s),u);szQ.copy(Lg.quaternion).invert();f.applyQuaternion(szQ);K.quaternion.setFromUnitVectors(szV(0,-1,0),f)});
 };
 r0.real=rg;return r0}catch(e){console.error('szReal',e);SZR.tj=null;return r0}}
{const _b=buildChar;buildChar=function(c){const r=_b.apply(this,arguments);return szRealChar(r,c)}}
{const _m=makePlayerBody;makePlayerBody=function(){SZR.no=1;try{return _m.apply(this,arguments)}finally{SZR.no=0}}}
/* a fallen soldier stays whole: the copy left on the ground gets its own skeleton */
function szFixClone(o,c){try{const A=[],B=[];o.traverse(x=>A.push(x));c.traverse(x=>B.push(x));if(A.length!==B.length)return;const mp=new Map();A.forEach((x,i)=>mp.set(x,B[i]));A.forEach((x,i)=>{const y=B[i];if(x.isSkinnedMesh&&y.isSkinnedMesh&&x.skeleton){const bs=x.skeleton.bones.map(q=>mp.get(q)||q);y.skeleton=new THREE.Skeleton(bs,x.skeleton.boneInverses.map(m=>m.clone()));y.bindMatrix.copy(x.bindMatrix);y.bindMatrixInverse.copy(x.bindMatrixInverse)}})}catch(e){console.error('szFixClone',e)}}
{const _sb=spawnBot;spawnBot=function(b){const n=corpses.length,go=b.rag&&b.pts&&b.m&&b.m.real;const last=corpses[corpses.length-1];_sb(b);if(go){const c=corpses[corpses.length-1];if(c&&c!==last||corpses.length!==n)szFixClone(b.g,c)}}}
