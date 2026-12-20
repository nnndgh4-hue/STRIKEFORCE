async()=>{const H=__hg,M=H.HGM,o=[];try{H.hgStart();M.ph='play';M.on=1;
 const I=H.hgInj();I.leg=M.clock+960;I.bleed=2;I.bleedT=60;H.hgHud();
 o.push('hud '+document.getElementById('hgs').innerHTML.replace(/<[^>]+>/g,'|').replace(/\|+/g,'|').slice(-220));
 const hp0=H.P.hp;H.hgPost(1,M.me);o.push('bleed tick hp '+(hp0-H.P.hp).toFixed(2));
 H.hgInjHurt('legs',100);o.push('after hurt leg '+(I.leg>0)+' bleed '+I.bleed);
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}
 return o.join('\n')}
