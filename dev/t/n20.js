async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};
 H.bots.forEach(b=>{b.x=-300;b.z=300});H.P.prot=99;step(6);
 H.keys.KeyW=1;H.keys.ShiftLeft=1;step(22);out.spd=Math.hypot(H.P.vx,H.P.vz).toFixed(1);
 H.keys.ControlLeft=1;step(5);out.sl=H.SL?H.SL.k:'?';out.sp2=Math.hypot(H.P.vx,H.P.vz).toFixed(1);out.fv=H.cam.fov.toFixed(1);
 out.slide=H.R.domElement.toDataURL('image/jpeg',.9);step(3);out.slide2=H.R.domElement.toDataURL('image/jpeg',.9);H.keys.ControlLeft=0;
 return out}
