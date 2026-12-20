(()=>{const H=window.__hg,ids=window.__HGW||[];const o={ids,names:ids.map(i=>H.W[i].n)};
try{o.shop=H.SHOPW().filter(i=>ids.includes(i)).length;o.mel=H.MELEE().filter(i=>ids.includes(i)).length;o.gm=ids.map(i=>!!H.GM[i]);o.th=ids.map(i=>String(H.thumb('w',i)).slice(0,22));o.pick=ids.map(i=>H.manPick(H.W[i]))}catch(e){o.err=String(e)}
return JSON.stringify(o)})()
