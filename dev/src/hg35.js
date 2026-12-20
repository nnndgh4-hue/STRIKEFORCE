/* ===== online: a player who has died must stop counting as a tribute, even while they are spectating ===== */
/* guest: tell the host explicitly (and keep telling it while dead, in case a message was lost) */
{const _f=hgFall;hgFall=function(){const was=P.alive;_f.apply(this,arguments);try{if(was&&HGM.net&&HGN.mode==='guest')hgSend({t:'hg',a:'dead'})}catch(e){}}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{
  if(HGM.net&&HGN.mode==='guest'&&HGN.live&&!P.alive&&!HGM.view){HGN.dT=(HGN.dT||0)-dt;if(HGN.dT<=0){HGN.dT=3;hgSend({t:'hg',a:'dead'})}}
  /* host: anyone whose last report says dead, or whose health is gone, is out */
  if(HGM.net&&HGN.mode==='host'&&HGM.on){HGN.eT=(HGN.eT||0)-dt;if(HGN.eT<=0){HGN.eT=1;for(const b of HGM.bots){if(b.human&&!b.dead&&b.pd&&(b.pd[7]||b.pd[4]<=0))hgPuppetDie(b)}}}
 }catch(e){console.error('dead',e)}}}
{const _h=hgHostMsg;hgHostMsg=function(m){if(m&&m.a==='dead'){const b=HGM.bots.find(x=>x.human===m.f);if(b&&!b.dead)hgPuppetDie(b);return}return _h.apply(this,arguments)}}
