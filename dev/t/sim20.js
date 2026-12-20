async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];const sent=[];N.ws={readyState:1,send:s=>sent.push(JSON.parse(s)),close(){}};N.pid=2;
 const nm={5:'ALICE',9:'BOB'},sl={1:5,2:9};H.hgGoGame({t:'hg',a:'go',host:1,seed:12345,sl,nm});
 o.push('mode '+N.mode+' guest '+M.guest+' me '+M.me+' bots '+M.bots.length+' gi '+M.gi.length+' first uid '+M.gi[0].uid+' sent '+sent.map(x=>x.a));
 H.hgOnlineMsg({t:'hg',a:'begin'},0);const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(30);
 o.push('ph '+M.ph+' sent p '+sent.filter(x=>x.a==='p').length);
 const al=M.bots.find(b=>b.slot===5);const arr=new Array(24).fill(null);M.bots.forEach(b=>arr[b.slot]=[b.x+0,0,b.z,0,500,90,80,0,'',0,0]);arr[5]=[20,0,20,1,500,90,80,0,'axe',0,0];
 H.hgOnlineMsg({t:'hg',a:'st',s:{l:20,c:100,d:1,ze:150,ph:'play',o:0,b:arr}},0);adv(2);o.push('alice at '+al.x.toFixed(1)+','+al.z.toFixed(1)+' wep '+al.wep+' name '+al.name+' left '+H.hgLeft());
 const g=M.gi.find(r=>r.uid>=0);H.hgOnlineMsg({t:'hg',a:'ir',u:g.uid},0);o.push('item removed by event '+(M.gi.indexOf(g)<0)+' echo '+sent.filter(x=>x.a==='pk').length);
 sent.length=0;H.hgOnlineMsg({t:'hg',a:'ia',u:9999,id:'sword',n:1,x:1,z:2,y:0},0);const ni=M.gi.find(r=>r.uid===9999);o.push('item added '+!!ni+' echo '+sent.filter(x=>x.a==='drop').length);
 // my own drop
 sent.length=0;H.hgGround('bread',1,5,5,0);await new Promise(r=>setTimeout(r,30));o.push('drop sent '+JSON.stringify(sent.filter(x=>x.a==='drop')));
 // I hit alice
 sent.length=0;M.hz={z:'head',sev:0};H.hgHurtBot(al,70,1,0,'x');o.push('hit sent '+JSON.stringify(sent.filter(x=>x.a==='hit'))+' alice hp local '+al.hp);
 // hurt me
 H.P.prot=0;const hp0=H.P.hp;H.hgOnlineMsg({t:'hg',a:'hurt',d:80,sx:H.P.x+3,sz:H.P.z,sy:H.P.y+1.1,w:'KILLED BY ALICE'},0);o.push('hp '+hp0+'->'+H.P.hp);
 H.hgOnlineMsg({t:'hg',a:'hurt',d:900,sx:H.P.x+3,sz:H.P.z,sy:H.P.y+1.1,w:'KILLED BY ALICE'},0);o.push('alive '+H.P.alive);
 return o.join('\n')}
