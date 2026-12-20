async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];N.ws={readyState:1,send:s=>{},close(){}};N.pid=1;
 H.hgGoGame({t:'hg',a:'go',host:1,seed:5,sl:{1:4,2:9},nm:{4:'AA',9:'BB'}});H.hgOnlineMsg({t:'hg',a:'begin'},0);const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(25);
 const pup=M.bots.find(b=>b.human===2);pup.x=H.P.x+3;pup.z=H.P.z;H.hgBotSay(pup,'hurt');o.push('puppet generated bubble '+!!pup.bub);
 H.hgOnlineMsg({t:'hg',a:'chat',who:'bb',txt:'real words'},0);o.push('real chat bubble '+!!pup.bub);adv(5);o.push('expires '+!pup.bub);
 const b=M.bots.find(x=>!x.human&&!x.dead);b.x=H.P.x+3;H.hgBubble(b,'hi');o.push('alive bub '+!!b.bub);b.dead=true;adv(.2);o.push('dead bub removed '+!b.bub);H.hgBubble(b,'x');o.push('no new on dead '+!b.bub);return o.join('\n')}
