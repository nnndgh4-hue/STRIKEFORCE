async()=>{const H=__hg,M=H.HGM,o=[];H.hgStart();M.ph='play';M.on=1;const b=M.bots.find(x=>!x.dead);b.enemy=null;b.rev=0;b.inv=['water'];b.wep=null;b.hp=480;
 const Q=['do you have water','do you have a sword','do you have food','are there 10 left','are there 23 left','are there more than 5 left','are there less than 3 left','is it night','is the volcano erupting','how are you','tell me a joke','whats your name','where is the cornucopia','are you scared','will you kill me','hello','thanks','is this a good place','can you help me','good luck','ok cool','blah blah','ally?','follow me'];
 for(const q of Q)o.push(q+' => '+H.hgReply(b,q));
 b.hp=90;o.push('low how: '+H.hgReply(b,'how are you'));for(let i=0;i<3;i++)o.push('beg: '+H.hgBeg());
 const seen=new Set();for(let i=0;i<400;i++){seen.add(H.hgReply(b,['are you tired','how are you','hello','is it safe','do you have water'][i%5]))}o.push('distinct over 400 asks: '+seen.size);
 return o.join('\n')}
