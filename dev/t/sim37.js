async()=>{const H=__hg,M=H.HGM,o=[];H.HGM.mapSel='quell';H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 o.push('east '+[340,350,356,380,420,470,520].map(x=>x+'='+H.hgHQ(x,0).toFixed(0)).join(' ')+' HGTOP '+H.qv()[4]);
 const d={};M.bots.forEach(b=>d[b.dist]=(d[b.dist]||0)+1);d[H.hgDist?0:0]=d[0];o.push('districts '+Object.keys(d).filter(k=>k!=='0').length+' counts '+JSON.stringify(d));
 adv(30);o.push('crates '+(M.crates&&M.crates.length)+' springs '+(M.springs&&M.springs.length));
 const c=M.crates[0];H.P.x=c.x+1.5;H.P.z=c.z;H.P.y=c.y;adv(.3);o.push('prompt near crate: '+(M.ip&&M.ip.t));
 const g0=M.gi.length;M.ip&&M.ip.f();o.push('items after open '+(M.gi.length-g0)+' opened '+c.opened);
 const s=M.springs[0];H.P.x=s.x;H.P.z=s.z;H.P.y=s.y;H.P.hp=200;adv(.3);o.push('spring prompt '+(M.ip&&M.ip.t));M.ip&&M.ip.f();o.push('hp '+H.P.hp);
 H.P.x=3;H.P.z=8;H.P.y=1;M.thi=20;adv(.3);o.push('fountain prompt '+(M.ip&&M.ip.t));
 // eruption end + water
 H.hgVolErupt(77);adv(135);o.push('done '+M.vol.done);H.P.x=0;H.P.z=0;H.P.hp=500;H.P.alive=true;H.P.burn=4;adv(.1);o.push('burn kept? '+H.P.burn);
 return o.join('\n')}
