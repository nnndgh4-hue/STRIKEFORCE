async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};step(4);const c=H.cam;
 for(const m of (window.__maps||['arena','dock','metro','neon','frost','outpost'])){H.setMap(m);H.bots.forEach(o=>{o.x=-300;o.z=300});H.P.prot=99;step(3);H.P.x=-38;H.P.z=0;H.P.y=0;step(2);
  c.position.set(-45,9,-30);c.fov=62;c.updateProjectionMatrix();c.lookAt(10,1,0);c.updateMatrixWorld(true);H.gun.visible=false;H.R.render(H.sc,c);out[m]=H.R.domElement.toDataURL('image/jpeg',.88)}
 return out}
