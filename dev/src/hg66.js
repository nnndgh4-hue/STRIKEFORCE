/* ===== CHAT B · MAPS: hg66 = the real body-cam camera (UNRECORD look) on the four changed maps =====
   a pass over the finished picture: wide-lens barrel distortion, colour fringing at the edges, slow auto exposure,
   a cold handheld grade, lens dirt that lights up against bright areas, fine moving grain, a heavy vignette and a light handheld sway.
   Uses Chat A's switch (szbcWant): only on mansion/neon/frost/outpost, never on Low, never in the Hunger Games. Their REC stamp stays. */
const MNBC={rt:null,q:null,cam:null,scn:null,lum:[null,null],lq:null,lp:0,dirt:null,t:0,force:0};
function mnbcDirt(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,512);let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 for(let i=0;i<70;i++){const x=r()*512,y=r()*512,R=6+r()*60,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`rgba(255,255,255,${.05+r()*.18})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}
 g.strokeStyle='rgba(255,255,255,.12)';for(let i=0;i<14;i++){g.lineWidth=1+r()*3;g.beginPath();let x=r()*512,y=r()*512;g.moveTo(x,y);for(let k=0;k<5;k++){x+=r()*80-40;y+=r()*80-40;g.lineTo(x,y)}g.stroke()}
 for(let i=0;i<400;i++){g.fillStyle=`rgba(255,255,255,${r()*.4})`;g.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}const t=new THREE.CanvasTexture(c);return t}
function mnbcInit(){if(MNBC.q)return;const V='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
 MNBC.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);MNBC.scn=new THREE.Scene();MNBC.dirt=mnbcDirt();
 /* 1-pixel running average of the picture's brightness (auto exposure) */
 const mk=()=>new THREE.WebGLRenderTarget(1,1,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false});MNBC.lum=[mk(),mk()];MNBC.first=1;
 MNBC.lq=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{tS:{value:null},tP:{value:null},k:{value:.05}},vertexShader:V,depthTest:false,depthWrite:false,
  fragmentShader:'uniform sampler2D tS,tP;uniform float k;varying vec2 vUv;void main(){float s=0.;for(int i=0;i<8;i++)for(int j=0;j<8;j++){vec3 c=texture2D(tS,vec2((float(i)+.5)/8.,(float(j)+.5)/8.)*.8+.1).rgb;s+=dot(c,vec3(.299,.587,.114));}s/=64.;float p=texture2D(tP,vec2(.5)).r;gl_FragColor=vec4(vec3(mix(p,s,k)),1.);}'}));
 MNBC.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{tS:{value:null},tL:{value:null},tD:{value:MNBC.dirt},tP:{value:null},mb:{value:0},px:{value:new THREE.Vector2(1/1280,1/720)},t:{value:0},asp:{value:1.7},q:{value:1},fH:{value:Array.from({length:24},()=>new THREE.Vector4())},fN:{value:0},plain:{value:0},tM:{value:null},hasM:{value:0}},vertexShader:V,depthTest:false,depthWrite:false,
  fragmentShader:`uniform sampler2D tS,tL,tD,tP;uniform float t,asp,q,mb;uniform vec2 px;varying vec2 vUv;
uniform vec4 fH[24];uniform int fN;uniform float plain;uniform sampler2D tM;uniform float hasM;
/* face censor: big square blocks made from the real picture under the head (its own colours, averaged per block) */
bool fMos(vec2 uv,out vec3 o){if(hasM>.5&&texture2D(tM,uv).r>.5)return false;for(int i=0;i<24;i++){if(i>=fN)break;vec4 h=fH[i];vec2 dd=(uv-h.xy)/h.zw;if(dot(dd,dd)>1.6)continue;float cy=h.w/2.6;vec2 cs=vec2(cy/asp,cy);vec2 g=(floor((uv-h.xy)/cs)+.5)*cs;vec2 gg=g/h.zw;if(dot(gg,gg)>1.05)continue;vec2 c=h.xy+g;o=(texture2D(tS,c+cs*vec2(-.25,-.25)).rgb+texture2D(tS,c+cs*vec2(.25,-.25)).rgb+texture2D(tS,c+cs*vec2(-.25,.25)).rgb+texture2D(tS,c+cs*vec2(.25,.25)).rgb+texture2D(tS,c).rgb*2.)/6.;return true;}return false;}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 fo;if(plain>.5){gl_FragColor=vec4(fMos(vUv,fo)?fo:texture2D(tS,vUv).rgb,1.);return;}
 vec2 c=vUv-.5;c.x*=asp;float r2=dot(c,c);
 /* wide body-cam lens: barrel distortion, zoomed so the corners stay filled */
 float k=.34;float rc=.25*asp*asp*.92;vec2 d=c*(1.+k*r2)/(1.+k*rc);d.x/=asp;vec2 uv=d+.5;
 /* colour fringing grows toward the edges */
 vec2 ca=(uv-.5)*.003*(.3+r2*2.);vec3 col;col.r=texture2D(tS,uv+ca).r;col.g=texture2D(tS,uv).g;col.b=texture2D(tS,uv-ca).b;vec3 sf=(texture2D(tS,uv+vec2(px.x,0.)).rgb+texture2D(tS,uv-vec2(px.x,0.)).rgb+texture2D(tS,uv+vec2(0.,px.y)).rgb+texture2D(tS,uv-vec2(0.,px.y)).rgb)*.25;col=mix(col,sf,.45);if(fMos(uv,fo))col=fo;
 /* slow auto exposure: dark rooms open up, bright snow and sky clamp down */
 float L=max(texture2D(tL,vec2(.5)).r,.04);float ex=clamp(.36/L,.5,1.55);col*=mix(1.,ex,.85);
 /* cold handheld grade: crushed blacks, a little desaturated, teal shadows, warm highs, rolled-off whites */
 float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,.6);col=(col-.5)*.9+.5;col=col*.93+.055;col+=vec3(-.01,0.,.018)*(1.-l)+vec3(.01,.012,.018)*smoothstep(.55,1.,l);col=max(col,0.);col=1.-exp(-col*1.25);col*=1.06;
 /* glow around bright light (lamps, windows, snow in the sun) */
 vec3 bl3=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*.5236;vec2 o=vec2(cos(a),sin(a))*px*(9.+float(i%3)*7.);vec3 s2=texture2D(tS,uv+o).rgb;bl3+=max(s2-.72,0.);}col+=bl3*(.09*q)*ex;
 /* lens dirt lit by bright areas of the picture */
 vec3 blur=texture2D(tS,uv,3.).rgb;float bl=max(0.,dot(blur,vec3(.33))-.62)*2.*(1.-smoothstep(.25,.6,L));col+=texture2D(tD,vUv).rgb*bl*.3;
 /* vignette and grain */
 float v=smoothstep(1.05,.3,length((vUv-.5)*vec2(1.,.9))*1.25);col*=mix(.6,1.,v);
 /* the round image of the wide lens: black in the corners, with a dark blue-grey rim */
 float er=length((vUv-.5)*vec2(asp,1.));col*=1.-smoothstep(.9,.975,er)*.5;col=mix(col,vec3(.02,.025,.035),smoothstep(.968,.99,er));
 float g=h(vUv*vec2(1920.,1080.)+fract(t*7.13)*vec2(91.,37.))-.5;col+=g*.016*q;
 /* motion blur: a little of the last frame stays when you turn or run */
 if(mb>0.){col=mix(col,texture2D(tP,vUv).rgb,mb);}
 gl_FragColor=vec4(clamp(col,0.,1.),1.);}`}));MNBC.scn.add(MNBC.q);
 MNBC.cp=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:V,depthTest:false,depthWrite:false,fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=texture2D(t,vUv);}'}));MNBC.cs=new THREE.Scene();MNBC.cs.add(MNBC.cp)}
function mnbcSize(){const v=R.getDrawingBufferSize(new THREE.Vector2());if(MNBC.rt&&MNBC.rt.width===v.x&&MNBC.rt.height===v.y)return;if(MNBC.rt)MNBC.rt.dispose();
 const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};MNBC.rt=(R.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget&&S.gfx==='high')?new THREE.WebGLMultisampleRenderTarget(v.x,v.y,o):new THREE.WebGLRenderTarget(v.x,v.y,o);if(MNBC.rt.samples!==undefined)MNBC.rt.samples=4;MNBC.rt.texture.encoding=R.outputEncoding;(MNBC.hist||[]).forEach(t=>t.dispose());MNBC.hist=[0,1].map(()=>new THREE.WebGLRenderTarget(v.x,v.y,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false}));MNBC.hi=0;MNBC.px=[1/v.x,1/v.y]}
function mnbcOn(){try{return MNBC.force||(typeof szbcWant==='function'&&szbcWant())}catch(e){return false}}
{const r0=R.render.bind(R);R.__r=r0;let last=performance.now();R.render=function(s,c){if(s!==sc||R.getRenderTarget()!==null)return r0(s,c);if(!mnbcOn()){if(!mnFaceWant())return r0(s,c);try{mnbcInit();mnbcSize();R.setRenderTarget(MNBC.rt);r0(s,c);mnFaceSet(c);const u=MNBC.q.material.uniforms;u.tS.value=MNBC.rt.texture;u.asp.value=MNBC.rt.width/MNBC.rt.height;u.plain.value=1;const ac=R.autoClear;R.autoClear=true;R.setRenderTarget(null);r0(MNBC.scn,MNBC.cam);R.autoClear=ac;u.plain.value=0;return}catch(err){console.error('faces',err);R.setRenderTarget(null);return r0(s,c)}}
 try{mnbcInit();mnbcSize();const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;MNBC.t+=dt;
  /* handheld: tiny slow sway on top of the game camera */
  const sp=P.alive?Math.min(9,Math.hypot(P.vx||0,P.vz||0)):0,yr=MNBC.ly==null?0:Math.atan2(Math.sin((P.yaw||0)-MNBC.ly),Math.cos((P.yaw||0)-MNBC.ly))/Math.max(dt,.001);MNBC.ly=P.yaw||0;
  MNBC.sp=(MNBC.sp||0)+(sp-(MNBC.sp||0))*Math.min(1,dt*6);MNBC.yr=(MNBC.yr||0)+(Math.max(-6,Math.min(6,yr))-(MNBC.yr||0))*Math.min(1,dt*8);MNBC.ph=(MNBC.ph||0)+dt*(1.6+MNBC.sp*1.25);const kk=Math.min(1,MNBC.sp/6)*(P.ground===false?.3:1);
  const qx=c.quaternion.clone(),T=MNBC.t,AK=1-.85*Math.min(1,ads||0),a=AK*(.0022*Math.sin(T*1.3)+.0012*Math.sin(T*3.1)+Math.sin(MNBC.ph*2)*.011*kk),b=AK*(.0018*Math.sin(T*.9+1.)+.001*Math.sin(T*2.6)+Math.sin(MNBC.ph)*.008*kk),e=new THREE.Euler(a,b,AK*.0015*Math.sin(T*.7)+Math.sin(MNBC.ph)*.014*kk-MNBC.yr*.012,'YXZ');c.quaternion.multiply(new THREE.Quaternion().setFromEuler(e));c.updateMatrixWorld();
  R.setRenderTarget(MNBC.rt);r0(s,c);mnFaceSet(c);c.quaternion.copy(qx);c.updateMatrixWorld();
  const A=MNBC.lum[MNBC.lp],Bt=MNBC.lum[1-MNBC.lp];MNBC.lq.material.uniforms.tS.value=MNBC.rt.texture;MNBC.lq.material.uniforms.tP.value=Bt.texture;MNBC.lq.material.uniforms.k.value=MNBC.first?1:Math.min(1,dt*1.6);MNBC.first=0;
  MNBC.q.visible=false;MNBC.scn.add(MNBC.lq);R.setRenderTarget(A);r0(MNBC.scn,MNBC.cam);MNBC.scn.remove(MNBC.lq);MNBC.q.visible=true;MNBC.lp=1-MNBC.lp;
  const u=MNBC.q.material.uniforms;u.tS.value=MNBC.rt.texture;u.tL.value=A.texture;u.t.value=MNBC.t;u.asp.value=MNBC.rt.width/MNBC.rt.height;u.q.value=S.gfx==='high'?1:.8;
  const hiQ=S.gfx==='high',H0=MNBC.hist[MNBC.hi],H1=MNBC.hist[1-MNBC.hi];u.tP.value=H1.texture;u.mb.value=hiQ?Math.min(.42,Math.abs(MNBC.yr)*.07+MNBC.sp*.012):0;u.px.value.set(MNBC.px[0],MNBC.px[1]);
  const ac=R.autoClear;R.autoClear=true;if(hiQ){R.setRenderTarget(H0);r0(MNBC.scn,MNBC.cam);MNBC.hi=1-MNBC.hi;MNBC.cp.material.uniforms.t.value=H0.texture;R.setRenderTarget(null);r0(MNBC.cs,MNBC.cam)}else{R.setRenderTarget(null);r0(MNBC.scn,MNBC.cam)}R.autoClear=ac;mnbcStamp(1);
  /* Chat A's overlay: keep its REC stamp and grain, drop its flat vignette (ours is in the lens) */
  const vg=document.getElementById('szbcv');if(vg)vg.style.display='none';const gc=document.getElementById('szbcg');if(gc)gc.style.display='none'}catch(err){console.error('bodycam',err);R.setRenderTarget(null);MNBC.force=0;return r0(s,c)}}}
/* Chat A's chunky screen grain looked fake: never show it (the lens pass has a fine, barely visible grain instead) */
{const st=document.createElement('style');st.textContent='#szbcg{display:none!important}';document.head.appendChild(st)}
{const _s=setMap;setMap=function(k){const r=_s.apply(this,arguments);MNBC.first=1;return r}}
/* the camera's own stamp, like a real police body-cam: model, serial, date and time (top right) */
function mnbcStamp(on){let el=document.getElementById('mnbcs');if(!el){el=document.createElement('div');el.id='mnbcs';el.style.cssText='position:fixed;top:10px;right:14px;z-index:5;pointer-events:none;color:#f2f2f2;font:600 13px/1.25 "Courier New",monospace;letter-spacing:.06em;text-align:right;text-shadow:0 0 2px #000,0 0 6px rgba(0,0,0,.8);opacity:.9';document.body.appendChild(el)}
 el.style.display=on?'block':'none';if(!on)return;const t=new Date(),p=n=>(n<10?'0':'')+n;const s=t.getFullYear()+'-'+p(t.getMonth()+1)+'-'+p(t.getDate())+' T'+p(t.getHours())+':'+p(t.getMinutes())+':'+p(t.getSeconds())+'Z';if(el._s!==s){el._s=s;el.innerHTML=s+'<br>AXON BODY 3 X6031829W'}
 const rc=document.getElementById('szbcr');if(rc)rc.style.display='none'}
(function mnbcStampLoop(){requestAnimationFrame(mnbcStampLoop);try{if(!mnbcOn())mnbcStamp(0)}catch(e){}})();
/* ===== faces blurred on the MANSION, like real body-cam footage: a soft smudge over every head, facing you from every angle (soldiers and online players) ===== */
const MNFB={tex:null,sp:[],t:0};
function mnFbTex(){if(MNFB.tex)return MNFB.tex;/* a coarse mosaic, like a news/body-cam face censor */const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d');const cols=['#c89a7a','#a77a5c','#8a6248','#d8b090','#5a4034','#b88a6a','#7a5844','#e2bc9c'];
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){const dx=x-3.5,dy=y-3.6,r=dx*dx/12+dy*dy/15;g.fillStyle=r>1.05?'rgba(0,0,0,0)':cols[(x*5+y*3+((x+y*2)%7))%cols.length];g.fillRect(x,y,1,1)}
 const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return MNFB.tex=t}
/* the visible head: the piece whose top is highest (head with hair/helmet), centred */
function mnFbHead(b,out){let m=b.mnHead;if(!m||m.parent==null){m=null;let top=-1e9;b.g.updateMatrixWorld(true);b.g.traverse(o=>{if(o.isMesh&&o.visible&&o.geometry&&o.geometry.attributes.position&&o.geometry.attributes.position.count>300){const bb=new THREE.Box3().setFromObject(o);if(bb.max.y>top&&bb.max.y-bb.min.y<.6){top=bb.max.y;m=o}}});b.mnHead=m}if(!m)return false;
 const gg=m.geometry;if(!gg.boundingBox)gg.computeBoundingBox();gg.boundingBox.getCenter(out);out.y+=(gg.boundingBox.max.y-gg.boundingBox.min.y)*.0;m.updateWorldMatrix(true,false);m.localToWorld(out);return true}
function mnFbHeads(){const L=[];try{for(const b of bots){if(b.dead||b.park||!b.g||!b.g.visible)continue;L.push({b,o:b.g,cr:b.cr})}}catch(e){}
 try{if(typeof MP!=='undefined'&&MP.pl)for(const id in MP.pl){const q=MP.pl[id];if(!q||!q.g||!q.g.visible)continue;let h=q.hm||(q.m&&q.m.hm)||q.head;L.push({o:h||q.g,hd:!!h,cr:q.cr,q})}}catch(e){}return L}
function mnFbUpd(){MNFB.sp.forEach(x=>x.visible=false);return;try{const on=typeof curMap!=='undefined'&&mzBase(curMap)==='metro'&&state==='play'&&!(typeof HGM!=='undefined'&&HGM.on);const H=on?mnFbHeads():[],v=new THREE.Vector3(),d=new THREE.Vector3();
 while(MNFB.sp.length<H.length){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:mnFbTex(),depthWrite:false,transparent:true}));s.renderOrder=3;sc.add(s);MNFB.sp.push(s)}
 MNFB.t+=1;MNFB.sp.forEach((s,i)=>{const h=H[i];if(!h){s.visible=false;return}if(h.b&&mnFbHead(h.b,v)){}else{h.o.getWorldPosition(v);v.y+=h.cr?1.18:1.64;if(h.fw){const ry=h.o.rotation.y;v.x+=Math.sin(ry)*.2;v.z+=Math.cos(ry)*.2}}d.subVectors(cam.position,v);const dist=d.length();if(dist<.6){s.visible=false;return}d.normalize();
  /* sits just in front of the face toward the camera, so it covers it from any side; jitters a little like a tracking blur */
  s.position.copy(v).addScaledVector(d,.2);const k=.36+Math.sin(MNFB.t*.31+i)*.015;s.scale.set(k,k*1.15,1);s.material.rotation=0;s.visible=true})}catch(e){}}
(function mnFbLoop(){requestAnimationFrame(mnFbLoop);mnFbUpd()})();
{const r1=R.render;R.render=function(s_,c_){if(s_===sc&&R.getRenderTarget()===null)mnFbUpd();return r1.apply(this,arguments)}}

/* ===== faces pixelated on every main map: the heads are found on screen and the lens pass turns the real picture there into big blocks ===== */
const MNFC={n:0,vis:new Map(),f:0,rc:new THREE.Raycaster()};
function mnFaceWant(){try{return state==='play'&&!(typeof HGM!=='undefined'&&HGM.on)&&MD[mzBase(curMap)]&&mnFbHeads().length>0}catch(e){return false}}
function mnHeadPos(h,out){const b=h.b,m=b&&b.m;if(m&&m.sol){const hb=m.sol.bones[m.sol.ix.Head];hb.getWorldPosition(out);const q=new THREE.Quaternion();hb.getWorldQuaternion(q);out.add(new THREE.Vector3(0,.075,.035).applyQuaternion(q));return true}
 const q=h.q;if(q&&q.m&&q.m.sol){const hb=q.m.sol.bones[q.m.sol.ix.Head];hb.getWorldPosition(out);out.y+=.075;return true}
 if(b&&mnFbHead(b,out))return true;h.o.getWorldPosition(out);if(!h.hd)out.y+=h.cr?1.18:1.64;return true}
/* your own hands and gun are never pixelated: they are drawn once more into a small mask */
function mnFpMask(c,u){try{const G=typeof FPW!=='undefined'&&FPW.g&&FPW.g.visible?FPW.g:null;if(!G||!u.fN.value){u.hasM.value=0;return}
 if(!MNFC.mrt){MNFC.mrt=new THREE.WebGLRenderTarget(256,256,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});MNFC.wm=new THREE.MeshBasicMaterial({color:0xffffff,skinning:true})}const v=R.getDrawingBufferSize(new THREE.Vector2());const w=Math.max(64,v.x>>2),h=Math.max(64,v.y>>2);if(MNFC.mrt.width!==w||MNFC.mrt.height!==h)MNFC.mrt.setSize(w,h);
 G.traverse(o=>{if(o.isMesh)o.layers.enable(5)});const lm=c.layers.mask,ov=sc.overrideMaterial,bg=sc.background,fg=sc.fog,ac=R.autoClear,cc=R.getClearColor(new THREE.Color()),ca=R.getClearAlpha(),rt=R.getRenderTarget();
 c.layers.set(5);sc.overrideMaterial=MNFC.wm;sc.background=null;sc.fog=null;R.setRenderTarget(MNFC.mrt);R.setClearColor(0x000000,1);R.autoClear=true;(R.__r||R.render).call(R,sc,c);
 c.layers.mask=lm;sc.overrideMaterial=ov;sc.background=bg;sc.fog=fg;R.setRenderTarget(rt);R.setClearColor(cc,ca);R.autoClear=ac;u.tM.value=MNFC.mrt.texture;u.hasM.value=1}catch(e){u.hasM.value=0}}
function mnFaceSet(c){const u=MNBC.q&&MNBC.q.material.uniforms;if(!u)return;let n=0;try{if(state==='play'&&!(typeof HGM!=='undefined'&&HGM.on)&&MD[mzBase(curMap)]){
 const H=mnFbHeads(),v=new THREE.Vector3(),pv=new THREE.Vector3(),asp=MNBC.rt.width/MNBC.rt.height,th=Math.tan(c.fov*Math.PI/360);MNFC.f++;
 c.updateMatrixWorld();for(let i=0;i<H.length&&n<24;i++){const h=H[i];mnHeadPos(h,v);const dist=v.distanceTo(c.position);if(dist<.35||dist>90)continue;pv.copy(v).applyMatrix4(c.matrixWorldInverse);if(pv.z>-.2)continue;
  /* hidden behind a wall or box? checked a few times a second per head */
  const key=h.b||h.o;let vis=MNFC.vis.get(key);if(!vis||MNFC.f-vis.f>5){let ok=true;try{const dir=v.clone().sub(c.position);const L=dir.length();dir.multiplyScalar(1/L);MNFC.rc.set(c.position,dir);MNFC.rc.far=L-.3;const so=solids.filter(o=>o!==ground);ok=!MNFC.rc.intersectObjects(so,false).length;if(ok){const v2=v.clone().add(new THREE.Vector3(0,.1,0)),d2=v2.sub(c.position);const L2=d2.length();MNFC.rc.set(c.position,d2.multiplyScalar(1/L2));MNFC.rc.far=L2-.3;ok=!MNFC.rc.intersectObjects(so,false).length}}catch(e){}vis={f:MNFC.f,ok};MNFC.vis.set(key,vis)}
  if(!vis.ok)continue;v.project(c);if(Math.abs(v.x)>1.3||Math.abs(v.y)>1.3)continue;
  const ry=.17/(dist*th)*.5;u.fH.value[n].set(v.x*.5+.5,v.y*.5+.5,ry*.92/asp,ry*1.12);n++}}}catch(e){console.error('faceSet',e)}u.fN.value=n;mnFpMask(c,u)}
