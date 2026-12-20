async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;const b=M.bots.find(x=>!x.dead);
 const n0=M.dec.length;H.hgBlood(b.x,b.y+1,b.z,1,0,40,true);o.push('after death blood dec '+(M.dec.length-n0)+' pools '+(M.pools||[]).length+' ptc '+M.ptc.length);
 for(let i=0;i<80;i++)H.hgPost(.5,null);
 o.push('pool scale after 40s '+M.pools[0].m.scale.x.toFixed(2)+' age stages '+[...new Set(M.dec.map(d=>d.st))].join(','));
 b.hp=100;b.dead=false;for(let i=0;i<10;i++){b.x+=.6;H.hgPost(.5,null)}o.push('dec after trail '+M.dec.length);
 H.hgBlood(b.x,b.y+1,b.z,1,0,12);H.hgBlood(b.x,b.y+1,b.z,0,0,0);
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
