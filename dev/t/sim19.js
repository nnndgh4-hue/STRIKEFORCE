async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];const sent=[];N.ws={readyState:1,send:s=>sent.push(JSON.parse(s)),close(){}};N.pid=1;
 const nm={5:'ALICE',9:'BOB'},sl={1:5,2:9};H.hgGoGame({t:'hg',a:'go',host:1,seed:12345,sl,nm});H.hgOnlineMsg({t:'hg',a:'begin'},0);
 const pup=M.bots.find(b=>b.human===2);const it=M.gi.find(r=>r.uid>=0);H.hgOnlineMsg({t:'hg',a:'p',f:2,d:[it.x+1,0,it.z,0,500,90,80,0,'',0,0]},0);
 sent.length=0;H.hgOnlineMsg({t:'hg',a:'pk',f:2,u:it.uid},0);o.push('pickup removed '+(M.gi.indexOf(it)<0)+' bc '+JSON.stringify(sent.filter(x=>x.a==='ir')));
 H.hgOnlineMsg({t:'hg',a:'drop',f:2,id:'bread',n:1,x:3,z:4,y:0,tmp:7},0);await new Promise(r=>setTimeout(r,30));o.push('drop bc '+JSON.stringify(sent.filter(x=>x.a==='ia')));
 return o.join('\n')}
