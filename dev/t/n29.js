async()=>{const H=__hg,out={};H.S.gfx='high';await new Promise(r=>H.hgRealLoad(r));H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});const T=window.THREE;let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};step(3);
H.bots.forEach(b=>{b.g.visible=false;b.x=-300;b.z=300});H.gun.visible=false;
const grp=new T.Group(),rs=[];[0,1,0].forEach((tm,i)=>{const r=H.buildChar({v:0,team:tm,shirt:tm?0x7a2a2a:0x2a4a7a});r.pose(H.skel(0,0,{}));r.g.position.set(0,0,-10);r.g.rotation.y=[0,1.57,3.14][i];r.g.visible=i===0;rs.push(r);grp.add(r.g)});
H.sc.add(grp);await new Promise(r=>setTimeout(r,2500));
const c=H.cam;const shot=(nm,x,y,z,tx,ty,tz,f)=>{step(1);H.bots.forEach(b=>b.g.visible=false);H.gun.visible=false;c.position.set(x,y,z);c.fov=f||40;c.updateProjectionMatrix();c.lookAt(tx,ty,tz);c.updateMatrixWorld(true);H.R.render(H.sc,c);out[nm]=H.R.domElement.toDataURL('image/jpeg',.9)};
rs[0].g.rotation.y=2.4;shot('a',0,1.8,-8.2,0,1.62,-10,16);rs[0].g.rotation.y=.8;shot('b',0,1.8,-8.2,0,1.62,-10,16);rs[0].g.rotation.y=-1.57;shot('c',0,1.8,-8.2,0,1.62,-10,16);return out}
