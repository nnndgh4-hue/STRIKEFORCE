/* ===== bullet casings: brass pops out of the gun, bounces and stays on the floor for a while (modest amount) ===== */
const CSX={n:0,cap:44,i:0,im:null,d:[],ct:0};
function csInit(){if(CSX.im)return;const g=new THREE.CylinderGeometry(.006,.006,.04,6);g.rotateZ(Math.PI/2);CSX.g=g;CSX.im=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.35,metalness:.85}),CSX.cap);CSX.im.frustumCulled=false;CSX.im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);const z=new THREE.Matrix4().makeScale(0,0,0);for(let i=0;i<CSX.cap;i++){CSX.im.setMatrixAt(i,z);CSX.im.setColorAt(i,new THREE.Color(0xc9a24a));CSX.d.push(null)}sc.add(CSX.im)}
const csM=new THREE.Matrix4(),csQ=new THREE.Quaternion(),csE=new THREE.Euler(),csS=new THREE.Vector3(1,1,1),csP=new THREE.Vector3(),csZ=new THREE.Matrix4().makeScale(0,0,0);
function csClear(){if(!CSX.im)return;for(let i=0;i<CSX.cap;i++){CSX.d[i]=null;CSX.im.setMatrixAt(i,csZ)}CSX.im.instanceMatrix.needsUpdate=true}
function csEject(shell){try{csInit();const cap=S.gfx==='low'?14:CSX.cap,k=CSX.i++%cap,r=new THREE.Vector3(1,0,0).applyQuaternion(cam.quaternion),f=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),u=new THREE.Vector3(0,1,0);
 const p=cam.position.clone().addScaledVector(r,.17).addScaledVector(u,-.1).addScaledVector(f,.32);
 const v=r.clone().multiplyScalar(1.6+Math.random()*1.2).addScaledVector(u,1.2+Math.random()*.9).addScaledVector(f,-.2+Math.random()*.5);
 CSX.im.setColorAt(k,new THREE.Color(shell?0xb42a22:0xc9a24a));CSX.im.instanceColor.needsUpdate=true;
 CSX.d[k]={p,v,e:new THREE.Vector3(Math.random()*6,Math.random()*6,Math.random()*6),s:new THREE.Vector3((Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20),rest:0,t:0,sh:shell?1.6:1}}catch(e){if(!CSX.er){CSX.er=1;console.log('csEject',e)}}}
function csUpd(dt){if(!CSX.im)return;let ch=false;for(let k=0;k<CSX.cap;k++){const c=CSX.d[k];if(!c)continue;c.t+=dt;ch=true;
  if(!c.rest){c.v.y-=9.8*dt;c.p.addScaledVector(c.v,dt);c.e.addScaledVector(c.s,dt);let gy=0;try{gy=groundAt(c.p.x,c.p.z,c.p.y+.3,.02)}catch(e){}const fy=gy+.005;
   if(c.p.y<=fy){c.p.y=fy;if(c.v.y<-1){c.v.y*=-.35;c.v.x*=.55;c.v.z*=.55;c.s.multiplyScalar(.5);if(c.t<3&&Math.random()<.7)try{snd(c.sh>1?500:2800+Math.random()*900,.03,'triangle',.04)}catch(e){}}else{c.rest=1;c.e.set(0,c.e.y,Math.random()<.5?0:Math.PI/6);c.v.set(0,0,0)}}}
  let sc2=c.sh;if(c.t>50){sc2*=Math.max(0,1-(c.t-50)/6);if(c.t>56){CSX.d[k]=null;CSX.im.setMatrixAt(k,csZ);continue}}
  csE.set(c.e.x,c.e.y,c.e.z);csQ.setFromEuler(csE);csS.set(sc2,sc2,sc2);csM.compose(c.p,csQ,csS);CSX.im.setMatrixAt(k,csM)}
 if(ch)CSX.im.instanceMatrix.needsUpdate=true}
{const _f=fire;fire=function(){const a=ammo[cur],m0=a?a.mag:0,w=W[cur];const r=_f.apply(this,arguments);try{if(a&&a.mag<m0&&!HGM.on&&w&&!w.melee&&!w.it&&!(window.MAN&&MAN.on)){CSX.ct++;const fast=w.rate<.11;if(!fast||CSX.ct%2===0){if(w.pel>1){if(w.mag===2){if(m0-a.mag===1&&a.mag===0||0)csEject(1)}else setTimeout(()=>csEject(1),380)}else if(!(cur===10||cur===18||cur===24||cur===32||cur===40))csEject(0)}}}catch(e){}return r}}
{const _s=setMap;setMap=function(){csClear();return _s.apply(this,arguments)}}
{const _m=mfUpd;let lt=performance.now();mfUpd=function(){_m();const n=performance.now(),dt=Math.min(.1,(n-lt)/1000);lt=n;try{csUpd(dt)}catch(e){}}}
