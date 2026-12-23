// The people in your life: the family that adopts you, classmates who grow up with you, and who you marry.
// Classmates are always exactly your age. Dating and weddings only exist from age 20.
const MARRY=20
const families=[
{id:'maple',name:'Maplewood',x:-138,wall:'#ffe0b8',roof:'#c2553f',about:'They bake pancakes every Sunday.',hello:'Hi little one! We make pancakes every Sunday. Want some?',people:[
 {id:'maple1',name:'Mom Rosa',gap:28,tint:'#ff9852',look:[3,4,1,1,0,1,0,0],outfit:{fit:'cardigan:1:0',bottom:'jeans:7:0'}},
 {id:'maple2',name:'Dad Theo',gap:30,tint:'#c2553f',look:[2,3,1,2,1,2,0,0],outfit:{fit:'sweater:10:0',bottom:'cargos:13:0'}},
 {id:'maple3',name:'Big bro Benji',gap:3,tint:'#ffcf3d',look:[2,1,1,3,1,5,0,0],outfit:{fit:'striped:2:4',bottom:'jeans:7:0'}}]},
{id:'sky',name:'Skylark',x:-56,wall:'#cfe6ff',roof:'#6d5bd0',about:'Two moms, a telescope and a very big couch.',hello:'Hello sweetheart! We look at the stars every night. Come see them with us!',people:[
 {id:'sky1',name:'Mama Jo',gap:27,tint:'#8b7bff',look:[4,2,0,0,0,1,0,0],outfit:{fit:'bighoodie:8:2',bottom:'sweats:14:0'}},
 {id:'sky2',name:'Mommy Ivy',gap:29,tint:'#ff8fc8',look:[0,4,3,1,3,0,0,0],outfit:{fit:'offshoulder:11:0',bottom:'flares:14:0'}},
 {id:'sky3',name:'Sister Luna',gap:5,tint:'#58d5ff',look:[3,5,0,4,0,2,0,0],outfit:{fit:'sweater:6:0',bottom:'pleated:8:0'}}]},
{id:'river',name:'Rivers',x:56,wall:'#c9f2e0',roof:'#1f8f86',about:'Dad, Grandma, and a boat with a silly name.',hello:'Ahoy, tiny sailor! There is room for one more in our boat!',people:[
 {id:'river1',name:'Dad Sam',gap:31,tint:'#34c5af',look:[1,3,3,2,4,1,0,0],outfit:{fit:'striped:14:0',bottom:'cargos:12:0'}},
 {id:'river2',name:'Grandma Pearl',gap:62,tint:'#b9bfd6',look:[1,2,0,1,2,2,0,0],outfit:{fit:'cardigan:9:0',bottom:'sweats:13:0'}},
 {id:'river3',name:'Big sis Wren',gap:6,tint:'#7ddc6c',look:[1,0,2,2,2,5,0,0],outfit:{fit:'bighoodie:4:0',bottom:'jeans:15:0'}}]},
{id:'honey',name:'Honeywell',x:138,wall:'#fff0a8',roof:'#e08a1e',about:'They sing at breakfast. Loudly.',hello:'La la laaa! Oh, look at that smile! Come sing with us!',people:[
 {id:'honey1',name:'Mom Nia',gap:26,tint:'#fda41c',look:[4,1,0,3,5,2,0,0],outfit:{fit:'cami:2:0',bottom:'flares:13:0'}},
 {id:'honey2',name:'Dad Omar',gap:28,tint:'#8a5a3b',look:[3,3,0,3,4,1,0,0],outfit:{fit:'sweater:4:0',bottom:'jeans:14:0'}},
 {id:'honey3',name:'Big bro Jax',gap:4,tint:'#ff5e7e',look:[4,1,0,1,1,3,0,0],outfit:{fit:'bighoodie:1:0',bottom:'cargos:15:0'}}]}]
