/* ===== bigger bot conversation: smart answers, small talk, begging ===== */
const HGBEGW=['SISTER','LITTLE BROTHER','MOM','DAD','DAUGHTER','SON','GRANDMA','BEST FRIEND','WIFE','HUSBAND','LITTLE SISTER','BABY BROTHER','GRANDPA','FAMILY'];
function hgBeg(){const w=pick(HGBEGW);return pick(['PLEASE, I NEED TO WIN FOR MY '+w+'!','PLS... MY '+w+' IS WATCHING!','I HAVE A FAMILY, PLEASE!','MY '+w+' NEEDS ME TO COME HOME!','PLEASE, I PROMISED MY '+w+'...','DON\'T DO THIS! I HAVE A '+w+'!','PLSSS, I CAN\'T LEAVE MY '+w+' ALONE!','I JUST WANT TO SEE MY '+w+' AGAIN...','SPARE ME. MY '+w+' NEEDS ME!','TELL MY '+w+' I LOVE THEM...','PLEASE STOP, I HAVE A '+w+' BACK HOME!','I CAN\'T DIE HERE, MY '+w+' IS COUNTING ON ME!','PLS PLS PLS, I\'LL DO ANYTHING!','I\'M BEGGING YOU, LET ME LIVE!'])}
try{HGLINES.hurt.push('NOOOO!','AHHHH!','THAT HURTS!','NOT AGAIN!','AAARGH!','MY LEG!','OH NO, OH NO!');HGLINES.low.push('PLEASE... HELP...','I CAN\'T FEEL MY ARM...','NO... NOT LIKE THIS...')}catch(e){}
{const _s=hgBotSay;hgBotSay=function(b,kind,txt,force){try{if(!txt&&b&&(kind==='hurt'||kind==='low')&&b.hp<(kind==='low'?500:140)&&Math.random()<(kind==='low'?.5:.35))txt=hgBeg()}catch(e){}return _s(b,kind,txt,force)}}
const HGNUM={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50};
const hgYes=['YES.','YEAH.','YEP.','YES, I THINK SO.','DEFINITELY.','YES. TRUST ME.','I\'D SAY YES.','ABSOLUTELY.','YES, TRIBUTE.','SURE.','YES, FOR NOW.','YUP.'],
 hgNo=['NO.','NOPE.','NOT AT ALL.','NO, SORRY.','I DON\'T THINK SO.','NO CHANCE.','NEGATIVE.','NOT THAT I KNOW OF.','NO, TRIBUTE.','NAH.','DON\'T COUNT ON IT.','NEVER.'],
 hgMaybe=['MAYBE.','I\'M NOT SURE.','COULD BE.','HARD TO SAY.','PERHAPS.','I HONESTLY DON\'T KNOW.','50/50.','MAYBE... DON\'T QUOTE ME.','NO IDEA, TO BE HONEST.','ASK ME AGAIN LATER.','MAYBE. THE ARENA SURPRISES YOU.','I CAN\'T BE SURE.'];
const hgGoodHP=['FINE, REALLY.','REALLY WELL, ACTUALLY!','CAN\'T COMPLAIN.','GREAT. STILL BREATHING.','FEELING STRONG.','NEVER BETTER.','GOOD! READY FOR ANYTHING.','DOING WELL. YOU?'],
 hgOkHP=['I\'VE BEEN BETTER.','SURVIVING.','HURTING, BUT FINE.','NOT BAD, NOT GOOD.','OKAY. JUST OKAY.','TIRED, BUT ALIVE.'],
 hgBadHP=['BAD... REALLY BAD.','I\'M BLEEDING. SO, NOT GREAT.','HANGING ON BY A THREAD.','PLEASE... I NEED HEALING.','NOT GOOD AT ALL.'],
 hgJokeHow=['AMAZING. SUNSHINE, FRESH AIR, MURDER.','FIVE STARS, WOULD NOT RECOMMEND THIS ARENA.','ASK ME AFTER BREAKFAST. IF I GET ONE.','GREAT! THE CANNON IS BEAUTIFUL TODAY.','LIVING MY BEST LIFE. FOR NOW.','TERRIFIC. ONLY MOSTLY DOOMED.','I\'D BE BETTER WITHOUT THE VOLCANO.','ON A SCALE OF ONE TO ARENA... ARENA.','SO GOOD I MIGHT DIE OF IT.','FABULOUS. DO I LOOK LIKE A VICTOR?'];
