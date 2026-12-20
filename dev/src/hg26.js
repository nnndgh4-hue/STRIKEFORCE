/* ===== injuries that matter: bleeding, broken leg, broken arm ===== */
const HGINJD=480;/* one game day in seconds */
function hgInj(){return HGM.inj||(HGM.inj={bleed:0,bleedT:0,leg:0,arm:0})}
function hgInjClear(all){const I=hgInj();I.bleed=0;I.bleedT=0;if(all){I.leg=0;I.arm=0}}
{const st=document.createElement('style');st.textContent='#hgs{max-height:calc(100vh - 290px);overflow:hidden}#hgs .inj{margin:2px 0 0;padding:3px 6px;border-radius:5px;background:#2a0c0cd0;border-left:3px solid #e24a4a;font:800 9.5px Inter,sans-serif;letter-spacing:.07em;line-height:1.35;text-shadow:0 1px 3px #000;max-width:100%}#hgs .inj.b{border-left-color:#c23030}#hgs .inj.k{border-left-color:#e0a020;background:#2a2008d0}';document.head.appendChild(st)}
function hgInjHurt(zone,d){if(HGM.ph!=='play'||!P.alive||d<35)return;const I=hgInj();
 if(Math.random()<Math.min(.7,.2+d/260)){const lv=d>=120?2:1;if(lv>I.bleed){I.bleed=lv;I.bleedT=lv===2?85:50;toast('YOU ARE BLEEDING')}else I.bleedT=Math.max(I.bleedT,30)}
 if(zone==='legs'&&d>=70&&Math.random()<.4&&!I.leg){I.leg=HGM.clock+2*HGINJD;toast('YOUR LEG IS BROKEN')}
 else if(zone==='torso'&&d>=100&&Math.random()<.25&&!I.arm){I.arm=HGM.clock+2*HGINJD;toast('YOUR ARM IS BROKEN')}}
{const _h=hgHitP;hgHitP=function(dmg,sx,sz,sy,why){const hp0=P.hp,rel=(sy==null?P.y+1.2:sy)-P.y,zone=rel>1.45?'head':rel<.8?'legs':'torso';const r=_h(dmg,sx,sz,sy,why);try{if(P.hp<hp0&&P.alive)hgInjHurt(zone,hp0-P.hp)}catch(e){}return r}}
{const _f=hgFallDmg;hgFallDmg=function(dt){const hp0=P.hp;_f(dt);try{const d=hp0-P.hp;if(d>=40&&P.alive&&!hgInj().leg&&Math.random()<(d>=100?.85:.4)){hgInj().leg=HGM.clock+2*HGINJD;toast('YOUR LEG IS BROKEN')}}catch(e){}}}
{const _a=hgApply;hgApply=function(s,it){_a(s,it);try{const I=hgInj();if(it===HGIT.medkit){if(I.bleed||I.leg||I.arm)toast('THE MEDKIT FIXED YOUR INJURIES');hgInjClear(true)}else if(it===HGIT.survkit&&I.bleed){hgInjClear(false);toast('YOU STOPPED THE BLEEDING')}}catch(e){}}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();HGM.inj=null}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(HGM.ph!=='play'||!P.alive||HGM.spec&&HGM.spec.on)return;const I=hgInj();
 if(I.bleed>0){P.hp-=(I.bleed===2?1.9:.95)*dt;HGM.cod='YOU BLED OUT';I.bleedT-=dt;I.bd=(I.bd||0)-dt;if(I.bd<=0){I.bd=I.bleed===2?.45:.9;hgBlood(P.x,P.y+.06,P.z,0,0,1)}if(I.bleedT<=0){I.bleed=0;toast('THE BLEEDING HAS STOPPED')}if(P.hp<=0)hgFall()}
 if(I.leg&&HGM.clock>=I.leg){I.leg=0;toast('YOUR LEG HAS HEALED')}if(I.arm&&HGM.clock>=I.arm){I.arm=0;toast('YOUR ARM HAS HEALED')}}catch(e){}}}
/* broken leg: slow, no sprint, no jump */
{const _m=mfUpd;mfUpd=function(){const I=HGM.on&&HGM.map&&HGM.inj;if(!(I&&I.leg&&!(HGM.painT>HGM.clock)&&state==='play'&&HGM.ph==='play'&&P.alive))return _m.apply(this,arguments);
 const x0=P.x,z0=P.z;keys.ShiftLeft=0;keys.ShiftRight=0;keys.Space=0;try{DTS.sp=0}catch(e){}const r=_m.apply(this,arguments);P.x=x0+(P.x-x0)*.55;P.z=z0+(P.z-z0)*.55;return r}}
/* status lines under hunger and thirst */
{const _h=hgHud;hgHud=function(){_h.apply(this,arguments);try{const I=HGM.inj;if(!I||HGM.ph==='rise')return;let s='';const dl=t=>{const d=Math.max(0,(t-HGM.clock)/HGINJD);return d>=1?d.toFixed(1)+' DAYS':Math.ceil(d*24)+' HOURS'};
 if(I.bleed)s+='<div class="inj b">🩸 BLEEDING'+(I.bleed===2?' BADLY':'')+' · BANDAGE OR MEDKIT</div>';
 if(I.leg)s+='<div class="inj k">🦴 BROKEN LEG · HEALS IN '+dl(I.leg)+' OR USE A SPLINT</div>';
 if(I.arm)s+='<div class="inj k">🦴 BROKEN ARM · HEALS IN '+dl(I.arm)+' OR USE A SPLINT</div>';
 if(s)hgS.insertAdjacentHTML('beforeend',s)}catch(e){}}}
