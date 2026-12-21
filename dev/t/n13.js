async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};
 H.bots.forEach(b=>{b.x=-300;b.z=300});H.P.prot=99;step(6);
 H.keys.KeyW=1;H.keys.ShiftLeft=1;step(26);out.spr1=H.SZ.spr.toFixed(2);out.spd=Math.hypot(H.P.vx,H.P.vz).toFixed(1);
 const m0=H.ammoG()[0].mag;H.mb[0]=1;
 const log=[];for(let i=0;i<8;i++){step(1);log.push(H.SZ.spr.toFixed(2)+'/'+(m0-H.ammoG()[0].mag))}out.log=log.join(' ');
 step(1);out.shot=H.R.domElement.toDataURL('image/jpeg',.9);H.mb[0]=0;
 return out}
