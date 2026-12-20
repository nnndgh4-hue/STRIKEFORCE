async()=>{const H=__hg,M=H.HGM,o=[];H.HGM.mapSel='quell';H.hgStart();
 o.push('hgG river '+H.hgG(188,0).toFixed(2)+' hgHQ '+H.hgHQ(188,0).toFixed(2)+' valley x=150 '+H.hgG(150,0).toFixed(2)+'/'+H.hgHQ(150,0).toFixed(2)+' center '+H.hgG(0,0).toFixed(2)+' plat '+H.hgG(H.hgPlat(5)[0],H.hgPlat(5)[1]).toFixed(2));
 H.HGM.mapSel='forest';H.hgStart();o.push('forest hgG(100,0) '+H.hgG(100,0).toFixed(2));
 H.HGFC.on=1;document.dispatchEvent&&0;return o.join('\n')}
