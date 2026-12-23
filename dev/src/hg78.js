/* ===== CHAT B · MAPS: hg78 = real scanned materials and furniture in the MANSION (Poly Haven, CC0), loaded on Medium/High from mnscan.js =====
   collision never changes: the scans are fitted into the same places as the furniture they replace; new decor uses simple boxes for collision */
const MNSCV=1,MNSC={ld:null,tx:{},mat:{},geo:{}};
const MNSDIM={"Sofa_01":[1.571,0.797,0.658],"ArmChair_01":[0.848,1.065,0.765],"WoodenChair_01":[0.689,2.273,0.656],"WoodenTable_01":[1.8,0.549,0.658],"CoffeeTable_01":[1.542,0.523,0.974],"GothicBed_01":[1.492,1.535,2.041],"GothicCabinet_01":[1.72,2.362,1.117],"wooden_bookshelf_worn":[1.374,2.063,0.582],"wooden_crate_01":[0.82,0.348,0.408],"Chandelier_01":[0.747,0.798,0.815],"ornate_mirror_01":[0.486,0.744,0.026],"fancy_picture_frame_01":[0.604,0.464,0.02],"fancy_picture_frame_02":[0.659,0.77,0.092],"vintage_grandfather_clock_01":[0.626,2.192,0.426],"marble_bust_01":[0.272,0.515,0.299],"antique_ceramic_vase_01":[0.256,0.441,0.256],"Ottoman_01":[0.884,0.624,0.621],"ClassicNightstand_01":[0.568,0.7,0.424],"GothicCommode_01":[1.202,1.212,0.581],"vintage_suitcase":[1.621,0.572,0.239],"book_encyclopedia_set_01":[0.553,0.237,0.163],"dead_tree_trunk":[3.049,0.288,0.276],"tree_stump_01":[1.425,0.571,1.59],"potted_plant_02":[0.698,0.843,0.658]};
/* which scan replaces which of our models */
const MNSWAP={couch:'Sofa_01',arm:'ArmChair_01',chair:'WoodenChair_01',table:'WoodenTable_01',bed:'GothicBed_01',ward:'GothicCabinet_01',crate:'wooden_crate_01'};
/* our surface kinds -> scanned material and its real size in metres */
const MNSURF={brick:['red_bricks_04',2.5],paper:['worn_cracked_plaster',1.8],plaster:['damaged_plaster',1.85],boards:['wood_floor_worn',2],carpet:['dirty_carpet',1.2],slate:['roof_slates_02',3],gravel:['gravel_floor',2.25]};
function mnScanLoad(cb){if(window.MNSCAN){cb&&cb();return}if(MNSC.ld){cb&&MNSC.ld.push(cb);return}MNSC.ld=cb?[cb]:[];const s=document.createElement('script');s.src='mnscan.js?v='+MNSCV;s.onload=()=>{const l=MNSC.ld;MNSC.ld=null;l.forEach(f=>{try{f()}catch(e){console.error('mnscan',e)}})};s.onerror=()=>{MNSC.ld=null};document.head.appendChild(s)}
function mnScTex(k,rep){if(!k)return null;const key=k+'|'+(rep||1);if(MNSC.tx[key])return MNSC.tx[key];const t=new THREE.TextureLoader().load(MNSCAN.tx[k]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(rep)t.repeat.set(rep,rep);return MNSC.tx[key]=t}
function mnScGeo(d){const P=new Uint16Array(hgB64(d.p)),O=new Int8Array(hgB64(d.o)),U=new Int16Array(hgB64(d.u)),I=d.big?new Uint32Array(hgB64(d.i)):new Uint16Array(hgB64(d.i)),pos=new Float32Array(d.n*3),nor=new Float32Array(d.n*3),uv=new Float32Array(d.n*2);
 for(let i=0;i<d.n;i++){for(let k=0;k<3;k++){pos[i*3+k]=d.mn[k]+(d.mx[k]-d.mn[k])*P[i*3+k]/65535;nor[i*3+k]=O[i*3+k]/127}uv[i*2]=U[i*2]/1024;uv[i*2+1]=U[i*2+1]/1024}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();return g}
/* the parts of one scan, each with its own material */
function mnScParts(name){if(MNSC.geo[name])return MNSC.geo[name];const m=MNSCAN.m[name];if(!m||!m.parts)return null;
 return MNSC.geo[name]=m.parts.map(p=>{const mk=(p.d||'')+'|'+(p.n||'')+'|'+p.a+'|'+p.c;let mat=MNSC.mat[mk];if(!mat){mat=MNSC.mat[mk]=new THREE.MeshStandardMaterial({map:mnScTex(p.d),normalMap:mnScTex(p.n),color:new THREE.Color(p.c[0],p.c[1],p.c[2]),roughness:.85,metalness:0,transparent:false,alphaTest:p.a?.45:0,side:p.a?THREE.DoubleSide:THREE.FrontSide})}return{g:mnScGeo(p.g),mat}})}
/* fit a scan inside a box (w,h,d) sitting on the floor: one uniform scale, centred, base at 0 */
function mnScFit(name,w,h,d){const D=MNSDIM[name],b=MNSCAN.m[name].box;const s=Math.min(w/D[0],d/D[2],h/D[1]*1.15);return new THREE.Matrix4().makeScale(s,s,s).premultiply(new THREE.Matrix4().makeTranslation(-(b[0]+b[3])/2*s,-b[1]*s,-(b[2]+b[5])/2*s))}
/* decor placed only in the mansion: [name, x, y, z, yaw, collide] (world coordinates); fallback boxes on Low */
const MNDEC=[];
function mnDecor(n,x,y,z,yaw,col,sc){const D=MNSDIM[n];if(!D||MZ.dry)return;sc=sc||1;const c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw)),w=(D[0]*c+D[2]*s)*sc,d=(D[0]*s+D[2]*c)*sc,h=D[1]*sc;
 if(col)Bc(x-w/2,z-d/2,x+w/2,z+d/2,y,y+h);if(S.gfx==='low'&&col)Bn(x-w/2,z-d/2,x+w/2,z+d/2,y,y+h,['#6a5038','dwood']);MNDEC.push([n,x,y,z,yaw,sc])}
