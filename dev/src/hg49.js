/* ===== WOLF MUTTS: the admin summons wolves that tear out of the ground, hunt the tributes and can be sent back at any time ===== */
const HGMU={list:[],id:1,net:null,n:3,tpl:null,fx:[],ev:[],seq:0,evSeen:0,gore:'random'};
const HGMU_HP=520,HGMU_BITE=32,HGMU_SPD=7.6;
/* ---------- the wolf: one smooth skin lofted along the spine, layered fur that stands off the skin, real wolf colouring ---------- */
function hgMuttStrandTex(){if(HGMU.str)return HGMU.str;const W=128,c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d'),im=g.createImageData(W,W),rr=hgRng(31);
 for(let i=0;i<W*W;i++){const v=Math.pow(rr(),.55)*255;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}g.putImageData(im,0,0);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return HGMU.str=t}
function hgMuttFurTex(){if(HGMU.fur)return HGMU.fur;const W=256,c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d'),rr=hgRng(4242);g.fillStyle='#b4aea6';g.fillRect(0,0,W,W);
 for(let i=0;i<9000;i++){const x=rr()*W,y=rr()*W,l=4+rr()*11,a=Math.PI/2+(rr()-.5)*.35,v=rr();g.strokeStyle=v<.35?'rgba(55,50,46,.5)':v<.75?'rgba(168,160,150,.5)':'rgba(246,242,232,.5)';g.lineWidth=.5+rr()*.9;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5+(rr()-.5)*2.5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
 const d=g.getImageData(0,0,W,W).data,n=document.createElement('canvas');n.width=n.height=W;const ng=n.getContext('2d'),o=ng.createImageData(W,W),L=(x,y)=>d[((((y%W)+W)%W)*W+(((x%W)+W)%W))*4]/255;
 for(let y=0;y<W;y++)for(let x=0;x<W;x++){const dx=(L(x-1,y)-L(x+1,y))*2.4,dy=(L(x,y-1)-L(x,y+1))*2.4,l=Math.hypot(dx,dy,1),i=(y*W+x)*4;o.data[i]=(dx/l*.5+.5)*255;o.data[i+1]=(dy/l*.5+.5)*255;o.data[i+2]=(1/l*.5+.5)*255;o.data[i+3]=255}ng.putImageData(o,0,0);
 const t=new THREE.CanvasTexture(c),nt=new THREE.CanvasTexture(n);[t,nt].forEach(q=>{q.wrapS=q.wrapT=THREE.RepeatWrapping;q.anisotropy=4});t.encoding=THREE.sRGBEncoding;return HGMU.fur=[t,nt]}
function hgMuttSplatTex(){if(HGMU.spl)return HGMU.spl;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),rr=hgRng(61);g.fillStyle='#000';g.fillRect(0,0,128,128);
 for(let i=0;i<70;i++){const x=rr()*128,y=40+rr()*88,r=2+rr()*9,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'#fff');gr.addColorStop(.7,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);if(rr()<.4){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1+rr()*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rr()-.5)*3,y+6+rr()*16);g.stroke()}}
 return HGMU.spl=new THREE.CanvasTexture(c)}
function hgMuttMats(){if(HGMU.mats)return HGMU.mats;const F=hgMuttFurTex(),f=new THREE.MeshStandardMaterial({map:F[0],normalMap:F[1],normalScale:new THREE.Vector2(.7,.7),vertexColors:true,roughness:.97,metalness:0});f.userData.lin=1;
 f.onBeforeCompile=s=>{s.uniforms.uStr={value:hgMuttStrandTex()};s.uniforms.uLen={value:.04};
  s.vertexShader='attribute float sh;\nattribute float fl;\nvarying float vSh;\nuniform float uLen;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSh=sh;transformed+=objectNormal*sh*uLen*fl;transformed.y-=sh*sh*uLen*fl*.4;');
  s.fragmentShader='varying float vSh;\nuniform sampler2D uStr;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(vSh>0.){float st=texture2D(uStr,vUv*vec2(14.,9.)).r;if(st<vSh*.9+.08)discard;}\ndiffuseColor.rgb*=mix(.42,1.08,clamp(vSh*1.25+.2,0.,1.));')};
 f.customProgramCacheKey=()=>'hgmuttfur';
 const S=(o)=>{const m=new THREE.MeshStandardMaterial(o);m.userData.lin=1;return m};
 return HGMU.mats={f,e:S({color:0x1a0000,emissive:0xff2a10,emissiveIntensity:1.6,roughness:.15}),w:S({color:0xe6dcc4,roughness:.3}),k:S({color:0x0c0a09,roughness:.32}),m:S({color:0x4a0c10,roughness:.45}),t:S({color:0x9a3a40,roughness:.38})}}
/* coat colours: a dark timber wolf, a grey wolf and a brown wolf */
const HGMU_COAT=[{sad:[.07,.065,.06],sid:[.24,.22,.205],bel:[.46,.42,.37],leg:[.32,.27,.22],mz:[.2,.17,.14]},{sad:[.14,.13,.12],sid:[.42,.40,.37],bel:[.74,.70,.63],leg:[.58,.50,.40],mz:[.5,.43,.34]},{sad:[.12,.085,.06],sid:[.40,.30,.21],bel:[.66,.56,.43],leg:[.52,.39,.26],mz:[.44,.32,.21]}];
function hgMuttGeoB(){return{p:[],n:[],u:[],c:[],f:[],i:[]}}
/* rings: [x,y,z, w (side), a (up), b (down), fur length] lofted with a frame from the path tangent and a reference direction */
function hgMuttLoft(A,R,ref,colf,M){M=M||20;const V=THREE.Vector3,base=A.p.length/3,T=new V(),S=new V(),U=new V(),rv=new V(ref[0],ref[1],ref[2]);let len=0;
 for(let r=0;r<R.length;r++){const q=R[r],a=R[Math.max(0,r-1)],b=R[Math.min(R.length-1,r+1)];T.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();S.crossVectors(T,rv).normalize();U.crossVectors(S,T).normalize();if(r)len+=Math.hypot(q[0]-R[r-1][0],q[1]-R[r-1][1],q[2]-R[r-1][2]);
  for(let k=0;k<=M;k++){const th=k/M*6.283,cs=Math.cos(th),sn=Math.sin(th),hh=sn>0?q[4]:q[5],px=cs*q[3],py=sn*hh;
   const x=q[0]+S.x*px+U.x*py,y=q[1]+S.y*px+U.y*py,z=q[2]+S.z*px+U.z*py;let nx=S.x*cs/q[3]+U.x*sn/hh,ny=S.y*cs/q[3]+U.y*sn/hh,nz=S.z*cs/q[3]+U.z*sn/hh;const nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
   A.p.push(x,y,z);A.n.push(nx,ny,nz);A.u.push(k/M*2,len*1.6);const c=colf(x,y,z,nx,ny,nz,r/(R.length-1));A.c.push(c[0],c[1],c[2]);A.f.push(q[6]==null?1:q[6])}}
 for(let r=0;r<R.length-1;r++)for(let k=0;k<M;k++){const a=base+r*(M+1)+k,b=a+M+1;A.i.push(a,b,a+1,a+1,b,b+1)}}
/* any ordinary geometry, placed with a matrix, in one colour */
function hgMuttAdd3(A,geo,pos,rot,scl,col,fl){const g=geo.index?geo.toNonIndexed():geo.clone(),m=new THREE.Matrix4().compose(new THREE.Vector3(...(pos||[0,0,0])),new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot||[0,0,0]))),new THREE.Vector3(...(scl||[1,1,1])));g.applyMatrix4(m);g.computeVertexNormals();
 const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,b=A.p.length/3;for(let i=0;i<p.count;i++){A.p.push(p.getX(i),p.getY(i),p.getZ(i));A.n.push(n.getX(i),n.getY(i),n.getZ(i));A.u.push(u?u.getX(i):0,u?u.getY(i):0);const c=typeof col==='function'?col(p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i)):col||[1,1,1];A.c.push(c[0],c[1],c[2]);A.f.push(fl==null?1:fl);A.i.push(b+i)}g.dispose()}
/* the same skin copied outwards in thin layers: strands thin out towards the tips (only on Medium and High) */
function hgMuttGeo(A,N){const n0=A.p.length/3,L=N+1,g=new THREE.BufferGeometry(),P=new Float32Array(n0*3*L),Nn=new Float32Array(n0*3*L),U=new Float32Array(n0*2*L),C=new Float32Array(n0*3*L),Fl=new Float32Array(n0*L),Sh=new Float32Array(n0*L),I=[];
 for(let s=0;s<L;s++){P.set(A.p,s*n0*3);Nn.set(A.n,s*n0*3);U.set(A.u,s*n0*2);C.set(A.c,s*n0*3);Fl.set(A.f,s*n0);Sh.fill(s/(L>1?N:1),s*n0,(s+1)*n0);for(const i of A.i)I.push(i+s*n0)}
 g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Nn,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setAttribute('fl',new THREE.BufferAttribute(Fl,1));g.setAttribute('sh',new THREE.BufferAttribute(Sh,1));g.setIndex(I);g.computeBoundingSphere();return g}
