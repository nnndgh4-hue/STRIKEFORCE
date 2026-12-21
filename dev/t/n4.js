async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};
 H.bots.forEach(b=>{b.x=-300;b.z=300});H.P.prot=99;step(20);
 const snap=n=>{step(1);out[n]=H.R.domElement.toDataURL('image/jpeg',.92)};
 snap('hip');H.mb[2]=1;step(12);snap("ads");H.mb[2]=0;step(10);
 // reload mid
 H.keys.KeyR=1;step(2);H.keys.KeyR=0;step(14);snap('rel');
 return out}
