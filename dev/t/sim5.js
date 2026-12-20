async()=>{const H=__hg,M=H.HGM,o=[];const t0=performance.now();H.hgStart();o.push('start ms '+(performance.now()-t0).toFixed(0)+' trees='+M.treeN+' caves='+M.caves.length+' cabins='+M.cabins.length);
 const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 try{adv(19)}catch(e){o.push('ERR '+e.stack.slice(0,300))}
 o.push('ph='+M.ph+' loot='+M.gi.length+' bushes='+M.bush.length+' climb='+(M.clm||[]).length);
 // heights
 const pts=[[0,0],[0,-150],[-150,30],[-150,-60],[120,-60],[0,150],[170,0]];o.push(pts.map(p=>p.join(',')+'→'+H.hgH(p[0],p[1]).toFixed(1)).join(' | '));
 // horn rush
 const near=M.bots.filter(b=>Math.hypot(b.x,b.z)<20).length;o.push('bots within 20m of centre at start '+near+'/23, first goals horn: '+M.bots.filter(b=>b.why==='horn'||Math.hypot(b.x,b.z)<20).length);
 const t1=performance.now();for(let i=0;i<30*120;i++)H.hgPost(1/30,me());o.push('120 sim seconds took '+(performance.now()-t1).toFixed(0)+' ms');
 let bad=0,wet=0,steep=0,below=0;for(const b of M.bots){if(H.hgHit(b.x,b.z,.2))bad++;if(H.hgDepth(b.x,b.z)>1.2)wet++;if(H.hgSlope(b.x,b.z)>2.2)steep++;if(!isFinite(b.y)||Math.abs(b.y-H.hgG(b.x,b.z))>.6)below++}
 o.push('bots stuck in solids '+bad+' deep water '+wet+' steep '+steep+' off-ground '+below);
 // caves
 const c=M.caves[0];const inC=c.W(0,0);o.push('cave floor h='+H.hgG(inC[0],inC[1]).toFixed(2)+' cave.h='+c.h.toFixed(2)+' wall blocked='+!!H.hgHit(...c.W(4,0),.4)+' inside blocked='+!!H.hgHit(inC[0],inC[1],.4));
 // rock climb test: find a rock circle
 let rk=null;for(const [k,a] of M.cg)for(const q of a)if(q[3]&&q[4]>.8&&q[4]<1.8&&!rk)rk=q;if(rk)o.push('rock r='+rk[2].toFixed(2)+' h='+rk[4].toFixed(2)+' top ground='+H.hgG(rk[0],rk[1]).toFixed(2)+' vs terrain '+H.hgH(rk[0],rk[1]).toFixed(2)+' blockedForPlayer(hgHit noRock)='+!!H.hgHit(rk[0]+rk[2]*.5,rk[1],.4,1));
 // hunger kill
 M.hun=0;adv(1);o.push('hp after 1s starving '+P.hp.toFixed(0));M.hun=100;P.hp=500;
 // dais
 o.push('dais '+[0,8,9,10.6].map(r=>H.hgDais(r,0).toFixed(2)).join(' ')+' hgG at 9: '+H.hgG(9,0).toFixed(2));
 return o.join('\n')}
