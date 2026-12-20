/* =====================================================================
   THE VOLCANO · admin eruption: lava bombs that kill on impact, a lava flow, burning forest, people on fire
   ===================================================================== */
const HGV={T:100,fx:null};
function hgRngS(seed){let a=seed>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hgPS(N,size,add,op){const pos=new Float32Array(N*3).fill(-9999),col=new Float32Array(N*3),vel=new Float32Array(N*3),life=new Float32Array(N),mx=new Float32Array(N),c0=new Float32Array(N*3),g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
 const pm=new THREE.PointsMaterial({size,vertexColors:true,transparent:true,opacity:op||1,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,fog:false});pm.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\n gl_PointSize=min(gl_PointSize,40.0);')};pm.customProgramCacheKey=()=>'hgvolpts';const P=new THREE.Points(g,pm);P.frustumCulled=false;sc.add(P);let h=0;
 return{P,N,emit(x,y,z,vx,vy,vz,l,r,gg,b){const i=h;h=(h+1)%N;pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;vel[i*3]=vx;vel[i*3+1]=vy;vel[i*3+2]=vz;life[i]=mx[i]=l;c0[i*3]=r;c0[i*3+1]=gg;c0[i*3+2]=b},
  step(dt,gr){for(let i=0;i<N;i++){if(life[i]<=0)continue;life[i]-=dt;if(life[i]<=0){pos[i*3+1]=-9999;col[i*3]=col[i*3+1]=col[i*3+2]=0;continue}vel[i*3+1]+=gr*dt;pos[i*3]+=vel[i*3]*dt;pos[i*3+1]+=vel[i*3+1]*dt;pos[i*3+2]+=vel[i*3+2]*dt;const k=life[i]/mx[i];col[i*3]=c0[i*3]*k;col[i*3+1]=c0[i*3+1]*k;col[i*3+2]=c0[i*3+2]*k}
   g.attributes.position.needsUpdate=true;g.attributes.color.needsUpdate=true},clear(){life.fill(0);pos.fill(-9999);col.fill(0);g.attributes.position.needsUpdate=true;g.attributes.color.needsUpdate=true}}}
function hgVolInit(){if(HGV.fx)return;const F={fire:hgPS(2600,3.2,true),smoke:hgPS(900,9,false,.38),
  mets:[],rings:[],warn:[]};
 for(let i=0;i<26;i++){const gr=new THREE.Group(),a=new THREE.Mesh(new THREE.SphereGeometry(1.4,10,8),new THREE.MeshBasicMaterial({color:0xffa040,fog:false})),b=new THREE.Mesh(new THREE.SphereGeometry(2.6,10,8),new THREE.MeshBasicMaterial({color:0xff5a10,transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));gr.add(a,b);gr.visible=false;sc.add(gr);F.mets.push(gr)}
 for(let i=0;i<12;i++){const r=new THREE.Mesh(new THREE.RingGeometry(.9,1.15,32),new THREE.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.7,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));r.rotation.x=-Math.PI/2;r.visible=false;sc.add(r);F.rings.push(r)}
 for(let i=0;i<26;i++){const r=new THREE.Mesh(new THREE.RingGeometry(4.2,4.9,32),new THREE.MeshBasicMaterial({color:0xff3a10,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false,fog:false}));r.rotation.x=-Math.PI/2;r.visible=false;sc.add(r);F.warn.push(r)}
 /* the lava flow: a polar sheet that grows downhill from the crater */
 const RN=44,SG=128,RM=215,pos=new Float32Array((RN+1)*SG*3).fill(-60),col=new Float32Array((RN+1)*SG*3),idx=[];
 for(let k=0;k<RN;k++)for(let a=0;a<SG;a++){const i0=k*SG+a,i1=k*SG+(a+1)%SG,i2=(k+1)*SG+a,i3=(k+1)*SG+(a+1)%SG;idx.push(i0,i2,i1,i1,i2,i3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(idx);
 const lm=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,fog:false}));lm.frustumCulled=false;lm.visible=false;sc.add(lm);F.lava={m:lm,pos,col,RN,SG,RM};
 const ov=hgDiv('hgburn');ov.style.cssText='position:fixed;inset:0;z-index:55;pointer-events:none;display:none;background:radial-gradient(ellipse at center,rgba(255,80,0,0) 35%,rgba(255,60,0,.55) 100%)';F.ov=ov;HGV.fx=F}
