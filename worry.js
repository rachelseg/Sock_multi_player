// Your family worries when they don't know where you are. Ask, call, or be at school, and they relax.
let awayTime=0,told=null,texts=0
const WORRY=50
function resetWorry(){awayTime=0;told=null;texts=0}
const checksIn=()=>party&&life.started&&!!life.family&&life.age>=HOME_UNTIL&&life.age<20
const nearHome=()=>{let h=famHouse(),p=hero.position;return !!h&&Math.hypot(p.x-h.x,p.z-h.z)<22}
const worried=()=>checksIn()&&awayTime>WORRY&&!told
// the name of the place you are at
function whereAmI(){let p=hero.position;if(inFash(p))return 'Style City, a giant glittering fashion world with a runway';if(inLand(p))return 'the Land of Lost Socks, a magical floating island where every missing sock lives';if(inMeadow(p))return 'the party meadow';let b=[...buildings].sort((a,c)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(c.x-p.x,c.z-p.z))[0];return b&&Math.hypot(b.x-p.x,b.z-p.z)<32?(b.owner?b.name:b.sale?'the '+b.name:'the '+b.name.toLowerCase()):'a street in the neighborhood'}
function tellThem(){let f=rideParent();if(!f)return;let spot=whereAmI();phoneScene(f.name,f.tint,'Hi '+f.name+'! I am at '+spot+'.',some(['Thank you for telling me! Have fun!','Phew! Okay, be careful, sweetie.','Good, now I know. Home by dinner!']),()=>{told=[hero.position.x,hero.position.z];awayTime=0;texts=0;say('💛 Your family knows where you are',2.2)})}
function worryTick(dt){let phone=$('phone');phone.classList.toggle('buzz',worried());if(!checksIn())return resetWorry()
if(act||!run||quest||visit||carrier)return
let p=hero.position
if(nearHome()){if(atHome()&&(awayTime>WORRY&&!told)){schoolDay=false;resetWorry();return homeWorried()}if(atHome())resetWorry();return}
if(outing||farAway()||atSchool()||hang&&life.age<13){resetWorry();return}
if(told){if(Math.hypot(p.x-told[0],p.z-told[1])>60){told=null;awayTime=WORRY*.3}else return}
awayTime+=dt/(life.age>=13?1.5:1);let fam=myFam().people,msg=(who,text)=>{chatLine('📱 '+who.name,text,who.tint);say('📱 '+who.name+': '+text,3.6)}
if(texts===0&&awayTime>WORRY){texts=1;msg(fam[0],some(['Where are you, sweetie? 😟','I looked in your room and you were gone! Are you okay? 😟']))}
if(texts===1&&awayTime>WORRY+28){texts=2;msg(fam[1],some(['We are waiting outside for you. Please call us!','Nobody knows where you are! Call home, okay? 💛']))}
if(texts===2&&awayTime>WORRY+50){texts=3;msg(fam[2],some(["Everybody is SO worried! We're coming to look for you!",'I checked the yard, the bathtub AND the fridge. Where ARE you?!']))}
if(texts===3&&awayTime>WORRY+68&&!hang){resetWorry();searchParty()}}
// they pile into the car and find you
function searchParty(){let who=famCast();say('🚗 That sounds like your family’s car…',2);pickedUp(who[0],null,{others:who.slice(1),end(){gather(who,{emoji:['😟','😥','💛'],lines:[[.4,0,'THERE you are!!!'],[1.7,1,'We looked EVERYWHERE!'],[3,2,"Don't scare me like that!"]],end(){menu('💛 They were worried about you',who[0].name+' says: "We just need to know where you are."',[['🫂 Sorry. I will tell you next time.',()=>{resume();hugScene(who[0],()=>{folkSay(who[0],null,'That is all I need. I love you.');told=[hero.position.x,hero.position.z]})}],['🏡 Can we go home?',()=>{resume();goHome()}],['🙏 Can I stay a little longer?',()=>{resume();told=[hero.position.x,hero.position.z];folkSay(who[0],null,'Okay! Now we know where you are.')}]])}})}})}
function homeWorried(){let who=famCast();gather(who,{emoji:['😟','💛','😮‍💨'],lines:[[.4,0,"You're home! Where WERE you?"],[1.8,1,'We were so worried!'],[3.1,2,'I thought a dryer got you!']],end(){menu('💛 They were worried about you','They did not know where you were.',[['🫂 I am sorry!',()=>{resume();hugScene(who[0],()=>folkSay(who[0],null,'I am just so glad you are safe.'))}],['📞 I will call next time',()=>{resume();folkSay(who[0],null,'Deal! Your phone always works.');cheerHome(who)}]])}})}
// everybody runs over and holds on tight
function gather(who,o){let p=hero.position,x=p.x,z=p.z,spot=[[-1.05,-.75],[1.1,-.7],[0,-1.25],[-1.85,-.15],[1.9,-.1],[.95,-1.7]];play({cast:who,long:5,frame(a,u){pt(hero,x,0,z,u<1?PI:0,'stand',u);let close=1-.34*ease(clamp01((u-1.6)/.6));who.forEach((f,i)=>{let w=a.from[i],q=clamp01(u/(1+i*.15)),gx=w.x+(x+spot[i][0]*close-w.x)*q,gz=w.z+(z+spot[i][1]*close-w.z)*q,r=pt(f,gx,0,gz,Math.atan2(x-gx,z-gz),q<1?'walk':'stand',u*1.3);if(q<1)arm(r,0,-2.2,-.4),arm(r,1,-2.2,.4);else if(u<1.7)arm(r,0,-2.1,.75,-1.5),arm(r,1,-2.1,-.75,-1.5);else{arm(r,0,-1.35,.4,-.6);arm(r,1,-1.35,-.4,-.6);r.body.rotation.z=Math.sin(u*3+i)*.04}});every(a,u,.45,()=>floaty(x+rnd(-1.3,1.3),2.3,z,u<2?o.emoji[0]:some(o.emoji.slice(1)),.5))},cam:()=>[x+.5,3.4,z+5.2,x,1.1,z-.3],say:o.lines.filter(l=>who[l[1]]).map(([t,i,s])=>[t,()=>folkSay(who[i],null,s)]),end:o.end})}
