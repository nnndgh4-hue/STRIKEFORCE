async()=>{const H=__hg,M=H.HGM,o=[];try{
 M.seed=12345;M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;
 const a=M.nodes.map(n=>n.k+Math.round(n.x)+Math.round(n.z)).join(',');H.hgStart();M.ph='play';M.on=1;const b=M.nodes.map(n=>n.k+Math.round(n.x)+Math.round(n.z)).join(',');
 o.push('same nodes with same seed: '+(a===b)+' count '+M.nodes.length+' light '+(!!M.fl));
 H.hgNetThn({i:2005});o.push('node 5 gone remotely '+M.nodes[5].gone);
 H.hgNetThn({i:3000,x:10,z:12,u:'abc'});H.hgNetThn({i:3000,x:10,z:12,u:'abc'});o.push('fires '+M.fires.length);
 // bots
 const bt=M.bots.find(x=>!x.dead);bt.wep=null;bt.bleed=0;const nd=M.nodes.find(n=>!n.gone&&n.k==='stick');bt.x=nd.x;bt.z=nd.z;
 for(let i=0;i<6;i++){M.bgT=0;H.hgBotGather(1.6)}
 o.push('bot mats '+JSON.stringify(bt.mt)+' tookCount '+M.botTook);
 const nf=M.nodes.find(n=>!n.gone&&n.k==='flint');bt.x=nf.x;bt.z=nf.z;for(let i=0;i<4;i++){M.bgT=0;H.hgBotGather(1.6)}
 o.push('bot wep '+bt.wep+' mats '+JSON.stringify(bt.mt));
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}
 return o.join('\n')}
