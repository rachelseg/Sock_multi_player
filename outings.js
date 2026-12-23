// Babies and toddlers stay home with the family unless somebody takes them out:
// restaurant, grocery store, soccer game, park and more. From age 6 you can go out by yourself.
const HOME_UNTIL=6
const trips=[
['diner','🍝','The restaurant',"Who wants spaghetti?"],['market','🛒','The grocery store',"Let's go shopping! You ride in the cart."],['soccer','⚽','A soccer game',"The big game starts soon!"],
['playground','🛝','The playground',"Let's go swing!"],['pond','🏖️','The lake',"Beach day! Hats on!"],['icecream','🍦','Ice cream',"One scoop or two?"],
['pets','🐾','The pet shop',"Let's go say hi to the bunnies."],['nursery','🧸','Little Sprouts',"Time to play with the other babies!"],['library','📚','Story time',"The library has a new book!"],['garden','🥕','The garden',"Let's pick a carrot!"]]
// more places big kids and teens can ask for
const bigTrips=[['arcade','🕹️','The arcade','Bring your lucky socks!'],['skate','🛹','The skate park','Helmet first!'],['bakery','🧁','The bakery','I smell cupcakes!'],['rides','🚗','The car shop','Just looking! You are not twenty yet.'],['stage','🎤','The Town Stage','Maybe you can sing something!']]
const ASK_UNTIL=20,canAsk=()=>party&&life.started&&!!life.family&&life.age<ASK_UNTIL
let outing=null,nagWait=0,tripWait=55,futbol=null,tally=[0,0]
function resetOutings(){outing=null;nagWait=0;tripWait=55;futbol=null;tally=[0,0]}
const little=()=>party&&life.started&&life.age<HOME_UNTIL
const placeById=id=>buildings.find(b=>b.id===id)
// where a little one may be right now
function yard(){if(!little())return null;let b=outing?placeById(outing):life.family?famHouse():center();if(!b)return null;let m=b.park?3:-.75,w=(b.w||14)/2+m,d=(b.d||12)/2+m;return {b,x0:b.x-w,x1:b.x+w,z0:b.z-d,z1:b.z+d+(b.park?3:0)}}
function stayPut(dt,p){nagWait-=dt;let y=yard();if(!y||act)return
if(p.x<y.x0-3||p.x>y.x1+3||p.z<y.z0-3||p.z>y.z1+3){p.set(y.b.x,0,y.b.park?y.z1-2:y.b.z+1.5);for(let f of folk)if(f.p.gap)f.pos.set(p.x+rnd(-2,2),0,p.z+rnd(.4,1.6));return}
let x=Math.max(y.x0,Math.min(y.x1,p.x)),z=Math.max(y.z0,Math.min(y.z1,p.z)),hit=x!==p.x||z!==p.z;p.x=x;p.z=z
if(hit&&nagWait<0&&z===y.z1){nagWait=7;let f=folk.find(isParent);if(f)folkSay(f,null,some(outing?["Stay close to us, {you}!","Not too far, sweetie!"]:["Stay inside, little one!","The door is for big kids.","Want to go out? We'll take you!"]));say(outing?'🏡 Tap the house to go home':life.family?'🚗 Tap the car to ask for a trip':'A family will take you home soon',3)}}
function outingMenu(){if(!run||act)return;if(outing)return goHome();if(!canAsk()||atSchool())return;menu(life.age<6?'🚗 Where should we go?':'🚗 Can we go to…?',life.age<6?'Your family will take you.':'Ask, and your family will take you there.',[...trips.filter(t=>life.age<13||!['nursery'].includes(t[0])),...(life.age>=6?bigTrips:[])].map(([id,icon,name,line])=>[icon+' '+name,()=>takeOut(id,line)]))}
function takeOut(id,line){resume();let f=parentNear();putDown(true);if(life.age>=6){sayWords(life.age<13?'Can we go there? Pleeease?':'Can you take me there?');hugless(f,line)}else folkSay(f,null,line);setTimeout(()=>{if(!run||act)return;let b=placeById(id);if(!b.g)drawBuilding(b);drive(curb(b),{family:true,with:famCast(),then:()=>{outing=id;goInside(b,()=>{let p=hero.position;angle=0;for(let q of folk)if(q.p.gap){q.pos.set(p.x+rnd(-2,2),0,p.z+.6);q.goal=null}let g=folk.find(q=>q.id===f.id);if(g&&life.age<3||g&&id==='market'&&life.age<6){carrier=buddy=g.id;g.dir=Math.PI}if(!life.did.outing)achieve('outing');remember('Family trip: '+b.name.toLowerCase());say({diner:'🍝 Find a table and order!',market:life.age<6?'🛒 You are in the cart! Steer to the food':'🛒 Help your family shop!',soccer:'⚽ Go teams!'}[id]||(life.age<13?'Have fun! Tap 🏡 to go home':'Have fun! Use your 📞 to go home'),3.5)},famCast())}})},life.age>=6?2300:1300)}
const hugless=(f,line)=>setTimeout(()=>run&&folkSay(f,null,some(['Sure! ','Of course! ','Okay, shoes on! '])+line),700)
function goHome(){if(!run||act)return;putDown(true);rideHome(parentNear())}
// now and then a parent is heading out and asks if you want to come
function tripTick(dt){if(!little()||life.age<3||!life.family||outing||act||carrier||quest||visit||!run)return;if((tripWait-=dt)>0)return;tripWait=110;if(Object.values(needs).some(v=>v<25)){tripWait=20;return}let f=parentNear(),t=some(trips);menu(f.name+' is going out',t[3]+' '+t[1],[['🚗 '+voices[stageOf().id].come+' (yes!)',()=>takeOut(t[0],t[3])],['🏡 Stay home',()=>resume()]])}
// ---- the soccer game ----
const teams=['#ff3d5e','#2f7bff'],squad=['Leo','Zuri','Max','Ivo','Ana','Tariq'].map((name,i)=>({id:'t_s'+i,name,role:true,age:11,team:i%2,spot:i>>1,job:'plays for the '+(i%2?'Blue Heels':'Red Toes'),says:["Pass it here!","Did you see that kick?","Goooo team!"],tint:teams[i%2],look:[(i*2+1)%6,i===1||i===4?5:6+i%4,[0,1,0,2,3,0][i],i%2?4:1,5,i===1||i===4?1:6,0,0],outfit:{},boy:i!==1&&i!==4,play:true}))
function soccerPlace(p){let b=placeById('soccer');if(!b)return null;return {mode:'play',b,x:b.x,z:b.z,rx:12,rz:8}}
function kick(dx,dz,v,who){let d=Math.hypot(dx,dz)||1;futbol.v.set(dx/d*v,rnd(1,4.5),dz/d*v);futbol.last=who;futbol.cool=.35}
function soccerTick(dt){let b=placeById('soccer');if(!b?.g||!folk.some(f=>f.p.play)){if(futbol){futbol.g.removeFromParent();clearModel(futbol.g);futbol=null}return}
if(!futbol){let g=group(b.x,.32,b.z,townRoot);futbol={g,v:new T.Vector3(),cool:0};ball0(g)}
let o=futbol.g.position,p=hero.position,W=b.w/2-1.4,D=b.d/2-1.4;futbol.cool-=dt;futbol.v.y-=18*dt;o.addScaledVector(futbol.v,dt);if(o.y<.32){o.y=.32;futbol.v.y=Math.abs(futbol.v.y)>2?-futbol.v.y*.45:0}let k=Math.exp(-dt*.75);futbol.v.x*=k;futbol.v.z*=k;futbol.g.rotation.z-=futbol.v.x*dt*2;futbol.g.rotation.x+=futbol.v.z*dt*2
if(Math.abs(o.z-b.z)>D){o.z=b.z+Math.sign(o.z-b.z)*D;futbol.v.z*=-.7}
let side=Math.sign(o.x-b.x);if(Math.abs(o.x-b.x)>W){if(Math.abs(o.z-b.z)<2.6&&o.y<2.6){let t=side>0?0:1;tally[t]++;let mine=futbol.last==='you',near=Math.hypot(p.x-b.x,p.z-b.z)<34;if(near){say('⚽ GOAL! Red Toes '+tally[0]+' : '+tally[1]+' Blue Heels'+(mine?' · you scored! +2 🪙':''),3);burst(o.clone());if(mine)coins(2);for(let f of folk)if(f.p.play&&f.p.team===t||f.p.gap)f.hop=1.2;let fan=some(folk.filter(f=>f.pos.distanceTo(p)<20));if(fan)folkSay(fan,null,some(['GOOOOAL!','What a kick!','Yesss!']))}o.set(b.x,.32,b.z);futbol.v.set(0,0,0);futbol.cool=1.6}else{o.x=b.x+side*W;futbol.v.x*=-.7}}
if(!act&&!carrier&&!inRide()&&futbol.cool<.1&&p.y<1&&Math.hypot(o.x-p.x,o.z-p.z)<.75)kick(o.x-p.x,o.z-p.z,life.age<6&&life.started?6:12,'you')
for(let t of Math.random()<.5?[0,1]:[1,0]){let mates=folk.filter(f=>f.p.play&&f.p.team===t).sort((a,c)=>Math.hypot(a.pos.x-o.x,a.pos.z-o.z)-Math.hypot(c.pos.x-o.x,c.pos.z-o.z)),goal=t?-1:1
mates.forEach((f,i)=>{f.goal=i?[b.x-goal*(4+i*3)+(o.x-b.x)*.5,b.z+(i===1?-3.5:3.5)+(o.z-b.z)*.3]:[o.x-goal*.45,o.z];if(!i&&futbol.cool<0&&Math.hypot(f.pos.x-o.x,f.pos.z-o.z)<.85)kick(b.x+goal*W-o.x,b.z+rnd(-4.5,4.5)-o.z,rnd(7,13),f.name)})}}
function ball0(g){mesh(new T.SphereGeometry(.32,18,14),'#ffffff',0,0,0,g);for(let i=0;i<10;i++){let a=i*2.4,y=1-(i+.5)*.2,r=Math.sqrt(1-y*y);egg(g,Math.cos(a)*r*.28,y*.28,Math.sin(a)*r*.28,.085,.085,.085,'#24233c')}}
parks.soccer=g=>{let W=17,D=11.5;for(let i=0;i<8;i++)block(-W+(i+.5)*W/4,.0,0,W/4,.08,D*2,i%2?'#4fbf5d':'#5fcf6b',g);let line=(x,z,w,d)=>block(x,.05,z,w,.02,d,'#ffffff',g);for(let j of [-1,1]){line(0,j*(D-1.2),2*W-2.4,.16);line(j*(W-1.2),0,.16,2*D-2.4);line(j*(W-4.6),0,.16,9);for(let k of [-1,1])line(j*(W-2.9),k*4.5,3.4,.16)
for(let k of [-1,1])strand(g,[[j*(W-1.1),0,k*2.7],[j*(W-1.1),2.6,k*2.7]],.09,'#ffffff');strand(g,[[j*(W-1.1),2.6,-2.7],[j*(W-1.1),2.6,2.7]],.09,'#ffffff');for(let k=0;k<=9;k++){strand(g,[[j*(W-1.1),2.6,-2.7+k*.6],[j*(W+.6),0,-2.7+k*.6]],.018,'#e8eef7')}for(let k=1;k<5;k++)strand(g,[[j*(W-1.1+k*.34),2.6-k*.52,-2.7],[j*(W-1.1+k*.34),2.6-k*.52,2.7]],.018,'#e8eef7')}
line(0,0,.16,2*D-2.4);turn(hoop(g,0,.06,0,2.8,.07,'#ffffff'),Math.PI/2)
for(let r=0;r<3;r++){slab(g,0,.35+r*.55,-D-1.4-r*1.1,22,.16,.9,['#ff3d5e','#ffd34d','#2f7bff'][r],.04);block(0,(.3+r*.55)/2,-D-1.6-r*1.1,21.6,.3+r*.55,.5,'#c5cad8',g)}
for(let r=0;r<3;r++)for(let k=0;k<9;k++){if((k*5+r*3)%4===0)continue;let x=-9.6+k*2.4,c=colorways[(k*3+r*5)%12],y=.45+r*.55;egg(g,x,y+.42,-D-1.4-r*1.1,.27,.42,.22,c);egg(g,x,y+1.1,-D-1.4-r*1.1,.24,.26,.24,['#f7bd8d','#ad633f','#562e28','#ffdebc'][(k+r)%4]);egg(g,x,y+1.24,-D-1.45-r*1.1,.26,.2,.25,['#312338','#753c2b','#ffd36a','#cf5435'][(k*2+r)%4]);if(k%3===0)strand(g,[[x+.24,y+.6,-D-1.3-r*1.1],[x+.4,y+1.5,-D-1.2-r*1.1]],.05,c)}}
// ---- inside the restaurant and the grocery store ----
const dinerTables=[[-5.4,1.4],[0,1.4],[5.4,1.4]]
function furnishOut(b,g,w,d){let at=(x,z)=>group(x,.1,z,g)
if(b.id==='diner'){for(let [x,z] of dinerTables){let q=at(x,z);tube(q,0,.85,0,.98,.1,'#ffffff');tube(q,0,.8,0,1.02,.08,'#e5383b');tube(q,0,.42,0,.12,.84,'#8a5a3b');tube(q,0,.05,0,.5,.08,'#8a5a3b');for(let j of [-1,1]){let k=group(j*1.45,0,0,q);slab(k,0,.5,0,.62,.1,.62,'#e5383b',.04);slab(k,j*.28,.95,0,.09,.85,.62,'#e5383b',.04);for(let i of [-1,1])for(let l of [-1,1])block(i*.25,.25,l*.25,.07,.5,.07,'#8a5a3b',k)}tube(q,.1,.98,-.45,.05,.2,'#fff3c4');egg(q,.1,1.12,-.45,.03,.06,.03,'#ff9a3d')}
let c=at(0,-d+2);slab(c,0,.5,0,11,1,.8,'#e5383b',.05);slab(c,0,1.05,0,11.2,.12,1,'#fffaf0',.03);for(let k=0;k<5;k++){tube(c,-4+k*2,1.14,0,.34,.03,'#ffffff');egg(c,-4+k*2,1.2,0,.24,.1,.24,['#f2c14e','#e5484d','#58bd6e','#c2703f','#ffb347'][k])}let o=at(0,-d+.7);slab(o,-3,1.2,0,2,2.3,.8,'#8d92a3',.06);glow(slab(o,-3,1,.42,1.4,.9,.05,'#ff9a3d',.04),'#ff7a1a',.7);slab(o,3,1.9,-.2,4,1.3,.12,'#2f3140',.04);for(let k=0;k<3;k++)motif(o,1.8+k*1.2,1.9,-.1,.3,['donut','cake','cherry'][k],['#f2c14e','#ffffff','#ff4f6d'][k],'#ff8fc8')}
if(b.id==='market'){for(let [x,z,n] of [[-5.5,-1.2,0],[0,-1.2,1],[5.5,-1.2,2]]){let q=at(x,z);for(let y of [.35,1,1.65]){slab(q,0,y,0,3.6,.09,1,'#f5f6fb',.02);for(let k=0;k<7;k++)for(let j of [-1,1]){let c=colorways[(k*3+n*5+y*7|0)%12];k%2?slab(q,-1.5+k*.5,y+.24,j*.26,.32,.38,.3,c,.04):tube(q,-1.5+k*.5,y+.22,j*.26,.15,.34,c)}}for(let j of [-1,1])block(j*1.82,1,0,.08,2,1,'#c5cad8',q)}
for(let k=0;k<3;k++){let q=at(-w+1.6,-.6+k*2.1);slab(q,0,.4,0,1.5,.8,1.5,'#a8703f',.05);for(let i=0;i<9;i++)egg(q,-.4+(i%3)*.4,.9,-.4+(i/3|0)*.4,.19,.18,.19,['#ff4f4f','#ffb13d','#7ddc6c'][k])}
let c=at(w-3,3);slab(c,0,.5,0,3.4,1,1,'#2563eb',.05);slab(c,0,1.03,0,3.2,.05,.7,'#24233c',.01);slab(c,1.2,1.35,0,.5,.45,.4,'#dfe3ee',.05);let f=at(0,-d+.8);for(let k=0;k<5;k++){slab(f,-4.8+k*2.4,1.3,0,2.2,2.5,.9,'#dfe9f7',.05);glow(slab(f,-4.8+k*2.4,1.3,.47,1.9,2.1,.04,'#bfe8ff',.02),'#9bdcff',.25);for(let i=0;i<6;i++)slab(f,-5.4+k*2.4+(i%3)*.6,.75+(i/3|0)*.95,.5,.34,.44,.1,colorways[(i*5+k*2)%12],.03)}}}
function outDoings(b,add,w,d){
if(b.id==='diner')for(let t of dinerTables)add(t[0]-1.2,t[1]+1.2,2.3,'🍽️ Order food',()=>orderFood(b,t))
if(b.id==='market')add(0,2.6,4.2,()=>life.started&&life.age<6?'🛒 Help fill the cart':'🛒 Shop for groceries',()=>startQuest(b,['berry','cherry','donut','leaf','cake'],7,'In the cart!',()=>{needs.food=Math.min(100,needs.food+30);coins(3);say('All paid! You found 3 coins in the bag',2.6);let f=folk.find(f=>f.id==='t_cash');f&&folkSay(f,null,'Thank you! Come again!')},60))
if(b.park==='soccer'){add(0,d+.5,5,'📣 Cheer!',()=>cheerScene());add(0,0,4,'⚽ Kick off',()=>{if(!futbol)return;futbol.g.position.set(hero.position.x,.32,hero.position.z-1.4);futbol.v.set(0,0,0);futbol.cool=.6;say('Run into the futbol to kick it!',2.5)},()=>!little())}}
function orderFood(b,t){let foods=[['🍝 Spaghetti','Slurrrp! Sauce on your nose!'],['🍕 Pizza','So cheesy! Look at it stretch!'],['🥞 Pancakes','A tower of pancakes!'],['🥦 Rainbow salad','Crunch crunch crunch!']],kid=cared();if(kid&&life.age<3){let f=parentNear(),t0=some(foods);folkSay(f,null,t0[0].slice(3)+' for the little one, please!');return setTimeout(()=>run&&!act&&eatAt(b,t,f,t0[1]),1500)}menu('🍽️ The Hungry Heel',kid?'Your family is paying. What would you like?':'Every meal is 2 coins. You have '+record+'.',foods.map(([n,line])=>[n,()=>{resume();if(!kid)coins(-2);let f=kid?parentNear():null;if(f&&life.age<6)eatAt(b,t,f,line);else eatScene({tab:[b.x+t[0],b.z+t[1]],food:['pasta','pizza','pancake','salad'][foods.findIndex(q=>q[0]===n)],waiter:actor(townie('waiter')),line})},!kid&&record<2]))}
workers.push(
person0('chef','Chef Marco',44,29,["The secret is more cheese.","Order up!","Mamma mia, what a crowd!"],{at:['diner',0,-5.2,3.5],job:'cooks at the restaurant',wear:'chef'}),
person0('waiter','Tess',23,30,["Table for one? For ten?","The pancakes are amazing today.","Careful, hot plate!"],{at:['diner',2.7,-1.2,2.5],job:'serves the food',wear:'apron'}),
person0('cash','Cashier Bo',20,31,["Beep! Beep! Beep!","Paper bag or sock bag?","Bananas are on sale."],{at:['market',7,1.8,1],job:'works at the grocery store',wear:'cap'}),
person0('coach','Coach Kim',50,32,["Pass! PASS!","Great hustle, everybody!","Two laps, let's go!"],{at:['soccer',9,12.4,3],job:'coaches the soccer teams',wear:'whistle'}))
everyday.push(
person0('shopper','Mr. Finch',47,33,["Do we need more socks? Always.","I forgot my list again.","Ooh, melons!"],{job:'is buying groceries',wear:'basket',roam:['market',-3,2.4,3,1]}),
person0('eater','Mrs. Lark',54,34,["I come here every Sunday.","Try the pizza!","Mmm, that smells good."],{job:'is waiting for a table',roam:['diner',-7,4,1,.6]}))
// each bot shares a house with a family of its own
const botKin={Mochi:[['Mama Lin',36],['Papa Joon',38],['Baby bro Tofu',4]],Zippy:[['Mom Dee',34],['Uncle Ray-Ray',41],['Sis Zoom',8]],Pixel:[['Dad Byte',37],['Mom Ada',35],['Bro Bit',9]],Waffles:[['Papa Syrup',45],['Grandma Butter',70],['Sis Berry',6]],Comet:[['Mama Star',33],['Dad Orbit',36],['Bro Astro',5]],Noodle:[['Nana Miso',68],['Mom Udon',39],['Bro Ramen',10]]}
const kinBoys={'Papa Joon':[9,0],'Baby bro Tofu':[6,0],'Uncle Ray-Ray':[7,2,'goatee'],'Dad Byte':[6,1],'Bro Bit':[7,1],'Papa Syrup':[9,3,'beard'],'Dad Orbit':[8,0,'stache'],'Bro Astro':[6,4],'Bro Ramen':[7,2]}
let kinSeed=40
const kin=Object.entries(botKin).flatMap(([bot,list])=>list.map(([name,age],i)=>person0('kin'+kinSeed,name,age,kinSeed++,age<12?["Want to see my room?",bot+" is my favorite!","Tag! You're it!"]:["Welcome to our home!","Have you seen "+bot+"'s other sock?","Stay for dinner, {you}!"],{job:'lives here with '+bot,kinOf:bot,spot:i,roam:['bot'+bot,i===2?0:-2.5+i*5,i===2?9.6:.8,i===2?4:2.2,i===2?.8:2]})))
everyday.push(...kin);for(let p of kin)if(p.age<12)p.outfit={fit:'striped:'+(p.age%9)+':0',bottom:'jeans:7:0'}
// swimmers in the lake
everyday.push(
person0('lap','Marina',32,36,["Fifty laps before lunch!","The water is perfect today.","Kick, kick, breathe!"],{job:'swims in the lake every day',wear:'band',roam:['pond',-6,-2,8,7]}),
person0('float','Mr. Duckworth',58,37,["I am a boat.","Best nap spot in town.","Come on in!"],{job:'loves to float around',wear:'glasses',roam:['pond',7,3,5,5]}))
townies.splice(0,townies.length,...workers,...squad,...everyday)
const men={teacher:[9,1,'beard'],baker:[8,0,'stache'],arcade:[7,4],dealer:[9,3,'stache'],reader:[9,0,'beard'],guard:[6,2],green:[8,1,'beard'],mail:[8,0],gramps:[9,0,'beard'],kid1:[7,3],kid3:[6,2],dad:[6,1,'goatee'],skater:[6,0],neigh:[9,1,'stache'],chef:[9,0,'stache'],cash:[8,0],float:[9,1,'stache'],shopper:[6,3,'beard']}
const manTops=['polo','sweater','striped','bighoodie','tee','team'],manPants=['jeans:14:0','cargos:13:0','jeans:7:0','cargos:12:0']
townies.forEach((p,i)=>{let m=men[p.id.slice(2)]||kinBoys[p.name];if(m)makeGuy(p,[m[0],m[1],i%2?6:7,manTops[i%6]+':'+(i*5)%15+':0',manPants[i%4],m[2]])})