function hgMuttPart(B){const o={};for(const k in B){const A=B[k];if(!A.p.length)continue;if(k==='f'){o.f0=hgMuttGeo(A,0);o.f1=hgMuttGeo(A,hgRealOn()&&S.gfx==='high'?10:6)}else o[k]=hgMuttGeo(A,0)}return o}
function hgMuttParts(){return{f:hgMuttGeoB(),e:hgMuttGeoB(),w:hgMuttGeoB(),k:hgMuttGeoB(),m:hgMuttGeoB(),t:hgMuttGeoB()}}
function hgMuttTpl(v){HGMU.tpl=HGMU.tpl||[];if(HGMU.tpl[v])return HGMU.tpl[v];return HGMU.tpl[v]=hgQuiet(()=>{const C=HGMU_COAT[v],M=hgMuttMats(),mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],cl=x=>Math.max(0,Math.min(1,x));
 const hsh=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5;return s-Math.floor(s)},gz=(c,x,y,z)=>{const h=.78+hsh(x,y,z)*.44;return[c[0]*h,c[1]*h,c[2]*h]};
 /* body: dark saddle on the back, grizzled sides, pale belly and throat */
 const bodyC=(x,y,z,nx,ny,nz)=>{let c=mix(C.sid,C.sad,cl((ny-.25)/.5)*(z<.62?1:.5));c=mix(c,C.bel,cl((-ny-.15)/.55));if(z>.4&&ny<.2)c=mix(c,C.bel,cl((z-.4)/.25)*cl((.2-ny)/.6));return gz(c,x,y,z)};
 const P={body:hgMuttParts(),head:hgMuttParts(),jaw:hgMuttParts(),tail:hgMuttParts(),fu:hgMuttParts(),fl:hgMuttParts(),hu:hgMuttParts(),hl:hgMuttParts()};
 hgMuttLoft(P.body.f,[[0,.84,-.73,.015,.015,.015,.6],[0,.85,-.69,.11,.09,.1,1],[0,.86,-.6,.165,.125,.16,1],[0,.865,-.48,.185,.14,.19,1],[0,.87,-.34,.175,.13,.17,1],[0,.875,-.2,.155,.12,.135,1],[0,.88,-.06,.16,.125,.15,1.1],[0,.895,.08,.18,.14,.22,1.2],[0,.915,.22,.2,.15,.28,1.3],[0,.94,.34,.2,.16,.29,1.5],[0,.985,.44,.18,.165,.25,1.9],[0,1.04,.52,.16,.155,.2,2.2],[0,1.1,.6,.14,.135,.16,2.2],[0,1.15,.67,.12,.115,.125,1.9],[0,1.19,.73,.1,.1,.1,1.4],[0,1.21,.77,.05,.05,.05,1]].map(r=>[0,r[1],r[2]*.9,r[3]*1.2,r[4]*1.12,r[5]*1.1,r[6]]).map(r=>r[2]>.4?[0,r[1]-.015,r[2]-.04,r[3]*1.18,r[4]*1.12,r[5]*1.12,r[6]]:r),[0,1,0],bodyC,22);
 /* head: skull, cheeks, the stop, a long muzzle; dark lips and a pale throat; a darker mask round the eyes */
 const headC=(x,y,z,nx,ny,nz)=>{let c=mix(C.sid,C.sad,cl((ny-.3)/.5));if(z>.15)c=mix(c,C.mz,cl((z-.15)/.12));if(ny<-.1)c=mix(c,C.bel,cl((-ny-.1)/.4));if(z>.13&&z<.2&&Math.abs(x)>.045&&y>.02)c=mix(c,C.sad,.6);if(z>.16&&y<-.055&&Math.abs(ny)<.6)c=[.05,.045,.045];return gz(c,x,y,z)};
 hgMuttLoft(P.head.f,[[0,.03,-.08,.02,.02,.02,1],[0,.035,-.05,.09,.09,.085,1.4],[0,.04,0,.115,.105,.1,1.3],[0,.035,.07,.125,.1,.105,1.1],[0,.02,.13,.1,.085,.095,.7],[0,0,.18,.075,.065,.075,.45],[0,-.02,.24,.058,.05,.055,.3],[0,-.032,.31,.05,.042,.04,.25],[0,-.038,.37,.044,.036,.032,.2],[0,-.038,.405,.03,.026,.024,.15],[0,-.036,.42,.012,.012,.012,.1]].map(r=>[0,r[1],r[2]>.14?.14+(r[2]-.14)*.88:r[2],r[3],r[4],r[5],r[6]]),[0,1,0],headC,20);
 const ear=new THREE.ConeGeometry(.055,.13,4,1);[-1,1].forEach(s=>{hgMuttAdd3(P.head.f,ear,[s*.072,.135,.0],[-.25,Math.PI/4,s*-.32],[1,1,.4],(x,y,z)=>gz(mix(C.sad,C.sid,.3),x,y,z),.5);hgMuttAdd3(P.head.f,ear,[s*.07,.125,.012],[-.25,Math.PI/4,s*-.32],[.7,.8,.25],(x,y,z)=>gz(C.bel,x,y,z),.3)});
 const sp=(r)=>new THREE.SphereGeometry(r,12,9),cn=(r,h,n)=>new THREE.ConeGeometry(r,h,n||6);
 hgMuttAdd3(P.head.k,sp(1),[0,-.02,.418],null,[.027,.021,.02]);hgMuttAdd3(P.head.k,sp(1),[0,-.068,.27],null,[.043,.011,.12]);
 [-1,1].forEach(s=>{hgMuttAdd3(P.head.e,sp(1),[s*.06,.045,.155],null,[.017,.014,.012]);hgMuttAdd3(P.head.k,sp(1),[s*.062,.046,.15],null,[.022,.019,.014]);
  hgMuttAdd3(P.head.w,cn(.01,.042),[s*.03,-.08,.33],[Math.PI,0,0]);hgMuttAdd3(P.head.w,cn(.008,.032),[s*.04,-.078,.3],[Math.PI,0,0]);hgMuttAdd3(P.head.w,cn(.009,.03),[s*.044,-.078,.24],[Math.PI,0,0]);for(let i=0;i<3;i++)hgMuttAdd3(P.head.w,cn(.005,.016,4),[s*(.006+i*.008),-.074,.392-i*.004],[Math.PI,0,0])});
 hgMuttAdd3(P.head.m,sp(1),[0,-.06,.2],null,[.038,.018,.15]);
 /* lower jaw, hinged under the ear, with tongue and fangs */
 const jawC=(x,y,z,nx,ny)=>{let c=ny>.3&&z>.1?[.05,.045,.045]:mix(C.bel,C.mz,.3);return gz(c,x,y,z)};
 hgMuttLoft(P.jaw.f,[[0,-.004,-.02,.055,.028,.028,.6],[0,-.006,.06,.068,.03,.03,.5],[0,-.01,.14,.055,.027,.026,.35],[0,-.012,.22,.045,.023,.021,.25],[0,-.012,.29,.035,.019,.017,.2],[0,-.01,.335,.015,.01,.01,.1]],[0,1,0],jawC,14);
 hgMuttAdd3(P.jaw.t,sp(1),[0,.012,.17],null,[.03,.01,.12]);[-1,1].forEach(s=>{hgMuttAdd3(P.jaw.w,cn(.01,.05),[s*.026,.03,.3]);hgMuttAdd3(P.jaw.w,cn(.007,.026),[s*.035,.022,.24]);hgMuttAdd3(P.jaw.w,cn(.008,.026),[s*.04,.022,.18])});
 /* tail: bushy in the middle, black at the tip */
 const tailC=(x,y,z,nx,ny,nz,t)=>gz(mix(mix(C.sid,C.sad,cl(ny*.7+.2)),[.04,.035,.03],cl((t-.72)/.2)),x,y,z);
 hgMuttLoft(P.tail.f,[[0,0,.02,.03,.03,.03,1],[0,-.01,-.06,.05,.048,.048,1.6],[0,-.08,-.18,.075,.07,.07,2.4],[0,-.2,-.27,.085,.08,.08,2.6],[0,-.33,-.31,.08,.075,.075,2.4],[0,-.44,-.32,.06,.058,.058,2],[0,-.52,-.31,.03,.03,.03,1.4],[0,-.55,-.3,.008,.008,.008,1]],[1,0,0],tailC,12);
 /* legs: shoulder and thigh muscle, thin lower legs, padded paws with black claws */
 const legC=(x,y,z,nx,ny,nz)=>gz(mix(mix(C.leg,C.sid,cl((y+.05)/.2)),C.bel,cl((-y-.25)/.3)*.6+(nz<-.5?.25:0)),x,y,z),lowC=(x,y,z,nx,ny,nz)=>gz(mix(C.leg,C.bel,cl((-y-.05)/.3)),x,y,z);
 hgMuttLoft(P.fu.f,[[0,.08,0,.07,.09,.09,1.2],[0,.02,.01,.085,.12,.1,1.2],[0,-.12,0,.068,.09,.085,.9],[0,-.26,-.015,.05,.06,.065,.6],[0,-.37,0,.04,.046,.046,.45],[0,-.45,0,.036,.04,.04,.4],[0,-.48,0,.02,.02,.02,.3]].map(r=>[r[0],r[1],r[2],r[3]*1.3,r[4]*1.25,r[5]*1.25,r[6]]),[0,0,1],legC,12);
 const paw=(B,y,z)=>{hgMuttAdd3(B.f,sp(1),[0,y,z],null,[.05,.03,.072],(x,yy,zz)=>gz(C.bel,x,yy,zz),.25);for(let i=0;i<4;i++){const x=(i-1.5)*.024;hgMuttAdd3(B.f,sp(1),[x,y-.004,z+.055-Math.abs(i-1.5)*.012],null,[.014,.016,.02],(x2,y2,z2)=>gz(C.bel,x2,y2,z2),.2);hgMuttAdd3(B.k,cn(.006,.03,4),[x,y-.006,z+.082-Math.abs(i-1.5)*.012],[Math.PI/2+.4,0,0])}hgMuttAdd3(B.k,sp(1),[0,y-.026,z],null,[.04,.008,.055])};
 hgMuttLoft(P.fl.f,[[0,.03,0,.036,.04,.04,.4],[0,-.1,0,.032,.034,.034,.35],[0,-.24,0,.029,.03,.03,.3],[0,-.32,.005,.031,.033,.033,.3],[0,-.37,.015,.027,.028,.028,.25]].map(r=>[r[0],r[1],r[2],r[3]*1.25,r[4]*1.2,r[5]*1.2,r[6]]),[0,0,1],lowC,12);paw(P.fl,-.385,.03);
 hgMuttLoft(P.hu.f,[[0,.09,-.02,.075,.1,.1,1.3],[0,0,0,.09,.15,.13,1.3],[0,-.15,.03,.075,.12,.1,1],[0,-.3,.01,.05,.07,.06,.7],[0,-.42,-.01,.04,.045,.045,.5],[0,-.46,-.01,.03,.03,.03,.4]].map(r=>[r[0],r[1],r[2],r[3]*1.3,r[4]*1.25,r[5]*1.25,r[6]]),[0,0,1],legC,12);
 hgMuttLoft(P.hl.f,[[0,.02,0,.04,.042,.042,.45],[0,-.08,-.06,.036,.038,.036,.4],[0,-.17,-.1,.032,.034,.032,.35],[0,-.23,-.105,.034,.036,.036,.3],[0,-.33,-.07,.028,.03,.03,.28],[0,-.39,-.035,.026,.027,.027,.25]].map(r=>[r[0],r[1],r[2],r[3]*1.25,r[4]*1.2,r[5]*1.2,r[6]]),[0,0,1],lowC,12);paw(P.hl,-.405,-.01);
 const G={};for(const k in P)G[k]=hgMuttPart(P[k]);G.M=M;return G})}
