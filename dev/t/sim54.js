async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;const P=H.P;o.push('alive '+P.alive+' hp '+P.hp+' ph '+M.ph+' guest '+M.guest+' view '+M.view);
 H.hgTrapMake(0,P.x,P.z,'tt1',0);for(let i=0;i<5;i++)H.hgPost(.2,null);o.push('traps '+M.traps.map(t=>t.u+':'+t.t).join(','));
 const b=M.bots.find(x=>!x.dead&&!x.human);o.push('bot '+!!b+' hp '+(b&&b.hp));H.hgTrapMake(0,b.x,b.z,'tt2',0);for(let i=0;i<5;i++)H.hgPost(.2,null);o.push('traps '+M.traps.map(t=>t.u).join(',')+' bot hp '+b.hp+' dead '+b.dead);
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
