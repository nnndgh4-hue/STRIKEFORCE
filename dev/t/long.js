async()=>{const H=__hg,M=H.HGM,out={};const Q=window.__q;H.S.gfx='med';H.applyGfx();await new Promise(r=>H.hgRealLoad(r));for(let i=0;i<200&&!H.HGWR.ok;i++)await new Promise(r=>setTimeout(r,50));
const er=[];const ce=console.error;console.error=(...a)=>{const s=a.map(x=>x&&x.stack||x).join(' ');if(er.length<6&&!er.includes(s.slice(0,300)))er.push(s.slice(0,300))};
H.R.render=()=>{try{H.hgFrame()}catch(e){console.error('frame',e)}};
if(Q){H.hgPickMap&&0;M.mapSel='quell'}else M.mapSel='forest';let t=performance.now();const st=t;H.hgStart();out.startMs=Math.round(performance.now()-t);out.q=M.q;out.bots=M.bots.length;out.real=M.bots.filter(b=>b.rl).length;
let now=performance.now();const pn=performance.now.bind(performance);performance.now=()=>now;let n=0,ms=0,mx=0,heal=0,alive=[];
for(let i=0;i<9000;i++){now+=33;const a=pn();__step(now);const d=pn()-a;ms+=d;mx=Math.max(mx,d);n++;heal=Math.max(heal,M.bots.filter(b=>b.healT>0).length);if(i%1500==0)alive.push(M.ph+':'+M.bots.filter(b=>!b.dead).length);if(i%300==0)await new Promise(r=>setTimeout(r,0));if(pn()-st>200000)break}
out.alive=alive.join(' ');out.frames=n;out.msPerFrame=(ms/n).toFixed(2);out.maxMs=Math.round(mx);out.healSeen=heal;out.nan=M.bots.filter(b=>!isFinite(b.x+b.y+b.z+b.aL.rotation.x)).length;out.errs=er.join('\n');out.tiles=H.HGGR.tiles.filter(t=>t.k).length;return out}
