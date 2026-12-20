async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];const sent=[];N.ws={readyState:1,send:s=>sent.push(JSON.parse(s)),close(){}};N.pid=1;
 const nm={};nm[5]='ALICE';nm[9]='BOB';const sl={1:5,2:9};
 H.hgGoGame({t:'hg',a:'go',host:1,seed:12345,sl,nm});
 o.push('mode '+N.mode+' me '+M.me+' bots '+M.bots.length+' humans '+M.bots.filter(b=>b.human).map(b=>b.name+':'+b.human+'@'+b.slot).join(',')+' gi '+M.gi.length+' uids '+M.gi.filter(r=>r.uid!=null).length+' sent '+sent.map(x=>x.a));
 H.hgOnlineMsg({t:'hg',a:'begin'},0);const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(19);adv(8);
 o.push('ph '+M.ph+' live '+N.live);
 const pup=M.bots.find(b=>b.human===2);
 H.hgOnlineMsg({t:'hg',a:'p',f:2,d:[10,0,12,1.2,500,90,80,0,'sword',0,0]},0);adv(1);o.push('puppet at '+pup.x.toFixed(1)+','+pup.z.toFixed(1)+' wep '+pup.wep);
 // item pickup
 const it=M.gi.find(r=>r.uid>=0);sent.length=0;H.hgOnlineMsg({t:'hg',a:'pk',f:2,u:it.uid},0);o.push('pickup removed '+(M.gi.indexOf(it)<0)+' broadcast '+JSON.stringify(sent.filter(x=>x.a==='ir')));
 // guest drop
 sent.length=0;H.hgOnlineMsg({t:'hg',a:'drop',f:2,id:'bread',n:1,x:3,z:4,y:0,tmp:7},0);adv(.2);o.push('drop -> '+JSON.stringify(sent.filter(x=>x.a==='ia')));
 // hit on host player
 const hp0=H.P.hp;H.P.prot=0;pup.x=H.P.x+1;pup.z=H.P.z;H.hgOnlineMsg({t:'hg',a:'hit',f:2,s:M.me,d:50,dx:1,dz:0,w:'x',z:'torso'},0);o.push('host hp '+hp0+'->'+H.P.hp);
 // hit on a bot, and on puppet by host
 const bt=M.bots.find(b=>!b.human&&!b.dead);bt.x=pup.x+2;bt.z=pup.z;const h0=bt.hp;H.hgOnlineMsg({t:'hg',a:'hit',f:2,s:bt.slot,d:60,dx:1,dz:0,w:'x',z:'torso'},0);o.push('bot hp '+h0+'->'+bt.hp);
 sent.length=0;H.hgHurtBot(pup,40,1,0,'x');o.push('hurt sent '+JSON.stringify(sent.filter(x=>x.a==='hurt')));
 // death
 H.hgOnlineMsg({t:'hg',a:'p',f:2,d:[10,0,12,1.2,0,90,80,1,'',0,0]},0);o.push('puppet dead '+pup.dead+' left '+H.hgLeft());
 // sponsor to puppet slot
 sent.length=0;H.hgOnlineMsg({t:'hg',a:'spon',item:'bread',bi:9,from:'X'},0);
 // snapshot content
 sent.length=0;H.hgPublish();const st=sent.find(x=>x.a==='st');o.push('snapshot slots '+st.s.b.length+' nulls '+st.s.b.filter(x=>!x).length+' meSlot '+JSON.stringify(st.s.b[M.me]).slice(0,60));
 return o.join('\n')}
