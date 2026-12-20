/* ===== REAL PEOPLE: anatomically real bodies, skin, hair, jackets, living faces (MakeHuman CC0 data in hgreal.js) ===== */
const HGRL={ok:0,tx:{},geo:{},arm:{},list:[]};
const HGMALE2={HAYMITCH:1,ANDER:1,DRAVEN:1,BARRIC:1,LENNOX:1,QUILL:1,THANE:1,CALLUM:1,DARIUS:1,ALDER:1};
/* district jacket colours: muted field-jacket dyes */
const HGJK=[0x77694a,0x64403b,0x4a5763,0x435c62,0x6c6244,0x5a6066,0x47584a,0x735c43,0x747049,0x5a483e,0x4f5c4e,0x44464a];
const HGHC=[0x1a120c,0x2e1d12,0x4a2f1a,0x0f0c0b,0x6b4524,0x8a6a3c,0x3a2417,0x5a2a16];
/* lighter detail only for touch screens on Medium; High on an iPad gets the full detail of a computer */
function hgLt(){return TOUCH&&S.gfx!=='high'}
function hgRealOn(){return HGRL.ok&&S.gfx!=='low'}
function hgRTex(k,srgb){return HGRL.tx[k]||hgQuiet(()=>hgRTex0(k,srgb))}
function hgRTex0(k,srgb){const t=new THREE.TextureLoader().load(window.HGREAL.tx[k]);if(srgb!==0)t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return HGRL.tx[k]=t}
function hgRealPrep(){if(HGRL.ok||!window.HGREAL)return;const D=window.HGREAL.hum,U=b=>new Uint16Array(hgB64(b));HGRL.sh={};
 for(const n in D.parts){const p=D.parts[n],uv=new Float32Array(p.n*2),q=U(p.uv);for(let i=0;i<q.length;i++)uv[i]=q[i]/65535;HGRL.sh[n]={n:p.n,uv:new THREE.BufferAttribute(uv,2),i:new THREE.BufferAttribute(U(p.i),1),si:new THREE.BufferAttribute(new Uint8Array(hgB64(p.si)),4),sw:new THREE.BufferAttribute(new Uint8Array(hgB64(p.sw)),4,true)}}
 HGRL.mo={};for(const g in D.mo){HGRL.mo[g]={};for(const n in D.mo[g])HGRL.mo[g][n]=D.mo[g][n].map(m=>{const a=new Float32Array(D.parts[n].n*3),ix=U(m.ix),d=new Int16Array(hgB64(m.d));for(let i=0;i<ix.length;i++)for(let k=0;k<3;k++)a[ix[i]*3+k]=d[i*3+k]/32767*m.s;return new THREE.BufferAttribute(a,3)})}
 HGRL.ok=1}
function hgRGeo(id,n){const k=id+n;if(HGRL.geo[k])return HGRL.geo[k];const D=window.HGREAL.hum,I=D.id[id],p=I.p[n],s=HGRL.sh[n],q=new Uint16Array(hgB64(p.v)),o=new Int8Array(hgB64(p.o)),pos=new Float32Array(s.n*3),nor=new Float32Array(s.n*3);
 for(let i=0;i<s.n*3;i++){const c=i%3;pos[i]=p.mn[c]+(p.mx[c]-p.mn[c])*q[i]/65535;nor[i]=o[i]/127}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',s.uv);g.setAttribute('skinIndex',s.si);g.setAttribute('skinWeight',s.sw);g.setIndex(s.i);
 const m=HGRL.mo[I.g][n];if(m){g.morphAttributes.position=m;g.morphTargetsRelative=true}
 g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.95,0),1.35);return HGRL.geo[k]=g}
