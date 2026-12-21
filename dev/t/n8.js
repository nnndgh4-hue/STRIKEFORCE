async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};
 H.bots.forEach(b=>{b.x=-300;b.z=300});H.P.prot=99;step(8);
 const snap=n=>{step(1);out[n]=H.R.domElement.toDataURL('image/jpeg',.9)};
 H.ammoG()[0].mag=5;H.reload();out.rt=H.SZ.rt;const tot=Math.round(H.SZ.rt/.05);
 for(const [n,f] of [['r1',.1],['r2',.28],['r3',.55],['r4',.72]]){step(Math.max(1,Math.round(tot*f)-(window.__done||0)));window.__done=Math.round(tot*f);snap(n)}
 window.__done=0;
 H.keys.KeyW=1;H.keys.ShiftLeft=1;step(34);out.spd=Math.hypot(H.P.vx,H.P.vz).toFixed(1);out.spr=H.SZ.spr.toFixed(2);snap('spr');
 return out}
