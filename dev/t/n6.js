async()=>{const H=__hg,out={};H.S.gfx='med';H.applyGfx&&H.applyGfx();H.start();
 let t=1000;const step=n=>{for(let i=0;i<n;i++){t+=33;window.__step(t)}};step(4);
 const T=window.THREE,rc=new T.Raycaster(new T.Vector3(-30,10,-4),new T.Vector3(0,-1,0),0,30);
 rc.camera=H.cam;const objs=[];H.sc.traverse(o=>{if(o.isMesh&&o.visible)objs.push(o)});const hits=rc.intersectObjects(objs,false);
 out.hits=hits.slice(0,6).map(h=>{const m=h.object.material;return (h.object.type)+' y='+h.point.y.toFixed(2)+' col='+(m&&m.color&&m.color.getHexString())+' map='+(m&&m.map?(m.map.image&&m.map.image.width+'x'+(m.map.image.height)+' rep'+m.map.repeat.x):'none')+' vc='+(m&&m.vertexColors)+' geo='+(h.object.geometry&&h.object.geometry.type)}).join('\n');
 out.mat=H.curMap;return out}
