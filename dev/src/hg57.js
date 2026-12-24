/* ===== real reloads: the magazine leaves the gun, falls to the floor, a new one goes in; every kind of gun reloads its own way ===== */
const RLX={sp:{},drops:[],act:0,gi:-1,mm:null,nm:null,did:0,ins:0,shc:0,fb:null};
const rlss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function rlClass(i){const w=W[i];if(!w||w.melee||!w.mag||i===5||i===6)return null;if(w.pel>1)return w.mag<=2?'dbl':'pump';if(i===13||i===45)return 'belt';if(w.zoom>=5)return 'bolt';if(!w.auto&&w.len<.33&&w.mag<=10&&w.rate>.3)return 'revolver';if(!w.auto&&w.len<.45)return 'pistol';if(w.len<.7)return 'smg';return 'rifle'}
function rlMain(g){let best=null,bn=0;g.children.forEach(m=>{if(m.isMesh&&m.geometry&&m.geometry.attributes.position&&m.geometry.attributes.position.count>bn){bn=m.geometry.attributes.position.count;best=m}});return best}
function rlSplit(i){const g=GM[i],m=g&&rlMain(g);if(!m)return null;const geo=m.geometry,key=geo.uuid;if(RLX.sp[i]&&RLX.sp[i].key===key)return RLX.sp[i];
 const r={key,m,geo,ok:0};RLX.sp[i]=r;try{const p=geo.attributes.position,cl=geo.attributes.color;if(geo.index||p.count%3||p.count<60||p.count>60000)return r;const n=p.count/3,par=new Int32Array(n);for(let t=0;t<n;t++)par[t]=t;const f=a=>{while(par[a]!==a){par[a]=par[par[a]];a=par[a]}return a};const mp=new Map();
  for(let t=0;t<n;t++)for(let v=0;v<3;v++){const k=Math.round(p.getX(t*3+v)*2000)+','+Math.round(p.getY(t*3+v)*2000)+','+Math.round(p.getZ(t*3+v)*2000),o=mp.get(k);if(o===undefined)mp.set(k,t);else{const a=f(t),b=f(o);if(a!==b)par[a]=b}}
  const C=new Map();for(let t=0;t<n;t++){const q=f(t);let c=C.get(q);if(!c){c={q,t:[],b:[9,9,9,-9,-9,-9]};C.set(q,c)}c.t.push(t);for(let v=0;v<3;v++){const x=p.getX(t*3+v),y=p.getY(t*3+v),z=p.getZ(t*3+v);c.b[0]=Math.min(c.b[0],x);c.b[1]=Math.min(c.b[1],y);c.b[2]=Math.min(c.b[2],z);c.b[3]=Math.max(c.b[3],x);c.b[4]=Math.max(c.b[4],y);c.b[5]=Math.max(c.b[5],z)}}
  let zmn=9,zmx=-9;C.forEach(c=>{zmn=Math.min(zmn,c.b[2]);zmx=Math.max(zmx,c.b[5])});const L=zmx-zmn;let mag=null;
  C.forEach(c=>{const h=c.b[4]-c.b[1],zl=c.b[5]-c.b[2],zc=(c.b[2]+c.b[5])/2;if(h<.06||zl>.24||c.t.length<20)return;if(zc<zmn+L*.12)return;if(!mag||c.b[1]<mag.b[1]-.004)mag=c});
  if(!mag)return r;const body=[],mg=[];for(let t=0;t<n;t++)(f(t)===mag.q?mg:body).push(t);
  const mk=ts=>{const g2=new THREE.BufferGeometry(),pa=new Float32Array(ts.length*9),ca=cl?new Float32Array(ts.length*9):null;ts.forEach((t,j)=>{for(let k=0;k<9;k++){const v=t*3+(k/3|0),c=k%3;pa[j*9+k]=c===0?p.getX(v):c===1?p.getY(v):p.getZ(v);if(ca)ca[j*9+k]=c===0?cl.getX(v):c===1?cl.getY(v):cl.getZ(v)}});g2.setAttribute('position',new THREE.BufferAttribute(pa,3));if(ca)g2.setAttribute('color',new THREE.BufferAttribute(ca,3));g2.computeVertexNormals();return g2};
  r.body=mk(body);r.mag=mk(mg);r.c=new THREE.Vector3((mag.b[0]+mag.b[3])/2,(mag.b[1]+mag.b[4])/2,(mag.b[2]+mag.b[5])/2);r.h=mag.b[4]-mag.b[1];r.top=mag.b[4];r.bb=mag.b;r.ok=1}catch(e){console.log('rlSplit',e)}return r}
