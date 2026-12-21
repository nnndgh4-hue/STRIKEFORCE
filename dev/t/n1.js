async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();
 try{H.start()}catch(e){out.err='start '+e}
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};step(40);
 const c=H.cam;const snap=n=>{window.__step(t+=33);out[n]=H.R.domElement.toDataURL('image/jpeg',.9)};
 out.map=H.curMap;out.bots=H.bots.length;out.tri=JSON.stringify(H.R.info.render);
 snap('fp');
 // third person look at bot
 const b=H.bots.find(x=>!x.dead);if(b){H.P.x=b.x-3;H.P.z=b.z;H.P.yaw=-Math.PI/2;step(5);snap('bot')}
 return out}
