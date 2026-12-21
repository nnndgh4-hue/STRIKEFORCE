/* ===== inventory screen: hotbar boxes, character, left hand (shield), armor, sack; drag to swap; bark vest model ===== */
/* ---- the bark vest: curved overlapping bark plates, laced with vine, shoulder straps, all smooth round shapes ---- */
function hgVestMesh(S){S=S||1;const g=new THREE.Group(),dk=new THREE.MeshStandardMaterial({color:0x4a3322,roughness:1,side:THREE.DoubleSide}),lt=new THREE.MeshStandardMaterial({color:0x6e4d2f,roughness:1,side:THREE.DoubleSide}),vn=new THREE.MeshStandardMaterial({color:0x3f5a2a,roughness:.9});
 const rows=[[.27,.215],[.41,.21],[.55,.205]];
 rows.forEach((r,ri)=>{[1,-1].forEach(sd=>{for(let k=0;k<3;k++){const w=.62,a0=(sd>0?0:Math.PI)-.95+k*.65;const p=new THREE.Mesh(new THREE.CylinderGeometry(r[1]+.004*k%2,r[1]+.012,.14,8,1,true,a0,w),(ri+k)%2?lt:dk);p.position.y=r[0];p.scale.z=.82;p.rotation.z=(k-1)*.015;g.add(p)}})});
 for(const sd of[-1,1]){const cur=new THREE.CatmullRomCurve3([new THREE.Vector3(sd*.1,.5,.17),new THREE.Vector3(sd*.13,.68,.15),new THREE.Vector3(sd*.15,.77,.02),new THREE.Vector3(sd*.13,.68,-.14),new THREE.Vector3(sd*.1,.5,-.17)]);g.add(new THREE.Mesh(new THREE.TubeGeometry(cur,10,.016,5,false),vn));
  for(let i=0;i<4;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,.2,4),vn);l.position.set(sd*.205,.2+i*.12,0);l.rotation.z=sd*.1;g.add(l)}}
 const belt=new THREE.Mesh(new THREE.TorusGeometry(.198,.014,5,18),vn);belt.rotation.x=Math.PI/2;belt.position.y=.2;belt.scale.y=.82;g.add(belt);
 g.scale.setScalar(S);return g}
{const _m=hgModel;hgModel=function(id,s){if(id==='ivest'){const G=new THREE.Group(),v=hgVestMesh(.95*(s||1));v.traverse(o=>{if(o.isMesh){o.material=o.material.clone();const c=o.material.color,l=(c.r+c.g+c.b)/3;o.material.color.setRGB(l*.9+.12,l*.95+.13,l+.15);o.material.metalness=.35;o.material.roughness=.55}});v.position.y=-.2*(s||1);G.add(v);return G}if(id!=='vest')return _m(id,s);const G=new THREE.Group(),v=hgVestMesh(.9*(s||1));v.position.y=-.2*(s||1);G.add(v);return G}}
/* other players wear it too */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{HGM.vsT=(HGM.vsT||0)-dt;if(HGM.vsT>0||!HGM.on)return;HGM.vsT=.7;for(const b of HGM.bots){if(!b.body||!b.human)continue;const want=!!b.av&&!b.dead;if(want&&!b.vestM){b.vestM=hgVestMesh(1);b.body.add(b.vestM)}else if(!want&&b.vestM){b.body.remove(b.vestM);b.vestM=null}}}catch(e){}}}
/* ---- state helpers ---- */
const hgIn=document.createElement('div');hgIn.id='hginv';document.body.appendChild(hgIn);
const hgInB=document.createElement('div');hgInB.id='hginvb';hgInB.textContent='🎒 INVENTORY (B)';document.body.appendChild(hgInB);
{const st=document.createElement('style');st.textContent='#hginvb{position:fixed;right:10px;top:92px;z-index:44;display:none;padding:7px 11px;border-radius:9px;background:#10141ce8;border:1.5px solid #f2d98a;color:#f2d98a;font:900 11px Inter,sans-serif;letter-spacing:.08em;cursor:pointer;user-select:none;touch-action:manipulation}'
+'#hginv{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:72;display:none;width:min(94vw,440px);max-height:92vh;overflow:auto;padding:12px;background:#10141cf4;border:2px solid #f2d98a;border-radius:14px;color:#fff;font-family:Inter,sans-serif;user-select:none;-webkit-user-select:none}'
+'#hginv h3{margin:0;font:900 14px Inter,sans-serif;letter-spacing:.2em;color:#f2d98a;display:flex;justify-content:space-between;align-items:center}#hginv h3 u{text-decoration:none;cursor:pointer;padding:3px 9px;border:1px solid #f2d98a66;border-radius:7px;font-size:11px}'
+'#hginv .lb{margin:9px 0 4px;font:900 9.5px Inter,sans-serif;letter-spacing:.16em;color:#9fb0c8}#hginv .row{display:grid;grid-template-columns:repeat(5,62px);gap:6px;justify-content:start;position:relative}'
+'#hginv .sl{position:relative;width:62px;height:62px;border-radius:9px;background:#1b2330;border:2px solid #3a4658;display:flex;flex-direction:column;align-items:center;justify-content:center;touch-action:none;cursor:grab;flex:0 0 auto}#hginv .sl.sel{border-color:#f2d98a;box-shadow:0 0 0 2px #f2d98a55}#hginv .sl.dn{border-color:#7fe08a}#hginv .sl.off{opacity:.35}'
+'#hginv .sl b{font-size:25px;line-height:1}#hginv .sl i{font:800 7.5px Inter,sans-serif;font-style:normal;margin-top:3px;color:#cdd7e6;letter-spacing:.04em;text-align:center;max-width:58px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#hginv .sl em{position:absolute;right:4px;top:2px;font:800 9px Inter,sans-serif;font-style:normal;color:#f2d98a}#hginv .sl u{position:absolute;left:5px;top:2px;font:800 8px Inter,sans-serif;text-decoration:none;color:#7f8ea6}'
+'#hginv .mid{display:block;position:relative;height:218px;margin:10px 0 4px;clear:both;overflow:hidden}#hginv canvas{display:block;position:relative;width:150px;height:210px;margin:4px auto 0;border-radius:12px;background:radial-gradient(circle at 50% 35%,#27324a,#141a26)}#hginv .eq{display:flex;gap:16px;margin-top:12px;justify-content:center;position:relative;clear:both}#hginv .eq div.c{display:flex;flex-direction:column;align-items:center}#hginv .eq .lb{margin:0 0 3px;text-align:center}'
+'#hginv .acts{display:flex;gap:7px;margin-top:10px;justify-content:center;min-height:34px}#hginv .acts div{padding:8px 14px;border-radius:8px;background:#2a3446;border:1px solid #4a5870;font:900 11px Inter,sans-serif;letter-spacing:.1em;cursor:pointer}#hginv .acts div.d{background:#4a1c1c;border-color:#8a3a3a}#hginv .hp{margin-top:8px;text-align:center;font:600 10px Inter,sans-serif;color:#8fa0b8}'
+'#hgdrag{position:fixed;z-index:90;pointer-events:none;width:54px;height:54px;border-radius:10px;background:#2a3446e8;border:2px solid #f2d98a;display:none;align-items:center;justify-content:center;font-size:28px}';document.head.appendChild(st)}
HGM.lh=null;HGM.armor=null;HGM.sack=null;HGM.invOpen=0;HGM.invSel=null;
const hgDrag=document.createElement('div');hgDrag.id='hgdrag';document.body.appendChild(hgDrag);
const hgSlGet=d=>{if(d.t==='h')return d.i<HGM.cap?(HGM.inv[d.i]||null):null;if(d.t==='s')return HGM.sack?HGM.sack[d.i]:null;if(d.t==='L')return HGM.lh?{id:'shield',n:1}:null;if(d.t==='A')return(HGM.armor&&HGM.armH>0)?{id:HGM.armor,n:1,d:HGM.armH}:null;return null};
function hgSlSet(d,it){if(d.t==='h'){if(it){if(d.i<HGM.inv.length)HGM.inv[d.i]=it;else HGM.inv.push(it)}else if(d.i<HGM.inv.length)HGM.inv.splice(d.i,1)}else if(d.t==='s')HGM.sack[d.i]=it||null;else if(d.t==='L')HGM.lh=it?'shield':null;else if(d.t==='A'){if(it){HGM.armor=it.id;HGM.armH=it.d||hgArmMax(it.id)}else{HGM.armor=null;HGM.armH=0}}}
const hgSlOk=(d,it)=>!it||(d.t==='L'?it.id==='shield':d.t==='A'?hgIsArm(it.id):true);
function hgInvChange(){const so=HGM.invSelObj;HGM.sel=so?HGM.inv.indexOf(so):-1;HGM.draw=0;HGM.useT=0;try{hgSetHeld()}catch(e){}hgBarDirty();HGM.invDirty=1}
function hgInvMove(f,t){if(f.t===t.t&&f.i===t.i)return;const a=hgSlGet(f),b=hgSlGet(t);if(!a)return;
 if(!hgSlOk(t,a)){toast(t.t==='L'?'ONLY A SHIELD GOES IN THE LEFT HAND':'ONLY ARMOR GOES THERE');return}
 if(b&&!hgSlOk(f,b)){toast('THAT BOX IS TAKEN. EMPTY IT FIRST');return}
 HGM.invSelObj=HGM.sel>=0?HGM.inv[HGM.sel]:null;
 if(f.t==='h'&&t.t==='h'&&!b){HGM.inv.splice(f.i,1);HGM.inv.push(a)}
 else if(f.t==='h'&&t.t==='h'){HGM.inv[f.i]=b;HGM.inv[t.i]=a}
 else{hgSlSet(f,b);hgSlSet(t,a)}
 /* a hotbar item sent to the left hand / armor is removed from the hotbar, taking nothing else with it */
 hgInvChange();try{snd(520,.05,'square',.08)}catch(e){}}
