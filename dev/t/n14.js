async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();const T=window.THREE;
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};step(4);
 H.bots.forEach(b=>b.g.visible=false);H.gun.visible=false;
 const poses=[[0,0,{}],[2.0,1,{run:1,cyk:1}],[0,0,{adk:1}],[0,0,{rlp:.5}],[1,1,{run:1}]];
 const grp=new T.Group();poses.forEach((p,i)=>{const r=H.buildChar({v:0,team:0,shirt:0x2a4a7a});r.pose(H.skel(p[0],p[1],p[2]));r.g.position.set((i-2)*1.3,0,-10);r.g.rotation.y=1.2;grp.add(r.g)});
 H.sc.add(grp);await new Promise(r=>setTimeout(r,2500));
 const c=H.cam;step(1);H.bots.forEach(b=>b.g.visible=false);H.gun.visible=false;c.position.set(0,1.4,-5.3);c.fov=44;c.updateProjectionMatrix();c.lookAt(0,1.0,-10);c.updateMatrixWorld(true);H.R.render(H.sc,c);out.row=H.R.domElement.toDataURL('image/jpeg',.9);
 return out}
