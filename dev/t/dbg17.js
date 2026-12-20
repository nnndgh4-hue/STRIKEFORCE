async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);H.P.prot=1e6;adv(40);const pk=M.pack.m.filter(b=>!b.dead);const v=M.bots.find(b=>!b.pack&&!b.dead);
 v.x=pk[0].x+1.5;v.z=pk[0].z;v.hp=60;pk.forEach(b=>{b.enemy=v});adv(12);
 const b=pk[0];o.push('dead '+v.dead+' enemy dead '+(b.enemy&&b.enemy.dead)+' t '+M.t.toFixed(0)+' ph '+M.ph);
 try{H.hgBotMind(b,.03)}catch(e){o.push('ERR '+e)}
 o.push('after mind enemy '+(b.enemy?(b.enemy.dead?'D':'E'):'null')+' mt '+b.mt+' noFight '+b.noFight);
 o.push('bot fields: goal '+JSON.stringify(b.goal)+' idle '+b.idle+' sp '+b.sp+' why '+b.why+' gt '+b.gt+' atkT '+b.atkT+' hp '+b.hp);
 return o.join('\n')}
