async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;const b=M.bots.find(x=>!x.dead);
 const fake=()=>({visible:false,userData:{part:'t',lvl:0},geometry:null,material:null});
 b.wm={tf:fake(),tb:fake(),al:fake(),ar:fake(),ll:fake(),lr:fake(),fc:fake()};b.wl={tf:0,tb:0,al:0,ar:0,ll:0,lr:0,fc:0};b.tears=[fake(),fake(),fake()];
 b.hp=500;H.hgBodyLook(b);o.push('full hp visible '+Object.values(b.wm).filter(m=>m.visible).length);
 b.hp=300;H.hgBodyLook(b);o.push('hp300 torso lvl '+b.wl.tf);
 b.hp=100;H.hgBodyLook(b);o.push('hp100 levels '+JSON.stringify(b.wl)+' tears '+b.tears.map(t=>t.visible?1:0).join(''));
 b.hp=0;b.dead=true;H.hgBodyLook(b);o.push('dead '+JSON.stringify(b.wl));
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
