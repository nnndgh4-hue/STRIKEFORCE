async()=>{const H=__hg,M=H.HGM,o=[];H.S.gfx='low';H.applyGfx();M.mapSel='forest';M.seed=5;H.hgStart();M.ph='play';for(let i=0;i<20;i++)H.hgPost(.05);H.P.alive=true;
const flat=[];const walk=x=>{if(Array.isArray(x))x.forEach(walk);else if(x&&x.k)flat.push(x)};walk(H.HGREC);const r=flat.find(q=>q.k==='ivest');o.push('recipe: '+(r?r.n+' needs '+JSON.stringify(r.c):'missing'));
M.mats={stick:3,flint:0,vine:3,moss:1};H.hgCraft(r);o.push('without enough materials: has armour item '+!!M.inv.find(q=>q.id==='ivest'));
M.mats={stick:10,flint:6,vine:8,moss:5};H.hgCraft(r);const it=M.inv.find(q=>q.id==='ivest');o.push('crafted: '+!!it+' durability '+(it&&it.d)+', materials left '+JSON.stringify(M.mats));
H.hgSlSet({t:'A'},it);M.inv.splice(M.inv.indexOf(it),1);o.push('wearing: '+M.armor+' '+M.armH);
H.P.prot=0;H.P.hp=500;H.hgHitP(100,H.P.x+1,H.P.z,null,'TEST');o.push('100 damage hit with ironbark: health lost '+(500-H.P.hp)+', armour left '+M.armH);
M.armor='vest';M.armH=220;H.P.hp=500;H.hgHitP(100,H.P.x+1,H.P.z,null,'TEST');o.push('100 damage hit with bark vest: health lost '+(500-H.P.hp));
M.armor='ivest';M.armH=560;let n=0;H.P.hp=1e9;while(M.armor&&n<200){H.hgHitP(40,H.P.x+1,H.P.z,null,'T');n++}o.push('ironbark breaks after '+n+' hits of 40 (bark vest would take ~16)');return o.join('\n')}
