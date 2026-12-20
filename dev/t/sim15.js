(()=>{const H=window.__hg,o={};
const sent=[];H.HGN.ws={readyState:1,send:s=>sent.push(s),close(){}};
H.HGN.started=0;H.HGN.pid=2;
H.hgOnlineMsg({t:'w',id:2},0);
H.hgOnlineMsg({t:'hg',a:'lobby',pl:[{id:1,n:'AAA',v:1},{id:2,n:'BBB',v:0}],v:1,need:1},0);
const lb=document.getElementById('hglb');o.lobby=lb.style.display+'|'+lb.innerText.replace(/\s+/g,' ').slice(0,200);
document.getElementById('hglv').click();o.sent=sent.slice();
// viewer path
H.hgOnlineMsg({t:'hg',a:'go',host:1,hn:'AAA'},0);
o.view=H.HGM.view,o.mode=H.HGN.mode,o.lbHidden=document.getElementById('hglb').style.display,o.spec=!!(H.HGM.spec&&H.HGM.spec.on),o.bots=H.HGM.bots.length;
H.hgOnlineMsg({t:'hg',a:'st',s:{l:20,c:100,d:1,ze:150,ph:'play',o:0,b:[],me:[0,0,0,0,500,100,100,0,'',0,0]}},0);o.vs=!!H.HGM.vs;
return JSON.stringify(o)})()
