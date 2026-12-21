async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};H.bots.forEach(b=>{b.x=-300;b.z=300});H.P.prot=99;step(8);
 const r=[];for(let i=0;i<10;i++){H.P.yaw+=.12;step(1);r.push(H.gun.rotation.y.toFixed(3))}out.turn=r.join(' ');step(12);out.rest=H.gun.rotation.y.toFixed(3)+' '+H.gun.rotation.x.toFixed(3);return out}