function rlProp(geo,mat,from,vel,life,sc0){const m=new THREE.Mesh(geo,mat);from.updateWorldMatrix(true,false);from.matrixWorld.decompose(m.position,m.quaternion,m.scale);if(sc0)m.scale.multiplyScalar(sc0);sc.add(m);ray.set(m.position.clone(),new THREE.Vector3(0,-1,0));ray.far=6;let fy=(P.y||0)-1.6;try{const h=ray.intersectObjects(solids,false)[0];if(h)fy=h.point.y}catch(e){}
 RLX.drops.push({m,v:vel,fy,t:0,life:life||25,rest:0,spin:new THREE.Vector3((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)});while(RLX.drops.length>12){const o=RLX.drops.shift();sc.remove(o.m)}}
function rlDrops(dt){for(let i=RLX.drops.length-1;i>=0;i--){const d=RLX.drops[i];d.t+=dt;if(d.t>d.life){sc.remove(d.m);RLX.drops.splice(i,1);continue}if(d.rest)continue;d.v.y-=9.8*dt;d.m.position.addScaledVector(d.v,dt);d.m.rotation.x+=d.spin.x*dt;d.m.rotation.y+=d.spin.y*dt;d.m.rotation.z+=d.spin.z*dt;
  if(d.m.position.y<=d.fy+.03){d.m.position.y=d.fy+.03;if(Math.abs(d.v.y)>1.2){d.v.y*=-.3;d.v.x*=.5;d.v.z*=.5;d.spin.multiplyScalar(.4);try{snd(900,.03,'square',.05)}catch(e){}}else{d.rest=1;d.m.rotation.x=Math.PI/2*(Math.random()<.5?1:0);}}}}
const rlShM=new THREE.MeshStandardMaterial({color:0xb42a22,roughness:.5,metalness:.2}),rlBrM=new THREE.MeshStandardMaterial({color:0xc9a24a,roughness:.35,metalness:.8}),rlShG=new THREE.CylinderGeometry(.011,.011,.05,8),rlRdG=new THREE.CylinderGeometry(.006,.006,.04,8),rlBox=new THREE.BoxGeometry(.035,.1,.05);
function rlTiny(){if(RLX.tn)return RLX.tn;const m=new THREE.Mesh(rlShG,rlShM);m.visible=false;m.renderOrder=6;gun.add(m);return RLX.tn=m}
function rlEnd(){if(!RLX.act)return;RLX.act=0;try{const s=RLX.sp[RLX.gi];if(s&&s.ok&&s.m)s.m.geometry=s.geo}catch(e){}if(RLX.mm)RLX.mm.visible=false;if(RLX.nm)RLX.nm.visible=false;if(RLX.tn)RLX.tn.visible=false}
function rlBegin(){rlEnd();const i=cur,cls=rlClass(i);RLX.gi=i;RLX.cls=cls;RLX.act=1;RLX.did=0;RLX.ins=0;RLX.shc=0;RLX.s=null;
 if(!cls||cls==='pump'||cls==='dbl'||cls==='revolver')return;const s=rlSplit(i);if(s&&s.ok){RLX.s=s;s.m.geometry=s.body;if(!RLX.mm){RLX.mm=new THREE.Mesh(s.mag,s.m.material)}RLX.mm.geometry=s.mag;RLX.mm.material=s.m.material;if(RLX.mm.parent!==GM[i])GM[i].add(RLX.mm);RLX.mm.position.set(0,0,0);RLX.mm.rotation.set(0,0,0);RLX.mm.visible=true;
  if(!RLX.nm)RLX.nm=new THREE.Mesh(s.mag,s.m.material);RLX.nm.geometry=s.mag;RLX.nm.material=s.m.material;if(RLX.nm.parent!==GM[i])GM[i].add(RLX.nm);RLX.nm.visible=false}}
{const _r=reload;reload=function(){const was=rel;_r.apply(this,arguments);if(rel>0&&was<=0&&!HGM.on&&!(typeof whOn==='function'&&whOn()))try{rlBegin()}catch(e){console.log('rlBegin',e)}}}
function szReload(){try{const g=SZ.arms;const w=W[cur];if(!g||!g.visible||!(rel>0)||!SZ.rt||HGM.on||(typeof whOn==='function'&&whOn())){return false}if(!RLX.act||RLX.gi!==cur)rlBegin();
 const p=Math.max(0,Math.min(1,1-rel/SZ.rt)),ss=rlss,cls=RLX.cls||'rifle',o=szGrips(cur);if(!o)return false;const L=g.userData.L,R=g.userData.R,s=RLX.s;
 const tilt=ss(0,.12,p)-ss(.88,1,p);let gz=-.5,gx=.1,gy=.25;if(cls==='pistol'||cls==='revolver'){gz=-.38;gx=.08;gy=.18}else if(cls==='smg'){gz=-.45}else if(cls==='bolt'){gz=-.3;gy=.12}else if(cls==='pump'||cls==='dbl'){gz=-.65;gx=-.1}
 gun.rotation.x+=gx*tilt;gun.rotation.z+=gz*tilt;gun.rotation.y+=gy*tilt;gun.position.y+=.2*tilt;gun.position.x+=-.12*tilt;gun.position.z+=.08*tilt;
 const Lh=o.L.clone(),Rh=o.R.clone(),V=(x,y,z)=>new THREE.Vector3(x,y,z);
 const mc=s?s.c:new THREE.Vector3(o.R.x,o.R.y-.02,(o.R.z+o.L.z)/2+.05),mh=s?s.h:.12,mtop=s?s.top:mc.y+mh/2;
 const belt=mc.clone().add(V(-.07,-.3,.14)),nm=RLX.nm,mm=RLX.mm,tn=rlTiny();let carry=null;tn.visible=false;
 const click=(k,f)=>{if(RLX['c'+k])return;RLX['c'+k]=1;try{snd(f||520,.05,'square',.12)}catch(e){}};if(p<.02){for(let k=0;k<8;k++)RLX['c'+k]=0}
 if(cls==='rifle'||cls==='smg'||cls==='pistol'||cls==='bolt'||cls==='belt'){
  const out=ss(.14,.27,p),ins=ss(.5,.64,p),below=V(0,-(mh+.05),0);
  if(mm&&s){mm.position.copy(below).multiplyScalar(out);mm.visible=p<.28}
  if(p>=.27&&!RLX.did){RLX.did=1;click(0,380);try{const geo=s?s.mag:rlBox,mat=s?s.m.material:rlBrM;const src=mm||gun;if(s&&mm){mm.visible=true;rlProp(geo,mat,mm,V((Math.random()-.5)*.8,-.5,.6+Math.random()*.6).applyQuaternion(gun.getWorldQuaternion(new THREE.Quaternion())),30)}else{const t=new THREE.Mesh(rlBox,mat);t.position.copy(mc);gun.add(t);t.updateWorldMatrix(true,false);const wm=t.matrixWorld.clone();gun.remove(t);const q=new THREE.Mesh(rlBox,mat);wm.decompose(q.position,q.quaternion,q.scale);sc.add(q);ray.set(q.position.clone(),V(0,-1,0));ray.far=6;let fy=(P.y||0)-1.6;try{const h=ray.intersectObjects(solids,false)[0];if(h)fy=h.point.y}catch(e){}RLX.drops.push({m:q,v:V(0,-.5,.8),fy,t:0,life:30,rest:0,spin:V(2,1,1)})}}catch(e){}if(mm)mm.visible=false}
  // left hand: to the magazine, pull, fetch a new one, push it in, then the handguard
  const toMag=ss(.1,.17,p),pull=out,toBelt=ss(.28,.4,p),fromBelt=ss(.44,.5,p),push=ins,back=ss(.66,.72,p);
  const hm=mc.clone().add(V(0,-mh*.5-.02,0));
  Lh.lerp(hm,toMag).add(below.clone().multiplyScalar(pull*(1-toBelt)));Lh.lerp(belt,toBelt*(1-fromBelt));
  const hm2=mc.clone().add(V(0,-mh*.5-.02,0)).add(below.clone().multiplyScalar(1-push));Lh.lerp(hm2,fromBelt*(1-back));Lh.lerp(o.L,back);
  if(nm&&s){nm.visible=p>.34&&p<.66;const carryP=ss(.34,.44,p);nm.position.copy(belt).sub(mc).multiplyScalar(1-fromBelt).add(below.clone().multiplyScalar((1-push)*fromBelt)).add(V(0,.0,0));if(p>.44)nm.position.copy(below).multiplyScalar(1-push);else nm.position.copy(Lh).sub(mc).add(V(0,mh*.5+.02,0))}
  else if(!s){tn.visible=false}
  if(p>.64&&p<.67)click(1,560);
  // chamber: right-hand or left-hand pull
  const ch=ss(.72,.8,p)-ss(.8,.88,p);
  if(cls==='pistol'){Lh.lerp(V(o.R.x,o.R.y+.07,o.R.z-.1),ss(.7,.75,p)*(1-ss(.88,.93,p)));Lh.z+=.09*ch;if(p>.8&&p<.83)click(2,640);gun.position.z+=.0}
  else if(cls==='bolt'){Rh.add(V(0,.05,.0).multiplyScalar(ss(.7,.76,p)-ss(.88,.92,p)));Rh.z+=.1*ch;if(p>.8&&p<.83)click(2,640)}
  else{Lh.lerp(V(o.R.x,o.R.y+.14,o.R.z-.12),ss(.7,.75,p)*(1-ss(.86,.9,p)));Lh.z+=.1*ch;if(p>.8&&p<.83)click(2,640)}
 }else if(cls==='pump'){
  const n=Math.max(3,Math.min(6,Math.round(W[cur].mag*.7))),cp=(p-.12)/.72,pumpP=ss(.86,.93,p)-ss(.93,1,p);
  if(cp>0&&cp<1){const c=cp*n,f=c-Math.floor(c),port=V(o.R.x,o.R.y-.05,(o.R.z+o.L.z)/2);const bel=port.clone().add(V(-.1,-.22,.12));
   if(f<.45){Lh.copy(bel).lerp(port,ss(0,.45,f));tn.visible=true;tn.position.copy(Lh);tn.rotation.set(1.2,0,.4)}else{Lh.copy(port).lerp(bel,ss(.55,1,f));if(f>.45&&f<.5)click(3+Math.floor(c)%3,700)}}
  else if(cp>=1){Lh.copy(o.L);Lh.z+=.12*pumpP;Rh.z+=0;if(p>.9&&p<.92)click(7,520)}
 }else if(cls==='dbl'){
  const br=ss(.1,.24,p)-ss(.74,.84,p);gun.rotation.x+=-.5*br;gun.position.y+=.03*br;if(p>.24&&!RLX.did){RLX.did=1;click(0,450);for(let k=0;k<2;k++){try{rlProp(rlShG,rlShM,gun,V((k?.3:-.3)+(Math.random()-.5)*.3,1.2,1.4).applyQuaternion(gun.getWorldQuaternion(new THREE.Quaternion())),20)}catch(e){}}}
  const port=V(o.R.x,o.R.y+.02,o.R.z-.1),bel=port.clone().add(V(-.1,-.22,.12));const go=ss(.3,.42,p)*(1-ss(.5,.6,p)),ret=ss(.6,.7,p)*(1-ss(.74,.8,p));
  Lh.copy(bel).lerp(port,ss(.36,.5,p));if(p<.3||p>.7)Lh.copy(o.L);if(p>.3&&p<.58){tn.visible=true;tn.position.copy(Lh);tn.rotation.set(1.2,0,.4)}if(p>.78&&p<.8)click(2,300)
 }else if(cls==='revolver'){
  const sw=ss(.1,.22,p)-ss(.66,.78,p);gun.rotation.z+=.5*sw;gun.rotation.y+=-.1*sw;if(p>.24&&!RLX.did){RLX.did=1;click(0,420);const nS=Math.min(6,W[cur].mag);for(let k=0;k<nS;k++){try{rlProp(rlShG,rlBrM,gun,V((Math.random()-.5)*.8,-.4,.5+Math.random()*.5).applyQuaternion(gun.getWorldQuaternion(new THREE.Quaternion())),20,.8)}catch(e){}}}
  const cyl=V(o.R.x+.02,o.R.y+.04,o.R.z-.05),bel=cyl.clone().add(V(-.1,-.2,.12));
  Lh.copy(o.L);if(p>.1&&p<.3)Lh.lerp(cyl,ss(.1,.18,p));if(p>=.3&&p<.5){Lh.copy(cyl).lerp(bel,ss(.3,.4,p))}if(p>=.5&&p<.72){Lh.copy(bel).lerp(cyl,ss(.5,.62,p));tn.visible=p<.64;tn.position.copy(Lh);tn.rotation.set(1.2,0,0)}if(p>=.72)Lh.copy(cyl).lerp(o.L,ss(.72,.84,p));if(p>.76&&p<.78)click(2,300)
 }
 szPlace(L,Lh,1);szPlace(R,Rh,-1);return true}catch(e){if(!RLX.er){RLX.er=1;console.log('szReload2',e)}return false}}
{const _m=mfUpd;let lt=performance.now();mfUpd=function(){_m();const n=performance.now(),dt=Math.min(.1,(n-lt)/1000);lt=n;try{rlDrops(dt);if(RLX.act&&(!(rel>0)||cur!==RLX.gi))rlEnd()}catch(e){}}}
