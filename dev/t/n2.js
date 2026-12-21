async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};step(30);
 const c=H.cam;const bs=H.bots.filter(x=>!x.dead);const b=bs[0];bs.slice(1).forEach(o=>o.g.visible=false);
 const shot=(n,yaw,d,h)=>{step(1);b.g.position.set(0,0,-10);b.g.rotation.y=0;b.g.visible=true;bs.slice(1).forEach(o=>o.g.visible=false);H.gun.visible=false;const cx=Math.sin(yaw)*d,cz=-10+Math.cos(yaw)*d;c.position.set(cx,h||1.3,cz);c.lookAt(0,1.2,-10);c.fov=45;c.updateProjectionMatrix();c.updateMatrixWorld(true);H.R.render(H.sc,c);out[n]=H.R.domElement.toDataURL('image/jpeg',.92)};
 shot('a',0,3.2);shot('b',1.57,3.2);shot('c',3.14,3.2);shot('d',-.8,2.2);
 out.rot=b.g.rotation.y+' '+b.g.position.z;
 return out}
