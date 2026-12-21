async()=>{const H=__hg,M=H.HGM,o=[];const hgM=r=>({m:{color:{getHexString:()=>String(r.id)}}});H.S.gfx='low';H.applyGfx();M.mapSel='forest';M.seed=5;H.hgStart();M.ph='play';const step=s=>{for(let i=0;i<s*20;i++)H.hgPost(.05)};step(1);
M.bots.forEach(q=>{q.x+=500});H.P.alive=true;H.P.x=20;H.P.z=-30;H.P.y=H.hgG(20,-30);
const w=H.hgMuttAdd(26,-30);w.st=1;w.t=0;const g0=M.gi.length;H.hgMuttHurt(w,9999,0,0);const meat=M.gi.slice(g0).filter(r=>r.id==='rmeat');o.push('dead mutt dropped raw meat: '+meat.length);
H.P.hp=300;M.hun=20;H.hgAdd('rmeat',1);const s=M.inv.find(q=>q.id==='rmeat');H.hgApply(s,H.HGIT.rmeat);o.push('ate raw: health 300 -> '+H.P.hp+', hunger 20 -> '+M.hun);
const r=meat[0];H.hgFireMake(r.x+.6,r.z,null,0);const c0=hgM(r).m.color.getHexString();step(3);const c1=hgM(r).m.color.getHexString();step(4);o.push('meat by the fire: colour '+c0+' -> '+c1+' (3s) -> '+hgM(r).m.color.getHexString()+' (7s), item now '+r.id);
const r2=meat[1];r2.x+=40;step(8);o.push('meat far from the fire stays '+r2.id);
H.P.hp=300;M.hun=20;H.hgAdd('cmeat',1);const s2=M.inv.find(q=>q.id==='cmeat');H.hgApply(s2,H.HGIT.cmeat);o.push('ate cooked: health 300 -> '+H.P.hp+', hunger 20 -> '+M.hun);
H.P.hp=10;H.hgAdd('rmeat',1);H.hgApply(M.inv.find(q=>q.id==='rmeat'),H.HGIT.rmeat);o.push('raw meat at 10 health: alive '+H.P.alive+' ('+M.cod+')');
H.hgStart();M.ph='play';step(1);H.P.alive=true;H.P.prot=0;M.mats={stick:20,flint:20,vine:20,moss:20};const rec=H.HGREC.flatMap?null:null;
const R=(window.HGREC_ALL||[]);let ivr=null;for(const x of Object.values(H)){}
return o.join('\n')}
