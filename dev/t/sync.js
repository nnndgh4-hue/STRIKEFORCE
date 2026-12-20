async()=>{const H=__hg,M=H.HGM,o={};await new Promise(r=>H.hgRealLoad(r));for(let i=0;i<200&&!H.HGWR.ok;i++)await new Promise(r=>setTimeout(r,50));
const hs=a=>{let h=0;const s=JSON.stringify(a);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return s.length+':'+h};
for(const g of['low','med','high','low']){for(const m of['forest','quell']){H.S.gfx=g;H.applyGfx();M.mapSel=m;M.seed=777;H.hgStart();o[m+'_'+g+(o[m+'_'+g]?'2':'')]=[hs(M.treeRaw),hs(M.rockRaw||[]),hs(M.bushRaw),hs((M.gi||[]).map(r=>[r.id,r.x,r.z])),hs((M.bush||[]).map(b=>[b.x,b.z,b.poison]))].join(' ')}}return o}
