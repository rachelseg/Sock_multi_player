// What YOU can say at each age. Every row has one line per kind; change the words any way you like.
const voices={
baby:{hi:'Goo!',race:'Baba zoom!',outfit:'Ooooh!',joke:'Pbbbbt!',awesome:'Eeee!',tag:'Gah!',draw:'Scribba!',cookie:'Num num!',hug:'Uppy!',story:'Ba ba?',ask:'Da?',come:'Guh!',bye:'Buh-buh!'},
toddler:{hi:'Hewwo!',race:'I wun fast!',outfit:'Pwetty!',joke:'Knock knock! Um… BANANA!',awesome:'You my fwiend!',tag:'Catch me!',draw:'I dwaw you!',cookie:'Cookie? For you!',hug:'Huggy!',story:'Stowy pwease!',ask:'Whatcha doin?',come:'Come wif me!',bye:'Bye-bye!'},
kid:{hi:'Hi!',race:'Race you!',outfit:'Cool outfit!',joke:'Want to hear a joke?',awesome:"You're awesome!",tag:"Tag, you're it!",draw:"Let's draw!",cookie:'Want half my cookie?',hug:'Hug!',story:'Tell me a story!',ask:'What are you doing?',come:'Come play with me!',bye:'See you tomorrow!'},
teen:{hi:"Heyyy, what's up?",race:"Bet you can't beat me.",outfit:'Okay, that outfit though!',joke:'This joke is so bad. Ready?',awesome:"You're literally the best.",tag:'Wanna go skate?',draw:"Let's make a comic.",cookie:'Wanna split my fries?',hug:'Fine, ONE hug.',story:'Tell me something embarrassing.',ask:'What are you doing?',come:'Wanna hang out?',bye:'Later!'},
adult:{hi:'Hello! How are you?',race:'Up for a race?',outfit:'I love your outfit!',joke:"I heard a good one at work.",awesome:"I'm lucky to know you.",tag:'Want to go for a walk?',draw:"Let's paint something.",cookie:'Coffee and cake?',hug:'Come here, hug!',story:'Remember the old days?',ask:'What are you doing?',come:'Want to come along?',bye:'Take care!'},
elder:{hi:'Well, hello there, dear.',race:"I'm old, but I'm quick!",outfit:'My, how smart you look!',joke:'Back in my day, we had this joke…',awesome:'You are a treasure, dear.',tag:'Shall we take a stroll?',draw:"Let's look at old photos.",cookie:'I baked you a pie.',hug:'Give me a squeeze, dear.',story:'Did I ever tell you about 1 sock?',ask:'What are you doing?',come:'Walk with me, dear.',bye:'Goodbye, dear. Wear warm socks!'}}
const voiceIcon={hi:'👋',race:'🏁',outfit:'👗',joke:'😂',awesome:'💜',tag:'🏃',draw:'🎨',cookie:'🍪',hug:'🤗',story:'📖',ask:'💬',come:'🙋',bye:'👋'}
const nowStage=()=>party&&life.started?stageOf().id:'kid',myWords=k=>voices[nowStage()][k],option=k=>voiceIcon[k]+' '+myWords(k)
// what people answer. Little ones get their own answers.
const replies={
ask:['Running! Jumping! Trying not to fall!','Beating you, obviously.','Looking for my other sock.'],
little:["Awww! Did you hear that?","So cute I could cry!","You tell 'em, {you}!","I understood every word.","Hi, tiny {you}!"],
hi:["Hi {you}!","Hey {you}! Good to see you.","Oh, hi hi hi!","I was just thinking about you!"],
race:answers['🏁 Race you!'],outfit:answers['👗 Cute outfit!'],joke:["HAHAHA! Tell it again!","That was so bad it was good.",...answers['😂 Tell me a joke']],awesome:answers['💜 You are awesome'],
tag:{kid:["You're it!","You'll never catch me!","Okay, okay, you win!"],teen:["Race you to the ramp!","Only if you teach me that trick."],adult:["A walk sounds perfect.","Let's go by the lake!"],elder:["Slowly, my knees!","Arm in arm, like always."]},
draw:{kid:["I drew you with a cape!","Let's put it on the fridge!"],teen:["You draw, I'll do the words.","Our hero needs bigger boots."],adult:["Yours is SO good.","We should hang these up."],elder:["Look how young we were!","I remember that day!"]},
cookie:{kid:["You gave me the bigger half!","Mmm, cookie friends!"],teen:["You're a hero. I'm starving.","Dibs on the crunchy ones!"],adult:["Yes please, I need cake.","My treat next time!"],elder:["Your pies are the best in town.","Just a small slice. Okay, two."]}}
function answerTo(k){let s=nowStage();if(s==='baby'||s==='toddler')return pick('little',replies.little);let r=replies[k]||replies.hi;return pick(k+s,Array.isArray(r)?r:r[s])}
// a bubble over your own head
let myVoice=null
function sayMine(k){let text=myWords(k);if(myVoice)hush(myVoice);myVoice={root:hero,name:youName()==='friend'?'You':youName(),tint:'#fd557f'};let v=myVoice;speak(v,amBaby()?babble(text):text);v.bubble.position.y=2.45*bodySize()+.75+v.bubble.scale.y/2;setTimeout(()=>{if(v.bubble)hush(v)},2600)}
function quickTalk(){let box=$('phrases');box.replaceChildren();for(let k of ['hi',...(life.started&&party&&life.age<6?[]:['ask']),'race','outfit','joke','awesome']){let b=document.createElement('button');b.textContent=option(k);b.onclick=()=>{box.hidden=true;if(k==='ask'&&party&&!act){let w=[...bots,...folk].filter(q=>q.root.visible&&q.pos.distanceTo(hero.position)<14).sort((p,q)=>p.pos.distanceTo(hero.position)-q.pos.distanceTo(hero.position))[0];if(w)return askDoing(w)}sayMine(k)
let who=[...bots,...folk].filter(q=>q.root.visible).sort((p,q)=>p.pos.distanceTo(hero.position)-q.pos.distanceTo(hero.position))[0];if(!who)return;talkWait=7;setTimeout(()=>{if(!run)return;let t=answerTo(k);folk.includes(who)?folkSay(who,null,t):bots.includes(who)&&speak(who,fill(t,who))},1100)};box.append(b)}}
// say your line, then hear the answer a moment later
function exchange(k,f,reply){resume();social(k,folk.find(q=>q.id===f.id));sayMine(k);setTimeout(()=>{if(run&&party)folkSay(f,null,reply||answerTo(k))},1200)}
