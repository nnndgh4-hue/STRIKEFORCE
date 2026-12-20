// ===== hg36: spoken voices for bot lines (speechSynthesis), distance-based volume =====
const HGVO={on:true,act:0,vs:null,btn:null};
try{HGVO.on=localStorage.getItem('hgvoice')!=='0'}catch(e){}
function hgVoHash(s){let h=7;for(s=String(s);s.length&&0;);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function hgVoList(){try{if(!window.speechSynthesis)return[];const v=speechSynthesis.getVoices()||[];const en=v.filter(x=>/^en/i.test(x.lang));return en.length?en:v}catch(e){return[]}}
function hgVoSpeak(b,txt){
 if(!HGVO.on||!window.speechSynthesis||!window.SpeechSynthesisUtterance||b.human||b.dead)return;
 if(!(HGM.on&&HGM.ph==='play'))return;
 const cp=(typeof cam!=='undefined'&&cam.position)?cam.position:P,d=Math.hypot(b.x-cp.x,b.z-cp.z),R=45;
 if(d>=R)return;
 const vol=Math.pow(1-d/R,1.6);if(vol<.04)return;
 if(HGVO.act>=2)return;
 const h=hgVoHash(b.name||'x'),vs=hgVoList(),u=new SpeechSynthesisUtterance(String(txt).slice(0,120));
 if(vs.length)u.voice=vs[h%vs.length];
 const hurt=(b.hp!=null&&b.hp<150);
 u.pitch=Math.max(.5,Math.min(1.8,.7+((h>>3)%100)/100*.9));
 u.rate=Math.max(.8,Math.min(1.35,.92+((h>>9)%100)/100*.35+(hurt?.08:0)));
 u.volume=Math.min(1,vol);
 HGVO.act++;let done=0;const fin=()=>{if(!done){done=1;HGVO.act=Math.max(0,HGVO.act-1)}};
 u.onend=fin;u.onerror=fin;setTimeout(fin,6000);
 try{speechSynthesis.speak(u)}catch(e){fin()}
}
{const _b=hgBubble;hgBubble=function(b,txt){_b(b,txt);try{hgVoSpeak(b,txt)}catch(e){}}}
function hgVoSet(on){HGVO.on=!!on;try{localStorage.setItem('hgvoice',on?'1':'0')}catch(e){}if(!on){try{speechSynthesis.cancel()}catch(e){}HGVO.act=0}if(HGVO.btn)HGVO.btn.textContent=on?'🔊 VOICES: ON (V)':'🔇 VOICES: OFF (V)'}
(function(){const b=document.createElement('div');b.id='hgvob';document.body.appendChild(b);HGVO.btn=b;
 const st=document.createElement('style');st.textContent='#hgvob{position:fixed;right:10px;top:92px;z-index:44;display:none;padding:7px 11px;border-radius:9px;background:#10141ce8;border:1.5px solid #f2d98a;color:#f2d98a;font:900 11px Inter,sans-serif;letter-spacing:.08em;cursor:pointer;user-select:none;touch-action:manipulation}';document.head.appendChild(st);
 b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hgVoSet(!HGVO.on)});hgVoSet(HGVO.on);
 addEventListener('keydown',e=>{if(HGM.typing)return;if((e.key==='v'||e.key==='V')&&!e.ctrlKey&&!e.metaKey&&HGM.on&&HGM.ph==='play'&&b.style.display==='block')hgVoSet(!HGVO.on)});
 try{if(window.speechSynthesis)speechSynthesis.getVoices()}catch(e){}})();
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{const ib=document.getElementById('hginvb'),show=ib&&ib.style.display==='block';HGVO.btn.style.display=show?'block':'none';if(show){HGVO.btn.style.top=ib.style.top;HGVO.btn.style.right=(10+ib.offsetWidth+8)+'px'}}catch(e){}}}
{const _c=hgS2Clear;hgS2Clear=function(){_c.apply(this,arguments);try{speechSynthesis.cancel();HGVO.act=0}catch(e){}}}
