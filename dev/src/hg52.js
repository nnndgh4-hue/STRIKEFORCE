/* ===== Hunger Games water: no standing on the surface, real swimming, underwater view ===== */
/* the ground under you follows the lake bed (colliders still count, but the old zero floor does not) */
{const _g=groundAt;groundAt=function(x,z,f,r){const v=_g(x,z,f,r);if(!HGM.on||!HGM.map||HGM.q)return v;if(v>0)return v;const g=hgG(x,z);return g<0&&hgDepth(x,z)>.01?g:v}}
/* swimming: the same feel as the main game's water: deep water holds you up with your head out, Space strokes up, crouch dives */
function hgSwimPhys(dt){if(!P.alive)return;const wy=hgWaterY(P.x,P.z);HGM.swim=0;if(wy==null)return;const fd=wy-P.y;if(fd<=.15)return;
 if(fd>=1.25){HGM.swim=1;const k=Math.exp(-4.5*dt);P.vy+=22*dt;
  if(P.crouch>.55){P.vy-=9*dt;P.vy=Math.max(P.vy*Math.exp(-1.8*dt),-3.2)}
  else{const up=keys.Space||(typeof TJ!=='undefined'&&TJ.jump);const tgt=up?wy-.45:wy-1.3;P.vy+=(tgt-P.y)*14*dt;P.vy*=k;P.vy=Math.max(-3.2,Math.min(4.2,P.vy))}
  P.ground=false}
 else if(P.vy<0)P.vy*=Math.exp(-2.4*dt)}
if(window.WTRP){const _ph=WTRP.phys,_sp=WTRP.sp;WTRP.phys=function(dt){if(HGM.on&&HGM.map&&!HGM.q){hgSwimPhys(dt);return}return _ph.call(WTRP,dt)};
 WTRP.sp=function(){if(HGM.on&&HGM.map&&!HGM.q&&state==='play'){const wy=hgWaterY(P.x,P.z);if(wy==null)return 1;const fd=wy-P.y;if(fd<=.2)return 1;return fd>=1.25?(keys.ShiftLeft?.6:.5):1-.38*Math.min(1,(fd-.2)/1)}return _sp.call(WTRP)}}
/* bots float in deep water too: head and shoulders out, body under */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(!HGM.on||!HGM.map||HGM.q)return;for(const b of HGM.bots){if(b.dead)continue;const wy=hgWaterY(b.x,b.z);b.swim=0;if(wy==null)continue;if(wy-b.y>1.3){b.y=wy-1.3;b.swim=1;if(b.g)b.g.position.y=b.y}}
 /* looking from under the water: blue-green murk */
 const cy=cam.position.y,wy=hgWaterY(cam.position.x,cam.position.z),under=wy!=null&&cy<wy-.02;hgUW.style.opacity=under?1:0;if(under!==HGM.uw){HGM.uw=under;if(under)try{snd(180,.25,'sine',.06)}catch(e){}}}catch(e){if(!HGM.swErr){HGM.swErr=1;console.error('swim',e)}}}}
const hgUW=document.createElement('div');hgUW.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:6;opacity:0;transition:opacity .12s;background:radial-gradient(ellipse at 50% 30%,rgba(40,110,105,.38),rgba(8,40,44,.82));mix-blend-mode:normal';document.body.appendChild(hgUW);
/* swimming feel: stroke sounds, a gentle bob, bots paddle with their arms */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(!HGM.on||!HGM.map||HGM.q)return;const t=performance.now()*.001;
 if(HGM.swim&&P.alive){const mv=Math.hypot(P.vx||0,P.vz||0)>.5||keys.KeyW||keys.KeyS||keys.KeyA||keys.KeyD||(typeof TJ!=='undefined'&&(Math.abs(TJ.x)>.2||Math.abs(TJ.y)>.2));HGM.swT=(HGM.swT||0)-dt;
  if(mv&&HGM.swT<=0){HGM.swT=.62+Math.random()*.12;try{hgNoise(.35,900+Math.random()*300,.7,.14);setTimeout(()=>hgNoise(.25,1600,.9,.07),140)}catch(e){}const wy=hgWaterY(P.x,P.z);if(wy!=null&&typeof hgSpr==='function'){const f=hgFwd();for(let i=0;i<6;i++)hgSpr(P.x+f[0]*.6+(Math.random()-.5)*.7,wy+.05,P.z+f[1]*.6+(Math.random()-.5)*.7,(Math.random()-.5)*1.2,1.2+Math.random()*1.4,(Math.random()-.5)*1.2,.7,.05+Math.random()*.05,[.85,.92,.95],1)}}}
 for(const b of HGM.bots){if(b.dead||!b.g)continue;if(b.swim){b.swP=(b.swP||0)+dt*5.2;const s=Math.sin(b.swP);b.g.position.y=b.y+Math.sin(b.swP*2)*.04;['aL','aR'].forEach((k,i)=>{const a=b[k];if(a){a.rotation.x=-1.6+Math.sin(b.swP+i*Math.PI)*1.3;a.rotation.z=(i?-1:1)*.35}});b.wasSw=1}
  else if(b.wasSw){b.wasSw=0;['aL','aR'].forEach(k=>{const a=b[k];if(a){a.rotation.x=0;a.rotation.z=0}})}}}catch(e){if(!HGM.sw2){HGM.sw2=1;console.error('swim2',e)}}}}