function hgVolErupt(seed){if(!(HGM.on&&HGM.q&&HGM.ph==='play'))return false;if(HGM.vol&&HGM.vol.on&&!HGM.vol.done)return false;hgVolInit();const rng=hgRngS(seed),V=HGQ,mets=[];
 for(let k=0;k<150;k++){let x,z,n=0;do{const r=50+Math.pow(rng(),.8)*300,a=rng()*6.2832;x=V.VX+Math.cos(a)*r;z=V.VZ+Math.sin(a)*r;n++}while((x>25||Math.abs(z)>HGR-6||x<-HGR+6)&&n<8);if(x>25)x=-rng()*200;x=Math.max(-HGR+6,Math.min(HGR-6,x));z=Math.max(-HGR+6,Math.min(HGR-6,z));
  mets.push({t0:5+k*.62+rng()*.5,fl:3.2+rng()*2.6,x,z,y:hgG(x,z),done:0,landed:0})}
 const burn=HGM.treeRaw.map(t=>({x:t.x,z:t.z,d:Math.hypot(t.x-V.VX,t.z-V.VZ)})).filter(t=>t.d>V.CR&&t.d<225).map(t=>{t.ig=10+(t.d-V.CR)*.28;return t});
 HGM.vol={on:1,t:0,seed,mets,burn,patches:[],lt:0,rumT:0,burnN:0,fleeT:0,ringI:0};HGV.fx.lava.m.visible=true;
 toast('THE VOLCANO IS ERUPTING!');try{ctfBanner('THE VOLCANO ERUPTS','#ff8a3a',3500)}catch(e){}return true}
function hgVolAdmin(){if(!HGM.q){toast('THE VOLCANO IS ONLY ON THE QUARTER QUELL');return}if(!(HGM.on&&HGM.ph==='play')){toast('WAIT FOR THE GAMES TO BEGIN');return}if(HGM.vol&&HGM.vol.on&&!HGM.vol.done){toast('THE VOLCANO IS ALREADY ERUPTING');return}
 const seed=(Math.random()*2147483647)|0;if(HGM.net)hgSend({t:'hg',a:'vol',seed});hgVolErupt(seed)}
