/* ===== blood that follows what it lands on (Medium/High) =====
   ground splats become a small mesh that follows every bump of the terrain; where they reach steps, the dais, rocks, crates or huts
   the splat is projected onto those surfaces (three.js DecalGeometry), so it runs over step edges and wraps round objects */
( function () {

 /**
 * You can use this geometry to create a decal mesh, that serves different kinds of purposes.
 * e.g. adding unique details to models, performing dynamic visual environmental changes or covering seams.
 *
 * Constructor parameter:
 *
 * mesh — Any mesh object
 * position — Position of the decal projector
 * orientation — Orientation of the decal projector
 * size — Size of the decal projector
 *
 * reference: http://blog.wolfire.com/2009/06/how-to-project-decals/
 *
 */

 class DecalGeometry extends THREE.BufferGeometry {

  constructor( mesh, position, orientation, size ) {

   super(); // buffers

   const vertices = [];
   const normals = [];
   const uvs = []; // helpers

   const plane = new THREE.Vector3(); // this matrix represents the transformation of the decal projector

   const projectorMatrix = new THREE.Matrix4();
   projectorMatrix.makeRotationFromEuler( orientation );
   projectorMatrix.setPosition( position );
   const projectorMatrixInverse = new THREE.Matrix4();
   projectorMatrixInverse.copy( projectorMatrix ).invert(); // generate buffers

   generate(); // build geometry

   this.setAttribute( 'position', new THREE.Float32BufferAttribute( vertices, 3 ) );
   this.setAttribute( 'normal', new THREE.Float32BufferAttribute( normals, 3 ) );
   this.setAttribute( 'uv', new THREE.Float32BufferAttribute( uvs, 2 ) );

   function generate() {

    let decalVertices = [];
    const vertex = new THREE.Vector3();
    const normal = new THREE.Vector3(); // handle different geometry types

    if ( mesh.geometry.isGeometry === true ) {

     console.error( 'THREE.DecalGeometry no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.' );
     return;

    }

    const geometry = mesh.geometry;
    const positionAttribute = geometry.attributes.position;
    const normalAttribute = geometry.attributes.normal; // first, create an array of 'DecalVertex' objects
    // three consecutive 'DecalVertex' objects represent a single face
    //
    // this data structure will be later used to perform the clipping

    if ( geometry.index !== null ) {

     // indexed THREE.BufferGeometry
     const index = geometry.index;

     for ( let i = 0; i < index.count; i ++ ) {

      vertex.fromBufferAttribute( positionAttribute, index.getX( i ) );
      normal.fromBufferAttribute( normalAttribute, index.getX( i ) );
      pushDecalVertex( decalVertices, vertex, normal );

     }

    } else {

     // non-indexed THREE.BufferGeometry
     for ( let i = 0; i < positionAttribute.count; i ++ ) {

      vertex.fromBufferAttribute( positionAttribute, i );
      normal.fromBufferAttribute( normalAttribute, i );
      pushDecalVertex( decalVertices, vertex, normal );

     }

    } // second, clip the geometry so that it doesn't extend out from the projector


    decalVertices = clipGeometry( decalVertices, plane.set( 1, 0, 0 ) );
    decalVertices = clipGeometry( decalVertices, plane.set( - 1, 0, 0 ) );
    decalVertices = clipGeometry( decalVertices, plane.set( 0, 1, 0 ) );
    decalVertices = clipGeometry( decalVertices, plane.set( 0, - 1, 0 ) );
    decalVertices = clipGeometry( decalVertices, plane.set( 0, 0, 1 ) );
    decalVertices = clipGeometry( decalVertices, plane.set( 0, 0, - 1 ) ); // third, generate final vertices, normals and uvs

    for ( let i = 0; i < decalVertices.length; i ++ ) {

     const decalVertex = decalVertices[ i ]; // create texture coordinates (we are still in projector space)

     uvs.push( 0.5 + decalVertex.position.x / size.x, 0.5 + decalVertex.position.y / size.y ); // transform the vertex back to world space

     decalVertex.position.applyMatrix4( projectorMatrix ); // now create vertex and normal buffer data

     vertices.push( decalVertex.position.x, decalVertex.position.y, decalVertex.position.z );
     normals.push( decalVertex.normal.x, decalVertex.normal.y, decalVertex.normal.z );

    }

   }

   function pushDecalVertex( decalVertices, vertex, normal ) {

    // transform the vertex to world space, then to projector space
    vertex.applyMatrix4( mesh.matrixWorld );
    vertex.applyMatrix4( projectorMatrixInverse );
    normal.transformDirection( mesh.matrixWorld );
    decalVertices.push( new DecalVertex( vertex.clone(), normal.clone() ) );

   }

   function clipGeometry( inVertices, plane ) {

    const outVertices = [];
    const s = 0.5 * Math.abs( size.dot( plane ) ); // a single iteration clips one face,
    // which consists of three consecutive 'DecalVertex' objects

    for ( let i = 0; i < inVertices.length; i += 3 ) {

     let total = 0;
     let nV1;
     let nV2;
     let nV3;
     let nV4;
     const d1 = inVertices[ i + 0 ].position.dot( plane ) - s;
     const d2 = inVertices[ i + 1 ].position.dot( plane ) - s;
     const d3 = inVertices[ i + 2 ].position.dot( plane ) - s;
     const v1Out = d1 > 0;
     const v2Out = d2 > 0;
     const v3Out = d3 > 0; // calculate, how many vertices of the face lie outside of the clipping plane

     total = ( v1Out ? 1 : 0 ) + ( v2Out ? 1 : 0 ) + ( v3Out ? 1 : 0 );

     switch ( total ) {

      case 0:
      {

       // the entire face lies inside of the plane, no clipping needed
       outVertices.push( inVertices[ i ] );
       outVertices.push( inVertices[ i + 1 ] );
       outVertices.push( inVertices[ i + 2 ] );
       break;

      }

      case 1:
      {

       // one vertex lies outside of the plane, perform clipping
       if ( v1Out ) {

        nV1 = inVertices[ i + 1 ];
        nV2 = inVertices[ i + 2 ];
        nV3 = clip( inVertices[ i ], nV1, plane, s );
        nV4 = clip( inVertices[ i ], nV2, plane, s );

       }

       if ( v2Out ) {

        nV1 = inVertices[ i ];
        nV2 = inVertices[ i + 2 ];
        nV3 = clip( inVertices[ i + 1 ], nV1, plane, s );
        nV4 = clip( inVertices[ i + 1 ], nV2, plane, s );
        outVertices.push( nV3 );
        outVertices.push( nV2.clone() );
        outVertices.push( nV1.clone() );
        outVertices.push( nV2.clone() );
        outVertices.push( nV3.clone() );
        outVertices.push( nV4 );
        break;

       }

       if ( v3Out ) {

        nV1 = inVertices[ i ];
        nV2 = inVertices[ i + 1 ];
        nV3 = clip( inVertices[ i + 2 ], nV1, plane, s );
        nV4 = clip( inVertices[ i + 2 ], nV2, plane, s );

       }

       outVertices.push( nV1.clone() );
       outVertices.push( nV2.clone() );
       outVertices.push( nV3 );
       outVertices.push( nV4 );
       outVertices.push( nV3.clone() );
       outVertices.push( nV2.clone() );
       break;

      }

      case 2:
      {

       // two vertices lies outside of the plane, perform clipping
       if ( ! v1Out ) {

        nV1 = inVertices[ i ].clone();
        nV2 = clip( nV1, inVertices[ i + 1 ], plane, s );
        nV3 = clip( nV1, inVertices[ i + 2 ], plane, s );
        outVertices.push( nV1 );
        outVertices.push( nV2 );
        outVertices.push( nV3 );

       }

       if ( ! v2Out ) {

        nV1 = inVertices[ i + 1 ].clone();
        nV2 = clip( nV1, inVertices[ i + 2 ], plane, s );
        nV3 = clip( nV1, inVertices[ i ], plane, s );
        outVertices.push( nV1 );
        outVertices.push( nV2 );
        outVertices.push( nV3 );

       }

       if ( ! v3Out ) {

        nV1 = inVertices[ i + 2 ].clone();
        nV2 = clip( nV1, inVertices[ i ], plane, s );
        nV3 = clip( nV1, inVertices[ i + 1 ], plane, s );
        outVertices.push( nV1 );
        outVertices.push( nV2 );
        outVertices.push( nV3 );

       }

       break;

      }

      case 3:
      {

       // the entire face lies outside of the plane, so let's discard the corresponding vertices
       break;

      }

     }

    }

    return outVertices;

   }

   function clip( v0, v1, p, s ) {

    const d0 = v0.position.dot( p ) - s;
    const d1 = v1.position.dot( p ) - s;
    const s0 = d0 / ( d0 - d1 );
    const v = new DecalVertex( new THREE.Vector3( v0.position.x + s0 * ( v1.position.x - v0.position.x ), v0.position.y + s0 * ( v1.position.y - v0.position.y ), v0.position.z + s0 * ( v1.position.z - v0.position.z ) ), new THREE.Vector3( v0.normal.x + s0 * ( v1.normal.x - v0.normal.x ), v0.normal.y + s0 * ( v1.normal.y - v0.normal.y ), v0.normal.z + s0 * ( v1.normal.z - v0.normal.z ) ) ); // need to clip more values (texture coordinates)? do it this way:
    // intersectpoint.value = a.value + s * ( b.value - a.value );

    return v;

   }

  }

 } // helper


 class DecalVertex {

  constructor( position, normal ) {

   this.position = position;
   this.normal = normal;

  }

  clone() {

   return new this.constructor( this.position.clone(), this.normal.clone() );

  }

 }

 THREE.DecalGeometry = DecalGeometry;
 THREE.DecalVertex = DecalVertex;

} )();

