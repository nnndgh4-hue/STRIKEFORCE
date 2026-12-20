(()=>{const H=window.__hg,o={};const ids=window.__HGW;
o.ab=[...ids,H.IAX,H.ISC,H.IMA,12].map(i=>H.W[i].n+':'+(H.W[i].ab||'-'));
o.skw=[...ids,H.IAX,H.ISC,H.IMA,12].every(i=>H.SKW.includes(i));
o.skd=[...ids,H.IAX].map(i=>{const id='c1t3w'+i;const d=H.skDef(id);return d?d.n:'none'});
o.cdm=Object.keys(H.CDM).join(',');
try{H.SV.eq.skin=H.SV.eq.skin||{};H.SV.eq.skin[ids[1]]='c1t3w'+ids[1];const g=H.gunModel(ids[1]);o.sk=g.userData.skid}catch(e){o.skerr=String(e)}
return JSON.stringify(o)})()