const classmates=[
{id:'juno',name:'Juno',at:'library',job:'writes storybooks',likes:'dragons and rainy days',tint:'#b58cff',wed:'dress',look:[2,0,4,0,0,0,0,0],outfit:{fit:'offshoulder:9:0',bottom:'jeans:15:0'}},
{id:'kai',name:'Kai',at:'skate',job:'teaches skateboarding',likes:'loud music and quiet sunsets',tint:'#34c5af',wed:'suit',look:[1,1,0,2,2,4,0,0],outfit:{fit:'bighoodie:5:0',bottom:'cargos:15:0'}},
{id:'sol',name:'Sol',at:'garden',job:'grows giant pumpkins',likes:'bugs, mud and sunflowers',tint:'#ffcf3d',wed:'suit',look:[4,3,0,3,1,2,0,0],outfit:{fit:'striped:3:0',bottom:'sweats:13:0'}},
{id:'remy',name:'Remy',at:'pond',job:'takes care of the lake',likes:'shells and pirate stories',tint:'#31c3ff',wed:'suit',look:[3,4,3,4,1,5,0,2],outfit:{fit:'sweater:7:0',bottom:'jeans:14:0'}},
{id:'nova',name:'Nova',at:'arcade',job:'builds arcade games',likes:'robots and spicy noodles',tint:'#ff5e9c',wed:'dress',look:[0,5,5,1,5,3,0,0],outfit:{fit:'cami:10:0',bottom:'pleated:15:0'}},
{id:'ash',name:'Ash',at:'bakery',job:'decorates cakes',likes:'frosting, naps and cats',tint:'#ff9852',wed:'dress',look:[5,2,2,0,3,1,0,0],outfit:{fit:'cardigan:11:0',bottom:'flares:8:0'}}]
// the boys: short hair, plain faces, a straighter body, their own clothes. Hair 6 messy, 7 spiky, 8 fade, 9 side part. Face 6 calm, 7 grin.
const guys={maple2:[9,1,7,'polo:4:0','jeans:14:0','beard'],maple3:[6,1,6,'bighoodie:1:0','cargos:12:0'],river1:[6,3,7,'striped:7:0','cargos:13:0','beard'],honey2:[8,0,7,'sweater:4:0','jeans:14:0','goatee'],honey3:[7,0,6,'tee:0:0','cargos:15:0'],kai:[7,0,7,'bighoodie:5:0','cargos:15:0'],sol:[8,0,7,'striped:3:0','jeans:7:0'],remy:[6,3,6,'sweater:7:0','jeans:14:0']}
function makeGuy(p,[hair,shade,mood,fit,bottom,beard]){p.boy=true;p.beard=beard;p.look=[...p.look];p.look[1]=hair;p.look[2]=shade;p.look[5]=mood;p.outfit={fit,bottom}}
for(let p of [...families.flatMap(f=>f.people),...classmates])if(guys[p.id])makeGuy(p,guys[p.id])
const famHomes=families.map(f=>({id:'fam_'+f.id,family:f.id,name:f.name+' family house',x:f.x,z:-144,wall:f.wall,roof:f.roof,w:16}))
Object.assign(lines,{
famhi:["There's my {you}!","We love you, {you}!","Did you eat something?","Come here, hug time!","I'm so proud of you.","Best family ever!"],
adopted:["Welcome to the family, {you}!","You are ours forever!","Group hug!"],
matehi:["Hey {you}!","Want to hang out?","I was hoping I'd see you!","Guess what happened today!"],
spousehi:["Hi love!","I'm so happy we met at school.","Dinner at our place tonight?","You're my favorite person."],
cheer:["Hooray!!!","Woohoo!","I'm crying!","So beautiful!","Best wedding EVER!"]})
let folk=[],withMe=[],visit=null,centered=false,famTurn=Math.floor(rnd(0,4)),nearFolk=null,weds=[]
life.friends??={}
let myFam=()=>families.find(f=>f.id===life.family)
const mateOf=id=>classmates.find(c=>c.id===id),famHouse=()=>buildings.find(b=>b.family===life.family),ourPlace=()=>mine()||famHouse(),center=()=>buildings.find(b=>b.id==='adoption')
const hearts=id=>life.friends[id]||0
function resetFolk(){resetSwim();resetKids();resetComers();resetFriends();floats=[];$('skipact').hidden=true;resetOutings();resetCare();folk=[];withMe=[];visit=null;centered=false;nearFolk=null;weds=[];if(!$('talkto').hidden)$('talkto').hidden=true}
// grown.js-style hook: called whenever your age changes
function ageHook(){holding=holding2=null;strolled=[];hang=null;guests=[];schoolDay=false;if(life.age>=CARE_UNTIL)putDown(true);life.friends??={};centered=false;if(life.age<MARRY){life.spouse=null;life.date=null}if(life.age<6)withMe=[]}
// ---- bodies ----
// every boy wears a boy's haircut, a natural hair color, and boys' colors
const boyTops={0:14,9:7,10:6,11:4,12:15},boyPants={0:14,1:13,2:14,3:4,9:14,10:7,11:15,12:14}
function boyClothes(o){let fix=(v,map)=>{if(!v)return v;let [id,c,...rest]=v.split(':');return [id,map[c]??c,...rest].join(':')},f=(o?.fit||'tee:7:0').split(':')[0],b=(o?.bottom||'jeans:14:0').split(':')[0];return {...o,fit:/cami|corset|offshoulder|cardigan/.test(f)?'bighoodie:7:0':fix(o?.fit||'tee:7:0',boyTops),bottom:/pleated|flares|skirt|short|oneleg/.test(b)?'jeans:14:0':fix(o?.bottom||'jeans:14:0',boyPants)}}
function boyLook(l){l=[...l];if(l[1]<6)l[1]=6+l[1]%4;if(l[2]>3)l[2]=l[2]===4?0:1;if(l[5]<6)l[5]=6+l[5]%2;return l}
function dressFor(p,look0){let mineNow=[look,outfit,trial,color,pattern,face],root,age=ageOf(p);try{lite=true;look=p.boy?boyLook(p.look):p.look;outfit=p.boy&&!p.show?boyClothes(p.outfit):p.outfit;trial=null;boyBody=!!p.boy;faceHair=age>=20?p.beard||'':'';if(look0)weddingBase(look0);root=group(0,0,0,townRoot);root.userData.bot=root.userData.noSocks=true;root.userData.silver=age>=62;buildPerson(root);root.userData.rig.head.scale.multiplyScalar(headAt(age));bake(root);if(p.wear)wearJob(root.userData.rig.body,p.wear);if(look0)wedClothes(root.userData.rig.body,look0)}finally{lite=boyBody=false;faceHair='';[look,outfit,trial,color,pattern,face]=mineNow}return root}
const ageOf=p=>p.mykid?kidAge(p.k):p.waiting!==undefined?p.age0:p.role?p.age:p.gap?life.age+p.gap:life.age
const bodyKey=p=>{let a=ageOf(p);return (a>=62?'e':a>=20?'a':a>=13?'t':a>=6?'k':'b')+(weds.includes(p.id)?'w':'')}
function addFolk(p,x,z){let f={...p,p,key:bodyKey(p),pos:new T.Vector3(x,0,z),clock:rnd(0,9),dir:Math.PI,wait:rnd(0,2),goal:null,quiet:0,stuck:0};f.root=dressFor(p,weds.includes(p.id)&&p.wed);sign(p.name,2.95,f.root);f.tag=f.root.children.at(-1);f.tag.scale.set(1.9,.41,1);f.dot=mesh(new T.CircleGeometry(.5,20),ink,x,.05,z,townRoot);f.dot.rotation.x=-Math.PI/2;f.dot.material.transparent=true;f.dot.material.opacity=.28;folk.push(f);return f}
function dropFolk(f){hush(f);f.root.removeFromParent();clearModel(f.root);f.dot.removeFromParent();clearModel(f.dot);folk=folk.filter(q=>q!==f)}
// plain clothes underneath, so the dress or suit sits on top
function weddingBase(kind){let o={...outfit};for(let s of Object.keys(o))if(!/^(face|feet|phones)$/.test(s)&&!/^h_/.test(s))delete o[s];if(kind==='dress')o.fit='cami:12:0';look=[...look];look[3]=5;look[4]=kind==='suit'?5:look[4];outfit=o}
function wedClothes(body,kind){
if(kind==='dress'){let g=group(0,0,0,body),s=lathe(g,0,0,0,[[.74,.06],[.66,.3],[.5,.65],[.36,.95],[.265,1.2],[.3,1.36],[.35,1.5]],'#ffffff');s.scale.z=.86;both(s);for(let k=0;k<16;k++){let a=k*Math.PI/8;egg(g,Math.sin(a)*.72,.1,Math.cos(a)*.62,.12,.07,.12,'#ffe3f0')}hoop(g,0,1.2,0,.27,.03,'#ffc2dd').rotation.x=Math.PI/2
for(let k=0;k<9;k++){let a=-1.5+k*.375;egg(g,Math.sin(a)*.36,2.3,Math.cos(a)*.3,.07,.06,.07,k%2?'#ffffff':'#ff9bc4')}let v=puff(g,0,0,-.4,outline([[-.3,2.32],[.3,2.32],[.52,.9],[-.52,.9]]),.02,'#ffffff',.02);v.material.transparent=true;v.material.opacity=.72;v.userData.keep=true}
if(kind==='suit'){let g=group(0,0,0,body),s=lathe(g,0,0,0,[[.37,.86],[.33,1.15],[.35,1.36],[.37,1.5],[.26,1.6]],'#24233c');s.scale.z=.74;both(s);slab(g,0,1.33,.265,.16,.36,.03,'#ffffff',.02);for(let j of [-1,1]){let c=slab(g,j*.07,1.52,.3,.12,.09,.05,'#ff5e8a',.03);c.rotation.z=j*.35;egg(g,j*.2,1.42,.26,.05,.05,.03,'#ff9bc4')}ball(0,1.52,.33,.035,'#c2336a',g)}
// a bouquet
let q=group(0,1.12,.42,body);mesh(new T.ConeGeometry(.09,.3,10),'#58bd6e',0,-.12,0,q).rotation.x=Math.PI;for(let k=0;k<7;k++){let a=k*.9;egg(q,Math.sin(a)*.1*(k>0),.06+(k===0)*.05,Math.cos(a)*.1*(k>0),.075,.07,.075,['#ff8fc8','#ffffff','#ffd34d'][k%3])}}
// ---- where everyone is ----
function placeOf(p,i){if(p.show)return {mode:'care'};if(p.nanny&&!(act?.kind==='scene'&&act.cast.some(f=>f.p===p)))return nannyPlace(p);if(act?.kind==='scene'&&act.cast.some(f=>f.p===p))return {mode:'care'};if(p.mykid||p.waiting!==undefined)return kidPlace(p);if(p.baby)return babyPlace(p);if(p.role&&!p.play&&!p.kinOf)return townPlace(p);if(act?.kind==='care'&&act.f.p===p||act?.kind==='scene'&&act.cast.some(f=>f.p===p))return {mode:'care'};if(carrier===p.id)return {mode:'carry'}
if(visit&&visit.fam.people.includes(p))return {mode:'visit',b:center(),i}
if(p.play)return soccerPlace(p);if(p.kinOf){let b=buildings.find(b=>b.owner===p.kinOf);if(b)return chorePlace(b,p.spot,false)}if(p.gap&&outing)return tripPlace(i);if(p.gap){let h=famHouse();if(!h)return null;if(p.id===buddy&&life.age<CARE_UNTIL&&buddySpot&&Math.hypot(hero.position.x-h.x,hero.position.z-h.z)>17)return {mode:'roam',x:buddySpot[0],z:buddySpot[1],rx:2.5,rz:1.5};return chorePlace(h,i)}
if(life.age<6)return null
if(withMe.includes(p.id))return {mode:'follow',i:1+withMe.indexOf(p.id)}
if(life.spouse===p.id){let h=ourPlace();if(h)return chorePlace(h,1,false)}
if(life.age<MARRY){let s=buildings.find(b=>b.id==='school');return i<3?{mode:'roam',x:s.x,z:s.z-2.2,rx:9,rz:1.4}:{mode:'roam',x:s.x,z:s.z+12,rx:9,rz:3}}
let b=buildings.find(b=>b.id===p.at);return b.park==='lake'?{mode:'roam',x:b.x-10,z:b.z+25.5,rx:7,rz:1.5}:{mode:'roam',x:b.x,z:b.z+1.5,rx:(b.w||14)/2-3,rz:2.5}}
const cast=()=>[...(visit?visit.fam.people:myFam()?.people||[]).map((p,i)=>[p,i]),...classmates.map((p,i)=>[p,i])].filter(()=>life.started).concat(extraCast().map((p,i)=>[p,i])).concat(townies.map((p,i)=>[p,i]))
let folkWait=0
function folkFrame(dt){
townClock+=dt;dayClock+=dt;if(!party||!townRoot){if(folk.length)resetFolk();return}
let p=hero.position,wed=act?.kind==='wedding',makeOne=true
if((folkWait-=dt)<0){folkWait=.12;let want=cast()
for(let f of [...folk])if(!want.some(([q])=>q===f.p)||f.key!==bodyKey(f.p)){let at=f.pos.clone();dropFolk(f);if(want.some(([q])=>q===f.p)){let n=addFolk(f.p,at.x,at.z);n.goal=f.goal;makeOne=false}}
for(let [q,i] of want){let f=folk.find(f=>f.p===q),s=wed&&(f||!q.role&&q.waiting===undefined)?{mode:'wed'}:placeOf(q,i);if(!s){if(f)dropFolk(f);continue}
if(!f&&makeOne){let x,z;if(s.mode==='chore'||s.mode==='baby'){x=s.x;z=s.z}else if(s.mode==='roam'||s.mode==='play'){x=s.x+rnd(-s.rx,s.rx);z=s.z+rnd(-s.rz,s.rz)}else if(s.mode==='visit'){x=s.b.x+(i-1)*1.3;z=s.b.z+s.b.d/2+2.5+(i%2)*.8}else{x=p.x+rnd(-3,3);z=p.z+3}if(s.mode==='walk'){x=s.x;z=s.z}if(['roam','walk','play','chore','baby'].includes(s.mode)&&Math.hypot(x-p.x,z-p.z)>(q.role?44:62))continue;f=addFolk(q,x,z);makeOne=false}
if(f){if(f.place?.mode!==s.mode||f.place?.x!==s.x)f.goal=null;f.place=s;if(['roam','walk','play','chore','baby'].includes(s.mode)&&Math.hypot(s.x-p.x,s.z-p.z)>(q.role?56:75))dropFolk(f)}}}
let taken=riders().map(b=>b.ride).concat(bots.filter(b=>b.calling!=null).map(b=>b.calling)),free=[0,1,2].filter(k=>!taken.includes(k)),ride=inRide()&&vehicle
for(let f of folk){f.clock+=dt;if(f.quiet>0&&(f.quiet-=dt)<=0)hush(f);let s=f.place,rig=f.root.userData.rig,size=sizeAt(ageOf(f.p)),moving=false;if(!s)continue
f.tag.position.y=2.45*size+.42;if(f.bubble)f.bubble.position.y=2.45*size+.75+f.bubble.scale.y/2
if(s.mode==='wed'||s.mode==='care'){if(f.toolFor)choreTool(f,'');continue}
if(s.mode==='held'){f.root.visible=true;holdKid(f,false);if(f.p.need&&(f.puff=(f.puff||0)-dt)<0){f.puff=.5;floaty(f.root.position.x,2.3,f.root.position.z,Math.random()<.5?'💧':needAsk[f.p.need][0],.4,1)}continue}
if(s.mode!=='chore'&&f.toolFor)choreTool(f,'');if(comer&&comer.f===f){if(f.toolFor)choreTool(f,'');f.arrived=0;f.root.visible=true;comePlace(f,dt,size);continue}
if(s.mode==='baby'){babyMove(f,s,dt);continue}
if(s.mode==='chore'){f.root.visible=true;choreMove(f,s,dt);if(Math.hypot(p.x-f.pos.x,p.z-f.pos.z)>70)f.root.visible=f.dot.visible=false;continue}
if(s.mode==='carry'){let k=[...'wasd'].some(k=>held.has(k));f.pos.copy(p);if(k)f.dir=angle;f.root.visible=f.dot.visible=true;f.root.position.copy(p);f.dot.position.set(p.x,.12,p.z);pose(f.root,f.clock,k,false,f.dir,false);rig.body.scale.setScalar(size);holdHero(f,k,f.clock);continue}
if(s.mode==='follow'&&ride){let k=free.shift(),q=seatsOf[gear][k];f.root.visible=!!q;f.dot.visible=false;f.pos.copy(p);if(q){let K=rideScale();rig.body.scale.setScalar(K*Math.max(.7,size));rig.body.position.set(0,0,0);f.root.quaternion.copy(vehicle.quaternion);f.root.position.copy(new T.Vector3(q[0],q[1]-.95*Math.max(.7,size),q[2]).applyMatrix4(vehicle.matrixWorld));sitDown(f.root,false,f.clock,p.y>3)}f.wasRide=true;continue}
if(f.wasRide){f.wasRide=false;f.root.quaternion.identity();f.pos.set(p.x+1.8,0,p.z+1)}
let gx,gz,pace=3
if(s.mode==='walk'){if(f===nearFolk)f.p.off-=dt;let w=onWalk(f.p);f.pos.x=w.x;f.pos.z=w.z;moving=w.moving&&f!==nearFolk;if(moving)f.dir=w.dir;gx=null}
else if(s.mode==='follow'){let a=2.3+s.i*.9,side=s.i%2?1:-1;gx=p.x+side*(1.5+.4*s.i);gz=p.z+1.1;let d=Math.hypot(gx-f.pos.x,gz-f.pos.z);pace=d>4?14:Math.max(4.5,walkSpeed());f.stuck=d>7?f.stuck+dt:0;if(d>32||f.stuck>2.5){f.pos.set(gx,0,gz);keepOut(f.pos,.4);f.stuck=0}if(d<(f.easy?4.6:1.4)){gx=null;f.easy=true}else f.easy=false}
else if(s.mode==='play'){if(f.goal){[gx,gz]=f.goal;pace=5.4;if(Math.hypot(gx-f.pos.x,gz-f.pos.z)<.2)gx=null}}
else if(s.mode==='visit'){let a=(s.i-1)*.9;gx=p.x+Math.sin(a)*2.1;gz=p.z+Math.cos(a)*1.9;if(f.pos.z>s.b.z+s.b.d/2-1&&Math.abs(f.pos.x-s.b.x)>.5){gx=s.b.x;gz=s.b.z+s.b.d/2+1.2;if(Math.abs(f.pos.x-gx)<.7)gz=s.b.z+s.b.d/2-2}pace=4.6;if(Math.hypot(gx-f.pos.x,gz-f.pos.z)<.5)gx=null}
else{if(!f.goal||(f.wait-=dt)<0){f.goal=[s.x+rnd(-s.rx,s.rx),s.z+rnd(-s.rz,s.rz)];f.wait=rnd(4,9)}[gx,gz]=f.goal;if(Math.hypot(f.pos.x-s.x,f.pos.z-s.z)>s.rx+s.rz+14)f.pos.set(...[f.goal[0],0,f.goal[1]]);if(f===nearFolk||Math.hypot(gx-f.pos.x,gz-f.pos.z)<.4)gx=null}
if(gx!=null){let dx=gx-f.pos.x,dz=gz-f.pos.z,d=Math.hypot(dx,dz)||1,m=Math.min(d,pace*dt);f.pos.x+=dx/d*m;f.pos.z+=dz/d*m;f.dir=Math.atan2(-dx,-dz);moving=true;if(s.mode!=='roam'&&s.mode!=='play')keepOut(f.pos,.35);if(s.mode==='roam'||s.mode==='follow')keepOffFurniture(f.pos,.3)}
else if(!(s.mode==='walk'&&moving)&&Math.hypot(p.x-f.pos.x,p.z-f.pos.z)<6)f.dir=Math.atan2(f.pos.x-p.x,f.pos.z-p.z)
if(f.hop>0){f.hop-=dt;f.pos.y=Math.abs(Math.sin(f.hop*9))*.5}else f.pos.y=0
f.root.visible=f.dot.visible=Math.hypot(p.x-f.pos.x,p.z-f.pos.z)<70;f.root.position.copy(f.pos);f.dot.position.set(f.pos.x,.12,f.pos.z);f.dot.scale.setScalar(.4+.6*size);pose(f.root,f.clock,moving,false,f.dir,false);rig.body.scale.setScalar(size);rig.body.rotation.x=0;folkInWater(f,moving)
if(size<.55&&!moving)rig.body.rotation.x=0}
if(wed)weddingFrame(dt)
else if(act?.kind==='care')careFrame()
else if(act?.kind==='scene')sceneFrame()
else if(!act)visitTick(dt,p)
floatTick(dt)
needTick(dt);friendTick(dt);kidTick(dt);comeTick(dt);tripTick(dt);decideTick(dt);soccerTick(dt)
// who is close enough to talk to
let best=2.7;nearFolk=null;if(run&&!act&&!quest&&!visit&&!ride&&!carrier&&p.y<2)for(let f of folk){let d=Math.hypot(f.pos.x-p.x,f.pos.z-p.z);if(d<best){best=d;nearFolk=f}}
nearBot=null;if(run&&!act&&!quest&&!visit&&!ride&&!carrier&&p.y<2)for(let b of bots){let d=Math.hypot(b.pos.x-p.x,b.pos.z-p.z);if(d<best&&b.ride==null&&!b.bonk&&b.root.visible){best=d;nearBot=b}}if(nearBot)nearFolk=null
let who1=nearBot||nearFolk,t=who1?'💬 '+who1.name:'';if($('talkto').textContent!==t)$('talkto').textContent=t;$('talkto').hidden=!who1||!$('invite').hidden
if((folkFrame.say=(folkFrame.say??6)-dt)<0){folkFrame.say=rnd(8,14);let c=folk.filter(f=>f.root.visible&&!f.bubble&&Math.hypot(f.pos.x-p.x,f.pos.z-p.z)<12);if(c.length&&!act){let f=some(c);f.p.says?folkSay(f,null,pick(f.id,f.p.says)):folkSay(f,f.gap?'famhi':life.spouse===f.id?'spousehi':'matehi')}}}
function folkSay(f,kind,text){f=folk.find(q=>q.id===f.id);if(!f)return;if(ageOf(f.p)<3)text=babble(text||'Goo!');speak(f,fill((text||pick(kind,lines[kind])).replace(/{likes}/g,f.likes||''),f));f.bubble.position.y=2.45*sizeAt(ageOf(f.p))+.75+f.bubble.scale.y/2}
// ---- being adopted ----
function toCenter(){let b=center();if(inRide())equip('walk');endQuest();hero.position.set(b.x,0,b.z+.5);angle=0;visit=null;visitTick.wait=3.5;say('🧡 You are '+(life.age<3?'a baby':life.age<6?'a toddler':'a kid')+' at the Adoption Center. A family is coming to meet you!',5)}
function visitTick(dt,p){
if(life.age<HOME_UNTIL&&!life.family&&!centered){centered=true;toCenter();return}
if(life.family||life.age>=18)return void(visit&&(visit=null))
let b=center();if(!b)return;let inside=Math.abs(p.x-b.x)<b.w/2&&Math.abs(p.z-b.z)<b.d/2
if(!visit){if(!inside)return;if((visitTick.wait=(visitTick.wait??2)-dt)<0)callFamily();return}
if(!inside){visit=null;visitTick.wait=2;return}
visit.t+=dt;let here=folk.filter(f=>f.place?.mode==='visit');if(!visit.spoke&&here.length>2&&(here.every(f=>Math.hypot(f.pos.x-p.x,f.pos.z-p.z)<3)||visit.t>8)){visit.spoke=visit.t;here[0].dir=0;folkSay(here[0],null,visit.fam.hello)}
if(visit.spoke&&visit.t>visit.spoke+3.4&&run)askAdopt()}
function callFamily(){if(visit||life.family)return;visit={fam:families[famTurn++%families.length],t:0};say('🚪 Someone is at the door…',2.5)}
function askAdopt(){let f=visit.fam;menu('The '+f.name+' family wants to adopt you!',f.about+'\n\n'+f.people.map(p=>'💛 '+p.name).join('\n'),[['🧡 Yes! This is my family',()=>adopt(f)],['👋 Meet another family',()=>{visit=null;visitTick.wait=1.5;resume();say('Bye bye! Another family is on the way',2.5)}]])
$('ok').onclick=()=>{d.close();visit=null;visitTick.wait=6;resume()}}
function adopt(f){resume();adoptScene(f,()=>{visit=null;life.family=f.id;keepLife();let h=famHouse();hero.position.set(h.x,0,h.z+1.8);angle=Math.PI;achieve('adopt');remember('Adopted by the '+f.name+' family');say('🏡 Welcome home!',3.5);setTimeout(()=>{if(run)folk.filter(q=>q.gap).slice(0,2).forEach((q,i)=>{q.hop=1.4;setTimeout(()=>run&&folkSay(q,'adopted'),i*1600)})},1800)})}
// ---- school friends ----
function meetNext(){let c=shuffle(classmates.filter(c=>!hearts(c.id)))[0];if(!c||life.age<6||life.age>=MARRY)return;like(c,1);setTimeout(()=>{if(!run)return;let f=folk.find(f=>f.id===c.id);if(f){f.pos.set(hero.position.x+1.8,0,hero.position.z+.6);f.goal=[f.pos.x,f.pos.z];f.wait=6;f.hop=.7}folkSay(c,null,"Hi, I'm "+c.name+"! Want to be friends?")},1500)}
function like(c,n){let was=hearts(c.id);life.friends[c.id]=Math.min(10,was+n);if(!was)remember('Met '+c.name+(life.age<MARRY?' at school':''));if(was<3&&hearts(c.id)>=3){remember(c.name+' became a good friend');if(!life.did.friend)achieve('friend')}keepLife()}
const heartLine=id=>'❤️'.repeat(Math.ceil(hearts(id)/2))+'🤍'.repeat(5-Math.ceil(hearts(id)/2))
function talkTo(){if(!run||!party||act)return;if(nearBot)return botChat(nearBot);if(!nearFolk)return;let f=nearFolk;if(f.p.mykid)return kidMenu(f);if(f.p.waiting!==undefined)return babyChosen(f.p);if(f.role)return townChat(f);if(f.gap)return familyTalk(f);let c=f.p,wife=life.spouse===c.id,opts=life.age>=6?[[option('ask'),()=>askDoing(f)]]:[]
let chat=k=>[option(k),()=>{let again=f.last===k;f.last=k;f.hop=.7;if(!again)like(c,1);exchange(k,c);if(hearts(c.id)<10)say(again?'Try something else this time':'❤️ '+c.name+' likes you more!',1.8)}]
if(life.age>=MARRY){
if(wife)opts.push([option('hug'),()=>{f.hop=.7;burst(f.pos.clone().setY(2));exchange('hug',c,pick('spousehi',lines.spousehi))}])
if(hearts(c.id)>=5&&(!life.spouse||wife)&&(!life.date||life.date===c.id))opts.push([wife||life.date?'🌹 Go on a date':'🌹 Ask '+c.name+' on a date',()=>dateMenu(c)])
if(life.date===c.id&&!wife&&hearts(c.id)>=8)opts.unshift(['💍 Ask '+c.name+' to marry you',()=>propose(c)])}
for(let k of ['hi','joke','tag','draw','cookie'])if(!wife||k!=='hi')opts.push(chat(k))
let on=withMe.includes(c.id);opts.push([option(on?'bye':'come'),()=>{withMe=on?withMe.filter(i=>i!==c.id):[...withMe,c.id].slice(-3);exchange(on?'bye':'come',c,on?'Okay, see you soon!':'Yay! Where are we going?')}])
if(wife||life.date===c.id)opts.push(['🕊️ Go back to being friends',()=>{resume();life.spouse=life.date=null;keepLife();folkSay(c,null,'Okay. Friends forever.')}])
let hint=life.age<MARRY?'You are in the same class.':wife?'You are married!':life.spouse?c.name+' '+c.job+'.':hearts(c.id)<5?'Get to 5 points to go on a date.':life.date===c.id?hearts(c.id)<8?'You are dating! Get to 8 points to get married.':'You are ready to get married!':life.date?'You are dating '+mateOf(life.date).name+'.':'You could go on a date!'
menu((wife?'💍 ':'')+c.name+', '+life.age,heartLine(c.id)+'  '+hearts(c.id)+' of 10\nLikes '+c.likes+'.\n'+hint,opts)}
function familyTalk(f){if(cared()&&isParent(f)&&!atSchool())return menu(f.name,'What do you need, sweetie?',[...(life.age>=6?[[option('ask'),()=>askDoing(f)]]:[]),...careMenu(f),[option('hug'),()=>{f.hop=.7;burst(f.pos.clone().setY(2));needs.love=100;exchange('hug',f,pick('famhi',lines.famhi))}],...(life.age>=4?[['🪙 '+(life.age<6?'Coin pwease?':'Can I have my allowance?'),()=>{resume();if(life.allowance===life.age)return folkSay(f,null,'You already got it this year, silly!');life.allowance=life.age;coins(5);giveScene(folk.find(q=>q.id===f.id),'🪙');folkSay(f,null,'Here are 5 coins. Spend them well!')}]]:[])])
menu(f.name,'Your '+myFam().name+' family loves you.',[...(life.age>=6?[[option('ask'),()=>askDoing(f)]]:[]),...(canAsk()&&!atSchool()?[outing?['🏡 Can we go home?',()=>{resume();goHome()}]:['🚗 Can you take me somewhere?',()=>{resume();outingMenu()}]]:[]),[option('hi'),()=>exchange('hi',f,nowStage()==='baby'?'Goo goo to you too!':nowStage()==='toddler'?'Hewwo, my little bean!':pick('famhi',lines.famhi))],[option('hug'),()=>{f.hop=.7;burst(f.pos.clone().setY(2));exchange('hug',f,pick('famhi',lines.famhi))}],[option('story'),()=>{exchange('story',f,some(['Once, a sock ran away to join the circus…','When I was little, dryers were even BIGGER!','And that is how the moon got its slippers.']))}],
...(life.age>=4&&life.age<MARRY?[['🪙 Ask for allowance',()=>{resume();if(life.allowance===life.age)return folkSay(f,null,'You already got it this year, silly!');life.allowance=life.age;coins(5);giveScene(folk.find(q=>q.id===f.id),'🪙');folkSay(f,null,'Here are 5 coins. Spend them well!')}]]:[]),
...(life.age>=MARRY?[['💬 Ask for advice',()=>{resume();folkSay(f,null,life.spouse?'Laugh together every day.':'Marry someone who makes you laugh.')}]]:[])])}
// ---- dates and weddings, only for grown-ups of 20 and up ----
function dateMenu(c){if(life.age<MARRY)return resume();let go=kind=>()=>{resume();dateScene(c,kind,()=>{let first=!life.date&&!life.spouse;if(!life.spouse)life.date=c.id;like(c,2);if(first)remember('First date with '+c.name)})};menu('Where to?','A date with '+c.name+'.',[['🍦 Ice cream',go('ice')],['⛵ Sunset boat ride',go('boat')],['🍿 Movies',go('film')],['💃 Dancing',go('dance')]])}
function propose(c){if(life.age<MARRY||hearts(c.id)<8)return resume();resume();ringScene(folk.find(q=>q.id===c.id)||actor(c),()=>{menu('💍 '+c.name+' said yes!','Everyone is waiting at the Town Stage. What will you wear?',[['👗 Wedding dress',()=>wedding(c,'dress')],['🤵 Wedding suit',()=>wedding(c,'suit')],['✨ My own clothes',()=>wedding(c,'')]])})}
function wedding(c,wear0){resume();if(life.age<MARRY)return;if(inRide())equip('walk');let b=buildings.find(b=>b.id==='stage');if(!b.g)drawBuilding(b);drive([b.x,b.z+14],{with:[actor(c)],then:()=>{weds=[c.id];withMe=[];folkWait=0
say('🔔 The wedding of '+(youName()==='friend'?'you':youName())+' and '+c.name,4)
let q=group(b.x,.97,b.z-2.4,townRoot);for(let j of [-1,1])strand(q,[[j*1.9,0,0],[j*1.9,2.6,0],[j*1.4,3.5,0],[0,3.95,0]],.09,'#ffffff');for(let k=0;k<25;k++){let a=k/24,x=a<.3||a>.7?(a<.3?-1.9:1.9):0,y=a<.3?a/.3*2.6:a>.7?(1-a)/.3*2.6:0;if(!x){let u=(a-.3)/.4*Math.PI;x=-Math.cos(u)*1.9;y=2.6+Math.sin(u)*1.35}egg(q,x,y,.08,.26,.24,.22,['#ff9bc4','#ffffff','#ffd9e8','#7ccf6b','#ffd34d'][k%5])}let heart0=motif(q,0,4.75,0,.45,'heart','#ff5e8a')
slab(q,0,-.93,8,2,.05,11,'#ff8fb8',.02);let hug=group(0,0,0,hero.userData.rig.body);hero.userData.noSocks=true;if(!wear0)redress();if(wear0){let was=[look,outfit];weddingBase(wear0);try{redress()}finally{[look,outfit]=was}wedClothes(hero.userData.rig.body,wear0)}
act={kind:'wedding',t:0,c,b,arch:q,said:0};hero.position.set(b.x,0,b.z+11)}})}
const wedScript=[[5,(a)=>folkSay(a.c,null,'I promise to always share my socks.')],[8,()=>{chatLine(youName()==='friend'?'You':youName(),'I promise to never eat your half of the cookie.','#fd557f')}],[10.5,a=>{folkSay(a.c,null,'I do!')}],[12,()=>chatLine('You','I do!','#fd557f')],[13,a=>{say('💍 Just married!',5);a.party=true;for(let f of folk)if(f.id!==a.c.id&&!f.role&&Math.random()<.5)folkSay(f,'cheer')}]]
function weddingTick(dt,p){let a=act,b=a.b;a.t+=dt;let q=Math.min(1,a.t/4.2),z=11-11.6*q;a.walk=q<1;p.set(b.x-.72*Math.max(0,Math.min(1,(1.5-z)/2)),z<2.6?.97:z<3.4?.97*(3.4-z)/.8:0,b.z+z);angle=q<1?0:-Math.PI/2
if(wedScript[a.said]&&a.t>wedScript[a.said][0])wedScript[a.said++][1](a)
if(a.party&&Math.floor(a.t*3)!==a.pop){a.pop=Math.floor(a.t*3);burst(new T.Vector3(b.x+rnd(-4,4),3+rnd(0,2.5),b.z+rnd(-2,2)))}
if(a.t>18.5){a.arch.removeFromParent();clearModel(a.arch);act=null;weds=[];life.spouse=life.date=a.c.id;withMe=[];p.set(b.x,0,b.z+10.5);hero.userData.noSocks=false;redress();achieve('wed');remember('Married '+a.c.name);keepLife();for(let o of bots)o.goal=null}}
function weddingFrame(){let a=act,b=a.b;if(!a.t)return
pose(hero,a.t*.8,a.walk,false,angle,a.party);hero.userData.rig.body.position.y=a.party?Math.abs(Math.sin(a.t*7))*.35:0
if(!a.walk&&!a.party)hero.userData.rig.arms.forEach(m=>{m.rotation.set(-.75,0,0);m.userData.elbow.rotation.set(-.6,0,0)})
let k=0,guests=[...folk.filter(f=>f.id!==a.c.id&&!f.role&&f.p.waiting===undefined),...bots.filter(o=>o.ride==null)]
for(let f of [...folk,...bots]){let me=f.id===a.c.id&&!!f.id,rig=f.root.userData.rig,s=f.tag?sizeAt(ageOf(f.p)):1;if(f.dot)f.dot.visible=false;f.root.quaternion.identity()
if(me){f.root.visible=true;f.pos.set(b.x+.72,.97,b.z-.6);f.dir=Math.PI/2;f.root.position.copy(f.pos);pose(f.root,a.t,false,false,f.dir,a.party);rig.body.scale.setScalar(s);rig.body.position.y=a.party?Math.abs(Math.sin(a.t*7+1))*.35:0;continue}
let i=guests.indexOf(f);if(i<0||i>11){f.root.visible=false;continue}f.root.visible=true;let cx=b.x-6+(i%6)*2.4,cz=b.z+5.5+Math.floor(i/6)*2.6;f.bonk=null;f.pos.set(cx,0,cz)
if(a.party){f.pos.y=Math.abs(Math.sin(a.t*8+i))*.5;f.pos.z-=.7;f.root.position.copy(f.pos);pose(f.root,a.t,false,false,0,true)}else{f.root.position.set(cx,.62-.9*s,cz);sitDown(f.root,false,a.t,false)}rig.body.scale.setScalar(s);if(!f.tag)f.root.position.y+=0}
if(a.t<4.2){let z=hero.position.z;cam.position.set(b.x+3.2-a.t*.5,3.6,z+6.5);cam.lookAt(b.x,1.6,z-4)}else{let w=Math.min(1,(a.t-4.2)/2),far=a.party?Math.min(1,(a.t-13)/2):0;cam.position.set(b.x+1.1*(1-w)+far*2,3.6-.5*w+far*2.2,b.z+5+far*9.5);cam.lookAt(b.x,2.4-far*.4,b.z-1.5)}
for(let f of guests)if(f.tag)f.tag.visible=a.party;for(let f of folk)if(f.tag&&f.id===a.c.id)f.tag.visible=false}
// ---- everyone you know ----
function peopleMenu(){let fam=myFam(),out=[]
if(fam)out.push(['🏡 Visit the '+fam.name+' family',()=>travel(famHouse())]);else if(life.age<18)out.push(['🧡 Adoption Center',()=>travel(center(),true)])
if(little()){menu('👥 My people',fam?'Family: '+fam.people.map(p=>p.name).join(', ')+'\nYou will meet more people at school when you are 6.':'A family is coming to meet you!',[]);return}
for(let c of classmates){if(!hearts(c.id))continue;let on=withMe.includes(c.id);out.push([(life.spouse===c.id?'💍 ':life.date===c.id?'🌹 ':'🙂 ')+c.name+' '+hearts(c.id)+'/10 · '+(on?'with you':'call over'),()=>{resume();if(life.age<6)return;if(!on)withMe=[...withMe,c.id].slice(-3);say(c.name+' is coming!',1.8)},life.age<6||on])}
for(let k of kidsNow())if(kidAge(k)<3)out.push(['✏️ '+k.name+': name, boy or girl',()=>renameKid(k)]);if(life.age>=20&&smallKids().length&&homeNow()&&!sitterNow())out.unshift(['👶 Call a babysitter',hireMenu]);if(sitterNow())out.unshift(['👋 Send '+sitterNow().name+' home',sitterHome]);for(let k of kidsNow())out.unshift(['👶 '+k.name+', '+kidAge(k)+(atCare(k)?' · at Little Sprouts':' · at home'),()=>travel(atCare(k)?placeById('nursery'):homeNow())]);let left=classmates.filter(c=>!hearts(c.id)).length;if(left)out.push([life.age<MARRY?'✏️ Go meet people at school':'🗺️ Look for old classmates',()=>life.age<MARRY?travel(buildings.find(b=>b.id==='school')):travel(buildings.find(b=>b.id===classmates.find(c=>!hearts(c.id)).at)),life.age<6])
menu('👥 My people',(fam?'Family: '+fam.people.map(p=>p.name).join(', '):'No family yet. Families come to the Adoption Center.')+(left?'\n'+left+' classmates you have not met yet.':'\nYou know everybody!'),out)}
function travel(b,inside){resume();drive(curb(b),{with:folk.filter(f=>f.place?.mode==='follow').slice(0,3),then:()=>{if(inside&&!inRide())goInside(b)}})}
$('talkto').onclick=talkTo