const hgJokes=['WHY DID THE TRIBUTE CROSS THE ARENA? TO GET TO THE OTHER SIDE... OF THE CORNUCOPIA.','I TRIED TO MAKE AN ALLIANCE. IT WAS A GREAT DEAL, UNTIL IT WASN\'T.','WHAT\'S A TRIBUTE\'S FAVOURITE MUSIC? ANYTHING WITH A CANNON.','I\'M SO FAST I OUTRAN MY OWN SHADOW. IT\'S STILL BEHIND ME.','WHY DON\'T BERRIES MAKE FRIENDS? THEY\'RE ALWAYS A BIT POISONOUS.','I WOULD TELL YOU A JOKE ABOUT THE VOLCANO, BUT IT MIGHT ERUPT.','WHAT DO YOU CALL A SLEEPING TRIBUTE? A SOFT TARGET.','I FOUGHT A BUSH. THE BUSH WON.','MY HEALTH BAR AND MY HOPES HAVE SOMETHING IN COMMON.','I\'M NOT LOST. I\'M SCOUTING THE WRONG PART OF THE ARENA.','MY BEST WEAPON IS MY CHARM. IT\'S NOT WORKING.','I ASKED THE ZONE FOR SPACE. IT LAUGHED AND CLOSED IN.'];
const hgGreet={brave:['HELLO, TRIBUTE. STAND TALL.','HEY. READY FOR WHAT\'S COMING?','GREETINGS. KEEP YOUR GUARD UP.','HELLO! GOOD TO MEET A FIGHTER.'],coward:['H-HELLO... DON\'T HURT ME.','OH! HI... PLEASE BE NICE.','HELLO... KEEP YOUR VOICE DOWN.','HI... ARE YOU FRIENDLY?'],cocky:['WELL, HELLO. YOU\'RE TALKING TO THE FUTURE VICTOR.','HEY. TAKE A GOOD LOOK AT THE WINNER.','HELLO, CHALLENGER.','YO. YOU\'RE LUCKY I\'M IN A GOOD MOOD.'],kind:['HELLO, FRIEND! STAY SAFE.','HI! ARE YOU HURT? CAN I HELP?','HELLO! WE\'RE ALL SCARED HERE.','HEY! GOOD TO SEE A FRIENDLY FACE.'],cold:['HELLO. STATE YOUR BUSINESS.','HEY. MAKE IT QUICK.','GREETINGS. I\'M WATCHING YOU.','HELLO. DON\'T WASTE MY TIME.'],joker:['HELLO! I\'M HERE ALL GAME! BECAUSE I\'M STUCK HERE!','HEY HEY! NICE ARENA, HUH?','HOWDY! BRING SNACKS?','HELLO THERE! TRIBUTE OF THE MONTH?']};
const hgFallB=['I SEE.','INTERESTING.','KEEP TALKING.','NOTED.','HMM. MAYBE.','I\'LL THINK ABOUT IT.','GO ON.','THAT\'S FAIR.','YEAH, I HEAR YOU.','OKAY, THEN.','WHATEVER YOU SAY, TRIBUTE.','IF YOU SAY SO.','SOUNDS RIGHT.','I\'M LISTENING.','TELL ME MORE.','DON\'T GET LOUD, THEY\'LL HEAR US.','THE ARENA CHANGES EVERYONE.','WATCH THE SKY AT NIGHT.','STAY ALERT OUT HERE.','EVERY SECOND COUNTS.','I\'M TRYING TO SURVIVE, TOO.','HA. OKAY.','WE ALL WANT TO GO HOME.','IT\'S A STRANGE PLACE TO CHAT.','SAVE YOUR ENERGY.'];
const hgLaugh=['HAHA.','HA! GOOD ONE.','LOL, OKAY.','THAT MADE ME SMILE.','HEH.'];
function hgNumOf(t){const m=t.match(/\b(\d{1,2})\b/);if(m)return +m[1];const w=t.match(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty)\b/);return w?HGNUM[w[1]]:null}
function hgHasIt(b,t){const inv=b.inv||[];const has=id=>inv.indexOf(id)>=0;let found=null,w=null;
 if(/(water|drink|bottle|canteen)/.test(t)){found=has('water');w='WATER'}
 else if(/(food|bread|apple|berr|snack|eat)/.test(t)){found=has('bread')||has('apple')||inv.some(x=>/berr|bread|apple|meat|food/.test(x));w='FOOD'}
 else if(/(medkit|bandage|heal|first aid|medicine)/.test(t)){found=has('medkit')||has('survkit');w='HEALING'}
 else if(/(shield)/.test(t)){found=!!b.shield;w='SHIELD'}
 else if(/(bow|arrow)/.test(t)){found=b.wep==='bow';w='BOW'}
 else if(/(weapon|sword|axe|spear|knife|hammer|trident|armed|gun)/.test(t)){found=!!b.wep;w=b.wep&&HGIT[b.wep]?HGIT[b.wep].n:'WEAPON'}
 else if(/(backpack|bag)/.test(t)){found=has('backpack');w='BACKPACK'}
 if(found===null)return null;
 return found?pick(['YES, I HAVE '+w+'. BUT IT\'S MINE.','YES. WHAT\'S IT WORTH TO YOU?','I DO, AND I\'M KEEPING IT.','YES. I\'LL SHARE... MAYBE.','YEP, I\'VE GOT '+w+'.','YES. DON\'T GET ANY IDEAS.']):pick(['NO, I\'M EMPTY.','NOT A THING.','NOPE. I\'M LOOKING TOO.','NO. I WISH I DID.','NO '+w+' HERE.','NOT RIGHT NOW.'])}
