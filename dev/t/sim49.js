async()=>{const H=__hg,M=H.HGM,o=[];M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;
 for(let i=0;i<20;i++){M.bgT=0;H.hgBotGather(1.6)}
 const b=M.bots.find(x=>!x.dead);o.push('typeof b.mt '+typeof b.mt+' gm '+typeof b.gm);
 const bad=M.bots.filter(x=>typeof x.mt==='object').length;o.push('bots with object mt '+bad);return o.join('\n')}
