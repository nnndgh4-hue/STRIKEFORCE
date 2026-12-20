async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;const P=H.P;P.prot=0;M.inv=[];M.cap=5;
 const inv=()=>M.inv.map(s=>s.id+(s.d?'('+s.d+')':'')).join(',');
 H.hgAdd('sword');H.hgAdd('shield');H.hgAdd('vest');H.hgAdd('knife');o.push('inv '+inv()+' lh '+M.lh+' armor '+M.armor+' shieldOn '+M.shieldOn);
 H.hgSelect(1);o.push('select shield blocked, sel='+M.sel);H.hgSelect(0);o.push('sel sword '+M.sel);
 H.hgInvMove({t:'h',i:1},{t:'L'});o.push('shield->left: inv '+inv()+' lh '+M.lh+' sel '+M.sel+' shieldOn '+M.shieldOn);
 H.hgInvMove({t:'h',i:1},{t:'A'});o.push('vest->armor: inv '+inv()+' armor '+M.armor+' armH '+M.armH);
 H.hgInvMove({t:'h',i:0},{t:'h',i:1});o.push('swap 0,1: '+inv()+' sel '+M.sel);
 H.hgInvMove({t:'h',i:0},{t:'A'});o.push('sword->armor rejected: '+inv());
 const h0=P.hp;H.hgHitP(100,P.x+3,P.z,P.y+1.2,'t');o.push('hit 100 with vest -> took '+(h0-P.hp).toFixed(1)+' armH '+M.armH.toFixed(1));
 M.armH=10;H.hgHitP(100,P.x+3,P.z,P.y+1.2,'t');o.push('vest after break: armor '+M.armor+' armH '+M.armH+' slotA '+JSON.stringify(H.hgSlGet({t:'A'})));
 M.armor='vest';M.armH=150;H.hgInvDrop({t:'A'});o.push('dropped vest: armor '+M.armor+' ground '+M.gi.length+' arrs '+M.gi[M.gi.length-1].arrs);
 M.mats={stick:9,flint:9,vine:9,moss:9};const rs=H.HGREC.find(r=>r.k==='sack');H.hgCraft(rs);o.push('sack '+JSON.stringify(M.sack));
 H.hgInvMove({t:'h',i:0},{t:'s',i:0});o.push('knife? to sack: inv '+inv()+' sack '+M.sack.map(s=>s&&s.id).join('/'));
 H.hgInvToggle(true);o.push('panel open '+M.invOpen);H.hgInvUI();
 o.push('recipes '+H.HGREC.map(r=>r.k).join(','));
 M.cap=9;H.hgInvUI();o.push('backpack ui ok');
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
