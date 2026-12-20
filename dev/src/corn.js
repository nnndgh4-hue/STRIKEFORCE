/* ---------- the cornucopia: a huge metal horn on a stone ring ---------- */
function hgCornucopia(tx){const gold=new THREE.MeshStandardMaterial({map:tx.metal,color:0xd6b45a,roughness:.32,metalness:.85,side:THREE.DoubleSide}),stone=new THREE.MeshStandardMaterial({map:tx.rock,color:0xb8b2a6,roughness:.9});
 const G=new THREE.Group(),ring=new THREE.Mesh(new THREE.CylinderGeometry(8,10.6,1.1,64),stone);ring.position.y=.55;G.add(ring);
 /* the horn: 16 pieces along a curve, wider and wider, the mouth open towards +x and the sky */
 const pts=[],N=16;for(let i=0;i<=N;i++){const t=i/N;pts.push({x:-6.5+Math.sin(t*1.5)*10.8+t*2,y:1.3+t*t*4.6+Math.sin(t*3)*.4,z:-2.5+t*3.2-t*t*2.6,r:.55+t*t*3.6})}
 for(let i=0;i<N;i++){const a=pts[i],b=pts[i+1],dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,len=Math.hypot(dx,dy,dz),seg=new THREE.Mesh(new THREE.CylinderGeometry(b.r,a.r,len*1.04,24,1,true),gold);seg.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);seg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx,dy,dz).normalize());G.add(seg);
  if(a.y-a.r<2.6){hgCAdd(a.x,a.z,a.r*.8)}}
 const mouth=pts[N],lip=new THREE.Mesh(new THREE.TorusGeometry(mouth.r,.22,8,36),gold);lip.position.set(mouth.x,mouth.y,mouth.z);lip.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(pts[N].x-pts[N-1].x,pts[N].y-pts[N-1].y,pts[N].z-pts[N-1].z).normalize());G.add(lip);
 HGM.horn={x:mouth.x,y:mouth.y,z:mouth.z,r:mouth.r};
 /* a glow inside the mouth so it reads from far away, and some stone pillars around the ring */
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.4,p=new THREE.Mesh(new THREE.CylinderGeometry(.5,.62,2.2+(i%2)*.7,10),stone);p.position.set(Math.cos(a)*11.8,1.1+(i%2)*.35,Math.sin(a)*11.8);G.add(p);hgCAdd(p.position.x,p.position.z,.6)}
 sc.add(G);HGM.corn=G}
