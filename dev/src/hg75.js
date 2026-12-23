/* ===== CHAT B · MAPS: hg75 = building detail on every outside wall of the main maps (looks only, no collision):
   a darker stone base, a cornice under the roof edge, drainpipes, cables, wall air-con units, vents and lamps ===== */
const MNDET={neon:{base:'#3a3a40',corn:'#55565e',pipe:'#2c2e33',ac:.35,lamp:.25,cable:.5},frost:{base:'#8e98a4',corn:'#d6dde4',pipe:'#6a7480',ac:.2,lamp:.15,cable:.25},
 outpost:{base:'#8a7458',corn:'#cdbb98',pipe:'#5a5048',ac:.25,lamp:.12,cable:.3},arena:{base:'#6c6e70',corn:'#c8c8c4',pipe:'#4a4d52',ac:.4,lamp:.15,cable:.35},
 dock:{base:'#5a5c5e',corn:'#a8aaa8',pipe:'#3e4145',ac:.25,lamp:.2,cable:.4},metro:{base:'#5a4a3e',corn:'#c9c2b4',pipe:'#3a3632',ac:0,lamp:.1,cable:.15}};
function mnDetail(key){const D=MNDET[key];if(!D||MZ.dry)return;const R=MZ.rec.slice(),solid=r=>r[7]!=='g'&&r[7]!=='e';
 const vis=(x,y,z)=>{for(const r of R)if(solid(r)&&x>r[0]&&x<r[2]&&z>r[1]&&z<r[3]&&y>r[4]&&y<r[5])return true;return false};let n=0;
 for(const w of R){if(n>260)break;if(!solid(w)||w[5]-w[4]<2.4||w[4]>.15)continue;if(key==='metro'&&!(w[0]<-25||w[2]>25||w[1]<-15.3||w[3]>15.3))continue;/* mansion: only the outside of the house */const ax=w[2]-w[0]>=w[3]-w[1],len=ax?w[2]-w[0]:w[3]-w[1],th=ax?w[3]-w[1]:w[2]-w[0];if(len<2.5||th>8&&len<th)continue;const top=w[5];
  for(const sd of[1,-1]){/* only faces that look out onto open air */const f=ax?(sd>0?w[3]:w[1]):(sd>0?w[2]:w[0]);const mid=ax?(w[0]+w[2])/2:(w[1]+w[3])/2,probe=(u,y,o)=>ax?vis(u,y,f+sd*o):vis(f+sd*o,y,u);
   if(probe(mid,1.2,.15)||probe(mid,top-.3,.15))continue;n++;
   const strip=(a0,a1,o0,o1,y0,y1,m)=>{const A=Math.min(a0,a1),Bq=Math.max(a0,a1),O0=f+sd*o0,O1=f+sd*o1;if(ax)Bn(A,Math.min(O0,O1),Bq,Math.max(O0,O1),y0,y1,m);else Bn(Math.min(O0,O1),A,Math.max(O0,O1),Bq,y0,y1,m)};
   const a0=ax?w[0]:w[1],a1=ax?w[2]:w[3];
   /* stone base and cornice */strip(a0,a1,0,.05,0,.35,[D.base,'conc']);if(top>3)strip(a0-.04,a1+.04,0,.1,top-.22,top-.04,[D.corn,'conc']);
   /* drainpipe down one end, with brackets */if(len>4&&Math.random()<.7){const u=Math.random()<.5?a0+.25:a1-.25,o=.09;const x=ax?u:f+sd*o,z=ax?f+sd*o:u;Cy(x,z,.05,0,top-.1,[D.pipe,'metal'],{n:8,nc:1});for(let y=1;y<top-.3;y+=1.6)strip(u-.06,u+.06,0,.12,y,y+.05,[D.pipe,'metal'])}
   /* cables strung along the wall */if(len>5&&Math.random()<D.cable){const y=top-.5-Math.random()*.8;strip(a0+.3,a1-.3,.03,.05,y,y+.025,'#1a1a1c');if(Math.random()<.5)strip(a0+.6,a1-.8,.03,.05,y-.14,y-.12,'#1a1a1c')}
   /* air-con units and vents */const nAC=Math.floor(len/5);for(let i=0;i<nAC;i++){if(Math.random()>D.ac)continue;const u=a0+1+Math.random()*(len-2),y=1.9+Math.random()*Math.max(.2,top-3.2);if(y+.6>top-.3)continue;
     strip(u-.42,u+.42,0,.42,y,y+.55,['#c8c8c4','metal']);strip(u-.3,u+.3,.42,.44,y+.08,y+.47,'#2a2c30');strip(u-.05,u+.05,0,.06,y-.8,y,'#cfcfcf')}
   if(Math.random()<.35){const u=a0+.8+Math.random()*(len-1.6),y=.6+Math.random()*1.4;strip(u-.25,u+.25,0,.04,y,y+.3,['#7a7c80','grate'])}
   /* a wall lamp over the middle */if(Math.random()<D.lamp&&top>2.8){const u=a0+len*(.3+Math.random()*.4);strip(u-.04,u+.04,0,.3,2.55,2.6,'#2a2a2a');const x=ax?u:f+sd*.3,z=ax?f+sd*.3:u;Be(x-.12,z-.12,x+.12,z+.12,2.45,2.55,'#ffe7b0')}}}}
for(const k of Object.keys(MNDET)){const d=MD[k];if(!d)continue;const p0=d.pve;d.pve=function(){p0.apply(this,arguments);try{mnDetail(k)}catch(e){console.error('detail',e)}};
 if(d.pvp&&d.pvp.build){const b0=d.pvp.build;d.pvp.build=function(){b0.apply(this,arguments);try{mnDetail(k)}catch(e){console.error('detail',e)}}}}
