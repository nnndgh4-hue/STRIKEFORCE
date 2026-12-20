async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];const sent=[];N.ws={readyState:1,send:s=>sent.push(JSON.parse(s)),close(){}};N.pid=1;
 H.hgGoGame({t:'hg',a:'go',host:1,seed:5,sl:{1:4},nm:{4:'ME'}});H.hgOnlineMsg({t:'hg',a:'begin'},0);const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(25);
 // shield + sword at once
 H.hgAdd('sword',1,true);H.hgAdd('shield',1,true);H.hgSelect(M.inv.findIndex(i=>i.id==='sword'));adv(.5);o.push('hold '+M.hold+' shieldOn '+M.shieldOn);
 H.P.prot=0;const hp0=H.P.hp;const f=[-Math.sin(H.P.yaw),-Math.cos(H.P.yaw)];
 const blocked=H.hgHitP(100,H.P.x+f[0]*2,H.P.z+f[1]*2,H.P.y+1.1,'x');o.push('front torso blocked '+blocked+' hp '+hp0+'->'+H.P.hp);
 H.hgHitP(100,H.P.x+f[0]*2,H.P.z+f[1]*2,H.P.y+1.7,'x');o.push('head hit hp '+H.P.hp);
 H.hgHitP(100,H.P.x-f[0]*2,H.P.z-f[1]*2,H.P.y+1.1,'x');o.push('from behind hp '+H.P.hp);
 // win: kill all bots
 H.P.hp=500;H.P.alive=true;M.bots.forEach(b=>{if(!b.dead){b.dead=true;b.fall=1}});adv(3);
 o.push('won '+M.won+' over '+M.over+' sent end '+JSON.stringify(sent.find(x=>x.a==='end')));
 const c0=H.SV.coins;return o.join('\n')}