(function(){const d=document.createElement('div');d.textContent='🌋 ERUPT VOLCANO';d.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();hgVolAdmin()});hgAP.appendChild(d)})();
{const _o=hgOnlineMsg;hgOnlineMsg=function(m,spec){if(m&&m.t==='hg'&&m.a==='vol'){if(HGN.mode==='host'&&m.f)hgSend({t:'hg',a:'vol',seed:m.seed});hgVolErupt(m.seed|0);return}return _o(m,spec)}}
{const _h=hgHostMsg;hgHostMsg=function(m){if(m.a==='vol'){hgSend({t:'hg',a:'vol',seed:m.seed});hgVolErupt(m.seed|0);return}return _h(m)}}
/* lava reach: it spreads unevenly and stays lethal once it has come */
/* lava only runs downhill: along every direction it stops where the ground starts to climb again */
let hgLvC=null;function hgLavaCap(a){const N=360;if(!hgLvC||hgLvC.v!==HGM.vol){const V=HGQ,raw=new Float32Array(N),c=new Float32Array(N);for(let i=0;i<N;i++){const an=i/N*6.2832,cx=Math.cos(an),cz=Math.sin(an);let pk=-1e9,pr=0;for(let r=2;r<=V.CR*1.7;r+=1){const h=hgH(V.VX+cx*r,V.VZ+cz*r);if(h>pk){pk=h;pr=r}}let mn=pk,ft=0,R=230;for(let r=pr+1;r<230;r+=1){const h=hgH(V.VX+cx*r,V.VZ+cz*r);if(h<mn){mn=h;ft=0}else{if(!ft&&h>mn+1)ft=r;if(h<mn+1)ft=0;if(h>mn+5){R=ft||r;break}}}raw[i]=R}for(let i=0;i<N;i++){let m=1e9;for(let k=-2;k<=2;k++)m=Math.min(m,raw[(i+k+N)%N]);c[i]=m}hgLvC={v:HGM.vol,c}}const f=((a/6.2832%1+1)%1)*N,i=Math.floor(f)%N,k=f-Math.floor(f);return hgLvC.c[i]*(1-k)+hgLvC.c[(i+1)%N]*k}
function hgLavaR(t,a){return Math.min(hgLavaR0(t,a),hgLavaCap(a))}
function hgLavaR0(t,a){const vt=Math.max(0,Math.min(200,(t-6)*2.6));return vt*(.72+.28*(.5+.5*Math.sin(a*3+1.3)*Math.cos(a*2+.4)))}
/* the deadly part is exactly the lava you see: the point is looked up in the drawn sheet itself */
function hgLavaY(x,z){const v=HGM.vol,F=HGV.fx;if(!v||!F||!v.drawn)return -1e9;const L=F.lava,p=L.pos,SG=L.SG,dx=x-HGQ.VX,dz=z-HGQ.VZ,r=Math.hypot(dx,dz);if(r>L.RM+1)return -1e9;const a=((Math.atan2(dz,dx)/6.2832%1+1)%1)*SG,A=Math.floor(a)%SG,B=(A+1)%SG,k=Math.floor(r/L.RM*L.RN);let best=-1e9;
 const tri=(i,j,q)=>{const ax=p[i],az=p[i+2],bx=p[j],bz=p[j+2],cx=p[q],cz=p[q+2],D=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(Math.abs(D)<1e-5)return;const u=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/D,w=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/D,t=1-u-w;if(u<-1e-4||w<-1e-4||t<-1e-4)return;best=Math.max(best,u*p[i+1]+w*p[j+1]+t*p[q+1])};
 for(let n=Math.max(0,k-1);n<=Math.min(L.RN-1,k+1);n++){const i0=(n*SG+A)*3,i1=(n*SG+B)*3,i2=((n+1)*SG+A)*3,i3=((n+1)*SG+B)*3;tri(i0,i2,i1);tri(i1,i2,i3)}return best}
function hgOnLava(x,z,y){if(!HGM.vol)return false;const l=hgLavaY(x,z);return l>-1e8&&(y==null?hgH(x,z):y)<l+.05}
function hgVolLavaMesh(){const v=HGM.vol,L=HGV.fx.lava,n=(L.RN+1)*L.SG;if(L.hv!==v){L.hv=v;L.hc=new Float32Array(n);for(let k=0;k<=L.RN;k++)for(let a=0;a<L.SG;a++){const r=k/L.RN*L.RM,g=a/L.SG*6.2832;L.hc[k*L.SG+a]=hgH(HGQ.VX+Math.cos(g)*r,HGQ.VZ+Math.sin(g)*r)}}v.drawn=1;const cl=1-.55*Math.min(1,Math.max(0,(v.t-(HGV.T+25))/40));
 for(let a=0;a<L.SG;a++){const ang=a/L.SG*6.2832,Ra=hgLavaR(v.t,ang),cx=Math.cos(ang),cz=Math.sin(ang),on=Ra>6,eh=on?hgH(HGQ.VX+cx*Ra,HGQ.VZ+cz*Ra)+.04:-60;for(let k=0;k<=L.RN;k++){const i=(k*L.SG+a)*3,r=k/L.RN*L.RM,e=!on||r>Ra,R=on?Math.min(r,Ra):0;L.pos[i]=HGQ.VX+cx*R;L.pos[i+2]=HGQ.VZ+cz*R;L.pos[i+1]=e?eh:L.hc[k*L.SG+a]+.1+.8*Math.min(1,(Ra-r)/4);const q=on?Math.max(0,Math.min(1,1-(Ra-R)/32)):0;L.col[i]=(.55+.45*q)*cl;L.col[i+1]=(.1+.5*q*q)*cl;L.col[i+2]=(.02+.06*q)*cl}}
 L.m.geometry.attributes.position.needsUpdate=true;L.m.geometry.attributes.color.needsUpdate=true}
