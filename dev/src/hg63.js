/* ===== CHAT B · MAPS: hg63 = no speed/jump/heal pads on the four changed maps; medkits lying around instead (bandage, painkillers, med pack) ===== */
const MNMED={};/* map key -> spots [x,y,z,kind] (world) */
{const _pd=Pd;Pd=function(x,z,t){if(mnIsFour(MZ.id)){if(!MZ.dry)(MNMED[MZ.id]=MNMED[MZ.id]||[]).push([x*MZ.sg,0,z*MZ.sz,['pills','bandage','medpack'][t]||'bandage']);return}return _pd(x,z,t)}}
/* hand-placed spots for the mansion (world coordinates) */
const MNMEDH={metro:[[11,0,13.5,'bandage'],[-11.5,0,6,'pills'],[21,0,8,'medpack'],[-21,0,4,'bandage'],[11,0,-8,'pills'],[-12,0,-9,'bandage'],[20.5,0,-10,'medpack'],[-20,0,-12,'pills'],
 [11,3.6,12,'pills'],[-14.2,3.6,12.5,'bandage'],[21,3.6,-4,'medpack'],[-21,3.6,-11,'bandage'],[4,3.6,-13,'pills'],[0,0,9,'bandage'],[18,.25,-31,'pills'],[-24.6,0,-33,'medpack'],[-38,0,-5,'bandage'],[34,0,30,'pills']],
 metro_p:[[11,0,13,'bandage'],[-11.5,0,6,'pills'],[19,0,8,'medpack'],[-19,0,-12,'bandage'],[11,3.6,12,'pills'],[-11,3.6,-8,'medpack'],[0,0,9,'bandage']]};
const MNHEAL={bandage:[25,'BANDAGE +25 HP'],pills:[40,'PAINKILLERS +40 HP'],medpack:[80,'MED PACK +80 HP']};
function mnPills(){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.1,14),new THREE.MeshStandardMaterial({color:0xc8701a,roughness:.3,transparent:true,opacity:.85})),c=new THREE.Mesh(new THREE.CylinderGeometry(.038,.038,.03,14),new THREE.MeshStandardMaterial({color:0xf2f2ee,roughness:.5})),l=new THREE.Mesh(new THREE.CylinderGeometry(.036,.036,.05,14,1,true),new THREE.MeshStandardMaterial({color:0xf8f6f0,roughness:.8}));
 b.position.y=.05;c.position.y=.115;l.position.y=.05;[b,c,l].forEach(m=>{m.castShadow=true;g.add(m)});const b2=b.clone();b2.position.set(.09,.035,.02);b2.rotation.z=Math.PI/2;g.add(b2);return g}
function mnMedModel(kind){let g;try{if(kind==='pills')g=mnPills();else g=hgModel(kind==='medpack'?'medkit':'bandage',kind==='medpack'?1.6:1.4)}catch(e){g=new THREE.Group();const q=new THREE.Mesh(new THREE.BoxGeometry(.3,.15,.2),new THREE.MeshStandardMaterial({color:0xeeeeee}));q.position.y=.075;g.add(q)}
 g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
{const _bm=buildMap;buildMap=function(k){if(mnIsFour(k))MNMED[k]=[];const r=_bm.apply(this,arguments);try{if(mnIsFour(k)&&MAPS[k]){const list=(MNMEDH[k]||[]).concat(MNMED[k]||[]),meds=[];
  list.forEach(([x,y,z,kind],i)=>{const g=mnMedModel(kind),gy=typeof groundAt==='function'?groundAt(x,z,y+.3,.2):y;g.position.set(x,Math.max(y,gy),z);g.rotation.y=i*1.7;meds.push({x,y:g.position.y,z,kind,cd:0,g})});
  mnAddToMap(k,meds.map(m=>m.g));MAPS[k].meds=meds}}catch(e){console.error('medkits',e)}return r}}
/* walk over a medkit to use it (only when hurt); it comes back after 25 s. Heals follow the same rules as the old heal pads */
(function mnMedLoop(){requestAnimationFrame(mnMedLoop);try{if(typeof curMap==='undefined'||!MAPS[curMap]||!MAPS[curMap].meds)return;const L=MAPS[curMap].meds,dt=1/60,pvp=typeof MP!=='undefined'&&MP.on&&MP.pvp;
 for(const m of L){m.cd=Math.max(0,m.cd-dt);m.g.visible=m.cd<=0&&!pvp;if(m.cd>0||pvp||state!=='play'||!P.alive)continue;
  if(Math.hypot(P.x-m.x,P.z-m.z)<1.3&&Math.abs((P.y||0)-m.y)<1.3){const max=window.__hpm?__hpm():100;if(P.hp>=max)continue;const h=MNHEAL[m.kind];P.hp=Math.min(max,P.hp+h[0]);P.bonus=(P.bonus||0)+3;toast(h[1]);snd(700,.2,'sine',.25);m.cd=25}}}catch(e){}})();
/* body-cam look (Chat A's module) on the four changed maps; it switches itself off on Low and outside these maps */
setTimeout(()=>{try{SZBC.auto=1}catch(e){}},0);
