async()=>{const H=__hg,M=H.HGM,o=[];H.HGM.mapSel='quell';H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(30);
 o.push('alive allowed '+H.hgFcAllowed());H.P.hp=0;H.hgHitP&&0;M.cod='x';H.P.alive=false;M.ph='dead';o.push('dead allowed '+H.hgFcAllowed());
 H.hgFcSet(true);o.push('fc on '+H.HGFC.on+' btn '+document.getElementById('hgfcb').textContent+' pad '+document.getElementById('hgfcp').style.display);
 H.HGFC.in={k:{KeyW:1,Space:1},jx:0,jy:0};adv(1);o.push('moved '+H.HGFC.x.toFixed(1)+','+H.HGFC.y.toFixed(1)+','+H.HGFC.z.toFixed(1));
 H.hgFcSet(false);o.push('off '+H.HGFC.on);return o.join('\n')}
