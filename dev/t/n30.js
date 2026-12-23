async()=>{const H=__hg,out={};H.S.gfx='med';H.start();Object.defineProperty(document,'pointerLockElement',{get:()=>H.R.domElement,configurable:true});const T=window.THREE;let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=50;window.__step(t)}};const w=ms=>new Promise(r=>setTimeout(r,ms));step(5);
H.bots.forEach((b,i)=>{b.x=-300+i;b.z=300});H.gun.visible=false;
const c=H.cam;const shot=(nm)=>{step(1);H.gun.visible=false;H.R.render(H.sc,c);out[nm]=H.R.domElement.toDataURL('image/jpeg',.9)};
// find a wall in front: cast from origin along -z
const rc=new T.Raycaster(new T.Vector3(0,1.2,0),new T.Vector3(0,0,-1),0,40);const hh=rc.intersectObjects(H.SLS||[],false);
step(2);const cd=new T.Vector3();c.getWorldDirection(cd);cd.y=0;cd.normalize();const q=c.position.clone().addScaledVector(cd,4);q.y=0;
const b=H.bots[0];b.x=q.x;b.z=q.z;b.y=0;b.dead=false;b.hp=100;
for(let i=0;i<5;i++){H.blood(new T.Vector3(q.x+(i-2)*.12,1.2,q.z),14)}
H.killBot(b,H.P,cd.clone(),false);
await w(250);step(1);shot('a');await w(900);step(1);shot('b');await w(2500);step(1);shot('c');
out.dr=0;return out}
