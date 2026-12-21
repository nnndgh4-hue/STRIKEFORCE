async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};
 H.bots.forEach(b=>{b.x=-300;b.z=300});H.P.prot=99;step(6);
 out.n=H.nW();out.names=H.W.map((w,i)=>i+':'+w.n).join(' | ');
 const list=(window.__list||[1,3,4,7,10,13]);
 for(const i of list){if(i>=H.nW())continue;H.curS(i);step(4);out['w'+i]=H.R.domElement.toDataURL('image/jpeg',.88)}
 return out}