/* the blood that stays on a wolf's muzzle once it has bitten someone */
function hgMuttBloodMat(){return new THREE.MeshStandardMaterial({color:0x4a0204,roughness:.22,metalness:0,alphaMap:hgMuttSplatTex(),transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})}
function hgMuttMk(G,par,M,sh,near){const o=new THREE.Group();for(const k of['f','e','w','k','m','t']){const geo=k==='f'?(near?G.f1:G.f0):G[k];if(!geo)continue;const m=new THREE.Mesh(geo,M[k]);m.castShadow=sh&&k==='f';m.receiveShadow=k==='f';m.userData.nr=1;if(k==='f'){m.userData.g0=G.f0;m.userData.g1=G.f1;o.userData.fur=m}o.add(m)}par&&par.add(o);return o}
function hgMuttMake(v){v=v==null?0:v;const T=hgMuttTpl(v),M=T.M,g=new THREE.Group(),rig=new THREE.Group();g.add(rig);const sh=hgRealOn()?1:0,fur=[];const mk=(G,par)=>{const o=hgMuttMk(G,par,M,sh,1);if(o.userData.fur)fur.push(o.userData.fur);return o};
 mk(T.body,rig);const head=new THREE.Group();head.position.set(0,1.18,.66);head.scale.setScalar(1.22);rig.add(head);mk(T.head,head);const jaw=new THREE.Group();jaw.position.set(0,-.055,.06);head.add(jaw);mk(T.jaw,jaw);
 const tail=new THREE.Group();tail.position.set(0,.86,-.64);rig.add(tail);mk(T.tail,tail);
 const bm=hgMuttBloodMat(),bl=new THREE.Mesh(T.jaw.f0,bm);bl.scale.setScalar(1.06);bl.userData.nr=1;jaw.add(bl);const bl2=new THREE.Mesh(T.head.f0,bm);bl2.scale.set(1.04,1.03,1.01);bl2.userData.nr=1;head.add(bl2);
 const legs=[[.13,.88,.33,1],[-.13,.88,.33,1],[.13,.87,-.42,0],[-.13,.87,-.42,0]].map(([x,y,z,f])=>{const u=new THREE.Group();u.position.set(x,y,z);mk(f?T.fu:T.hu,u);const k=new THREE.Group();k.position.y=-.44;u.add(k);mk(f?T.fl:T.hl,k);rig.add(u);return{u,k,f,x,y,z}});
 g.scale.setScalar(1.3);return{g,rig,head,jaw,tail,legs,fur,bm,near:1}}
/* ---------- the entrance: the ground cracks, glows, bursts and the wolf climbs out ---------- */
function hgMuttCrackTex(){if(HGMU.ctx)return HGMU.ctx;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),rr=hgRng(9);const gr=g.createRadialGradient(128,128,4,128,128,128);gr.addColorStop(0,'rgba(255,150,60,.95)');gr.addColorStop(.25,'rgba(200,60,10,.55)');gr.addColorStop(.6,'rgba(90,20,5,.15)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);
 g.lineCap='round';for(let k=0;k<13;k++){let x=128,y=128,a=k/13*6.283+rr()*.4,w=6;g.beginPath();g.moveTo(x,y);for(let s=0;s<9;s++){a+=(rr()-.5)*.9;const l=8+rr()*10;x+=Math.cos(a)*l;y+=Math.sin(a)*l;g.lineTo(x,y)}g.strokeStyle='rgba(255,190,90,.95)';g.lineWidth=w*(.6+rr()*.6);g.stroke();g.strokeStyle='rgba(255,240,200,.9)';g.lineWidth=1.6;g.stroke()}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return HGMU.ctx=t}
function hgMuttScorchTex(){if(HGMU.stx)return HGMU.stx;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),rr=hgRng(5);g.fillStyle='#000';g.fillRect(0,0,128,128);for(let k=0;k<9;k++){const x=64+(rr()-.5)*26,y=64+(rr()-.5)*26,r=26+rr()*22,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}return HGMU.stx=new THREE.CanvasTexture(c)}
function hgMuttHowl(x,z,big){try{const ac=getAC();if(!ac)return;const d=Math.hypot(x-P.x,z-P.z),v=Math.max(0,1-d/90)*(big?.32:.22)*(S.vol==null?1:S.vol);if(v<.01)return;const t=ac.currentTime,o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter(),lfo=ac.createOscillator(),lg=ac.createGain();
 const b=330+Math.random()*60;o.type='sawtooth';o2.type='sine';[o,o2].forEach((q,i)=>{q.frequency.setValueAtTime(b*.7*(i?2:1),t);q.frequency.exponentialRampToValueAtTime(b*1.55*(i?2:1),t+.7);q.frequency.setValueAtTime(b*1.55*(i?2:1),t+1.5);q.frequency.exponentialRampToValueAtTime(b*1.05*(i?2:1),t+2.3)});
 lfo.frequency.value=5.5;lg.gain.value=6;lfo.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);f.type='bandpass';f.frequency.value=900;f.Q.value=1.4;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.35);g.gain.setValueAtTime(v,t+1.7);g.gain.exponentialRampToValueAtTime(.0001,t+2.4);
 o.connect(f);o2.connect(f);f.connect(g);g.connect(ac.destination);[o,o2,lfo].forEach(q=>{q.start(t);q.stop(t+2.5)})}catch(e){}}
function hgMuttGrowl(x,z){try{const d=Math.hypot(x-P.x,z-P.z);if(d>25)return;snd(70+Math.random()*25,.35,'sawtooth',.12*(1-d/25))}catch(e){}}
function hgMuttRiseFx(x,z){const y=hgG(x,z),fx={t:0,x,z,y,parts:[]};
 /* the glowing crack follows the slope of the ground */
 const N=14,R=2.6,pg=new THREE.PlaneGeometry(R*2,R*2,N,N);pg.rotateX(-Math.PI/2);const p=pg.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,hgG(x+p.getX(i),z+p.getZ(i))-y+.06);
 const cm=new THREE.MeshBasicMaterial({map:hgMuttCrackTex(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2});const cr=new THREE.Mesh(pg,cm);cr.position.set(x,y,z);cr.renderOrder=4;cr.userData.nr=1;sc.add(cr);fx.cr=cr;
 const sm=new THREE.MeshBasicMaterial({color:0x080503,alphaMap:hgMuttScorchTex(),transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});const sd=new THREE.Mesh(pg,sm);sd.position.set(x,y-.01,z);sd.scale.setScalar(1.15);sd.userData.nr=1;sc.add(sd);fx.sd=sd;
 /* broken earth and stones thrown up */
 const rg=HGMU.rock||(HGMU.rock=new THREE.DodecahedronGeometry(1,0)),rm=HGMU.rockM||(HGMU.rockM=new THREE.MeshStandardMaterial({color:0x5a5048,roughness:1,flatShading:true}));
 for(let i=0;i<12;i++){const m=new THREE.Mesh(rg,rm),a=Math.random()*6.283,s=.06+Math.random()*.16;m.scale.set(s,s*.8,s);m.position.set(x+Math.cos(a)*.6,y+.1,z+Math.sin(a)*.6);m.castShadow=false;m.userData.nr=1;sc.add(m);fx.parts.push({m,vx:Math.cos(a)*(1.5+Math.random()*3),vz:Math.sin(a)*(1.5+Math.random()*3),vy:4+Math.random()*5,r:(Math.random()-.5)*12})}
 fx.puff=0;HGMU.fx.push(fx);try{HGSND.rumble();snd(42,1.2,'sawtooth',.2)}catch(e){}const d=Math.hypot(x-P.x,z-P.z);if(d<40)try{shk=Math.min(.09,shk+.05*(1-d/40))}catch(e){}return fx}
