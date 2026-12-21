async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};step(4);
 out.exp=H.R.toneMapping+' '+H.R.toneMappingExposure+' enc '+H.R.outputEncoding;
 const hm=H.sc.children.filter(o=>o.isHemisphereLight||o.isDirectionalLight||o.isAmbientLight).map(o=>o.type+':'+o.intensity.toFixed(2));out.l=hm.join(' ');
 out.fog=H.sc.fog&&H.sc.fog.near+'-'+H.sc.fog.far+' '+H.sc.fog.color.getHexString();
 out.map=H.curMap;return out}
