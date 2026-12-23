/* ===== CHAT B · MAPS: hg60 = the ABANDONED MANSION (replaces METRO; the key stays 'metro' so modes and missions that use metro get the mansion) =====
   built with the same box helpers as the other maps, so every box you see is also its collision and what bullets hit.
   furniture is made of several boxes (seat, back, arms, legs...) so collision hugs it, you can shoot over a couch and through gaps */
/* ---------- textures for old houses: floorboards, wallpaper, plaster, brick, carpet, slate, lawn, hedge, bark, gravel ---------- */
{const T=(kind,draw,us)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');let s=kind.length*977+13;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};draw(g,r);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;MZPT[kind]=t;MZUS[kind]=us};
 const speck=(g,r,n,a,dark)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${dark?0:255},${dark?0:255},${dark?0:255},${r()*a})`;g.fillRect(r()*256,r()*256,1+r()*3,1+r()*3)}};
 T('boards',(g,r)=>{for(let y=0;y<256;y+=32){const v=150+r()*40;g.fillStyle=`rgb(${v},${v*.82|0},${v*.6|0})`;g.fillRect(0,y,256,32);for(let k=0;k<40;k++){g.strokeStyle=`rgba(60,35,15,${.05+r()*.12})`;g.beginPath();const yy=y+r()*32;g.moveTo(0,yy);g.bezierCurveTo(80,yy+r()*4-2,170,yy+r()*4-2,256,yy+r()*4-2);g.stroke()}
   g.fillStyle='rgba(30,18,8,.7)';g.fillRect(0,y,256,2);const cut=r()*256;g.fillRect(cut,y,2,32);g.fillStyle='rgba(40,25,10,.5)';g.fillRect(cut-8,y+14,2,2);g.fillRect(cut+8,y+14,2,2)}speck(g,r,500,.18,1);
   for(let i=0;i<6;i++){const x=r()*256,y=r()*256,R=20+r()*50,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,'rgba(40,30,20,.28)');gr.addColorStop(1,'rgba(40,30,20,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}},.45);
 T('paper',(g,r)=>{g.fillStyle='#8e8a72';g.fillRect(0,0,256,256);for(let x=0;x<256;x+=32){g.fillStyle='rgba(120,60,50,.22)';g.fillRect(x+14,0,4,256);for(let y=0;y<256;y+=40){g.fillStyle='rgba(90,40,40,.28)';g.beginPath();g.ellipse(x+16,y+20,6,9,0,0,6.283);g.fill()}}
   for(let i=0;i<9;i++){const x=r()*256,y=r()*200,w=20+r()*60,h=30+r()*90;g.fillStyle='rgba(185,175,150,.9)';g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++)g.lineTo(x+r()*w,y+r()*h);g.closePath();g.fill()}
   for(let i=0;i<14;i++){const x=r()*256,h=40+r()*200,gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(70,55,30,.25)');gr.addColorStop(1,'rgba(70,55,30,0)');g.fillStyle=gr;g.fillRect(x,0,3+r()*8,h)}speck(g,r,900,.15,1)},.5);
 T('plaster',(g,r)=>{g.fillStyle='#b9b2a2';g.fillRect(0,0,256,256);for(let i=0;i<30;i++){const x=r()*256,y=r()*256,R=10+r()*60,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`rgba(${r()<.5?90:150},${r()<.5?80:140},70,.25)`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}
   g.strokeStyle='rgba(60,50,40,.35)';for(let i=0;i<7;i++){let x=r()*256,y=r()*256;g.beginPath();g.moveTo(x,y);for(let k=0;k<8;k++){x+=r()*24-12;y+=r()*24-6;g.lineTo(x,y)}g.stroke()}speck(g,r,1200,.12,1)},.4);
 T('brick',(g,r)=>{g.fillStyle='#6d6258';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=16)for(let x=(y/16)%2?-16:0;x<256;x+=32){const v=95+r()*45;g.fillStyle=`rgb(${v+20|0},${v*.62|0},${v*.48|0})`;g.fillRect(x+1,y+1,30,14);if(r()<.15){g.fillStyle='rgba(30,30,25,.35)';g.fillRect(x+1,y+1,30,14)}}speck(g,r,800,.2,1)},.5);
 T('carpet',(g,r)=>{g.fillStyle='#5a1c1c';g.fillRect(0,0,256,256);g.strokeStyle='rgba(200,160,80,.35)';g.lineWidth=3;g.strokeRect(12,12,232,232);g.strokeRect(24,24,208,208);for(let i=0;i<8;i++){g.beginPath();g.arc(128,128,20+i*12,0,6.283);g.stroke()}speck(g,r,3000,.12,1);
   for(let i=0;i<8;i++){const x=r()*256,y=r()*256,R=15+r()*40,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,'rgba(20,10,5,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}},.33);
 T('slate',(g,r)=>{g.fillStyle='#3c4046';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=20)for(let x=(y/20)%2?-14:0;x<256;x+=28){const v=50+r()*30;g.fillStyle=`rgb(${v},${v+4},${v+10})`;g.fillRect(x+1,y+1,26,18)}speck(g,r,600,.2,0)},.5);
 T('lawn',(g,r)=>{g.fillStyle='#4f5a2a';g.fillRect(0,0,256,256);for(let i=0;i<5000;i++){const v=r();g.strokeStyle=v<.4?'rgba(110,120,50,.6)':v<.7?'rgba(60,72,28,.6)':'rgba(140,130,70,.5)';const x=r()*256,y=r()*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+r()*4-2,y-3-r()*6);g.stroke()}
   for(let i=0;i<10;i++){const x=r()*256,y=r()*256,R=20+r()*40,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,'rgba(110,90,50,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}},.22);
 T('hedge',(g,r)=>{g.fillStyle='#253318';g.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const v=r();g.fillStyle=v<.5?'rgba(60,85,35,.8)':v<.8?'rgba(35,50,22,.9)':'rgba(95,110,55,.7)';g.beginPath();g.ellipse(r()*256,r()*256,2+r()*4,1+r()*2,r()*3,0,6.283);g.fill()}},.5);
 T('bark',(g,r)=>{g.fillStyle='#4a3d30';g.fillRect(0,0,256,256);for(let i=0;i<90;i++){g.strokeStyle=`rgba(${r()<.5?20:110},${r()<.5?15:95},10,.5)`;g.lineWidth=1+r()*3;const x=r()*256;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+r()*10-5,90,x+r()*10-5,170,x+r()*10-5,256);g.stroke()}},.6);
 T('gravel',(g,r)=>{g.fillStyle='#7d776c';g.fillRect(0,0,256,256);for(let i=0;i<4000;i++){const v=80+r()*90;g.fillStyle=`rgb(${v},${v-4},${v-12})`;g.beginPath();g.arc(r()*256,r()*256,.8+r()*2,0,6.283);g.fill()}for(let i=0;i<300;i++){g.fillStyle='rgba(70,90,40,.6)';g.fillRect(r()*256,r()*256,1,3+r()*4)}},.3);
 T('fabric',(g,r)=>{g.fillStyle='#d6d0c6';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=2){g.fillStyle=`rgba(0,0,0,${.04+r()*.05})`;g.fillRect(0,y,256,1)}for(let x=0;x<256;x+=2){g.fillStyle=`rgba(255,255,255,${.03+r()*.05})`;g.fillRect(x,0,1,256)}
   for(let i=0;i<14;i++){const x=r()*256,y=r()*256,R=10+r()*45,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,'rgba(60,45,30,.25)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}speck(g,r,900,.08,1)},1.4);
 T('rust',(g,r)=>{g.fillStyle='#b8b0a8';g.fillRect(0,0,256,256);for(let i=0;i<60;i++){const x=r()*256,y=r()*256,R=8+r()*50,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`rgba(${120+r()*60|0},${50+r()*30|0},20,.55)`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}
   for(let i=0;i<20;i++){const x=r()*256,h=20+r()*120,gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(90,40,15,.4)');gr.addColorStop(1,'rgba(90,40,15,0)');g.fillStyle=gr;g.fillRect(x,r()*120,2+r()*5,h)}speck(g,r,2500,.25,1)},.5);
 T('dwood',(g,r)=>{g.fillStyle='#4b3424';g.fillRect(0,0,256,256);for(let k=0;k<120;k++){g.strokeStyle=`rgba(${r()<.5?20:90},${r()<.5?12:60},6,${.2+r()*.3})`;g.beginPath();const y=r()*256;g.moveTo(0,y);g.bezierCurveTo(90,y+r()*6-3,170,y+r()*6-3,256,y+r()*6-3);g.stroke()}speck(g,r,500,.2,0)},.6);
}
/* ---------- small helpers for the mansion ---------- */
/* a wall along x (axis 'x', at z) or along z (axis 'z', at x) with holes: [centre, width, sill, top] (doors: sill 0) */
function mnWall(ax,at,a0,a1,y0,y1,mat,holes,t){t=t||.28;const H=(holes||[]).map(h=>[h[0]-h[1]/2,h[0]+h[1]/2,h[2]||0,h[3]==null?2.5:h[3]]).sort((p,q)=>p[0]-q[0]);let c=a0;
 const put=(u0,u1,lo,hi)=>{if(u1-u0<.04||hi-lo<.04)return;if(ax==='x')B(u0,at-t/2,u1,at+t/2,y0+lo,y0+hi,mat,{cat:'w'});else B(at-t/2,u0,at+t/2,u1,y0+lo,y0+hi,mat,{cat:'w'})};
 for(const h of H){put(c,h[0],0,y1-y0);if(h[2]>0)put(h[0],h[1],0,h[2]);put(h[0],h[1],h[3],y1-y0);c=h[1]}put(c,a1,0,y1-y0)}
/* a doorway: a dark wooden frame around the hole (looks only) */
function mnFrame(ax,at,c,w,y0,top,t){t=(t||.28)/2+.04;const m='dwood';if(ax==='x'){Bn(c-w/2-.12,at-t,c-w/2,at+t,y0,y0+top,m);Bn(c+w/2,at-t,c+w/2+.12,at+t,y0,y0+top,m);Bn(c-w/2-.12,at-t,c+w/2+.12,at+t,y0+top,y0+top+.14,m)}
 else{Bn(at-t,c-w/2-.12,at+t,c-w/2,y0,y0+top,m);Bn(at-t,c+w/2,at+t,c+w/2+.12,y0,y0+top,m);Bn(at-t,c-w/2-.12,at+t,c+w/2+.12,y0+top,y0+top+.14,m)}}
/* a window: frame, sill, and either broken glass edges or planks nailed across */
function mnWin(ax,at,c,w,y0,sill,top,boarded,out){const t=.2,m='dwood';const f=(x0,x1,ya,yb,dz0,dz1)=>{if(ax==='x')Bn(x0,at+dz0,x1,at+dz1,ya,yb,m);else Bn(at+dz0,x0,at+dz1,x1,ya,yb,m)};
 f(c-w/2-.1,c+w/2+.1,y0+sill-.08,y0+sill,-t,t);f(c-w/2-.1,c-w/2,y0+sill,y0+top,-t*.7,t*.7);f(c+w/2,c+w/2+.1,y0+sill,y0+top,-t*.7,t*.7);f(c-w/2-.1,c+w/2+.1,y0+top,y0+top+.1,-t*.7,t*.7);f(c-.03,c+.03,y0+sill,y0+top,-.04,.04);
 if(boarded){/* planks: they block bullets and players, like real nailed boards, with gaps you can see and shoot through */const n=3,hh=(top-sill)/(n*2);for(let i=0;i<n;i++){const ya=y0+sill+hh*(i*2+.5),yb=ya+hh*1.1;if(ax==='x')B(c-w/2-.1,at+(out||1)*.18-.03,c+w/2+.1,at+(out||1)*.18+.03,ya,yb,'dwood',{cat:'c'});else B(at+(out||1)*.18-.03,c-w/2-.1,at+(out||1)*.18+.03,c+w/2+.1,ya,yb,'dwood',{cat:'c'})}}
 else{/* jagged glass left in the corners */const gl='#9fb8c0';if(ax==='x'){Bg(c-w/2,at-.01,c-w/2+.22,at+.01,y0+sill,y0+top-.3,gl);Bg(c+w/2-.3,at-.01,c+w/2,at+.01,y0+top-.5,y0+top,gl)}else{Bg(at-.01,c-w/2,at+.01,c-w/2+.22,y0+sill,y0+top-.3,gl);Bg(at-.01,c+w/2-.3,at+.01,c+w/2,y0+top-.5,y0+top,gl)}}}
/* furniture: every piece is a few boxes, so it collides and stops bullets exactly where it is solid. r: 0 faces +z, 1 faces -z, 2 faces +x, 3 faces -x */
function mnRot(x,z,r,dx0,dz0,dx1,dz1){const R=(dx,dz)=>r===0?[dx,dz]:r===1?[-dx,-dz]:r===2?[dz,-dx]:[-dz,dx];const a=R(dx0,dz0),b=R(dx1,dz1);return[x+Math.min(a[0],b[0]),z+Math.min(a[1],b[1]),x+Math.max(a[0],b[0]),z+Math.max(a[1],b[1])]}
function mnP(x,z,r,dx0,dz0,dx1,dz1,y0,y1,mat,nc){const q=mnRot(x,z,r,dx0,dz0,dx1,dz1);(nc?Bn:B)(q[0],q[1],q[2],q[3],y0,y1,mat,{cat:'c'})}
function mnCouch(x,z,r,y,col){mnM('couch',x,z,{r,y,c:col||'#5b4a3c'})}
function mnArm(x,z,r,y,col){mnM('arm',x,z,{r,y,c:col||'#6b3d2e'})}
function mnTable(x,z,r,w,d,h,y,mat){mnM('table',x,z,{r,y,s:[w,h||.76,d]})}
function mnChair(x,z,r,y,fallen){mnM('chair',x,z,{r,y,lie:fallen?'side':0})}
function mnShelf(x,z,r,w,y,books){mnM('shelf',x,z,{r,y,s:[w,1,1]})}
function mnBed(x,z,r,y){mnM('bed',x,z,{r,y})}
function mnWard(x,z,r,y,fallen){mnM('ward',x,z,{r,y,lie:fallen?'back':0})}
function mnPiano(x,z,r){mnM('piano',x,z,{r})}
function mnFire(x,z,r){mnM('fire',x,z,{r})}
function mnRug(x0,z0,x1,z1,y){Bn(x0,z0,x1,z1,(y||0)+.012,(y||0)+.03,['#7a2a24','carpet'])}
function mnPic(ax,at,c,y,w,h,side){const d=side*.17;const col=['#3d3226','#2a3326','#4a3a28'][(Math.random()*3)|0];if(ax==='x'){Bn(c-w/2,at+d-.03,c+w/2,at+d+.03,y,y+h,'dwood');Bn(c-w/2+.07,at+d+side*.03-.01,c+w/2-.07,at+d+side*.03+.01,y+.07,y+h-.07,col)}else{Bn(at+d-.03,c-w/2,at+d+.03,c+w/2,y,y+h,'dwood');Bn(at+d+side*.03-.01,c-w/2+.07,at+d+side*.03+.01,c+w/2-.07,y+.07,y+h-.07,col)}}
/* litter you walk over: papers, broken boards, plaster chunks */
function mnLitter(x0,z0,x1,z1,y,n){y=y||0;for(let i=0;i<n;i++){const x=x0+Math.random()*(x1-x0),z=z0+Math.random()*(z1-z0),k=Math.random();
 if(k<.4){const w=.15+Math.random()*.2;Bn(x,z,x+w,z+w*1.3,y+.005,y+.012,'#cfc8b4')}else if(k<.7){const l=.5+Math.random()*1.2;if(Math.random()<.5)Bn(x,z,x+l,z+.1,y,y+.04,'dwood');else Bn(x,z,x+.1,z+l,y,y+.04,'dwood')}else{const s=.08+Math.random()*.18;Bn(x,z,x+s,z+s*.8,y,y+s*.5,'plaster')}}}
/* a heap of rubble from a broken ceiling: low enough to step over at the edges, a real obstacle in the middle */
function mnRubble(x,z,r,y){y=y||0;B(x-r*.5,z-r*.4,x+r*.5,z+r*.4,y,y+.35,['#8e877a','plaster'],{cat:'c'});Bn(x-r,z-r*.7,x+r,z+r*.7,y,y+.1,['#8e877a','plaster']);for(let i=0;i<5;i++){const a=Math.random()*6.283,d=Math.random()*r*.8;Bn(x+Math.cos(a)*d-.15,z+Math.sin(a)*d-.1,x+Math.cos(a)*d+.15,z+Math.sin(a)*d+.1,y,y+.12+Math.random()*.15,'plaster')}
 const l=r*1.6;B(x-l/2,z-.09,x+l/2,z+.09,y+.1,y+.32,'dwood',{cat:'c'})}
/* outdoors */
const MNN={t:[],h:[],byMap:{},skip:0};
function mnCr(x,z,y,s){s=s||1.2;mnM('crate',x,z,{y:y||0,s:[s,s,s],r:(Math.random()*4)|0})}
function mnTree(x,z,h,r){if(!MZ.dry)MNN.t.push([x*MZ.sg,z*MZ.sz,h,r]);MNN.skip=1;Cy(x,z,.28+h*.012,0,h*.55,'bark',{n:8,fl:'fbn'});for(let i=0;i<3;i++){const y=h*(.42+i*.17),rr=r*(1-i*.22);Cy(x+(Math.random()-.5),z+(Math.random()-.5),rr,y,y+h*.32,'hedge',{n:7,r1:rr*.55,nc:1,rot:Math.random()*3,fl:'fbn'})}MNN.skip=0}
function mnHedge(x0,z0,x1,z1,h){/* overgrown: the hedge is broken into blocks of different heights with bites taken out */const ax=x1-x0>z1-z0,L=ax?x1-x0:z1-z0;let a=0;const put=(a0,a1,b0,b1,hh)=>{B(a0,b0,a1,b1,0,hh,'hedge',{cat:'c',fl:'fbn',nc:1});if(!MZ.dry){const X=mxr(a0,a1),Z=mzr(b0,b1);MNN.h.push([X[0],Z[0],X[1],Z[1],hh])}};
 while(a<L){const s=1.2+Math.random()*2.2,e=Math.min(L,a+s);if(Math.random()>.12){const hh=h*(.75+Math.random()*.5);if(ax)put(x0+a,x0+e,z0-Math.random()*.15,z1+Math.random()*.15,hh);else put(x0-Math.random()*.15,x1+Math.random()*.15,z0+a,z0+e,hh)}a=e}}
/* untrimmed lawn: thousands of grass blade clumps in one draw (Medium and High only; looks only, no collision) */
function mnLawn(W,D){if(MZ.dry||S.gfx==='low')return;const n=S.gfx==='high'?11000:5500;
 /* the Hunger Games grass clumps, grown tall and left uncut, swaying in the wind */
 const g=hgGrassGeo(0),m=hgWindy(new THREE.MeshStandardMaterial({color:hgLin(0x6c8a3a),roughness:.85,side:THREE.DoubleSide,vertexColors:true}),'mngrass','position.y*position.y*.18','','diffuseColor.rgb*=mix(vec3(.5,.66,.34),vec3(1.1,.98,.58),vTint*vTint);'),im=new THREE.InstancedMesh(g,m,n),o=new THREE.Object3D();let c=0,tries=0;
 while(c<n&&tries++<n*3){const x=(Math.random()*2-1)*48.5,z=(Math.random()*2-1)*48.5;if(Math.abs(x)<W+.8&&Math.abs(z)<D+.8)continue;if(Math.abs(x)<3&&z>D)continue;if(Math.abs(x)<7.3&&z>24.6&&z<37.4)continue;if(Math.abs(x)<4.6&&z>D&&z<D+3.6)continue;if(Math.abs(z)<D+3.2&&z>D&&Math.abs(x)<W)continue;
  o.position.set(x,0,z);o.rotation.set(0,Math.random()*6.28,0);const s=1.3+Math.random()*.8;o.scale.set(s,s*(1.2+Math.random()*1.1),s);o.updateMatrix();im.setMatrixAt(c++,o.matrix)}
 im.count=c;im.instanceMatrix.needsUpdate=true;im.receiveShadow=true;im.frustumCulled=false;sc.add(im)}
/* ---------- the house: W = half width (wings to ±W), D = half depth. Hall in the middle (x -7..7) is two floors high with a staircase to a back gallery ---------- */
function mnHouse(W,D){const F=3.6,R=7.2,ext='brick',inw='paper',up='plaster';
 /* ground floor boards (looks only: the real floor is the ground) and the upper floor ceilings */
 Bn(-W,-D,W,D,0,.025,['#b9a890','boards']);
 /* front (+z) and back (-z) outside walls, both floors, windows on both floors */
 const fw=[[0,2.6,0,3.1]],ww=[4.5,11,14.3,20.5].filter(x=>x<W-1.2);ww.forEach(x=>{fw.push([x,1.4,.95,2.6]);fw.push([-x,1.4,.95,2.6])});
 mnWall('x',D,-W-.18,W+.18,0,F,ext,fw,.36);mnWall('x',D,-W-.18,W+.18,F,R+.3,ext,ww.concat(ww.map(x=>-x),[0]).map(x=>[x,1.4,.95,2.6]),.36);
 const bw=[[0,1.8,0,2.6]];ww.forEach(x=>{bw.push([x,1.4,.95,2.6]);bw.push([-x,1.4,.95,2.6])});
 mnWall('x',-D,-W-.18,W+.18,0,F,ext,bw,.36);mnWall('x',-D,-W-.18,W+.18,F,R+.3,ext,ww.concat(ww.map(x=>-x),[0]).map(x=>[x,1.4,.95,2.6]),.36);
 /* window frames: some boarded up, some with the glass smashed out */
 ww.concat(ww.map(x=>-x)).forEach((x,i)=>{mnWin('x',D,x,1.4,0,.95,2.55,i%3===1,1);mnWin('x',D,x,1.4,F,.95,2.55,i%4===2,1);mnWin('x',-D,x,1.4,0,.95,2.55,i%3===0,-1);mnWin('x',-D,x,1.4,F,.95,2.55,i%2===0,-1)});
 mnWin('x',D,0,1.4,F,.95,2.55,0,1);mnWin('x',-D,0,1.4,F,.95,2.55,1,-1);mnFrame('x',D,0,2.6,0,3.1,.36);mnFrame('x',-D,0,1.8,0,2.6,.36);
 /* a slab roof you cannot get through, with a pitched slate roof and chimneys on top (looks only) */
 B(-W-.4,-D-.4,W+.4,D+.4,R+.3,R+.6,['#5a5e64','slate'],{cat:'w'});Bn(-W,-D,W,D,R+.27,R+.3,['#d8d2c6','plaster'],{fl:'ce'});
 for(let k=0;k<5;k++){const dz=(D+.9)*(1-k*.2),y=R+.6+k*.55;Bn(-W-.6+k*.2,-dz,W+.6-k*.2,dz,y,y+.55,['#53575d','slate'])}
 [[-W*.55,-D*.4],[W*.55,D*.4],[0,-D*.55]].forEach(c=>Bn(c[0]-.6,c[1]-.5,c[0]+.6,c[1]+.5,R+.6,R+4.2,ext));
 /* hall floor rug, the fallen chandelier and the staircase to the gallery */
 mnRug(-3,-2,3,12);mnRubble(-3.5,5,1.1);Cy(-3.5,5,1.1,.3,.42,'#6b5a2a',{n:12,nc:1});
 const s=St(0,-3.1,3,0,F,3.2,['#5a3d28','dwood']);Bn(-1.75,-8.05,-1.6,-3.1,.9,1.0,'dwood');Bn(1.6,-8.05,1.75,-3.1,.9,1.0,'dwood');Bn(-1.75,-3.3,-1.55,-3.1,0,1.1,'dwood');Bn(1.55,-3.3,1.75,-3.1,0,1.1,'dwood');
 Dk(-7,-D,7,-8.05,F,['#b9a890','boards'],.3,{np:1});Cl([s],[-7,-D,7,-8.05,F],5);
 Rl(-7,-8.25,-1.7,-8.05,F,1,'dwood');Rl(1.7,-8.25,7,-8.05,F,1,'dwood');
 /* gallery underside posts */
 [[-6.6,-8.4],[6.3,-8.4]].forEach(p=>B(p[0],p[1],p[0]+.3,p[1]+.3,0,F-.3,'dwood',{cat:'p'}));
 /* gallery and hall clutter */
 mnArm(-5,-12,0,F);mnTable(4,-13,0,1.6,.8,.76,F);mnPic('x',-D,-4,F+1.4,1.2,1,1);mnPic('x',-D,4,F+1.4,1.2,1,1);mnLitter(-6.5,-D+.5,6.5,-8.5,F,10);
 mnLitter(-6,-2,6,14,0,26);mnChair(5,9,2,0,1);mnTable(-5,12,1,1.1,.6,.9,0,'dwood');
 /* the two wings, mirrored: rooms on two floors */
 half(q=>{
  /* outside end wall (x = W) with windows on both floors */
  const ew=[-10,-4,4,10].filter(z=>Math.abs(z)<D-1.2);mnWall('z',W,-D-.18,D+.18,0,F,ext,ew.map(z=>[z,1.4,.95,2.6]),.36);mnWall('z',W,-D-.18,D+.18,F,R+.3,ext,ew.map(z=>[z,1.4,.95,2.6]),.36);
  ew.forEach((z,i)=>{mnWin('z',W,z,1.4,0,.95,2.55,(i+q)%2===0,1);mnWin('z',W,z,1.4,F,.95,2.55,(i+q)%3===0,1)});
  /* wall between the hall and this wing */
  mnWall('z',7,-D,D,0,F,inw,[[-6,1.4,0,2.5],[8,1.8,0,2.6]],.24);mnWall('z',7,-D,D,F,R+.3,up,[[-12,1.4,0,2.5]],.24);mnFrame('z',7,-6,1.4,0,2.5,.24);mnFrame('z',7,8,1.8,0,2.6,.24);mnFrame('z',7,-12,1.4,F,2.5,.24);
  /* ground floor rooms */
  mnWall('x',0,7,W,0,F,inw,[[12,1.4,0,2.5],[W-4,1.4,0,2.5]],.24);mnWall('z',16,0,D,0,F,inw,[[9,1.4,0,2.5]],.24);mnWall('z',17,-D,0,0,F,inw,[[-8,1.4,0,2.5]],.24);
  mnFrame('x',0,12,1.4,0,2.5,.24);mnFrame('x',0,W-4,1.4,0,2.5,.24);mnFrame('z',16,9,1.4,0,2.5,.24);mnFrame('z',17,-8,1.4,0,2.5,.24);
  /* upper floor: boards over the wing (a hole where the floor fell through in one bedroom) */
  const hole=q===0?[19,4,22.5,8]:null;
  if(hole&&W>23){B(7,-D,W,hole[1],F-.25,F,['#b9a890','boards'],{cat:'d'});B(7,hole[3],W,D,F-.25,F,['#b9a890','boards'],{cat:'d'});B(7,hole[1],hole[0],hole[3],F-.25,F,['#b9a890','boards'],{cat:'d'});B(hole[2],hole[1],W,hole[3],F-.25,F,['#b9a890','boards'],{cat:'d'});
   mnRubble(20.7,6,1.4);for(let i=0;i<5;i++)Bn(hole[0]+i*.75,hole[1]-.1,hole[0]+i*.75+.12,hole[3]+.1,F-.5-(i%2)*.3,F-.25-(i%2)*.3,'dwood');}
  else B(7,-D,W,D,F-.25,F,['#b9a890','boards'],{cat:'d'});
  mnWall('x',0,7,W,F,R+.3,up,[[12,1.4,0,2.5],[W-4.5,1.4,0,2.5]],.24);mnWall('z',17,0,D,F,R+.3,up,[[7,1.4,0,2.5]],.24);mnWall('z',17,-D,0,F,R+.3,up,[[-7,1.4,0,2.5]],.24);
  mnFrame('x',0,12,1.4,F,2.5,.24);mnFrame('x',0,W-4.5,1.4,F,2.5,.24);mnFrame('z',17,7,1.4,F,2.5,.24);mnFrame('z',17,-7,1.4,F,2.5,.24);
  /* ---- furniture: ground floor ---- */
  if(q===0){/* drawing room */mnFire(15.75,4.2,3);mnRug(9,1.5,14.5,8);mnCouch(10.8,4.2,2);mnArm(13,1.6,0);mnArm(13.2,7.2,1,0,'#4d5a3a');mnTable(13.2,4.2,0,.9,1.2,.45);mnPic('x',0,10,1.6,1.2,.9,1);mnArm(9,12,0,0,'#5a4a3a');mnTable(11,13.5,0,1,1,.7);mnLitter(7.5,.5,15.5,15.5,0,14);
   /* dining room */mnTable(21,8,2,4.2,1.4,.78);[[19.6,6.9],[21,6.9],[22.4,6.9]].forEach(p=>mnChair(p[0],p[1],0));mnChair(19.6,9.1,1);mnChair(22.4,9.4,1,0,1);mnChair(18.2,11.6,2,0,1);mnShelf(W-.4,7,3,3,0,0);mnLitter(16.5,.5,W-.5,15.5,0,12);
   /* kitchen */for(let i=0;i<9;i++)mnM('counter',8+i*1.02,-D+.62,{r:0});for(let i=0;i<9;i++)mnM('counter',16.42,-D+1.5+i*1.02,{r:3});mnTable(11,-8,0,2,1,.8);mnChair(10,-6.8,0,0,1);mnChair(12.2,-9.2,1);
   Cy(9,-D+.62,.32,.92,1.25,'#3a3634',{n:8});mnLitter(7.5,-D+1,16.5,-.5,0,18);mnCr(15.4,-2,0,.9);
   /* pantry */mnShelf(W-.4,-12,3,3.2,0);mnShelf(W-.4,-6,3,3.2,0);mnCr(20,-14.4,0,1);mnCr(21.2,-14.4,0,.8);mnCr(20.4,-14.2,1,.7);mnRubble(20,-4,.9)}
  else{/* library */mnShelf(7.5,3.5,2,6,0);mnShelf(15.6,4,3,5,0);mnShelf(11.5,15.6,1,6,0);mnTable(11.5,6,0,2,1,.76);mnArm(10,3.5,0);mnChair(13,6.6,1,0,1);mnLitter(8,1,15,15,0,22);
   /* music room */mnPiano(21,9,1);mnRug(18,2,24,7);mnArm(19,4,0,0,'#3e4c5a');mnCouch(21.5,13.8,1,0,'#5a3f3f');mnLitter(17,1,W-1,15,0,10);
   /* study */mnTable(12,-9,0,2.2,1.1,.78);mnChair(12,-7.8,1);mnShelf(7.5,-9,2,5,0);mnWard(16.3,-13,3);mnLitter(8,-15,16,-1,0,16);mnRubble(10,-3,.8);
   /* storage */mnCr(20,-13.6,0,1.1);mnCr(21.3,-13.6,0,1.1);mnCr(20.6,-13.6,1.1,.9);mnCr(W-1.3,-2,0,1.2);mnWard(19.5,-3,2,0,1);mnLitter(18,-15,W-1,-1,0,12)}
  /* ---- furniture: upper floor ---- */
  if(q===0){mnBed(11,12,1,F);mnWard(8,3,2,F);mnChair(15,3,0,F,1);mnLitter(7.5,.5,16.5,15.5,F,14);mnPic('x',0,11,F+1.5,1,.8,1);
   mnBed(W-2.2,12.5,1,F);mnWard(18.2,13.8,2,F,1);mnLitter(17.5,.5,W-.5,15.5,F,10);
   /* bathroom + bedroom at the back */B(8,-D+.4,9.9,-D+.95+.8,F,F+.6,['#e2ded4','plaster'],{cat:'c'});mnShelf(15.6,-10,3,2,F,0);mnBed(12,-11,0,F);mnLitter(7.5,-15.5,16.5,-.5,F,12);
   mnCr(20,-13,F,1);mnCr(21.4,-13,F,1);mnCouch(21,-4,1,F,'#4a4a3a');mnLitter(17.5,-15.5,W-.5,-.5,F,10)}
  else{mnBed(11,12.5,1,F);mnBed(14.2,12.5,1,F);mnWard(8,3,2,F,1);mnLitter(7.5,.5,16.5,15.5,F,14);
   mnTable(21,8,0,1.6,.9,.6,F);mnChair(20,6,0,F,1);mnArm(23,11,1,F);mnLitter(17.5,.5,W-.5,15.5,F,10);
   mnShelf(7.5,-8,2,4,F);mnTable(12,-9,1,2,1,.78,F);mnLitter(7.5,-15.5,16.5,-.5,F,12);mnBed(21,-11,0,F);mnWard(W-.6,-4,3,F);mnLitter(17.5,-15.5,W-.5,-.5,F,10)}
 })}
/* ---------- garden: overgrown hedges, a dry broken fountain, old trees, a rusted car, gazebo, shed and a smashed greenhouse ---------- */
function mnGarden(){const W=26,D=16;
 /* gravel drive from the gate to the porch, around the fountain */
 Bn(-2.6,D,2.6,49,0,.03,['#cfc8b8','gravel']);Bn(-7,25,7,37,0,.028,['#cfc8b8','gravel']);Bn(-26,D+.2,26,D+3,0,.026,['#cfc8b8','gravel']);
 /* porch: a low step you walk up, four columns and a roof */
 B(-4.4,D+.18,4.4,D+3.2,0,.2,['#b9b2a2','plaster'],{cat:'c'});[-3.8,-1.6,1.6,3.8].forEach(x=>Cy(x,D+2.8,.24,.2,3.6,['#d8d2c4','plaster'],{n:10}));B(-4.6,D+.2,4.6,D+3.4,3.6,3.9,['#5a5e64','slate'],{cat:'w'});
 /* the fountain: dry basin (you can hop in), cracked middle, a fallen top bowl */
 Cy(0,31,3.7,0,.62,['#a8a294','conc'],{n:20});Cy(0,31,3.25,.4,.63,['#6e5f44','gravel'],{n:20,nc:1});Cy(0,31,.55,0,1.9,['#a8a294','conc'],{n:10});Cy(0,31,1.5,1.9,2.15,['#a8a294','conc'],{n:16,r1:1.1});
 B(1.4,32.2,2.6,33,.45,.75,['#a8a294','conc'],{cat:'c'});Bn(-2,29,-1.2,29.6,.45,.55,'plaster');
 /* hedges that have grown wild: broken rows with gaps, round the front lawn and the side gardens */
 half(q=>{mnHedge(5,20,24,21.2,1.7);mnHedge(5,46,46,47.2,2.1);mnHedge(30,-12,31.2,14,1.9);mnHedge(36,22,37.2,44,1.8);mnHedge(9,-24,27,-22.8,1.6);mnHedge(9,-40,24,-38.8,1.9);mnHedge(32,-30,43,-28.8,2);
  /* trees */[[14,28],[22,36],[40,4],[41,-20],[18,-46],[40,40],[30,-40],[8,42]].forEach((p,i)=>mnTree(p[0]+q*1.3,p[1]-q*1.7,7+((i*7+q*3)%5),2.2+(i%3)*.5));
  /* garden walls with stone caps (low: you can vault them) */B(30,16,44,16.5,0,1.1,['#8c8479','brick'],{cat:'c'});B(30,-16.5,44,-16,0,1.1,['#8c8479','brick'],{cat:'c'});
  /* stone urns and benches */Cy(6,19.6,.45,0,.9,['#a8a294','conc'],{n:10,r1:.6});B(12,24,14.2,24.6,0,.45,['#8a8478','conc'],{cat:'c'});B(12,24.4,14.2,24.6,.45,.95,['#8a8478','conc'],{cat:'c'});
  [[10,30],[28,30],[34,-6],[20,-30]].forEach(p=>mnRubble(p[0],p[1],.7))});
 /* rusted car on the drive (body, cabin, wheels: you can shoot through the window gap) */
 mnM('car',-6,39,{r:0});
 /* gazebo at the back: posts and a roof, the floor is a low step */
 const gx=18,gz=-31;B(gx-3,gz-3,gx+3,gz+3,0,.25,['#b9a890','boards'],{cat:'c'});[[-2.7,-2.7],[2.7,-2.7],[-2.7,2.7],[2.7,2.7]].forEach(p=>B(gx+p[0]-.12,gz+p[1]-.12,gx+p[0]+.12,gz+p[1]+.12,.25,3,'dwood',{cat:'p'}));
 B(gx-3.3,gz-3.3,gx+3.3,gz+3.3,3,3.2,['#4b5a40','slate'],{cat:'w'});Bn(gx-2.2,gz-2.2,gx+2.2,gz+2.2,3.2,3.9,['#4b5a40','slate']);mnChair(gx,gz,0,.25,1);mnTable(gx+1,gz+1,0,1,1,.7,.25);
 /* garden shed: a room with a door, tools and crates */
 Rm(-26,-36,-18,-30,3,['#6a5a46','dwood'],['#4b5a40','slate'],[['n',-22,1.6],['e',-33,1.4]],{t:.2,dh:2.3});mnCr(-24.6,-34.6,0,1);mnCr(-24.6,-34.6,1,.8);mnShelf(-19,-33,3,3,0,0);
 /* smashed greenhouse: iron frame and a few panes left */
 const hx0=-44,hx1=-32,hz0=-12,hz1=2;for(let x=hx0;x<=hx1;x+=3){B(x-.06,hz0-.06,x+.06,hz0+.06,0,2.8,'#2b2f2a',{cat:'p'});B(x-.06,hz1-.06,x+.06,hz1+.06,0,2.8,'#2b2f2a',{cat:'p'})}
 B(hx0,hz0-.15,hx1,hz0+.15,0,.5,['#8c8479','brick'],{cat:'c'});B(hx0,hz1-.15,hx1,hz1+.15,0,.5,['#8c8479','brick'],{cat:'c'}); Bn(hx0,hz0,hx1,hz0+.1,2.7,2.8,'#2b2f2a');Bn(hx0,hz1-.1,hx1,hz1,2.7,2.8,'#2b2f2a');for(let i=0;i<5;i++){const x=hx0+1+i*2.3;Bg(x,hz0-.01,x+1.4,hz0+.01,.5,1.6+(i%3)*.4,'#a7c0b4');Bg(x+.5,hz1-.01,x+1.6,hz1+.01,.5,1.2+(i%2),'#a7c0b4')}
 [[-41,-9],[-38,-5],[-35,-9],[-41,-1],[-35,-1]].forEach(p=>B(p[0]-.9,p[1]-.4,p[0]+.9,p[1]+.4,0,.8,'dwood',{cat:'c'}));mnLitter(hx0,hz0,hx1,hz1,0,10);
 mnLawn(W,D)}
/* ---------- MANSION (replaces METRO; key stays 'metro') ---------- */
MD.metro={n:'MANSION',d:'An abandoned mansion: two floors of rooms, a grand hall with a staircase, a collapsed bedroom floor and an overgrown garden.',gc:'#a9ae90',gk:'lawn',
 sky:['#3a4148','#6b747a','#a5a89c'],fog:0x8a9088,fn:34,ff:150,sun:[0xffe2bc,1.25,[-35,45,28]],hemi:[0xb8c2c8,0x3a3428,.62],
 T:{dark:'#2c2824',rail:['#5a3d28','dwood'],step:['#5a3d28','dwood'],crate:['#9a7a4a','wood'],cover:['#8a8478','conc'],brick:['#f2e6dc','brick'],paper:['#c9c3b4','paper'],plaster:['#cbc4b6','plaster'],dwood:['#e8e0d6','dwood'],hedge:['#f0f4ea','hedge'],bark:['#efe8e0','bark'],boards:['#b9a890','boards'],slate:['#5a5e64','slate']},
 pve(){Perim(49,49,['#8a7f72','brick'],3.2);Sky('mtn',26,80,130,14,34,['#4b5248','#566052','#3f463e'],7);mnHouse(26,16);mnGarden()},
 crt:[[0,24],[0,-24],[-11,4],[11,-4]],zones:[[-11,8],[11,8],[-11,-8],[11,-8],[-20,8],[20,-8],[0,4],[0,-12],[-30,30],[30,-30],[0,40],[-38,-6]],bar:[[-34,22,1],[34,-22,1],[-12,-44,1],[12,44,1]],
 fx:[[-14,26],[14,-26],[38,10],[-24,40]],
 pvp:{hx:22,hz:17,sp:[[-19.5,-6],[19.5,6]],build(){Perim(22,17,['#8a7f72','brick'],7.9);mnHouse(21.6,16.6)}}};
try{MAPS.metro.n=MAPS.metro_p.n='MANSION';MAPS.metro.d=MAPS.metro_p.d=MD.metro.d;MAPS.metro.gc=MAPS.metro_p.gc=MD.metro.gc;MAPS.metro.fog=MAPS.metro_p.fog=MD.metro.fog}catch(e){}
/* the mansion has its own overgrown lawn: don't let the old tiled-floor look replace it */
try{delete SZG.metro}catch(e){}
/* and keep the photo concrete floor (used on the other maps) off the mansion lawn */
{const _bm=buildMap;buildMap=function(k){const r=_bm.apply(this,arguments);try{if(mzBase(k)==='metro'&&MAPS[k]&&MAPS[k].gm)MAPS[k].gm.userData.pt=1}catch(e){}return r}}
