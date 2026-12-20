async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);const bot=M.bots[3];
 // keys
 H.hgAdd('sword');H.hgAdd('shield');H.hgAdd('bow');o.push('inv='+M.inv.map(s=>s.id)+' arrows='+M.arrows);
 const k=c=>H.hgKeyIn({code:c,preventDefault(){},stopImmediatePropagation(){}});
 k('Digit1');o.push('sel after 1='+M.sel+' hold='+M.hold);k('Digit3');o.push('after 3='+M.hold);k('KeyR');o.push('after R inv='+M.inv.map(s=>s.id)+' ground bow arrs='+(M.gi.find(r=>r.id==='bow')||{}).arrs+' arrows='+M.arrows);
 // pick bow back up
 const r=M.gi.find(r=>r.id==='bow');H.hgAdd('bow',1,false,r.arrs);o.push('bow back arrows='+M.arrows);
 // shield block
 bot.shield=1;bot.yaw=0;bot.x=0;bot.z=60;bot.y=H.hgG(0,60);const h0=bot.hp;
 M.hz={z:'torso',sev:0};H.hgHurtBot(bot,50,0,-1,'t');o.push('shield torso: hp '+h0+'->'+bot.hp);
 M.hz={z:'legs',sev:0};H.hgHurtBot(bot,50,0,-1,'t');o.push('shield legs: hp->'+bot.hp);
 M.hz={z:'head',sev:0};H.hgHurtBot(bot,50,0,-1,'t');o.push('shield head: hp->'+bot.hp);
 M.hz={z:'torso',sev:0};H.hgHurtBot(bot,50,0,1,'t');o.push('shield from behind: hp->'+bot.hp);
 // player shield
 H.P.prot=0;M.hold='shield';H.P.yaw=0;const hp0=H.P.hp;const bl=H.hgHitP(40,H.P.x,H.P.z-5,H.P.y+1.2);o.push('player shield front blocked='+bl+' hp '+hp0+'->'+H.P.hp);const bl2=H.hgHitP(40,H.P.x,H.P.z-5,H.P.y+1.7);o.push('player head hit blocked='+bl2+' hp->'+H.P.hp);H.P.hp=500;M.hold=null;
 // sever head
 const b2=M.bots[5];M.hz={z:'head',sev:1};H.hgHurtBot(b2,30,1,0,'t');o.push('sever head: dead='+b2.dead+' parts='+M.parts.length+' headVisible='+b2.head.visible);
 const b3=M.bots[6];M.hz={z:'legs',sev:1};for(let i=0;i<20&&!b3.sev;i++)H.hgHurtBot(b3,5,1,0,'t');o.push('leg sever: bleed='+b3.bleed+' limp='+b3.limp+' hp='+Math.round(b3.hp));adv(10);o.push('after 10s bleed hp='+Math.round(b3.hp)+' dead='+b3.dead);
 // corpse slides on steep ground
 let best=null;for(let x=-170;x<170;x+=4)for(let z=-170;z<170;z+=4){const s=H.hgSlope(x,z);if(s>.9&&!best&&H.hgG(x,z)<20)best=[x,z,s]}o.push('steep spot '+best);
 if(best){const b4=M.bots[8];b4.x=best[0];b4.z=best[1];b4.y=H.hgG(b4.x,b4.z);const d0=M.dec.length;b4.hp=1;M.hz=null;H.hgHurtBot(b4,50,0,0,'t');const x0=b4.x,z0=b4.z;adv(6);o.push('corpse slid '+Math.hypot(b4.x-x0,b4.z-z0).toFixed(1)+' m, decals +'+(M.dec.length-d0))}
 // decals persist
 const n0=M.dec.length;adv(300);o.push('decals before/after 300s: '+n0+'/'+M.dec.length);
 // fall dmg
 H.P.hp=500;H.P.ground=false;H.P.y=30;H.hgFallDmg(.03);H.P.y=10;H.P.ground=true;H.hgFallDmg(.03);o.push('fall 20m hp='+H.P.hp);H.P.hp=500;H.P.ground=false;H.P.y=5;H.hgFallDmg(.03);H.P.y=3;H.P.ground=true;H.hgFallDmg(.03);o.push('fall 2m hp='+H.P.hp);
 // sponsor
 H.SV.coins=1000;M.spec=null;H.hgSpecOn();const c0=H.SV.coins;H.hgSponsor('medkit',200);o.push('sponsor coins '+c0+'->'+H.SV.coins+' drops='+M.drops.length);
 const tb=M.spec.b;tb.hp=100;for(let i=0;i<30*30&&M.drops.length;i++)H.hgPost(1/30,me());o.push('gift landed, bot hp 100->'+Math.round(tb.hp));
 return o.join('\n')}
