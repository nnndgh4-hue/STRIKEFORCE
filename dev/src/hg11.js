/* ===== shop and loadout: six new melee weapons for every normal game mode (nothing to do with the Hunger Games) ===== */
const HGW=[
 {k:'tknife',n:'VIPER',dmg:46,rate:.36,len:.34,rng:2.4,sty:'fwd',p:3500,l:12,sc:1},
 {k:'sword',n:'NIGHTFANG',dmg:72,rate:.55,len:1.0,rng:3.0,sty:'up',p:12000,l:35,sc:1},
 {k:'spear',n:'SKEWER',dmg:78,rate:.75,len:2.1,rng:4.4,sty:'sp',p:14000,l:45,sc:.85,two:1},
 {k:'axe',n:'HEADSMAN',dmg:90,rate:.8,len:.95,rng:2.9,sty:'up',p:18000,l:60,sc:1,two:1},
 {k:'hammer',n:'BREAKER',dmg:125,rate:1.0,len:1.05,rng:3.0,sty:'up',p:26000,l:100,sc:1,two:1},
 {k:'trident',n:'TIDEBREAKER',dmg:115,rate:.8,len:2.1,rng:4.6,sty:'sp',p:40000,l:200,sc:.85,two:1}];
{const base=W.length,ids=[];
 HGW.forEach((s,j)=>{const id=base+j;s.id=id;ids.push(id);W.push({n:s.n,melee:1,dmg:s.dmg,rate:s.rate,len:s.len,rng:s.rng,col:0x8a8f8a,mk:'hgw',hgw:s});WI[id]={p:s.p,l:s.l};GLEN[id]=s.len;HND[id]=[[0,0,0]]});
 const hgwBuild=i=>{const s=W[i].hgw,g=new THREE.Group(),piv=new THREE.Group(),m=hgModel(s.k,s.sc);m.traverse(o=>{if(o.isMesh)o.frustumCulled=false});const ln=(HGIT[s.k]?HGIT[s.k].len:s.len)*(s.sc||1);m.position.y=-(s.sty==='sp'?.3:.18)*ln;if(s.sty!=='sp')m.rotation.y=1.15;piv.add(m);
  const rx=s.sty==='sp'?-1.2:s.sty==='fwd'?-1.05:-.55;piv.rotation.x=rx;g.add(piv);
  try{const h1=mkHand();h1.position.set(0,-.03,.02);h1.rotation.x=rx;g.add(h1);if(s.two){const h2=mkHand(),d=s.sty==='sp'?.4:.24;h2.position.set(0,Math.cos(rx)*d,Math.sin(rx)*d);h2.rotation.x=rx;g.add(h2)}}catch(e){}
  g.userData.cm=[];return g};
 {const _g=gunModel;gunModel=function(i){if(W[i]&&W[i].hgw)return hgwBuild(i);return _g(i)}}
 /* shop picture: a side view painted from the model itself */
 const tc={};function hgwThumb(i){if(tc[i])return tc[i];const s=W[i].hgw,m=hgModel(s.k,s.sc);m.updateMatrixWorld(true);const T=[];
  m.traverse(o=>{if(!o.isMesh)return;const g=o.geometry,p=g.attributes.position,c=g.attributes.color,ix=g.index,col=o.material&&o.material.color,M=o.matrixWorld.elements,n=ix?ix.count:p.count,V=k=>{const a=ix?ix.getX(k):k,x=p.getX(a),y=p.getY(a),z=p.getZ(a);return[M[0]*x+M[4]*y+M[8]*z+M[12],M[1]*x+M[5]*y+M[9]*z+M[13],M[2]*x+M[6]*y+M[10]*z+M[14],a]};
   for(let k=0;k+2<n;k+=3){const A=V(k),B=V(k+1),C=V(k+2);let r=.7,gg=.72,b=.78;if(c){const a=A[3];r=c.getX(a);gg=c.getY(a);b=c.getZ(a)}else if(col){r=col.r;gg=col.g;b=col.b}T.push([A,B,C,(A[2]+B[2]+C[2])/3,r,gg,b])}});
  T.sort((a,b)=>a[3]-b[3]);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;T.forEach(t=>{for(let q=0;q<3;q++){const u=t[q][1],v=t[q][0];if(u<x0)x0=u;if(u>x1)x1=u;if(v<y0)y0=v;if(v>y1)y1=v}});
  const cv=document.createElement('canvas');cv.width=192;cv.height=96;const x=cv.getContext('2d'),sc2=Math.min(172/Math.max(.01,x1-x0),70/Math.max(.01,y1-y0)),ox=96-(x0+x1)/2*sc2,oy=48-(y0+y1)/2*sc2;
  T.forEach(t=>{x.beginPath();for(let q=0;q<3;q++){const px=t[q][1]*sc2+ox,py=48*2-(t[q][0]*sc2+oy);q?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();const sh=.75+.25*Math.min(1,Math.max(0,.5+(t[3]*.5)));x.fillStyle='rgb('+Math.round(t[4]*255*sh)+','+Math.round(t[5]*255*sh)+','+Math.round(t[6]*255*sh)+')';x.fill()});
  return tc[i]=cv.toDataURL()}
 {const _t=thumb;thumb=function(k,i){if(k==='w'&&W[i]&&W[i].hgw){try{return hgwThumb(i)}catch(e){console.error('thumb',e)}}return _t(k,i)}}
 /* slash animations: swords and hammers are held upright (slash down and from both sides), spears and tridents stab */
 SLK.sp=Object.assign({},SLK.fwd,{st:[[.12,0,0,.02,0,.2],[-.1,0,0,0,0,-.5]],ch:[[.9,0,0,.02,.1,.1],[-.5,0,0,0,-.05,-.3]]});
 {const _mp=manPick;manPick=function(w){if(w&&w.hgw&&w.hgw.sty==='sp'){const r=Math.random();return r<.6?'st':r<.8?'sr':'sl'}return _mp(w)}}
 {const _ms=manStart;manStart=function(w,kind,dur){_ms(w,kind,dur);if(w&&w.hgw)MAN.sty=w.hgw.sty;if(w&&w.hgw&&w.hgw.sty==='sp'&&MAN.k!=='st'&&MAN.k!=='sr'&&MAN.k!=='sl'&&MAN.k!=='ch')MAN.k='st'}}
 ids.forEach(i=>{GM[i]=gunModel(i);gun.add(GM[i]);GM[i].visible=false});
 {const _m=window.MELEE;window.MELEE=()=>_m().concat(ids)}
 {const _sw=SHOPW;window.SHOPW=function(){return _sw().concat(ids)}}
 window.__HGW=ids}
