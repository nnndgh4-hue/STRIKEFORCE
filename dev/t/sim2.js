async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);let maxDr=0,minThi=100,errs=0,wet=0,tr=0;
 for(let i=0;i<30*900;i++){try{H.hgPost(1/30,me())}catch(e){errs++;if(errs<3)o.push(e.stack.slice(0,300))}
  if(i%15==0){let dr=0;for(const b of M.bots){if(b.drink>0)dr++;minThi=Math.min(minThi,b.thi);if(H.hgDepth(b.x,b.z)>1.4)wet++;if(H.hgHit(b.x,b.z,.15))tr++}maxDr=Math.max(maxDr,dr)}}
 o.push('errs '+errs+' maxDrinkingAtOnce '+maxDr+' minThi '+minThi.toFixed(0)+' wetSamples '+wet+' inTreeSamples '+tr);
 o.push('alive P hp='+P.hp.toFixed(0)+' hun='+M.hun.toFixed(0)+' thi='+M.thi.toFixed(0)+' dead='+(!P.alive));return o.join('\n')}
