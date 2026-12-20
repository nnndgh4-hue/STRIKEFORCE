async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();M.ph='play';M.on=1;
 H.hgSpecOn();o.push('spec '+(M.spec&&M.spec.on)+' allowed '+H.hgFcAllowed());
 H.hgFcSet(true);o.push('fc on '+H.HGFC.on);
 H.hgFcSet(false);o.push('fc off '+H.HGFC.on+' spec still '+M.spec.on);
 return o.join('\n')}