const HGDRC=new THREE.Raycaster(),HGDDN=new THREE.Vector3(0,-1,0);
/* what sits on top of the terrain under this patch (steps, dais, rocks, crates, huts): rays straight down, only where something is there */
function hgDecalRecv(x,z,R,dense){let any=false;for(let j=-1;j<=1&&!any;j++)for(let i=-1;i<=1;i++){const px=x+i*R*.75,pz=z+j*R*.75;if(hgG(px,pz)>hgH(px,pz)+.04){any=true;break}}
 const L=hgWList().slice(),hits=new Map();HGM.recvC=null;if(HGM.corn)HGM.corn.traverse(o=>{const mt=o.material;if(o.isMesh&&!L.includes(o)&&o.geometry&&o.geometry.attributes.normal&&!(mt&&mt.metalness>.4))L.push(o)});if(!any){/* objects without a height entry (crates, huts): one look straight down at the centre */}
 const G=dense?2:1;for(let j=-G;j<=G;j++)for(let i=-G;i<=G;i++){if(!any&&(i||j))continue;const px=x+i*R*.75/G,pz=z+j*R*.75/G;HGDRC.set(new THREE.Vector3(px,hgH(px,pz)+3,pz),HGDDN);HGDRC.far=6;const hs=HGDRC.intersectObjects(L,false),gh=hgH(px,pz),h=hs.find(q=>q.point.y>gh+.05&&q.point.y<gh+1.3&&!(q.object.material&&(q.object.material.transparent||q.object.material.metalness>.4)));
  if(h&&h.point.y>hgH(px,pz)+.05&&h.point.y<hgH(px,pz)+1.3&&h.object.geometry&&h.object.geometry.attributes.normal){const k=h.object.uuid+'|'+(h.instanceId==null?-1:h.instanceId);if(!i&&!j)HGM.recvC=h.point.y;const o=hits.get(k);if(!o)hits.set(k,{o:h.object,id:h.instanceId,top:h.point.y});else o.top=Math.max(o.top,h.point.y)}}
 const out=[...hits.values()].slice(0,3);out.cTop=HGM.recvC;out.tgs=L.filter(o=>{if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const b=o.geometry.boundingSphere;if(!b)return false;const c=b.center.clone().applyMatrix4(o.matrixWorld);return o.isInstancedMesh?false:Math.hypot(c.x-x,c.z-z)<b.radius*Math.max(o.scale.x,o.scale.z)+R+1});return out}
