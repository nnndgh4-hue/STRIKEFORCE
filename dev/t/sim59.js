async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;H.P.prot=0;M.inv=[];H.hgAdd('bow');H.hgSelect(0);o.push('sel '+M.sel+' bw '+!!M.bw+' tx '+(M.bw&&M.bw.tx.toFixed(3))+' hy '+(M.bw&&M.bw.hy.toFixed(3)));
 M.draw=1;for(let i=0;i<3;i++)H.hgPost(.1,null);o.push('hold ok');
 M.mats={stick:9,flint:9,vine:9,moss:9};M.inv=[];H.hgCraft(H.HGREC.find(r=>r.k==='sack'));H.hgInvToggle(true);H.hgAdd('knife');H.hgInvAct&&0;for(let i=0;i<4;i++)H.hgPost(.1,null);const d=document.getElementById('hginv');o.push('sack slots in panel: '+d.querySelectorAll('.sl[data-t=s]').length+' label '+(d.innerHTML.includes('2 EXTRA SLOTS')));
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
