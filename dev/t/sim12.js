async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);H.P.prot=1e6;adv(60);const pk=M.pack.m;o.push('pack size '+pk.length+' kinds '+pk.map(b=>b.kind[0]+(b.dead?'x':'')).join(''));
 const live=pk.filter(b=>!b.dead);const p0=live.map(b=>[b.x,b.z]);adv(40);const p1=live.map(b=>[b.x,b.z]);o.push('alive in pack '+live.length+' moved '+p0.map((a,i)=>Math.hypot(a[0]-p1[i][0],a[1]-p1[i][1]).toFixed(0)).join(',')+' m in 40 s; spread '+Math.max(...p1.map(a=>Math.max(...p1.map(b=>Math.hypot(a[0]-b[0],a[1]-b[1]))))).toFixed(0)+' m');
 // ally with pack
 const m=pk.find(b=>!b.dead);let acc=0,n=300;for(let i=0;i<n;i++){M.packP=0;m.enemy=null;H.hgReply(m,'want to ally together');if(M.packP)acc++}o.push('pack accepts '+(acc/n*100).toFixed(0)+'% of offers');
 M.packP=1;M.pack.hostileP=0;let defect=0,tr=300;for(let i=0;i<tr;i++){M.packP=1;pk.forEach(b=>{b.pack=1;b.defect=0;b.allyP=0});H.hgPackBetray();if(pk.some(b=>b.defect))defect++}o.push('betrayal: pack hostile='+M.pack.hostileP+' defect chance '+(defect/tr*100).toFixed(0)+'%');
 return o.join('\n')}
