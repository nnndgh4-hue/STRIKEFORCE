async()=>{const H=__hg,M=H.HGM,out={};H.S.gfx=window.__g||'med';H.applyGfx();await new Promise(r=>H.hgRealLoad(r));out.ok=H.HGRL.ok+' '+H.HGWR.ok;
const pre=Object.keys(HGREAL.tx).filter(k=>/leaf|bark/.test(k));for(let i=0;i<200&&!H.HGWR.ok;i++)await new Promise(r=>setTimeout(r,50));
// textures must be decoded before the far trees are photographed
H.S.gfx='low';H.S.gfx=window.__g||'med';
M.mapSel='forest';M.seed=12345;console.log('@start');H.hgStart();console.log('@started '+Math.round(performance.memory.usedJSHeapSize/1e6));out.imp=!!H.HGWR.imp;await new Promise(r=>setTimeout(r,2500));
H.sun.shadow.mapSize.set(1024,1024);if(H.sun.shadow.map){H.sun.shadow.map.dispose();H.sun.shadow.map=null}
M.ph='play';M.on=1;M.clock=110;const c=H.cam;
const only=window.__only;const shot=(n,x,y,z,tx,ty,tz,fov)=>{if(only&&!only.includes(n))return;console.log('@shot '+n+' '+Math.round(performance.memory.usedJSHeapSize/1e6));c.position.set(x,y,z);c.fov=fov||65;c.updateProjectionMatrix();c.lookAt(tx,ty,tz);c.updateMatrixWorld();const hid=c.children.filter(o=>o.visible&&!o.isLight);hid.forEach(o=>o.visible=false);try{H.hgFrame()}catch(e){out.e=String(e)}H.hgGrassUpd(1);H.R.render(H.sc,c);hid.forEach(o=>o.visible=true);out[n]=H.R.domElement.toDataURL('image/jpeg',.92);out['i'+n]=JSON.stringify(H.R.info.render)};
M.bots.forEach((b,i)=>{b.g.children.filter(o=>o.isSprite).forEach(o=>o.visible=false)});
const put=(b,x,z,yaw)=>{b.x=x;b.z=z;b.y=H.hgG(x,z);b.yaw=yaw;b.g.position.set(x,b.y,z);b.g.rotation.set(0,yaw,0)};
if(window.__view)return await window.__view(H,M,out,shot,put);
shot('corn',30,H.hgG(30,22)+1.7,22,0,3,0);
const gx=70,gz=55;let h=H.hgG(gx,gz);shot('for',gx,h+1.7,gz,gx-20,H.hgG(gx-20,gz+12)+2.5,gz+12);
const b=M.bots[0],b2=M.bots[1];put(b,66,57,1.9);put(b2,64.2,55.4,1.2);b.lL.rotation.x=.35;b.lR.rotation.x=-.35;for(let i=0;i<20;i++){H.hgFace(b,.05);H.hgFace(b2,.05)}
shot('ppl',69,h+1.65,55.6,65.5,b.y+1.1,56.4,50);
const ix=-20,iz=62;h=H.hgG(ix,iz);shot('for2',ix,h+1.7,iz,ix+10,H.hgG(ix+10,iz+18)+2,iz+18);
{const x=120,z=-70;shot('bad',x,H.hgG(x,z)+7,z,60,10,-40)};shot('air',60,48,60,-20,0,-20);
return out}
