async()=>{const H=__hg,out={};H.S.gfx='high';await new Promise(r=>H.hgRealLoad(r));H.start();const T=window.THREE;let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};step(3);
H.bots.forEach(b=>b.g.visible=false);H.gun.visible=false;
const poses=[{},{run:1},{adk:1},{cyk:1},{rlp:1},{cr:1}],grp=new T.Group();
poses.forEach((o,i)=>{[0,1].forEach(tm=>{const r=H.buildChar({v:0,team:tm,shirt:tm?0x7a2a2a:0x2a4a7a});r.pose(H.skel(i==1?1.2:0,i==1?1:0,o));r.g.position.set((i-2.5)*1.2,0,-10-tm*1.5);r.g.rotation.y=-1.2;grp.add(r.g)})});
H.sc.add(grp);await new Promise(r=>setTimeout(r,2500));
const c=H.cam;const shot=(nm,x,y,z,tx,ty,tz,f)=>{step(1);H.bots.forEach(b=>b.g.visible=false);H.gun.visible=false;c.position.set(x,y,z);c.fov=f||40;c.updateProjectionMatrix();c.lookAt(tx,ty,tz);c.updateMatrixWorld(true);H.R.render(H.sc,c);out[nm]=H.R.domElement.toDataURL('image/jpeg',.9)};
shot('a',0,1.4,-4,0,1.0,-10.5,50);shot('b',-2,1.65,-7.4,-2,1.5,-9,22);return out}