function hgMuttFxUpd(dt){for(let i=HGMU.fx.length-1;i>=0;i--){const f=HGMU.fx[i];f.t+=dt;const t=f.t;
  f.cr.material.opacity=Math.min(1,t*3)*(t<2.2?1:Math.max(0,1-(t-2.2)/1.8))*(.8+.2*Math.sin(t*25));f.cr.scale.setScalar(.6+Math.min(.5,t*.6));f.sd.material.opacity=Math.min(.55,t*.8)*(t<7?1:Math.max(0,1-(t-7)/3));
  if(t<1.6){f.puff-=dt;if(f.puff<=0&&typeof hgSpr==='function'){f.puff=.03;for(let k=0;k<5;k++){const a=Math.random()*6.283,r=Math.random()*1.4;hgSpr(f.x+Math.cos(a)*r,f.y+.15,f.z+Math.sin(a)*r,Math.cos(a)*(.6+Math.random()*1.6),1.2+Math.random()*2.6,Math.sin(a)*(.6+Math.random()*1.6),1.6+Math.random()*1.4,.5+Math.random()*.6,[.36,.29,.22],1);if(k<1&&t<.9)hgSpr(f.x+Math.cos(a)*r*.3,f.y+.1,f.z+Math.sin(a)*r*.3,Math.cos(a)*2.5,2.5+Math.random()*3,Math.sin(a)*2.5,.35,.035,[1,.35,.08],0)}}}
  for(const q of f.parts){if(!q.m.parent)continue;q.vy-=14*dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;q.m.rotation.x+=q.r*dt;q.m.rotation.z+=q.r*dt;const g=hgG(q.m.position.x,q.m.position.z);if(q.m.position.y<g){q.m.position.y=g;q.vx*=.4;q.vz*=.4;q.vy=Math.abs(q.vy)*.25;q.r*=.5}if(t>6)q.m.scale.multiplyScalar(1-dt*1.5)}
  if(t>10){sc.remove(f.cr,f.sd);f.parts.forEach(q=>sc.remove(q.m));f.cr.geometry.dispose();f.cr.material.dispose();f.sd.material.dispose();HGMU.fx.splice(i,1)}}}
/* ---------- the game side: summon, hunt, bite, die, go back into the ground ---------- */
function hgMuttAdd(x,z,id,yaw){const mid=id||HGMU.id++,v=hgMuttMake(mid%3),m={id:mid,ak:0,at:0,aD:1,blood:0,dT:99,x,z,y:hgG(x,z),yaw:yaw==null?Math.random()*6.283:yaw,hp:HGMU_HP,st:0,t:0,tg:null,tgT:0,atk:0,ph:Math.random()*6,sp:0,v,fx:hgMuttRiseFx(x,z),howl:0,gT:2+Math.random()*4};
 v.g.position.set(x,m.y-2.4,z);v.g.rotation.y=m.yaw;sc.add(v.g);HGMU.list.push(m);return m}
function hgMuttTargets(){const L=[];if(P.alive&&HGM.ph==='play'&&!HGM.view&&!(HGM.spec&&HGM.spec.on))L.push({me:1,x:P.x,z:P.z,y:P.y});for(const b of HGM.bots)if(!b.dead)L.push({b,x:b.x,z:b.z,y:b.y});return L}
function hgMuttSpot(cx,cz){const Z=(HGM.ze||170)-4;for(let k=0;k<30;k++){const a=Math.random()*6.283,r=10+Math.random()*14,x=Math.max(-Z,Math.min(Z,cx+Math.cos(a)*r)),z=Math.max(-Z,Math.min(Z,cz+Math.sin(a)*r));if(hgHit(x,z,.9))continue;if(hgDepth(x,z)>0||(typeof hgPond==='function'&&hgPond(x,z,1)))continue;if(HGM.vol&&typeof hgOnLava==='function'&&hgOnLava(x,z))continue;return[x,z]}return null}
function hgMuttSpawn(n,gore){if(!(HGM.on&&HGM.map&&(HGM.ph==='play'||HGM.ph==='dead')))return toast('WAIT FOR THE GAMES TO BEGIN');n=Math.max(1,Math.min(20,n|0));const room=30-HGMU.list.filter(m=>m.st<2).length;n=Math.min(n,room);if(n<=0)return toast('THE ARENA HAS ENOUGH MUTTS');
 const T=hgMuttTargets();let made=0;for(let i=0;i<n;i++){const t=T.length?T[(Math.random()*T.length)|0]:{x:0,z:0},s=hgMuttSpot(t.x,t.z)||hgMuttSpot(0,0);if(!s)continue;const m=hgMuttAdd(s[0],s[1]);m.yaw=Math.atan2(t.x-s[0],t.z-s[1]);m.v.g.rotation.y=m.yaw;m.st=0;m.t=-i*.35;if(gore&&HGMU_GORE.includes(gore))m.gore=gore;made++}
 toast(made===1?'THE GAMEMAKERS HAVE RELEASED A WOLF MUTT':'THE GAMEMAKERS HAVE RELEASED '+made+' WOLF MUTTS');try{HGSND.gong()}catch(e){}}
function hgMuttClear(){let n=0;for(const m of HGMU.list)if(m.st<3){if(m.carry)hgMuttEv(['D',m.id],1);m.maul=null;m.ak=0;if(m.st!==2)n++;m.st=3;m.t=0;hgMuttRiseFx(m.x,m.z)}if(n)toast('THE MUTTS SINK BACK INTO THE GROUND')}
function hgMuttHurt(m,d,dx,dz){if(!m||m.st!==1&&m.st!==0)return;if(m.st===0&&m.t<1.2)return;m.hp-=d;try{hgBlood(m.x,m.y+.9,m.z,dx||0,dz||0,Math.min(26,6+d/6))}catch(e){}hgMuttGrowl(m.x,m.z);
 if(m.hp<=0){if(m.carry)hgMuttEv(['D',m.id],1);m.maul=null;m.ak=0;m.st=2;m.t=0;try{snd(260,.5,'triangle',.18);snd(180,.6,'sine',.12)}catch(e){}toast('A WOLF MUTT IS DEAD')}}
/* ---------- sounds: bites, claws, tearing ---------- */
function hgMuttNoise(d,f,q,v,x,z,f2){try{const ac=getAC();if(!ac)return;const dist=Math.hypot(x-P.x,z-P.z),vv=v*Math.max(0,1-dist/45)*(S.vol==null?1:S.vol);if(vv<.004)return;const n=(ac.sampleRate*d)|0,b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
 const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;fl.type='bandpass';fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);fl.Q.value=q;g.gain.value=vv;s.connect(fl);fl.connect(g);g.connect(ac.destination);s.start()}catch(e){}}
function hgMuttSnd(k,x,z){const d=Math.hypot(x-P.x,z-P.z);if(d>45)return;const a=1-d/45;try{
 if(k==='bite'){hgMuttNoise(.09,2600,1.2,.5,x,z);hgMuttNoise(.18,500,2,.35,x,z,180);snd(95,.12,'square',.16*a);snd(140,.25,'sawtooth',.12*a)}
 else if(k==='claw'){hgMuttNoise(.22,3400,.9,.45,x,z,900);setTimeout(()=>hgMuttNoise(.2,3000,.9,.42,x,z,800),130);setTimeout(()=>hgMuttNoise(.3,700,1.5,.3,x,z,250),60)}
 else if(k==='snarl'){snd(118,.5,'sawtooth',.13*a);snd(84,.55,'sawtooth',.1*a);hgMuttNoise(.45,420,3,.12,x,z,300)}
 else if(k==='tear'){hgMuttNoise(.35,900,1.4,.4,x,z,260);snd(70+Math.random()*20,.3,'sawtooth',.1*a)}
 else if(k==='crunch'){hgMuttNoise(.12,1800,1,.55,x,z,400);hgMuttNoise(.25,300,2.5,.35,x,z,120)}}catch(e){}}