function hgProjOnto(o,id,pos,q,size,d){let m=o;if(id!=null&&o.isInstancedMesh){const im=new THREE.Matrix4();o.getMatrixAt(id,im);o.updateMatrixWorld();m=new THREE.Mesh(o.geometry);m.matrixAutoUpdate=false;m.matrixWorld.multiplyMatrices(o.matrixWorld,im)}else o.updateMatrixWorld();
 try{const g=new THREE.DecalGeometry(m,pos,new THREE.Euler().setFromQuaternion(q),size);if(!g.attributes.position||!g.attributes.position.count)return null;
  const p=g.attributes.position,nn=g.attributes.normal,uv=g.attributes.uv;
  /* faces that drop away (step risers, sides of rocks): unfold the splat over the edge so its shape carries on downwards instead of smearing straight down */
  if(d&&uv)for(let i=0;i<p.count;i++){const ny=nn.getY(i);if(Math.abs(ny)>.55)continue;const x=p.getX(i),y=p.getY(i),z=p.getZ(i),hx=nn.getX(i),hz=nn.getZ(i),hl=Math.hypot(hx,hz)||1,ox=hx/hl,oz=hz/hl;
   let top=y;for(let k=1;k<=6;k++){const t=Math.max(hgDais(x-ox*.06*k,z-oz*.06*k),hgRockTop(x-ox*.06*k,z-oz*.06*k));if(t>top)top=t}const drop=Math.max(0,top-y);
   uv.setXY(i,uv.getX(i)+drop*(ox*d.U.x+oz*d.U.z)/size.x,uv.getY(i)+drop*(ox*d.V.x+oz*d.V.z)/size.y)}
  for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+nn.getX(i)*.012,p.getY(i)+nn.getY(i)*.012,p.getZ(i)+nn.getZ(i)*.012);
  /* blood only flows down: drop any piece higher than the top of what it landed on (nothing left standing in the air) */
  if(d&&d.cap!=null){const keep=[],tst=p.count<=1500,C=new THREE.Vector3(),Nn=new THREE.Vector3(),rc=HGDRC,tg=[m].concat(d.tgs||[]);
   const open=(x,y,z,below)=>{rc.set(new THREE.Vector3(x,y,z),HGDDN);rc.far=6;const h=rc.intersectObjects(tg,false)[0];return!h||h.point.y<below};
   for(let t=0;t<p.count;t+=3){if(!(p.getY(t)<=d.cap&&p.getY(t+1)<=d.cap&&p.getY(t+2)<=d.cap))continue;
    if(tst){C.set((p.getX(t)+p.getX(t+1)+p.getX(t+2))/3,(p.getY(t)+p.getY(t+1)+p.getY(t+2))/3,(p.getZ(t)+p.getZ(t+1)+p.getZ(t+2))/3);Nn.set(nn.getX(t)+nn.getX(t+1)+nn.getX(t+2),nn.getY(t)+nn.getY(t+1)+nn.getY(t+2),nn.getZ(t)+nn.getZ(t+1)+nn.getZ(t+2)).normalize();
     if(Nn.y<-.4)continue;
     if(Nn.y>.5){rc.set(new THREE.Vector3(C.x,d.cap+.6,C.z),HGDDN);rc.far=8;const h=rc.intersectObjects(tg,false)[0];if(h&&h.point.y>C.y+.06)continue}
     else{const ox=C.x+Nn.x*.09,oz=C.z+Nn.z*.09;if(!open(ox,d.cap+.6,oz,C.y-.02))continue;if(hgH(ox,oz)>C.y+.02)continue}}
    keep.push(t)}if(keep.length*3<p.count){if(!keep.length)return null;const ng=new THREE.BufferGeometry();for(const nm of['position','normal','uv']){const A=g.attributes[nm];if(!A)continue;const it=A.itemSize,arr=new Float32Array(keep.length*3*it);let o=0;for(const t of keep)for(let v=0;v<3;v++)for(let c=0;c<it;c++)arr[o++]=A.array[(t+v)*it+c];ng.setAttribute(nm,new THREE.BufferAttribute(arr,it))}g.dispose();return ng}}
  return g}catch(e){return null}}