const hgLin=h=>new THREE.Color(h).convertSRGBToLinear();
/* shared shader pieces: blood soaks in around every wound, dirt builds up over the days */
const HGSHV='\nvarying vec3 vBP;',HGSHF=`
varying vec3 vBP;uniform vec4 uW[7];uniform float uDirt;
float hgh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float hgn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hgh(i),hgh(i+vec3(1,0,0)),f.x),mix(hgh(i+vec3(0,1,0)),hgh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hgh(i+vec3(0,0,1)),hgh(i+vec3(1,0,1)),f.x),mix(hgh(i+vec3(0,1,1)),hgh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float hgCore;float hgBld(){float b=0.;hgCore=0.;float n=hgn(vBP*26.)*.6+hgn(vBP*71.)*.4,dr=hgn(vec3(vBP.x*62.,vBP.y*3.,vBP.z*62.));for(int i=0;i<7;i++){float r=uW[i].w;if(r<.004)continue;vec3 d=vBP-uW[i].xyz;float below=step(d.y,0.);vec3 e=d;e.y*=mix(1.25,.62,below);b=max(b,smoothstep(r,r*.45,length(e)+(n-.5)*r*1.1));
 float hz=length(d.xz);b=max(b,below*smoothstep(.50,.62,dr)*smoothstep(r*1.1,r*.3,hz)*smoothstep(r*3.2,r*.4,-d.y)*.95);
 vec3 g=vec3(d.x*.9+d.y*.5,d.y*.75-d.x*.45,d.z);float gl=abs(g.y)+(n-.5)*.018,gw=r*.13*(1.-smoothstep(r*.15,r*.52,abs(g.x)));if(r>.05)hgCore=max(hgCore,smoothstep(gw,gw*.35,gl)*step(.001,gw));}return b;}
float hgDrt(){return clamp((hgn(vBP*9.)*.55+hgn(vBP*31.)*.45-.62+uDirt*.75+max(0.,.35-vBP.y)*uDirt*1.4)*2.2,0.,1.)*min(1.,uDirt*2.);}`;
function hgPatch(m,key,u,frag,rough){m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,u);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>'+HGSHV).replace('#include <begin_vertex>','#include <begin_vertex>\nvBP=position;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+HGSHF).replace('#include <map_fragment>','#include <map_fragment>\nfloat hgB=hgBld(),hgD=hgDrt();'+frag+'float hgE=smoothstep(.05,.45,hgCore)*(1.-smoothstep(.55,.95,hgCore));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.20,.014,.012),vec3(.035,.002,.003),smoothstep(.6,1.,hgCore))*(.7+.7*hgn(vBP*140.)),smoothstep(.1,.5,hgCore));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.07,.055),hgE*.55);').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+rough)};m.customProgramCacheKey=()=>key;return m}
function hgRMats(r,o){const u=r.u={uW:{value:Array.from({length:7},()=>new THREE.Vector4(0,0,0,0))},uDirt:{value:.05}};const bl='diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.24,.17)*dot(diffuseColor.rgb,vec3(.6))*.9,hgD*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.004,.005)*(.55+.6*hgn(vBP*40.)),hgB*BL);';
 const sk=hgPatch(new THREE.MeshStandardMaterial({map:hgRTex('sk_'+o.skin),bumpMap:hgRTex('skbump',0),bumpScale:.0016,roughness:.56,skinning:true,morphTargets:true}),'hgskin',u,bl.replace('BL','.92')+'\nfloat hgV=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));diffuseColor.rgb*=1.+vec3(.22,.03,.0)*hgV;','roughnessFactor=mix(roughnessFactor,.18,max(hgB*.85,hgCore));');
 const cu=Object.assign({cJ:{value:hgLin(o.jacket)},cS:{value:hgLin(o.shirt)},cP:{value:hgLin(o.pants)}},u);
 const cl=new THREE.MeshStandardMaterial({map:hgRTex('cloth',0),normalMap:hgRTex('clothn',0),normalScale:new THREE.Vector2(1.1,1.1),roughness:.88,skinning:true,side:THREE.DoubleSide});
 hgPatch(cl,'hgcloth',cu,'float hgS=texelColor.r*2.;hgS*=hgS;float hgM=texelColor.g;vec3 hgC=hgM>.75?cJ:hgM>.25?cS:cP;diffuseColor.rgb=hgC*hgS;'+bl.replace('BL','.9'),'roughnessFactor=mix(roughnessFactor,.26,max(hgB*.8,hgCore));');
 {const ob=cl.onBeforeCompile;cl.onBeforeCompile=sh=>{ob(sh);sh.fragmentShader=sh.fragmentShader.replace('uniform vec4 uW[7];','uniform vec4 uW[7];uniform vec3 cJ,cS,cP;')}}
 const shoe=new THREE.MeshStandardMaterial({map:hgRTex('shoe'),roughness:.62,skinning:true});
 const eye=new THREE.MeshStandardMaterial({map:hgRTex('eye_'+o.eye),roughness:.12,skinning:true,morphTargets:true});
 const lash=new THREE.MeshStandardMaterial({map:hgRTex('lash'),color:0x0a0806,transparent:true,opacity:.8,alphaTest:.05,depthWrite:false,roughness:1,skinning:true,morphTargets:true,side:THREE.DoubleSide});
 const brow=new THREE.MeshStandardMaterial({map:hgRTex('brow'),color:hgLin(o.hairC).multiplyScalar(.9),transparent:true,alphaTest:.06,depthWrite:false,roughness:.9,skinning:true,morphTargets:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1});
 const hair=new THREE.MeshStandardMaterial({map:hgRTex(o.hair),color:hgLin(o.hairC).multiplyScalar(1.5),alphaTest:.42,roughness:.5,skinning:true,side:THREE.DoubleSide});
 return{skin:sk,cloth:cl,shoe,eye,lash,brow,hair}}
