async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);H.P.prot=1e6;adv(40);const pk=M.pack.m.filter(b=>!b.dead);const v=M.bots.find(b=>!b.pack&&!b.dead);
 v.x=pk[0].x+1.5;v.z=pk[0].z;v.hp=60;pk.forEach(b=>{b.enemy=v});adv(30);
 pk.forEach((b,i)=>o.push(i+' '+b.kind+' dead '+b.dead+' goal '+JSON.stringify(b.goal&&b.goal.map(x=>Math.round(x)))+' pos '+Math.round(b.x)+','+Math.round(b.z)+' idle '+(b.idle||0).toFixed(1)+' why '+b.why+' gt '+(b.gt||0).toFixed(1)+' sp '+b.sp.toFixed(2)+' lead '+(H.HGM.pack.m.indexOf(b)),' wep '+b.wep));
 return o.join('\n')}
