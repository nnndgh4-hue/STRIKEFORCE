/* ===== bodies and clothing: faces, hair, hands, boots, belts, grime, wounds and torn clothes ===== */
const HGFIXM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72});
const HGGC={};const hgG_=(k,f)=>HGGC[k]||(HGGC[k]=f());
const hgBx=(w,h,d)=>hgG_('b'+w+'|'+h+'|'+d,()=>new THREE.BoxGeometry(w,h,d)),hgSph=r=>hgG_('s'+r,()=>new THREE.SphereGeometry(r,8,6)),hgCy=(a,b,h)=>hgG_('c'+a+'|'+b+'|'+h,()=>new THREE.CylinderGeometry(a,b,h,10)),hgTo=(R,t)=>hgG_('t'+R+'|'+t,()=>new THREE.TorusGeometry(R,t,5,12));
function hgMergeParts(parts){const pos=[],nor=[],col=[],tc=new THREE.Color(),mat=new THREE.Matrix4(),nm=new THREE.Matrix3(),pv=new THREE.Vector3(),sv=new THREE.Vector3(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),n=new THREE.Vector3();
 for(const p of parts){const g=p.g.index?p.g.toNonIndexed():p.g;e.set(p.r?p.r[0]:0,p.r?p.r[1]:0,p.r?p.r[2]:0);q.setFromEuler(e);mat.compose(pv.set(p.p[0],p.p[1],p.p[2]),q,sv.set(p.s?p.s[0]:1,p.s?p.s[1]:1,p.s?p.s[2]:1));nm.getNormalMatrix(mat);const P=g.attributes.position,N=g.attributes.normal;tc.setHex(p.c==null?0xffffff:p.c);
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(mat);pos.push(v.x,v.y,v.z);n.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor.push(n.x,n.y,n.z);col.push(tc.r,tc.g,tc.b)}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return geo}
/* open cylinder segments that hug the body, one per wound level */
const HGWG={};function hgWound(part,lvl){const k=part+lvl;if(HGWG[k])return HGWG[k];const L=[[.5,.14],[.85,.24],[1.25,.36]][lvl-1],a=L[0],h=L[1];let g;
 if(part==='t')g=new THREE.CylinderGeometry(.2*.99+.005,.185+.005,h,14,1,true,-a/2,a);else if(part==='a')g=new THREE.CylinderGeometry(.066,.058,h*.7,10,1,true,-a/2,a);else if(part==='l')g=new THREE.CylinderGeometry(.092,.082,h,10,1,true,-a/2,a);else g=new THREE.CircleGeometry(.018*lvl+.01,10);
 return HGWG[k]=g}
