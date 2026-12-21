async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();await new Promise(r=>H.hgRealLoad(r));await new Promise(r=>setTimeout(r,1200));H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};step(6);
 const alive=H.bots.filter(b=>!b.dead);H.P.prot=99;
 // frontal view of 3 bots at different distances
 const b=alive.slice(0,4);b.forEach((o,i)=>{o.x=H.P.x+Math.sin(H.P.yaw+Math.PI)*(6+i*3)+(i%2?2:-2);o.z=H.P.z+Math.cos(H.P.yaw+Math.PI)*(6+i*3)});
 alive.slice(4).forEach(o=>{o.x=-300;o.z=300});
 step(3);out.fp=H.R.domElement.toDataURL('image/jpeg',.9);
 for(const [k,m] of [['dock','dock'],['frost','frost'],['outpost','outpost'],['neon','neon']]){H.setMap(m);H.bots.forEach(o=>{o.x=-300;o.z=300});step(4);const p=H.P;const bb=alive[0];bb.x=p.x+Math.sin(p.yaw+Math.PI)*7;bb.z=p.z+Math.cos(p.yaw+Math.PI)*7;step(3);out[k]=H.R.domElement.toDataURL('image/jpeg',.9)}
 return out}
