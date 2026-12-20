async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const q=id=>document.getElementById(id);
 const st=(l)=>o.push(l+' ph='+M.ph+' top='+q('hgbt').style.transform+'/'+q('hgbt').style.display+' bot='+q('hgbb').style.transform+' op='+q('hgbb').style.opacity+' ct='+q('hgct').style.display+':'+q('hgct').querySelector('.n').textContent);
 const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(.1);st('t0.1');adv(3);st('t3');adv(3.5);st('t6.6');adv(1.2);st('t7.8');adv(4);st('t11.8');adv(6.2);st('t18');
 // movement lock check: P should be pinned during count -> already play here. Test interact at pond
 const p=H.HGP[0];P.x=p.x+Math.cos(1)*(p.sr+.6);P.z=p.z+Math.sin(1)*(p.sr+.6);M.thi=50;M.eHeld=0;adv(.3);o.push('prompt shown='+q('hgi').style.display+' text='+q('hgi').querySelector('.t').textContent);
 M.eHeld=1;adv(1);o.push('after 1s hold thi='+M.thi.toFixed(0));M.eHeld=0;
 P.x=0;P.z=0;adv(.3);o.push('far prompt='+q('hgi').style.display);
 P.hp=0;adv(.1);o.push('dead overlay='+q('hgd').style.display+' '+q('hgdt').textContent);
 return o.join('\n')}
