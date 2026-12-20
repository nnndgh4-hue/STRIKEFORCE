async()=>{const H=__hg,M=H.HGM,o=[];try{
 for(const mp of ['forest','quell']){M.mapSel=mp;H.hgStart();M.ph='play';M.on=1;H.hgNodesBuild();const c={};M.nodes.forEach(n=>c[n.k]=(c[n.k]||0)+1);o.push(mp+' nodes '+JSON.stringify(c)+' trees '+M.treeRaw.length+' rocks '+M.rockRaw.length)}
 M.mats={stick:3,flint:2,vine:2,moss:2};
 const inv0=M.inv.length;H.hgCraft({k:'bandage',n:'BANDAGE',c:{moss:2,vine:1}});o.push('bandage in inv '+(M.inv.some(s=>s.id==='bandage'))+' mats '+JSON.stringify(M.mats));
 H.hgCraft({k:'fire',n:'CAMPFIRE',c:{stick:3,flint:1}});o.push('fires '+M.fires.length+' mats '+JSON.stringify(M.mats));
 H.hgCraftToggle(true);o.push('panel '+document.getElementById('hgcr').style.display);
 const n=M.nodes.find(x=>!x.gone);o.push('node '+n.k)
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}
 return o.join('\n')}
