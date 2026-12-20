async()=>{const H=__hg,M=H.HGM,N=H.HGN,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;M.net=1;N.mode='host';N.live=1;
 const bs=M.bots.filter(b=>!b.dead);const a=bs[0],b=bs[1],c=bs[2];a.human=11;b.human=22;c.human=33;
 const n0=H.hgLeft();o.push('left at start '+n0);
 H.hgHostMsg({a:'dead',f:11});o.push('after explicit dead msg: '+H.hgLeft()+' a.dead '+a.dead);
 b.pd=[0,0,0,0,300,50,50,1,'',0,0];for(let i=0;i<30;i++)H.hgPost(.1,null);o.push('after pose says dead: '+H.hgLeft()+' b.dead '+b.dead);
 c.pd=[0,0,0,0,0,50,50,0,'',0,0];for(let i=0;i<30;i++)H.hgPost(.1,null);o.push('after hp 0 report: '+H.hgLeft()+' c.dead '+c.dead);
 H.hgHostMsg({a:'left',f:22});o.push('leave after death: '+H.hgLeft());
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
