async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++){H.hgPost(1/30,me());for(const b of M.bots){if(b.dead||!b.enemy||b.enemy===H.P)continue;if(H.hgAlly(b,b.enemy))viol++}}};let viol=0;
 adv(19);H.P.prot=1e6;const chatBefore=document.getElementById('hgc').children.length;
 adv(120);o.push('alive='+H.hgLeft()+' allyViolations='+viol+' allied bots='+M.bots.filter(b=>b.ally).length+' chat lines='+document.getElementById('hgc').children.length);
 // allies proximity
 const pairs=M.bots.filter(b=>!b.dead&&b.ally);let near=0,tot=0;pairs.forEach(b=>{const al=M.bots.filter(q=>!q.dead&&q!==b&&b.ally.includes(q.n));if(al.length){tot++;if(Math.min(...al.map(q=>Math.hypot(q.x-b.x,q.z-b.z)))<25)near++}});o.push('allied bots within 25 m of an ally: '+near+'/'+tot);
 // stuck test: put player between a tree and the wall
 M.ze=60;let spot=null;for(let x=40;x<59&&!spot;x+=.5)for(let z=-40;z<40&&!spot;z+=.5)if(!H.hgHit(x,z,.5,1)&&H.hgHit(x-1.1,z,.5,1)&&!H.hgHit(x+.2,z,.5,1))spot=[x,z];
 o.push('pocket '+spot);if(spot){H.P.x=spot[0];H.P.z=spot[1];H.P.prot=1e6;H.keys.KeyW=1;const x0=H.P.x;adv(3);o.push('player after 3s of pressing W in a pocket: moved '+Math.hypot(H.P.x-spot[0],H.P.z-spot[1]).toFixed(2)+' m (teleport out if stuck)');H.keys.KeyW=0}
 // player overlapping tree after shrink
 const t=M.treeRaw?M.treeRaw[5]:null;o.push('tree sample '+(t?t.x.toFixed(0):'-'));
 return o.join('\n')}