function hgVolKillMe(why){if(!P.alive)return;HGM.cod=why;P.hp=0;hgFall()}
function hgVolStep(dt){const v=HGM.vol;if(!(v&&v.on))return;const F=HGV.fx,rnd=Math.random,t=v.t+=dt,V=HGQ,auth=!HGM.guest&&!HGM.view;
 v.rumT-=dt;if(v.rumT<=0){v.rumT=.45;try{HGSND.rumble()}catch(e){}}
 /* the crater: lava fountain and a column of smoke */
 if(t>2&&t<HGV.T+20){const cy=hgHQ(V.VX,V.VZ)+1,str=t<HGV.T?1:Math.max(0,1-(t-HGV.T)/20);for(let i=0;i<Math.ceil(18*str);i++){const a=rnd()*6.283,s=rnd()*14;F.fire.emit(V.VX+Math.cos(a)*s*.4,cy,V.VZ+Math.sin(a)*s*.4,Math.cos(a)*s,45+rnd()*45,Math.sin(a)*s,3.2+rnd()*1.4,1,.45+rnd()*.4,.08)}
  for(let i=0;i<Math.ceil(4*str);i++){const a=rnd()*6.283,s=rnd()*10;F.smoke.emit(V.VX+Math.cos(a)*4,cy+10,V.VZ+Math.sin(a)*4,Math.cos(a)*s,16+rnd()*14,Math.sin(a)*s,8,.22,.2,.2)}}
 /* lava bombs */
 let mi=0;for(const m of v.mets){const u=(t-m.t0)/m.fl;if(u<0||m.landed)continue;
  if(u>=1){m.landed=1;/* impact */
   const x=m.x,z=m.z,y=m.y;for(let i=0;i<46;i++){const a=rnd()*6.283,s=4+rnd()*12;F.fire.emit(x,y+.5,z,Math.cos(a)*s,6+rnd()*14,Math.sin(a)*s,1.3+rnd()*.9,1,.5+rnd()*.4,.1)}
   for(let i=0;i<8;i++)F.smoke.emit(x+(rnd()-.5)*3,y+1,z+(rnd()-.5)*3,(rnd()-.5)*3,4+rnd()*4,(rnd()-.5)*3,4,.2,.2,.2);
   const rg=F.rings[v.ringI++%F.rings.length];rg.userData={x,y:y+.4,z,t:0};rg.visible=true;
   v.patches.push({x,z,y,t:t,until:t+26});
   const d=Math.hypot(P.x-x,P.z-z);if(d<120){try{snd(70,.45,'sawtooth',Math.max(.05,.35*(1-d/120)))}catch(e){}}
   if(P.alive&&d<4.8&&Math.abs(P.y-y)<6)hgVolKillMe('KILLED BY A LAVA BOMB');
   if(auth)for(const b of HGM.bots){if(b.dead||b.human)continue;const dx=b.x-x,dz=b.z-z;if(Math.hypot(dx,dz)<4.8&&Math.abs(b.y-y)<6)hgHurtBot(b,99999,dx,dz,'lava bomb')}
   continue}
  const sx=V.VX,sz=V.VZ,sy=hgHQ(V.VX,V.VZ)+8,e=u,X=sx+(m.x-sx)*e,Z=sz+(m.z-sz)*e,apex=70+Math.hypot(m.x-sx,m.z-sz)*.3,Y=sy+(m.y-sy)*e+4*apex*e*(1-e);
  const g=F.mets[mi%F.mets.length];g.visible=true;g.position.set(X,Y,Z);mi++;F.fire.emit(X,Y,Z,(rnd()-.5)*2,(rnd()-.5)*2,(rnd()-.5)*2,.9,1,.5,.1);F.fire.emit(X,Y,Z,(rnd()-.5)*2,(rnd()-.5)*2,(rnd()-.5)*2,.9,1,.4,.05);
  if(1-u<.45||m.fl*(1-u)<2){let w=F.warn.find(q=>q.userData.m===m);if(!w){w=F.warn.find(q=>!q.visible);if(w){w.userData={m};w.visible=true;w.position.set(m.x,m.y+.35,m.z)}}if(w)w.material.opacity=.25+.3*Math.abs(Math.sin(t*10))}}
 for(let i=mi;i<F.mets.length;i++)F.mets[i].visible=false;
 for(const w of F.warn){if(w.visible&&w.userData.m&&w.userData.m.landed){w.visible=false;w.userData={}}}
 for(const r of F.rings){if(!r.visible)continue;const u=r.userData;u.t+=dt;const s=1+u.t*16;r.position.set(u.x,u.y,u.z);r.scale.set(s,s,s);r.material.opacity=Math.max(0,.8-u.t*1.4);if(u.t>.6)r.visible=false}
 /* burning ground, burning forest */
 v.patches=v.patches.filter(p=>p.until>t);for(const p of v.patches){if(rnd()<.6)F.fire.emit(p.x+(rnd()-.5)*5,p.y+.3,p.z+(rnd()-.5)*5,0,3+rnd()*4,0,1.1,1,.4+rnd()*.3,.05)}
 let bn=0;for(const b of v.burn){if(t<b.ig)continue;bn++}v.burnN=t<200?bn:0;bn=v.burnN;if(t>=HGV.T+25&&!v.done){v.done=1;toast('THE ERUPTION HAS ENDED — THE LAVA STAYS DEADLY')}
 for(let i=0;i<14&&bn>0;i++){const b=v.burn[(rnd()*v.burn.length)|0];if(b&&t>=b.ig){const y=hgH(b.x,b.z);F.fire.emit(b.x+(rnd()-.5),y+1+rnd()*5,b.z+(rnd()-.5),0,3+rnd()*3,0,1.2,1,.35+rnd()*.3,.04);if(rnd()<.3)F.smoke.emit(b.x,y+7,b.z,(rnd()-.5)*2,5,(rnd()-.5)*2,5,.18,.18,.18)}}
 /* the lava flow */
 v.lt-=dt;if(v.lt<=0){v.lt=.25;hgVolLavaMesh()}
 /* people: lava kills, fire hurts */
 const fire=(x,z)=>{for(const p of v.patches)if(Math.hypot(x-p.x,z-p.z)<2.6)return 1;if(t<200)for(let i=0;i<v.burn.length;i+=1){const b=v.burn[i];if(t>=b.ig&&Math.abs(b.x-x)<1.5&&Math.abs(b.z-z)<1.5)return 1}return 0};
 if(P.alive&&HGM.ph==='play'){if(hgOnLava(P.x,P.z,P.y))hgVolKillMe('BURNED IN THE LAVA');else{const wet=hgDepth(P.x,P.z)>.1||hgPond(P.x,P.z,0);if(wet&&P.burn>0){P.burn=0;toast('THE WATER PUT OUT THE FIRE');for(let i=0;i<14;i++)F.smoke.emit(P.x,P.y+.5,P.z,(rnd()-.5)*3,3+rnd()*3,(rnd()-.5)*3,2,.5,.5,.5)}if(!wet&&fire(P.x,P.z))P.burn=5;if(P.burn>0){P.burn-=dt;P.hp-=32*dt;HGM.cod='BURNED ALIVE';if(rnd()<.5)F.fire.emit(P.x,P.y+.4+rnd()*1.2,P.z,0,3,0,.7,1,.45,.05);if(P.hp<=0)hgFall()}}}
 F.ov.style.display=P.alive&&P.burn>0?'block':'none';if(P.burn>0)F.ov.style.opacity=.6+.4*Math.sin(t*20);
 if(auth){v.fleeT-=dt;const tick=v.fleeT<=0;if(tick)v.fleeT=1.4;for(const b of HGM.bots){if(b.dead||b.human)continue;
   if(hgOnLava(b.x,b.z,b.y)){hgHurtBot(b,99999,0,0,'lava');continue}
   const wetb=hgDepth(b.x,b.z)>.1||hgPond(b.x,b.z,0);if(wetb)b.burn=0;if(!wetb&&fire(b.x,b.z))b.burn=5;if(b.burn>0){b.burn-=dt;b.bt=(b.bt||0)-dt;if(b.bt<=0){b.bt=.25;hgHurtBot(b,8,0,0,'fire')}if(hgDepth(b.x,b.z)>.3)b.burn=0;if(rnd()<.35)F.fire.emit(b.x,b.y+.4+rnd()*1.2,b.z,0,3,0,.7,1,.45,.05)}
   if(tick){const dx=b.x-V.VX,dz=b.z-V.VZ,d=Math.hypot(dx,dz);if(d<hgLavaR(t,Math.atan2(dz,dx))+95||d<150&&t<30){const k=140/(d||1),gx=Math.max(-HGR+8,Math.min(HGR-8,b.x+dx*k)),gz=Math.max(-HGR+8,Math.min(HGR-8,b.z+dz*k));b.goal=[gx,gz];b.why='flee';b.gt=30;b.idle=0}}}}
 F.fire.step(dt,-4);F.smoke.step(dt,.6)}