function hgInvDrop(d){const it=hgSlGet(d);if(!it)return;HGM.invSelObj=HGM.sel>=0?HGM.inv[HGM.sel]:null;let arrs;if(it.id==='bow'&&d.t==='h'){arrs=HGM.arrows;HGM.arrows=0}if(hgIsArm(it.id))arrs=it.d;
 hgSlSet(d,null);const f=hgFwd(),x=P.x+f[0]*1.3,z=P.z+f[1]*1.3;hgGround(it.id,it.n||1,x,z,null);const r=HGM.gi[HGM.gi.length-1];if(r&&arrs!=null)r.arrs=arrs;
 if(HGM.invSelObj&&HGM.inv.indexOf(HGM.invSelObj)<0)HGM.invSelObj=null;HGM.invSel=null;hgInvChange();toast('DROPPED '+HGIT[it.id].n)}
{const _a=hgAdd;hgAdd=function(id,n,force,arr){if(hgIsArm(id)){if(HGM.inv.length>=HGM.cap&&!force){toast('INVENTORY FULL');return false}HGM.inv.push({id,n:1,d:arr||hgArmMax(id)});hgBarDirty();return true}return _a.apply(this,arguments)}}
{const _s=hgSelect;hgSelect=function(i){const s=HGM.inv[i];if(s&&(s.id==='shield'||hgIsArm(s.id))){toast(s.id==='shield'?'PUT THE SHIELD IN YOUR LEFT HAND (INVENTORY)':'PUT THE '+HGIT[s.id].n+' ON IN INVENTORY (ARMOR BOX)');return}return _s.apply(this,arguments)}}
/* ---- the character picture ---- */
function hgInvChar(){const c=hgIn.querySelector('canvas');if(!c)return;const g=c.getContext('2d'),W=c.width,H=c.height;g.clearRect(0,0,W,H);
 const sh=g.createRadialGradient(W/2,H-18,4,W/2,H-18,50);sh.addColorStop(0,'rgba(0,0,0,.45)');sh.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sh;g.beginPath();g.ellipse(W/2,H-18,50,10,0,0,6.283);g.fill();
 const grad=(x0,y0,x1,y1,a,b)=>{const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
 const rr=(x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fill()};
 const cx=W/2;
 rr(cx-24,118,20,70,9,grad(0,118,0,188,'#3b4a63','#2a3548'));rr(cx+4,118,20,70,9,grad(0,118,0,188,'#3b4a63','#2a3548')); /* legs */
 rr(cx-27,180,25,13,6,'#4a3322');rr(cx+2,180,25,13,6,'#4a3322'); /* boots */
 rr(cx-34,62,16,62,8,grad(0,62,0,124,'#cf9a74','#b98259'));rr(cx+18,62,16,62,8,grad(0,62,0,124,'#cf9a74','#b98259')); /* arms */
 rr(cx-27,56,54,72,13,grad(0,56,0,128,'#5b7ba8','#41608a')); /* shirt */
 g.fillStyle='#d9a47a';g.fillRect(cx-6,46,12,14); /* neck */
 const hd=g.createRadialGradient(cx-4,32,3,cx,36,24);hd.addColorStop(0,'#e8b88e');hd.addColorStop(1,'#c58f66');g.fillStyle=hd;g.beginPath();g.ellipse(cx,36,19,22,0,0,6.283);g.fill();
 g.fillStyle='#3a2a1c';g.beginPath();g.ellipse(cx,22,20,13,0,Math.PI,0);g.fill();g.fillRect(cx-20,20,6,12);g.fillRect(cx+14,20,6,12);
 g.fillStyle='#fff';g.beginPath();g.ellipse(cx-7,36,3.4,2.4,0,0,6.283);g.ellipse(cx+7,36,3.4,2.4,0,0,6.283);g.fill();g.fillStyle='#2a3a2a';g.beginPath();g.arc(cx-7,36,1.7,0,6.283);g.arc(cx+7,36,1.7,0,6.283);g.fill();
 g.strokeStyle='#8a4a3a';g.lineWidth=1.6;g.beginPath();g.moveTo(cx-5,48);g.quadraticCurveTo(cx,51,cx+5,48);g.stroke();
 if(HGM.armor&&HGM.armH>0){ /* the bark vest: overlapping curved plates, vine ties and straps */
  const cols=HGM.armor==='ivest'?['#4b4f55','#6d737b','#3a3e44']:['#4a3322','#6e4d2f','#5a3f28'];for(let r=0;r<3;r++)for(let k=0;k<4;k++){const x=cx-25+k*12.6+(r%2)*3,y=66+r*17;g.fillStyle=cols[(r+k)%3];g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-3,x+13,y);g.lineTo(x+12,y+17);g.quadraticCurveTo(x+6,y+19,x+1,y+17);g.closePath();g.fill();g.strokeStyle='rgba(20,10,4,.55)';g.lineWidth=.8;g.stroke();g.strokeStyle='rgba(255,230,190,.12)';g.beginPath();g.moveTo(x+3,y+3);g.lineTo(x+4,y+14);g.stroke()}
  g.strokeStyle='#3f5a2a';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(cx-17,58);g.quadraticCurveTo(cx-15,50,cx-8,56);g.moveTo(cx+17,58);g.quadraticCurveTo(cx+15,50,cx+8,56);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(cx-26,100);g.lineTo(cx+26,100);g.stroke()}
 if(HGM.lh==='shield'){const sx=cx-50,sy=88;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=6;const sg=g.createLinearGradient(sx,sy,sx+30,sy+54);sg.addColorStop(0,'#b9c2cf');sg.addColorStop(1,'#6a7788');g.fillStyle=sg;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+30,sy);g.quadraticCurveTo(sx+32,sy+40,sx+15,sy+58);g.quadraticCurveTo(sx-2,sy+40,sx,sy);g.fill();g.restore();g.strokeStyle='#3a4658';g.lineWidth=2;g.stroke();g.fillStyle='#e6c25a';g.beginPath();g.arc(sx+15,sy+22,6,0,6.283);g.fill()}
 const s=HGM.sel>=0?HGM.inv[HGM.sel]:null;if(s&&HGIT[s.id].t!=='gear'){g.font='26px serif';g.textAlign='center';g.fillText(HGIT[s.id].e,cx+44,118)}}
