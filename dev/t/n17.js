async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};step(4);const c=H.cam;
 H.bots.forEach(o=>{o.x=-300;o.z=300});H.gun.visible=false;
 const cfg=[[.95,1,1],[.8,.72,1],[.72,.6,.9]];
 for(const [i,[ex,hm,sn]] of cfg.entries()){H.R.toneMappingExposure=ex;H.sc.children.forEach(o=>{if(o.isHemisphereLight){o.userData.b0=o.userData.b0||o.intensity;o.intensity=o.userData.b0*hm}if(o.isDirectionalLight){o.userData.b0=o.userData.b0||o.intensity;o.intensity=o.userData.b0*sn}});
  step(2);c.position.set(-45,9,-30);c.fov=62;c.updateProjectionMatrix();c.lookAt(10,1,0);c.updateMatrixWorld(true);H.R.render(H.sc,c);out['c'+i]=H.R.domElement.toDataURL('image/jpeg',.88)}
 return out}
