/* ===== screen look: black lens corners + heavy dark edges + warm glow, like the reference photo. Always drawn on normal maps (the Hunger Games and menus keep a clean picture) ===== */
const SZLN={el:null,k:0};
function szlnMake(){if(SZLN.el)return;const el=document.createElement('div');el.id='szln';el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0;transition:opacity .15s';
 /* the picture stays clear to the edge; the round wide-angle lens cuts the corners off with a hard, slightly soft black rim, like real body-cam footage */
 el.innerHTML='<div style="position:absolute;inset:0;background:radial-gradient(ellipse farthest-corner at 50% 50%,rgba(0,0,0,0) 89%,rgba(10,12,16,.55) 91.5%,rgba(0,0,0,.96) 93%,#000 94%)"></div>';document.body.appendChild(el);SZLN.el=el}
function szlnWant(){try{if(state!=='play'||HGM.on||(window.MAN&&MAN.on)||!(typeof whOn==='function'&&whOn()))return false;return true}catch(e){return false}}
{const _m=mfUpd;mfUpd=function(){_m();try{const w=szlnWant();if(w){szlnMake();if(SZLN.el.style.opacity!=='1')SZLN.el.style.opacity=1}else if(SZLN.el&&SZLN.el.style.opacity!=='0')SZLN.el.style.opacity=0}catch(e){}}}
/* ===== warehouse first-person hands: extra body motion on top of the arm poses (knife swing with the whole shoulder, reload that brings the gun in, breathing, walking sway, sprint lowering) ===== */
const FPX={t:0,sm:0,g0:null};
function fpxSm(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
{const _f=fpUpdate;fpUpdate=function(dt){_f.apply(this,arguments);try{if(!FPW.g||!FPW.g.visible)return;
  /* the old game lowers the gun group during a reload: keep our arms and pistol where they belong while it does */
  {const gp=gun.position;if(!(rel>0)||!FPX.g0)FPX.g0=gp.clone();else{const k0=new THREE.Vector3((FPX.g0.x-.22)*.35,(FPX.g0.y+.22)*.35,(FPX.g0.z+.45)*.35);FPW.g.position.copy(k0.sub(gp).applyQuaternion(gun.quaternion.clone().invert()))}}
  const T=(FPX.t+=dt),ad=1-(ads||0)*.75,sp=Math.min(8,Math.hypot(P.vx||0,P.vz||0));FPX.sm+=(sp-FPX.sm)*Math.min(1,dt*6);
  let px=0,py=0,pz=0,rx=0,ry=0,rz=0;
  /* breathing and small drift */
  py+=Math.sin(T*1.5)*.0014*ad;px+=Math.sin(T*.8)*.0018*ad;rz+=Math.sin(T*.8+1)*.006*ad;rx+=Math.sin(T*1.5)*.004*ad;
  /* walking: hands roll and dip with every step, harder when running */
  const wb=Math.sin(bob||0),wk=Math.min(1,FPX.sm/4)*ad,rn=Math.max(0,Math.min(1,(FPX.sm-4.5)/3))*ad;
  rz+=wb*.016*wk;px+=wb*.006*wk;py+=-Math.abs(wb)*.012*wk;rx+=Math.abs(wb)*.02*wk;
  /* running: gun comes down and across a little */
  py+=-.03*rn;rx+=.1*rn;ry+=.07*rn;pz+=.02*rn;
  if(cur===1){px+=(.22-gun.position.x)*.35*Math.min(1,ads||0); /* aiming: the pistol slides to the exact centre of the screen */
   const rk=FPW.rk;
   if(rk!=null&&rk>=0&&rk<1){/* reload: lower and roll the gun toward the eyes, a small head-up when the mag seats, then snap back */
    const a=Math.sin(Math.min(1,rk*1.1)*Math.PI),seat=rk>.58&&rk<.72?Math.sin((rk-.58)/.14*Math.PI):0,rack=rk>.8&&rk<.95?Math.sin((rk-.8)/.15*Math.PI):0;
    py+=-.035*a;px+=-.03*a;pz+=.03*a;rx+=.12*a-.05*seat;rz+=.3*a;ry+=.1*a;
    pz+=-.025*seat;py+=.012*seat;
    /* racking: gun jerks back toward the chest and forward again */
    pz+=.03*rack;rx+=.06*rack}
   const kick=FPW.rec||0;rx+=kick*.05;pz+=kick*.012;ry+=kick*Math.sin(T*70)*.01}
  else{const DUR=FPW.swK===1?.6:.36;if(FPW.swT<(FPX.lt||0)-.02&&FPW.swT<.06)FPX.v=((FPX.v||0)+1)%3;FPX.lt=FPW.swT;if(FPW.swT<DUR){const t=FPW.swT/DUR;
   if(FPW.swK===0){/* slash: wind the shoulder back, sweep across the body, follow through and recover */
    const s=t<.25?-.4*fpxSm(t/.25):t<.55?-.4+1.4*fpxSm((t-.25)/.3):1-fpxSm((t-.55)/.45),sp2=Math.max(0,s);
    const V=FPX.v||0;if(V===0){ry+=-s*.42;rz+=s*.38;rx+=-Math.abs(s)*.1+sp2*.06;px+=-s*.09;py+=-sp2*.03}
    else if(V===1){/* backhand: starts across the body and sweeps out to the right */ ry+=s*.5;rz+=-s*.3;rx+=-Math.abs(s)*.08;px+=s*.28;py+=-sp2*.03}
    else{/* overhead diagonal: the hand rises and chops down across */ rx+=s*.5-.12*Math.abs(s);ry+=-s*.2;rz+=s*.45;py+=(s<0?-s*.1:-sp2*.12);px+=-s*.05}
    pz+=-sp2*.07+(s<0?-s*.02:0)}
   else{/* stab: pull back, drive the whole arm forward, hold, withdraw */
    const back=t<.3?fpxSm(t/.3):0,thr=t<.3?0:t<.55?fpxSm((t-.3)/.25):t<.75?1:1-fpxSm((t-.75)/.25);
    pz+=back*.05-thr*.14;rx+=back*.12-thr*.1;py+=back*.015+thr*.01;ry+=-thr*.06;px+=thr*.02}}}
  const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ'));FPW.g.quaternion.multiply(q);FPW.g.position.add(new THREE.Vector3(px,py,pz));FPW.g.updateMatrixWorld(true)}catch(e){if(!FPX.er){FPX.er=1;console.log('fpx',e)}}}}
/* ===== lighting: on the warehouse the picture gets a film-like tone curve (bright lamps roll off, shadows keep depth) ===== */
const SZTM={on:0};
{const _m=mfUpd;mfUpd=function(){_m();try{const w=typeof whOn==='function'&&whOn()&&state==='play'&&S.gfx!=='low';if(w&&!SZTM.on){SZTM.on=1;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;sc.traverse(o=>{if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.needsUpdate=true)}})}
 else if(!w&&SZTM.on){SZTM.on=0;R.toneMapping=THREE.NoToneMapping;R.toneMappingExposure=1;sc.traverse(o=>{if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.needsUpdate=true)}})}}catch(e){}}}
