/* ===== CHAT B · MAPS: hg61 = realistic nature on the main maps (Hunger Games trees, bushes and grass) + ammo packs on the four changed maps ===== */
const MNFOUR=['metro','neon','frost','outpost'];
const mnIsFour=k=>MNFOUR.includes(mzBase(k||''));
/* meshes built with a given batch flag (fbn = nature stand-ins, fbf = furniture stand-ins) */
function mnFbMeshes(k,fl){const m=MAPS[k];if(!m||!m.o)return[];return m.o.filter(o=>o.isMesh&&o.material&&Object.keys(MZM).some(key=>key.endsWith('|'+fl)&&MZM[key]===o.material))}
/* add meshes that arrive after the map was built: they belong to the map (hidden with it) */
function mnAddToMap(k,list){const m=MAPS[k];if(!m)return;const on=(typeof curMap!=='undefined'&&curMap===k);list.forEach(o=>{o.visible=on;sc.add(o);m.o&&m.o.push(o)})}
function mnDropFromMap(k,list){const m=MAPS[k];list.forEach(o=>{sc.remove(o);if(m&&m.o){const i=m.o.indexOf(o);if(i>=0)m.o.splice(i,1)}})}
/* the real trees and overgrown bushes (from the Hunger Games pack) replace the stand-in boxes; collision stays on the trunks and hedge blocks */
function mnNature(k){try{if(!window.HGREAL||!HGREAL.w||S.gfx==='low'||!(MNN.byMap[k]))return;const NN=MNN.byMap[k];const m=MAPS[k];if(!m||m.mnNat)return;m.mnNat=1;
 const T=HGREAL.w.t,out=[],o3=new THREE.Object3D(),grp=(name,list)=>{if(!list.length||!T[name])return;const e=T[name],G=hgTreeGeo(name),M=hgTreeMats(e);
   [[G.b,M.b],[G.l,M.l]].forEach(([g,mat])=>{if(!g)return;const im=new THREE.InstancedMesh(g,mat,list.length);list.forEach((p,i)=>{o3.position.set(p[0],p[1]||0,p[2]);o3.rotation.set(0,p[3]||0,0);o3.scale.set(p[4],p[5],p[6]);o3.updateMatrix();im.setMatrixAt(i,o3.matrix)});
    im.instanceMatrix.needsUpdate=true;im.castShadow=true;im.receiveShadow=true;im.frustumCulled=false;if(mat===M.l&&M.d)im.customDepthMaterial=M.d;out.push(im)})};
 const trees=mzBase(k)==='frost'?{Tree_2_A:[],Tree_2_C:[]}:{Tree_1_A:[],Tree_3_A:[],Tree_1_B:[],Tree_4_A:[],Tree_2_A:[]},tk=Object.keys(trees);
 NN.t.forEach((t,i)=>{const n=tk[i%tk.length],s=t[2]/T[n].H*1.15;trees[n].push([t[0],0,t[1],(i*2.39)%6.28,s,s,s])});tk.forEach(n=>grp(n,trees[n]));
 const bush={Bush_2_A:[],Bush_3_A:[],Bush_4_A:[]},bk=Object.keys(bush);let bi=0;
 NN.h.forEach(h=>{const ax=h[2]-h[0]>h[3]-h[1],L=ax?h[2]-h[0]:h[3]-h[1],th=ax?h[3]-h[1]:h[2]-h[0],n=Math.max(1,Math.round(L/.75));
  for(let i=0;i<n;i++){const u=(i+.5)/n,name=bk[(bi++)%3],e=T[name],sy=h[4]/e.H*(.95+Math.random()*.2),sa=1.25*(L/n)/.85,sb=th/.85*1.25,x=ax?h[0]+u*(h[2]-h[0]):(h[0]+h[2])/2+(Math.random()-.5)*.2,z=ax?(h[1]+h[3])/2+(Math.random()-.5)*.2:h[1]+u*(h[3]-h[1]);
   bush[name].push([x,-.08,z,(Math.random()<.5?0:Math.PI)+(ax?0:Math.PI/2),ax?sa:sb,sy,ax?sb:sa])}});
 bk.forEach(n=>grp(n,bush[n]));
 /* only swap once the leaves are really there: otherwise keep the stand-ins */
 if(!out.length)return;mnDropFromMap(k,mnFbMeshes(k,'fbn'));mnAddToMap(k,out)}catch(e){console.error('mansion nature',e)}}
