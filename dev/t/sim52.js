async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;const b=M.bots.find(x=>!x.dead);
 H.hgBlood(b.x,b.y+1,b.z,1,0,40,true);M.clock=(M.clock||0)+60;for(let i=0;i<10;i++)H.hgPost(.5,null);o.push('t+60 stages '+[...new Set(M.dec.map(d=>d.st))].join(','));
 M.clock+=300;for(let i=0;i<10;i++)H.hgPost(.5,null);o.push('t+360 stages '+[...new Set(M.dec.map(d=>d.st))].join(','));
 const p=M.pools[0];o.push('pool t '+p.t.toFixed(1));
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