/* ---------- what you see when a wolf gets you: claw rakes or a bite ring, a red rim, the screen shakes ---------- */
const hgMuttScr=document.createElement('canvas');hgMuttScr.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:38;opacity:0';document.body.appendChild(hgMuttScr);
function hgMuttScreen(kind){try{const c=hgMuttScr,W=c.width=Math.min(1280,innerWidth||800),H=c.height=Math.max(1,Math.round(W*(innerHeight||600)/(innerWidth||800))),g=c.getContext('2d'),R=Math.random;g.clearRect(0,0,W,H);
 const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.22,W/2,H/2,Math.max(W,H)*.72);vg.addColorStop(0,'rgba(120,0,0,0)');vg.addColorStop(1,'rgba(105,0,2,.62)');g.fillStyle=vg;g.fillRect(0,0,W,H);
 const drip=(x,y,l,w)=>{g.strokeStyle='rgba(88,0,4,.85)';g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y+l);g.stroke();g.fillStyle='rgba(88,0,4,.9)';g.beginPath();g.arc(x,y+l,w*.9,0,6.283);g.fill()};
 if(kind===2){/* claws: three or four ragged rakes across the view */const n=3+(R()<.5?1:0),a=(R()<.5?1:-1)*(.55+R()*.5),cx=W*(.35+R()*.3),cy=H*(.4+R()*.2),L=Math.min(W,H)*(.75+R()*.3),gap=Math.min(W,H)*.075,dx=Math.cos(a),dy=Math.sin(a),px=-dy,py=dx;
  for(let k=0;k<n;k++){const o=(k-(n-1)/2)*gap*(1+R()*.2),x0=cx-dx*L/2+px*o,y0=cy-dy*L/2+py*o,x1=cx+dx*L/2+px*o+(R()-.5)*20,y1=cy+dy*L/2+py*o+(R()-.5)*20,w=Math.min(W,H)*(.011+R()*.006),N=30;
   g.beginPath();for(let i=0;i<=N;i++){const t=i/N,wd=w*Math.pow(Math.sin(t*Math.PI),.6)*(.75+R()*.5);g.lineTo(x0+(x1-x0)*t+px*wd,y0+(y1-y0)*t+py*wd)}for(let i=N;i>=0;i--){const t=i/N,wd=w*Math.pow(Math.sin(t*Math.PI),.6)*(.55+R()*.4);g.lineTo(x0+(x1-x0)*t-px*wd,y0+(y1-y0)*t-py*wd)}g.closePath();
   const lg=g.createLinearGradient(x0+px*w,y0+py*w,x0-px*w,y0-py*w);lg.addColorStop(0,'rgba(140,8,10,.95)');lg.addColorStop(.5,'rgba(48,0,2,.97)');lg.addColorStop(1,'rgba(120,6,8,.95)');g.fillStyle=lg;g.fill();g.strokeStyle='rgba(215,60,55,.45)';g.lineWidth=1.2;g.stroke();
   for(let i=0;i<5;i++){const t=.15+R()*.7;drip(x0+(x1-x0)*t,y0+(y1-y0)*t+w*.5,10+R()*H*.12,1.5+R()*2.5)}}}
 else{/* bite: two arcs of tooth marks, top and bottom, with smears and drips */const cx=W*(.4+R()*.2),cy=H*(.45+R()*.15),rx=Math.min(W,H)*.34,ry=rx*.55;
  for(const s of[-1,1])for(let i=0;i<11;i++){const t=(i/10-.5)*2.3,x=cx+Math.sin(t)*rx,y=cy+s*Math.cos(t)*ry,big=(i===2||i===8),r=Math.min(W,H)*(big?.028:.014)*(.8+R()*.4);
   g.fillStyle='rgba(70,0,3,.95)';g.beginPath();g.moveTo(x-r*.7,y);g.lineTo(x+r*.7,y);g.lineTo(x,y+s*-r*1.8);g.closePath();g.fill();const sg=g.createRadialGradient(x,y,0,x,y,r*2.4);sg.addColorStop(0,'rgba(130,6,8,.7)');sg.addColorStop(1,'rgba(130,6,8,0)');g.fillStyle=sg;g.fillRect(x-r*2.4,y-r*2.4,r*4.8,r*4.8);if(R()<.6)drip(x,y,8+R()*H*.14,1.5+R()*2.5)}}
 for(let i=0;i<26;i++){const x=R()*W,y=R()*H,r=1+R()*R()*9;g.fillStyle='rgba('+(80+R()*50|0)+',0,3,'+(.5+R()*.4)+')';g.beginPath();g.arc(x,y,r,0,6.283);g.fill()}
 HGMU.scrT=kind===2?1.9:1.6;HGMU.scrK=1;try{HGM.shk=Math.max(HGM.shk||0,.32);shk=Math.min(.12,shk+.08)}catch(e){}}catch(e){}}
function hgMuttScrUpd(dt){if(!(HGMU.scrT>0))return;HGMU.scrT-=dt;hgMuttScr.style.opacity=Math.max(0,Math.min(1,HGMU.scrT/.9)).toFixed(3);if(HGMU.scrT<=0)hgMuttScr.style.opacity=0}
/* ---------- gore: chunks that fly, events the host sends so everyone sees the same thing ---------- */
const HGMU_GORE=['random','throat','limbs','drag','frenzy'],HGMU_GN={random:'RANDOM',throat:'THROAT TORN OUT',limbs:'LIMBS RIPPED OFF',drag:'DRAGGED AND MAULED',frenzy:'PACK FRENZY'};
function hgMuttGib(x,y,z,n,dx,dz){if(!HGM.parts)return;const G=HGMU.gibG||(HGMU.gibG=[new THREE.DodecahedronGeometry(1,0),new THREE.IcosahedronGeometry(1,0)]),M=HGMU.gibM||(HGMU.gibM=[new THREE.MeshStandardMaterial({color:0x5c0508,roughness:.3}),new THREE.MeshStandardMaterial({color:0x8a2a2a,roughness:.45}),new THREE.MeshStandardMaterial({color:0x3a0204,roughness:.25})]);
 for(let i=0;i<n;i++){const m=new THREE.Mesh(G[i%2],M[(Math.random()*3)|0]),s=.025+Math.random()*.05;m.scale.set(s*(1+Math.random()),s,s*(1+Math.random()*.6));m.position.set(x+(Math.random()-.5)*.2,y,z+(Math.random()-.5)*.2);m.castShadow=false;m.userData.nr=1;sc.add(m);if(HGM.parts.length>40){const q=HGM.parts.shift();sc.remove(q.m)}
  HGM.parts.push({m,v:new THREE.Vector3((dx||0)*2+(Math.random()-.5)*4,2+Math.random()*4,(dz||0)*2+(Math.random()-.5)*4),w:new THREE.Vector3(Math.random()*14-7,Math.random()*14-7,Math.random()*14-7),rest:0})}}
function hgMuttSpurt(x,y,z,dx,dz,amt,pool){try{if(typeof hgBloodFx==='function')hgBloodFx(x,y,z,dx,dz,amt);hgBlood(x,y,z,dx,dz,amt,!!pool)}catch(e){}}
function hgMuttBotBySlot(s){if(s===HGM.me&&!(HGM.net&&HGN.mode!=='host'))return null;return HGM.bots.find(b=>b.slot===s)||null}
function hgMuttWounds(b){if(!b)return;try{for(const k of['tf','tb','al','ar','ll','lr','fc'])hgWoundSet(b,k,3);if(b.tears)b.tears.forEach(t=>t.visible=true)}catch(e){}}
/* the jaw carries a torn-off limb */
function hgMuttCarry(m,part){if(!m||!HGM.parts.length)return;const p=HGM.parts[HGM.parts.length-1];if(!p||!p.m||p.m.userData.mutC)return;HGM.parts.pop();p.m.userData.mutC=1;try{m.v.g.updateMatrixWorld(true);m.v.jaw.attach(p.m);p.m.position.set(.03,-.02,.28);p.m.rotation.set(0,Math.PI/2,part==='lL'||part==='lR'?1.4:1.2);m.carry=p}catch(e){HGM.parts.push(p)}}
function hgMuttDrop(m){const p=m&&m.carry;if(!p)return;m.carry=null;try{sc.attach(p.m);p.rest=0;p.v.set(Math.sin(m.yaw)*1.5,1.5,Math.cos(m.yaw)*1.5);p.w.set(3,2,1);HGM.parts.push(p)}catch(e){}}
/* one gore event: run it here and (on the host) queue it for everyone else */
function hgMuttEv(e,send){const[k]=e;try{
 if(k==='W')hgMuttWounds(hgMuttBotBySlot(e[1]));
 else if(k==='S'){const b=hgMuttBotBySlot(e[1]);if(b&&!(b.sev&&b.sev[e[2]])){hgSever(b,e[2],e[4]||0,e[5]||0);hgMuttSnd('crunch',b.x,b.z);if(e[3])hgMuttCarry(HGMU.list.find(q=>q.id===e[3]),e[2])}}
 else if(k==='D')hgMuttDrop(HGMU.list.find(q=>q.id===e[1]));
 else if(k==='G')hgMuttGib(e[1],e[2],e[3],e[4],e[5],e[6]);
 else if(k==='B')hgMuttSpurt(e[1],e[2],e[3],e[4],e[5],e[6],e[7]);
 else if(k==='M'){const b=hgMuttBotBySlot(e[1]);if(b){b.x=e[2];b.z=e[3];b.y=hgG(b.x,b.z);if(typeof hgSmear==='function')hgSmear(b.x,b.z,e[4],e[5],.8)}}}catch(er){console.error('muttev',er)}
 if(send){const r=x=>Math.round(x*100)/100;HGMU.ev.push([++HGMU.seq,HGM.clock||0].concat(e.map(v=>typeof v==='number'?r(v):v)));if(HGMU.ev.length>40)HGMU.ev.shift()}}
/* ---------- the host (or an offline game) runs the wolves ---------- */
function hgMuttTgPos(t){return t.me?{x:P.x,y:P.y,z:P.z}:{x:t.b.x,y:t.b.y,z:t.b.z}}
function hgMuttAI(m,dt){const Z=(HGM.ze||170)-1.5;m.tgT-=dt;
 if(m.maul){hgMuttMaul(m,dt);m.x=Math.max(-Z,Math.min(Z,m.x));m.z=Math.max(-Z,Math.min(Z,m.z));return}
 if(!m.ak&&(m.tgT<=0||!m.tg||(m.tg.b&&m.tg.b.dead)||(m.tg.me&&!P.alive))){m.tgT=1;let best=null,bd=130;for(const t of hgMuttTargets()){const d=Math.hypot(t.x-m.x,t.z-m.z);if(d<bd){bd=d;best=t}}m.tg=best}
 const t=m.tg;let want=0;
 if(t){const q=hgMuttTgPos(t),dx=q.x-m.x,dz=q.z-m.z,d=Math.hypot(dx,dz),ty=Math.atan2(dx,dz);let dy=ty-m.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));m.yaw+=dy*Math.min(1,dt*(m.ak?3:6));m.dT=d;
  m.atk-=dt;
  if(m.ak){m.at+=dt;want=d>1.1?(m.ak===1?(m.at>.25&&m.at<.5?9:1.5):m.at<.6?HGMU_SPD*.55:0):0;if(!m.hitDone&&m.at>=m.aHit){m.hitDone=1;hgMuttStrike(m)}if(m.at>=m.aD){m.ak=0;m.at=0}}
  else{want=d>1.55?HGMU_SPD*(d<5?.6:1):0;
   if(d<2.35&&m.atk<=0&&Math.abs(dy)<.75&&Math.abs(q.y-m.y)<1.8){const k=d>1.85||Math.random()<.4?2:1;m.ak=k;m.at=0;m.aD=k===1?.8:1;m.aHit=k===1?.36:.56;m.hitDone=0;m.atT=t;m.atk=m.aD+.3+Math.random()*.5;hgMuttSnd('snarl',m.x,m.z)}}}
 m.sp+=(want-m.sp)*Math.min(1,dt*4);hgMuttStep(m,m.yaw,m.sp,dt);
 m.x=Math.max(-Z,Math.min(Z,m.x));m.z=Math.max(-Z,Math.min(Z,m.z));
 /* tributes being bitten fight back with what they hold */
 for(const b of HGM.bots){if(b.dead||b.human)continue;const d=Math.hypot(b.x-m.x,b.z-m.z);if(d>2.6)continue;if(b.mutF!==m&&d>1.8)continue;b.mfT=(b.mfT||0)-dt;if(b.mfT<=0){b.mfT=.85+Math.random()*.4;const it=b.wep&&HGIT[b.wep];hgMuttHurt(m,it&&it.dmg?it.dmg*.9:10,(m.x-b.x)/(d||1),(m.z-b.z)/(d||1));try{b.atkT=.4}catch(e){}}}}
