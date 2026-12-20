async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];N.ws={readyState:1,send:s=>{},close(){}};N.pid=2;
 H.hgGoGame({t:'hg',a:'go',host:1,seed:5,sl:{1:4,2:9},nm:{4:'AA',9:'BB'}});H.hgOnlineMsg({t:'hg',a:'begin'},0);const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(2);
 const b=M.bots.find(x=>!x.human&&!x.dead);b.x=H.P.x+3;b.z=H.P.z;H.hgOnlineMsg({t:'hg',a:'say',s:b.slot,x:'SEEN ON GUEST'},0);o.push('bubble '+!!b.bub+' guest hgBotSay blocked: '+(H.hgBotSay(b,'x','X',true)===undefined));
 // death -> fallen
 M.vs={b:new Array(24).fill(null)};const d=[b.x,b.y,b.z,0,0,100,100,1,'',0,0];M.vs.b[b.slot]=d;H.hgViewBot(b,.1,d);o.push('fallen '+JSON.stringify(M.fallen&&M.fallen.map(f=>f.n)));
 return o.join('\n')}
