async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);
 const step=(n,dt)=>{for(let i=0;i<n;i++){try{H.hgPost(dt,me())}catch(e){o.push('ERR '+e.stack.slice(0,300));return false}}return true};
 step(1,.033);
 let ph=[];const run=(sec,label)=>{const n=Math.round(sec*30);for(let i=0;i<n;i++){const before=M.ph;if(!step(1,1/30))return;if(M.ph!==before)ph.push(before+'->'+M.ph+'@'+(label+i/30).toFixed(1))}};
 run(8,0);run(12,8);o.push('phases '+ph.join(' '));
 o.push('py='+M.py.toFixed(2)+' P=('+P.x.toFixed(1)+','+P.y.toFixed(2)+','+P.z.toFixed(1)+')');
 const stat=()=>{let bad=0,nan=0,tree=0,water=0,below=0,mv=0,fin=[];for(const b of M.bots){if(!isFinite(b.x+b.y+b.z))nan++;if(H.hgHit(b.x,b.z,.2))tree++;if(H.hgDepth(b.x,b.z)>1.2)water++;if(Math.abs(b.y-Math.max(H.hgH(b.x,b.z),0))>.5&&Math.abs(b.y-.045)>.1)below++}return{nan,tree,water,below}};
 o.push('t20 '+JSON.stringify(stat()));
 const pos0=M.bots.map(b=>[b.x,b.z]);
 run(60,20);o.push('t80 '+JSON.stringify(stat()));
 run(300,80);o.push('t380 '+JSON.stringify(stat()));
 const d=M.bots.map((b,i)=>Math.hypot(b.x-pos0[i][0],b.z-pos0[i][1]));
 o.push('moved avg '+(d.reduce((a,c)=>a+c,0)/d.length).toFixed(0)+' min '+Math.min(...d).toFixed(0));
 const rr=M.bots.map(b=>Math.hypot(b.x,b.z));o.push('radii: <20:'+rr.filter(r=>r<20).length+' 20-60:'+rr.filter(r=>r>=20&&r<60).length+' >60:'+rr.filter(r=>r>=60).length);
 o.push('thirst bots '+M.bots.map(b=>b.thi.toFixed(0)).join(','));
 o.push('P hun='+M.hun.toFixed(1)+' thi='+M.thi.toFixed(1)+' hp='+P.hp.toFixed(1)+' clock='+M.clock.toFixed(0)+' k='+M.k);
 return o.join('\n')}
