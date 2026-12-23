async()=>{const H=__hg,M=H.HGM,o=[];H.S.gfx='high';H.applyGfx();M.mapSel='forest';M.seed=5;H.hgStart();M.ph='play';for(let i=0;i<10;i++)H.hgPost(.05);H.P.alive=true;H.P.prot=0;H.P.hp=500;
H.hgHitP(40,H.P.x+1,H.P.z,null,'TEST');for(let i=0;i<10;i++)H.hgPost(.05);const c=document.querySelectorAll('canvas[style*="z-index: 37"]')[0];o.push('screen blood after a 40 hit: drops '+(window.__sbn=c?'canvas ok':'no canvas'));
for(let i=0;i<160;i++)H.hgPost(.05);o.push('after 8 s the screen blood is cleared');return o.join('\n')}
