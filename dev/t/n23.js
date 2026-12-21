async()=>{const H=__hg,out={};H.S.gfx='high';await new Promise(r=>H.hgRealLoad(r));await new Promise(r=>setTimeout(r,500));H.start();
const r=H.buildChar({v:0,team:1,shirt:0x7a2a2a});r.pose(H.skel(0,0,{}));r.g.updateMatrixWorld(true);const l=[];
r.g.traverse(o=>{if(o.isMesh&&o.visible){let p=o,v=true;while(p){if(!p.visible)v=false;p=p.parent}if(v){const w=new THREE.Vector3();o.getWorldPosition(w);l.push(o.geometry.type+':'+w.y.toFixed(2)+':'+(o.parent===r.g?'G':'-'))}}});out.l=l.join(' ');return out}
