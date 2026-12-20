/* ===== bow fix: it faces the right way, and there is only ONE string (the pulled one) ===== */
const hgBNS={};
function hgBowNoStr(g){if(hgBNS[g.uuid])return hgBNS[g.uuid];const col=g.attributes.color,idx=g.index;if(!col||!idx)return g;const gray=i=>Math.abs(col.getX(i)-.639)<.02&&Math.abs(col.getY(i)-.639)<.02&&Math.abs(col.getZ(i)-.639)<.02,out=[];
 for(let i=0;i<idx.count;i+=3){const a=idx.getX(i),b=idx.getX(i+1),c=idx.getX(i+2);if(gray(a)&&gray(b)&&gray(c))continue;out.push(a,b,c)}
 const n=new THREE.BufferGeometry();for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);n.setIndex(new THREE.BufferAttribute(new Uint16Array(out),1));n.computeBoundingSphere();return hgBNS[g.uuid]=n}
{const _s=hgSetHeld;hgSetHeld=function(){_s();try{const s=HGM.sel>=0?HGM.inv[HGM.sel]:null;if(!s||s.id!=='bow'||!HGM.bw)return;const w=hgArms().L.E.item;if(!w)return;const m=w.children[0],mesh=m&&m.children[0],d=HGI.bow,it=HGIT.bow,sB=it.len/(d.mx[1]-d.mn[1]);
  if(mesh&&mesh.geometry)mesh.geometry=hgBowNoStr(mesh.geometry);
  if(mesh)mesh.position.x=-0.04*sB;                 /* the grip sits in the hand */
  HGM.bw.tx=.976*sB;HGM.bw.hy=2.549*sB;            /* the string ends where the bow tips are */
  HGM.bw.ar.rotation.y=-Math.PI/2}catch(e){console.error('bow',e)}}}
