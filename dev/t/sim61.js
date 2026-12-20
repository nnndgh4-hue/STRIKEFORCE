async()=>{const H=__hg,o=[];try{H.hgLb.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;display:block';H.HGN.pid=1;
 try{H.hgLbUpd({pl:[{id:1,mp:'forest',n:'A'}],mv:{forest:3,quell:12}})}catch(e){o.push('lb err '+e.message)}
 const s=document.getElementById('hgmv');if(!s){o.push('no box');return o.join('\n')}const r=s.getBoundingClientRect();o.push('box '+Math.round(r.left)+'-'+Math.round(r.right)+' vw '+innerWidth);
 s.querySelectorAll('button').forEach(b=>{const q=b.getBoundingClientRect();o.push('btn '+Math.round(q.left)+'-'+Math.round(q.right)+' inside '+(q.left>=r.left-.5&&q.right<=r.right+.5))})
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
