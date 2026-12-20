async()=>{const H=__hg,M=H.HGM,o=[];try{H.S.gfx='low';H.applyGfx();M.mapSel='forest';M.seed=77;H.hgStart();M.ph='play';H.P.alive=true;H.P.hp=500;const w=ms=>new Promise(r=>setTimeout(r,ms));
const night=async(lab)=>{const seen=[];let last='',t=0,on=0,off=-1,end=-1,t0=-1;for(let i=0;i<4000;i++){(H.hgEnv(.05),H.hgFaces(.05));t+=.05;if(i%20==0)await w(5);if(H.HGHO.on&&H.HGHO.lb!==last){last=H.HGHO.lb;seen.push(last);if(t0<0)t0=t}if(H.HGAN.src&&!on){on=t;}if(on&&off<0&&!H.HGAN.src)off=t;if(H.HGHO.on)end=t;if(off>0&&t>off+8)break;if(!seen.length&&t>20)break}
o.push(lab+' shown: '+JSON.stringify(seen)+' title at '+t0.toFixed(1)+'s music starts '+on.toFixed(1)+' music fade begins '+off.toFixed(1)+' last picture ends '+end.toFixed(1))};
const B=M.bots;for(let i=0;i<20&&!H.HGAN.buf;i++){H.getAC();await w(50);}
// nobody dead
M.clock=300;for(let i=0;i<40;i++)(H.hgEnv(.05),H.hgFaces(.05));await night('night 1, nobody dead');
M.clock=490;for(let i=0;i<60;i++)(H.hgEnv(.5),H.hgFaces(.5));
const A=[B[2],B[5],B[9]];A.forEach(b=>H.hgHurtBot(b,9999,0,0));o.push('really dead: '+B.filter(b=>b.dead).map(b=>b.name+' '+b.dist).join(', ')+' / alive '+B.filter(b=>!b.dead).length);
M.fallen.push({n:B[0].name,dist:B[0].dist});M.fallen.push({n:A[0].name,dist:A[0].dist});
M.clock=765;for(let i=0;i<200;i++){(H.hgEnv(.05),H.hgFaces(.05));if(i%20==0)await w(20)}await night('night 2 (one living + one double added on purpose)');
o.push('buf '+(H.HGAN.buf?H.HGAN.buf.duration.toFixed(2):'released/none')+' ac '+H.getAC().state);
M.clock=970;for(let i=0;i<60;i++)(H.hgEnv(.5),H.hgFaces(.5));H.hgHurtBot(B[12],9999,0,0);H.P.hp=0;H.hgFall();o.push('then died: '+B[12].name+' and me');
M.clock=1245;for(let i=0;i<200;i++){(H.hgEnv(.05),H.hgFaces(.05));if(i%20==0)await w(20)}await night('night 3');
M.storm=120;let s=0;while(M.storm>0&&s<400){H.hgEnv(.1);s+=.1}o.push('storm lasts '+s.toFixed(0)+' s');
}catch(e){o.push('ERR '+e.stack.slice(0,400))}return o.join('\n')}
