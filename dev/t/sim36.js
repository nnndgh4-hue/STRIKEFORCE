async()=>{const H=__hg,M=H.HGM,o=[];H.HGM.mapSel='quell';H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};adv(25);
 const bx=188+0,bz=0;const xr=H.HGQ?0:0;H.P.x=H.hgHQ?190:0;H.P.z=0;H.P.y=5;H.P.vy=0;adv(2);o.push('P.y in river '+H.P.y.toFixed(2)+' terrain '+H.hgHQ(H.P.x,H.P.z).toFixed(2));return o.join('\n')}