function hgWho(slot,dist){const ID=window.HGREAL.hum.id,nm=(slot<23||!window.HGNAMES2)?null:window.HGNAMES2[(slot-23)%window.HGNAMES2.length],male=nm?!!HGMALE2[nm]:slot%2===0,h=n=>{const x=Math.sin((slot*131+dist*17+3)*12.9898+n*78.233)*43758.5453;return x-Math.floor(x)};
 const pool=ID.map((x,i)=>i).filter(i=>(ID[i].g==='m')===male),id=pool[((slot>>1)+(dist>>1)*0)%pool.length];
 const SK=[['young_caucasian_male','middleage_caucasian_male'],['young_african_male'],['young_asian_male'],['young_caucasian_male2'],['young_african_male','young_caucasian_male2'],['young_caucasian_male','middleage_caucasian_male'],['young_caucasian_female'],['young_african_female'],['young_asian_female'],['young_caucasian_female2'],['young_african_female','young_caucasian_female2'],['young_caucasian_female2','young_caucasian_female']][id];
 const dark=[1,2,4,7,8,10].includes(id),hc=dark?HGHC[[0,3,1][(h(2)*3)|0]]:HGHC[(h(2)*8)|0];
 return{id,v2:(slot>>1)%(pool.length*2)>=pool.length?1:0,skin:SK[((slot>>1)%(pool.length*2)>=pool.length?1:0)%SK.length],eye:dark?['brown','brownlight'][(h(3)*2)|0]:['brown','blue','green','brownlight'][(h(3)*4)|0],hair:ID[id].hair,hairC:hc,jacket:HGJK[(dist-1)%12],shirt:[0x2a2a2c,0x4a463e,0x39424a,0x5a554a][(h(4)*4)|0],pants:[0x3a362e,0x2c2f33,0x4a4234,0x33382e][(h(5)*4)|0]}}
