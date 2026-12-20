async()=>{const H=__hg,M=H.HGM,o=[];try{M.mapSel='forest';H.hgStart();M.ph='play';M.on=1;const b=M.bots.find(x=>!x.dead&&!x.human);
 b.yaw=1.0;const Hx=-Math.sin(b.yaw),Hz=-Math.cos(b.yaw);
 H.hgCAdd(b.x+Hx*1.3,b.z+Hz*1.3,.6);
 H.hgFallPick(b);const A=b.fyT==null?b.yaw:b.fyT;const hx=-Math.sin(A),hz=-Math.cos(A);let free=1;for(const d of[.45,.85,1.25,1.65,2.0])if(H.hgHit&&0)free=0;
 o.push('wall behind: fyT '+(b.fyT==null?'none':b.fyT.toFixed(2))+' (yaw 1.00) head dir '+hx.toFixed(2)+','+hz.toFixed(2)+' orig '+Hx.toFixed(2)+','+Hz.toFixed(2));
 const b2=M.bots.filter(x=>!x.dead&&!x.human)[1];b2.yaw=2;H.hgFallPick(b2);o.push('open ground: fyT '+b2.fyT);
 // wall on 3 sides: should pick the free one
 const b3=M.bots.filter(x=>!x.dead&&!x.human)[2];b3.yaw=0;for(const a of[0,1.57,3.14]){const hx3=-Math.sin(a),hz3=-Math.cos(a);H.hgCAdd(b3.x+hx3*1.3,b3.z+hz3*1.3,.7)}H.hgFallPick(b3);const A3=b3.fyT==null?b3.yaw:b3.fyT;o.push('3 sides blocked -> head angle '+A3.toFixed(2));
 H.hgBlood(b.x,b.y+.6,b.z,1,0,40,true);o.push('death blood with wall splat ok');
 }catch(e){o.push('ERR '+e.stack.split('\n').slice(0,3).join(' | '))}return o.join('\n')}