function hgMuttStep(m,yaw,sp,dt){if(Math.abs(sp)<.05)return;for(const off of[0,.5,-.5,1,-1,1.6,-1.6]){const a=yaw+off,nx=m.x+Math.sin(a)*sp*dt,nz=m.z+Math.cos(a)*sp*dt;if(!hgHit(nx,nz,.45)&&hgDepth(nx,nz)<=.6){m.x=nx;m.z=nz;if(off)m.yaw+=off*dt*2;return 1}}m.sp*=.5;return 0}
/* the moment the teeth or claws land */
function hgMuttStrike(m){const t=m.atT;if(!t||(t.b&&t.b.dead)||(t.me&&!P.alive))return;const q=hgMuttTgPos(t),dx=q.x-m.x,dz=q.z-m.z,d=Math.hypot(dx,dz)||1;if(d>3.2||Math.abs(q.y-m.y)>1.9)return;
 const bite=m.ak===1,dmg=bite?HGMU_BITE+Math.random()*8:24+Math.random()*8,ux=dx/d,uz=dz/d,hy=q.y+(bite?.7+Math.random()*.6:1.15);
 hgMuttSnd(bite?'bite':'claw',m.x,m.z);hgMuttSpurt(q.x-ux*.2,hy,q.z-uz*.2,ux,uz,bite?20:16);m.blood=Math.min(1,(m.blood||0)+(bite?.35:.15));
 if(t.me){hgHitP(dmg,m.x,m.z,P.y+(bite?.6:1.2),'A WOLF MUTT');hgMuttScreen(bite?1:2);if(!P.alive){HGM.cod='MAULED BY A WOLF MUTT';hgMuttStartMaul(m,{me:1,x:P.x,z:P.z,yaw:P.yaw})}}
 else{HGM.hz={z:bite?(Math.random()<.5?'legs':'torso'):'torso',sev:bite?.12:0};hgHurtBot(t.b,dmg,ux,uz,'A WOLF MUTT');t.b.mutF=m;if(!bite)try{hgWoundSet(t.b,Math.random()<.5?'tf':'tb',2);hgWoundSet(t.b,Math.random()<.5?'al':'ar',2)}catch(e){}
  if(t.b.dead){t.b.mutK=1;try{if(HGM.fallen&&HGM.fallen.length)HGM.fallen[HGM.fallen.length-1].how='MAULED BY A WOLF MUTT'}catch(e){}hgMuttStartMaul(m,{b:t.b})}}}
/* a kill: the wolf stays on the body; how it does so is the gore style the admin picked */
function hgMuttStartMaul(m,v){let st=m.gore||HGMU.gore||'random';if(st==='random')st=['throat','limbs','drag','frenzy'][(Math.random()*4)|0];
 const q=Object.assign({t:0,st,dur:st==='frenzy'?5.5:st==='drag'?6:4.5,step:0,tick:0,moved:0},v);m.maul=q;m.ak=0;m.sp=0;
 if(st==='frenzy'&&q.b){for(const o of HGMU.list){if(o===m||o.st!==1||o.maul)continue;if(Math.hypot(o.x-m.x,o.z-m.z)<30)o.maul=Object.assign({},q,{t:-.4-Math.random(),join:1,dur:5})}}
 if(q.b)hgMuttEv(['W',q.b.slot],1);hgMuttSnd('tear',m.x,m.z)}
/* the point the wolf goes for: the throat, or the middle of the body (bodies lie on their back, head towards their feet' heading reversed) */
function hgMuttBodyPt(q,f){const b=q.b,x=b?b.x:q.x,z=b?b.z:q.z,y=b?b.yaw+(b.sy||0):q.yaw||0;return{x:x-Math.sin(y)*f,z:z-Math.cos(y)*f}}
function hgMuttMaul(m,dt){const q=m.maul;q.t+=dt;if(q.t<0)return;const b=q.b,slot=b?b.slot:HGM.me;
 const P0=hgMuttBodyPt(q,q.st==='throat'||q.st==='drag'?1.35:q.join?.4+((m.id%3)*.35):.85),dx=P0.x-m.x,dz=P0.z-m.z,d=Math.hypot(dx,dz)||1;let dy=Math.atan2(dx,dz)-m.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));
 if(d>1.25&&!q.dragging){m.yaw+=dy*Math.min(1,dt*7);m.sp+=(HGMU_SPD*.55-m.sp)*Math.min(1,dt*4);hgMuttStep(m,m.yaw,m.sp,dt);m.ak=0;q.t=Math.min(q.t,.2);if(q.t>-1&&(q.wait=(q.wait||0)+dt)>4)m.maul=null;return}
 m.ak=3;m.at+=dt;m.yaw+=dy*Math.min(1,dt*4);if(!q.dragging)m.sp*=.8;q.tick-=dt;const by=(b?b.y:hgG(P0.x,P0.z))+.25,th=hgMuttBodyPt(q,1.35);
 if(q.tick<=0){q.tick=.32+Math.random()*.2;hgMuttEv(['B',P0.x,by,P0.z,(Math.random()-.5)*2,(Math.random()-.5)*2,q.st==='throat'?16:10,q.t>2?1:0],1);if(Math.random()<.5)hgMuttSnd(Math.random()<.5?'tear':'snarl',m.x,m.z)}
 if(b&&!q.join){
  if(q.st==='throat'&&q.t<3.6&&(q.sp=(q.sp||0)-dt)<=0){q.sp=.28;const a=Math.random()*6.283;hgMuttEv(['B',th.x,by+.1,th.z,Math.cos(a)*1.5,Math.sin(a)*1.5,18,1],1)}
  if(q.st==='limbs'){if(q.step===0&&q.t>.9){q.step=1;q.part=['aL','aR','lL','lR'][(Math.random()*4)|0];hgMuttEv(['S',slot,q.part,m.id,Math.sin(m.yaw)*-.3,Math.cos(m.yaw)*-.3],1)}if(q.step===1&&q.t>2.6){q.step=2;const p2=['aL','aR','lL','lR'].filter(p=>p!==q.part)[(Math.random()*3)|0];hgMuttEv(['S',slot,p2,0,(Math.random()-.5),(Math.random()-.5)],1);hgMuttEv(['G',P0.x,by+.2,P0.z,6,0,0],1)}}
  if(q.st==='drag'&&q.t>.7&&q.moved<4.5){q.dragging=1;const bx=-Math.sin(m.yaw),bz=-Math.cos(m.yaw),s=1.5*dt,nx=m.x+bx*s,nz=m.z+bz*s;if(!hgHit(nx,nz,.45)&&hgDepth(nx,nz)<=.6){m.x=nx;m.z=nz;m.sp=-1.5;q.moved+=s;b.x+=bx*s;b.z+=bz*s;b.y=hgG(b.x,b.z);b.cv=[0,0];q.sm=(q.sm||0)+s;if(q.sm>.35){q.sm=0;hgMuttEv(['M',slot,b.x,b.z,bx,bz],1)}}else{q.moved=9;m.sp=0}}else if(q.st==='drag'){q.dragging=0;m.sp=0}
  if(q.st==='frenzy'){if(q.step<3&&q.t>1+q.step*1.3){const parts=['aL','lR','aR','lL'],p2=parts[q.step];q.step++;hgMuttEv(['S',slot,p2,0,(Math.random()-.5)*1.5,(Math.random()-.5)*1.5],1);hgMuttEv(['G',P0.x,by+.25,P0.z,10,0,0],1);hgMuttEv(['B',P0.x,by,P0.z,0,0,30,1],1)}}}
 if(q.t>q.dur){if(m.carry)hgMuttEv(['D',m.id],1);m.maul=null;m.ak=0;m.at=0;m.tgT=0;m.sp=0}}
