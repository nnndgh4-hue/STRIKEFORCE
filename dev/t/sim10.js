async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);H.P.prot=1e6;M.bots.forEach(b=>{b.x=150;b.z=150});
 H.hgSelect(-1);M.sel=-1;const b=M.bots[0];b.x=H.P.x-Math.sin(H.P.yaw)*1.5;b.z=H.P.z-Math.cos(H.P.yaw)*1.5;b.y=H.hgG(b.x,b.z);b.dodge=0;b.shield=0;const hp0=b.hp;
 H.mb[0]=1;adv(2);H.mb[0]=0;o.push('punch: bot hp '+hp0+'->'+Math.round(b.hp)+' (expect ~7 per punch; punches thrown ~'+Math.round(2/.45)+')  style='+M.style);
 // bot unarmed punches player
 H.P.prot=0;H.P.hp=500;H.P.x=0;H.P.z=-40;const a=M.bots[1];a.x=0;a.z=-38.6;a.y=H.hgG(a.x,a.z);a.yaw=Math.PI;a.enemy=H.P;a.rev=50;a.wep=null;M.bots.forEach(q=>{if(q!==a&&q!==b){q.x=-150;q.z=150}});adv(6);o.push('bot punches player: hp 500->'+Math.round(H.P.hp)+' alive='+H.P.alive);
 // player dies -> drops
 H.P.hp=500;H.hgAdd('sword');H.hgAdd('bread');const n0=M.gi.length;H.hgFall();o.push('player death: inv='+M.inv.length+' ground +'+(M.gi.length-n0));
 return o.join('\n')}
