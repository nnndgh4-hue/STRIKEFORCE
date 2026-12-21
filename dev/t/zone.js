async()=>{const H=__hg,M=H.HGM,o=[];H.S.gfx='low';H.applyGfx();
const run=async(lab,setup)=>{M.mapSel='forest';M.seed=5;H.hgStart();M.ph='play';H.P.alive=true;H.P.hp=1e6;H.P.x=0;H.P.z=0;setup&&setup();const B=M.bots;const kill=n=>{for(const b of B){if(H.hgLeft()<=n)break;if(!b.dead)H.hgHurtBot(b,1e12,0,0)}};
 const step=s=>{for(let i=0;i<s*20;i++){try{H.hgPost(.05)}catch(e){o.push('ERR '+e.message);return}B.forEach(b=>{if(!b.dead)b.hp=1e6})}};
 step(2);o.push(lab+' start: left '+H.hgLeft()+' field '+Math.round(M.ze));kill(6);step(5);o.push('  dbg left '+H.hgLeft()+' z5 '+M.z5+' ph '+M.ph+' over '+M.over+' dead bots '+B.filter(b=>b.dead).length);o.push('  6 left: field '+Math.round(M.ze)+' target '+M.zt);kill(5);step(1);o.push('  5 left after 1s: field '+Math.round(M.ze)+' target '+M.zt);step(40);o.push('  5 left after 40s: field '+Math.round(M.ze));kill(4);step(5);o.push('  4 left: target '+M.zt);kill(3);step(1);o.push('  3 left after 1s: field '+Math.round(M.ze)+' target '+M.zt);step(40);o.push('  3 left after 40s: field '+Math.round(M.ze))};
await run('OFFLINE');
// trees: how close to the middle do trees start on the forest map
const r=M.treeRaw.map(t=>Math.hypot(t.x,t.z)).sort((a,b)=>a-b);o.push('forest trees nearest the middle: '+r.slice(0,5).map(Math.round).join(', ')+' m; 10% of trees within '+Math.round(r[Math.floor(r.length*.02)])+' (2%)');
let sent=[];await run('ONLINE HOST',()=>{M.net=1;H.HGN.mode='host';H.HGN.ws={readyState:1,send(s){try{const m=JSON.parse(s);if(m.ze!=null)sent.push(m.ze);else if(m.s&&m.s.ze!=null)sent.push(m.s.ze)}catch(e){}}}});o.push('  host sent field sizes: '+[...new Set(sent)].slice(-6).join(', '));M.net=0;H.HGN.mode='';H.HGN.ws=null;
return o.join('\n')}
