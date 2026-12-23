// Type anything you want to say. The game picks an answer from your words, all on your own device.
// Each rule: [words to look for, what happens]. Add your own!
let sayTarget=null
const mineTag=()=>youName()==='friend'?'You':youName()
const cleanText=t=>t.replace(/\s+/g,' ').trim().slice(0,90).split(' ').map(w=>w.length>17?w.match(/.{1,17}/g).join(' '):w).join(' ')
const placeWords=[[/restaurant|diner|dinner out/,'diner'],[/grocer|market|store|shopping/,'market'],[/soccer|football/,'soccer'],[/playground|park|swing|slide/,'playground'],[/lake|beach|swim/,'pond'],[/ice ?cream/,'icecream'],[/pet ?shop|animals/,'pets'],[/library/,'library'],[/arcade/,'arcade'],[/skate/,'skate'],[/bakery/,'bakery'],[/garden/,'garden']]
const cap2=s=>s[0].toUpperCase()+s.slice(1)
const answersTo=[
[/\b(kill|hurt|cut) (my ?self|me)\b|want to die|wanna die|suicid|don'?t want to (live|be alive)/,()=>{menu('💛 Are you okay?','This is only a game, but how you feel is real and important. If you feel like hurting yourself, or somebody is hurting you, please tell a grown-up you trust right now. In the US you can call or text 988 any time, day or night.',[['💛 Okay',resume]]);return null}],
[/\b(dirty|bath|shower|stinky|muddy)\b/,f=>care1('bath',f)||'Splish splash! Bath time is the best time.'],
[/\b(hungry|hungwy|food|eat|dinner|lunch|breakfast|snack|milk|bottle|num)\b/,f=>care1('food',f)||(join(()=>shareScene(f,'cookie')),'Hungry? Here, share this with me!')],
[/\b(tired|sleepy|sweepy|sleep|bed|nap|yawn)\b/,f=>care1('bed',f)||'Then you should rest. Sweet dreams!'],
[/\b(up|carry|piggyback)\b.*(me|pwease|please|ride)|piggyback|uppy/,f=>{if(cared()&&isParent(f.p||{})&&!atSchool()){later(()=>pickUp(again(f)));return 'Up you go!'}return 'You are too big for me to lift!'}],
[/what('?re| are|cha)? ?(you|u|ya)? ?(doin|up to)/,f=>{later(()=>askDoing(f),50);return null}],
[/can (we|you|i)|let'?s go|take me|wanna go|want to go/,f=>{let t=norm2,hit=placeWords.find(([r])=>r.test(t));if(/home/.test(t)&&outing){later(goHome);return 'Okay, everybody in the car!'}if(!hit)return undefined;if(f.p?.gap&&canAsk()&&!atSchool()&&!outing){let trip=[...trips,...bigTrips].find(q=>q[0]===hit[1]);later(()=>takeOut(trip[0],trip[3]),900);return 'Great idea!'}if((classmates.includes(f.p)||bots.includes(f))&&life.started&&life.age>=6&&!atSchool()){later(()=>{startHang([f.p&&classmates.includes(f.p)?f.p:botCast.find(b=>b.name===f.name)],()=>hangMenu())},900);return 'YES! Let’s go!'}return 'That sounds so fun!'}],
[/\b(marry|marwy|boyfriend|girlfriend|kiss)\b/,f=>life.age<MARRY||!classmates.includes(f.p)?some(['Haha, you are silly! Let’s go play.','Ha! Good one. You are a great friend.']):life.spouse===f.p.id?'We are already married, silly!':life.date===f.p.id&&hearts(f.p.id)>=8?(later(()=>propose(f.p)),'Wait… are you asking…?'):'Let’s get to know each other better first.'],
[/\b(hug|cuddle|huggy)\b/,f=>(join(()=>hugScene(f)),'Come here, you!')],
[/\b(tag|chase|catch me)\b/,f=>(join(()=>tagScene(f)),'You can’t catch me!')],
[/\b(catch|ball|throw)\b/,f=>(join(()=>playCatch(f)),'Here it comes!')],
[/\b(draw|dwaw|paint|color with)\b/,f=>(join(()=>drawScene(f)),'Yes! I call the purple crayon.')],
[/\b(read|wead|story|stowy|book)\b/,f=>(join(()=>readTogether(f)),'Ooh, I know a good one.')],
[/\b(danc\w*|music|sing|song)\b/,f=>(join(()=>danceScene2(f)),'I LOVE this song!')],
[/\b(game|board|dice)\b/,f=>(join(()=>boardGame(f)),'You are on!')],
[/\b(cook|bake|pancakes?)\b/,f=>{let b=homeOf(f);if(b)join(()=>cookWith(f,b));return b?'Apron on, chef!':'Let’s do that at home!'}],
[/\bclean|sweep|help you\b/,f=>(join(()=>cleanUp(f)),'You are the best helper.')],
[/\bhigh ?five|five\b/,f=>(join(()=>highFive(f)),'Up high!')],
[/\b(play|pway|bored|fun)\b/,f=>(join(()=>some([tagScene,playCatch,boardGame,drawScene])(f)),'Yes! I know just the thing.')],
[/\b(joke|knock|funny|haha\w*|lol)\b/,f=>(join(()=>laughScene(f)),'HAHAHA! Stop, my tummy!')],
[/\b(sad|cry|crying|lonely|upset|hard day|miss)\b/,f=>(join(()=>hugScene(f)),'Oh no. Come here. I am right beside you.')],
[/\b(scared|scawed|afraid|ghost|monster|dark)\b/,f=>(join(()=>hugScene(f)),'I’ve got you. Nothing scary gets past me.')],
[/\b(mad|angry|hate)\b/,()=>'It’s okay to be mad. Want to stomp on some bubbles?'],
[/\b(stupid|dumb|ugly|shut up|idiot)\b/,()=>some(['Hey, that hurt my feelings.','Ouch. Can we be nice to each other?'])],
[/\b(sorry|sowwy)\b/,()=>'It’s okay! I forgive you.'],
[/\b(thank|thanks|fank)\b/,()=>'You are so welcome!'],
[/\b(love|wuv|luv) (you|u|yew)\b/,f=>f.p?.gap?'I love you too, {you}. So, so much.':life.spouse&&f.p?.id===life.spouse?'I love you too. Always.':'Aww! You are the best!'],
[/what'?s? (is )?your name|who are you/,f=>'I’m '+f.name+'! Nice to meet you.'],
[/how old/,f=>'I am '+Math.round(inFolk(f)?ageOf(f.p):life.started?life.age:9)+(life.started?'. And you are '+life.age+'!':'!')],
[/how are (you|u|ya)|how('?s| is) it going/,()=>some(['I’m great! Even better now that you’re here.','A little sleepy, but happy!'])],
[/where are we|where am i|lost/,()=>'We are at '+whereAmI()+'.'],
[/\bschool|class|homework\b/,()=>some(['Recess is my favorite subject.','I like when the teacher draws socks on the board.'])],
[/\bsocks?\b/,()=>some(['Did you say SOCKS? I love socks.','I lost one just this morning!'])],
[/\bfav(e|orite|ourite)?\b/,()=>some(['Hmm… purple! Or pancakes. Can I pick two?','Everything with sprinkles.'])],
[/\b(happy|great|good|yay|awesome|cool)\b/,()=>some(['Yay! That makes me happy too!','That is the best news.'])],
[/\b(bye|goodbye|see (you|ya)|buh)\b/,f=>(join(()=>waveScene(f)),'Bye, {you}! Come back soon!')],
[/\b(hi|hello|hey|hewwo|goo|hiya|good morning)\b/,f=>(join(()=>waveScene(f)),'Hi {you}!')],
[/^(yes|yeah|yep|ok|okay|sure)\b/,()=>'Okay, great!'],[/^(no|nope|nah|nuh)\b/,()=>'That’s okay!'],
[/^why\b/,()=>some(['Because the dryer said so.','That is a very big question. I like how you think.'])],[/^(who|what|when|where|how|do|are|is|can|did|will)\b|\?$/,()=>some(['Hmm, I will have to think about that one!','I don’t know! What do you think?','Good question. Let’s find out together.'])]]
let norm2='',sideAct=null
const join=fn=>{sideAct=fn},later=(fn,ms=1700)=>setTimeout(()=>{if(run&&party&&!act)fn()},ms)
const danceScene2=f=>{let b=insideOf(hero.position);b&&!b.shop?discoScene(b,[f],null):twirlScene(f)}
function care1(k,f){if(f.p?.mykid){let fn={food:bottleKid,bed:bedKid,bath:bathKid}[k];if(k==='bed'&&insideOf(hero.position)!==homeNow())return '';later(()=>kidCare(f,{food:'food',bed:'sleep',bath:'bath'}[k],fn));return kidAge(f.p.k)<3?'Goo?':'Okay, '+(callsYou()==='you'?'sure':callsYou())+'!'}if(!cared()||!isParent(f.p||{})||atSchool())return '';later(()=>careFor(k,again(f)));return pick('care'+k,careLines.notice[{food:'food',bed:'sleep',bath:'bath'}[k]])}
function replyTo(text,f){norm2=text.toLowerCase().replace(/[’`]/g,"'");sideAct=null
if(party&&life.started&&life.age<HOME_UNTIL&&/wa+h|\bcry\b|^wah/.test(norm2)&&cared()){later(()=>cryNow(),500);return null}
let sum=norm2.match(/(\d{1,4}) ?([+x*\-−]|plus|minus|times) ?(\d{1,4})/);if(sum){let a=+sum[1],b=+sum[3],o=sum[2];return 'Easy! '+(/\+|plus/.test(o)?a+b:/x|\*|times/.test(o)?a*b:a-b)+'!'}
for(let [r,go] of answersTo)if(r.test(norm2)){let t=go(f);if(t!==undefined)return t}
if(nowStage()==='baby'||nowStage()==='toddler')return pick('little',replies.little)
let word=norm2.match(/[a-z]{5,14}/g)?.filter(w=>!/about|there|their|would|could|should|because|really|think|where|which|going|doing/.test(w)).sort((a,b)=>b.length-a.length)[0]
return word&&Math.random()<.6?some(['Wow, '+word+'? Tell me more!',cap2(word)+'! I was just thinking about that.','Do you like '+word+'?']):some(['Tell me more!','Really? Then what happened?','You always say the best things.','Ha! I like talking with you.'])}
function sendText(text,target){text=cleanText(text);if(!text)return;if(amBaby()){let f=[...folk].sort((a,b)=>a.pos.distanceTo(hero.position)-b.pos.distanceTo(hero.position))[0];sayWords(text);return void(f&&setTimeout(()=>run&&folkSay(f,null,pick('little',replies.little)),1100))}let here0=[...folk,...bots].filter(q=>q.root.visible&&!q.fall&&q.pos.distanceTo(hero.position)<16).sort((a,b)=>a.pos.distanceTo(hero.position)-b.pos.distanceTo(hero.position)),called=here0.find(q=>q.name.toLowerCase().split(' ').some(w=>w.length>2&&!['the','big','sis','bro'].includes(w)&&new RegExp('\\b'+w.replace(/[^a-z]/g,'')+'\\b').test(text.toLowerCase()))),f=target&&again(target)||called||comer?.f||here0[0]
if(comer&&party&&/^(yes|yeah|yep|ok|okay|sure|yay|no|nope|nah|not now|nuh|later)\b/i.test(text)){answerCome(/^(y|ok|sure)/i.test(text));return sayWords(text)}
sayWords(text);talkWait=14;folkFrame.say=14;chatLog.push([mineTag()==='You'?'Player':mineTag(),text]);if(!f)return
let around=here0.filter(q=>q!==f&&!(q.p?.baby)&&q.p?.waiting===undefined).slice(0,4),plain=text.toLowerCase().replace(/[’`]/g,"'")
if(answersTo[0][0].test(plain))return answersTo[0][1]()
if(!party){norm2=plain;return listen(text,f,around,()=>void setTimeout(()=>bots.includes(f)&&speak(f,fill(/race|fast|win/.test(norm2)?some(replies.race):/\b(hi|hello|hey)\b/.test(norm2)?'Hey {you}!':/help/.test(norm2)?'Jump! You can do it!':some(['Haha!','Talk later, I’m jumping!','See you at the finish!']),f)),1100))}
if(life.started&&life.age<HOME_UNTIL&&/wa+h|\bcry\b/.test(plain)&&cared())return later(()=>cryNow(),500)
if(classmates.includes(f.p)&&!/stupid|dumb|ugly|hate/.test(plain))like(f.p,1)
listen(text,f,around,()=>wordAnswer(text,f))}
function wordAnswer(text,f){if(!run||!party)return;f=again(f);let t=replyTo(text,f),go=sideAct;if(t)setTimeout(()=>run&&party&&hearFrom(again(f),t),1100);if(go)later(()=>{let g=again(f);if(g.pos.distanceTo(hero.position)>4)g.pos.set(hero.position.x+1.8,0,hero.position.z+.4);go()},2300)}
// the typing box in the 💬 panel and in every conversation
function typeForm(send,label){let f=document.createElement('form'),i=document.createElement('input'),b=document.createElement('button');f.className='typebox';i.maxLength=90;i.placeholder=label;i.autocomplete='off';i.setAttribute('aria-label',label);i.enterKeyHint='send';b.textContent='Say it';b.type='submit';f.append(i,b);i.onfocus=()=>held.clear();i.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')i.blur()};i.onkeyup=e=>e.stopPropagation();f.onsubmit=e=>{e.preventDefault();let t=i.value;i.value='';i.blur();send(t)};return f}
const babyNote=()=>{let n=document.createElement('p');n.className='babynote';n.textContent='👶 Babies can’t talk yet! Babble, or cry 😭 if you need something. You can type when you are 3.';return n}
const quick0=quickTalk;quickTalk=function(){quick0();if(amBaby())return $('phrases').prepend(babyNote());let box=$('phrases'),near=[...folk,...bots].filter(q=>q.root.visible&&q.pos.distanceTo(hero.position)<16).sort((a,b)=>a.pos.distanceTo(hero.position)-b.pos.distanceTo(hero.position))[0];box.prepend(typeForm(t=>{box.hidden=true;sendText(t)},near&&party?'Say something to '+near.name+'…':'Type something to say…'))}
const talk0=talkTo;talkTo=function(){let f=nearBot||nearFolk;talk0();if(d.open&&f&&amBaby())return $('items').before(Object.assign(babyNote(),{id:'talkform'}));if(d.open&&f)$('items').before(Object.assign(typeForm(t=>{d.close();resume();sendText(t,f)},'Type something to say to '+f.name+'…'),{id:'talkform'}))}
$('talkto').onclick=()=>talkTo()

// ---- crying: a parent runs over, checks what you need, and helps ----
const cryAsk={food:['🍼','Are you hungry?'],sleep:['😴','Are you sleepy?'],bath:['🛁','Do you need a bath?'],love:['🤗','Do you want to play?']}
function cryNow(){if(!run||act||!cared()||life.age>=HOME_UNTIL)return;putDown(true);let f=parentNear(),p=hero.position,x=p.x,z=p.z,low=Object.keys(needs).sort((a,b)=>needs[a]-needs[b])[0],order=[...shuffle(Object.keys(needs).filter(k=>k!==low)).slice(0,2),low],baby=life.age<3,others=folk.filter(g=>g.p.gap&&g!==f&&g.pos.distanceTo(p)<16).slice(0,1),T1=1.7,G=1.55
sayWords(baby?'WAAAAAH!':'WAAAH! Mama!')
play({cast:[f,...others],long:T1+G*3+1,needsUp:true,start(){$('needs').hidden=false},frame(a,u){let i=Math.floor((u-T1)/G),k=order[Math.max(0,Math.min(2,i))],found=u>T1+G*2+.75,calm=found?1:0,r=pt(hero,x,.2*bodySize()+(calm?Math.abs(Math.sin(u*9))*.08:0),z,Math.sin(u*.8)*.12,'sit',u);if(!calm){r.arms.forEach((m,j)=>{m.rotation.set(-1.9+Math.sin(u*12+j*2)*.35,0,(j?-1:1)*.25);m.userData.elbow.rotation.x=-1.1});r.body.rotation.x=-.06+Math.sin(u*10)*.05;every(a,u,.16,n=>floaty(x+(n%2?-.28:.28)*bodySize()*2,1.9*bodySize()+.25,z+.35,'💧',.24,.8))}else r.arms.forEach(m=>m.rotation.x=-2.6)
let near=[[1.05,.15],[-1.25,-.35]];a.cast.forEach((g,j)=>{let w=a.from[j],q=clamp01(u/1.3),gx=w.x+(x+near[j][0]-w.x)*q,gz=w.z+(z+near[j][1]-w.z)*q,ry=q<1?Math.atan2(x-w.x,z-w.z):Math.atan2(x-gx,z-gz)*.8,m=pt(g,gx,0,gz,ry,q<1?'walk':'stand',u*1.5);if(q>=1&&!j){m.body.rotation.x=.38;arm(m,1,-1-Math.sin(u*3)*.12,-.1,-.4);arm(m,0,-.8,.15,-.7)}else if(q>=1)arm(m,1,-1.9,-.4,-1.3)})
if(u>T1&&i<3){for(let b of $('needs').children)b.classList.toggle('check',b.dataset.k===k);if(a.step0!==i){a.step0=i;hearFrom(f,cryAsk[k][1]);floaty(x,2.4*bodySize()+.55,z+.1,cryAsk[k][0],.75,1.4);if(k!==low)setTimeout(()=>act===a&&(floaty(x+.45,2.4*bodySize()+.55,z+.1,'❌',.45,.9),sayWords(baby?'Waaah!':'Nuh-uh!')),700)}}if(found&&!a.yes){a.yes=1;floaty(x+.45,2.4*bodySize()+.6,z+.1,'✅',.5,1.4);sayWords(baby?'Goo!':'Yeah!');burst(vec(x,1.2,z))}},
cam:()=>[x+.4,3.1,z+4.6,x,.9,z],end(){for(let b of $('needs').children)b.classList.remove('check');let g=again(f);hearFrom(g,{food:'You were hungry! Let’s fix that.',sleep:'You were just sleepy. Off to bed.',bath:'A bath will feel so nice.',love:'You just wanted us to play!'}[low]);life.did.cry??=true;careFor(needInfo[low].care,g)}})}
{let b=document.createElement('button');b.id='cry';b.textContent='😭';b.setAttribute('aria-label','Cry');b.onclick=()=>cryNow();$('needs').prepend(b)}
