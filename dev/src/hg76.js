/* ===== screen look: black lens corners + heavy dark edges + warm glow, like the reference photo. Always drawn on normal maps (the Hunger Games and menus keep a clean picture) ===== */
const SZLN={el:null,k:0};
function szlnMake(){if(SZLN.el)return;const el=document.createElement('div');el.id='szln';el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity .35s';
 el.innerHTML='<div style="position:absolute;inset:0;background:radial-gradient(ellipse 100% 100% at 50% 50%,rgba(0,0,0,0) 26%,rgba(0,0,0,.3) 46%,rgba(0,0,0,.7) 60%,rgba(0,0,0,.94) 70%,#000 78%)"></div>'+
 '<div style="position:absolute;inset:0;background:radial-gradient(circle farthest-corner at 50% 50%,rgba(0,0,0,0) 70%,rgba(0,0,0,.9) 90%,#000 100%)"></div>'+
 '<div style="position:absolute;inset:0;background:linear-gradient(rgba(255,170,90,.045),rgba(40,70,120,.07));mix-blend-mode:soft-light"></div>'+
 '<div style="position:absolute;inset:0;box-shadow:inset 0 0 9vmin 1vmin rgba(0,0,0,.55)"></div>';document.body.appendChild(el);SZLN.el=el}
function szlnWant(){try{if(state!=='play'||HGM.on||(window.MAN&&MAN.on))return false;if(typeof mnbcOn==='function'&&mnbcOn())return false;return true}catch(e){return false}}
{const _m=mfUpd;mfUpd=function(){_m();try{const w=szlnWant();if(w){szlnMake();if(SZLN.el.style.opacity!=='1')SZLN.el.style.opacity=1}else if(SZLN.el&&SZLN.el.style.opacity!=='0')SZLN.el.style.opacity=0}catch(e){}}}
