async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};
 H.bots.forEach(b=>{b.x=-300;b.z=300});H.P.prot=99;step(6);
 for(const i of [0,7,3]){H.curS(i);H.mb[2]=0;step(6);H.mb[2]=1;step(14);out['a'+i]=H.R.domElement.toDataURL('image/jpeg',.88);H.mb[2]=0;step(4)}
 return out}
