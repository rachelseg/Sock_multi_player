// What the bots say. All of it is written here: add lines to any list. {you} {me} {other} {item} {n} get filled in.
const lines={
start:["Hi {you}! Ready to race?","Good luck {you}!","Last one there is a stinky sock!","I practiced ALL night. Let's go!"],
idle:["Did you know socks go missing on purpose?","I love this part!","My left sock is my lucky one.","{other} is SO fast.","Do you think the dryer has feelings?","One more jump... one more jump...","I had pancakes for this.","This sky is so pretty!","Look at all those coins!","Platform {n} already? Wow."],
outfit:["I love your {item}, {you}!","Where did you get that {item}?!","Ooh, nice {item}!","Can I borrow your {item}?"],
passing:["Coming through!","Beep beep, {you}!","See you at the top!","Zoom! Sorry {you}!"],
passed:["Hey, wait for me!","Whoa, you're quick!","No fair, {you}!","I'm right behind you!"],
youfell:["Are you okay, {you}?","Ouch! You got this!","That one gets me too.","Shake it off, {you}!"],
ifell:["Nooooo!","Oops! Slipped!","I meant to do that.","My sock got caught!"],
checkpoint:["Checkpoint! Phew.","Nice, {you}!","We made it this far!","High five!"],
boss:["That dryer is HUGE.","Hit the yellow switches, {you}!","Don't let it eat us!"],
party:["PARTY TIME!","You did it, {you}!","Dance floor, now!","Best. Day. Ever.","Try the trampolines!","Can I ride in your car, {you}?","I call front seat!"],
bonk:["AAAAAH!","I can flyyyy!","Do it again!","Heyyy! That tickled!","Worth it."],
ride:["Shotgun!","Woohoo, thanks {you}!","Seatbelt on!","Go go go!","This seat is comfy!"],
riding:["Faster, {you}!","WHEEEEE!","Turn up the music!","My hair!","Are we there yet?","Best driver ever!","Watch out for that... never mind!"],
coming:["Wait for me!","Coming, {you}!"],
smash:["BOOM! Did you see that?!","Bye bye, trap!","Haha, again!"],
alone:["Can I come next time?","Nice ride, {you}!","Is that car new?!"]}
const answers={
'👋 Hi!':["Hi {you}!","Heyyy!","Hello! I'm {me}!","Oh hi! Love your socks."],
'🏁 Race you!':["You're ON!","Ready, set, go!","Okay but no crying!","Loser does the laundry!"],
'👗 Cute outfit!':["Aww, thanks {you}!","Thanks! Yours is cuter.","I picked it myself!","You just made my day!"],
'😂 Tell me a joke':["Why did the sock go to school? To get a little more sole!","What do socks do at a party? They get cold feet and leave in pairs!","Why was the dryer so tired? It kept going in circles!","Knock knock. Who's there? Sock. Sock who? Sock-prise!","What did one sock say to the other? You're toe-tally awesome!"],
'💜 You are awesome':["No, YOU are awesome!","Best friends forever!","I'm not crying, my sock is wet."]}
let talkWait=2,lastSaid={},ahead={},wasStep=0
const youName=()=>$('names').value.trim()||'friend'
function wornName(){let list=Object.values(outfit).map(k=>catalog.find(o=>o.id===k.split(':')[0])?.name).filter(Boolean);return list.length?some(list).toLowerCase():''}
function fill(text,b){let o=some(bots.filter(q=>q!==b))||b;return text.replace(/{you}/g,youName()).replace(/{me}/g,b.name).replace(/{other}/g,o.name).replace(/{item}/g,wornName()||'socks').replace(/{n}/g,step)}
function pick(kind,list){let pool=list.filter(t=>t!==lastSaid[kind]);return lastSaid[kind]=some(pool.length?pool:list)}
function wrapWords(text,max){let out=[''];for(let w of text.split(' ')){if((out.at(-1)+' '+w).trim().length>max)out.push(w);else out[out.length-1]=(out.at(-1)+' '+w).trim()}return out}
function hush(b){if(b.bubble){b.root.remove(b.bubble);b.bubble.material.map.dispose();b.bubble.material.dispose();b.bubble=null}}
function speak(b,text){
hush(b);let rows0=wrapWords(text,20),c=document.createElement('canvas');c.width=560;let H=rows0.length*58+44;c.height=H+34;let x=c.getContext('2d');x.font='800 44px sans-serif';let w=Math.min(552,Math.max(...rows0.map(t=>x.measureText(t).width))+60),l=(560-w)/2
x.fillStyle='#ffffff';x.strokeStyle='#24233c';x.lineWidth=7;x.beginPath();x.roundRect(l,4,w,H-8,34);x.fill();x.stroke();x.beginPath();x.moveTo(256,H-8);x.lineTo(280,H+28);x.lineTo(306,H-8);x.fill();x.beginPath();x.moveTo(252,H-5);x.lineTo(280,H+28);x.lineTo(310,H-5);x.stroke()
x.fillStyle='#24233c';x.textAlign='center';rows0.forEach((t,i)=>x.fillText(t,280,62+i*58))
let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;let s=new T.Sprite(new T.SpriteMaterial({map,depthTest:false}));s.renderOrder=5;s.scale.set(3.1,3.1*c.height/560,1);s.position.y=3.3+s.scale.y/2;b.root.add(s);b.bubble=s;b.quiet=3.6
chatLine(b.name,text,b.tint)}
function chatLine(name,text,tint){let box=$('chat'),row=document.createElement('p'),who=document.createElement('b');who.textContent=name;who.style.background=tint;row.append(who,' '+text);box.append(row);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>row.remove(),7000)}
function talkAbout(kind,b,force=true){
if(!botsOn||!bots.length||!run&&!party&&kind!=='youfell')return
b=b||[...bots].filter(q=>q.root.visible&&!q.fall).sort((p,q)=>p.pos.distanceTo(hero.position)-q.pos.distanceTo(hero.position))[0]||bots[0]
if(!force&&talkWait>0)return;talkWait=rnd(5,9);speak(b,fill(pick(kind,lines[kind]),b))}
function talkTick(dt){
talkWait-=dt;for(let b of bots){if(b.quiet>0&&(b.quiet-=dt)<=0)hush(b)
if(!party){let a=b.i>step;if(ahead[b.name]!==undefined&&a!==ahead[b.name]&&Math.abs(b.i-step)<3&&talkWait<3&&b.ride==null&&b.root.visible)talkAbout(a?'passing':'passed',b);ahead[b.name]=a}}
if(!party&&step===LAST&&wasStep<LAST&&!off)talkAbout('boss');wasStep=step
if(talkWait<=0){let near=bots.filter(b=>b.root.visible&&!b.fall&&!b.bonk&&b.pos.distanceTo(hero.position)<(party?30:22));if(!near.length){talkWait=1.5;return}
let inside=near.filter(b=>b.ride!=null);if(inside.length)talkAbout('riding',some(inside));else if(party&&inRide()&&Math.random()<.35)talkAbout('alone',some(near));else if(wornName()&&Math.random()<.3)talkAbout('outfit',some(near));else talkAbout(party?townTalk():'idle',some(near))}}
// quick replies, in the words of your age (see voices.js)
function setupTalk(){$('talk').onclick=()=>{let box=$('phrases');if(box.hidden)quickTalk();box.hidden=!box.hidden}}
