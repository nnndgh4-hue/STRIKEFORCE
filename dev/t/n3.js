async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();
 const g=H.gunModel(0);const T=window.THREE;const bb=new T.Box3().setFromObject(g);out.gun=JSON.stringify([bb.min,bb.max].map(v=>[v.x,v.y,v.z].map(n=>+n.toFixed(3))));
 out.sls=JSON.stringify(H.SLS);
 const P=H.skel(0,0,{});const d=(a,b)=>P[a].distanceTo(P[b]).toFixed(3);
 out.len='uR '+d(4,6)+' fR '+d(6,8)+' uL '+d(5,7)+' fL '+d(7,9);
 out.pts=JSON.stringify(P.slice(0,10).map(p=>[p.x,p.y,p.z].map(n=>+n.toFixed(2))));
 const bg=H.sgeo('fR');const b2=new T.Box3().setFromBufferAttribute(bg.attributes.position);out.fR=JSON.stringify([b2.min,b2.max].map(v=>[v.x,v.y,v.z].map(n=>+n.toFixed(3))));
 const bg2=H.sgeo('uR');const b3=new T.Box3().setFromBufferAttribute(bg2.attributes.position);out.uR=JSON.stringify([b3.min,b3.max].map(v=>[v.x,v.y,v.z].map(n=>+n.toFixed(3))));
 return out}
