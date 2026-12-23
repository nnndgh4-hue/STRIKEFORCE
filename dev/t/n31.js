async()=>{const H=__hg,out={};H.S.gfx='low';H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});const T=window.THREE;let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};step(4);
const ids=(window.__ids||[0,1,3,4]);const c=H.cam;const g=H.gun;H.SZ.arms&&(H.SZ.arms.visible=false);
g.parent.remove(g);H.sc.add(g);const l=new T.PointLight(0xffffff,1.2,20);l.position.set(2,3,2);H.sc.add(l);
ids.forEach((i,k)=>{H.curS(i);step(2);g.position.set(0,3,-60);g.rotation.set(0,0,0);g.scale.set(1,1,1);g.updateMatrixWorld(true);
 const cp=new T.PerspectiveCamera(36,1.6,.05,100);cp.position.set(1.0,3.0,-60);cp.lookAt(0,2.98,-60);cp.updateMatrixWorld(true);H.R.render(H.sc,cp);out['w'+i]=H.R.domElement.toDataURL('image/jpeg',.85)});
return out}
