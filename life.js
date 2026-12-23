// Growing up in the neighborhood: ages, things to do, houses, jobs, pets and memories.
const stages=[
{id:'baby',name:'Baby',icon:'🍼',from:0,goals:[['adopt','Get adopted by a family'],['cuddle','Get picked up by a parent'],['fed','Let a parent feed you'],['steps','Crawl around and explore'],['nap','Nap in a crib at Little Sprouts'],['toys','Catch the toys at Little Sprouts']]},
{id:'toddler',name:'Toddler',icon:'🧸',from:3,goals:[['outing','Go on a family trip'],['tucked','Get tucked into bed'],['slide','Go down the slide'],['swing','Ride the swings'],['dig','Dig up treasure in the sandbox']]},
{id:'kid',name:'Kid',icon:'🎒',from:6,goals:[['sleepover','Have a sleepover'],['schoolrun','Let a parent walk you to school'],['class','Go to class at school'],['friend','Make a good friend at school'],['treat','Get an ice cream'],['shells','Find shells at Sock Lake']]},
{id:'teen',name:'Teen',icon:'🛹',from:13,goals:[['hangout','Hang out with friends'],['skate','Ride the skate ramp'],['arcade','Win at the arcade'],['bake','Work your first job at the bakery']]},
{id:'adult',name:'Grown-up',icon:'🔑',from:20,goals:[['grad','Graduate on the Town Stage'],['career','Choose a career'],['house','Buy a house'],['wed','Get married to someone you love'],['baby','Adopt a baby'],['wheels','Buy your first car'],['pet','Adopt a pet']]},
{id:'elder',name:'Elder',icon:'🧓',from:65,goals:[['garden','Pick the garden vegetables'],['story','Tell a story at Story Corner'],['boat','Take a sunset boat ride'],['album','Look through your photo album']]}]
const careers={baker:['Baker','bakery','cake'],teacher:['Teacher','school','star'],vet:['Pet doctor','pets','paw'],artist:['Singer','stage','note'],gamer:['Game maker','arcade','bolt'],gardener:['Gardener','garden','flower'],nurse:['Baby-care helper','nursery','heart']}
const packs={bedroom:['Bedroom set',10],kitchen:['Kitchen',15],living:['Living room',15],bath:['Bathroom',12],games:['Game corner',20],music:['Music corner',20],crib:['Baby corner',10],pool:['Backyard pool',35]}
// how your body works in this life; body.js has the rest
const noBody={move:'',one:false,deaf:false,ears:'',tint:''}
let bornWith={}
const fresh0=()=>({body:{...noBody,...bornWith},age:0,sibs:[],did:{},owned:[],home:null,family:null,friends:{},kids:[],called:null,gear:[],date:null,spouse:null,paint:{},packs:{},pet:null,job:null,album:[],lives:1,started:false,at:null})
let asked=false,life=fresh0(),act=null,quest=null,near=null,pet=null,crawled=0,camClose=0,saveWait=0
try{life={...life,...JSON.parse(localStorage.sockLife||'{}')}}catch{}
const keepLife=()=>{try{localStorage.sockLife=JSON.stringify(life)}catch{}}
const stageOf=(age=life.age)=>[...stages].reverse().find(s=>age>=s.from)
const curve=(list,x)=>{for(let i=1;i<list.length;i++)if(x<=list[i][0]){let [a,p]=list[i-1],[b,q]=list[i];return p+(q-p)*(x-a)/(b-a)}return list.at(-1)[1]}
const isLiving=()=>party&&life.started
const sizeAt=age=>curve([[0,.4],[3,.5],[6,.62],[12,.8],[16,.93],[20,1],[60,1],[80,.92],[110,.86]],age),headAt=age=>curve([[0,1.6],[3,1.42],[6,1.26],[12,1.1],[20,1]],age)
const bodySize=()=>isLiving()?sizeAt(life.age):1
const headSize=()=>isLiving()?headAt(life.age):1
const walkSpeed=()=>(swimming?.6:1)*(carrier?8.5:isLiving()?curve([[0,5],[3,7],[6,9],[15,10],[60,9.5],[80,6.5]],life.age):9)
const mine=()=>buildings.find(b=>b.id===life.home)
// ---- growing ----
function redress(){let old=hero.userData.rig.body,crown=hat?.visible;hero.remove(old);clearModel(old);hero.userData.silver=isLiving()&&life.age>=65;hero.userData.sat=false;hero.quaternion.identity();buildPerson(hero);makeHat();hat.visible=!!crown;hero.userData.faded=undefined
let {body,head,arms}=hero.userData.rig;if(!isLiving())return
if(life.age<3){let g=group(0,-.15,.335,head);slab(g,0,0,0,.13,.075,.02,'#7dd3fc',.02);ball(0,0,.03,.035,'#ffd34d',g);hoop(g,0,-.02,.05,.045,.012,'#ff8fc8');puff(body,0,0,.21,heartShape(.2),.02,'#fffaf0',.02).position.y=1.4}
if(life.age>=65){if(!Object.values(outfit).some(k=>/specs|shades|round|visor/.test(k)))glasses(head,.105,.09,.01,'#8a6a2f','#e8f6ff',.18);let e=arms[1].userData.elbow;horn(e,[[0,-.38,.02],[0,-.8,.02],[0,-1.12,.02]],()=>.025,'#8a5a3b')}}
function setAge(n,quiet){let was=stageOf();life.age=Math.max(0,Math.min(LAST_AGE,n));life.started=true;ageHook();gearFix();let now=stageOf();keepLife();redress();lifeChip();if(!quiet)burst(hero.position.clone().setY(1.5));if(now!==was){remember('Became '+(now.id==='elder'?'an ':'a ')+now.name.toLowerCase());say(now.icon+' You are '+(now.id==='elder'?'an ':'a ')+now.name.toLowerCase()+' now!',3);talkAbout('grew')}else say('Happy birthday! You are '+life.age,2)}
function remember(text){life.album.push([life.age,text]);if(life.album.length>60)life.album.shift();keepLife()}
function achieve(id){let s=stages.find(s=>s.goals.some(g=>g[0]===id)),g=s.goals.find(g=>g[0]===id);if(life.did[id])return coins(1);life.did[id]=true;coins(10);remember(g[1].replace(/^./,c=>c.toUpperCase()));burst(hero.position.clone().setY(1.5));let all=s.goals.every(g=>life.did[g[0]]);say(all?'⭐ All '+s.name.toLowerCase()+' memories done! Press 🎂 to grow up':'⭐ New memory! +10 coins',3.5);lifeChip()}
function lifeChip(){$('place').hidden=false;let s=stageOf();$('place').textContent=life.started?s.icon+' '+s.name+', '+life.age:'🏁 Party'}
function askStart(){menu('Welcome to the neighborhood!','You can live a whole life here. Start as a baby, a toddler or a kid, get adopted, make memories, and grow up whenever you want. Nothing here can hurt you. In life you walk until you are 20 and buy your own car. Just party keeps the car, carpet and sword.',[...(life.break&&life.album.length?[['▶ Continue my life, age '+life.age,()=>{life.started=true;keepLife();redress();lifeChip();gearFix();resume()}]]:[]),...[['🍼 Start as a baby',0],['🧸 Start as a toddler',3],['🎒 Start as a kid',6]].map(([t,age])=>[t,()=>pickBody(()=>{life={...fresh0(),owned:life.owned,home:life.home,paint:life.paint,packs:life.packs,gear:life.gear,album:life.album,started:true,age};setPet();keepLife();redress();lifeChip();gearFix();talkAbout('grew');if(age>=6){centered=true;toCenter()}})]),['🔑 Start as a grown-up',()=>pickBody(()=>{life.age=20;life.started=true;keepLife();redress();lifeChip();gearFix()})],['🎉 Just party',()=>{partyMode();resume()}]])}
function lifeMenu(){let s=stageOf(),i=stages.indexOf(s),next=stages[i+1]
if(!life.started)return askStart()
menu(s.icon+' '+s.name+', age '+life.age,s.goals.map(([id,t])=>(life.did[id]?'⭐ ':'☐ ')+t).join('\n')+(life.job?'\nJob: '+careers[life.job][0]:'')+(myFam()?'\nFamily: '+myFam().name:'')+(life.spouse?'\nMarried to '+mateOf(life.spouse).name:'')+(kidsNow().length?'\nChildren: '+kidsNow().map(k=>k.name).join(', '):'')+(life.home?'\nHome: '+homes.find(h=>h.id===life.home).name:''),[
...(next?[['🎂 Grow up: '+next.name,()=>party0(next.from)]]:[]),['👥 My people',peopleMenu],
['🎈 Have a birthday (+1 year)',()=>party0(life.age+1)],['⏳ Choose any age',ageMenu],['📖 Photo album',()=>albumMenu()],['🧏 🦽 My body: '+(bodyWords()||'I walk and I hear'),()=>pickBody()],['🌱 Start a new life',()=>youngMenu(a=>pickBody(()=>newLife(a)))],['🎉 Take a break and just party',()=>{partyMode();resume()}]])}
const gearFix=()=>{if(!gearOk(gear))equip('walk');gearBar()}
function partyMode(){life.started=false;life.break=true;asked=true;keepLife();redress();lifeChip();gearBar()}
function party0(age){resume();birthdayScene(age)}
function ageMenu(){menu('How old do you want to be?','You can go forward or back, as many times as you like.',[...stages.map(s=>[s.icon+' '+s.name+' ('+s.from+')',()=>party0(s.from)]),['10 years older',()=>party0(life.age+10)],['10 years younger',()=>party0(life.age-10)]])}
// how old you are when a family adopts you
function youngMenu(go){menu('🌱 Who are you when your family finds you?','You wait at the Adoption Center, and a family comes to meet you.',[['🍼 A baby',()=>go(0)],['🧸 A toddler, 3 years old',()=>go(3)],['🎒 A kid, 6 years old',()=>go(6)],['🎒 A bigger kid, 9 years old',()=>go(9)]])}
function newLife(age=0){let keep={owned:life.owned,home:life.home,paint:life.paint,packs:life.packs,gear:life.gear,lives:life.lives+1};life={...fresh0(),...keep,started:true,album:life.album};remember('Life number '+life.lives+' begins');keepLife();resume();if(!age)return storkScene();setPet();setAge(age,true);centered=true;toCenter()}
function albumMenu(){if(stageOf().id==='elder')setTimeout(()=>run&&achieve('album'),400);menu('📖 Photo album',life.album.length?life.album.slice(-14).map(([a,t])=>'Age '+a+': '+t).join('\n'):'No memories yet. Go make some!',[])}
// short blackout with words, used for sleep and birthdays
function blink(text,mid){act={t:0,time:1.9,mid,kind:'still'};$('fade').textContent=text;$('fade').classList.add('on')}
function actTick(dt,p){let a=act;a.t+=dt;$('do').hidden=true;if(a.kind==='arrange')return
if(a.kind==='still'){if(a.t>a.time*.5&&a.mid){let f=a.mid;a.mid=null;f()}if(a.t>a.time){act=null;$('fade').classList.remove('on')}return}
if(a.kind==='wedding')return weddingTick(dt,p);if(a.kind==='care')return careTick(dt,p);if(a.kind==='scene')return sceneTick(dt,p)
let q=Math.min(1,a.t/a.time),c=a.path.getPoint(q),d=a.path.getTangent(q);p.copy(c);if(!a.keepAngle&&Math.hypot(d.x,d.z)>.05)angle=Math.atan2(-d.x,-d.z);if(q>=1){act=null;p.y=0;vy=0;dropProp();a.end?.()}}
// the boat, board or swing seat under you
let prop=null
const dropProp=()=>{if(prop){prop.removeFromParent();clearModel(prop);prop=null}}
function propTick(){let k=act?.kind==='glide'&&act.pose,s=bodySize();if(!prop&&(k==='boat'||k==='board')){prop=group(0,0,0,scene);if(k==='boat'){let b=puff(prop,0,.1,0,outline([[0,-1.9],[1,-.9],[1,1.3],[.6,1.6],[-.6,1.6],[-1,1.3],[-1,-.9]]),.45,'#ff5e7e',.08);b.rotation.x=Math.PI/2;slab(prop,0,.42,.2,1.7,.1,.5,'#ffe3b3',.03);strand(prop,[[0,.3,-.7],[0,3.6,-.7]],.05,'#a0613b');let f=puff(prop,0,0,-.7,outline([[.08,.9],[1.5,1.1],[.08,3.5]]),.03,'#fffaf0',.02);f.rotation.y=.5}else{slab(prop,0,.2,0,.42,.06,1.5,'#8b5cf6',.03);for(let j of [-1,1])for(let i of [-1,1]){let w=tube(prop,i*.16,.09,j*.48,.08,.07,'#fff3c4');w.rotation.z=Math.PI/2}}}
if(prop){prop.position.copy(hero.position);prop.rotation.y=angle;if(k==='board'){let d=act.path.getTangent(Math.min(1,act.t/act.time));prop.rotation.set(0,0,0);prop.rotation.order='YXZ';prop.rotation.y=angle;prop.rotation.x=Math.asin(Math.max(-1,Math.min(1,d.y)));prop.scale.setScalar(Math.max(.7,s))}}}
const glide=(b,pts,time,end,pose0='sit')=>{act={t:0,time,kind:'glide',pose:pose0,path:new T.CatmullRomCurve3(pts.map(([x,y,z])=>new T.Vector3(b.x+x,y,b.z+z))),end}}
// ---- collect-them-all games ----
function startQuest(b,kind,n,text,done,time=45){endQuest();let list=[],W=(b.w||14)/2-1.6,D=(b.d||12)/2-1.6;for(let i=0;i<n;i++){let x,z,k=0;do{x=rnd(-W,W);z=rnd(-D,D)}while(++k<20&&(list.some(q=>Math.hypot(q.x-x,q.z-z)<1.6)||b.park==='lake'&&(Math.hypot(x,z)<24.5||Math.hypot(x,z)>28)||b.park==='garden'&&Math.abs(z)<.1));let g=motif(townRoot,b.x+x,1.1,b.z+z,.42,Array.isArray(kind)?kind[i%kind.length]:kind,colorways[(i*3)%12],'#ffffff');list.push({g,x,z})}
quest={list,n,time,done,text};say(text+' 0/'+n,3)}
function endQuest(){if(quest)for(let q of quest.list){townRoot.remove(q.g);clearModel(q.g)}quest=null}
function questTick(dt,p){if(!quest)return;quest.time-=dt;for(let q of quest.list){q.g.rotation.y+=dt*2.4;q.g.position.y=1.1+.18*Math.sin(timer*3+q.x)}
let got=quest.list.find(q=>Math.hypot(q.g.position.x-p.x,q.g.position.z-p.z)<1.25&&p.y<2.4);if(got){quest.list=quest.list.filter(q=>q!==got);burst(got.g.position);townRoot.remove(got.g);clearModel(got.g);let left=quest.list.length;if(!left){let f=quest.done;quest=null;f()}else say(quest.text+' '+(quest.n-left)+'/'+quest.n,2)}
else if(quest.time<0){endQuest();say('Time is up! Try again',2)}}
// ---- school ----
function quiz(left,right,end){if(!left)return end(right);let big=life.age>=13?12:6,a=1+Math.floor(rnd(0,big)),b=1+Math.floor(rnd(0,big)),kind=some(['+','−','count','odd']),q,ans,opts
if(kind==='+'){q=a+' + '+b+' = ?';ans=a+b}else if(kind==='−'){if(b>a)[a,b]=[b,a];q=a+' − '+b+' = ?';ans=a-b}else if(kind==='count'){ans=3+Math.floor(rnd(0,6));q='How many socks? '+'🧦'.repeat(ans)}else{ans=some(['Shoe','Apple','Chair']);q='Which one is NOT an animal?';opts=[ans,...shuffle(['Cat','Frog','Duck','Bear','Fox']).slice(0,2)]}
opts=shuffle(opts||[ans,ans+1+Math.floor(rnd(0,2)),Math.max(0,ans-1-Math.floor(rnd(0,2)))].filter((v,i,l)=>l.indexOf(v)===i));menu('Class time! '+(4-left)+' of 3',q,opts.map(o=>[String(o),()=>quiz(left-1,right+(o===ans?1:0),end)]))}
// ---- what you can do, and where ----
function setDoings(b){
let add=(x,z,r,label,go,show,piece)=>doings.push({b,x:b.x+x,z:b.z+z,px:b.x+x,pz:b.z+z,r,label,go,show,piece:b.sale?piece:null}),d=(b.d||12)/2,w=(b.w||14)/2,grown=n=>!life.started||life.age>=n,work=()=>grown(18)&&life.job&&careers[life.job][1]===b.id
let shift=(at=[0,0])=>add(at[0],at[1],3.2,()=>'💼 Work: '+careers[life.job][0],()=>startQuest(b,careers[life.job][2],7,'Working!',()=>workScene(b,()=>{coins(15);remember('Worked as a '+careers[life.job][0].toLowerCase());if(b.id==='bakery'&&!life.did.bake)achieve('bake');say('Payday! +15 coins',2.5)})),work)
if(b.sale){
add(0,d+7,3,()=>'🔑 Buy '+b.name+' · '+b.price+' 🪙',()=>{if(record<b.price)return say('You need '+(b.price-record)+' more coins. Try a job!',2.5);menu('Buy '+b.name+'?','It costs '+b.price+' coins. You have '+record+'. It is yours forever, even in your next life.',[['Yes, buy it!',()=>{coins(-b.price);life.owned.push(b.id);life.home??=b.id;life.packs[b.id]=['bedroom'];keepLife();drawBuilding(b);resume();achieve('house');say('🔑 Welcome home!',3);talkAbout('house')}]])},()=>grown(20)&&!life.owned.includes(b.id))
add(0,1.4,2.6,'🎨 Decorate',()=>decorate0(b),()=>life.owned.includes(b.id))
let has=k=>()=>life.packs[b.id]?.includes(k),P=(fx,fz)=>[fx*(w-2.2),fz*(d-2)]
add(...P(-1,-1),2.2,'😴 Sleep',()=>menu('Good night!','How long do you want to sleep?',[['A nap',()=>{resume();sleepScene(b)}],['One year',()=>{resume();sleepScene(b,()=>setAge(life.age+1))}],['Ten years',()=>{resume();sleepScene(b,()=>setAge(life.age+10))}]]),has('bedroom'),'bed')
add(P(-1,-1)[0]+3.4,P(-1,-1)[1],1.5,'👗 Change clothes',()=>{life.at=[hero.position.x,hero.position.z];keepLife();$('edit').click();$('fashion').click()},has('bedroom'),'wardrobe')
add(...P(1,-1),2.4,'🍳 Cook dinner',()=>cookScene(b),has('kitchen'),'kitchen')
add(...P(-1,.45),2.2,'📺 Watch a movie',()=>movieScene(b),has('living'),'living')
add(...P(1,.45),1.9,'🛁 Bubble bath',()=>bathScene(b),has('bath'),'tub')
add(...P(-.15,-1),1.8,'🎮 Play a game',()=>startQuest(b,['bolt','star'],6,'High score!',()=>{coins(2);floaty(hero.position.x,2.4,hero.position.z,'🏆',1);say('New high score! +2 coins',2)}),has('games'),'games');add(...P(.32,-1),1.6,'🎸 Play music',()=>singScene(furnitureOf(b).guitar,true),has('music'),'music')
let q=poolX(b),v=Math.sign(q);add(q,0,4.6,'🏊 Jump in the pool',()=>glide(b,[[q-v*2,.2,4.6],[q-v,2.6,3],[q,.1,1],[q+v*.8,.05,0]],2.2,()=>{burst(hero.position.clone().setY(.6));say('Cannonball!',2)},'swim'),()=>has('pool')()&&!swimming)}
outDoings(b,add,w,d);if(b.sale||b.family)nurseryDoings(b,add)
if(b.park==='sockland')landDoings(b,add);if(b.park==='fashion')fashDoings(b,add)
if(b.id==='rides')add(1.5,2.2,3.6,'🛒 Look at the rides',rideShop)
if(b.id==='adoption')add(0,2.6,4,'🧡 Adopt a child',()=>meetBabies(),()=>life.started&&life.age>=20)
if(b.id==='adoption')add(0,1,3,'🧡 Meet a family',()=>{visitTick.wait=0;callFamily()},()=>!life.family&&life.age<18&&!visit)
if(b.family){let my=()=>life.family===b.family,P=(fx,fz)=>[fx*(w-2.2),fz*(d-2)]
add(...P(-1,-1),2.4,'😴 Sleep in your bed',()=>menu('Good night, sleep tight!','How long do you want to sleep?',[['A nap',()=>{resume();sleepScene(b)}],['One year',()=>{resume();sleepScene(b,()=>setAge(life.age+1))}]]),my)
add(...P(1,-.7),2.6,'🍲 Family dinner',()=>eatScene({tab:furnitureOf(b).table,who:famCast(),food:some(['pasta','pancake','pizza']),line:some(['You laughed so hard you snorted.','Everybody wanted seconds!','Best dinner ever.'])}),my)
add(...P(-1,.45),2.2,'📺 Movie with the family',()=>movieScene(b),my)}
if(b.owner)add(0,d+1.6,2.6,'🔔 Ring the doorbell',()=>{let who=bots.find(q=>q.name===b.owner);say('Ding dong!',1.2);if(who&&who.ride==null){who.pos.set(b.x,0,b.z+d-1);who.goal=[b.x,b.z+d+3];who.wait=6;setTimeout(()=>run&&bots.includes(who)&&talkAbout('door',who),700)}})
if(b.id==='nursery'){add(.4,2.9,4.2,()=>{let l=withYou().filter(k=>kidAge(k)<6).map(k=>k.name);return '👋 Drop off '+(l.length>2?'the kids':listNames(l))},()=>dropOff(),()=>life.started&&life.age>=20&&withYou().some(k=>kidAge(k)<6));add(.4,3,4.4,()=>{let l=careKids().map(k=>k.name);return '🧡 Pick up '+(l.length>2?'the kids':listNames(l))},()=>pickUpCare(),()=>life.started&&life.age>=20&&careKids().length>0&&!withYou().some(k=>kidAge(k)<6));add(-w+3,-2,2.4,'😴 Nap in the crib',()=>napScene(b));add(3,1,3,'🧸 Catch the toys',()=>startQuest(b,['duck','bear','star'],5,'Toys caught!',()=>achieve('toys')));shift([w-3,-3])}
if(b.id==='school'){add(0,-1,3.6,'✏️ Join the class',()=>deskScene(b,()=>quiz(3,0,r=>{resume();r>1?achieve('class'):say(r+' of 3 right. Good try, go again!',3);meetNext()})));shift([w-3,-4])}
if(b.id==='bakery'){add(0,-1.5,3,'🧁 Work: bake cupcakes',()=>startQuest(b,'cake',6,'Cupcakes baked!',()=>cookScene(b,[b.x,b.z-b_d(b)/2+2.9],()=>{coins(8);achieve('bake')})),()=>grown(13)&&!work());shift([0,-1.5])}
if(b.id==='arcade'){add(0,-1.5,3.2,'🕹️ Play the arcade',()=>startQuest(b,['bolt','star','ghost'],8,'Score!',()=>achieve('arcade'),22));shift([w-3,3])}
if(b.id==='icecream')add(0,-1,3.2,'🍦 Get ice cream · 1 🪙',()=>{if(record<1)return say('You need 1 coin',2);let flavors=['Strawberry','Chocolate','Mint','Bubble gum','Sock surprise'];menu('Which flavor?','Pick your favorite.',flavors.map((f,i)=>[f,()=>{coins(-1);resume();coneScene(b,['#ff8fb3','#7a4a33','#a8ecd0','#7dd3fc','#c4a3ff'][i],closeFolk(2),()=>{say(f+'! So good!',2);achieve('treat')})}]))})
if(b.id==='pets'){add(0,-1,3.2,'🐾 Adopt a pet',()=>menu('Who is coming home?',life.pet?'Your '+life.pet+' can make a new friend. The new pet follows you.':'Your pet follows you everywhere.',['cat','dog','bunny','frog','panda','duck','fox','axolotl','dragon','unicorn'].map(k=>[cap1(k),()=>{life.pet=k;keepLife();setPet();resume();petScene();achieve('pet');say('Your new '+k+' loves you!',2.6)}])));shift([w-3,3])}
if(b.id==='office')add(0,-1,3.2,'💼 Choose a career',()=>menu('What do you want to be?','Go to your workplace any time and press Work to earn 15 coins.',Object.entries(careers).map(([k,[n]])=>[n,()=>{life.job=k;keepLife();resume();achieve('career');say('You are a '+n.toLowerCase()+'! Work at: '+buildings.find(q=>q.id===careers[k][1]).name,4)}])),()=>grown(18))
if(b.id==='library')add(0,-1,3.2,'📚 Tell a story',()=>storyScene(b))
if(b.park==='playground'){add(-9,-8.4,2.2,'🛝 Climb the slide',()=>glide(b,[[-9,0,-9],[-9,1.7,-7],[-9,3.4,-5.4],[-9,3.4,-4.2],[-9,1.9,-1.8],[-9,.4,.4],[-9,.1,2]],3.4,()=>achieve('slide')));add(6,-6,3.2,'Swing',()=>{let s=[];for(let i=0;i<=24;i++){let a=Math.sin(i*.785)*Math.min(1,i/6)*.95;s.push([7.4,3.8-3.05*Math.cos(a)-.55,-6+3.05*Math.sin(a)])}s.push([7.4,.1,-3.4]);glide(b,s,8,()=>achieve('swing'));act.keepAngle=true;angle=Math.PI});add(5,5,3.4,'⛏️ Dig for treasure',()=>startQuest({...b,x:b.x+5,z:b.z+5,w:10,d:8},['gem','shell','crown'],4,'Treasure!',()=>achieve('dig')))}
if(b.park==='lake'){add(-16,19,5,'🐚 Find shells',()=>startQuest(b,'shell',7,'Shells found!',()=>achieve('shells'),70));add(0,21,3,'⛵ Boat ride',()=>{glide(b,[[0,.3,20],[0,.15,10],[-10,.15,2],[-6,.15,-12],[8,.15,-13],[14,.15,0],[6,.15,9],[0,.3,20],[0,.1,26]],14,()=>achieve('boat'),'boat')})}
if(b.park==='skate')add(0,0,4,'🛹 Ride the ramp',()=>glide(b,[[0,.1,0],[8,.1,0],[12,1.4,0],[13.3,4.4,0],[12,5.6,.4],[12.6,2.4,.6],[8,.1,.8],[-8,.1,.8],[-12,1.4,.8],[-13.3,4.6,.8],[-12.4,6,1.4],[-12.4,2.2,1.6],[-8,.1,1.6],[0,.1,1.6]],6.5,()=>achieve('skate'),'board'))
if(b.park==='stage'){add(0,-1,4,()=>life.age>=18?'🎓 Graduate':'🎤 Sing a song',()=>{if(life.age>=18&&!life.did.grad){gradScene()}else singScene([b.x,b.z-1.5],false,.97)});shift([5,-3])}
if(b.park==='garden'){add(0,-.5,4,'🥕 Pick vegetables',()=>startQuest(b,['berry','leaf','flower'],7,'Picked!',()=>achieve('garden'),60));shift([9,2])}}
function decorate0(b){let P=life.paint[b.id]=life.paint[b.id]||{},paint=(part,name)=>()=>menu('Pick a color for the '+name,'Paint costs 3 coins. You have '+record+'.',[['White','#fbfbff'],['Pink','#ffb3d4'],['Peach','#ffd0a8'],['Yellow','#fff0a0'],['Mint','#b8f2d9'],['Sky blue','#b5e0ff'],['Lavender','#d8c8ff'],['Red','#e5484d'],['Navy','#32406b'],['Chocolate','#7a4a33'],['Black','#2a2833']].map(([n,c])=>[n,()=>{if(record<3){resume();return say('You need 3 coins',2)}coins(-3);P[part]=c;b.paint=P;keepLife();drawBuilding(b);decorate0(b)},record<3])),have=life.packs[b.id]=life.packs[b.id]||[]
menu('Decorate '+b.name,'You have '+record+' coins.',[['🪑 Move my furniture',()=>startArrange(b)],['🖌️ Paint the walls',paint('wall','walls')],['🏠 Paint the roof',paint('roof','roof')],['🟫 Change the floor',paint('floor','floor')],...Object.entries(packs).filter(([k])=>!have.includes(k)).map(([k,[n,c]])=>['🛋️ '+n+' · '+c+' 🪙',()=>{coins(-c);have.push(k);keepLife();drawBuilding(b);decorate0(b)},record<c]),...(life.home!==b.id?[['🏡 Make this my home',()=>{life.home=b.id;keepLife();for(let q of buildings)if(q.sale&&q.g)drawBuilding(q);resume()}]]:[])])}
// ---- furniture ----
function furnish(b,g){let g1=g,put=(k,fn)=>b.sale?pieceIn(b,g1,k,U=>{g=U;try{fn()}finally{g=g1}}):fn();b.units={}
let w=(b.w||14)/2,d=(b.d||12)/2,tint=b.paint?.roof||b.roof,P=(fx,fz)=>group(fx*(w-2.2),.1,fz*(d-2),g),at=(x,z)=>group(x,.1,z,g)
let bed=(q,c)=>{slab(q,0,.35,0,2.3,.4,3.3,'#a8703f',.06);slab(q,0,.66,.1,2.1,.36,3,'#ffffff',.12);slab(q,0,.8,.6,2.16,.22,2.05,c,.1);for(let j of [-1,1])slab(q,j*.52,.92,-1.1,.85,.22,.55,'#ffffff',.1);slab(q,0,1,-1.62,2.4,1.5,.18,'#a8703f',.08);motif(q,0,1.35,-1.5,.24,'heart',c)}
let crib=q=>{slab(q,0,.5,0,1.8,.16,1.2,'#ffffff',.04);slab(q,0,.64,0,1.6,.16,1,'#bfe3ff',.06);for(let k=0;k<7;k++)for(let j of [-1,1])block(-.84+k*.28,.85,j*.58,.06,.8,.06,'#ffffff',q);for(let j of [-1,1])block(0,1.27,j*.58,1.8,.08,.1,'#ffb9d2',q);plush(q,.4,.95,0,.2,'bear')}
let rug=(q,r,c)=>{tube(q,0,.02,0,r,.04,c);tube(q,0,.03,0,r*.75,.04,pale(c,.4))}
let table=(q,c,r=1)=>{tube(q,0,.85,0,r,.1,c);tube(q,0,.42,0,.12,.84,dark(c,.8));tube(q,0,.05,0,r*.5,.08,dark(c,.8))},chair=(q,x,z,ry,c)=>{let k=group(x,0,z,q);k.rotation.y=ry;slab(k,0,.5,0,.62,.1,.62,c,.04);slab(k,0,.95,-.28,.62,.85,.09,c,.04);for(let i of [-1,1])for(let j of [-1,1])block(i*.25,.25,j*.25,.07,.5,.07,dark(c,.7),k)}
let counter=(q,n,c)=>{for(let k=0;k<n;k++){slab(q,(k-(n-1)/2)*1.2,.5,0,1.18,1,.9,c,.04);ball((k-(n-1)/2)*1.2+.4,.65,.47,.05,GOLD,q)}slab(q,0,1.05,.02,n*1.2+.1,.12,1.02,'#fffaf0',.03)}
let screen=(q,W,H,c)=>{slab(q,0,1.5,0,W,H,.12,'#1d1b26',.04);glow(slab(q,0,1.5,.07,W-.2,H-.2,.02,c,.01),c,.4);slab(q,0,.45,0,W*.9,.6,.6,'#a8703f',.05)}
if(b.shop){
let desk=c=>{let q=at(0,-d+1.8);counter(q,5,c);return q}
furnishOut(b,g,w,d);if(b.id==='rides')showroom(g,w,d)
if(b.id==='adoption'){for(let k=0;k<3;k++)crib(at(-w+2+k*2.5,-4.2));rug(at(0,.8),3,'#ffb38a');for(let k=0;k<3;k++)plush(at(5+k*1.1,-4.4),0,.5,0,.4,['bear','bunny','duck'][k]);for(let j of [-1,1]){let q=at(j*(w-1.6),1.5);q.rotation.y=-j*Math.PI/2;slab(q,0,.42,0,3,.5,1.1,'#ff8a5c',.14);slab(q,0,.95,-.45,3,.9,.3,'#ff8a5c',.14)}for(let k=0;k<7;k++)motif(at(-4.5+k*1.5,-d+.4),0,1.5+.35*(k%2),0,.32,'heart',colorways[(k*3)%12])}
if(b.id==='nursery'){for(let k=0;k<3;k++)crib(at(-w+2+k*2.5,-3.6));rug(at(3,1),2.6,'#ffd34d');for(let k=0;k<4;k++)plush(at(2+k*.9,1.3-(k%2)),0,.5,0,.4,['bunny','cat','panda','frog'][k]);let s=at(w-2.4,-3.6);for(let y of [.5,1,1.5]){slab(s,0,y-.3,0,2.4,.08,.6,'#a8703f',.02);for(let k=0;k<4;k++)slab(s,-.9+k*.6,y-.08,0,.34,.34,.34,['#ff5e7e','#38bdf8','#ffd34d','#7ddc6c'][k],.05)}}
if(b.id==='school'){let q=at(0,-d+.6);slab(q,0,1.8,0,7,2,.14,'#2f6b4f',.04);slab(q,0,1.8,-.04,7.3,2.3,.12,'#a8703f',.04);for(let k=0;k<3;k++)motif(q,-2+k*2,1.8,.12,.4,['star','sun','heart'][k],'#ffffff');for(let r=0;r<2;r++)for(let k=-2;k<3;k++){let t=at(k*3.4,1+r*2.8);slab(t,0,.8,0,1.5,.1,.9,'#e8b878',.03);for(let j of [-1,1])block(j*.6,.4,0,.08,.8,.7,'#8d92a3',t);chair(t,0,.9,Math.PI,['#38bdf8','#ff8fc8','#ffd34d'][(k+2)%3])}slab(at(4.4,-3.4),0,.5,0,2.4,1,1,'#a8703f',.05)}
if(b.id==='bakery'||b.id==='icecream'){let q=desk(b.roof);for(let k=0;k<5;k++)b.id==='bakery'?motif(q,-2.2+k*1.1,1.4,0,.26,['cake','donut'][k%2],colorways[k*2+1],'#ff4f6d'):(mesh(new T.ConeGeometry(.16,.45,10),'#d99a5b',-2.2+k*1.1,1.32,0,q).rotation.x=Math.PI,egg(q,-2.2+k*1.1,1.66,0,.22,.22,.22,['#ffb3d4','#7a4a33','#b8f2d9','#7dd3fc','#fff0a0'][k]));for(let k of [-1,1]){let t=at(k*(w-3),2);table(t,'#ffffff',.9);chair(t,0,1.4,Math.PI,b.roof);chair(t,0,-1.4,0,b.roof)}if(b.id==='bakery'){let o=at(w-2,-d+1.4);slab(o,0,1.1,0,1.8,2.2,1.3,'#8d92a3',.08);glow(slab(o,0,.9,.67,1.3,.8,.05,'#ff9a3d',.05),'#ff7a1a',.7)}}
if(b.id==='arcade')for(let k=0;k<6;k++){let q=at(-w+1.6+(k%3)*2.1+(k>2?w*.72:0),-d+1.6),c=['#ff5e9c','#38bdf8','#ffd34d'][k%3];slab(q,0,1.1,0,1.3,2.2,1,c,.08);glow(slab(q,0,1.55,.51,1,.8,.04,'#0f172a',.04),['#22d3ee','#a855f7','#4ade80'][k%3],.7);slab(q,0,1,.65,1.2,.14,.5,'#1d1b26',.04);ball(-.25,1.15,.7,.09,'#ff3d5e',q);slab(q,0,2.35,.1,1.3,.4,.9,'#ffffff',.06)}
if(b.id==='pets'){desk('#16a34a');for(let k=0;k<6;k++){let a=animals[k*3%animals.length],q=at((k<3?-1:1)*(w-1.8),-2.4+(k%3)*2.6);slab(q,0,.15,0,1.7,.3,1.5,'#c08a52',.1);slab(q,0,.33,0,1.4,.12,1.2,'#ffb9d2',.05);plush(q,0,.72,0,.5,a).rotation.y=k<3?1.2:-1.2}}
if(b.id==='office'){desk('#3b82f6');for(let j of [-1,1]){let q=at(j*(w-2.4),1);slab(q,0,.8,0,2,.1,1,'#e8b878',.03);screen(at(j*(w-2.4),.7),1,.6,'#7dd3fc');chair(q,0,1.2,Math.PI,'#4b5563')}}
if(b.id==='library'){for(let j of [-1,0,1]){let q=at(j*(w-2.6)*.95,-d+.8);slab(q,0,1.5,0,3.6,3,.7,'#8a5a3b',.05);for(let y=0;y<3;y++)for(let k=0;k<11;k++)slab(q,-1.55+k*.31,.6+y*.95,.12,.22,.6+.12*((k*7+y)%3),.55,colorways[(k*5+y*3)%12],.02)}rug(at(0,1),2.6,'#a78bfa');for(let k=0;k<5;k++){let a=k*1.256;egg(at(Math.sin(a)*2.2,1+Math.cos(a)*2.2),0,.25,0,.55,.28,.55,colorways[k*2])}let r=at(0,-1.4);slab(r,0,.7,0,1.2,.14,1.1,'#a8703f',.05);slab(r,0,1.4,-.5,1.2,1.4,.12,'#a8703f',.05)}
return}
let have=b.family?['bedroom','kitchen','living','bath']:b.owner?['bedroom','kitchen','living']:life.owned.includes(b.id)?life.packs[b.id]||[]:['bedroom','kitchen','living']
rug(at(0,.6),Math.min(w,d)*.42,tint)
if(have.includes('bedroom')){put('bed',()=>bed(P(-1,-.86),tint));put('wardrobe',()=>{let q=group(-(w-2.2)+3.4,.1,-d+1,g);slab(q,0,1.4,0,1.7,2.8,.9,'#c08a52',.06);for(let j of [-1,1]){slab(q,j*.41,1.4,.46,.76,2.5,.06,'#e0ab72',.03);ball(j*.1,1.4,.52,.05,GOLD,q)}})}
if(have.includes('kitchen')){put('kitchen',()=>{let q=group(w-3.4,.1,-d+1,g);counter(q,3,'#ffffff');slab(q,0,1.13,0,.9,.05,.7,'#2a2833',.02);for(let j of [-1,1])tube(q,j*.22,1.17,0,.15,.03,'#ff6b57');slab(q,2.35,1.2,0,1.1,2.4,1,tint,.08);block(1.95,1.4,.53,.05,.7,.06,'#ffffff',q)});put('table',()=>{let t=group(w-3.6,.1,-d+4.4,g);table(t,'#e8b878',.95);chair(t,-1.4,0,Math.PI/2,tint);chair(t,1.4,0,-Math.PI/2,tint);motif(t,0,1.1,0,.24,'cake','#ff8fc8','#ff3d5e')})}
if(have.includes('living'))put('living',()=>{let q=P(-1,.55);q.rotation.y=Math.PI/2;slab(q,0,.42,0,3,.5,1.2,tint,.14);slab(q,0,.95,-.5,3,.9,.35,tint,.14);for(let j of [-1,1]){slab(q,j*1.45,.65,0,.35,.7,1.2,tint,.12);slab(q,j*.6,.85,-.2,.6,.5,.25,pale(tint,.6),.1)}let s=group(-(w-2.2)+3.6,.1,(d-2)*.55,g);s.rotation.y=-Math.PI/2;screen(s,2,1.2,'#58c7ff')})
if(have.includes('bath'))put('tub',()=>{let q=P(1,.5);slab(q,0,.5,0,1.5,.9,2.8,'#ffffff',.28);slab(q,0,.9,0,1.15,.12,2.4,'#9be3ff',.05);for(let k=0;k<9;k++)egg(q,Math.sin(k*2.4)*.4,1,Math.cos(k*1.7)*.95,.2,.17,.2,'#ffffff');motif(q,.1,1.25,.5,.2,'duck');strand(q,[[0,.9,-1.4],[0,1.35,-1.4],[0,1.35,-1.1]],.05,SILVER)})
if(have.includes('games'))put('games',()=>{let q=group(-.15*(w-2.2),.1,-d+1,g);slab(q,0,1.1,0,1.2,2.2,.9,'#7c3aed',.08);glow(slab(q,0,1.5,.47,.95,.75,.04,'#0f172a',.04),'#22d3ee',.7);slab(q,0,1,.6,1.1,.12,.45,'#1d1b26',.04);ball(-.2,1.13,.62,.08,'#ff3d5e',q)})
if(have.includes('music'))put('music',()=>{let q=group(.32*(w-2.2),.1,-d+1.1,g);egg(q,0,.75,0,.42,.4,.12,'#ff5e7e');egg(q,0,1.2,0,.3,.28,.11,'#ff5e7e');slab(q,0,1.85,0,.1,1.1,.07,'#8a5a3b',.02);let r=group(1.1,0,.2,q);tube(r,0,.45,0,.42,.6,tint);tube(r,0,.77,0,.4,.04,'#ffffff');turn(tube(r,.55,1.05,0,.3,.03,GOLD),.2)})
if(b.family)crib(at(.6,-4.9))
b.nursery=nurseryFor(b);if(have.includes('crib')||b.nursery&&!b.family)put('nap',()=>crib(P(.95,-.1)));if(b.nursery)furnishNursery(b,g,put)
if(have.includes('pool')){let q=group(poolX(b),0,0,g);slab(q,0,.05,0,7,.16,9,'#f1e4cf',.05);slab(q,0,.12,0,5.4,.12,7.4,'#ffffff',.05);slab(q,0,.16,0,5,.1,7,'#4cc9f5',.04);let r=turn(hoop(q,1,.32,1.5,.7,.24,'#ff8fc8'),Math.PI/2);motif(q,-1,.5,-1.6,.5,'duck')}}
// ---- pets ----
function setPet(){if(pet){townRoot?.remove(pet.g);clearModel(pet.g);pet=null}if(!life.pet||!townRoot)return;let g=group(hero.position.x+1.5,0,hero.position.z+1,townRoot);lite=true;try{plush(g,0,.27,0,.32,life.pet)}finally{lite=false}fuse(g);pet={g,hop:0}}
function petTick(dt,p){if(!pet)return;let g=pet.g,dx=p.x-g.position.x,dz=p.z-g.position.z,d=Math.hypot(dx,dz);if(d>45){g.position.set(p.x+2,0,p.z+2);return}if(inRide()&&vehicle){let v=new T.Vector3(0,gear==='car'?1.02:.12,gear==='car'?1.75:-1.4).applyMatrix4(vehicle.matrixWorld);g.position.copy(v);g.rotation.y=rideTurn+Math.PI;return}
if(d>2.1){let s=Math.min(d*3,13)*dt;g.position.x+=dx/d*s;g.position.z+=dz/d*s;pet.hop+=dt*11;g.rotation.y=Math.atan2(dx,dz)}else pet.hop+=dt*2.5;g.position.y=Math.abs(Math.sin(pet.hop))*(d>2.1?.42:.05)}
// ---- every tick in the neighborhood ----
function lifeTick(dt,p){
if(!life.started&&!asked&&!life.break&&timer>1.2){asked=true;askStart();return}
if(byeTick(dt))return;stayPut(dt,p);swimTick(dt,p);if(act)return;townTick(p);questTick(dt,p);petTick(dt,p)
if(life.started&&life.age<3&&!life.did.steps){let v=(+held.has('a')||+held.has('d')||+held.has('w')||+held.has('s'))?dt:0;if((crawled+=v)>7)achieve('steps')}
near=null;let best=9;if(p.y<3&&!quest)for(let o of doings){let d=Math.hypot(o.x-p.x,o.z-p.z),far=d>=o.r;if(o.baby&&holding)d-=3;if(!far&&d<best&&(!o.show||o.show())){best=d;near=o}}
let text=near?(typeof near.label==='function'?near.label():near.label):'';if($('do').textContent!==text)$('do').textContent=text;$('do').hidden=!near||!!act}
function doIt(){if(!run||!party||!near||act)return;if(near.b.id!=='market')putDown(true);let o=near;if(inRide()&&!/Buy/.test($('do').textContent)&&!o.b.owner)equip('walk');o.go()}
function mapMenu(){if(little()&&life.family)return outing?goHome():outingMenu();if(little())return say('A family is coming to meet you!',2);let go=(x,z)=>()=>{resume();drive([x,z],{with:folk.filter(f=>f.place?.mode==='follow').slice(0,3)})},spot=b=>go(b.x,b.z+(b.d||12)/2+(b.park==='lake'?-6:b.shop||b.park?3:9)),icons={adoption:'🧡',rides:'🚗',diner:'🍝',market:'🛒',soccer:'⚽',nursery:'🍼',school:'✏️',bakery:'🧁',arcade:'🕹️',pets:'🐾',office:'💼',icecream:'🍦',library:'📚',playground:'🛝',pond:'🏖️',stage:'🎓',garden:'🥕',skate:'🛹'}
menu('Where to?','You can also walk, drive or fly there.',[...(mine()?[['🏡 My home',spot(mine())]]:[]),...(famHouse()?[['👪 Family home',spot(famHouse())]]:[]),['👗 Style City',()=>{resume();drive([0,FASH.z+36],{with:folk.filter(f=>f.place?.mode==='follow').slice(0,3)})}],['🌀 Land of Lost Socks',()=>{resume();drive([LAND.x,LAND.z+36],{with:folk.filter(f=>f.place?.mode==='follow').slice(0,3)})}],['🎉 Party meadow',go(0,7)],['🏘️ Houses for sale',go(0,-82)],...Object.keys(icons).map(k=>{let b=buildings.find(q=>q.id===k);return [icons[k]+' '+b.name.toLowerCase().replace(/\b./g,c=>c.toUpperCase()),spot(b)]}),['👋 Bot neighbors',go(0,146)]])}
// ---- how the body looks at each age, after the normal pose ----
function lifeFrame(dt){
let rig=hero.userData.rig,{body,head,arms,legs}=rig;if(!party){head.scale.setScalar(.9);return}
let s=bodySize(),moving=held.has('w')||held.has('a')||held.has('s')||held.has('d');head.scale.setScalar(.9*headSize());head.rotation.x=0;body.rotation.order='YXZ'
propTick();if(inRide()&&hero.userData.sat)return
body.scale.setScalar(s);body.rotation.x=0;body.position.z=0;body.position.x=0;body.position.y*=s
// turn smoothly, lean into the walk and swing the shoulders a little
let turn0=((angle-facing+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;facing+=turn0*Math.min(1,dt*14);body.rotation.y=facing+Math.PI;body.rotation.z=0;if(moving&&!hero.position.y&&!act){body.rotation.y+=Math.sin(stride*12)*.1;body.rotation.z=Math.sin(stride*12)*.035;body.rotation.x=life.started&&life.age>=65?0:.07}
let glideNow=act?.kind==='glide'
if(glideNow){sitDown(hero,false,timer,act.pose!=='board');body.rotation.y=angle+Math.PI;body.position.y=-.5*s;if(act.pose==='board'){legs.forEach((l,i)=>{l.rotation.set(i?.35:-.35,0,0);l.userData.knee.rotation.x=.35});arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*1.2));body.position.y=.12;body.rotation.y=angle+Math.PI/2}if(act.pose==='swim'){body.rotation.x=1.35;body.position.y=.1}}
else if(life.started&&life.age<3&&!hero.position.y){// crawling
let t=timer*9,k=moving?Math.sin(t):0;body.rotation.x=1.25;let f=new T.Vector3(0,0,-.85*s).applyAxisAngle(new T.Vector3(0,1,0),angle+Math.PI);body.position.set(f.x,.12*s,f.z)
head.rotation.x=-1.05;arms.forEach((a,i)=>{let q=i?1:-1;a.rotation.set(-1.35+k*q*.45,0,q*.12);a.userData.elbow.rotation.set(0,0,0);if(a.userData.sock)a.userData.sock.visible=false});legs.forEach((l,i)=>{let q=i?-1:1;l.rotation.x=-1.25+k*q*.4;l.userData.knee.rotation.x=1.5})}
else{for(let a of arms)if(a.userData.sock)a.userData.sock.visible=true;if(life.started&&life.age>=65){body.rotation.x=.12;head.rotation.x=-.1;arms[1].rotation.set(moving?Math.sin(timer*8)*.25-.25:-.25,0,.1);arms[1].userData.elbow.rotation.set(.1,0,0);arms[1].userData.sock&&(arms[1].userData.sock.visible=false)}}
shadow.scale.setScalar(.4+.6*s);swimFrame(dt);strollerFrame(dt);arrangeFrame()}
function lifeCam(dt=.016){let inside=buildings.some(b=>b.here)?1:0;camClose+=(inside-camClose)*.08;let s=.62+.38*bodySize();return [(6.3+camClose*3.2)*s,(10-camClose*3.4)*s,s]}
Object.assign(lines,{grew:["Happy birthday, {you}!","Look at you! So different!","Time flies!","Can I have some cake?"],
baby:["Awww, tiny {you}!","Peekaboo!","Who's a cute baby?","Goochie goo!"],kidline:["Tag, you're it!","Race you to the slide!","Want to go to the arcade?"],elderline:["Tell me a story, {you}!","You are so wise.","I want a cane like that!"],
town:["I love this neighborhood!","Have you seen the castle?","The lake is so pretty today.","The bakery smells AMAZING.","I'm saving up for the Sock Mansion.","Come ring my doorbell sometime!","Did you visit the pet shop?"],
house:["Nice house, {you}!","Housewarming party!","Can I have my own room?"],door:["Oh hi {you}! Come in!","Welcome to my house!","I was just folding socks.","You came to visit me!"],story:["What a great story!","Tell it again!","And then what happened?"]})
const townTalk=()=>life.started&&life.age<6&&Math.random()<.5?'baby':life.started&&life.age<18&&Math.random()<.4?'kidline':life.started&&life.age>=65&&Math.random()<.5?'elderline':inMeadow(hero.position)?'party':'town'
// bots stroll near you: in the meadow, or along the closest street
// bots party with you in the meadow; everywhere else they are at home with their own families
const botHouse=b=>buildings.find(q=>q.owner===b.name)
function strollGoal(b){let h=botHouse(b);if(guests.includes(b.name)){let p=hero.position;return [p.x+rnd(-2.6,2.6),p.z+rnd(-.6,2.2)]}if(inMeadow(hero.position)||!h)return [rnd(-24,24),rnd(-24,20)];b.home=true;return [h.x+rnd(-4.5,4.5),h.z+rnd(-1.5,3.6)]}
function strollCheck(b){if(b.bonk||b.calling!=null)return;if(guests.includes(b.name)){if(b.pos.distanceTo(hero.position)>14)b.pos.set(hero.position.x+rnd(-2,2),0,hero.position.z+1.5);return}let p=hero.position,h=botHouse(b);if(!h)return;let home=Math.abs(b.pos.x-h.x)<7&&Math.abs(b.pos.z-h.z)<14,here=inMeadow(b.pos);if(inMeadow(p)?!here:!home&&Math.hypot(b.pos.x-p.x,b.pos.z-p.z)>12||!home&&!here){let g=strollGoal(b);b.pos.set(g[0],0,g[1]);b.goal=null;b.v=0}}