/* soft, irregular blood with drips, drawn once as alpha textures (no hard edges) */
function hgRng(seed){let a=seed>>>0||1;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296}}
const HGBT={};function hgBloodTexL(l,v){const k=l+'_'+v;if(HGBT[k])return HGBT[k];const W=128,c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d'),R=hgRng(l*977+v*131+5);
 const dot=(x,y,r,a,col)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba('+col+','+a+')');gr.addColorStop(.6,'rgba('+col+','+a*.8+')');gr.addColorStop(1,'rgba('+col+',0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.283);g.fill()};
 const n=5+l*4,span=14+l*9;for(let i=0;i<n;i++){const a=R()*6.283,d=R()*span;dot(64+Math.cos(a)*d,60+Math.sin(a)*d*.9,8+R()*(10+l*4),.78,l>2?'92,6,8':'124,10,12')}
 for(let i=0;i<4+l*5;i++){const a=R()*6.283,d=span+8+R()*34;dot(64+Math.cos(a)*d,60+Math.sin(a)*d,1.2+R()*3.2,.85,'110,8,10')}
 if(l>=2)for(let i=0;i<l;i++){const x=46+R()*36,y0=64+R()*8,len=18+R()*(26+l*8),w=2.2+R()*2.4;const gr=g.createLinearGradient(0,y0,0,y0+len);gr.addColorStop(0,'rgba(100,6,8,.85)');gr.addColorStop(.8,'rgba(86,4,6,.7)');gr.addColorStop(1,'rgba(86,4,6,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x-w/2,y0);g.quadraticCurveTo(x-w/3+R()*2-1,y0+len*.6,x,y0+len);g.quadraticCurveTo(x+w/3+R()*2-1,y0+len*.6,x+w/2,y0);g.closePath();g.fill();dot(x,y0+len-1,w*.7,.8,'100,6,8')}
 for(let i=0;i<5;i++){g.fillStyle='rgba(190,60,55,.35)';g.beginPath();g.arc(52+R()*28,52+R()*20,1+R()*1.6,0,6.283);g.fill()}
 const t=new THREE.CanvasTexture(c);return HGBT[k]=t}
const HGWM={};function hgWoundMat(l,v){const k=l+'_'+v;return HGWM[k]||(HGWM[k]=new THREE.MeshLambertMaterial({map:hgBloodTexL(l,v),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:THREE.DoubleSide}))}
/* subtle scars: a pale slash, three claw scratches, or an old stitched line */
const HGST={};function hgScarTex(v){if(HGST[v])return HGST[v];const W=64,H=128,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),R=hgRng(v*53+9);
 const line=(x0,y0,cx,cy,x1,y1,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,x1,y1);g.stroke()};
 if(v===0){line(24,14,40,64,30,116,3.2,'rgba(120,52,48,.35)');line(24,14,40,64,30,116,1.8,'rgba(214,150,140,.7)');for(let i=0;i<7;i++){const y=26+i*13,x=30+Math.sin(i*.6)*6;g.strokeStyle='rgba(120,60,55,.55)';g.lineWidth=1.1;g.beginPath();g.moveTo(x-5,y);g.lineTo(x+5,y+1);g.stroke()}}
 else if(v===1){for(let k=0;k<3;k++){const x=16+k*14;line(x,12+R()*8,x+6,64,x+2,108-R()*10,1.6,'rgba(200,110,100,.7)');line(x,12,x+6,64,x+2,108,3,'rgba(120,50,46,.22)')}}
 else{line(18,30,34,70,44,104,2.6,'rgba(120,58,52,.3)');line(18,30,34,70,44,104,1.3,'rgba(222,170,160,.65)');g.fillStyle='rgba(222,170,160,.55)';g.beginPath();g.ellipse(34,64,3.5,2,.4,0,6.283);g.fill()}
 return HGST[v]=new THREE.CanvasTexture(c)}
