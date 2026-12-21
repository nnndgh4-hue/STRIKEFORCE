async()=>{const H=__hg,out={};H.S.gfx="high";H.applyGfx&&H.applyGfx();await new Promise(r=>H.hgRealLoad(r));await new Promise(r=>setTimeout(r,1500));out.on=H.hgRealOn();H.start();const T=window.THREE;
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};step(4);
 H.bots.forEach(b=>b.g.visible=false);H.gun.visible=false;
 out.n=H.CH.length;out.names=H.CH.map(c=>c.n+':'+c.v).join(',');
 const rows=[];const n=Math.min(H.CH.length,12);const grp=new T.Group();
 for(let i=0;i<n;i++){const c=H.CH[i];const r=H.buildChar({v:c.v,team:0,shirt:c.shirt,pants:c.pants,vest:c.vest,helm:c.helm,skin:c.skin});r.pose(H.skel(0,0,{}));r.g.position.set((i%6-2.5)*1.25,0,-10-Math.floor(i/6)*1.6);r.g.rotation.y=Math.PI*0+.15;grp.add(r.g)}
 H.sc.add(grp);await new Promise(r=>setTimeout(r,2500));
 const c=H.cam;const shot=(nm,x,y,z,tx,ty,tz,f)=>{step(1);H.bots.forEach(b=>b.g.visible=false);H.gun.visible=false;c.position.set(x,y,z);c.fov=f||40;c.updateProjectionMatrix();c.lookAt(tx,ty,tz);c.updateMatrixWorld(true);H.R.render(H.sc,c);out[nm]=H.R.domElement.toDataURL('image/jpeg',.9)};
 shot('line',0,1.5,-4,0,1.0,-10,45);shot('line2',0,1.5,-4.5,0,1.0,-11.3,45);
 shot('face',-3.1,1.62,-8.6,-3.1,1.62,-10,16);
 return out}
