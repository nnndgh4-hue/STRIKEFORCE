async()=>{const H=__hg,M=H.HGM,o=[];await new Promise(r=>H.hgRealLoad(r));for(let i=0;i<200&&!H.HGWR.ok;i++)await new Promise(r=>setTimeout(r,50));
for(const gfx of['low','med'])for(const map of['forest','quell']){H.S.gfx=gfx;H.applyGfx();M.mapSel=map;M.seed=5;H.hgStart();H.sc.updateMatrixWorld(true);
 const T=M.terM,tp=T.geometry.attributes.position,gp=T.geometry.parameters,NX=gp.widthSegments,S=gp.width,x0=-S/2,cs=S/NX,Y=new Float32Array(tp.count);for(let i=0;i<tp.count;i++)Y[i]=tp.getY(i)+T.position.y;
 const P=(i)=>[tp.getX(i)+T.position.x,Y[i],tp.getZ(i)+T.position.z];
 const dH=(x,z)=>{const fx=(x-x0-T.position.x)/cs,fz=(z-x0-T.position.z)/cs,ix=Math.floor(fx),iz=Math.floor(fz);if(ix<0||iz<0||ix>=NX||iz>=NX)return null;const W=NX+1,a=P(iz*W+ix),b=P((iz+1)*W+ix),c=P((iz+1)*W+ix+1),d=P(iz*W+ix+1);
   const tri=(A,B,C)=>{const D=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2]),u=((B[2]-C[2])*(x-C[0])+(C[0]-B[0])*(z-C[2]))/D,v=((C[2]-A[2])*(x-C[0])+(A[0]-C[0])*(z-C[2]))/D,w=1-u-v;return(u>=-1e-6&&v>=-1e-6&&w>=-1e-6)?u*A[1]+v*B[1]+w*C[1]:null};let h=tri(a,b,d);if(h==null)h=tri(b,c,d);if(h==null)h=tri(a,b,c);if(h==null)h=tri(a,c,d);return h};
 const W=[];H.sc.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.attributes.dep)W.push(m)});const res=[];let chk=0;
 W.forEach((m,wi)=>{m.updateWorldMatrix(true,false);const g=m.geometry,p=g.attributes.position,ix=g.index?g.index.array:[...Array(p.count).keys()],E=new Map(),v=new THREE.Vector3();
  for(let t=0;t<ix.length;t+=3)for(let e=0;e<3;e++){const a=ix[t+e],b=ix[t+(e+1)%3],k=a<b?a+'_'+b:b+'_'+a;E.set(k,(E.get(k)||0)+1)}
  let n=0,bad=0,mx=0,where=[];const pts=[];for(const[k,c]of E){if(c!==1)continue;const[a,b]=k.split('_').map(Number);const A=v.fromBufferAttribute(p,a).applyMatrix4(m.matrixWorld).clone(),B=v.fromBufferAttribute(p,b).applyMatrix4(m.matrixWorld).clone();for(let s=0;s<=4;s++)pts.push(A.clone().lerp(B,s/4))}
  for(const w of pts){n++;const h=dH(w.x,w.z);if(h==null)continue;chk++;const gap=w.y-h;if(gap>.06){bad++;mx=Math.max(mx,gap);if(where.length<5)where.push(Math.round(w.x)+','+Math.round(w.z)+' '+gap.toFixed(2))}}
  const bb=new THREE.Box3().setFromObject(m),c=bb.getCenter(new THREE.Vector3());if(bad)res.push('  '+(m.parent===H.sc?'':'['+(m.parent.name||m.parent.type)+'] ')+'water at '+Math.round(c.x)+','+Math.round(c.z)+' y'+c.y.toFixed(1)+': '+bad+'/'+n+' edge points above drawn ground, worst '+mx.toFixed(2)+' m: '+where.join(' | '))});
 o.push(gfx+' '+map+' water pieces '+W.length+' terrain cell '+cs.toFixed(2)+' m, points '+chk+(res.length?'\n'+res.join('\n'):' ALL OK'))}
return {o:o.join('\n')}}
