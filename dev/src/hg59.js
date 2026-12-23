/* ===== slide pose: other players really lie back and slide with one leg out (normal modes via skel(), Hunger Games via the joint rig) ===== */
{const _s=skel;skel=function(ph,mv,o){const p=_s.apply(this,arguments);const k=o&&o.sl>0.02?Math.min(1,o.sl):0;if(!k)return p;
 const V=(x,y,z)=>new THREE.Vector3(x,y,z),T=[V(0,.3,0),V(0,.56,-.32),V(0,.68,-.46),V(0,.82,-.6),V(-.2,.62,-.42),V(.2,.62,-.42),null,null,null,null,V(-.12,.3,0),V(.12,.3,0),V(-.12,.34,.46),V(.12,.52,.3),V(-.12,.4,.92),V(.12,.1,-.05)];
 const d=V(0,-.82,-.34);for(let i=0;i<16;i++){const t=T[i]||p[i].clone().add(d);p[i]=p[i].clone().lerp(t,k)}
 // the hands stay around the gun, in front of the body
 return p}}
{const _f=window.__noop}
const SLH={}; // Hunger Games joint rig: lean back, legs forward
function hgSlApply(b,k){if(!b.body||!b.lL)return;const m=k;b.body.position.y=.92-.55*m+(b.body.position.y-.92)*(1-m);b.body.rotation.x=-.95*m+b.body.rotation.x*(1-m);b.lL.rotation.x=-1.35*m+b.lL.rotation.x*(1-m);b.lR.rotation.x=-.55*m+b.lR.rotation.x*(1-m);if(b.lL.K)b.lL.K.rotation.x=.05*m;if(b.lR.K)b.lR.K.rotation.x=1.3*m;if(b.aL){b.aL.rotation.x=-.35*m+b.aL.rotation.x*(1-m);if(b.aL.E)b.aL.E.rotation.x=-.5*m}if(b.aR){b.aR.rotation.x=-.35*m+b.aR.rotation.x*(1-m);if(b.aR.E)b.aR.E.rotation.x=-.5*m}}
{const _v=hgViewBot;hgViewBot=function(b,dt,dd){_v.apply(this,arguments);try{const d=dd||(HGM.vs&&HGM.vs.b&&HGM.vs.b[b.slot]);b.slk=(b.slk||0)+(((d&&d[11])&&!b.dead?1:0)-(b.slk||0))*Math.min(1,dt*10);if(b.slk>.02&&!b.dead)hgSlApply(b,b.slk)}catch(e){}}}