/* sky turns to ash */
{const _e=hgEnv;hgEnv=function(dt){_e(dt);try{const v=HGM.vol;if(v&&v.on){const s=Math.min(1,v.t/18)*Math.max(0,Math.min(1,1-(v.t-(HGV.T+20))/25));sc.background.lerp(HGC.tmp2.setHex(0x5a2a1a),.55*s);sc.fog.color.copy(sc.background);if(isFinite(s))sc.fog.far*=1-.35*s;sun.intensity*=1-.3*s}}catch(e){}}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(HGM.vol&&HGM.vol.on){hgVolStep(dt);if(HGM.vol.t<45&&HGM.ph==='play'){const sh=.07*(1-HGM.vol.t/45);if(isFinite(sh)){cam.position.x+=(Math.random()-.5)*sh;cam.position.y+=(Math.random()-.5)*sh}}}}catch(e){console.error('vol',e)}}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();try{HGM.vol=null;P.burn=0;if(HGV.fx){HGV.fx.fire.clear();HGV.fx.smoke.clear();HGV.fx.lava.m.visible=false;HGV.fx.mets.forEach(m=>m.visible=false);HGV.fx.rings.forEach(m=>m.visible=false);HGV.fx.warn.forEach(m=>{m.visible=false;m.userData={}});HGV.fx.ov.style.display='none'}}catch(e){}}}
{const _c=hgCleanup;hgCleanup=function(){_c();try{HGM.vol=null;if(HGV.fx){HGV.fx.ov.style.display='none';HGV.fx.lava.m.visible=false;HGV.fx.fire.clear();HGV.fx.smoke.clear();HGV.fx.mets.forEach(m=>m.visible=false)}}catch(e){}}}
