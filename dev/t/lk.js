async()=>{const H=__hg,M=H.HGM,out={};await new Promise(r=>H.hgRealLoad(r));for(let i=0;i<200&&!H.HGWR.ok;i++)await new Promise(r=>setTimeout(r,50));H.S.gfx='med';H.applyGfx();M.mapSel='quell';M.seed=5;H.hgStart();
const c=H.cam,T=window.THREE;const shot=(nm,x,y,z,tx,ty,tz,f)=>{c.position.set(x,y,z);c.fov=f||60;c.updateProjectionMatrix();c.lookAt(tx,ty,tz);c.updateMatrixWorld(true);H.R.render(H.sc,c);out[nm]=H.R.domElement.toDataURL('image/jpeg',.85)};
(M.waters||[]).forEach((m,i)=>{const s=m.geometry.boundingSphere;const cx=s.center.x,cz=s.center.z,y=s.center.y;out['i'+i]=[cx.toFixed(0),y.toFixed(1),cz.toFixed(0),s.radius.toFixed(0)].join(' ');if(i!==4&&s.radius<60){const h=H.hgH(cx+s.radius*1.5,cz)+3;shot('l'+i,cx+s.radius*1.6,Math.max(h,y+2.5),cz,cx,y,cz,70)}});
return out}
