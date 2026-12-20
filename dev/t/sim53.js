async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;const P=H.P;
 M.crOpen=1;
 for(const r of H.HGREC){M.mats={stick:9,flint:9,vine:9,moss:9};M.inv=[];M.arrows=0;M.armH=0;const n0=M.traps.length+M.smokes.length;try{H.hgCraft(r)}catch(e){o.push('ERR '+r.n+' '+e.message)}
  o.push(r.n+' -> inv '+M.inv.map(s=>s.id+'x'+s.n).join(',')+' arrows '+M.arrows+' vest '+M.armH+' placed '+(M.traps.length+M.smokes.length-n0)+' mats '+Object.values(M.mats).join('/'))}
 // trap trigger on player
 M.traps.forEach(t=>t.t=0);const hp=P.hp;H.hgTrapMake(0,P.x,P.z,'tt1',0);for(let i=0;i<5;i++)H.hgPost(.2,null);o.push('snare: hp '+hp+' -> '+P.hp+' traps left '+M.traps.length);
 M.armH=100;const h2=P.hp;H.hgHitP(100,P.x+3,P.z,P.y+1.2,'t');o.push('vest: dmg taken '+(h2-P.hp)+' armH '+M.armH);
 // bot trigger
 const b=M.bots.find(x=>!x.dead&&!x.human);H.hgTrapMake(0,b.x,b.z,'tt2',0);const bh=b.hp;for(let i=0;i<5;i++)H.hgPost(.2,null);o.push('bot hp '+bh+' -> '+b.hp+' limp '+b.limp);
 H.hgTrapMake(2,P.x,P.z,'sm1',0);o.push('smokes '+M.smokes.length);for(let i=0;i<5;i++)H.hgPost(.2,null);
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
