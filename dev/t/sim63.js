async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;H.P.prot=0;M.inv=[];M.cap=5;
 H.hgAdd('water',3);H.hgAdd('axe');H.hgAdd('medkit',2);const inv=()=>M.inv.map(s=>s.id+(s.n>1?'x'+s.n:'')).join(',');const g0=M.gi.length;
 o.push('start '+inv());
 M.sel=0;H.hgDropItem();o.push('drop water #1: '+inv()+' sel '+M.sel+' ground +'+(M.gi.length-g0)+' dropped n='+M.gi[M.gi.length-1].n);
 H.hgDropItem();o.push('drop water #2: '+inv()+' sel '+M.sel+' dropped n='+M.gi[M.gi.length-1].n);
 H.hgDropItem();o.push('drop water #3: '+inv()+' sel '+M.sel);
 M.sel=0;H.hgDropItem();o.push('drop axe (single): '+inv()+' sel '+M.sel+' dropped '+M.gi[M.gi.length-1].id);
 M.sel=0;H.hgDropItem();o.push('drop medkit #1: '+inv()+' sel '+M.sel);H.hgDropItem();o.push('drop medkit #2: '+inv()+' sel '+M.sel);
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