const HGSM={};function hgScarMat(v){return HGSM[v]||(HGSM[v]=new THREE.MeshLambertMaterial({map:hgScarTex(v),transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:THREE.DoubleSide}))}
/* torn cloth: a jagged hole with a shadowed edge and a few loose threads (tinted with the skin colour of the wearer) */
const HGRT={};function hgRipTex(v){if(HGRT[v])return HGRT[v];const W=96,c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d'),R=hgRng(v*71+3);const pts=[],n=11;for(let i=0;i<n;i++){const a=i/n*6.283,r=(i%2?.3:.42)*W*(.8+R()*.5);pts.push([W/2+Math.cos(a)*r*1.15,W/2+Math.sin(a)*r*.8])}
 g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();const gr=g.createRadialGradient(W/2,W/2,2,W/2,W/2,W*.5);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.7,'rgba(215,215,215,1)');gr.addColorStop(1,'rgba(120,120,120,1)');g.fillStyle=gr;g.fill();g.strokeStyle='rgba(60,50,45,.55)';g.lineWidth=1.6;g.stroke();
 g.strokeStyle='rgba(235,235,235,.6)';g.lineWidth=.9;for(let i=0;i<7;i++){const p=pts[(R()*n)|0],a=R()*6.283,l=5+R()*9;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+Math.cos(a)*l,p[1]+Math.sin(a)*l);g.stroke()}
 return HGRT[v]=new THREE.CanvasTexture(c)}
{const _mk=hgMkBot;hgMkBot=function(i,dist){const r=_mk(i,dist);try{hgDress(r,i,dist)}catch(e){console.error('dress',e)}return r}}
function hgDress(r,i,dist){const rn=n=>{const x=Math.sin((i*131+dist*17+3)*12.9898+n*78.233)*43758.5453;return x-Math.floor(x)};
 if(!(r.head.children[0]&&r.head.children[1]&&r.body.children[0]&&r.lL.children[0]&&r.aL.E&&r.lL.K))return;
 const skinM=r.head.children[0].material,hairM=r.head.children[1].material,shirtM=r.body.children[0].material,pantM=r.lL.children[0].material;
 r.head.children.forEach((c,k)=>{if(k>=2&&c.isMesh&&c.geometry&&c.geometry.parameters&&c.geometry.parameters.radius<.02)c.visible=false});
 const tw=m=>new THREE.MeshStandardMaterial({color:m.color.getHex(),roughness:m.roughness,vertexColors:true});
 const T={skin:tw(skinM),shirt:tw(shirtM),pant:tw(pantM),hair:tw(hairM),fix:HGFIXM};
 const base={skin:skinM.color.getHex(),shirt:shirtM.color.getHex(),pant:pantM.color.getHex(),hair:hairM.color.getHex()};
 const par={body:r.body,head:r.head,aL:r.aL,aR:r.aR,eL:r.aL.E,eR:r.aR.E,lL:r.lL,lR:r.lR,kL:r.lL.K,kR:r.lR.K},PL={};
 const A=(p,mk,geo,pos,rot,sc,c)=>{const k=p+'|'+mk;(PL[k]=PL[k]||[]).push({g:geo,p:pos,r:rot,s:sc,c})};
 const pal=[0x6b4a2a,0x2a3a2a,0x3a3a44,0x5a2a2a,0x2a4a5a,0x6a5a2a],pc=pal[(rn(11)*pal.length)|0];
 /* torso: belt, buckle, zip, collar, pockets, hem */
 A('body','fix',hgCy(.176,.176,.055),[0,.075,0],null,null,0x2a2118);A('body','fix',hgBx(.045,.04,.012),[0,.075,.178],null,null,0xb8b0a0);
 A('body','fix',hgBx(.01,.5,.006),[0,.34,.192],null,null,0x1a1a1a);A('body','fix',hgBx(.014,.03,.01),[0,.575,.194],null,null,0x9a9a9a);
 A('body','shirt',hgTo(.108,.026),[0,.655,0],[Math.PI/2,0,0],null,0xd0d0d0);A('body','shirt',hgCy(.172,.172,.03),[0,.045,0],null,null,0xbbbbbb);
 for(const s of[-1,1]){A('body','shirt',hgBx(.07,.07,.012),[s*.095,.45,.184],[0,-s*.45,0],null,0xaaaaaa);A('body','shirt',hgBx(.076,.018,.014),[s*.095,.488,.185],[0,-s*.45,0],null,0x999999)}
 if(rn(1)<.35){A('body','fix',hgBx(.24,.3,.1),[0,.38,-.2],null,null,pc);A('body','fix',hgBx(.2,.06,.105),[0,.5,-.2],null,null,0x1a1a1a);for(const s of[-1,1])A('body','fix',hgBx(.034,.34,.02),[s*.105,.44,.188],[0,0,0],null,0x1c1c1c)}
 if(rn(2)<.4)A('body','fix',hgBx(.08,.1,.05),[.19,.06,.03],null,null,0x3a3a2a);
 if(rn(3)<.18)A('body','fix',hgTo(.078,.03),[0,.69,0],[Math.PI/2,0,0],null,pal[(rn(12)*pal.length)|0]);
 /* the face */
 const ic=[0x2a1a10,0x2a4a6a,0x3a6a3a,0x4a3a20][(rn(13)*4)|0];
 for(const s of[-1,1]){A('head','fix',hgSph(.019),[s*.045,.02,.106],null,[1,.75,.55],0xeeeeee);A('head','fix',hgSph(.011),[s*.045,.02,.113],null,null,ic);A('head','hair',hgBx(.05,.008,.012),[s*.045,.055,.104],[0,0,-s*.12],null,0xb0b0b0);A('head','skin',hgSph(.024),[s*.12,0,0],null,[.45,1,.8],0xe8e8e8)}
 A('head','skin',hgSph(.017),[0,-.012,.122],null,[.9,1.3,1.4],0xf2f2f2);A('head','fix',hgBx(.046,.007,.008),[0,-.057,.113],null,null,0x8a4545);A('head','fix',hgBx(.034,.006,.008),[0,-.067,.111],null,null,0x9a5555);
 const hs=(rn(4)*6)|0;
 if(hs===0)for(const s of[-1,1])A('head','hair',hgBx(.012,.05,.02),[s*.108,0,.04],null,null,0xffffff);
 else if(hs===1)A('head','hair',hgCy(.125,.1,.24),[0,-.09,-.05],null,[1,1,.9],0xffffff);
 else if(hs===2){A('head','hair',hgCy(.03,.02,.17),[0,-.01,-.15],[.9,0,0],null,0xffffff);A('head','fix',hgTo(.03,.01),[0,.03,-.115],[.9,0,0],null,0xc04040)}
 else if(hs===4){A('head','hair',hgSph(.06),[0,.14,-.04],null,null,0xffffff);A('head','fix',hgTo(.055,.008),[0,.115,-.04],[Math.PI/2,0,0],null,0xc04040)}
 else if(hs===5)[[.035,-.03,-.13],[.032,-.1,-.15],[.028,-.17,-.155],[.022,-.23,-.15]].forEach(a=>A('head','hair',hgSph(a[0]),[0,a[1],a[2]],null,null,0xffffff));
 if(hs!==3&&rn(5)<.25){A('head','hair',hgBx(.1,.05,.06),[0,-.095,.075],null,null,0xcccccc);A('head','hair',hgBx(.05,.012,.012),[0,-.043,.116],null,null,0xcccccc)}
 if(rn(6)<.2)A('head','fix',hgTo(.123,.012),[0,.055,0],[Math.PI/2,0,0],[1,1.08,1],pal[(rn(14)*pal.length)|0]);
 /* arms: rolled cuffs, wrist tape, gloves and real hands */
 const glove=rn(9)<.25;
 for(const s of[-1,1]){const k=s<0?'L':'R';A('a'+k,'shirt',hgTo(.058,.017),[0,-.285,0],[Math.PI/2,0,0],null,0xbfbfbf);
  if(rn(8+s)<.35&&!glove)A('e'+k,'fix',hgTo(.046,.011),[0,-.24,0],[Math.PI/2,0,0],null,0x1c1c1c);
  if(glove)A('e'+k,'fix',hgCy(.052,.047,.13),[0,-.215,0],null,null,0x2a2420);
  const hc=glove?0x2a2420:0xffffff,hm=glove?'fix':'skin';
  A('e'+k,hm,hgBx(.08,.09,.034),[0,-.345,0],null,null,hc);for(let f=0;f<4;f++)A('e'+k,hm,hgBx(.016,.05,.02),[-.03+f*.02,-.4,.002],[.25,0,0],null,hc);A('e'+k,hm,hgBx(.016,.04,.018),[s*.05,-.34,.02],[0,0,s*.5],null,hc)}
 /* legs: pockets, knee pads, tall boots with soles and laces */
 if(rn(10)<.3){A('lL','pant',hgBx(.06,.09,.03),[.05,-.2,.078],null,null,0xb0b0b0);A('lL','pant',hgBx(.064,.02,.034),[.05,-.15,.078],null,null,0x999999)}
 for(const s of[-1,1]){const k=s<0?'L':'R';A('k'+k,'fix',hgSph(.06),[0,0,.058],null,[1.2,1,.5],0x1e1e20);A('k'+k,'fix',hgCy(.07,.074,.17),[0,-.33,0],null,null,0x3a2c20);A('k'+k,'fix',hgTo(.07,.01),[0,-.245,0],[Math.PI/2,0,0],null,0x2a2018);
  A('k'+k,'fix',hgBx(.118,.025,.275),[0,-.49,.05],null,null,0x0e0e0e);A('k'+k,'fix',hgSph(.06),[0,-.45,.165],null,[1,.6,1],0x2a2018);A('k'+k,'fix',hgBx(.05,.006,.1),[0,-.415,.1],null,null,0xcfc8b8)}
 for(const k in PL){const[p,mk]=k.split('|');const m=new THREE.Mesh(hgMergeParts(PL[k]),T[mk]);m.frustumCulled=true;par[p].add(m)}
 /* wound marks and torn clothes, shown when the tribute is hurt */
 const W={};const wmk=(name,parent,pos,rotY,part)=>{const v=(rn(30+name.length*3+pos[1]*10)*3)|0,m=new THREE.Mesh(hgWound(part,1),hgWoundMat(1,v));m.position.set(pos[0],pos[1],pos[2]);m.rotation.y=rotY;m.visible=false;m.userData={part,lvl:0,v};parent.add(m);W[name]=m};
 wmk('tf',r.body,[0,.14+rn(20)*.22,0],(rn(21)-.5)*.9,'t');wmk('tb',r.body,[0,.16+rn(22)*.22,0],Math.PI+(rn(23)-.5)*.9,'t');
 wmk('al',r.aL,[0,-.1,0],(rn(24)-.5)*1.4,'a');wmk('ar',r.aR,[0,-.1,0],(rn(25)-.5)*1.4,'a');wmk('ll',r.lL,[0,-.22,0],(rn(26)-.5)*1.2,'l');wmk('lr',r.lR,[0,-.22,0],(rn(27)-.5)*1.2,'l');
 const fc=new THREE.Mesh(hgWound('f',1),hgWoundMat(1,1));fc.position.set(.055,-.03,.113);fc.rotation.y=.45;fc.visible=false;fc.userData={part:'f',lvl:0,v:1};r.head.add(fc);W.fc=fc;
 const rm=new THREE.MeshLambertMaterial({map:hgRipTex((rn(40)*3)|0),color:skinM.color.getHex(),transparent:true,alphaTest:.04,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:THREE.DoubleSide});
 const tear=(parent,geo,pos,ry)=>{const m=new THREE.Mesh(geo,rm);m.position.set(pos[0],pos[1],pos[2]);m.rotation.y=ry||0;m.visible=false;parent.add(m);return m};
 r.tears=[tear(r.body,new THREE.CylinderGeometry(.203,.19,.11,10,1,true,-.34,.68),[0,.5,0],.42),tear(r.lL,new THREE.CylinderGeometry(.094,.086,.12,10,1,true,-.4,.8),[0,-.2,0],0),tear(r.aR,new THREE.CylinderGeometry(.068,.061,.09,8,1,true,-.5,1),[0,-.18,0],0)];
 /* scars: a few tributes carry an old one, and heavy hits can leave a new one */
 const sm=(parent,geo,pos,ry)=>{const m=new THREE.Mesh(geo,hgScarMat(0));m.position.set(pos[0],pos[1],pos[2]);m.rotation.y=ry||0;m.visible=false;m.userData={v:0};parent.add(m);return m};
 r.scars={fc:sm(r.head,new THREE.PlaneGeometry(.06,.1),[-.066,-.015,.1],-.7),fl:sm(r.aL.E,new THREE.CylinderGeometry(.056,.047,.2,8,1,true,-.7,1.4),[0,-.13,0],.3),fr:sm(r.aR.E,new THREE.CylinderGeometry(.056,.047,.2,8,1,true,-.7,1.4),[0,-.13,0],-.3)};
 if(rn(41)<.32){const ks=['fc','fl','fr'],k=ks[(rn(42)*3)|0],m=r.scars[k];m.userData.v=(rn(43)*3)|0;m.material=hgScarMat(m.userData.v);m.visible=true}
 r.mats=[[skinM,T.skin,base.skin,.85],[shirtM,T.shirt,base.shirt,1],[pantM,T.pant,base.pant,.9],[rm,rm,base.skin,.85]];r.wm=W;r.wl={tf:0,tb:0,al:0,ar:0,ll:0,lr:0,fc:0}}
