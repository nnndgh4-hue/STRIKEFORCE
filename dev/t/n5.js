async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};step(5);
 out.maps=Object.keys(H.MAPS).join(',');
 H.bots.forEach(b=>{b.x=-300;b.z=300});H.P.prot=99;
 for(const k of (window.__maps||['arena','dock','metro','neon','frost','outpost'])){try{H.setMap(k);H.P.x=-30;H.P.z=0;H.P.yaw=-1.57;step(6);out[k]=H.R.domElement.toDataURL('image/jpeg',.88)}catch(e){out['e'+k]=String(e)}}
 return out}