/* turn a tribute into a real person: the same joints, a real body round them */
function hgRealize(r,slot,dist){if(r.rl)return;const o=hgWho(slot,dist),I=window.HGREAL.hum.id[o.id],pv=I.piv,J=n=>new THREE.Vector3(pv[n][0],pv[n][1],pv[n][2]);
 const strip=n=>{for(let i=n.children.length-1;i>=0;i--){const c=n.children[i];if(c.isMesh)n.remove(c)}};[r.body,r.head,r.lL,r.lR,r.lL.K,r.lR.K,r.aL,r.aR,r.aL.E,r.aR.E].forEach(strip);
 const B0=new THREE.Vector3(0,.92,0);r.head.position.copy(J('head')).sub(B0);
 [['aL','eL'],['aR','eR']].forEach(([a,e])=>{const A=r[a];r.body.add(A);A.position.copy(J(a)).sub(B0);A.E.position.copy(J(e)).sub(J(a))});
 [['lL','kL'],['lR','kR']].forEach(([a,e])=>{const A=r[a];A.position.copy(J(a));A.K.position.copy(J(e)).sub(J(a))});
 const bones=[r.body,r.head,r.aL,r.aL.E,r.aR,r.aR.E,r.lL,r.lL.K,r.lR,r.lR.K],at=[B0,J('head'),J('aL'),J('eL'),J('aR'),J('eR'),J('lL'),J('kL'),J('lR'),J('kR')];
 const sk=new THREE.Skeleton(bones,at.map(p=>new THREE.Matrix4().makeTranslation(-p.x,-p.y,-p.z))),mt=hgRMats(r,o),ms={};
 for(const n of['skin','cloth','shoe','eye','lash','brow',o.hair]){const k=n.startsWith('hair')?'hair':n,m=new THREE.SkinnedMesh(hgRGeo(o.id,n),mt[k]);m.bind(sk,new THREE.Matrix4());m.castShadow=k!=='lash'&&k!=='brow'&&k!=='eye';m.receiveShadow=true;if(k==='brow')m.renderOrder=1;r.g.add(m);ms[k]=m}
 const f=n=>{const O=new THREE.Object3D();O.userData={part:'t',lvl:0,v:0};return O};
 r.wm={};r.wl={};['tf','tb','al','ar','ll','lr','fc'].forEach(k=>{r.wm[k]=f();r.wl[k]=0});r.tears=[f(),f(),f()];r.scars={fc:f(),fl:f(),fr:f()};r.mats=[];
 const y=pv.head[1]/1.57,sd=((slot*37)%10)/10-.5;r.wp=[[sd*.14,1.22*y+sd*.1,.13],[sd*.12,1.2*y,-.12],[-.2,1.32*y,.04],[.2,1.3*y,.04],[-.13,.74*y,.08],[.13,.7*y,.08],[pv.eye[0]+.045,pv.eye[1]+.035,pv.eye[2]+.01]];r.wb=[1,1,.62,.62,.75,.75,.42];
 {const q=n=>{const x=Math.sin((slot*57+n*91)*12.9898)*43758.5453;return x-Math.floor(x)-.5};r.head.scale.set(1+q(1)*.07,1+q(2)*.055,1+q(3)*.05);const t=1+q(4)*.16;mt.skin.color.setRGB(t,t*(1+q(5)*.07),t*(1+q(6)*.10))}r.rl={o,ms,sk,f:new Float32Array(8),bt:Math.random()*4,bl:0,tk:0,ph:Math.random()*9,hy:0};r.skinC=[0xd9a77e,0x6b4630,0xd8b088,0xe0b590,0x8a5f42,0xd9a77e,0xe3b896,0x6b4630,0xe0b890,0xe3b896,0x9a6c4c,0xe0b590][o.id];r.hairC=o.hairC}
{const _d=hgDress;hgDress=function(r,i,dist){if(hgRealOn()){hgRealize(r,i,dist);return}return _d(r,i,dist)}}
/* hands: weapons sit in the palm */
{const _e=hgBotEquip;hgBotEquip=function(b,id){const w0=b.wepM,s0=b.shM,r=_e.apply(this,arguments);if(b.rl){if(b.wepM&&b.wepM!==w0){b.wepM.scale.setScalar(.82);if(HGIT[id].t==='bow'){b.wepM.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,-1),new THREE.Vector3(-1,0,0)));b.wepM.scale.setScalar(1);b.wepM.position.set(0,-.335,.055)}else{b.wepM.position.y-=.075;b.wepM.position.z+=.03}}if(b.shM&&b.shM!==s0){b.shM.position.y-=.02;b.shM.position.z+=.05}}return r}}
{const _s=hgBotSay;hgBotSay=function(b,k,t){const r=_s.apply(this,arguments);try{if(b&&b.rl&&!b.dead)b.rl.tk=Math.max(b.rl.tk,1.2+Math.min(2.6,String(t||'').length*.055))}catch(e){}return r}}
/* living faces: blinking, talking, anger in a fight, fear when hunted, pain when hit, looking at whoever is close */
function hgFace(b,dt){const L=b.rl,f=L.f,T=[0,0,0,0,0,0,0,0];L.bt-=dt;if(L.bt<0){L.bt=1.6+Math.random()*4;L.bl=.16}if(L.bl>0){L.bl-=dt;T[0]=1}
 const hurt=b.flinch>.02,fight=b.atkT>0,en=b.enemy;
 if(b.dead){T[0]=.72;T[1]=.3}
 else if(hurt){T[4]=1;T[0]*=.3}
 else if(fight){T[2]=1;T[1]=.4}
 else if(b.hp<150||b.why==='flee'&&b.sp>1){T[3]=.85}
 else if(en){T[2]=.75}
 else if(b.why==='drink'||b.drink>0){T[1]=.35}
 else if(b.ally&&b.sp<.3)T[5]=.35;
 if(L.tk>0&&!b.dead){L.tk-=dt;const q=performance.now()*.001+L.ph;T[1]=Math.max(T[1]*.4,.12+.5*Math.abs(Math.sin(q*9.3)*Math.sin(q*5.1+1)))}
 const it=b.wep&&HGIT[b.wep];T[6]=(b.shield||it&&it.t==='bow')?1:(fight&&!b.wep?1:0);T[7]=it&&it.t!=='bow'?1:(fight&&!b.wep?1:0);if(b.dead)T[6]=T[7]=.15;
 for(let i=0;i<8;i++)f[i]+=(T[i]-f[i])*Math.min(1,dt*(i===0?26:i===1?18:i>5?10:8));
 for(const k of['skin','eye','lash','brow']){const m=L.ms[k].morphTargetInfluences;for(let i=0;i<m.length;i++)m[i]=f[i]<.004?0:f[i]}
 let hy=0;if(!b.dead){let bd=9,tx,tz;const c=cam.position;{const d=Math.hypot(c.x-b.x,c.z-b.z);if(d<bd&&d>.4){bd=d;tx=c.x;tz=c.z}}if(en&&en.x!=null){tx=en.x;tz=en.z;bd=1}if(tx!=null){let a=Math.atan2(tx-b.x,tz-b.z)-b.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)<1.5)hy=Math.max(-.95,Math.min(.95,a))}}
 L.hy+=(hy-L.hy)*Math.min(1,dt*4);if(b.dead){if((b.fall||0)<1)b.head.rotation.y+=(.35-b.head.rotation.y)*Math.min(1,dt*6)}else b.head.rotation.y=L.hy;
 const w=b.wl,K=['tf','tb','al','ar','ll','lr','fc'],u=b.u.uW.value;for(let i=0;i<7;i++){const l=w[K[i]]||0,r=l?[.085,.15,.23][l-1]*b.wb[i]:0,v=u[i];if(v.w!==r){const p=b.wp[i];v.set(p[0],p[1],p[2],v.w+(r-v.w)*Math.min(1,dt*1.2))}}
 b.u.uDirt.value=Math.min(.62,.04+(HGM.clock||0)/(480*2.5)*.55)}
