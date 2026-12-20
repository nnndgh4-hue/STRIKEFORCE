async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];const sent=[];N.ws={readyState:1,send:s=>sent.push(JSON.parse(s)),close(){}};N.pid=2;
 H.hgGoGame({t:'hg',a:'go',host:1,seed:5,sl:{1:5,2:9,3:12},nm:{5:'ALICE',9:'BOB',12:'CARL'}});H.hgOnlineMsg({t:'hg',a:'begin'},0);
 const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(25);
 const arr=Array.from({length:24},(_,i)=>[i*3,0,i*2,0,500,90,80,0,'',0,0]);H.hgOnlineMsg({t:'hg',a:'st',s:{l:24,c:50,d:1,ze:150,ph:'play',o:0,b:arr}},0);adv(2);
 const p0=M.bots.map(b=>[b.x,b.z]);o.push('guest '+M.guest+' tags '+M.bots.filter(b=>b.nt).length+'/'+M.bots.length);
 H.hgOnlineMsg({t:'hg',a:'host',host:2,old:1},0);o.push('mode '+N.mode+' guest '+M.guest);
 const al=M.bots.find(b=>b.slot===5),carl=M.bots.find(b=>b.slot===12);o.push('old host dead '+al.dead+' carl human '+carl.human);
 adv(20);const moved=M.bots.filter((b,i)=>!b.dead&&!b.human&&Math.hypot(b.x-p0[i][0],b.z-p0[i][1])>3).length;o.push('ai bots moved '+moved+' of '+M.bots.filter(b=>!b.dead&&!b.human).length);
 sent.length=0;adv(1);o.push('publishes '+sent.filter(x=>x.a==='st').length);
 // yaw of own pose
 H.P.yaw=0;o.push('own pose yaw '+H.hgMeEntry()[3]);
 return o.join('\n')}
