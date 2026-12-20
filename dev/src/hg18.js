/* ---- online: everyone sees the bots talk, talking to bots works for every player, faces for all, no stray bodies ---- */
function hgSaySend(b,txt,f){if(!(HGM.net&&HGN.mode==='host')||b.human||b.slot==null)return;hgSend({t:'hg',a:'say',s:b.slot,x:String(txt).slice(0,90),f:f?1:0})}
function hgSayRecv(m){if(m.s<0||m.s==null){hgChatLog('',String(m.x||''),1);return}
 const b=HGM.bots.find(x=>x.slot===m.s);if(!b||b.dead)return;const txt=String(m.x||'').slice(0,90),d=Math.hypot(b.x-P.x,b.z-P.z),sp=HGM.spec&&HGM.spec.on&&HGM.spec.b===b;
 if(d<60||sp||m.f){if(d<45||sp||m.f)hgBubble(b,txt);hgChatLog(b.name,txt)}}
function hgRemoteReply(b,t){const sa=b.allyP,sp=HGM.packP;let r;try{r=hgReply(b,t)}finally{b.allyP=sa;HGM.packP=sp}
 if(/^(DEAL\.|ALLIES, THEN|FINE — FOR NOW)/.test(r))r=pick(['I WORK ALONE.','NOT TRUSTING ANYONE OUT HERE.']);return r}
function hgTalkRemote(m){const b0=HGM.bots.find(b=>b.human===m.f&&!b.dead);if(!b0)return;const t=String(m.txt||'').toLowerCase().slice(0,120);
 const near=HGM.bots.filter(b=>!b.dead&&!b.human&&Math.hypot(b.x-b0.x,b.z-b0.z)<45).sort((a,b)=>Math.hypot(a.x-b0.x,a.z-b0.z)-Math.hypot(b.x-b0.x,b.z-b0.z));
 if(!near.length){hgSend({t:'hg',a:'say',s:-1,x:'NOBODY IS CLOSE ENOUGH TO HEAR YOU',to:m.f});return}
 const named=near.find(b=>t.includes(b.name.toLowerCase())),who=named?[named]:near.slice(0,2);
 who.forEach((b,i)=>setTimeout(()=>{if(!b.dead)hgBotSay(b,'x',hgRemoteReply(b,t),true)},600+i*1200+Math.random()*700))}
{const _h=hgHostMsg;hgHostMsg=function(m){if(m.a==='talk'){hgTalkRemote(m);return}return _h(m)}}
{const _c=HGM.onChat;HGM.onChat=function(t){if(HGM.guest&&HGM.net&&!HGM.view)hgSend({t:'hg',a:'talk',txt:String(t).slice(0,120)});return _c&&_c.apply(this,arguments)}}
/* normal servers: a remote player only leaves a body if we actually saw them alive and then dead; the body fades after 20 s */
{const _d=mpDie;mpDie=function(p){if(!p.rag){if(!p.wasAl)return;p.wasAl=0;p.ragT=performance.now()}return _d(p)}}
{const _t=mpTick;mpTick=function(dt){try{if(MP.on)for(const id in MP.pl){const p=MP.pl[id];if(p.al&&p.init)p.wasAl=1}}catch(e){}
 _t(dt);try{if(MP.on){const now=performance.now();for(const id in MP.pl){const p=MP.pl[id];if(p.rag&&p.ragT&&now-p.ragT>20000){p.g.visible=false}}}}catch(e){}}}