/* wind for the borrowed tree shaders when we're not in the Hunger Games */
{let lt=0;(function mnWind(t){requestAnimationFrame(mnWind);try{if(typeof HGM!=='undefined'&&HGM.on)return;const dt=lt?Math.min(.1,(t-lt)/1000):0;lt=t;HGWR.wind.value+=dt}catch(e){}})(0)}
{const _bm=buildMap;buildMap=function(k){MNN.t=[];MNN.h=[];const r=_bm.apply(this,arguments);try{if(MD[mzBase(k)]&&(MNN.t.length||MNN.h.length))MNN.byMap[k]={t:MNN.t.slice(),h:MNN.h.slice()};if(MNN.byMap[k]&&S.gfx!=='low'){if(window.HGREAL&&HGWR.ok)mnNature(k);else hgRealLoad(()=>{const go=()=>{if(HGWR.ok)mnNature(k);else setTimeout(go,150)};go()})}}catch(e){}return r}}

/* ---------- ammo packs (the four changed maps): a real ammo bag on the floor; walk over it or press F for FULL ammo; it comes back after 30 s ---------- */
function mnAmmoPack(){const g=new THREE.Group(),M=(c,r,mp)=>new THREE.MeshStandardMaterial({color:c,roughness:r,map:mp||null}),can=M(0x4a5532,.55,MZPT.metal||null),bag=M(0x5d6440,.95,MZPT.rug||null),strap=M(0x2e3024,.9),brass=M(0xb8923a,.35);brass.metalness=.7;can.metalness=.4;
 const bx=(w,h,d,m,x,y,z)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=true;g.add(q);return q};
 /* olive canvas ammo bag with flap and straps */bx(.52,.26,.3,bag,-.14,.13,0);bx(.54,.06,.32,bag,-.14,.27,.01).rotation.x=.06;bx(.05,.29,.33,strap,-.3,.14,0);bx(.05,.29,.33,strap,.02,.14,0);bx(.08,.05,.02,brass,-.3,.2,.17);bx(.08,.05,.02,brass,.02,.2,.17);
 /* metal ammo can next to it */bx(.3,.2,.16,can,.3,.1,.05);bx(.32,.03,.18,can,.3,.215,.05);bx(.16,.02,.03,strap,.3,.24,.05);
 /* loose rounds */for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.06,6),brass);r.rotation.z=Math.PI/2;r.rotation.y=i*.7;r.position.set(.1+i*.05,.008,.2+i*.02);g.add(r)}
 return g}
{const _mk=mkCrates;mkCrates=function(m,l){if(!mnIsFour(MZ.id))return _mk(m,l);m.crates=[];l.forEach(([x,z])=>{const g=mnAmmoPack();g.position.set(x,(typeof groundAt==='function'?groundAt(x,z,99,.3):0),z);g.rotation.y=Math.random()*6.28;sc.add(g);
  /* uiLoop recolours c.m every frame: give it a harmless stand-in so the bag keeps its colours */
  m.crates.push({x,z,cd:0,m:{material:{color:{setHex(){}}}},pk:g,pack:1})})}}
/* walk over a pack: full ammo, the pack disappears until it comes back */
function mnPackTake(c){if(!c||c.cd>0)return;ammo.forEach((a,i)=>{if(W[i]&&!W[i].melee){a.mag=W[i].mag;a.res=W[i].res}});c.cd=30;P.bonus=(P.bonus||0)+5;toast('AMMO PACK: FULL AMMO');snd(520,.15,'square',.2)}
{const _di=doInteract;doInteract=function(){if(near&&near.pack){mnPackTake(near);return}return _di.apply(this,arguments)}}
(function mnPackLoop(){requestAnimationFrame(mnPackLoop);try{if(!crates||!crates.length||!crates[0].pack)return;for(const c of crates){c.pk.visible=c.cd<=0;if(state==='play'&&P.alive&&c.cd<=0&&Math.hypot(P.x-c.x,P.z-c.z)<1.1)mnPackTake(c)}
 if(near&&near.pack)ip.textContent=TOUCH?'TAP: TAKE AMMO PACK':'PRESS F OR WALK OVER: AMMO PACK'}catch(e){}})();
