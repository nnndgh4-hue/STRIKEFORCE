async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);H.P.prot=1e6;adv(40);
 const sent=[];H.HGN.ws={readyState:1,send:t=>sent.push(JSON.parse(t)),close(){}};H.HGN.mode='host';H.hgPublish();const S=sent[0].s;o.push('snapshot bytes='+JSON.stringify(S).length+' tributes='+S.b.length+' left='+S.l+' day='+S.d);
 // now act as a viewer
 H.HGN.mode='';H.HGN.ws=null;M.keepNet=1;H.hgStart();M.keepNet=0;M.view=1;M.ph='view';H.P.alive=false;H.hgViewAddHost('HOSTNAME');H.hgSpecOn();M.vs=S;
 for(let i=0;i<30*3;i++)H.hgPost(1/30,me());
 let err=0;M.bots.forEach(b=>{const d=b.n===23?S.me:S.b[b.n];if(d&&!d[7]&&Math.hypot(b.x-d[0],b.z-d[2])>.5)err++});
 o.push('viewer bots='+M.bots.length+' off-position='+err+' deadMatch='+(M.bots.filter(b=>b.dead).length)+'/'+(S.b.filter(d=>d[7]).length)+' left shown='+H.hgLeft()+' spec target='+(M.spec.b&&M.spec.b.name));
 H.hgSpecHud();o.push(document.getElementById('hgsp').innerText.replace(/\n/g,' | ').slice(0,200));
 const sentV=[];H.HGN.ws={readyState:1,send:t=>sentV.push(JSON.parse(t)),close(){}};H.SV.coins=500;H.hgSponsor('medkit',200);o.push('viewer sponsor sent='+JSON.stringify(sentV[0])+' coins='+H.SV.coins);
 return o.join('\n')}
