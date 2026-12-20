async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);H.P.prot=1e6;adv(3);const b=M.bots[2];const e=b.enemy;o.push('enemy '+(e===H.P?'P':e&&e.name)+' d='+(e&&Math.hypot(e.x-b.x,e.z-b.z)).toFixed(1)+' idle='+b.idle+' sp='+b.sp+' atkT='+b.atkT+' cdT='+b.cdT+' ph='+M.ph+' t='+M.t);
 for(let i=0;i<5;i++){adv(.5);o.push('pos '+b.x.toFixed(2)+','+b.z.toFixed(2)+' goal='+b.goal+' why='+b.why+' idle='+(b.idle||0).toFixed(2)+' gt='+(b.gt||0).toFixed(1))}
 return o.join('\n')}
