async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;for(let i=0;i<3;i++)H.hgPost(.1,null);const b=document.getElementById('hginvb');o.push('in match: '+b.style.display+' state '+state);
 M.on=0;await new Promise(r=>setTimeout(r,600));o.push('after leaving: '+b.style.display+' panel '+document.getElementById('hginv').style.display);
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
