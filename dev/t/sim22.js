async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(19);H.P.prot=1e6;adv(10);
 const b=M.bots.find(x=>!x.dead);b.inv=['water','bread','medkit'];b.thi=20;b.hun=30;b.hp=200;b.enemy=null;adv(6);o.push('after 6s inv '+JSON.stringify(b.inv)+' thi '+Math.round(b.thi)+' hun '+Math.round(b.hun)+' hp '+Math.round(b.hp));
 const c=M.bots.find(x=>!x.dead&&x!==b);c.inv=[];c.thi=90;c.hun=90;c.hp=500;H.hgBotMind&&0;
 return o.join('\n')}
