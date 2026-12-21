async()=>{const H=__hg,out={};H.S.gfx='high';await new Promise(r=>H.hgRealLoad(r));H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});const T=window.THREE;let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};step(3);
H.bots.forEach(b=>{b.g.visible=false;b.x=-300;b.z=300});H.gun.visible=false;
const grp=new T.Group();[0,1,0].forEach((tm,i)=>{const r=H.buildChar({v:0,team:tm,shirt:tm?0x7a2a2a:0x2a4a7a});r.pose(H.skel(0,0,{}));r.g.position.set((i-1)*1.3,0,-10);r.g.rotation.y=.6+i*.5;grp.add(r.g)});
H.sc.add(grp);await new Promise(r=>setTimeout(r,2500));
const c=H.cam;const shot=(nm,x,y,z,tx,ty,tz,f)=>{step(1);H.bots.forEach(b=>b.g.visible=false);H.gun.visible=false;c.position.set(x,y,z);c.fov=f||40;c.updateProjectionMatrix();c.lookAt(tx,ty,tz);c.updateMatrixWorld(true);H.R.render(H.sc,c);out[nm]=H.R.domElement.toDataURL('image/jpeg',.9)};
shot('a',0,1.55,-6,0,1.35,-10,26);
// death
const b=H.bots[0];b.x=0;b.z=-6;b.g.visible=true;b.dead=false;b.hp=100;b.g.position.set(0,0,-6);
H.startRag(b,new T.Vector3(0,0,1));b.dead=true;b.rag=1;for(let i=0;i<30;i++){t+=33;window.__step(t)}
out.rag=!!b.pts;b.g.position.set(0,0,-6);b.g.rotation.set(0,0,0);
shot('live',2.5,2.2,-2,0,0.3,-6,50);out.real=!!(b.m&&b.m.real);out.pts=!!b.pts;H.spawnBot(b);b.x=-300;b.z=300;b.g.position.set(-300,0,300);step(1);
shot('d',2.5,2.2,-2,0,0.3,-6,50);{let n=0,m=0;H.corpses[0].traverse(o=>{if(o.isSkinnedMesh){n++;if(o.skeleton.bones[0].parent&&o.skeleton.bones[0].parent.parent)m++}});out.sk=n+'/'+m}out.nc=H.corpses.length;{const q=H.corpses[0];const L=[];q.traverse(o=>{if(o.isSkinnedMesh||o.isGroup){const w=new T.Vector3();o.getWorldPosition(w);L.push((o.isSkinnedMesh?'S':'G')+w.toArray().map(v=>v.toFixed(1)))}});out.ch=L.slice(0,14).join(' | ');out.cp=q.position.toArray().join(',')+' '+q.rotation.x.toFixed(2);const bb=new T.Box3().setFromObject(q);out.bb=bb.min.toArray().map(v=>v.toFixed(1))+' '+bb.max.toArray().map(v=>v.toFixed(1))};return out}