/* ---- the panel ---- */
function hgSlHTML(d,lab){const it=hgSlGet(d),k=d.t+(d.i==null?'':d.i);let x='';if(it){const I=HGIT[it.id];x='<b>'+I.e+'</b><i>'+I.n+'</i>'+(it.n>1?'<em>x'+it.n+'</em>':(it.id==='bow'?'<em>'+HGM.arrows+'</em>':(hgIsArm(it.id)?'<em>'+Math.round((it.d||0)/hgArmMax(it.id)*100)+'%</em>':'')))}else x='<i style="opacity:.45">'+(lab||'EMPTY')+'</i>';
 const sel=HGM.invSel&&HGM.invSel.t===d.t&&HGM.invSel.i===d.i;return '<div class="sl'+(sel?' sel':'')+(d.t==='h'&&d.i===HGM.sel&&it?' dn':'')+'" data-t="'+d.t+'" data-i="'+(d.i==null?'':d.i)+'">'+(d.t==='h'?'<u>'+(d.i+1)+'</u>':'')+x+'</div>'}
function hgInvUI(){HGM.invDirty=0;if(!HGM.invOpen){hgIn.style.display='none';return}
 let h='<h3><span>🎒 INVENTORY</span><u data-x="1">CLOSE (B)</u></h3><div class="lb">HOTBAR · '+HGM.inv.length+'/'+HGM.cap+(HGM.cap>5?' · BACKPACK':'')+'</div><div class="row">';
 for(let i=0;i<HGM.cap;i++)h+=hgSlHTML({t:'h',i});h+='</div>';
 if(HGM.sack){h+='<div class="lb">SACK · 2 EXTRA SLOTS (NOT ON YOUR HOTBAR)</div><div class="row">'+hgSlHTML({t:'s',i:0},'SACK')+hgSlHTML({t:'s',i:1},'SACK')+'</div>'}
 h+='<div class="eq"><div class="c"><div class="lb">LEFT HAND · SHIELD</div>'+hgSlHTML({t:'L'},'SHIELD')+'</div><div class="c"><div class="lb">ARMOR</div>'+hgSlHTML({t:'A'},'ARMOR')+'</div></div>';
 const sd=HGM.invSel,it=sd&&hgSlGet(sd);let acts='';if(it){const I=HGIT[it.id];if(sd.t==='L'||sd.t==='A')acts+='<div data-a="un">TAKE OFF</div>';else if(it.id==='shield')acts+='<div data-a="eq">EQUIP LEFT</div>';else if(hgIsArm(it.id))acts+='<div data-a="eq">WEAR</div>';else if(sd.t==='h'&&HGM.sack)acts+='<div data-a="st">TO SACK</div>';else if(sd.t==='s')acts+='<div data-a="out">TO HOTBAR</div>';acts+='<div class="d" data-a="dr">DROP</div>'}
 h+='<div class="acts">'+acts+'</div><div class="hp">DRAG BOXES TO SWAP · TAP A BOX FOR BUTTONS · DRAG OUT OF THE PANEL TO DROP</div>';
 hgIn.innerHTML=h;hgIn.style.display='block'}