function hgRealUpd(dt){if(!HGRL.ok)return;for(const b of HGM.bots){if(!b.rl)continue;const d=Math.hypot(cam.position.x-b.x,cam.position.z-b.z);b.rl.far=d>30;if(d>34){b.rl.ms.lash.visible=b.rl.ms.brow.visible=false;b.rl.ac=(b.rl.ac||0)+dt;if(b.rl.ac<.25)continue;hgFace(b,b.rl.ac);b.rl.ac=0}else{b.rl.ms.lash.visible=b.rl.ms.brow.visible=true;hgFace(b,dt)}}}
/* first person: the grip sits inside the fist */
{const _s=hgSetHeld;hgSetHeld=function(){_s.apply(this,arguments);try{const G=HGM.arms;if(!G||!G.rl)return;const s=HGM.sel>=0?HGM.inv[HGM.sel]:null,it=s&&HGIT[s.id];if(!it)return;const w=G.R.E.item,l=G.L.E.item;if(w){if(it.t==='melee'||it.t==='throw')w.position.set(-.012,-.335,it.thrust?.1:.15);else{w.position.y-=.05;w.position.z+=.07}}if(l&&it.t==='bow'){w||0;l.position.y-=.05;l.position.z+=.06}}catch(e){}}}
/* ---------- your own arms: the same real sleeves and hands ---------- */
function hgArmGeo(id,n,side){const k='a'+id+n+side;if(HGRL.arm[k])return HGRL.arm[k];const g=hgRGeo(id,n),a0=side<0?2:4,si=g.attributes.skinIndex.array,sw=g.attributes.skinWeight.array,N=si.length/4,own=new Float32Array(N),el=new Float32Array(N);for(let i=0;i<N;i++)for(let c=0;c<4;c++){const q=si[i*4+c],w=sw[i*4+c]/255;if(q===a0||q===a0+1)own[i]+=w;if(q===a0+1)el[i]+=w}
 const I=g.index.array,out=[];for(let i=0;i<I.length;i+=3)if(own[I[i]]>.55&&own[I[i+1]]>.55&&own[I[i+2]]>.55&&el[I[i]]+el[I[i+1]]+el[I[i+2]]>.15)out.push(I[i],I[i+1],I[i+2]);
 const q=new THREE.BufferGeometry();['position','normal','uv'].forEach(x=>q.setAttribute(x,g.attributes[x]));const s2=new Uint8Array(N*4),w2=new Float32Array(N*4);for(let i=0;i<N;i++){s2[i*4]=0;s2[i*4+1]=1;w2[i*4]=1-el[i];w2[i*4+1]=el[i]}
 q.setAttribute('skinIndex',new THREE.BufferAttribute(s2,4));q.setAttribute('skinWeight',new THREE.BufferAttribute(w2,4));q.setIndex(out);if(g.morphAttributes.position){q.morphAttributes.position=[g.morphAttributes.position[side<0?6:7]];q.morphTargetsRelative=true}q.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1,0),3);return HGRL.arm[k]=q}
{const _a=hgArms;hgArms=function(){const had=HGM.arms,G=_a();if(!had&&hgRealOn()){try{const dist=hgDistOf(HGM.me),o=hgWho(HGM.me,dist),I=window.HGREAL.hum.id[o.id],r={},mt=hgRMats(r,o);G.rl={r,mt,gr:[]};
 [[G.L,-1,'aL','eL'],[G.R,1,'aR','eR']].forEach(([A,s,a,e])=>{[A,A.E].forEach(n=>{for(let i=n.children.length-1;i>=0;i--)if(n.children[i].isMesh)n.remove(n.children[i])});const pa=I.piv[a],pe=I.piv[e],sk=new THREE.Skeleton([A,A.E],[pa,pe].map(p=>new THREE.Matrix4().makeTranslation(-p[0],-p[1],-p[2])));A.E.position.y=-(pa[1]-pe[1])-.01;
  ['skin','cloth'].forEach(n=>{const m=new THREE.SkinnedMesh(hgArmGeo(o.id,n,s),mt[n]);m.bind(sk,new THREE.Matrix4());m.frustumCulled=false;m.renderOrder=40;m.receiveShadow=true;G.add(m);if(n==='skin')G.rl.gr.push(m)})})}catch(e){console.error('arms',e)}}return G}}
{const _u=hgArmsUpd;hgArmsUpd=function(dt){_u(dt);try{const G=HGM.arms;if(!G||!G.rl)return;const s=HGM.sel>=0&&HGM.inv?HGM.inv[HGM.sel]:null,t=s&&HGIT[s.id]?HGIT[s.id].t:'',want=[t==='bow'||t==='shield'||HGM.shieldOn||HGM.hit>0&&!s?1:.35,s?1:HGM.hit>0||mb[0]?1:.3];
 G.rl.gr.forEach((m,i)=>{const q=m.morphTargetInfluences;q[0]+=(want[i]-q[0])*Math.min(1,dt*12)});G.rl.r.u.uDirt.value=Math.min(.5,.05+(HGM.clock||0)/1200*.5);const l=P.hp<120?.1:P.hp<260?.07:P.hp<400?.04:0;const pv=window.HGREAL.hum.id[hgWho(HGM.me,hgDistOf(HGM.me)).id].piv;G.rl.r.u.uW.value[0].set(pv.eL[0],pv.eL[1]-.12,pv.eL[2]+.03,l);G.rl.r.u.uW.value[1].set(pv.wR[0],pv.wR[1]+.06,pv.wR[2],l*.8)}catch(e){}}}
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{hgRealUpd(dt)}catch(e){console.error('real',e)}}}
/* the data file loads by itself shortly after the game opens; if it cannot load, the old models are used */
function hgRealLoad(cb){if(window.HGREAL){try{hgRealPrep();hgRealWorld&&hgRealWorld()}catch(e){console.error('hgreal',e)}cb&&cb();return}if(HGRL.ld){cb&&HGRL.ld.push(cb);return}HGRL.ld=cb?[cb]:[];const s=document.createElement('script');s.src='hgreal.js?v='+HGREALV;s.onload=()=>{try{hgRealPrep();hgRealWorld&&hgRealWorld()}catch(e){console.error('hgreal',e)}HGRL.ld.forEach(f=>f());HGRL.ld=[]};s.onerror=()=>{HGRL.ld.forEach(f=>f());HGRL.ld=null};document.head.appendChild(s)}
const HGREALV=1;

