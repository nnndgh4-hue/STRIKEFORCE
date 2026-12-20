async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(19);
 H.hgAdd('medkit',1);H.hgSelect(0);o.push('sel='+M.sel+' hold='+M.hold+' inv='+JSON.stringify(M.inv));P.hp=100;mb[0]=1;
 for(let i=0;i<110;i++){H.hgPost(1/30,me());if(i%20==0)o.push('i'+i+' useT='+M.useT.toFixed(2)+' hp='+P.hp.toFixed(0)+' inv='+M.inv.length+' mb='+mb[0]+' typing='+M.typing+' climb='+M.climb)}
 return o.join('\n')}
