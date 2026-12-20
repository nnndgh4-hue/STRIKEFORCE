async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];N.ws={readyState:1,send:s=>{},close(){}};N.pid=1;
 // old-style server: no seed
 H.hgGoGame({t:'hg',a:'go',host:1});const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(40);
 const mv=M.bots.filter(b=>Math.hypot(b.x-H.hgPlat(b.slot)[0],b.z-H.hgPlat(b.slot)[1])>3).length;o.push('old server: ph '+M.ph+' bots moved '+mv+' bar '+M.bar);
 // new server: waits for begin
 H.hgGoGame({t:'hg',a:'go',host:1,seed:5,sl:{1:4},nm:{4:'ME'}});adv(30);o.push('before begin: ph '+M.ph+' t '+M.t.toFixed(1));
 H.hgOnlineMsg({t:'hg',a:'begin'},0);adv(40);const mv2=M.bots.filter(b=>Math.hypot(b.x-H.hgPlat(b.slot)[0],b.z-H.hgPlat(b.slot)[1])>3).length;o.push('after begin: ph '+M.ph+' bots moved '+mv2);
 return o.join('\n')}
