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
 MNBC.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{tS:{value:null},tL:{value:null},tD:{value:MNBC.dirt},t:{value:0},asp:{value:1.7},q:{value:1}},vertexShader:V,depthTest:false,depthWrite:false,
  fragmentShader:`uniform sampler2D tS,tL,tD;uniform float t,asp,q;varying vec2 vUv;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 c=vUv-.5;c.x*=asp;float r2=dot(c,c);
 /* wide body-cam lens: barrel distortion, zoomed so the corners stay filled */
 float k=.16;vec2 d=c*(1.+k*r2)/(1.+k*.42);d.x/=asp;vec2 uv=d+.5;
 /* colour fringing grows toward the edges */
 vec2 ca=(uv-.5)*.0035*(.3+r2*2.);vec3 col;col.r=texture2D(tS,uv+ca).r;col.g=texture2D(tS,uv).g;col.b=texture2D(tS,uv-ca).b;
 /* slow auto exposure: dark rooms open up, bright snow and sky clamp down */
 float L=max(texture2D(tL,vec2(.5)).r,.04);float ex=clamp(.36/L,.5,1.55);col*=mix(1.,ex,.85);
 /* cold handheld grade: crushed blacks, a little desaturated, teal shadows, warm highs, rolled-off whites */
 float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,.78);col=(col-.5)*1.12+.5;col+=vec3(-.012,.006,.02)*(1.-l)+vec3(.02,.008,-.018)*l;col=max(col,0.);col=col/(1.+col*.25)*1.08;
 /* lens dirt lit by bright areas of the picture */
 vec3 blur=texture2D(tS,uv,3.).rgb;float bl=max(0.,dot(blur,vec3(.33))-.62)*2.*(1.-smoothstep(.25,.6,L));col+=texture2D(tD,vUv).rgb*bl*.3;
 /* vignette and grain */
 float v=smoothstep(.95,.18,length((vUv-.5)*vec2(1.,.9))*1.25);col*=mix(.32,1.,v);
 float g=h(vUv*vec2(1920.,1080.)+fract(t*7.13)*vec2(91.,37.))-.5;col+=g*.016*q;
 gl_FragColor=vec4(clamp(col,0.,1.),1.);}`}));MNBC.scn.add(MNBC.q)}
function mnbcSize(){const v=R.getDrawingBufferSize(new THREE.Vector2());if(MNBC.rt&&MNBC.rt.width===v.x&&MNBC.rt.height===v.y)return;if(MNBC.rt)MNBC.rt.dispose();
 const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};MNBC.rt=(R.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget&&S.gfx==='high')?new THREE.WebGLMultisampleRenderTarget(v.x,v.y,o):new THREE.WebGLRenderTarget(v.x,v.y,o);if(MNBC.rt.samples!==undefined)MNBC.rt.samples=4;MNBC.rt.texture.encoding=R.outputEncoding}
function mnbcOn(){try{return MNBC.force||(typeof szbcWant==='function'&&szbcWant())}catch(e){return false}}
{const r0=R.render.bind(R);R.__r=r0;let last=performance.now();R.render=function(s,c){if(s!==sc||R.getRenderTarget()!==null||!mnbcOn())return r0(s,c);
 try{mnbcInit();mnbcSize();const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;MNBC.t+=dt;
  /* handheld: tiny slow sway on top of the game camera */
  const qx=c.quaternion.clone(),T=MNBC.t,a=.0022*Math.sin(T*1.3)+.0012*Math.sin(T*3.1),b=.0018*Math.sin(T*.9+1.)+.001*Math.sin(T*2.6),e=new THREE.Euler(a,b,.0015*Math.sin(T*.7),'YXZ');c.quaternion.multiply(new THREE.Quaternion().setFromEuler(e));c.updateMatrixWorld();
  R.setRenderTarget(MNBC.rt);r0(s,c);c.quaternion.copy(qx);c.updateMatrixWorld();
  const A=MNBC.lum[MNBC.lp],Bt=MNBC.lum[1-MNBC.lp];MNBC.lq.material.uniforms.tS.value=MNBC.rt.texture;MNBC.lq.material.uniforms.tP.value=Bt.texture;MNBC.lq.material.uniforms.k.value=MNBC.first?1:Math.min(1,dt*1.6);MNBC.first=0;
  MNBC.q.visible=false;MNBC.scn.add(MNBC.lq);R.setRenderTarget(A);r0(MNBC.scn,MNBC.cam);MNBC.scn.remove(MNBC.lq);MNBC.q.visible=true;MNBC.lp=1-MNBC.lp;
  const u=MNBC.q.material.uniforms;u.tS.value=MNBC.rt.texture;u.tL.value=A.texture;u.t.value=MNBC.t;u.asp.value=MNBC.rt.width/MNBC.rt.height;u.q.value=S.gfx==='high'?1:.8;
  R.setRenderTarget(null);const ac=R.autoClear;R.autoClear=true;r0(MNBC.scn,MNBC.cam);R.autoClear=ac;
  /* Chat A's overlay: keep its REC stamp and grain, drop its flat vignette (ours is in the lens) */
  const vg=document.getElementById('szbcv');if(vg)vg.style.display='none';const gc=document.getElementById('szbcg');if(gc)gc.style.display='none'}catch(err){console.error('bodycam',err);R.setRenderTarget(null);MNBC.force=0;return r0(s,c)}}}
/* Chat A's chunky screen grain looked fake: never show it (the lens pass has a fine, barely visible grain instead) */
{const st=document.createElement('style');st.textContent='#szbcg{display:none!important}';document.head.appendChild(st)}
{const _s=setMap;setMap=function(k){const r=_s.apply(this,arguments);MNBC.first=1;return r}}
