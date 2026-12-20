async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];N.ws={readyState:1,send:s=>{},close(){}};N.pid=2;
 H.hgGoGame({t:'hg',a:'go',host:1,seed:5,sl:{1:4,2:9},nm:{4:'AA',9:'BB'}});H.hgOnlineMsg({t:'hg',a:'begin'},0);const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(25);
 const c0=H.SV.coins,p0=H.SV.pts;H.hgOnlineMsg({t:'hg',a:'end',w:'BB',wp:2},0);o.push('winner rewarded coins '+c0+'->'+H.SV.coins+' pts '+p0+'->'+H.SV.pts+' won '+M.won);
 H.hgOnlineMsg({t:'hg',a:'end',w:'BB',wp:2},0);o.push('no double reward '+H.SV.coins);
 return o.join('\n')}