function hgSmart(b,t){const k=b.kind,per=b.pers||'brave';
 /* items I carry */
 if(/\b(do you|you got|got any|have you|you have|d'you|any spare)\b/.test(t)){const r=hgHasIt(b,t);if(r)return r}
 /* how many are left */
 if(/(left|remain|alive|still|more|fewer|less|many|only|few)/.test(t)){const n=hgNumOf(t);if(n!=null&&/(left|remain|alive|still|tribute|player|people|only|more|fewer|less|over|under)/.test(t)){const L=hgLeft(),big=L>8,est=big?Math.max(2,L+((Math.random()*3)|0)-1):L;
   const more=/(more than|over|at least|above|greater|bigger|higher)/.test(t),less=/(less than|fewer|under|below|at most|lower)/.test(t);let v;
   if(more)v=L>n+1?'Y':L===n+1?'M':'N';else if(less)v=L<n-1?'Y':L===n-1?'M':'N';else{const d=Math.abs(L-n);v=d===0?(big&&Math.random()<.3?'M':'Y'):d<=2?'M':'N'}
   if(v==='Y')return pick(hgYes);if(v==='N')return pick(hgNo)+(Math.random()<.4?' MORE LIKE '+est+'.':'');return pick(hgMaybe)+(Math.random()<.6?' I COUNT ABOUT '+est+'.':'')}}
 /* world state */
 if(/(is it|is this).*(night|dark|day|light|morning|evening)/.test(t)||/(night|dark)\?/.test(t)){const night=HGM.k<.5,asksNight=/(night|dark|evening)/.test(t);return(night===asksNight?pick(hgYes):pick(hgNo))+(night?' IT\'S NIGHT.':' IT\'S DAY.')}
 if(/(volcano|erupt|lava)/.test(t)&&/\?|is |will |does |can /.test(t)){if(HGM.vol&&HGM.vol.on)return pick(['YES! RUN FROM IT!','IT\'S ERUPTING — GET AWAY!','YES, THE WHOLE SKY IS BURNING!']);return HGM.q?pick(['NOT YET. DON\'T TEMPT IT.','NO, BUT IT\'S RUMBLING.','IT\'S QUIET... FOR NOW.']):pick(['WHAT VOLCANO?','THERE\'S NO VOLCANO HERE.'])}
 if(/(zone|wall|force ?field|storm|closing|shrink)/.test(t)&&/\?|is |will |does |when /.test(t)){const closing=HGM.ze>HGM.zt+1;return closing?pick(['YES, IT\'S CLOSING IN.','THE WALL IS MOVING. GO TO THE CENTRE.','YES — HURRY.']):pick(['NOT RIGHT NOW.','IT\'S QUIET, BUT IT WILL CLOSE AGAIN.','NO, BUT DON\'T GET COMFORTABLE.'])}
 /* how are you */
 if(/(how are you|how r u|how are u|hows it going|how's it going|how is it going|you ok|you okay|you good|are you ok|are u ok|how do you feel|how you doing|how are things|what.s up|whats up|wassup|sup\b)/.test(t)){const hp=b.hp||500,pool=hp>380?hgGoodHP:hp>200?hgOkHP:hgBadHP;if(hp<=200&&Math.random()<.5)return hgBeg();return Math.random()<.3?pick(hgJokeHow):pick(pool)}
 /* joke */
 if(/(joke|funny|make me laugh)/.test(t))return pick(hgJokes);
 /* name, district */
 if(/(your name|who are you|who r u|whats your name|what's your name|what is your name|call you)/.test(t))return pick(['I\'M '+b.name+'.','THEY CALL ME '+b.name+'.','NAME\'S '+b.name+', DISTRICT '+b.dist+'.','I\'M '+b.name+' FROM DISTRICT '+b.dist+'.']);
 if(/(district|where are you from|where r u from|where you from|home)/.test(t))return pick(['DISTRICT '+b.dist+'. I MISS IT.','I\'M FROM DISTRICT '+b.dist+'.','DISTRICT '+b.dist+' — AND I\'M GOING BACK.','DISTRICT '+b.dist+'. YOU?']);
 /* feelings and family */
 if(/(scared|afraid|nervous|fear|brave)/.test(t))return per==='brave'||per==='cocky'?pick(['SCARED? NOT ME.','FEAR IS FOR THE LOSERS.','I\'VE GOT NOTHING TO FEAR.']):per==='coward'?pick(['TERRIFIED. YOU?','YES. SO SCARED.','MY HANDS WON\'T STOP SHAKING.']):pick(['A LITTLE. EVERYONE IS.','SCARED, YES. BUT I\'M STILL HERE.','SOMETIMES. I HIDE IT.']);
 if(/(family|sister|brother|mom|mother|dad|father|kids|children|wife|husband|home)/.test(t)&&/\?|do you|have you/.test(t))return pick(['YES. THAT\'S WHY I HAVE TO WIN.','I HAVE A '+pick(HGBEGW)+'. THEY\'RE WATCHING.','I DO. DON\'T MAKE ME DESCRIBE THEM.','YES, AND I WANT TO SEE THEM AGAIN.','NO. IT MAKES THIS EASIER, I GUESS.']);
 if(/(will|would|are you going to|gonna).*(you).*(kill|hurt|attack|betray|stab|fight)/.test(t)||/(are you|r u).*(enemy|friendly|dangerous|going to kill)/.test(t)){return per==='kind'?pick(['NO. I DON\'T WANT TO HURT ANYONE.','NOT IF I DON\'T HAVE TO.']):per==='coward'?pick(['NO! PLEASE, NO!','I CAN\'T EVEN HOLD A WEAPON STRAIGHT.']):per==='cocky'||per==='cold'?pick(['IF YOU GET IN MY WAY.','DEPENDS ON YOU.','ONLY ONE VICTOR.']):pick(['ONLY IF YOU MAKE ME.','I\'LL DO WHAT I MUST.','NOT YET.'])}
 if(/(trust|can i trust)/.test(t))return pick(['TRUST NO ONE HERE.','TRUST IS A WEAPON. BE CAREFUL.','I WON\'T BETRAY YOU... YET.','AS MUCH AS YOU TRUST ME.','TRUST IS HARD IN HERE.']);
 /* what am I doing */
 if(/(what are you doing|what r u doing|where are you going|what.s your plan|whats your plan)/.test(t)){const w=b.why;return w==='drink'?'LOOKING FOR WATER.':w==='flee'?'GETTING AWAY FROM TROUBLE.':w==='horn'?'HEADING TO THE CORNUCOPIA.':w==='loot'?'SEARCHING FOR LOOT.':pick(['SURVIVING. YOU?','JUST TRYING TO STAY ALIVE.','LOOKING FOR A SAFE PLACE.','HUNTING FOR SUPPLIES.','WATCHING YOU.'])}
 /* where is... */
 if(/(where|which way|how do i get|direction).*(cornucopia|centre|center|middle|horn|start)/.test(t)){const d=Math.round(Math.hypot(b.x,b.z));return'THE CORNUCOPIA IS '+d+' STEPS '+hgCompass(-b.x,-b.z)+' OF ME.'}
 if(/(where|which way).*(volcano|lava|mountain)/.test(t)){if(!HGM.q||!window.HGQ)return pick(['THERE\'S NO VOLCANO HERE.','NO VOLCANO ON THIS MAP.']);return'THE VOLCANO IS '+Math.round(Math.hypot(HGQ.VX-b.x,HGQ.VZ-b.z))+' STEPS '+hgCompass(HGQ.VX-b.x,HGQ.VZ-b.z)+' OF ME. STAY AWAY.'}
 if(/(safe|hide|hiding|shelter|where should i|where do i go|where can i go)/.test(t))return pick(['CAVES AND CABINS ARE SAFEST.','STAY AWAY FROM THE CORNUCOPIA.','HIDE IN THE FOREST, NEAR WATER.','KEEP MOVING. STANDING STILL GETS YOU KILLED.','HIGH GROUND LETS YOU SEE EVERYONE.']);
 if(/(help|save me|heal me|hurt|injured|bleeding)/.test(t)&&!/(help yourself)/.test(t))return pick(['I WISH I COULD HELP.','FIND WATER AND SOMETHING TO HEAL.','LOOK FOR A MEDKIT — FALLEN TRIBUTES DROP THEM.','I CAN\'T HELP RIGHT NOW. SORRY.','STAY CALM. YOU\'LL BE FINE.']);
 if(/(behind you|watch out|look out|run|danger|duck|incoming)/.test(t))return pick(['WHAT?! WHERE?','I SEE IT!','THANKS FOR THE WARNING!','WHERE ARE THEY?','NOT AGAIN!']);
 /* manners */
 if(/\b(hi|hello|hey|yo|sup|greetings|howdy|hiya|hola|gday|g'day|good morning|good evening|good afternoon)\b/.test(t))return pick(hgGreet[per]||hgGreet.brave);
 if(/(thank|thx|ty\b|cheers|appreciate)/.test(t))return pick(['ANYTIME.','DON\'T MENTION IT.','YOU\'RE WELCOME, TRIBUTE.','NO PROBLEM.','HAPPY TO HELP.','JUST DON\'T BETRAY ME LATER.']);
 if(/\b(sorry|apologi[sz]e|my bad|forgive)\b/.test(t))return pick(['IT\'S FINE.','FORGIVEN. THIS TIME.','DON\'T WORRY ABOUT IT.','WE\'RE ALL ON EDGE.','APOLOGY ACCEPTED.']);
 if(/(good luck|best of luck|stay safe|be careful|take care)/.test(t))return pick(['YOU TOO, TRIBUTE.','THANKS. YOU\'LL NEED IT MORE.','MAY THE ODDS BE EVER IN YOUR FAVOUR.','STAY ALIVE OUT THERE.','SEE YOU AT THE END.']);
 if(/\b(bye|goodbye|see you|cya|later|farewell)\b/.test(t))return pick(['BYE. STAY ALIVE.','SEE YOU... IF WE\'RE LUCKY.','FAREWELL, TRIBUTE.','LATER. WATCH YOUR BACK.']);
 if(/(love you|like you|you.re cool|nice|great job|well done|good one)/.test(t))return pick(['THAT\'S KIND OF YOU.','THANKS. YOU\'RE NOT BAD EITHER.','DON\'T GET SOFT ON ME.','AWW. DON\'T MAKE ME LIKE YOU.']);
 if(/(lol|lmao|haha|hehe|funny)/.test(t))return pick(hgLaugh);
 if(/(please|pls|plz)/.test(t)&&!/\?/.test(t))return pick(['I\'LL SEE WHAT I CAN DO.','ASKING NICELY HELPS.','MAYBE.','WE\'LL SEE.']);
 /* any other yes/no question */
 if(/^(is|are|do|does|did|can|could|will|would|should|have|has|am|was|were)\b/.test(t)||(/\?/.test(t)&&/\b(is|are|do|does|did|can|could|will|would|should|have|has)\b/.test(t))){const r=Math.random();let a=r<.34?pick(hgYes):r<.68?pick(hgNo):pick(hgMaybe);if(per==='cocky'&&Math.random()<.3)a=pick(['OBVIOUSLY.','OF COURSE. I\'M THE BEST.','WHAT A QUESTION.']);else if(per==='coward'&&Math.random()<.3)a='UH... '+a;else if(per==='cold'&&Math.random()<.3)a='...'+a.toLowerCase().toUpperCase();else if(per==='joker'&&Math.random()<.3)a=a+' (PROBABLY.)';return a}
 return null}
{const _r=hgReply;hgReply=function(b,t){const q=String(t||'').toLowerCase();if(b.enemy===P&&b.rev>0)return _r(b,t);
 const pre=/(will|would|are you going to|gonna).*(you).*(kill|hurt|attack|betray|stab|fight)/.test(q)||/(are you|r u).*(enemy|friendly|dangerous)/.test(q)||/(how are you|how r u|are you ok|are you okay)/.test(q);
 if(!pre&&(/(ally|alliance|team|together|partner|friend|truce|peace)/.test(q)||/\b(follow|come here|give me|drop|go away|leave|obey|do as|stop)\b/.test(q)||/(kill|die|fight|attack|stupid|idiot|loser|dumb|weak)/.test(q)))return _r(b,t);
 try{const r=hgSmart(b,q);if(r)return r}catch(e){console.log('smart',e)}
 const o=_r(b,t);try{if(HGLINES.reply.indexOf(o)>=0&&Math.random()<.75)return pick(hgFallB)}catch(e){}return o}}
