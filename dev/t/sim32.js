async()=>{const H=__hg,M=H.HGM,o=[];const t0=Date.now();H.HGM.mapSel='quell';H.hgStart();o.push('build ms '+(Date.now()-t0)+' qv '+JSON.stringify(H.qv()));
 o.push('bots '+M.bots.length+' plat '+M.plat.length+' me '+M.me+' ph '+M.ph);
 const hs=[[0,0],[-250,-60],[-250,-84],[188,0],[290,0],[340,0],[0,-250],[0,250],[100,100]].map(p=>p.join(',')+'='+H.hgHQ(p[0],p[1]).toFixed(1));o.push('heights '+hs.join(' '));
 o.push('thorns '+(M.thorns&&M.thorns.list.length)+' caves '+M.caves.length+' cabins '+M.cabins.length+' gi '+M.gi.length+' bush '+M.bushRaw.length+' trees '+M.treeRaw.length);
 const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(8);o.push('after rise ph '+M.ph);adv(5.2);o.push('after fly ph '+M.ph);adv(11);o.push('ph '+M.ph);adv(60);o.push('t60 alive '+M.bots.filter(b=>!b.dead).length);
 return o.join('\n')}
