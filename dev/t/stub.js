(function(){
const mk=()=>{const f=function(){};const h={get(t,k){if(k===Symbol.toPrimitive)return()=>0;if(k==='isMesh'||k==='isHemisphereLight')return false;if(k==='then')return undefined;if(k==='children'||k==='materials')return [];if(k==='x'||k==='y'||k==='z')return t['_'+k]||0;return t[k]||(t[k]=mk())},set(t,k,v){t[k]=v;return true},apply(){return mk()},construct(){return mk()},has(){return true}};return new Proxy(f,h)};
window.THREE=mk();
const T=window.THREE;T.REVISION='128';
})();
