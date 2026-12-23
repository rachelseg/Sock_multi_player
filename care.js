// Parents taking care of you, from baby to kid: carrying, feeding, baths, bedtime, stories and play.
// Nothing bad ever happens when a bar runs low. A parent just comes to help.
const CARE_UNTIL=13
const needs0=()=>({food:75,sleep:100,bath:90,love:60})
const needInfo={food:{icon:'🍼',drain:.62,care:'food'},sleep:{icon:'😴',drain:.36,care:'bed'},bath:{icon:'🛁',drain:.3,care:'bath'},love:{icon:'🤗',drain:.45,care:'play'}}
let buddyTime=0,needs=needs0(),carrier=null,buddy=null,careWait=0,offered=0
Object.assign(voices.baby,{up:'Uh! Uh!',food:'Num num!',bed:'*yawn*',bath:'Spwash!',play:'Wheee?',book:'Buh! Buh!',change:'Uh-oh…',down:'Dah!'})
Object.assign(voices.toddler,{up:'Pick me up!',food:"I'm hungwy!",bed:"I'm sweepy.",bath:'Bubba baf!',play:'Fwy me!',book:'Wead to me!',change:'I had a accident.',down:'Down pwease!'})
Object.assign(voices.kid,{up:'Piggyback ride?',food:"What's for dinner?",bed:'Can you tuck me in?',bath:'Bath time already?',play:'Play with me!',book:'One more chapter!',school:'Walk me to school?',sore:'I scraped my knee.',down:'I can walk now!'})
Object.assign(voiceIcon,{up:'🙌',food:'🍼',bed:'🛏️',bath:'🛁',play:'🎈',book:'📖',change:'🧷',school:'🎒',sore:'🩹',down:'👇'})
const vec=(x,y,z)=>new T.Vector3(x,y,z)
const careLines={
up:["Up you go!","I've got you!","Come here, you!","Oof, you're getting big!"],
notice:{food:["Somebody's hungry!","I hear a rumbly tummy!","Food time, {you}!"],sleep:["Those are sleepy eyes.","Bedtime, little one.","Big yawn! Let's get you to bed."],bath:["How did you get THIS muddy?","Bath time!","Is that jam in your hair?"],love:["You need a cuddle!","Come play with me, {you}!","I missed you!"]},
bottle:["Drink up, little one.","Good job! Now a big burp…","🫧 BURP! Excuse you!"],
spoon:["Here comes the airplane!","Open wide… nyoooom!","All gone! Good eating!"],
dinner:["Dinner is ready!","Two bites of broccoli, please.","Clean plate! Dessert time!"],
bath:["Rub-a-dub-dub!","Close your eyes, here comes the water.","All clean and snuggly!"],
bed:["Blanket up to your chin.","🎵 Twinkling socks up in the sky… 🎵","Sweet dreams. I love you."],
book:["Once there was a sock named Lefty…","…and Lefty looked behind the dryer…","…and found Righty. The end!"],
play:["Ready? One, two, THREE!","Wheeeee!","Again? Okay, again!"],
sore:["Let me see… oh, you're so brave.","A bandage with stars on it!","All better!"]}
const cared=()=>party&&life.started&&!!life.family&&life.age<CARE_UNTIL,isParent=p=>p.gap>=20
// school is for kids and teachers: no piggybacks, and no parents popping up
function atSchool(){let b=placeById('school'),p=hero.position;return party&&!!b&&life.age>=6&&Math.abs(p.x-b.x)<b.w/2+7&&p.z>b.z-b.d/2-6&&p.z<b.z+b.d/2+14}
function resetCare(){carrier=buddy=cart=null;careWait=0}
const atHome=()=>{let h=famHouse(),p=hero.position;return !!h&&Math.abs(p.x-h.x)<h.w/2-.3&&Math.abs(p.z-h.z)<(h.d||12)/2-.3}
// the closest parent, brought over if nobody is around
function parentNear(){let p=hero.position,list=folk.filter(isParent).sort((a,b)=>a.pos.distanceTo(p)-b.pos.distanceTo(p));if(carrier)return folk.find(f=>f.id===carrier)||list[0];let f=list[0]||addFolk(myFam().people[0],p.x+2.5,p.z+1.5);if(f.pos.distanceTo(p)>9)f.pos.set(p.x+2.6,0,p.z+1.6);return f}
// ---- being carried: you still steer, they do the walking ----
function pickUp(f){if(!cared()||act||inRide()||atSchool())return;f=f||parentNear();carrier=buddy=f.id;f.goal=null;hero.position.y=0;let first=!life.did.cuddle;folkSay(f,null,pick('up',careLines.up));needs.love=Math.min(100,needs.love+25);if(first&&life.age<6)achieve('cuddle')}
function putDown(quiet){if(!carrier)return;let f=folk.find(q=>q.id===carrier);carrier=null;buddyTime=20;buddySpot=[hero.position.x+1.5,hero.position.z+1];if(f){f.pos.set(hero.position.x+1.1,0,hero.position.z+.4);if(!quiet)folkSay(f,null,'There you go!')}}
let cart=null
function pushCart(f){let on=carrier&&outing==='market';if(!on){if(cart){cart.removeFromParent();clearModel(cart);cart=null}return}
if(!cart){cart=group(0,0,0,townRoot);for(let j of [-1,1]){for(let k=0;k<6;k++)strand(cart,[[j*.42,.55,-.6+k*.24],[j*.5,1.05,-.65+k*.26]],.018,SILVER);strand(cart,[[j*.5,1.05,-.68],[j*.5,1.05,.68]],.03,'#e5383b');for(let z of [-.5,.5]){strand(cart,[[j*.36,.55,z],[j*.36,.12,z]],.025,SILVER);let w=tube(cart,j*.36,.1,z,.09,.06,'#24233c');w.rotation.z=Math.PI/2}}slab(cart,0,.54,0,.86,.05,1.3,'#c5cad8',.01);for(let z of [-.68,.68])strand(cart,[[-.5,1.05,z],[.5,1.05,z]],.03,'#e5383b');strand(cart,[[-.45,1.12,.9],[.45,1.12,.9]],.04,'#e5383b');for(let i=0;i<4;i++)egg(cart,-.2+(i%2)*.4,.68,-.45+(i>>1)*.3,.15,.14,.15,['#ff4f4f','#ffb13d','#7ddc6c','#f2c14e'][i])}
let s=bodySize(),dir=f.dir,fx=-Math.sin(dir),fz=-Math.cos(dir),p=f.root.position;cart.position.set(p.x+fx*1.15,0,p.z+fz*1.15);cart.rotation.y=dir;hero.userData.rig.body.position.set(p.x+fx*.98-hero.position.x,.72-.86*s,p.z+fz*.98-hero.position.z);hero.userData.rig.body.rotation.y=dir+Math.PI;for(let a of f.root.userData.rig.arms){a.rotation.set(-.95,0,0);a.userData.elbow.rotation.set(-.35,0,0)}}
function holdHero(f,moving,t){let s=bodySize(),body=hero.userData.rig.body,back=life.age>=6,dir=f.dir,fx=-Math.sin(dir),fz=-Math.cos(dir),k=back?-.36:.4,rig=f.root.userData.rig,bob=moving?Math.abs(Math.sin(t*12))*.05:Math.sin(t*2)*.015
straight();sitDown(hero,false,0,false);body.position.set(f.root.position.x-hero.position.x+fx*k,f.root.position.y-hero.position.y+(back?1.34:1.12)-.9*s+bob,f.root.position.z-hero.position.z+fz*k);body.rotation.y=back?Math.PI+dir:dir+.5
let {arms,legs}=hero.userData.rig;if(back){arms.forEach((a,i)=>{a.rotation.set(-1.25,0,(i?-1:1)*.25);a.userData.elbow.rotation.set(-.5,0,0)});legs.forEach((l,i)=>{l.rotation.set(-1.05,0,(i?1:-1)*.38);l.userData.knee.rotation.x=1})}else arms.forEach(a=>a.rotation.set(-1,0,0))
rig.arms.forEach((a,i)=>{let j=i?1:-1;if(back){a.rotation.set(.35,0,j*.35);a.userData.elbow.rotation.set(-.9,0,0)}else{a.rotation.set(i?-.75:-1,0,-j*.12);a.userData.elbow.rotation.set(-1,0,-j*.35)}})
shadow.scale.setScalar(1);if(carrier)pushCart(f)}
// undo crawling and leaning before a new pose
function straight(){let {body,head,arms}=hero.userData.rig;body.rotation.set(0,0,0);body.rotation.order='YXZ';head.rotation.x=0;body.position.set(0,0,0);for(let a of arms)if(a.userData.sock)a.userData.sock.visible=false}
// ---- care scenes ----
// spots are measured from the middle of the family house
const spots={food:[2.95,-1.6],bed:[-4.2,-3],crib:[.6,-3.7],bath:[4.4,2.2],book:[-1,.9]}
function careFor(k,f){
if(!cared()||act)return;endQuest();f=f||parentNear();let baby=life.age<3,kind=k==='food'?baby?'bottle':life.age<6?'spoon':'dinner':k==='bed'&&baby?'crib':k
if(kind==='school'){putDown(true);return schoolRun(f)}
if(kind==='change'){putDown(true);return changeScene(f)}
let home=['spoon','dinner','bed','crib','bath'].includes(kind),go=()=>{let h=famHouse(),p=hero.position,q=home?spots[kind==='spoon'||kind==='dinner'?'food':kind]:null,to=q?[h.x+q[0],h.z+q[1]]:[p.x,p.z],from=[p.x,p.z],walk=Math.hypot(to[0]-from[0],to[1]-from[1])/4.5;carrier=null
act={kind:'care',k:kind,need:k,f,t:0,from,to,start:f.pos.clone(),walk:q?Math.max(.5,walk):0,said:0,h,tab:[h.x+4.4,h.z-1.6],long:kind==='bed'||kind==='crib'?8.5:7.5};held.clear();$('skipact').hidden=false}
if(home&&!atHome()){putDown(true);rideHome(f,()=>{f=folk.find(q=>q.id===f.id)||parentNear();go()})}else go()}
let afterBlink=null
const resume0=()=>{held.clear()}
function careProp(a){let q=a.prop=group(0,0,0,townRoot),h=a.h,k=a.k,at=(x,y,z)=>group(h.x+x,y,h.z+z,q)
if(k==='bottle'){let b=a.item=group(0,0,0,q);tube(b,0,0,0,.075,.22,'#ffffff');tube(b,0,.13,0,.08,.05,'#ff8fc8');egg(b,0,.19,0,.04,.05,.04,'#ffd9b0')}
if(k==='spoon'||k==='dinner'){let c=a.tab,p=group(c[0]-.65,1.02,c[1],q);tube(p,0,0,0,.34,.03,'#ffffff');egg(p,-.1,.05,.08,.13,.08,.13,'#ffb347');egg(p,.1,.05,-.06,.1,.09,.1,'#58bd6e');egg(p,.08,.05,.13,.1,.06,.1,'#c2553f');if(k==='spoon'){slab(group(c[0]-1.45,.72,c[1],q),0,0,0,.6,.24,.6,'#7dd3fc',.06)}a.item=group(0,0,0,q);strand(a.item,[[0,0,0],[.3,.04,0]],.018,SILVER);egg(a.item,0,0,0,.06,.03,.05,'#ffb347')}
if(k==='bed'||k==='crib'){let s=bodySize(),b=k==='bed'?at(-5.8,1.12,-3.9+1.05*s):at(.55+.35*s,.98,-4.9);let c=slab(b,0,0,0,k==='bed'?1.7:1.25*s,.22,k==='bed'?1.5*s+.5:.72,a.h.roof,.1);motif(b,0,.13,0,.18,'moon','#fff3b8').rotation.x=-1.5;plush(q,k==='bed'?h.x-5.1:h.x+.05,k==='bed'?1.25:1,k==='bed'?h.z-4.3:h.z-4.6,.18,'bunny');a.blanket=b}
if(k==='bath'){let b=at(5.8,1.02,2);for(let i=0;i<16;i++)egg(b,Math.sin(i*2.4)*.45,.05+.08*(i%3),Math.cos(i*1.7)*1.05,.2,.18,.2,'#ffffff');motif(b,.35,.35,-.9,.2,'duck');a.item=group(0,0,0,q);slab(a.item,0,0,0,.24,.14,.16,'#ffd34d',.04)}
if(k==='book'){let b=a.item=group(0,0,0,q);for(let j of [-1,1]){let o=slab(b,j*.17,0,0,.34,.03,.44,'#fffaf0',.01);o.rotation.z=j*.2}slab(b,0,-.04,0,.72,.02,.48,'#7c3aed',.01);motif(b,.17,.06,0,.09,'star',GOLD).rotation.x=-1.5}
if(k==='sore'){a.item=null}}
function careTick(dt,p){let a=act,now=a.t+=dt,L=.55+a.walk,name={bottle:'bottle',spoon:'spoon',dinner:'dinner',bath:'bath',bed:'bed',crib:'bed',book:'book',play:'play',sore:'sore'}[a.k]
if(now<.55){hero.position.set(a.from[0],0,a.from[1])}
else{let q=a.walk?Math.min(1,(now-.55)/a.walk):1;p.set(a.from[0]+(a.to[0]-a.from[0])*q,0,a.from[1]+(a.to[1]-a.from[1])*q)}
if(now>L){if(!a.prop)careProp(a);let u=now-L;if(a.said<3&&u>.3+a.said*2.4)folkSay(a.f,null,careLines[name][a.said++])
if((a.k==='bed'||a.k==='crib')&&u>7&&!a.dark){a.dark=true;$('fade').textContent='';$('fade').classList.add('dim')}
if(a.dark||a.k==='bed'||a.k==='crib')if(u>4)every(a,u,.8,()=>floaty(p.x+(a.k==='bed'?-1.5:0),1.8,a.k==='bed'?a.h.z-4.5:a.h.z-4.9,'💤',.45));if(u>a.long+(a.dark?2:0))endCare(a)}}
function endCare(a){let f=a.f,p=hero.position;if(a.prop){a.prop.removeFromParent();clearModel(a.prop)}act=null;f.tag.visible=true;buddyTime=20;$('fade').classList.remove('on','dim');$('skipact').hidden=true
let need={bottle:'food',spoon:'food',dinner:'food',bed:'sleep',crib:'sleep',bath:'bath',book:'love',play:'love',sore:'love'}[a.k];needs[need]=100;if(need!=='love')needs.love=Math.min(100,needs.love+20)
if(a.k==='bed')p.set(a.h.x-3.9,0,a.h.z-2.2);if(a.k==='crib')p.set(a.h.x+.6,0,a.h.z-3.2);if(a.k==='bath')p.set(a.h.x+3.9,0,a.h.z+2.2);if(a.k==='spoon'||a.k==='dinner')p.set(a.tab[0]-1.8,0,a.tab[1]+1.4)
angle=Math.PI;f.pos.set(p.x+1.2,0,p.z+.3);f.goal=[f.pos.x,f.pos.z];f.wait=4;buddy=f.id;buddySpot=[p.x+1.5,p.z+1];hero.userData.rig.body.rotation.set(0,Math.PI,0);standUp(hero)
burst(p.clone().setY(1.3));if(a.dark){say('☀️ Good morning!',2.5);folkSay(f,null,'Good morning, sunshine!')}
if(need==='food'&&!life.did.fed)achieve('fed');if(need==='sleep'&&!life.did.tucked)achieve('tucked')}
// draws you and the parent during a scene, after everything else has moved
function careFrame(){let a=act,f=a.f,now=a.t,L=.55+a.walk,p=hero.position,rig=f.root.userData.rig,s=bodySize(),big=sizeAt(ageOf(f.p)),me=hero.userData.rig,put=(x,z,dir,moving)=>{f.pos.set(x,0,z);f.dir=dir;f.root.position.copy(f.pos);pose(f.root,f.clock,moving,false,dir,false);rig.body.scale.setScalar(big);rig.body.rotation.x=0;f.dot.position.set(x,.12,z)}
f.root.visible=f.dot.visible=true;f.root.quaternion.identity();f.tag.visible=false;if(f.bubble){let b=f.bubble;if(!b.userData.small){b.userData.small=true;b.scale.multiplyScalar(.55)}b.position.y=2.45*big+.12+b.scale.y/2}
for(let o of [...folk,...bots])if(o!==f&&o.pos.z>p.z+.8&&o.pos.distanceTo(p)<7)o.root.visible=o.dot.visible=false
me.body.scale.setScalar(s)
let camTo=(x,z,h)=>{let w=Math.min(1,Math.max(0,now-L+.3));cam.position.lerp(vec(x,3.7,z+4.6),w*.85);cam.lookAt(x,h||1,z-.4)}
if(now<.55){let q=now/.55;put(a.start.x+(p.x+.75-a.start.x)*q,a.start.z+(p.z-a.start.z)*q,Math.atan2(a.start.x-p.x,a.start.z-p.z),true);return}
if(now<L){let dx=a.to[0]-a.from[0],dz=a.to[1]-a.from[1];put(p.x,p.z,Math.atan2(-dx,-dz),true);holdHero(f,true,f.clock);return}
let u=now-L,h=a.h,lie=(x,y,z,ry)=>{straight();me.body.position.set(x-p.x,y-p.y,z-p.z);me.body.rotation.set(-Math.PI/2,ry,0);me.arms.forEach((q,i)=>{q.rotation.set(0,0,(i?1:-1)*.2);q.userData.elbow.rotation.set(0,0,0)});me.legs.forEach(l=>{l.rotation.set(0,0,0);l.userData.knee.rotation.x=0});shadow.scale.setScalar(.01)}
let sit=(x,y,z,ry)=>{straight();sitDown(hero,false,0,false);me.body.position.set(x-p.x,y-p.y,z-p.z);me.body.rotation.y=ry;shadow.scale.setScalar(.01)},reach=(x,b=-.3)=>{rig.arms[1].rotation.set(x,0,0);rig.arms[1].userData.elbow.rotation.set(b,0,0)}
if(a.k==='bottle'){put(p.x,p.z,Math.PI-.5+Math.sin(u*1.4)*.12,false);holdHero(f,false,u);me.body.rotation.y=f.dir+1.25;me.body.rotation.x=0;let F=[-Math.sin(f.dir),-Math.cos(f.dir)],y=me.body.position.y+1.92*s;a.item.position.set(p.x+me.body.position.x+Math.sin(me.body.rotation.y)*.34,y-.03,p.z+me.body.position.z+Math.cos(me.body.rotation.y)*.34);a.item.rotation.set(0,me.body.rotation.y,0);a.item.rotateX(-1.9);a.item.visible=u<5;reach(-1.25,-.9);camTo(p.x,p.z,1.3)}
if(a.k==='spoon'||a.k==='dinner'){let up=a.k==='spoon'?.27:.12,x=a.tab[0]-1.45,z=a.tab[1],y=.62+up-.86*s;sit(x,y,z,Math.PI/2);put(x+.4,z-1.1,Math.PI-.25,false);let q=(u*.55)%1,m=q<.6?q/.6:1,mouth=[x+.36*s,y+1.86*s,z],plate=[a.tab[0]-.7,1.12,a.tab[1]];if(a.k==='dinner'){me.arms[1].rotation.set(-.8-.7*m,0,-.2);me.arms[1].userData.elbow.rotation.set(-.9*m,0,0)}else reach(-1.1-.35*m,-.35)
a.item.position.set(plate[0]+(mouth[0]-plate[0])*m,plate[1]+(mouth[1]-plate[1])*m+(a.k==='spoon'?Math.sin(m*9)*.13*(1-m):0),plate[2]+(mouth[2]-plate[2])*m);me.head.rotation.x=m>.9?-.12:0;camTo(x+.3,z,1.1)}
if(a.k==='bed'){lie(h.x-5.8,1.1,h.z-4.55+2.02*s,0);put(h.x-4.2,h.z-3.3,Math.PI/2,false);reach(-.9+Math.sin(u*2.4)*.08,-.2);rig.body.rotation.x=.16;camTo(h.x-5,h.z-3,1);a.blanket.position.y=1.12+Math.max(0,1-u)*.9}
if(a.k==='crib'){lie(h.x+.6+1.05*s,.98,h.z-4.9,Math.PI/2);put(h.x+.5,h.z-3.85,0,false);reach(-1+Math.sin(u*2.4)*.1,-.2);rig.body.rotation.x=.2;a.blanket.position.y=.98+Math.max(0,1-u)*.8;cam.position.lerp(vec(h.x+3,4,h.z-1.6),Math.min(1,u)*.9);cam.lookAt(h.x+.4,.9,h.z-4.6)}
if(a.k==='bath'){sit(h.x+5.8,.62-.6*s,h.z+2.35,Math.PI);me.arms.forEach((q,i)=>{q.rotation.set(-1.5-Math.abs(Math.sin(u*6+i))*.7,0,0)});put(h.x+4.45,h.z+2,-Math.PI/2,false);reach(-1.25+Math.sin(u*5)*.2,-.2);a.item.position.set(h.x+5.45+Math.sin(u*5)*.1,.65+1.9*s-.3*s+Math.cos(u*5)*.06,h.z+2.1);camTo(h.x+5.2,h.z+2,1);if(Math.floor(u*2)!==a.pop){a.pop=Math.floor(u*2);if(a.pop%3===0)burst(vec(h.x+5.8,1.4,h.z+2))}}
if(a.k==='book'){put(p.x,p.z,Math.PI,false);sitDown(f.root,false,0,false);rig.body.rotation.y=0;f.root.position.y=.2-.86*big;let y=.42-.86*s;sit(p.x-(s>.6?.62:.06),s>.6?.2-.86*s:y,p.z+(s>.6?.1:.34),0);rig.arms.forEach((q,i)=>{q.rotation.set(-1.05,0,(i?-1:1)*.1);q.userData.elbow.rotation.set(-.4,0,0)});a.item.position.set(p.x,s>.6?.78:.42+.62*s+.35,p.z+.78);a.item.rotation.set(.75,0,0);camTo(p.x,p.z,.8)}
if(a.k==='play'){put(p.x,p.z,Math.PI,false);holdHero(f,false,u);let q=Math.max(0,Math.sin(u*3.1));straight();me.body.position.set(0,1.5-.6*s+q*1.35,.5);me.body.rotation.y=Math.sin(u)*.5;me.arms.forEach((o,i)=>o.rotation.set(0,0,(i?1:-1)*(1.6+.3*Math.sin(u*14))));me.legs.forEach((l,i)=>l.rotation.set(Math.sin(u*9+i*3)*.4,0,0));rig.arms.forEach(o=>{o.rotation.set(-2.1-q*.5,0,0);o.userData.elbow.rotation.set(-.2,0,0)});camTo(p.x,p.z+.8,1.9)}
if(a.k==='sore'){sit(p.x,.05-.8*s,p.z,0);put(p.x+.95,p.z+.35,Math.PI/2+.3,false);rig.body.rotation.x=.3;reach(-.8+Math.sin(u*4)*.1,-.3);camTo(p.x,p.z,.8)}}
// ---- what you need, and parents noticing ----
function needTick(dt){if(cart&&!(carrier&&outing==='market'))pushCart();let on=cared();$('needs').hidden=!on||!!act&&!act.needsUp;$('carry').hidden=true;if(!on){if(carrier)putDown(true);return}
if(afterBlink&&!act){let go=afterBlink;afterBlink=null;go();return}
if(act||!run)return
if(atSchool()){if(carrier){putDown(true);buddySpot=[hero.position.x+3,hero.position.z+6];buddyTime=4;let f=folk.find(q=>q.id===buddy);f&&folkSay(f,null,'You walk from here. Have a great day!')}buddyTime=Math.min(buddyTime,4);if(buddy&&(buddyTime-=dt)<0)buddy=null;$('needs').hidden=true;return}
if(life.age>=6&&buddy&&!carrier&&(buddyTime-=dt)<0)buddy=null
for(let k in needs)needs[k]=Math.max(0,needs[k]-needInfo[k].drain*dt);if(carrier)needs.love=Math.min(100,needs.love+dt*2)
let near=carrier||folk.some(f=>isParent(f)&&f.pos.distanceTo(hero.position)<12);$('carry').hidden=!near||!!quest;let t=option(carrier?'down':'up');if($('carry').textContent!==t)$('carry').textContent=t
if((careWait-=dt)<0){careWait=.25;$('out').textContent=outing?'🏡':'🚗';$('out').hidden=!canAsk();$('cry').hidden=life.age>=HOME_UNTIL;for(let b of $('needs').children){if(b.id==='out'||b.id==='cry')continue;let v=needs[b.dataset.k];b.style.setProperty('--part',(v/100).toFixed(2));b.classList.toggle('low',v<30)}}
// little ones are looked after without asking; bigger kids get an offer
if((offered-=dt)<0&&!quest&&!visit&&folk.some(f=>isParent(f)&&f.pos.distanceTo(hero.position)<16)){let low=Object.keys(needs).sort((a,b)=>needs[a]-needs[b])[0];if(needs[low]<22){offered=life.age<6?14:30;let f=parentNear();folkSay(f,null,pick(low,careLines.notice[low]));if(life.age<6)setTimeout(()=>{if(run&&party&&!act&&!quest&&cared())careFor(needInfo[low].care,folk.find(q=>q.id===f.id))},1900);else say(needInfo[low].icon+' Tap the '+needInfo[low].icon+' button to let them help',3)}}}
function askCare(k){if(!run||act||!cared()||atSchool())return;let f=parentNear();sayMine(k);setTimeout(()=>{if(run&&!act&&cared())careFor(k,folk.find(q=>q.id===f.id))},850)}
for(let k in needInfo){let b=document.createElement('button');b.dataset.k=k;b.textContent=needInfo[k].icon;b.setAttribute('aria-label',{food:'Eat',sleep:'Go to bed',bath:'Take a bath',love:'Play with a parent'}[k]);b.onclick=()=>askCare(needInfo[k].care);$('needs').append(b)}
{let b=document.createElement('button');b.id='out';b.textContent='🚗';b.setAttribute('aria-label','Family trip');b.onclick=()=>outingMenu();$('needs').append(b)}
const toggleCarry=()=>{if(!run||act||!cared()||atSchool())return;if(carrier){sayMine('down');putDown()}else if(!$('carry').hidden){sayMine('up');let f=parentNear();setTimeout(()=>run&&!act&&pickUp(folk.find(q=>q.id===f.id)),500)}}
$('carry').onclick=()=>life.started&&life.age>=20?holdTap(0):toggleCarry()
// everything you can ask a parent for
function careMenu(f){let ask=k=>[option(k),()=>{resume();sayMine(k);setTimeout(()=>{if(run&&!act)k==='up'?pickUp(folk.find(q=>q.id===f.id)):careFor(k,folk.find(q=>q.id===f.id))},850)}]
return [...(outing?[['🏡 Can we go home?',()=>{resume();goHome()}]]:[['🚗 '+(life.age<3?'Buh-buh?':life.age<6?'Go bye-bye?':'Can we go somewhere?'),()=>{resume();outingMenu()}]]),ask('up'),ask('food'),ask('bed'),ask('bath'),ask('book'),ask('play'),...(life.age<4?[ask('change')]:[]),...(life.age>=6?[ask('school'),ask('sore')]:[])]}

// a meal at the restaurant, with a parent helping
function eatAt(b,t,f,line){putDown(true);let p=hero.position,tab=[b.x+t[0],b.z+t[1]],to=[tab[0]-1.45,tab[1]];act={kind:'care',k:life.age<6?'spoon':'dinner',f,t:0,from:[p.x,p.z],to,start:f.pos.clone(),walk:Math.max(.5,Math.hypot(to[0]-p.x,to[1]-p.z)/4.5),said:0,h:b,tab,long:7.5};held.clear();setTimeout(()=>run&&say(line,2.5),5200)}