/* the terrain part: a grid that follows the ground, laid out exactly like the flat splat it replaces */
function hgGroundPatch(c,U,V,w,h,N){const pos=[],uv=[],idx=[];
 /* on the Cornucopia's steps the grid follows each step at fine spacing, so the blood runs over every edge and down every riser */
 let dais=false;for(let j=-1;j<=1&&!dais;j++)for(let i=-1;i<=1;i++){const x=c.x+U.x*i*w*.5+V.x*j*h*.5,z=c.z+U.z*i*w*.5+V.z*j*h*.5;if(hgDais(x,z)>0){dais=true;break}}
 dais=false;if(dais)N=Math.min(36,Math.max(N,Math.ceil(Math.max(w,h)/.07)));const hf=dais?(x,z)=>Math.max(hgH(x,z),hgDais(x,z))+.025:(x,z)=>hgH(x,z)+.03;
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const a=(i/N-.5)*w,b=(j/N-.5)*h,x=c.x+U.x*a+V.x*b,z=c.z+U.z*a+V.z*b;pos.push(x,hf(x,z),z);uv.push(i/N,j/N)}
 const inD=[];for(let k=0;k<pos.length;k+=3)inD.push(hgDais(pos[k],pos[k+2])>0||hgDais(pos[k],pos[k+2]+.3)>0||hgDais(pos[k]+.3,pos[k+2])>0||hgDais(pos[k]-.3,pos[k+2])>0||hgDais(pos[k],pos[k+2]-.3)>0);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;if(inD[a]||inD[a+1]||inD[b]||inD[b+1])continue;idx.push(a,a+1,b,a+1,b+1,b)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
