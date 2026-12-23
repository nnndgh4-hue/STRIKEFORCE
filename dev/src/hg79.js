/* ===== CHAT B · MAPS: hg74 = maps built before the map modules loaded (the menu background) are rebuilt so they get every map update ===== */
try{const was=typeof curMap!=='undefined'?curMap:null;let any=false;
 for(const k of Object.keys(MAPS)){if(!MD[mzBase(k)])continue;const m=MAPS[k];if(!m||!m.o)continue;m.o.forEach(o=>{sc.remove(o);try{o.geometry&&o.geometry.dispose()}catch(e){}});delete m.o;delete m.gm;any=true}
 if(any&&was&&MD[mzBase(was)]){curMap='none';setMap(was)}}catch(e){console.error('map rebuild',e)}
