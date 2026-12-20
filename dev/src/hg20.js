/* ---- no speech bubbles on the dead; real players only show what they actually typed ---- */
{const _b=hgBubble;hgBubble=function(b,txt){if(b.dead)return;return _b(b,txt)}}
function hgChatBubble(who,txt){const nm=String(who||'').toUpperCase(),b=HGM.bots.find(x=>x.human&&!x.dead&&x.name===nm);if(b&&Math.hypot(b.x-P.x,b.z-P.z)<60)hgBubble(b,String(txt||'').slice(0,60))}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{for(const b of HGM.bots){if(!b.bub)continue;if(b.dead){b.g.remove(b.bub);b.bub=null;continue}if(HGM.guest||HGM.view||b.human){b.bubT=(b.bubT||0)-dt;if(b.bubT<=0){b.g.remove(b.bub);b.bub=null}}}}catch(e){}}}