function hgInvToggle(on){if(on===undefined)on=!HGM.invOpen;if(on&&!(HGM.on&&HGM.map&&P.alive&&HGM.ph==='play'&&!HGM.view))return;HGM.invOpen=on?1:0;HGM.invSel=null;if(on){try{document.exitPointerLock()}catch(e){}}hgInvUI()}
const hgSlOf=el=>{const s=el&&el.closest&&el.closest('.sl');if(!s)return null;const t=s.dataset.t;return{t,i:s.dataset.i===''?null:+s.dataset.i}};
function hgInvAct(a){const d=HGM.invSel;if(!d)return;if(a==='dr'){hgInvDrop(d);return}
 if(a==='un'){const tgt=[...Array(HGM.cap).keys()].find(i=>!HGM.inv[i]&&i>=HGM.inv.length);if(HGM.inv.length>=HGM.cap){toast('HOTBAR FULL. DROP IT OR MAKE ROOM');return}hgInvMove(d,{t:'h',i:HGM.inv.length});HGM.invSel=null;HGM.invDirty=1;return}
 if(a==='eq'){const it=hgSlGet(d);hgInvMove(d,{t:it.id==='shield'?'L':'A'});HGM.invSel=null;return}
 if(a==='st'){const k=HGM.sack.findIndex(x=>!x);if(k<0){toast('YOUR SACK IS FULL');return}hgInvMove(d,{t:'s',i:k});HGM.invSel=null;return}
 if(a==='out'){if(HGM.inv.length>=HGM.cap){toast('HOTBAR FULL. SWAP BY DRAGGING');return}hgInvMove(d,{t:'h',i:HGM.inv.length});HGM.invSel=null}}