/* drawing a bow: both arms stay in frame and the sleeves never show their ends */
{const _h=hgHeldUpd;hgHeldUpd=function(dt){_h(dt);try{const G=HGM.arms;if(!G||!G.rl||HGM.kitOn)return;const s=HGM.sel>=0&&HGM.inv?HGM.inv[HGM.sel]:null;if(!s||s.id!=='bow')return;const d=HGM.draw||0;G.L.position.set(-.215,-.345,-.15);G.L.rotation.set(1.64,-.06,0);G.L.E.rotation.x=.18;G.R.position.set(.27-d*.05,-.42,-.10+d*.06);G.R.rotation.set(1.12+d*.06,.62-d*.1,.2);G.R.E.rotation.x=.85+d*.42;hgNock(G,d)}catch(e){}}}
/* the right hand takes hold of the string and pulls it back */
const hgNkA=new THREE.Vector3(),hgNkB=new THREE.Vector3();function hgNock(G,d){const b=HGM.bw;if(!b||!(HGM.arrows>0)||HGM.snap>0)return;HGM.nk=(HGM.nk||0)+(((d>.01||HGM.drawing)?1:.0)-(HGM.nk||0))*.25;if(HGM.nkF)HGM.nk=1;const k=HGM.nk;if(k<.02)return;const root=G.R.parent;G.R.rotation.set(1.28,.42,.1);G.R.E.rotation.x=.5+d*.35;root.updateMatrixWorld(true);b.ar.parent.localToWorld(hgNkA.set(b.tx+d*.13,0,0));root.worldToLocal(hgNkA);G.R.E.localToWorld(hgNkB.set(0,-.3,0));root.worldToLocal(hgNkB);hgNkA.sub(hgNkB);G.R.position.x+=hgNkA.x*k;G.R.position.y+=hgNkA.y*k;G.R.position.z+=hgNkA.z*k}
