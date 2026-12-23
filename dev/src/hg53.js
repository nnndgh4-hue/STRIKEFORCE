/* ===== Blender-made assets (hgblend.js): loaded on Medium/High only; Low keeps the built-in look ===== */
const HGBL={ld:null,tx:{}};const HGBLV=1;
function hgBlendLoad(cb){if(window.HGBLEND){cb&&cb();return}if(HGBL.ld){cb&&HGBL.ld.push(cb);return}HGBL.ld=cb?[cb]:[];const s=document.createElement('script');s.src='hgblend.js?v='+HGBLV;
 s.onload=()=>{const l=HGBL.ld;HGBL.ld=null;l.forEach(f=>{try{f()}catch(e){console.error('hgblend',e)}});try{hgBlendApply()}catch(e){console.error('hgblend apply',e)}};s.onerror=()=>{HGBL.ld=null};document.head.appendChild(s)}
function hgBlTex(k,srgb){if(HGBL.tx[k])return HGBL.tx[k];const src=window.HGBLEND&&HGBLEND.tx[k];if(!src)return null;const t=new THREE.TextureLoader().load(src);t.encoding=srgb?THREE.sRGBEncoding:THREE.LinearEncoding;t.anisotropy=8;t.wrapS=t.wrapT=THREE.RepeatWrapping;return HGBL.tx[k]=t}
/* the volcano's ground: dark basalt, ash streaks running down the slopes, rusty oxidised patches (shape unchanged, so lava paths stay the same) */
const HGVOLC=`{vec2 vd=vGP.xz-uVo.xy;float vr=length(vd)/uVo.z;float vk=1.-smoothstep(.8,1.04,vr+(nn(vGP.xz*.05)-.5)*.22);if(vk>.001){float an=atan(vd.y,vd.x);float st=nn(vec2(an*9.,vr*2.6))*.6+nn(vec2(an*27.,vr*7.))*.4;float lum=dot(diffuseColor.rgb,vec3(.333));
 vec3 bas=vec3(.11,.10,.095)*(.6+.8*nn(vGP.xz*.31))*(.6+.7*lum);vec3 ash=vec3(.27,.26,.25)*(.8+.3*nn(vGP.xz*.7));vec3 ox=vec3(.24,.12,.07)*(.7+.5*lum);
 vec3 c=mix(bas,ash,smoothstep(.56,.8,st)*(.3+.45*smoothstep(.55,.12,vr)));c=mix(c,ox,smoothstep(.66,.86,nn(vGP.xz*.07+2.))*.3*(1.-smoothstep(.2,.05,vr)));
 diffuseColor.rgb=mix(diffuseColor.rgb,c,vk);HB=mix(HB,.12+.1*st,vk);}}`;
/* the golden horn: hammered panels, riveted hoops, worn ridges and grime baked in Blender onto the horn's own surface */
function hgHornUp(){const h=HGWR.hornM;if(!h||h.userData.bl||!window.HGBLEND||!HGBLEND.tx.horn_col||!h.userData.horn)return;const{RN,SG,b1}=h.userData.horn,g=h.geometry,n=g.attributes.position.count,uv=new Float32Array(n*2),col=g.attributes.color;
 for(let v=0;v<n;v++){let i,j,nv;if(v<b1){i=Math.floor(v/(SG+1));j=v%(SG+1);nv=i/RN;col.setXYZ(v,1,1,1)}else{const q=v-b1;i=Math.floor(q/(SG+1));j=q%(SG+1);nv=(1-i/40*.75+.3)/1.3}uv[v*2]=j/SG;uv[v*2+1]=nv}
 g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('uv2',new THREE.BufferAttribute(uv,2));col.needsUpdate=true;
 const R=hgBlTex('horn_rma',0),m=new THREE.MeshStandardMaterial({map:hgBlTex('horn_col',1),normalMap:hgBlTex('horn_nrm',0),aoMap:R,roughnessMap:R,metalnessMap:R,roughness:1,metalness:1,vertexColors:true,side:THREE.DoubleSide,envMap:hgEnvTex(),envMapIntensity:1.25});
 m.normalScale.set(1.1,1.1);m.userData.lin=1;h.material=m;h.userData.bl=1}
function hgBlendApply(){if(!(HGM.on&&HGM.map)||!hgWorldOn())return;hgHornUp()}
{const _s=hgStart;hgStart=function(){const r=_s.apply(this,arguments);try{if(hgWorldOn()){if(window.HGBLEND)hgBlendApply();else hgBlendLoad()}}catch(e){console.error('hgblend',e)}return r}}
