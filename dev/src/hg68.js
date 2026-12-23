/* ===== CHAT B · MAPS: hg68 = grime on walls (darker and dirtier toward the ground) + weather in the air on the main maps ===== */
/* walls: every upright face of the six main maps gets a dirt gradient from the ground up, and a faint darkening right under roofs */
function mnGrime(k){const m=MAPS[k];if(!m||!m.o||m.mnGrime)return;m.mnGrime=1;const strong={metro:.5,neon:.55,frost:.38,outpost:.5,arena:.45,dock:.52}[mzBase(k)]||.35;
 for(const o of m.o){if(!o.isMesh||!o.geometry||!o.material||!Object.values(MZM).includes(o.material))continue;const g=o.geometry,P=g.attributes.position,N=g.attributes.normal,C=g.attributes.color;if(!P||!N||!C)continue;
  for(let i=0;i<P.count;i++){if(Math.abs(N.getY(i))>.5)continue;const y=P.getY(i);/* dirt splash up from the ground, fading out by 1.6 m */const d=y<1.6?1-strong*(1-Math.max(0,y)/1.6)*(1-Math.max(0,y)/1.6):1;C.setXYZ(i,C.getX(i)*d,C.getY(i)*d,C.getZ(i)*d)}C.needsUpdate=true}}
{const _bm=buildMap;buildMap=function(k){const r=_bm.apply(this,arguments);try{if(MD[mzBase(k)])mnGrime(k)}catch(e){console.error('grime',e)}return r}}
/* weather: a box of particles that follows the camera (not on Low, not in the Hunger Games) */
const MNWX={kind:null,pts:null,v:null,n:0};
const MNWXK={frost:{n:2600,c:0xffffff,s:.06,fall:1.1,drift:.6,o:.85},outpost:{n:900,c:0xcfb58a,s:.05,fall:-.05,drift:2.6,o:.45},neon:{n:2200,c:0x9ab0d8,s:.035,fall:9,drift:.3,o:.4},metro:{n:500,c:0xfff2d8,s:.025,fall:.05,drift:.15,o:.5}};
function mnWxTex(){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)}
function mnWxMake(kind){if(MNWX.pts){sc.remove(MNWX.pts);MNWX.pts.geometry.dispose()}MNWX.pts=null;MNWX.kind=kind;if(!kind)return;const K=MNWXK[kind],n=S.gfx==='high'?K.n:K.n*.5|0,P=new Float32Array(n*3);MNWX.v=new Float32Array(n);
 for(let i=0;i<n;i++){P[i*3]=(Math.random()-.5)*40;P[i*3+1]=Math.random()*14;P[i*3+2]=(Math.random()-.5)*40;MNWX.v[i]=.6+Math.random()*.8}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));const m=new THREE.PointsMaterial({color:K.c,size:K.s,map:MNWX.tex||(MNWX.tex=mnWxTex()),transparent:true,opacity:K.o,depthWrite:false,sizeAttenuation:true});
 if(kind==='neon'){m.size=.05}MNWX.pts=new THREE.Points(g,m);MNWX.pts.frustumCulled=false;MNWX.pts.renderOrder=2;sc.add(MNWX.pts);MNWX.n=n}
{let lt=0;(function mnWxLoop(t){requestAnimationFrame(mnWxLoop);try{const dt=lt?Math.min(.1,(t-lt)/1000):0;lt=t;const base=typeof curMap!=='undefined'?mzBase(curMap):'';const want=state==='play'&&S.gfx!=='low'&&!(typeof HGM!=='undefined'&&HGM.on)&&MNWXK[base]?base:null;
 if(want!==MNWX.kind)mnWxMake(want);if(!MNWX.pts)return;const K=MNWXK[MNWX.kind],P=MNWX.pts.geometry.attributes.position,a=P.array,cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,T=t/1000;
 for(let i=0;i<MNWX.n;i++){const j=i*3,v=MNWX.v[i];a[j+1]-=K.fall*v*dt;a[j]+=(Math.sin(T*.7+i)*K.drift*.4+K.drift*(MNWX.kind==='outpost'?1:0))*dt;a[j+2]+=Math.cos(T*.5+i*1.3)*K.drift*.4*dt;
  /* wrap around the camera so there is always weather around you */
  let x=a[j]-cx,y=a[j+1]-cy,z=a[j+2]-cz;if(x>20)a[j]-=40;else if(x<-20)a[j]+=40;if(z>20)a[j+2]-=40;else if(z<-20)a[j+2]+=40;if(y<-3)a[j+1]+=14;else if(y>11)a[j+1]-=14}
 P.needsUpdate=true;
 /* under a roof: the weather outside fades away (no snow or rain falling indoors) */
 if((MNWX.f=(MNWX.f||0)+1)%8===0){let roof=false;for(const c of cols)if(cx>c.a&&cx<c.b&&cz>c.c&&cz<c.d&&c.lo>cy+.2&&c.lo<cy+8){roof=true;break}MNWX.in=roof&&MNWX.kind!=='metro'}
 const to=MNWX.in?0:K.o;MNWX.pts.material.opacity+=(to-MNWX.pts.material.opacity)*Math.min(1,dt*4)}catch(e){}})(0)}
