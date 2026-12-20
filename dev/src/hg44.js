/* ===== the fallen: one big blue hologram in the night sky that faces you from anywhere, with the anthem ===== */
/* ---------- who really died ---------- */
{const _f=hgFall;hgFall=function(){const was=P.alive;_f.apply(this,arguments);try{if(was&&HGM.on&&!HGM.view){HGM.fallen=HGM.fallen||[];if(!HGM.fallen.some(f=>f.me))HGM.fallen.push({n:'YOU',dist:hgDistOf(HGM.me),me:1})}}catch(e){console.error('mefall',e)}}}
const hgFnBot=f=>HGM.bots.find(b=>b.name===f.n&&b.dist===f.dist)||HGM.bots.find(b=>b.name===f.n);
function hgReallyDead(f){if(f.me)return !P.alive;const b=hgFnBot(f);return !!(b&&b.dead)}
hgPortrait=(()=>{const _p=hgPortrait;return function(f){const b=f.me?null:hgFnBot(f),me=HGM.me,bs=HGM.bots;if(!b&&!f.me)return null;HGM.me=b?b.slot:me;HGM.bots=[];try{return _p(f)}finally{HGM.me=me;HGM.bots=bs}}})();
/* ---------- the anthem: starts on the drum hit with the title, fades out with the last face ---------- */
const HGAN={raw:null,buf:null,ld:0,src:null,g:null,gone:null};
function hgAnLoad(){if(HGAN.raw||HGAN.ld)return;HGAN.ld=1;try{if(window.HGANTHEM){const s=atob(window.HGANTHEM),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);HGAN.raw=u.buffer;return}fetch('hganthem.mp3?v=1').then(r=>r.ok?r.arrayBuffer():null).then(a=>{HGAN.raw=a;if(!a)HGAN.ld=0}).catch(()=>{HGAN.ld=0})}catch(e){}}
function hgAnReady(){const ac=getAC();if(!ac||HGAN.buf||HGAN.dec||!HGAN.raw)return;HGAN.dec=1;const ok=b=>{HGAN.buf=b;HGAN.dec=0},no=()=>{HGAN.dec=0;HGAN.raw=null};try{const p=ac.decodeAudioData(HGAN.raw.slice(0),ok,no);if(p&&p.catch)p.catch(()=>{})}catch(e){no()}}
function hgAnPlay(){const ac=getAC();if(!ac||!HGAN.buf)return false;hgAnStop(.05);clearTimeout(HGAN.gone);const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=HGAN.buf;s.loop=true;s.loopStart=3;s.loopEnd=Math.min(96,HGAN.buf.duration);g.gain.setValueAtTime(Math.max(.0001,.62*S.vol),t);s.connect(g);g.connect(ac.destination);s.start(t,0);HGAN.src=s;HGAN.g=g;HGAN.at=t;return true}
/* a fade that sounds even to the ear, from whatever point the music has reached */
function hgAnStop(sec){const s=HGAN.src,g=HGAN.g;if(!s)return;HGAN.src=HGAN.g=null;try{const t=AC.currentTime,v=g.gain.value,n=48,c=new Float32Array(n);for(let i=0;i<n;i++)c[i]=v*Math.pow(Math.cos(i/(n-1)*Math.PI/2),2);g.gain.cancelScheduledValues(t);g.gain.setValueCurveAtTime(c,t+.005,sec);s.stop(t+sec+.05)}catch(e){try{s.stop()}catch(_){}}clearTimeout(HGAN.gone);HGAN.gone=setTimeout(()=>{if(!HGAN.src)HGAN.buf=null},20000)}
/* ---------- the hologram ---------- */
const HGHO={g:null,k:0,on:0,a:null};
function hgHoMake(){if(HGHO.g)return HGHO.g;return hgQuiet(()=>{const W=hgLt()?1024:1600,H=W*.75,c=document.createElement('canvas');c.width=W;c.height=H;const tx=new THREE.CanvasTexture(c);tx.generateMipmaps=true;tx.minFilter=THREE.LinearMipmapLinearFilter;tx.anisotropy=4;
 const U={uM:{value:tx},uT:{value:0},uK:{value:0}},vs='varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fs=`varying vec2 v;uniform sampler2D uM;uniform float uT,uK,uO;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){float row=floor(v.y*90.),tk=floor(uT*14.),gl=step(.992-.25*(1.-uK),h(vec2(row*.13,tk)));vec2 p=v+vec2((h(vec2(row,tk))-.5)*(.018+.16*(1.-uK))*gl,0.);
vec4 c=texture2D(uM,p),c2=texture2D(uM,p+vec2(.0022,0.));float a=max(c.a,c2.a*.6);vec3 s=vec3(c.r*.9,c.g,max(c.b,c2.b));float l=dot(s,vec3(.3,.56,.14));
vec3 bl=mix(vec3(.01,.07,.20),vec3(.18,.52,1.),smoothstep(0.,.5,l));bl=mix(bl,vec3(.80,.95,1.),smoothstep(.40,.95,l));vec3 col=mix(s*vec3(.50,.92,1.55)+vec3(0.,.02,.06),bl,.42);
float sc=1.-.22*(.5-.5*sin(v.y*880.-uT*5.))*smoothstep(1.9,.7,fwidth(v.y*880.)),bd=exp(-pow((fract(v.y+uT*.11)-.5)*16.,2.)),fl=.94+.06*sin(uT*31.)*sin(uT*7.3);col=col*sc*fl*(1.12+.35*bd)+vec3(.01,.045,.10)*a*(1.+bd);
float wipe=smoothstep(0.,.12,uK*1.25-abs(v.y-.5)*1.1+h(vec2(row,3.))*.06-.06);float o=a*wipe*uO;gl_FragColor=vec4(col*o,o*.62);}`;
 const M=(o,x)=>new THREE.ShaderMaterial(Object.assign({uniforms:Object.assign({uO:{value:o}},U),vertexShader:vs,fragmentShader:fs,transparent:true,premultipliedAlpha:true,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false,extensions:{derivatives:true}},x||{}));
 const g=new THREE.Group(),pl=new THREE.PlaneGeometry(4/3,1),add=(ge,m,ro)=>{const q=new THREE.Mesh(ge,m);q.frustumCulled=false;q.renderOrder=ro;q.raycast=()=>{};q.userData.nr=1;q.castShadow=q.receiveShadow=false;g.add(q);return q};
 const glow=new THREE.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:'varying vec2 v;uniform float uK,uT;void main(){float d=length((v-.5)*vec2(2.,2.));float a=pow(max(0.,1.-d),2.2)*.20*uK*(.95+.05*sin(uT*3.));gl_FragColor=vec4(vec3(.16,.45,1.)*a,0.);}',transparent:true,premultipliedAlpha:true,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false});
 const gl=add(pl,glow,6);gl.scale.set(1.7,1.8,1);gl.position.z=-.03;
 /* echoes behind the picture give it depth; the last copy is the faint light that still comes through leaves */
 const e1=add(pl,M(.16),7);e1.scale.setScalar(1.022);e1.position.z=-.02;const e2=add(pl,M(.10),7);e2.scale.setScalar(1.045);e2.position.z=-.04;add(pl,M(1),8);HGHO.gh=add(pl,M(.62,{depthFunc:THREE.GreaterDepth}),9);
 const bm=new THREE.Mesh(new THREE.CylinderGeometry(.5,.035,1,40,1,true),new THREE.ShaderMaterial({uniforms:U,vertexShader:'varying vec2 v;varying vec3 n,w;void main(){v=uv;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec2 v;varying vec3 n,w;uniform float uK,uT;void main(){float f=pow(abs(dot(normalize(n),normalize(w))),1.4),r=.75+.25*sin(v.x*75.4+uT*.7)*sin(v.x*31.4-uT*.5);float a=f*r*.15*uK*smoothstep(1.,.55,v.y)*(1.2-v.y*.6);gl_FragColor=vec4(vec3(.2,.5,1.)*a,0.);}',transparent:true,premultipliedAlpha:true,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false}));
 bm.frustumCulled=false;bm.renderOrder=5;bm.raycast=()=>{};bm.userData.nr=1;g.visible=bm.visible=false;Object.assign(HGHO,{g,bm,c,tx,U});return g})}
function hgHoDraw(mode,f){hgHoMake();const c=HGHO.c,q=c.getContext('2d'),W=c.width,H=c.height,s=W/1600;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,W,H);q.setTransform(s,0,0,s,0,0);q.textAlign='center';const txt=(t,y,z,sp,col,w)=>{q.font='800 '+z+'px Inter,system-ui,sans-serif';const ch=[...t],ws=ch.map(x=>q.measureText(x).width+sp),tw=ws.reduce((a,b)=>a+b,0)-sp,k=Math.min(1,(w||1500)/tw);q.save();q.translate(800,y);q.scale(k,k);q.shadowColor='#4c9dff';q.shadowBlur=26*s;q.fillStyle=col;q.textAlign='left';let x=-tw/2;ch.forEach((a,i)=>{q.fillText(a,x,0);x+=ws[i]});q.restore()};
 if(mode==='t'){q.strokeStyle='#9fd0ff';q.lineWidth=5;[430,790].forEach(y=>{q.beginPath();q.moveTo(170,y);q.lineTo(1430,y);q.stroke()});txt('THE FALLEN',660,170,44,'#f2f8ff',1420);txt('DAY '+(Math.floor(HGM.clock/480)+1),900,64,26,'#bfe0ff')}
 else{const X=440,Y=24,w=720,h=900,p=hgPortrait(f);if(p)q.drawImage(p,X,Y,w,h);else{q.fillStyle='#0b1c38';q.fillRect(X,Y,w,h);q.fillStyle='#'+(f.skinC||0xd9a77e).toString(16).padStart(6,'0');q.beginPath();q.ellipse(800,400,158,202,0,0,6.283);q.fill();q.fillStyle='#39424e';q.beginPath();q.ellipse(800,880,330,240,0,Math.PI,6.283);q.fill()}
  q.strokeStyle='#9fd0ff';q.lineWidth=5;q.strokeRect(X,Y,w,h);txt(f.n,1050,120,16,'#f6fbff',1500);txt('DISTRICT '+f.dist,1150,64,20,'#bfe0ff')}
 HGHO.tx.needsUpdate=true}
/* a small pointer for anyone looking the other way */
const hgHoP=document.createElement('div');hgHoP.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 74px);transform:translateX(-50%);z-index:46;display:none;pointer-events:none;align-items:center;gap:10px;padding:7px 16px;border-radius:999px;background:rgba(6,18,40,.72);border:1px solid #6fb2ff88;color:#d8ebff;font:800 13px/1.2 Inter,system-ui,sans-serif;letter-spacing:.12em;white-space:nowrap';hgHoP.innerHTML='<span style="display:inline-block;font-size:17px">\u25B2</span><b></b>';document.body.appendChild(hgHoP);
const hgHoV=new THREE.Vector3(),hgHoD=new THREE.Vector3();
function hgHoPlace(dt){const G=HGHO.g;if(!G)return;const vis=HGHO.on||HGHO.k>.01;if(!vis||!HGM.on){G.visible=HGHO.bm.visible=false;hgHoP.style.display='none';return}
 if(G.parent!==sc)sc.add(G,HGHO.bm);HGHO.k+=((HGHO.on?1:0)-HGHO.k)*Math.min(1,dt*(HGHO.on?3.2:4.5));if(!HGHO.on&&HGHO.k<.02)HGHO.k=0;HGHO.U.uK.value=HGHO.k;HGHO.U.uT.value=(HGHO.U.uT.value+dt)%1000;
 /* above the cornucopia; if you stand under it, it hangs a little further off so you never have to look straight up */
 cam.updateMatrixWorld();cam.getWorldPosition(hgHoV);const x=hgHoV.x,y=hgHoV.y,z=hgHoV.z,d=Math.hypot(x,z),want=d>1?Math.atan2(-x,-z):(HGHO.a||0);if(HGHO.a==null)HGHO.a=want;let da=want-HGHO.a;da=Math.atan2(Math.sin(da),Math.cos(da));HGHO.a+=da*Math.min(1,dt*(d>40?6:1.2));
 const el=.56,hd=Math.min(Math.max(d,80),cam.far*.74*Math.cos(el)),gx=x+Math.sin(HGHO.a)*hd,gz=z+Math.cos(HGHO.a)*hd,cy=y+hd*Math.tan(el),D=hd/Math.cos(el),sz=D*.82;G.position.set(gx,cy+Math.sin(HGHO.U.uT.value*.5)*sz*.006,gz);G.lookAt(x,y,z);G.scale.setScalar(sz);G.visible=true;
 const by=hgH(gx,gz),top=cy-sz*.40,bh=Math.max(1,top-by);HGHO.bm.position.set(gx,by+bh/2,gz);HGHO.bm.scale.set(sz*.9,bh,sz*.9);HGHO.bm.visible=true;
 hgHoD.copy(G.position).project(cam);cam.getWorldDirection(hgHoV);const fx=G.position.x-x,fy=G.position.y-y,fz=G.position.z-z,front=fx*hgHoV.x+fy*hgHoV.y+fz*hgHoV.z>0,seen=front&&Math.abs(hgHoD.x)<.85&&Math.abs(hgHoD.y)<.95;
 if(HGHO.on&&!seen){const yw=Math.atan2(hgHoV.x,hgHoV.z);let r=HGHO.a-yw;r=Math.atan2(Math.sin(r),Math.cos(r));hgHoP.style.display='flex';hgHoP.firstChild.style.transform='rotate('+Math.round(-r*57.3)+'deg)';hgHoP.lastChild.textContent=HGHO.lb||'THE FALLEN'}else hgHoP.style.display='none'}
hgFnShow=function(mode,f){hgHoDraw(mode,f);HGHO.on=1;HGHO.k=Math.min(HGHO.k,.05);HGHO.lb=mode==='t'?'THE FALLEN':f.n+' \u00B7 DISTRICT '+f.dist};
/* ---------- the ceremony ---------- */
hgFaces=function(dt){try{hgF.style.display='none';hgFn.style.display='none'}catch(e){}const night=HGM.k<.5;
 if(night&&!HGM.nightPrev){HGM.nightPrev=1;const seen=new Set(HGM.fallen?HGM.fallen.filter(f=>f.shown).map(f=>f.n+f.dist):[]);(HGM.fallen||[]).forEach(f=>{if(f.shown||!hgReallyDead(f))return;if(seen.has(f.n+f.dist)){f.shown=1;return}seen.add(f.n+f.dist);f.shown=1;HGM.fq.push(f)});HGM.fT=3;HGM.fTi=HGM.fq.length?1:0}if(!night)HGM.nightPrev=0;
 if((HGM.fallen||[]).some(f=>!f.shown)&&HGM.k<.97||HGM.fTi||HGAN.w){hgAnLoad();hgAnReady()}
 /* music that was still loading joins in as soon as it is ready */
 if(HGAN.w){if(!night||!HGHO.on&&!HGM.fq.length)HGAN.w=0;else if(HGHO.on&&HGAN.buf&&hgAnPlay())HGAN.w=0}
 if(!night&&hgRealOn()&&HGM.k<.97&&(HGM.fallen||[]).length){HGM.pqT=(HGM.pqT||0)-dt;if(HGM.pqT<0){HGM.pqT=.8;const f=HGM.fallen.find(f=>!f.shown&&!f.pt);if(f){f.pt=1;try{hgPortrait(f)}catch(e){console.error('portrait',e)}}}}
 if(HGM.fs>0){HGM.fs-=dt;if(HGM.fs<=.75&&HGHO.on){HGHO.on=0;if(!HGM.fq.length||!night)hgAnStop(5)}}
 else if(night&&HGM.fq.length){HGM.fT-=dt;if(HGM.fT<=0){
  if(HGM.fTi){/* give the music up to three more seconds to get ready, so title and first beat land together */if(!HGAN.buf&&HGM.fT>-3&&(HGAN.raw||HGAN.ld)){hgHoPlace(dt);return}HGM.fTi=0;hgFnShow('t');HGM.fs=4.6;HGM.fT=.3;HGAN.w=hgAnPlay()?0:1}
  else{const f=HGM.fq.shift();try{hgFnShow('f',f)}catch(e){console.error('fallen',e)}HGM.fs=3.9;HGM.fT=.25}}}
 else if(HGAN.src&&!HGM.fq.length||HGAN.src&&!night)hgAnStop(5);
 hgHoPlace(dt)};
/* leaving or restarting: the hologram goes and the music fades quickly */
{const _c=hgCleanup;hgCleanup=function(){_c.apply(this,arguments);hgAnStop(.8);HGHO.on=0;HGHO.k=0;HGHO.a=null;HGM.fs=0;if(HGHO.g){HGHO.g.visible=HGHO.bm.visible=false;sc.remove(HGHO.g,HGHO.bm)}hgHoP.style.display='none'}}
{const _s=hgStart;hgStart=function(){hgAnStop(.8);HGHO.on=0;HGHO.k=0;HGHO.a=null;const r=_s.apply(this,arguments);hgAnLoad();return r}}
