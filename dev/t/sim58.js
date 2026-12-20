async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;H.P.prot=0;M.inv=[];M.cap=5;
 const cnt=()=>{const d=document.getElementById('hginv');return d.querySelectorAll('.sl').length+' slots, rows '+d.querySelectorAll('.row').length};
 H.hgInvToggle(true);o.push('cap5: '+cnt());
 H.hgAdd('backpack');o.push('after backpack cap '+M.cap+' barDirty '+M.barDirty+' invDirty '+M.invDirty);
 for(let i=0;i<6;i++)H.hgPost(.1,null);o.push('after frames: '+cnt());
 M.mats={stick:9,flint:9,vine:9,moss:9};H.hgCraft(H.HGREC.find(r=>r.k==='sack'));for(let i=0;i<4;i++)H.hgPost(.1,null);o.push('after sack: '+cnt());
 const c=document.querySelector('#hginv canvas'),r=c.getBoundingClientRect();o.push('canvas rect '+Math.round(r.top)+'-'+Math.round(r.bottom)+' w '+Math.round(r.width));
 const rows=[...document.querySelectorAll('#hginv .row')].map(e=>{const q=e.getBoundingClientRect();return Math.round(q.top)+'-'+Math.round(q.bottom)});o.push('rows '+rows.join(' | '));
 const eq=document.querySelector('#hginv .eq').getBoundingClientRect();o.push('eq '+Math.round(eq.top)+'-'+Math.round(eq.bottom));
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