/* ---------- how a wolf moves: trot or gallop, crouch, bite, rear up and rake, shake a body ---------- */
function hgMuttAnim(m,dt){const v=m.v,g=v.g,t=m.t,now=performance.now()*.001;m.y+=(hgG(m.x,m.z)-m.y)*Math.min(1,dt*12);g.position.set(m.x,m.y,m.z);g.rotation.y=m.yaw;
 const fx=Math.sin(m.yaw),fz=Math.cos(m.yaw),slope=Math.atan2(hgG(m.x-fx*.75,m.z-fz*.75)-hgG(m.x+fx*.75,m.z+fz*.75),1.5)*.85;
 v.rig.rotation.set(slope,0,0);v.rig.position.set(0,0,0);v.head.rotation.set(0,0,0);v.head.position.set(0,1.18,.66);v.jaw.rotation.set(.06,0,0);v.tail.rotation.set(.15,0,0);v.legs.forEach(l=>{l.u.rotation.set(0,0,0);l.k.rotation.set(0,0,0)});
 /* fur layers only close up, where you can see them */
 const near=Math.hypot(m.x-cam.position.x,m.z-cam.position.z)<34?1:0;if(near!==v.near){v.near=near;v.fur.forEach(f=>{f.geometry=near?f.userData.g1:f.userData.g0})}
 const bl=m.blood||0;v.bm.opacity+=(Math.min(.92,bl)-v.bm.opacity)*Math.min(1,dt*3);v.bm.visible=v.bm.opacity>.02;
 if(m.st===0){/* climbing out of the ground */const k=Math.max(0,Math.min(1,(t-.5)/1.4)),e=1-Math.pow(1-k,3);g.position.y=m.y-2.4*(1-e)+Math.sin(t*40)*.02*(1-e);v.rig.rotation.x=-.5*(1-e);v.legs.forEach((l,i)=>{l.u.rotation.x=(i<2?-1.1:.6)*(1-e)+Math.sin(t*14+i)*.3*(1-e);l.k.rotation.x=.6*(1-e)});
  if(t>1.9&&t<3.1){const h=Math.sin(Math.min(1,(t-1.9)/.3)*Math.PI/2)*(t>2.8?1-(t-2.8)/.3:1);v.head.rotation.x=-.9*h;v.head.position.y=1.18+.06*h;v.jaw.rotation.x=.06+.4*h;v.tail.rotation.x=-.1}if(t>1.9&&!m.howl){m.howl=1;hgMuttHowl(m.x,m.z,1)}g.visible=t>.3;return}
 if(m.st>=2){/* down on its side, then back into the earth */const k=Math.min(1,t/.45),e=k*k*(3-2*k);v.rig.rotation.z=1.5*e;v.rig.position.y=.2*e;v.rig.position.x=-.08*e;v.legs.forEach((l,i)=>{l.u.rotation.x=(i%2?.35:-.35)*e+Math.sin(t*20)*.15*Math.max(0,1-t)*(t<1?1:0);l.k.rotation.x=.25*e});v.head.rotation.x=.3*e;v.jaw.rotation.x=.3;v.tail.rotation.x=-.2;
  const sink=m.st===3?Math.max(0,t-.6):Math.max(0,t-5);g.position.y=m.y-Math.min(2.6,sink*1.3);return}
 const sp=Math.abs(m.sp),back=m.sp<0?-1:1,run=Math.min(1,sp/HGMU_SPD),mv=sp>.2?1:0;m.ph+=dt*(mv?(2.2+sp*1.15)*back:0);const cy=m.ph,gal=run>.55,PH=gal?[0,.11,.6,.71]:[0,.5,.5,0],A=mv*(gal?.75:.3+.45*run);
 v.legs.forEach((l,i)=>{const p=cy+PH[i]*6.283,q=Math.sin(p),fl=Math.max(0,-Math.cos(p))*(.55+.75*run)*mv;l.u.rotation.x=q*A+(l.f?-.04:.08);l.k.rotation.x=l.f?fl*1.1:fl*.7});
 v.rig.position.y=(gal?Math.abs(Math.sin(cy))*.07:Math.abs(Math.sin(cy*2))*.022)*mv+Math.sin(now*2.1+m.id)*.006;v.rig.rotation.x+=gal?Math.sin(cy)*.07:0;
 v.head.rotation.x=(.12*run-(gal?Math.sin(cy)*.08:0));v.tail.rotation.x=.2+.4*run+Math.sin(cy)*.08*mv;v.tail.rotation.y=Math.sin(now*2.2+m.id)*.14*(1-run);
 /* stalking close in: head low, lips back, a quivering snarl */
 if(!m.ak&&m.dT<6&&run<.7){const s=1-m.dT/6;v.head.rotation.x+=.3*s;v.head.position.y=1.18-.08*s;v.jaw.rotation.x=.06+.16*s+Math.sin(now*31+m.id)*.02*s;v.rig.position.y-=.05*s;v.tail.rotation.x=.05}
 if(m.ak){const u=Math.min(1,m.at/(m.aD||1));
  if(m.ak===1){/* bite: crouch with the jaws wide, lunge, snap shut, shake */const wind=Math.min(1,u/.3),strike=u<.3?0:u<.47?(u-.3)/.17:Math.max(0,1-(u-.47)/.45),e=Math.sin(Math.min(1,strike)*Math.PI/2);
   v.rig.position.y-=.07*wind*(1-e);v.rig.position.z+=.45*e;v.rig.rotation.x+=-.07*wind*(1-e)+.1*e;v.head.rotation.x=-.25*wind*(1-e)+.28*e;v.head.position.z=.66+.12*e;
   v.jaw.rotation.x=u<.4?.06+.95*Math.min(1,u/.25):u<.47?1.01*(1-(u-.4)/.07)+.06:.07;if(u>.47&&u<.9){const s2=(1-(u-.47)/.43);v.head.rotation.z=Math.sin(m.at*40)*.38*s2;v.head.rotation.y=Math.sin(m.at*29)*.22*s2}
   v.legs[0].u.rotation.x=v.legs[1].u.rotation.x=-.55*e+.15*wind*(1-e);v.legs[0].k.rotation.x=v.legs[1].k.rotation.x=.4*e;v.legs[2].u.rotation.x=v.legs[3].u.rotation.x=.45*e-.2*wind*(1-e);v.legs[2].k.rotation.x=v.legs[3].k.rotation.x=.3*wind*(1-e);v.tail.rotation.x=.45}
  else if(m.ak===2){/* claws: rear up on the hind legs, rake down with both forepaws */const up=u<.32?u/.32:u<.78?1:Math.max(0,1-(u-.78)/.22),e=Math.sin(up*Math.PI/2),a=-.68*e,c=Math.cos(a),s=Math.sin(a),Hy=.87,Hz=-.42;
   v.rig.rotation.x+=a;v.rig.position.y+=Hy-(Hy*c-Hz*s);v.rig.position.z+=Hz-(Hy*s+Hz*c)+.15*e;
   const sw=o=>{const w=(u-.3-o)/.2;return w<0?-1.7*e:w<1?-1.7+2.3*Math.sin(w*Math.PI/2):.6*e};v.legs[0].u.rotation.x=sw(0);v.legs[1].u.rotation.x=sw(.13);v.legs[0].k.rotation.x=v.legs[0].u.rotation.x<-.5?.9:.15;v.legs[1].k.rotation.x=v.legs[1].u.rotation.x<-.5?.9:.15;
   v.legs[2].u.rotation.x=v.legs[3].u.rotation.x=-.55*e;v.legs[2].k.rotation.x=v.legs[3].k.rotation.x=.5*e;v.head.rotation.x=.5*e;v.jaw.rotation.x=.06+.55*e;v.tail.rotation.x=-.1}
  else if(m.ak===3){/* on a body: head down, jaws clamped, tugging and thrashing */const tg=Math.sin(m.at*7.5);v.rig.position.z+=-.06+tg*.07;v.rig.rotation.x+=.2;v.head.rotation.x=.95+tg*.12;v.head.position.y=1.08;v.head.rotation.z=Math.sin(m.at*23)*.45;v.head.rotation.y=Math.sin(m.at*14)*.32;v.jaw.rotation.x=.2+Math.max(0,Math.sin(m.at*5))*.25;
   if(!mv){v.legs[0].u.rotation.x=v.legs[1].u.rotation.x=-.5;v.legs[0].k.rotation.x=v.legs[1].k.rotation.x=.25;v.legs[2].u.rotation.x=v.legs[3].u.rotation.x=.3;v.legs[2].k.rotation.x=v.legs[3].k.rotation.x=.25}v.tail.rotation.x=.05;v.tail.rotation.y=Math.sin(now*4)*.2}}}
function hgMuttUpd(dt){hgMuttScrUpd(dt);hgMuttFxUpd(dt);if(!HGMU.list.length&&!HGMU.net)return;const auth=!(HGM.net&&HGN.mode!=='host')&&!HGM.view;
 if(!auth)hgMuttFromNet(dt);
 for(let i=HGMU.list.length-1;i>=0;i--){const m=HGMU.list[i];m.t+=dt;if(m.t<0){m.v.g.visible=false;continue}
  if(auth){if(m.st===0&&m.t>3.2){m.st=1;m.t=0}else if(m.st===1&&HGM.ph!=='play'&&HGM.ph!=='dead'){}if(m.st===1)hgMuttAI(m,dt);if(m.st===2&&m.t>7.2||m.st===3&&m.t>2.8){if(m.carry)hgMuttEv(['D',m.id],1);sc.remove(m.v.g);HGMU.list.splice(i,1);continue}
   m.gT-=dt;if(m.st===1&&m.gT<=0){m.gT=3+Math.random()*5;hgMuttGrowl(m.x,m.z)}}
  hgMuttAnim(m,dt)}}
