/* automatic map test (any main map): walk flood-fill, stuck spots, floating pieces, bullets over low cover. usage: set window.MT='metro' (or arena, dock, neon, frost, outpost, add _p for small maps) */
const key=window.MT||'metro',base=key.replace(/_p$/,''),d=H.MD[base];H.SV.map=key;H.setMap(key);H.mzLight(base);
const cols=H.cols,R=.35,step=.5,HX=(key.endsWith('_p')?d.pvp.hx:(H.MZ.phx||49))-.6,HZ=(key.endsWith('_p')?d.pvp.hz:(H.MZ.phz||49))-.6;
const blocked=(x,z,f)=>{for(const c of cols)if(x+R>c.a&&x-R<c.b&&z+R>c.c&&z-R<c.d&&c.hi>f+.5&&c.lo<f+1.7)return true;return false};
const gAt=(x,z,f)=>{let g=0;for(const c of cols)if(x+R>c.a&&x-R<c.b&&z+R>c.c&&z-R<c.d&&c.hi<=f+.55&&c.hi>g)g=c.hi;return g};
/* walk: flood fill from spawn points */
const starts=(key.endsWith('_p')?d.pvp.sp:(d.zones||[[0,0]])).map(p=>[p[0],p[1]]);const seen=new Map(),q=[];const K=(x,z,f)=>Math.round(x/step)+','+Math.round(z/step)+','+Math.round(f*2);
starts.forEach(([x,z])=>{const f=gAt(x,z,0);if(!blocked(x,z,f)){q.push([x,z,f]);seen.set(K(x,z,f),1)}});
let n=0;while(q.length&&n<400000){n++;const[x,z,f]=q.shift();for(const[dx,dz]of[[step,0],[-step,0],[0,step],[0,-step]]){const nx=x+dx,nz=z+dz;if(Math.abs(nx)>HX||Math.abs(nz)>HZ)continue;
 /* walking: step up at most .55, check the body fits; also allow a jump of 1.2 */let nf=gAt(nx,nz,f);if(blocked(nx,nz,nf)){const jf=gAt(nx,nz,f+.65);if(jf>f+.55&&!blocked(nx,nz,jf)&&!blocked(x,z,f+.7))nf=jf;else continue}
 const k=K(nx,nz,nf);if(seen.has(k))continue;seen.set(k,1);q.push([nx,nz,nf])}}
const lv={};for(const k of seen.keys()){const f=+k.split(',')[2]/2;const b=f<1.8?'ground':f<5?'upper':'roof';lv[b]=(lv[b]||0)+1}
out.walk=JSON.stringify(lv);out.high=JSON.stringify([...seen.keys()].filter(k=>+k.split(",")[2]/2>=5).slice(0,8));
/* ground cells you can stand on but never reach (sealed pockets) */
const pockets=[];for(let x=-HX;x<=HX;x+=1)for(let z=-HZ;z<=HZ;z+=1){const f=gAt(x,z,0);if(f>0.6||blocked(x,z,f))continue;let ok=false;for(const fk of[f]){if(seen.has(K(x,z,fk)))ok=true}if(!ok){/* near a reached cell? */let near=false;for(const[a,b]of[[step,0],[-step,0],[0,step],[0,-step]])if(seen.has(K(x+a,z+b,f)))near=true;if(!near)pockets.push([x,z])}}
out.unreached=pockets.length+' '+JSON.stringify(pockets.slice(0,12));
/* stuck spots: reachable cells with no way out but back the same way */
/* floating: solid pieces with nothing under them */
const RC=H.MZ.rec||[];const fl=[];for(const c of cols){if(c.lo<.06)continue;let sup=false;for(const e of cols){if(e===c)continue;if(e.a<c.b+.08&&e.b>c.a-.08&&e.c<c.d+.08&&e.d>c.c-.08&&e.lo<=c.lo+.02&&e.hi>=c.lo-.07){sup=true;break}}if(!sup)for(const r of RC){if(r[0]<c.b+.08&&r[2]>c.a-.08&&r[1]<c.d+.08&&r[3]>c.c-.08&&r[4]<=c.lo+.02&&r[5]>=c.lo-.07){sup=true;break}}if(!sup)fl.push([+((c.a+c.b)/2).toFixed(1),+c.lo.toFixed(2),+((c.c+c.d)/2).toFixed(1)])}
out.floating=fl.length+' '+JSON.stringify(fl.slice(0,15));
const rec=H.MZ.rec||[];const vf=[];for(const r of rec){if(r[4]<.06)continue;let sup=false;for(const e of rec){if(e===r)continue;if(e[0]<r[2]+.1&&e[2]>r[0]-.1&&e[1]<r[3]+.1&&e[3]>r[1]-.1&&e[4]<=r[4]+.02&&e[5]>=r[4]-.08){sup=true;break}}if(!sup)vf.push([+((r[0]+r[2])/2).toFixed(1),+r[4].toFixed(2),+((r[1]+r[3])/2).toFixed(1),r[7]])}
out.floatingLooks=vf.length+' '+JSON.stringify(vf.slice(0,15));
/* bullets: a shot just over every low solid piece must pass (no invisible walls above cover) */
const rc=new THREE.Raycaster(),bad=[];let tested=0;for(const c of cols){if(c.hi>1.25||c.hi<.3||c.lo>.05)continue;if(c.b-c.a>6||c.d-c.c>6)continue;tested++;const y=c.hi+.12,cz=(c.c+c.d)/2;rc.set(new THREE.Vector3(c.a-1.5,y,cz),new THREE.Vector3(1,0,0));rc.far=c.b-c.a+3;
 const h=rc.intersectObjects(H.solids,false).filter(i=>i.object!==H.ground&&i.point.x>c.a+.05&&i.point.x<c.b-.05);if(h.length){const o=h[0].object.position;bad.push([+((c.a+c.b)/2).toFixed(1),+c.hi.toFixed(2),+cz.toFixed(1)])}}
out.overCover=tested+' tested, '+bad.length+' blocked '+JSON.stringify(bad.slice(0,10));
out.cols=cols.length;
