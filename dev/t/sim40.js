async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();M.ph='play';M.on=1;
 const c={};M.bots.forEach(b=>c[b.pers]=(c[b.pers]||0)+1);o.push(JSON.stringify(c));
 const said=[];const b0=H.hgBotSay;
 H.hgCannon();await new Promise(r=>setTimeout(r,5000));
 const sp=M.bots.filter(b=>(b.sayT||0)>0).length;o.push('bots that spoke after cannon '+sp);
 M.bots[0].hp=60;M.bots[0].lowSaid=0;M.bots[0].sayT=0;M.bots[0].dead=false;H.hgPost(2.1,M.me);o.push('low flag '+M.bots[0].lowSaid);
 return o.join('\n')}
