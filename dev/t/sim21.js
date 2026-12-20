async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];const sent=[];N.ws={readyState:1,send:s=>sent.push(JSON.parse(s)),close(){}};N.started=0;
 H.hgOnlineMsg({t:'hg',a:'meta',seed:777,sl:{1:3,2:8},nm:{3:'ANNA',8:'BEN'},host:1},1);
 o.push('view '+M.view+' bots '+M.bots.length+' slots unique '+new Set(M.bots.map(b=>b.slot)).size+' gi '+M.gi.length+' names '+M.bots.filter(b=>b.slot===3||b.slot===8).map(b=>b.name));
 const arr=Array.from({length:24},(_,i)=>[i*3,0,i*2,0,500,90,80,0,'',0,0]);H.hgOnlineMsg({t:'hg',a:'st',s:{l:24,c:50,d:1,ze:150,ph:'play',o:0,b:arr}},1);
 const me=()=>H.hgPlat(M.me);for(let i=0;i<90;i++)H.hgPost(1/30,me());
 o.push('off '+M.bots.filter(b=>Math.hypot(b.x-arr[b.slot][0],b.z-arr[b.slot][2])>1).length);
 sent.length=0;H.hgSponsor('bread',100);return o.join('\n')+' spon '+JSON.stringify(sent[0]||null)}