/* ===== warehouse: heavier, more realistic blood (more spray, pooling and wall spatter on hits and kills) ===== */
{const _b=blood;blood=function(p,n){const r=_b.apply(this,arguments);try{if(typeof whOn==='function'&&whOn()&&!HGM.on&&!S.noBlood&&typeof sbSpray==='function')sbSpray(p,Math.ceil((n||6)*.8),sbDir())}catch(e){}return r}}
{const _k=killBot;killBot=function(v,by,dir,hs){const r=_k.apply(this,arguments);try{if(typeof whOn==='function'&&whOn()&&!HGM.on&&!S.noBlood&&typeof sbSpray==='function'){const d=dir||sbDir();sbSpray(new THREE.Vector3(v.x,(v.y||0)+(hs?1.6:1.1),v.z),22,d);setTimeout(()=>{try{wallBlood(v.x,v.z,d);splat(v.x,v.z);splat(v.x+d.x*.5,v.z+d.z*.5)}catch(e){}},120)}}catch(e){}return r}}
/* ===== blood shapes: a small ragged impact mass, thin tapering streaks ending in tiny beads, and fine stretched droplets that thin out with distance (no round cartoon blobs) ===== */
sbTex=function(k){const W=128,c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d');x.translate(W/2,W/2);const rr=(a,b)=>a+Math.random()*(b-a);
 const bead=(px,py,r,ang,al)=>{x.save();x.translate(px,py);x.rotate(ang);x.fillStyle='rgba(255,255,255,'+al+')';x.beginPath();x.ellipse(0,0,r*rr(1.2,2),r,0,0,6.2832);x.fill();x.restore()};
 if(k<3){const R=k===0?7:k===1?10:5;/* ragged core: noisy radius */
  x.fillStyle='rgba(255,255,255,.95)';x.beginPath();const ph=[rr(0,6),rr(0,6),rr(0,6)];for(let i=0;i<=40;i++){const a=i/40*6.2832,r=R*(1+.28*Math.sin(a*3+ph[0])+.2*Math.sin(a*7+ph[1])+.14*Math.sin(a*13+ph[2]));i?x.lineTo(Math.cos(a)*r,Math.sin(a)*r):x.moveTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();
  /* a mostly one-sided fan, like a real impact: streaks favour one direction */
  const dir=rr(0,6.2832),n=k===0?16:k===1?22:30;
  for(let i=0;i<n;i++){const a=dir+(Math.random()+Math.random()+Math.random()-1.5)*(k===2?2.6:1.5),len=rr(10,56)*(k===1?1.15:1),w=rr(.6,2.1);x.save();x.rotate(a);x.fillStyle='rgba(255,255,255,'+rr(.6,.95)+')';
   x.beginPath();x.moveTo(R*.5,-w);x.quadraticCurveTo(R+len*.45,-w*.7,R+len,-.15);x.lineTo(R+len,.15);x.quadraticCurveTo(R+len*.45,w*.7,R*.5,w);x.fill();
   if(Math.random()<.75){x.beginPath();x.ellipse(R+len+rr(2,7),0,rr(.9,2)*1.5,rr(.7,1.6),0,0,6.2832);x.fill()}x.restore()}
  for(let i=0;i<60;i++){const a=dir+(Math.random()+Math.random()-1)*2.2,d=Math.pow(Math.random(),.7)*58+R,r=rr(.35,1.3)*(1-d/90);bead(Math.cos(a)*d,Math.sin(a)*d,Math.max(.35,r),a,rr(.35,.9))}}
 else{/* drip: thin run with a heavier bead at the bottom */
  const x0=rr(-4,4);x.fillStyle='rgba(255,255,255,.92)';x.beginPath();x.moveTo(x0-1.6,-50);x.lineTo(x0+1.6,-50);x.lineTo(x0+1.1,rr(10,38));x.lineTo(x0-1.1,rr(10,38));x.fill();
  x.beginPath();x.ellipse(x0,rr(34,50),rr(2.4,3.6),rr(3.5,5.5),0,0,6.2832);x.fill();for(let i=0;i<3;i++){x.fillStyle='rgba(255,255,255,'+rr(.3,.7)+')';x.beginPath();x.arc(x0+rr(-5,5),rr(-48,-34),rr(.6,1.4),0,6.2832);x.fill()}}
 return new THREE.CanvasTexture(c)};
