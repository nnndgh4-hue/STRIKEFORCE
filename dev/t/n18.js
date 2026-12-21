async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};
 H.P.prot=99;step(6);const b=H.bots.find(x=>!x.dead);H.bots.forEach(o=>{if(o!==b){o.x=-300;o.z=300}});b.x=H.P.x+Math.sin(H.P.yaw+Math.PI)*14;b.z=H.P.z+Math.cos(H.P.yaw+Math.PI)*14;
 H.mb[0]=1;step(3);out.f1=H.R.domElement.toDataURL('image/jpeg',.9);step(2);out.f2=H.R.domElement.toDataURL('image/jpeg',.9);H.mb[0]=0;
 return out}
