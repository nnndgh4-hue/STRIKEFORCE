(()=>{const H=window.__hg,o={};
H.HGN.ws={readyState:1,send:s=>{},close(){}};H.HGN.started=0;H.HGN.pid=1;
H.hgOnlineMsg({t:'hg',a:'go',host:1,hn:'ME'},0);
o.mode=H.HGN.mode,o.on=H.HGM.on,o.net=H.HGM.net,o.view=H.HGM.view||0;
return JSON.stringify(o)})()
