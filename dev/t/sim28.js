async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];const sent=[];N.ws={readyState:1,send:s=>sent.push(JSON.parse(s)),close(){}};N.pid=1;
 H.hgGoGame({t:'hg',a:'go',host:1,seed:5,sl:{1:4,2:9},nm:{4:'AA',9:'BB'}});H.hgOnlineMsg({t:'hg',a:'begin'},0);const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(25);
 const bot=M.bots.find(b=>!b.human&&!b.dead);H.hgBotSay(bot,'x','HELLO THERE',true);o.push('host say sent '+JSON.stringify(sent.filter(x=>x.a==='say').pop()));
 // remote talk: put puppet next to bot
 const pup=M.bots.find(b=>b.human===2);pup.x=bot.x+2;pup.z=bot.z;sent.length=0;
 H.hgHostMsg({t:'hg',a:'talk',f:2,txt:'hello '+bot.name.toLowerCase()});await new Promise(r=>setTimeout(r,2500));
 o.push('talk replies '+JSON.stringify(sent.filter(x=>x.a==='say').map(x=>x.x)));
 pup.x=bot.x+500;sent.length=0;H.hgHostMsg({t:'hg',a:'talk',f:2,txt:'hi'});o.push('far talk '+JSON.stringify(sent.map(x=>[x.a,x.s,x.to,x.x])));
 // dead body wrapper
 const p={rag:0,wasAl:0,init:1,al:0};H.mpDie(p);o.push('no body for never-alive: rag='+p.rag+' dieErr='+p.dieErr);
 return o.join('\n')}