/* rebuild a splat as terrain patch + projected pieces; f is the pool's growth (0..1) */
function hgWrapDecal(m,f){const d=m.userData.wd;if(!d)return;if(!d.recv){d.recv=hgDecalRecv(d.c.x,d.c.z,Math.max(d.w,d.h)*.5);if(!d.recv.length&&hgDais(d.c.x,d.c.z)>0)d.recv=hgDecalRecv(d.c.x,d.c.z,Math.max(d.w,d.h)*.5,1)}d.onDais=hgDais(d.c.x,d.c.z)>0;const w=d.w*f,h=d.h*f,R=Math.max(w,h)*.5;
 for(let i=m.children.length-1;i>=0;i--){const c=m.children[i];m.remove(c);c.geometry&&c.geometry.dispose()}
 if(m.geometry&&m.geometry.userData.wrap)m.geometry.dispose();const g=hgGroundPatch(d.c,d.U,d.V,w,h,d.k==='pool'?Math.min(16,6+Math.ceil(R*3)):Math.min(10,4+Math.ceil(R*4)));g.userData.wrap=1;m.geometry=g;
 if(!d.recv)d.recv=hgDecalRecv(d.c.x,d.c.z,Math.max(d.w,d.h)*.5);
 d.tgs=d.recv.tgs||[];for(const r of d.recv){d.cap=d.onDais?(d.recv.cTop!=null?d.recv.cTop:hgH(d.c.x,d.c.z)+.02)+.03:r.top+.03;const pos=new THREE.Vector3(d.c.x,r.top-.53,d.c.z),pg=hgProjOnto(r.o,r.id,pos,d.q,new THREE.Vector3(w,h,1.1),d);
  if(pg){const pm=new THREE.Mesh(pg,m.material);pm.userData.nr=1;pm.renderOrder=m.renderOrder;pm.onBeforeRender=()=>{pm.material=m.material};m.add(pm)}}}
{const _ga=hgGoreAdd;hgGoreAdd=function(kind,x,z,size,rot,asp){const m=_ga.apply(this,arguments);try{if(!m||!hgWorldOn()||kind==='foot')return m;const gp=m.geometry.parameters||{};const w=gp.width||size,h=gp.height||size*(asp||1);
  const q=m.quaternion.clone(),U=new THREE.Vector3(1,0,0).applyQuaternion(q),V=new THREE.Vector3(0,1,0).applyQuaternion(q);U.y=0;V.y=0;U.normalize();V.normalize();
  /* the projector looks straight down, turned the same way as the splat */
  const qd=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(0,1,0));const ang=Math.atan2(U.z,U.x);const qp=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-ang).multiply(qd);
  m.userData.wd={k:kind,c:new THREE.Vector3(x,0,z),U,V,w,h,q:qp};const f=m.scale.x;m.position.set(0,0,0);m.quaternion.identity();m.scale.setScalar(1);hgWrapDecal(m,f||1);m.userData.wf=f||1;
  if(m.userData.wd.onDais&&(!m.userData.wd.recv.length||kind!=='pool')){sc.remove(m);const i=HGM.dec.findIndex(o=>o.m===m);if(i>=0)HGM.dec.splice(i,1);return null}}catch(e){if(!HGM.wdErr){HGM.wdErr=1;console.error('wrapdecal',e)}}return m}}
/* growing pools: rebuild as they spread instead of stretching a flat plane */
function hgDecalGrow(m,f){if(!m.userData.wd){m.scale.setScalar(f);return}if(Math.abs(f-(m.userData.wf||0))<.12&&f<1)return;if(m.userData.wf===1&&f>=1)return;m.userData.wf=f>=.995?1:f;hgWrapDecal(m,m.userData.wf)}

/* Low graphics keeps flat splats: shrink any that would hang over an edge (steps, rocks, banks) until they lie flat on what is under them, or skip them */
function hgFlatFits(x,z,R,n){const c=hgG(x,z);for(let k=0;k<8;k++){const a=k/8*6.283,px=x+Math.cos(a)*R,pz=z+Math.sin(a)*R,gy=hgG(px,pz),exp=c-((px-x)*n.x+(pz-z)*n.z)/Math.max(.2,n.y);if(Math.abs(gy-exp)>.08)return false}return true}
{const _ga=hgGoreAdd;hgGoreAdd=function(kind,x,z,size,rot,asp){if(hgWorldOn()||kind==='foot')return _ga.apply(this,arguments);let s=size;const n=hgNormal(x,z),A=asp||1;
 while(s>.12&&!hgFlatFits(x,z,s*.5*Math.max(1,A),n))s*=.7;if(s<=.12)return null;return _ga.call(this,kind,x,z,s,rot,asp)}}
