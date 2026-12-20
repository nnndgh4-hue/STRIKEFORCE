async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);H.P.prot=1e6;adv(40);const pk=M.pack.m.filter(b=>!b.dead);const v=M.bots.find(b=>!b.pack&&!b.dead);
 v.x=pk[0].x+1.5;v.z=pk[0].z;v.hp=60;v.goal=null;pk.forEach(b=>{b.enemy=v});
 for(let t=0;t<12;t++){adv(1);}
 o.push('victim dead '+v.dead);
 const snap=()=>pk.map(b=>[b.x,b.z]);let last=snap();
 for(let k=0;k<8;k++){adv(5);const c=snap();o.push('t+'+(k*5+5)+' moved '+c.map((a,i)=>Math.hypot(a[0]-last[i][0],a[1]-last[i][1]).toFixed(0)).join(',')+' | idle '+pk.map(b=>(b.idle||0).toFixed(1)).join(',')+' atkT '+pk.map(b=>(b.atkT||0).toFixed(1)).join(',')+' en '+pk.map(b=>b.enemy?(b.enemy.dead?'D':'E'):'-').join(''));last=c}
 return o.join('\n')}
