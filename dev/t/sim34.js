async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];const sent=[];N.ws={readyState:1,send:s=>sent.push(JSON.parse(s)),close(){}};N.pid=1;
 H.hgOnlineMsg({t:'hg',a:'lobby',pl:[{id:1,n:'ME',v:0,mp:'quell'},{id:2,n:'BB',v:0,mp:'forest'}],v:0,need:1,mv:{forest:1,quell:1}},0);
 const mv=document.getElementById('hgmv');o.push('vote panel '+!!mv+' '+(mv&&mv.innerText.replace(/\n/g,' | ').slice(0,90)));
 if(mv){mv.querySelectorAll('button')[0].click();o.push('vote sent '+JSON.stringify(sent.filter(x=>x.a==='mvote')))}
 H.hgOnlineMsg({t:'hg',a:'go',host:1,seed:9,sl:{1:40,2:7},nm:{40:'ME',7:'BB'},map:'quell'},0);H.hgOnlineMsg({t:'hg',a:'begin'},0);
 o.push('qv '+JSON.stringify(H.qv())+' bots '+M.bots.length+' me '+M.me);
 const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(30);o.push('ph '+M.ph);adv(15);
 const pub=sent.filter(x=>x.a==='st').pop();o.push('snapshot slots '+(pub&&pub.s.b.length));
 // second game on the forest map in same page
 H.hgOnlineMsg({t:'hg',a:'go',host:1,seed:9,sl:{1:3},nm:{3:'ME'},map:'forest'},0);o.push('forest again '+JSON.stringify(H.qv()));adv(1);
 return o.join('\n')}
