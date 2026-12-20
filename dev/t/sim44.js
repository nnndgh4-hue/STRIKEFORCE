async()=>{const H=__hg,M=H.HGM;try{H.hgStart();M.ph='play';M.on=1;H.hgInj().leg=M.clock+960;H.hgHud();return 'ok'}catch(e){return 'ERR '+e.stack.split('\n').slice(0,4).join(' | ')}}
