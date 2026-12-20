/* ===== Christmas homepage: on for the whole of December, then it turns itself off on 1 January ===== */
(function(){let on=false;try{on=new Date().getMonth()===11}catch(e){}if(!on)return;
 const st=document.createElement('style');st.textContent=`
body.xm #nh .nfeed:after{background:radial-gradient(ellipse at 50% 38%,rgba(90,8,22,.38),rgba(20,8,12,.88) 84%),linear-gradient(rgba(120,10,26,.6),rgba(11,14,16,0) 32%,rgba(10,80,44,.65))!important}
body.xm #nh .nttl h1{text-shadow:0 5px 0 #4a0f16,0 0 46px rgba(255,70,70,.75)!important}
#xmas{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
#xmas .xc{position:absolute;left:0;right:0;height:12px;background:repeating-linear-gradient(-45deg,#fff 0 10px,#d4122e 10px 20px);box-shadow:0 2px 10px rgba(0,0,0,.5)}
#xmas .xc.t{top:0}#xmas .xc.b{bottom:0}
#xmas .xw{position:absolute;left:0;right:0;top:12px;height:46px}
#xmas .xb{position:absolute;top:0;width:11px;height:16px;border-radius:50% 50% 55% 55%;animation:xtw 2.4s ease-in-out infinite}
#xmas .xb:before{content:"";position:absolute;left:3px;top:-5px;width:5px;height:6px;background:#2a2a2a;border-radius:1px}
#xmas .xs{position:absolute;top:-12px;background:#fff;border-radius:50%;opacity:.85;animation:xfall linear infinite}
#xmas .xg{position:absolute;left:0;right:0;bottom:0;height:28%;background:linear-gradient(transparent,rgba(255,255,255,.10))}
#xmas .xt{position:absolute;top:62px;left:50%;transform:translateX(-50%);font:800 12px Inter,"Segoe UI",sans-serif;letter-spacing:.3em;color:#ffe9b8;text-shadow:0 0 12px rgba(255,80,80,.8);white-space:nowrap;opacity:.85}
@keyframes xtw{0%,100%{opacity:1;filter:brightness(1.25)}50%{opacity:.45;filter:brightness(.7)}}
@keyframes xfall{0%{transform:translate(0,-12px)}50%{transform:translate(16px,52vh)}100%{transform:translate(-10px,106vh)}}
@media (prefers-reduced-motion:reduce){#xmas .xb,#xmas .xs{animation:none}}`;
 document.head.appendChild(st);
 const cols=['#ff3b3b','#ffd23f','#3bdc6a','#4aa8ff','#ff8a2a'];
 function mount(){const nh=document.getElementById('nh');if(!nh)return false;if(document.getElementById('xmas'))return true;
  const x=document.createElement('div');x.id='xmas';let h='<div class="xg"></div><div class="xc t"></div><div class="xc b"></div><div class="xw">';
  const n=Math.max(12,Math.min(34,Math.round(innerWidth/48)));for(let i=0;i<n;i++){const l=(i+.5)/n*100,y=Math.sin(i/n*Math.PI*6)*7+10,c=cols[i%cols.length];h+='<i class="xb" style="left:'+l+'%;top:'+y.toFixed(1)+'px;background:'+c+';box-shadow:0 0 14px 3px '+c+';animation-delay:'+((i*.37)%2.4).toFixed(2)+'s"></i>'}
  h+='</div>';const fl=innerWidth<600?36:70;for(let i=0;i<fl;i++){const s=2+Math.random()*4,d=9+Math.random()*10;h+='<i class="xs" style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+s.toFixed(1)+'px;height:'+s.toFixed(1)+'px;animation-duration:'+d.toFixed(1)+'s;animation-delay:-'+(Math.random()*d).toFixed(1)+'s;opacity:'+(.4+Math.random()*.5).toFixed(2)+'"></i>'}
  h+='<div class="xt">🎄 MERRY CHRISTMAS 🎄</div>';x.innerHTML=h;nh.insertBefore(x,nh.firstChild);document.body.classList.add('xm');return true}
 setInterval(()=>{try{mount()}catch(e){}},1500);try{mount()}catch(e){}
})();
