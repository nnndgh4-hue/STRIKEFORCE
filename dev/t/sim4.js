async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);
 const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 try{adv(19)}catch(e){o.push('ERR adv '+e.stack.slice(0,300))}
 o.push('ph='+M.ph+' loot='+M.gi.length+' items='+M.gi.map(r=>r.id).join(',').slice(0,200));
 o.push('bushes='+M.bush.length+' poison='+M.bush.filter(b=>b.poison).length+' climb='+(M.clm||[]).length+' raw bushes '+M.bushRaw.length+' trees '+M.treeRaw.length);
 o.push('body.hg='+document.body.classList.contains('hg')+' hotbar display='+document.getElementById('hgh').style.display);
 // pick up a sword/bow
 const sw=M.gi.find(r=>r.id==='bow');P.x=sw.x;P.z=sw.z;P.y=sw.y;adv(.2);o.push('prompt='+document.getElementById('hgi').style.display+' '+document.getElementById('hgi').querySelector('.t').textContent);
 M.eEdge=1;adv(.1);o.push('inv after pickup '+JSON.stringify(M.inv)+' arrows='+M.arrows);
 H.hgSelect(0);adv(.1);o.push('held='+M.hold);
 // shoot arrow at a bot
 const b=M.bots[0];b.x=P.x+8;b.z=P.z;b.y=H.hgG(b.x,b.z);b.idle=99;P.yaw=-Math.PI/2;
 for(let k=0;k<30;k++){cam.getWorldDirection&&0;}
 M.draw=1;H.hgShoot('arrow',1);adv(1.5);o.push('proj='+M.proj.length+' ground items='+M.gi.length+' arrowsLeft='+M.arrows+' bot hp='+b.hp);
 // melee kill
 const kn=['sword','knife','axe'];kn.forEach(k=>H.hgAdd(k,1));H.hgSelect(M.inv.findIndex(s=>s.id==='axe'));
 b.x=P.x-Math.sin(P.yaw)*1.8;b.z=P.z-Math.cos(P.yaw)*1.8;b.dead=false;b.hp=500;
 mb[0]=1;let swings=0;for(let i=0;i<30*14&&!b.dead;i++){b.x=P.x-Math.sin(P.yaw)*1.8;b.z=P.z-Math.cos(P.yaw)*1.8;b.idle=99;H.hgPost(1/30,me())}mb[0]=0;
 o.push('bot hp after axe='+b.hp.toFixed(0)+' dead='+b.dead+' decals='+M.dec.length+' ptc='+M.ptc.length+' fallen='+JSON.stringify(M.fallen));
 adv(3);o.push('dead bot pos y='+b.y.toFixed(2)+' rotx='+b.g.rotation.x.toFixed(2));
 // food
 H.hgAdd('apple',2);H.hgAdd('medkit',1);P.hp=100;H.hgSelect(M.inv.findIndex(s=>s.id==='medkit'));mb[0]=1;adv(3);mb[0]=0;o.push('hp after medkit='+P.hp.toFixed(0)+' inv='+M.inv.map(s=>s.id+s.n).join(','));
 // poison
 H.hgAdd('nightlock',3);P.hp=300;H.hgSelect(M.inv.findIndex(s=>s.id==='nightlock'));mb[0]=1;adv(1.2);mb[0]=0;adv(4);o.push('hp after nightlock from 300='+P.hp.toFixed(0)+' alive='+P.alive);
 P.hp=60;M.poison=0;H.hgSelect(M.inv.findIndex(s=>s.id==='nightlock'));mb[0]=1;adv(1.2);mb[0]=0;adv(1);o.push('nightlock at 60hp: alive='+P.alive+' cod='+M.cod);
 // dais
 o.push('dais heights '+[0,5,7.9,9,10.5,11].map(r=>r+':'+H.hgDais(r,0).toFixed(2)).join(' '));
 return o.join('\n')}