let hgDg=null;
hgIn.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target.dataset.x){hgInvToggle(false);return}const a=e.target.dataset.a;if(a){e.preventDefault();hgInvAct(a);return}
 const d=hgSlOf(e.target);if(!d)return;const it=hgSlGet(d);if(!it){HGM.invSel=null;HGM.invDirty=1;return}e.preventDefault();hgDg={d,it,x:e.clientX,y:e.clientY,on:0}});
addEventListener('pointermove',e=>{if(!hgDg)return;if(!hgDg.on&&Math.hypot(e.clientX-hgDg.x,e.clientY-hgDg.y)>7){hgDg.on=1;hgDrag.textContent=HGIT[hgDg.it.id].e;hgDrag.style.display='flex'}if(hgDg.on){hgDrag.style.left=(e.clientX-27)+'px';hgDrag.style.top=(e.clientY-27)+'px'}},true);
addEventListener('pointerup',e=>{if(!hgDg)return;const g=hgDg;hgDg=null;hgDrag.style.display='none';
 if(!g.on){HGM.invSel=(HGM.invSel&&HGM.invSel.t===g.d.t&&HGM.invSel.i===g.d.i)?null:g.d;HGM.invDirty=1;return}
 const el=document.elementFromPoint(e.clientX,e.clientY),t=hgSlOf(el);
 if(t){hgInvMove(g.d,t);HGM.invSel=null}else if(!(el&&el.closest&&el.closest('#hginv'))){hgInvDrop(g.d)}HGM.invDirty=1},true);
