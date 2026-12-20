async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;
 const sp=[];Object.defineProperty(window,'speechSynthesis',{value:{speak:u=>sp.push(u),cancel(){},getVoices:()=>[{lang:'en-US',name:'a'},{lang:'en-GB',name:'b'}]},configurable:true});window.SpeechSynthesisUtterance=function(t){this.text=t};
 const b=M.bots.find(x=>!x.human&&!x.dead);const cx=H.P.x;
 for(const d of [2,20,40,50]){sp.length=0;H.HGVO.act=0;b.x=H.P.x+d;b.z=H.P.z;H.hgVoSpeak(b,'hello');o.push('d'+d+': '+(sp[0]?sp[0].volume.toFixed(2)+' p'+sp[0].pitch.toFixed(2)+' r'+sp[0].rate.toFixed(2):'silent'))}
 H.HGVO.act=0;sp.length=0;b.x=H.P.x+3;H.hgVoSpeak(b,'a');H.hgVoSpeak(b,'b');H.hgVoSpeak(b,'c');o.push('max2: '+sp.length);
 H.HGVO.on=false;H.HGVO.act=0;sp.length=0;H.hgVoSpeak(b,'x');o.push('off: '+sp.length);H.HGVO.on=true;
 b.human=true;H.HGVO.act=0;H.hgVoSpeak(b,'x');o.push('player: '+sp.length);b.human=false;
 H.hgChatLog('BOB','hi',0,1);const l=document.getElementById('hgc').lastChild;o.push('chat: '+l.firstChild.tagName+' '+l.firstChild.style.color+' '+l.textContent);
}catch(e){o.push('ERR '+e.stack)}return o.join('\n')}
