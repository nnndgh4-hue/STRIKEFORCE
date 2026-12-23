/* ===== CHAT B · MAPS: hg77 = sharper, weathered surfaces for the main maps (brick, panels, corrugated metal, grates, tiles, wood) ===== */
{const T=(kind,draw)=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let s=kind.length*4271+17;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};draw(g,r);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;MZPT[kind]=t};
 const blob=(g,x,y,R,c0)=>{const gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,c0);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)};
 const streaks=(g,r,n,c,a)=>{for(let i=0;i<n;i++){const x=r()*512,y=r()*300,h=40+r()*200,gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,`rgba(${c},${a})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x,y,1+r()*4,h)}};
 const speck=(g,r,n,a)=>{for(let i=0;i<n;i++){const l=r()<.5;g.fillStyle=`rgba(${l?255:0},${l?255:0},${l?255:0},${r()*a})`;g.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}};
 /* brick: varied bricks, recessed mortar, soot and damp at the bottom */
 T('brick',(g,r)=>{g.fillStyle='#8a8278';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=32)for(let x=(y/32)%2?-32:0;x<512;x+=64){const v=.75+r()*.35;g.fillStyle=`rgb(${210*v|0},${195*v|0},${185*v|0})`;g.fillRect(x+3,y+3,58,26);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+3,y+3,58,3);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x+3,y+26,58,3);
   for(let k=0;k<12;k++){g.fillStyle=`rgba(0,0,0,${r()*.15})`;g.fillRect(x+3+r()*55,y+3+r()*23,2+r()*4,1+r()*3)}if(r()<.06){g.fillStyle='rgba(60,50,40,.5)';g.fillRect(x+3+r()*30,y+3,8+r()*20,26)}}
  for(let i=0;i<20;i++)blob(g,r()*512,r()*512,30+r()*80,`rgba(40,35,30,${.06+r()*.1})`);streaks(g,r,25,'30,28,26',.18);speck(g,r,1800,.12)});
 /* wall panels: seams, rivets, scuffs and rust runs */
 T('panel',(g,r)=>{g.fillStyle='#dcdedf';g.fillRect(0,0,512,512);for(let i=0;i<30;i++)blob(g,r()*512,r()*512,20+r()*90,`rgba(${r()<.5?80:255},${r()<.5?80:255},${r()<.5?85:255},${.04+r()*.07})`);
  g.strokeStyle='rgba(40,42,46,.55)';g.lineWidth=3;g.strokeRect(1.5,1.5,509,509);g.beginPath();g.moveTo(256,0);g.lineTo(256,512);g.moveTo(0,256);g.lineTo(512,256);g.stroke();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.beginPath();g.moveTo(258,0);g.lineTo(258,512);g.moveTo(0,258);g.lineTo(512,258);g.stroke();
  for(const x of[14,242,270,498])for(const y of[14,242,270,498]){g.fillStyle='rgba(30,30,34,.55)';g.beginPath();g.arc(x,y,3.5,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.arc(x-1,y-1,1.3,0,6.283);g.fill()}
  streaks(g,r,14,'120,70,30',.22);for(let i=0;i<14;i++){g.strokeStyle=`rgba(40,40,40,${r()*.25})`;g.lineWidth=.6;g.beginPath();const x=r()*512,y=r()*512;g.moveTo(x,y);g.lineTo(x+r()*40-20,y+r()*10-5);g.stroke()}speck(g,r,1500,.08)});
 /* corrugated metal: ribs with highlights, dents and rust */
 T('metal',(g,r)=>{g.fillStyle='#c4c8cc';g.fillRect(0,0,512,512);for(let x=0;x<512;x+=16){const gr=g.createLinearGradient(x,0,x+16,0);gr.addColorStop(0,'rgba(0,0,0,.22)');gr.addColorStop(.45,'rgba(255,255,255,.28)');gr.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=gr;g.fillRect(x,0,16,512)}
  for(let i=0;i<18;i++)blob(g,r()*512,r()*512,15+r()*60,`rgba(${130+r()*40|0},${60+r()*30|0},20,${.15+r()*.2})`);streaks(g,r,30,'110,60,25',.25);for(let i=0;i<8;i++)blob(g,r()*512,r()*512,10+r()*25,'rgba(0,0,0,.18)');speck(g,r,1500,.1)});
 /* grate: diamond plate / mesh with dirt in the holes */
 T('grate',(g,r)=>{g.fillStyle='#9aa0a6';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=24)for(let x=(y/24)%2?12:0;x<512;x+=24){g.save();g.translate(x+12,y+12);g.rotate(.6);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-7,-2,14,4);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-7,2,14,2);g.restore()}
  for(let i=0;i<25;i++)blob(g,r()*512,r()*512,20+r()*70,`rgba(50,40,30,${.08+r()*.12})`);speck(g,r,2000,.12)});
 /* tiles: glazed squares, dirty grout, cracked and missing ones */
 T('tile',(g,r)=>{g.fillStyle='#8f9090';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=64)for(let x=0;x<512;x+=64){const v=.88+r()*.12;g.fillStyle=`rgb(${226*v|0},${228*v|0},${222*v|0})`;g.fillRect(x+3,y+3,58,58);const gr=g.createLinearGradient(x,y,x+64,y+64);gr.addColorStop(0,'rgba(255,255,255,.18)');gr.addColorStop(1,'rgba(0,0,0,.06)');g.fillStyle=gr;g.fillRect(x+3,y+3,58,58);
   if(r()<.07){g.strokeStyle='rgba(40,40,40,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x+3+r()*58,y+3);g.lineTo(x+3+r()*58,y+61);g.stroke()}if(r()<.025){g.fillStyle='#6a665e';g.fillRect(x+3,y+3,58,58)}}
  for(let i=0;i<14;i++)blob(g,r()*512,r()*512,30+r()*80,`rgba(60,55,40,${.05+r()*.08})`);speck(g,r,900,.08)});
 /* wood planks (crates, decks) */
 T('wood',(g,r)=>{g.fillStyle='#c9b493';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=64){const v=.82+r()*.3;g.fillStyle=`rgb(${200*v|0},${175*v|0},${135*v|0})`;g.fillRect(0,y+2,512,60);for(let k=0;k<60;k++){g.strokeStyle=`rgba(90,60,30,${.05+r()*.12})`;g.lineWidth=1;g.beginPath();const yy=y+2+r()*60;g.moveTo(0,yy);g.bezierCurveTo(170,yy+r()*6-3,340,yy+r()*6-3,512,yy+r()*6-3);g.stroke()}
   g.fillStyle='rgba(40,25,10,.55)';g.fillRect(0,y,512,2);for(const x of[40,472]){g.fillStyle='rgba(40,40,40,.6)';g.beginPath();g.arc(x,y+16,3,0,6.283);g.arc(x,y+48,3,0,6.283);g.fill()}}speck(g,r,1500,.1)});
}