/* players who joined someone's game see the wolves the host runs */
function hgMuttNetEv(E){for(const e of E){if(e[0]<=HGMU.evSeen){if(HGMU.evSeen-e[0]>500)HGMU.evSeen=0;else continue}HGMU.evSeen=e[0];hgMuttEv(e.slice(1),0)}}
function hgMuttFromNet(dt){const N=HGMU.net;if(!N)return;const seen=new Set();for(const e of N){const[id,x,z,yw,st,t,ak,tg,at,bl,sp]=e;seen.add(id);let m=HGMU.list.find(q=>q.id===id);
  if(!m){if(st>=2)continue;m=hgMuttAdd(x,z,id,yw/100);if(st===1){m.fx&&(m.fx.t=9);m.v.g.position.y=hgG(x,z)}}
  const k=Math.min(1,dt*10);m.x+=(x-m.x)*k;m.z+=(z-m.z)*k;let dy=yw/100-m.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));m.yaw+=dy*k;m.sp=(sp||0)/10;m.blood=(bl||0)/10;
  let d=99;if(P.alive)d=Math.hypot(P.x-m.x,P.z-m.z);for(const b of HGM.bots)if(!b.dead)d=Math.min(d,Math.hypot(b.x-m.x,b.z-m.z));m.dT=d;
  if(st!==m.st){if(st===3&&m.st<3)hgMuttRiseFx(m.x,m.z);if(st===2&&m.st<2)try{snd(260,.5,'triangle',.18)}catch(e){}m.st=st;m.t=t}
  if(ak){if(m.ak!==ak||at/20<m.at-.25){m.ak=ak;m.at=at/20;m.aD=ak===1?.8:ak===2?1:9;m.aHit=ak===1?.36:.56;m.hitDone=m.at>=m.aHit;m.tgMe=tg===HGM.me;if(ak<3)hgMuttSnd('snarl',m.x,m.z)}}else{m.ak=0;m.at=0}
  if(m.ak&&m.ak<3){m.at+=dt;if(!m.hitDone&&m.at>=m.aHit){m.hitDone=1;hgMuttSnd(m.ak===1?'bite':'claw',m.x,m.z);if(m.tgMe&&P.alive)hgMuttScreen(m.ak)}}else if(m.ak===3)m.at+=dt}
 for(let i=HGMU.list.length-1;i>=0;i--){const m=HGMU.list[i];if(!seen.has(m.id)&&!(m.st>=2&&m.t<3)){hgMuttDrop(m);sc.remove(m.v.g);HGMU.list.splice(i,1)}}}
/* ---------- your hits: swings and arrows ---------- */
function hgMuttHit(m,d,dx,dz){if(HGM.net&&HGN.mode!=='host'){try{hgBlood(m.x,m.y+.9,m.z,dx,dz,Math.min(26,6+d/6));hgMuttGrowl(m.x,m.z)}catch(e){}hgSend({t:'hg',a:'mh',i:m.id,d:Math.round(Math.min(200,d))});return}hgMuttHurt(m,d,dx,dz)}
{const _m=hgMelee;hgMelee=function(it,style){const r=_m.apply(this,arguments);try{if(HGMU.list.length&&it&&P.alive){const F=hgFwd(),f={x:F[0],z:F[1]};for(const m of HGMU.list){if(m.st>1||(m.st===0&&m.t<1.2))continue;const dx=m.x-P.x,dz=m.z-P.z,d=Math.hypot(dx,dz);if(d>(it.rng||1.6)+.9||d<.01)continue;if((dx*f.x+dz*f.z)/d<.45)continue;if(Math.abs(m.y+.8-(P.y+1.2))>2.2)continue;hgMuttHit(m,(it.dmg||10)*(.9+Math.random()*.2),dx/d,dz/d);HGM.hit=.15}}}catch(e){console.error('muttmelee',e)}return r}}
{const _p=hgProjUpd;hgProjUpd=function(dt){try{if(HGMU.list.length)for(let i=HGM.proj.length-1;i>=0;i--){const p=HGM.proj[i],a=p.m.position;for(const m of HGMU.list){if(m.st>1||m.t<1.2&&m.st===0)continue;let hit=0;for(let s=0;s<=4;s++){const x=a.x+p.v.x*dt*s/4,y=a.y+p.v.y*dt*s/4,z=a.z+p.v.z*dt*s/4,dx=x-m.x,dz=z-m.z;if(dx*dx+dz*dz<.55&&y>m.y+.3&&y<m.y+1.7){hit=1;break}}
   if(hit){const l=Math.hypot(p.v.x,p.v.z)||1;hgMuttHit(m,p.dmg||20,p.v.x/l,p.v.z/l);HGM.hit=.15;sc.remove(p.m);HGM.proj.splice(i,1);break}}}}catch(e){console.error('muttproj',e)}return _p.apply(this,arguments)}}
/* ---------- online ---------- */
function hgMuttPub(){if(!HGMU.list.length&&!HGMU.ev.length)return undefined;const now=HGM.clock||0;HGMU.ev=HGMU.ev.filter(e=>now-e[1]<2.5);return{w:HGMU.list.filter(m=>m.t>=0).map(m=>{const tg=m.ak&&m.atT?(m.atT.me?HGM.me:m.atT.b.slot):-1;return[m.id,Math.round(m.x*10)/10,Math.round(m.z*10)/10,Math.round(m.yaw*100),m.st,Math.round(m.t*10)/10,m.ak||0,tg==null?-1:tg,Math.round((m.at||0)*20),Math.round((m.blood||0)*10),Math.round((m.sp||0)*10)]}),e:HGMU.ev.map(e=>[e[0]].concat(e.slice(2)))}}
{const _o=hgOnlineMsg;hgOnlineMsg=function(m,spec){if(m&&m.t==='hg'&&m.a==='st'&&m.s){const q=m.s.mt;HGMU.net=q&&q.w?q.w:[];if(q&&q.e)hgMuttNetEv(q.e)}if(m&&m.t==='hg'&&(m.a==='mut'||m.a==='mh')&&HGN.mode==='host'){hgMuttHostMsg(m);return}return _o(m,spec)}}
{const _h=hgHostMsg;hgHostMsg=function(m){if(m.a==='mut'||m.a==='mh'){hgMuttHostMsg(m);return}return _h(m)}}
function hgMuttHostMsg(m){if(m.a==='mut'){if((m.n|0)<=0)hgMuttClear();else hgMuttSpawn(m.n|0,HGMU_GORE.includes(m.g)?m.g:null);return}const q=HGMU.list.find(x=>x.id===(m.i|0));if(q)hgMuttHurt(q,Math.min(200,Math.max(0,+m.d||0)),0,0)}
/* ---------- the admin's buttons ---------- */
function hgMuttCmd(n){if(HGM.net&&HGN.mode!=='host'){if(HGM.view&&!HGM.guest)return toast('JOIN THE GAMES TO RELEASE MUTTS');hgSend({t:'hg',a:'mut',n,g:HGMU.gore});toast(n>0?'RELEASING MUTTS…':'SENDING THE MUTTS AWAY…');return}if(n>0)hgMuttSpawn(n,HGMU.gore);else hgMuttClear()}
(function(){try{HGMU.n=Math.max(1,Math.min(20,+localStorage.hgMuttN||3));if(HGMU_GORE.includes(localStorage.hgMuttGore))HGMU.gore=localStorage.hgMuttGore}catch(e){}
 const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:default';row.innerHTML='<span>🐺 MUTTS</span><span style="display:flex;align-items:center;gap:6px"><b data-k="-1" style="display:inline-block;width:26px;padding:3px 0;background:#3b4356;border-radius:6px;cursor:pointer">−</b><b id="hgmun" style="min-width:20px">'+HGMU.n+'</b><b data-k="1" style="display:inline-block;width:26px;padding:3px 0;background:#3b4356;border-radius:6px;cursor:pointer">+</b></span>';
 const go=document.createElement('div'),rm=document.createElement('div');go.style.background='#5a2a1a';rm.textContent='✖ REMOVE ALL MUTTS';const lab=()=>{go.textContent='🐺 SUMMON '+HGMU.n+(HGMU.n===1?' MUTT':' MUTTS');row.querySelector('#hgmun').textContent=HGMU.n};lab();
 row.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const k=e.target&&e.target.dataset&&+e.target.dataset.k;if(!k)return;HGMU.n=Math.max(1,Math.min(20,HGMU.n+k));try{localStorage.hgMuttN=HGMU.n}catch(er){}lab()});
 go.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hgMuttCmd(HGMU.n)});rm.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hgMuttCmd(0)});const gr=document.createElement('div');gr.style.background='#4a1016';const gl=()=>{gr.textContent='🩸 MUTT KILLS: '+HGMU_GN[HGMU.gore]+' ▸'};gl();gr.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();HGMU.gore=HGMU_GORE[(HGMU_GORE.indexOf(HGMU.gore)+1)%HGMU_GORE.length];try{localStorage.hgMuttGore=HGMU.gore}catch(er){}gl()});
 go.style.background='#7a2a14';go.style.border='1px solid #ff9a6a';hgAP.prepend(go,row,gr,rm)})();
/* ---------- every frame, and a clean arena for every match ---------- */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(HGM.on)hgMuttUpd(dt)}catch(e){if(!HGMU.err){HGMU.err=1;console.error('mutts',e)}}}}
function hgMuttReset(){HGMU.list.forEach(m=>{if(m.carry){sc.remove(m.carry.m);m.carry=null}sc.remove(m.v.g)});HGMU.list=[];HGMU.net=null;HGMU.ev=[];HGMU.evSeen=0;HGMU.scrT=0;hgMuttScr.style.opacity=0;HGMU.fx.forEach(f=>{sc.remove(f.cr,f.sd);f.parts.forEach(q=>sc.remove(q.m))});HGMU.fx=[]}
{const _c=hgCleanup;hgCleanup=function(){hgMuttReset();return _c.apply(this,arguments)}}
{const _s=hgStart;hgStart=function(){hgMuttReset();return _s.apply(this,arguments)}}
