async()=>{const H=__hg,M=H.HGM,o=[];H.HGM.mapSel='quell';H.hgStart();o.push('quell '+JSON.stringify(H.qv())+' cg '+M.cg.size+' trees '+M.treeRaw.length);
 H.HGM.mapSel='forest';H.hgStart();o.push('forest '+JSON.stringify(H.qv())+' bots '+M.bots.length+' cg '+M.cg.size+' trees '+M.treeRaw.length+' plat '+M.plat.length);
 H.HGM.mapSel='quell';H.hgStart();o.push('quell again '+JSON.stringify(H.qv())+' bots '+M.bots.length+' trees '+M.treeRaw.length+' plat '+M.plat.length+' thorns '+(M.thorns&&M.thorns.list.length));
 const me=()=>H.hgPlat(M.me);for(let i=0;i<30*30;i++)H.hgPost(1/30,me());o.push('ph '+M.ph);
 // thorn: break a bush
 const b=M.thorns.list[5];H.P.x=b.x-2;H.P.z=b.z;H.P.yaw=-Math.PI/2;for(let i=0;i<20;i++)H.hgThornHit({rng:2.6,dmg:40});o.push('thorn5 hp '+b.hp+' dead '+b.dead);
 return o.join('\n')}
