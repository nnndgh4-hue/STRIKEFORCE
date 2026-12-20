async()=>{const H=__hg,M=H.HGM,P=H.P,o=[];try{
 M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;P.alive=true;P.prot=0;
 const tick=(n)=>{for(let i=0;i<n;i++){M.stT=0;H.hgPost(.25,M.me)}};
 tick(2);o.push('standing still vis '+M.vis.toFixed(2)+' noise '+M.nz);
 P.crouch=1;tick(2);o.push('crouch still vis '+M.vis.toFixed(2));P.crouch=0;
 let x=P.x;for(let i=0;i<3;i++){P.x+=2;M.stT=0;H.hgPost(.25,M.me)}o.push('walking vis '+M.vis.toFixed(2)+' noise '+M.nz);
 for(let i=0;i<3;i++){P.x+=2;M.stT=0;H.hgPost(.25,M.me)}o.push('sprint-ish (8m/s) vis '+M.vis.toFixed(2)+' noise '+M.nz);
 const bu=M.bushRaw[0];P.x=bu.x;P.z=bu.z;tick(2);o.push('in bush '+M.inBush+' vis '+M.vis.toFixed(2));
 M.clock=300+1;M.k=.2;
 // hearing
 const b=M.bots.find(q=>!q.dead);b.enemy=null;b.why='';b.goal=null;b.x=P.x+8;b.z=P.z;M.nzBase=24;M.nzB=24;let heard=0;for(let i=0;i<30&&!heard;i++){M.hearT=0;H.hgPost(.05,M.me);M.nzBase=24;if(b.goal&&b.why==='loot')heard=1}
 o.push('bot heard the noise '+heard);
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}
 return o.join('\n')}
