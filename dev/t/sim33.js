async()=>{const H=__hg,M=H.HGM,o=[];H.HGM.mapSel='quell';H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(8);adv(5.2);adv(11);o.push('ph '+M.ph);
 const alive0=M.bots.filter(b=>!b.dead).length;o.push('erupt '+H.hgVolErupt(12345)+' alive0 '+alive0);
 // a bot standing where the first bomb will land
 const m0=M.vol.mets[0];const b=M.bots.find(x=>!x.dead);b.x=m0.x;b.z=m0.z;b.y=m0.y;
 adv(5+m0.fl+1);o.push('bot hit by first bomb: dead='+b.dead);
 adv(60);o.push('t '+M.vol.t.toFixed(0)+' alive '+M.bots.filter(x=>!x.dead).length+' lavaR@t '+H.hgLavaR(M.vol.t,0).toFixed(0)+' burn trees '+M.vol.burnN);
 // player in the lava
 const L=H.hgLavaR(M.vol.t,0);H.P.x=-250+Math.min(L-10,60);H.P.z=-60;H.P.y=H.hgHQ(H.P.x,H.P.z);o.push('onLava '+H.hgOnLava(H.P.x,H.P.z));adv(1);o.push('player alive '+H.P.alive+' cod '+M.cod);
 adv(40);o.push('end t '+M.vol.t.toFixed(0)+' alive '+M.bots.filter(x=>!x.dead).length);return o.join('\n')}
