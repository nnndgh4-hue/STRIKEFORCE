async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;const P=H.P;P.prot=0;
 const bots=M.bots.filter(x=>!x.dead&&!x.human);
 // alarm by bot
 H.hgTrapMake(1,bots[0].x,bots[0].z,'a1',0);M.traps[0].own=1;for(let i=0;i<4;i++)H.hgPost(.2,null);o.push('alarm fired by bot, traps left '+M.traps.length+' alarmed '+bots[0].alarmed);
 // alarm by player
 H.hgTrapMake(1,P.x,P.z,'a2',0);for(let i=0;i<4;i++)H.hgPost(.2,null);o.push('alarm by player, traps left '+M.traps.length+' nzB '+M.nzB);
 // snare by player w/ hp (no protection)
 const hp=P.hp;H.hgTrapMake(0,P.x,P.z,'s1',0);for(let i=0;i<4;i++)H.hgPost(.2,null);o.push('snare player hp '+hp+'->'+P.hp+' leg '+(M.inj&&M.inj.leg?'broken':'ok')+' traps '+M.traps.length);
 // crouch avoids snare
 P.crouch=1;H.hgTrapMake(0,P.x,P.z,'s2',0);for(let i=0;i<4;i++)H.hgPost(.2,null);o.push('crouch over snare -> still there '+M.traps.length);P.crouch=0;
 // smoke reduces vis
 M.traps.length&&0;H.hgTrapMake(2,P.x,P.z,'m1',0);M.vis=1;let v=[];for(let i=0;i<3;i++){H.hgPost(.2,null);v.push(M.vis)}o.push('vis inside smoke '+v.map(x=>x.toFixed(2)).join(','));
 M.clock+=40;H.hgPost(.2,null);o.push('smoke gone after 40s: '+M.smokes.length);
 // network remote
 H.hgNetThn({i:3100,x:P.x+20,z:P.z,u:'rem1'});o.push('remote snare added '+M.traps.some(t=>t.u==='rem1'));H.hgNetThn({i:3199,u:'rem1'});o.push('remote removal '+!M.traps.some(t=>t.u==='rem1'));
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
