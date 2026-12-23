/* ===== CHAT B · MAPS: hg69 = realistic backgrounds: skyline buildings with real facades, jagged mountains with rock, scree and snow ===== */
/* facades: storeys of windows (some lit), floor ledges, a darker base; one texture tile = 24 m */
{const mk=(key,glass,wall,lit)=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let s=key.length*131+7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
  g.fillStyle=wall;g.fillRect(0,0,512,512);for(let i=0;i<1500;i++){g.fillStyle=`rgba(0,0,0,${r()*.08})`;g.fillRect(r()*512,r()*512,2,2)}
  const fl=512/8,cw=512/8;for(let y=0;y<8;y++){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y*fl+fl-6,512,4);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,y*fl+fl-8,512,2);
   for(let x=0;x<8;x++){const L=r()<lit,wx=x*cw+8,wy=y*fl+10,ww=cw-16,wh=fl-24;const gr=g.createLinearGradient(wx,wy,wx+ww,wy+wh);
    if(L){gr.addColorStop(0,'#ffe6a8');gr.addColorStop(1,'#d8a860')}else{gr.addColorStop(0,glass[0]);gr.addColorStop(.6,glass[1]);gr.addColorStop(1,glass[0])}g.fillStyle=gr;g.fillRect(wx,wy,ww,wh);
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(wx+ww/2-1,wy,2,wh);g.fillRect(wx,wy+wh*.45,ww,2);if(!L&&r()<.3){g.fillStyle='rgba(30,30,35,.45)';g.fillRect(wx,wy,ww*(.3+r()*.6),wh)}}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;MZPT[key]=t;MZUS[key]=1/24};
 mk('facd',['#34424f','#7f97ab'],'#b9b6ae',.03);mk('facn',['#141a2a','#2a3350'],'#3a3e4a',.32);mk('facs',['#3c4a56','#8a9cac'],'#c9c2b4',.02)}
{const _sky=Sky;Sky=function(kind,n,r0,r1,hmin,hmax,cols,sd){const base=mzBase(MZ.id||'');
 if(kind==='b'){const fk=base==='neon'?'facn':base==='dock'?'facs':'facd';cols=cols.map(c=>{const cc=typeof c==='string'&&MZ.T&&MZ.T[c]?MZ.T[c]:c;const hex=Array.isArray(cc)?cc[0]:cc;return[hex,fk]});return _sky(kind,n,r0,r1,hmin,hmax,cols,sd)}
 if(kind!=='mtn'||MZ.dry)return _sky(kind,n,r0,r1,hmin,hmax,cols,sd);
 /* the same places and sizes as before, but real mountain shapes */
 for(let i=0;i<n;i++){const a=i/n*6.2832+MZH(i+sd)*.25,r=r0+MZH(i*3+sd)*(r1-r0),x=Math.cos(a)*r,z=Math.sin(a)*r,h=hmin+MZH(i*7+sd)*(hmax-hmin),w=6+MZH(i*5+sd)*9;let w2=w*3,X=x,Z=z;
  const hx=MZ.phx||49,hz=MZ.phz||49,dd=()=>Math.hypot(Math.max(Math.abs(X)-hx,0),Math.max(Math.abs(Z)-hz,0));let g=0;while(dd()-6<Math.min(w2,12)&&g++<40){X*=1.12;Z*=1.12}w2=Math.max(10,Math.min(Math.max(w2*1.6,h*1.5),dd()-2));
  mnMountain(X,Z,w2,Math.min(h*1.1,w2*1.15),cols[i%cols.length],base,i+sd*31)}}}
function mnNoise(x,z,s){const f=(a,b)=>{const p=Math.sin(a*12.9898+b*78.233+s)*43758.5453;return p-Math.floor(p)};const ix=Math.floor(x),iz=Math.floor(z),fx=x-ix,fz=z-iz,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);
 return(f(ix,iz)*(1-u)+f(ix+1,iz)*u)*(1-v)+(f(ix,iz+1)*(1-u)+f(ix+1,iz+1)*u)*v}
function mnMountain(X,Z,R,H,col,base,seed){const RN=18,SG=36,P=[],C=[],I=[],cR=new THREE.Color(col),snowCap=base==='frost'?.42:base==='arena'||base==='dock'?.78:2,dry=base==='outpost',green=!dry&&base!=='frost';
 for(let i=0;i<=RN;i++){const t=i/RN;for(let j=0;j<SG;j++){const a=j/SG*6.2832,ca=Math.cos(a),sa=Math.sin(a);
   /* ridged noise: sharp ridges and gullies, a lumpy skyline */
   let n=0,amp=1,fq=1.4;for(let o=0;o<4;o++){const v=mnNoise(ca*fq*(1+t)+seed,sa*fq*(1+t)+seed*.7,seed);n+=(1-Math.abs(v*2-1))*amp;amp*=.5;fq*=2.1}n/=1.9;
   const rr=R*t*(.8+.35*mnNoise(ca*2+seed,sa*2,seed+3)),prof=Math.pow(1-t,1.35)*(.75+.5*n);const y=t>=1?-3:-3+H*prof*(1+.25*Math.pow(1-t,3));
   P.push(X+ca*rr,y,Z+sa*rr);
   const hf=Math.max(0,(y+3)/H),dark=.55+.45*n;let c=[cR.r*dark,cR.g*dark,cR.b*dark];
   if(green&&hf<.35){const k=(.35-hf)/.35;c=[c[0]*(1-k)+.22*k*dark,c[1]*(1-k)+.3*k*dark,c[2]*(1-k)+.16*k*dark]}
   if(hf>snowCap-.08*n){const k=Math.min(1,(hf-(snowCap-.08*n))*6)*(n>.35?1:.6);c=[c[0]*(1-k)+.93*k,c[1]*(1-k)+.95*k,c[2]*(1-k)+.98*k]}
   if(dry){c=[c[0]*(.9+.2*n),c[1]*(.88+.15*n),c[2]*(.8+.1*n)]}
   C.push(c[0],c[1],c[2])}}
 /* the peak itself */const top=P.length/3;P.push(X,-3+H*(.95+.1*mnNoise(seed,seed,seed)),Z);const tc=snowCap<1?[.95,.96,.99]:[cR.r*.7,cR.g*.7,cR.b*.7];C.push(tc[0],tc[1],tc[2]);
 for(let i=0;i<RN;i++)for(let j=0;j<SG;j++){const a=i*SG+j,b=i*SG+(j+1)%SG,c=(i+1)*SG+j,d=(i+1)*SG+(j+1)%SG;I.push(a,c,b,b,c,d)}for(let j=0;j<SG;j++)I.push(top,j,(j+1)%SG);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
 /* rock texture projected from the side */const uv=new Float32Array(P.length/3*2);for(let k=0;k<P.length/3;k++){uv[k*2]=(P[k*3]+P[k*3+2])*.04;uv[k*2+1]=P[k*3+1]*.05}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
 const m=new THREE.Mesh(g,MNMTM||(MNMTM=new THREE.MeshStandardMaterial({map:mzTex('rock'),vertexColors:true,roughness:.95,side:THREE.DoubleSide})));m.receiveShadow=false;m.castShadow=false;sc.add(m)}
let MNMTM=null;
