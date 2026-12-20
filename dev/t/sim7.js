async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);o.push('ph='+M.ph+' ze='+M.ze+' left='+H.hgLeft());
 H.hgShrink(.25,'T');adv(12);o.push('after 25% ze='+M.ze.toFixed(1)+' zt='+M.zt);
 H.P.x=170;H.P.z=0;adv(1);o.push('player clamp x='+H.P.x.toFixed(1));
 const alive=()=>M.bots.filter(b=>!b.dead);
 while(alive().length>5)H.hgHurtBot(alive()[0],9999,0,0);adv(1);o.push('left='+H.hgLeft()+' z5='+M.z5+' zt='+M.zt);
 while(alive().length>2)H.hgHurtBot(alive()[0],9999,0,0);adv(1);o.push('left='+H.hgLeft()+' z3='+M.z3+' zt='+M.zt);adv(60);o.push('ze='+M.ze.toFixed(1));
 const c0=H.SV.coins,p0=H.SV.pts;
 while(alive().length>0)H.hgHurtBot(alive()[0],9999,0,0);adv(1);o.push('over='+M.over+' won='+M.won+' coins+'+(H.SV.coins-c0)+' pts+'+(H.SV.pts-p0)+' xp='+H.SV.xp+' lvl='+H.SV.lvl);
 // spectate path
 H.hgStart();adv(19);H.P.hp=0;adv(1);M.ph;o.push('dead ph='+M.ph);H.hgSpecOn();adv(1);H.hgSpecHud();o.push('spec on='+M.spec.on+' target='+(M.spec.b&&M.spec.b.name)+' hud='+document.getElementById('hgsp').innerText.replace(/\n/g,' | ').slice(0,160));
 return o.join('\n')}
