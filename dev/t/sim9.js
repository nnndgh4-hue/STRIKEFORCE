async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();const me=()=>H.hgPlat(M.me);const adv=s=>{for(let i=0;i<s*30;i++)H.hgPost(1/30,me())};
 adv(19);H.P.prot=1e6;
 adv(60);o.push('t=1min armed='+M.bots.filter(b=>b.wep).length+' shield='+M.bots.filter(b=>b.shield).length+' alive='+H.hgLeft()+' gi='+M.gi.length);
 adv(240);o.push('t=5min armed='+M.bots.filter(b=>b.wep).length+' alive='+H.hgLeft()+' sev='+M.sevN+' dec='+M.dec.length+' fallen='+(M.fallen||[]).length+' gi='+M.gi.length+' bp='+(M.bp||[]).length);
 const dead=M.bots.filter(b=>b.dead);o.push('dead '+dead.map(b=>b.name+':'+b.kind+(b.wep?'/'+b.wep:'')).join(', '));
 const u=M.bots.filter(b=>!b.dead&&!b.wep).length;o.push('alive unarmed '+u);
 // punch
 H.hgSelect(-1);const t=M.bots.find(b=>!b.dead);t.x=H.P.x+0;t.z=H.P.z-1.4;t.shield=0;t.dodge=0;M.hz=null;H.P.yaw=0;const hp0=t.hp;M.cool=0;H.HGM.atkIt=null;
 H.hgSelect(-1);H.HGM.sel=-1;mb=window.__mb;return o.join('\n')}