function hgWoundSet(b,k,l){if(!b.wm||!b.wm[k])return;l=Math.max(0,Math.min(3,l));if(l<=(b.wl[k]||0))return;b.wl[k]=l;const m=b.wm[k];m.userData.lvl=l;m.geometry=hgWound(m.userData.part,l);m.material=hgWoundMat(l,m.userData.v||0);m.visible=true}
function hgBodyLook(b){if(!b.wm)return;const f=Math.max(0,b.hp)/500,dead=b.dead;const lt=dead||f<.28?3:f<.55?2:f<.85?1:0;if(lt)hgWoundSet(b,'tf',lt);if(f<.5||dead)hgWoundSet(b,'ll',f<.3||dead?2:1);if(f<.4||dead){hgWoundSet(b,'ar',dead||f<.25?2:1);hgWoundSet(b,'tb',dead||f<.3?2:1)}if(f<.3||dead)hgWoundSet(b,'fc',dead||f<.2?3:2);
 if(b.tears){const t=dead?3:f<.7?0:0;b.tears[0].visible=f<.6||dead;b.tears[1].visible=f<.45||dead;b.tears[2].visible=f<.3||dead}}
/* wounds from real hits land where the weapon hit */
{const _h=hgHurtBot;hgHurtBot=function(b,dmg,dx,dz,why){const hz=HGM.hz,hp0=b.hp,r=_h.apply(this,arguments);try{if(b.wm&&!b.human||b&&b.wm){const amt=hp0-b.hp;if(amt>3){const z=hz&&hz.z||'torso',inc=amt>70?2:1;
  if(z==='head'){hgWoundSet(b,'fc',(b.wl.fc||0)+inc);hgWoundSet(b,'tf',(b.wl.tf||0)+1)}
  else if(z==='legs')hgWoundSet(b,Math.random()<.5?'ll':'lr',((Math.random()<.5?b.wl.ll:b.wl.lr)||0)+inc);
  else{const fx=Math.sin(b.yaw||0),fz=Math.cos(b.yaw||0),back=(dx*fx+dz*fz)>0;if(Math.random()<.25)hgWoundSet(b,Math.random()<.5?'al':'ar',1+inc);else hgWoundSet(b,back?'tb':'tf',((back?b.wl.tb:b.wl.tf)||0)+inc)}if(amt>45&&b.hp>0&&b.scars&&Math.random()<.3){const ks=z==='head'?['fc']:['fl','fr'],k=ks[(Math.random()*ks.length)|0],m=b.scars[k];if(!m.visible){m.userData.v=(Math.random()*3)|0;m.material=hgScarMat(m.userData.v);m.visible=true}}hgBodyLook(b)}}}catch(e){}return r}}
/* grime builds up over the days, and wounds follow health for everyone (including other players) */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{HGM.lkT=(HGM.lkT||0)-dt;if(HGM.lkT>0)return;HGM.lkT=.6;const k=Math.min(.5,.05+HGM.clock/(480*3)*.45),dc=new THREE.Color(),bc=new THREE.Color(),dirt=new THREE.Color(0x4a3a2a);
 for(const b of HGM.bots){if(!b.mats)continue;hgBodyLook(b);if(!b.dirtN||HGM.clock-b.dirtN>30){b.dirtN=HGM.clock;for(const m of b.mats){bc.setHex(m[2]);dc.copy(bc).lerp(dirt,k*m[3]);m[0].color.copy(dc);m[1].color.copy(dc)}}}}catch(e){console.error('look',e)}}}
