/* ===== name tags, and the host leaving does not end the match ===== */
const HGNT={};
function hgNameTex(name,human){const key=name+(human?'1':'0');if(HGNT[key])return HGNT[key];const c=document.createElement('canvas');c.width=256;c.height=48;const g=c.getContext('2d');g.font='800 26px Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.strokeStyle='rgba(0,0,0,.9)';g.lineJoin='round';g.strokeText(name,128,25);g.fillStyle=human?'#ffd86a':'#ffffff';g.fillText(name,128,25);const t=new THREE.CanvasTexture(c);return HGNT[key]=t}
function hgNameTag(b){const hu=!!b.human||b.kind==='human',key=b.name+(hu?'1':'0');if(b.nt&&b.ntk===key)return b.nt;if(b.nt){try{b.g.remove(b.nt)}catch(e){}}
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:hgNameTex(b.name,hu),transparent:true,depthWrite:false}));sp.scale.set(1.55,.29,1);sp.position.y=2.25;sp.renderOrder=30;b.g.add(sp);b.nt=sp;b.ntk=key;return sp}
{const _o=hgBotUpd;hgBotUpd=function(b,dt){_o(b,dt);try{if(!b.name)return;const sp=hgNameTag(b),d=Math.hypot(b.x-cam.position.x,b.z-cam.position.z);sp.visible=!b.dead&&d<60&&!(HGM.spec&&HGM.spec.on&&HGM.spec.b===b)}catch(e){}}}
function hgBecomeHost(m){const old=m.old,oldSlot=(HGN.sl||{})[old],inv={};for(const k in (HGN.sl||{}))if(+k!==old)inv[HGN.sl[k]]=+k;
 HGN.mode='host';HGM.guest=0;HGM.vs=null;HGN.pt=0;
 for(const b of HGM.bots){if(b.slot===oldSlot){hgPuppetDie(b);continue}
  if(inv[b.slot]&&inv[b.slot]!==HGN.pid){b.human=inv[b.slot];continue}
  b.human=0;if(b.kind==='human')b.kind='survivor';b.st='go';b.goal=null;b.idle=0;b.sp=0;if(b.wep&&HGIT[b.wep]&&HGIT[b.wep].t==='bow'&&!(b.arrows>0))b.arrows=6}
 HGN.uid=Math.max(0,...HGM.gi.map(r=>r.uid|0))+1000;HGM.z5=HGM.z3=0;
 toast('THE HOST LEFT — YOU NOW RUN THE ARENA');hgChatLog('','THE HOST LEFT: THE GAMES CONTINUE',1)}
