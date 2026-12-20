async()=>{const H=__hg,M=H.HGM,P=H.P,o=[];M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;P.alive=true;
 const mv=(d,crouch)=>{P.crouch=crouch?1:0;for(let i=0;i<4;i++){P.x+=d;M.stT=0;H.hgPost(.25,M.me)}return 'vis '+M.vis.toFixed(2)+' noise '+M.nz+' ('+(M.vis<.8?'hard':'')+')'};
 o.push('walk '+mv(1.1,0));o.push('crouch-walk '+mv(.5,1));o.push('sprint '+mv(1.9,0));
 return o.join('\n')}
