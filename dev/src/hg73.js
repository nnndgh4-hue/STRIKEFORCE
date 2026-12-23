/* ===== realistic gloved hands: both hands are the same model; fingers wrap around the grip / handguard of the gun ===== */
const HDX={mat:new THREE.MeshStandardMaterial({color:0x1b1d20,roughness:.75,metalness:.05,vertexColors:true}),cuff:new THREE.MeshStandardMaterial({color:0x14161a,roughness:.8}),key:{}};
function hdCyl(a,b,r0,r1,out,col){const d=new THREE.Vector3().subVectors(b,a),L=d.length();if(L<1e-4)return;const g=new THREE.CylinderGeometry(r1,r0,L,7,1,false).toNonIndexed();const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),q,new THREE.Vector3(1,1,1)));out.push([g,col])}
function hdSph(c,r,out,col,sx,sy,sz){const g=new THREE.SphereGeometry(r,8,6).toNonIndexed();g.applyMatrix4(new THREE.Matrix4().makeScale(sx||1,sy||1,sz||1).setPosition(c));out.push([g,col])}
function hdBox(c,sx,sy,sz,q,out,col){const g=new THREE.BoxGeometry(sx,sy,sz).toNonIndexed();g.applyMatrix4(new THREE.Matrix4().compose(c,q||new THREE.Quaternion(),new THREE.Vector3(1,1,1)));out.push([g,col])}
function hdMerge(parts){let n=0;parts.forEach(p=>n+=p[0].attributes.position.count);const pa=new Float32Array(n*3),ca=new Float32Array(n*3);let o=0;parts.forEach(([g,col])=>{const p=g.attributes.position;pa.set(p.array,o*3);for(let i=0;i<p.count;i++){ca[(o+i)*3]=col[0];ca[(o+i)*3+1]=col[1];ca[(o+i)*3+2]=col[2]}o+=p.count;g.dispose()});const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pa,3));G.setAttribute('color',new THREE.BufferAttribute(ca,3));G.computeVertexNormals();return G}
// one hand wrapped around a grip: axis a (along the grip), palm side p, wrap direction w
function hdBuild(a,p,w,r){const out=[],V=THREE.Vector3,base=[.1,.11,.115],dk=[.07,.075,.08],nl=[.13,.14,.15];a=a.clone().normalize();p=p.clone().normalize();w=w.clone().normalize();
 const pt=(off,th,rr)=>new V().addScaledVector(a,off).addScaledVector(p,Math.cos(th)*rr).addScaledVector(w,Math.sin(th)*rr);
 // palm and back of the hand
 const pc=pt(0,0,r+.012),m=new THREE.Matrix4().makeBasis(a,p,w.clone().cross(a).negate().length()?new V().crossVectors(a,p):w),q=new THREE.Quaternion().setFromRotationMatrix(m);
 hdBox(pc,.09,.026,.08,q,out,base);hdSph(pc.clone().addScaledVector(p,.012),.04,out,dk,1.2,.55,1);
 for(let k=0;k<4;k++){const off=(k-1.5)*.021,rr=r+.009+(k===3?-.002:0);const th=[.15,.7,1.25,1.8];let prev=pt(off,.0,r+.018);for(let j=0;j<th.length;j++){const cur=pt(off,th[j],rr);hdCyl(prev,cur,.0105-k*.0004,.0098-k*.0004,out,j>=2?nl:base);hdSph(cur,.0105-k*.0004,out,j>=2?nl:dk);prev=cur}}
 // thumb on the other side of the grip
 let t0=pt(.045,-.2,r+.02);const t1=pt(.03,-1.0,r+.012),t2=pt(.01,-1.55,r+.008);hdCyl(t0,t1,.0125,.011,out,base);hdSph(t1,.0115,out,dk);hdCyl(t1,t2,.011,.0095,out,base);hdSph(t2,.0095,out,nl);
 // cuff on the wrist (towards the arm)
 const wr=pc.clone().addScaledVector(a,-.0).addScaledVector(p,.0);return hdMerge(out)}
function hdHands(){const A=SZ.arms;if(!A||A.userData.hd)return;A.userData.hd={};['L','R'].forEach(k=>{const m=A.userData[k];m.geometry=new THREE.CylinderGeometry(.03,.034,1.0,10,1,true);m.material=HDX.cuff;const cuff=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.3,10),HDX.cuff);cuff.position.y=.88;m.add(cuff);const h=new THREE.Mesh(new THREE.BufferGeometry(),HDX.mat);h.frustumCulled=false;h.renderOrder=6;A.add(h);m.userData.H=h;A.userData.hd[k]=h})}
function hdSet(mesh,hand,side){const h=mesh.userData&&mesh.userData.H;if(!h)return;const R=side<0,w=cur,key=(R?'R':'L')+'|'+w;let g=HDX.key[key];
 if(!g){const V=THREE.Vector3;const r=R?.024:.03;g=R?hdBuild(new V(0,1,0),new V(1,0,0),new V(0,0,-1),r):hdBuild(new V(0,0,-1),new V(0,-1,0),new V(1,0,0),r);HDX.key[key]=g}
 if(h.geometry!==g)h.geometry=g;h.position.copy(hand);h.visible=true}
{const _am=szArmsMake;szArmsMake=function(){const a=_am.apply(this,arguments);try{hdHands()}catch(e){console.log('hdHands',e)}return a}}
{const _p=szPlace;szPlace=function(mesh,hand,side){_p.apply(this,arguments);try{hdSet(mesh,hand,side)}catch(e){if(!HDX.er){HDX.er=1;console.log('hdSet',e)}}}}
// the old built-in blocky hands that came with some gun models are hidden while the real gloved hands are shown (so there are exactly two hands)
function hdOld(m){if(!m)return[];if(m.userData.szho)return m.userData.szho;const L=[];m.traverse(o=>{if(o!==m&&o.isGroup&&o.children[0]&&o.children[0].isMesh&&o.children[0].material&&o.children[0].material.color&&o.children[0].material.color.getHex()===0xb98a6a)L.push(o)});return m.userData.szho=L}
{const _m=mfUpd;mfUpd=function(){_m();try{const on=!!(SZ.arms&&SZ.arms.visible)&&!HGM.on;GM.forEach((m,i)=>{if(!m)return;const L=hdOld(m);for(const o of L)o.visible=!(on&&i===cur)})}catch(e){}}}
// aiming with any sniper: no gun and no hands on screen, only the scope view
{const _m=mfUpd;mfUpd=function(){_m();try{if(W[cur]&&W[cur].snp&&ads>.55&&!HGM.on){gun.visible=false;if(SZ.arms)SZ.arms.visible=false}}catch(e){}}}