hgInB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hgInvToggle()});
addEventListener('keydown',e=>{if(!HGM.on||HGM.typing||document.activeElement===hgCI)return;if(e.code==='KeyB'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();hgInvToggle()}else if(e.code==='Escape'&&HGM.invOpen)hgInvToggle(false)});
{const _b=hgBar;hgBar=function(){_b();HGM.invDirty=1}}
/* button placement: the first free place in the right-hand column, under CHAT / ADMIN / FREE CAM; refresh the panel */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{const show=HGM.on&&HGM.map&&P.alive&&HGM.ph==='play'&&!HGM.view&&!HGM.typing&&!HGFC.on;hgInB.style.display=show?'block':'none';
  if(show){let top=92;if(hgAB.style.display==='block')top+=36;if(hgFcB.style.display==='block')top+=36;hgInB.style.top=top+'px';hgAP.style.top=(top+40)+'px'}
  if(HGM.invOpen&&(!show||!P.alive)){HGM.invOpen=0;hgIn.style.display='none'}
  const sig=HGM.cap+'|'+(HGM.sack?1:0)+'|'+HGM.inv.length+'|'+(HGM.lh?1:0)+'|'+(HGM.armor?1:0);if(HGM.invSig!==sig){HGM.invSig=sig;HGM.invDirty=1}
  if(HGM.invOpen&&HGM.invDirty&&!(hgDg&&hgDg.on))hgInvUI()}catch(e){console.error('inv',e)}}}
/* a fallen player drops what they wore and stored */
{const _f=hgFall;hgFall=function(){if(P.alive){try{const f=hgFwd();[{t:'L'},{t:'A'},{t:'s',i:0},{t:'s',i:1}].forEach((d,k)=>{const it=hgSlGet(d);if(it){hgGround(it.id,1,P.x+Math.cos(k*1.6)*1.1,P.z+Math.sin(k*1.6)*1.1,null);const r=HGM.gi[HGM.gi.length-1];if(r&&hgIsArm(it.id))r.arrs=it.d}});HGM.lh=null;HGM.armor=null;HGM.armH=0;if(HGM.sack)HGM.sack=[null,null];HGM.invOpen=0;hgIn.style.display='none'}catch(e){}}return _f.apply(this,arguments)}}
{const _r=hgS2Reset;hgS2Reset=function(){_r();HGM.lh=null;HGM.armor=null;HGM.armH=0;HGM.sack=null;HGM.invOpen=0;HGM.invSel=null;hgIn.style.display='none'}}
/* leaving the match (dead, won, quit) must remove the button and panel from the menu screens */
function hgInvHideAll(){HGM.invOpen=0;hgIn.style.display='none';hgInB.style.display='none';hgDrag.style.display='none';hgDg=null}
setInterval(()=>{try{if(!(HGM.on&&HGM.map&&typeof state!=='undefined'&&state==='play')){if(hgInB.style.display!=='none'||hgIn.style.display!=='none')hgInvHideAll()}}catch(e){}},250);
{const _c=hgS2Clear;hgS2Clear=function(){_c.apply(this,arguments);try{hgInvHideAll()}catch(e){}}}

/* with the inventory open on a computer the mouse is free, so the main loop skips your movement: keep gravity going so you never hang in the air, and stand still */
{const _p=hgPost;hgPost=function(dt,me){_p(dt,me);try{if(HGM.on&&HGM.invOpen&&P.alive&&!TOUCH&&!(window.MP&&MP.on)&&document.pointerLockElement!==R.domElement&&HGM.ph==='play'&&!HGM.climb){P.vx=P.vz=0;P.vy=Math.min(P.vy||0,0)-22*dt;P.y+=P.vy*dt;const g=groundAt(P.x,P.z,Math.max(P.y,0)+.6,PR);if(P.y<=g){P.y=g;P.vy=0;P.ground=true}else P.ground=false}}catch(e){console.error('invfall',e)}}}