function mnMansionDecor(){MNDEC.length=0;const F=3.6;
 /* the great hall: a chandelier still hanging, a grandfather clock, a bust on the side table, plants by the door */
 mnDecor('Chandelier_01',3.5,7.25-.8*1.6,7,0,0,1.6);mnDecor('vintage_grandfather_clock_01',-6.55,0,13.5,Math.PI/2,1);mnDecor('marble_bust_01',-5,.9,12,.4,0);mnDecor('potted_plant_02',-5.8,0,15,0,1);mnDecor('potted_plant_02',5.8,0,15,1,1);
 /* drawing room (east): mirror over the fireplace, ottoman, vase, paintings */
 mnDecor('ornate_mirror_01',15.7,1.75,4.2,-Math.PI/2,0,1.3);mnDecor('Ottoman_01',11.2,0,6.6,.3,1);mnDecor('antique_ceramic_vase_01',13.2,.45,4.6,0,0);
 mnDecor('fancy_picture_frame_02',8.6,1.6,.15,0,0,1.2);mnDecor('fancy_picture_frame_01',7.15,1.7,10.5,Math.PI/2,0,1.3);
 /* library (west): books on the table, a commode, paintings */
 mnDecor('book_encyclopedia_set_01',-11.8,.76,6,.2,0);mnDecor('GothicCommode_01',-8,0,15.5,Math.PI,1);mnDecor('fancy_picture_frame_01',-14,1.7,.15,0,0,1.4);
 /* dining room: a second chandelier under the hole in the ceiling */
 mnDecor('fancy_picture_frame_02',-20,1.6,.15,0,0,1.3);mnDecor('antique_ceramic_vase_01',21,.78,8,0,0);
 /* bedrooms upstairs: nightstands, a commode, a suitcase left behind, a mirror */
 mnDecor('ClassicNightstand_01',12.4,F,13.3,Math.PI,1);mnDecor('ClassicNightstand_01',-12.4,F,13.3,Math.PI,1);mnDecor('GothicCommode_01',-8.5,F,6,Math.PI/2,1);mnDecor('vintage_suitcase',-14.5,F,3,.3,0,.6);
 mnDecor('ornate_mirror_01',16.75,F+1.6,9,-Math.PI/2,0,1.3);mnDecor('fancy_picture_frame_01',11,F+1.5,.15,0,0,1.4);mnDecor('book_encyclopedia_set_01',12,F+.78,-9,1,0);
 /* garden: a fallen trunk and old stumps */
 mnDecor('dead_tree_trunk',26,0,-38,.4,1,1.2);mnDecor('tree_stump_01',-30,0,30,0,1);mnDecor('tree_stump_01',28,0,20,1.3,1);mnDecor('tree_stump_01',-20,0,-42,2,1)}
{const d=MD.metro,p0=d.pve;d.pve=function(){p0.apply(this,arguments);try{mnMansionDecor()}catch(e){console.error('decor',e)}};const b0=d.pvp.build;d.pvp.build=function(){MNDEC.length=0;b0.apply(this,arguments)}}
/* swap in the scans once loaded (Medium/High) */
function mnScanApply(k){try{if(!window.MNSCAN||S.gfx==='low'||mzBase(k)!=='metro')return;const m=MAPS[k];if(!m||!m.o||m.mnScan)return;m.mnScan=1;
 /* 1. surfaces: our batches of brick, plaster, boards... get the scanned material; the dirt shading in the vertex colours stays */
 const T=MD.metro.T;for(const kind in MNSURF){const key=kind,src=MZM[key];if(!src)continue;const S_=MNSURF[kind],sd=MNSCAN.m['_s_'+S_[0]];if(!sd)continue;const us=MZUS[kind]||.5,rep=1/(S_[1]*us);
  const tint=new THREE.Color((T[kind]&&T[kind][0])||'#ffffff'),mat=new THREE.MeshStandardMaterial({map:mnScTex(sd.d,rep),normalMap:mnScTex(sd.n,rep),roughness:.9,vertexColors:true});mat.color.setRGB(1/Math.max(.2,tint.r),1/Math.max(.2,tint.g),1/Math.max(.2,tint.b)).multiplyScalar(kind==='boards'?.62:kind==='brick'?.85:.9);
  for(const o of m.o)if(o.isMesh&&o.material===src)o.material=mat}
 /* the lawn under the long grass */const lg=MNSCAN.m['_s_leafy_grass'];if(lg&&m.gm){m.gm.map=mnScTex(lg.d,65);m.gm.normalMap=mnScTex(lg.n,65);m.gm.color.set('#b8c0a8');m.gm.needsUpdate=true}
 /* 2. furniture: replace our models with the scans, fitted into the same places */
 const swapped=new Set(),add=[];const by={};(m.mnF||[]).forEach(f=>{if(MNSWAP[f[0]])(by[f[0]]=by[f[0]]||[]).push(f)});
 for(const n in by){const sn=MNSWAP[n],parts=mnScParts(sn);if(!parts)continue;const P=MNC[n];let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];P.forEach(p=>{for(let i=0;i<3;i++){a[i]=Math.min(a[i],p[i]);b[i]=Math.max(b[i],p[i+3])}});
  const fit=mnScFit(sn,b[0]-a[0],b[1]-a[1],b[2]-a[2]).premultiply(new THREE.Matrix4().makeTranslation((a[0]+b[0])/2,a[1],(a[2]+b[2])/2));
  /* a long slot (several metres of bookshelf) gets several scans side by side */
  const list=[];by[n].forEach(f=>{const e=f[1].elements,sx=Math.hypot(e[0],e[1],e[2]),W=(b[0]-a[0])*sx,one=MNSDIM[sn][0]*Math.min(1,(b[2]-a[2])/MNSDIM[sn][2]),cnt=n==='shelf'?Math.max(1,Math.round(W/Math.max(.5,one))):1;
   if(cnt===1){list.push(f[1].clone().multiply(fit));return}const sub=mnScFit(sn,W/cnt,b[1]-a[1],b[2]-a[2]);for(let i=0;i<cnt;i++){const cx=a[0]+(b[0]-a[0])*(i+.5)/cnt;list.push(f[1].clone().multiply(new THREE.Matrix4().makeTranslation(cx,a[1],(a[2]+b[2])/2).multiply(new THREE.Matrix4().makeScale(1/sx,1,1)).multiply(sub)))}});
  parts.forEach(p=>{const im=new THREE.InstancedMesh(p.g,p.mat,list.length);list.forEach((M,i)=>im.setMatrixAt(i,M));im.instanceMatrix.needsUpdate=true;im.castShadow=im.receiveShadow=true;im.frustumCulled=false;add.push(im)});swapped.add(n)}
 /* hide our versions of the swapped pieces */for(const o of m.o)if(o.isInstancedMesh&&o.userData.mnN&&swapped.has(o.userData.mnN))o.visible=false,o.userData.mnHide=1;
 /* 3. decor */const dby={};(m.mnD||[]).forEach(d=>(dby[d[0]]=dby[d[0]]||[]).push(d));const o3=new THREE.Object3D();
 for(const n in dby){const parts=mnScParts(n);if(!parts)continue;const b=MNSCAN.m[n].box;parts.forEach(p=>{const im=new THREE.InstancedMesh(p.g,p.mat,dby[n].length);dby[n].forEach((d,i)=>{o3.position.set(d[1],d[2],d[3]);o3.rotation.set(0,d[4],0);o3.scale.setScalar(d[5]);o3.updateMatrix();
   const c=new THREE.Matrix4().makeTranslation(-(b[0]+b[3])/2,n==='Chandelier_01'?-b[4]:-b[1],-(b[2]+b[5])/2);im.setMatrixAt(i,o3.matrix.clone().multiply(c))});im.instanceMatrix.needsUpdate=true;im.castShadow=im.receiveShadow=true;im.frustumCulled=false;add.push(im)})}
 mnAddToMap(k,add)}catch(e){console.error('mansion scans',e)}}
{const _bm=buildMap;buildMap=function(k){const r=_bm.apply(this,arguments);try{if(mzBase(k)==='metro'&&MAPS[k]){MAPS[k].mnF=MNF.slice();MAPS[k].mnD=MNDEC.slice();if(S.gfx!=='low')mnScanLoad(()=>{const go=()=>{if(MAPS[k].mnFurn||!window.MZBLEND)mnScanApply(k);else setTimeout(go,200)};go()})}}catch(e){console.error(e)}return r}}
