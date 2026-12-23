// Everyone else in town: people at work and people out living their day. Add more to either list.
const outfits=[['sweater:7:0','jeans:14:0'],['cardigan:2:0','sweats:15:0'],['striped:6:0','cargos:13:0'],['bighoodie:12:0','jeans:7:0'],['offshoulder:4:0','flares:9:0'],['cami:14:0','pleated:12:0'],['sweater:1:0','flares:15:0'],['cardigan:5:0','cargos:12:0']]
const person0=(id,name,age,seed,says,more)=>({id:'t_'+id,name,role:true,age,says,tint:colorways[(seed*5)%13],look:[seed%6,(seed*5+1)%6,(seed*3)%6,(seed*7)%6,(seed*2)%6,(seed*4+1)%6,0,0],outfit:{fit:outfits[seed%8][0],bottom:outfits[(seed*3+1)%8][1]},...more})
// at: [building, x, z from its middle, how far they pace]
const workers=[
person0('teacher','Teacher Finn',41,1,["Today we learn about left socks AND right socks.","Raise your hand, please!","Great question!"],{at:['school',0,-5.1,3],job:'teaches at the school',wear:'tie'}),
person0('baker','Baker Lou',48,2,["Fresh cupcakes!","The oven is nice and warm.","I got up at four to bake these."],{at:['bakery',0,-5.1,2.4],job:'bakes all the bread and cakes',wear:'chef'}),
person0('scoop','Scooper Mei',24,3,["Sprinkles are free today!","One scoop or five?","Brain freeze is part of the fun."],{at:['icecream',0,-5.1,2.4],job:'scoops ice cream',wear:'apron'}),
person0('arcade','Dex',22,4,["High score is 9,999. Beat it!","No shoes on the dance machine!","I test every game myself. Hard job."],{at:['arcade',5,1,2],job:'fixes the arcade games',wear:'cap'}),
person0('vet','Doctor Paws',37,5,["This bunny just needs a hug.","Who's a good frog?","Every pet here is healthy and happy."],{at:['pets',0,-5.1,2.4],job:'is the pet doctor',wear:'coat'}),
person0('clerk','Ms. Penny',52,6,["What do you dream of doing?","I love finding people the right job.","Next, please!"],{at:['office',0,-5.1,2.4],job:'helps people find jobs',wear:'tie'}),
person0('reader','Mr. Quill',68,7,["Shhh… just kidding, laugh all you like.","Every book here has been read twice.","I have a story about a flying sock."],{at:['library',-4,1.8,2],job:'looks after the books',wear:'glasses'}),
person0('sitter','Miss Poppy',29,8,["Nap time soon!","The panda is everybody's favorite.","Such tiny socks!"],{at:['nursery',-1,-.5,3],job:'takes care of the babies',wear:'apron'}),
person0('dot','Helper Dot',45,9,["Every baby finds a family here.","Look who's smiling today!","A family is on the way."],{at:['adoption',-5,1,2],job:'helps babies meet their families',wear:'apron'}),
person0('dealer','Gus',55,10,["That red one is a beauty!","Come back when you're twenty, kid.","Zero to sock speed in three seconds!"],{at:['rides',6.5,2.6,1.5],job:'sells cars, carpets and swords',wear:'cap'}),
person0('guard','Lifeguard Bay',26,11,["Sunscreen on, everybody!","The water is perfect.","Walk, don't run!"],{at:['pond',6,25,4],job:'keeps swimmers safe',wear:'whistle'}),
person0('green','Farmer Bean',61,12,["These carrots are taller than me!","Plants like it when you sing.","Mud is good for you."],{at:['garden',0,-.5,7],job:'grows the vegetables',wear:'straw'}),
person0('band','Melody',31,13,["🎵 La la socks! 🎵","One, two, three, four!","This one goes out to everybody!"],{at:['stage',-4,3.2,2],job:'sings on the stage',wear:'mic'})]
// walks: corners of a loop, with a stop in seconds and what they do there
const everyday=[
person0('mail','Mail carrier Zed',34,14,["You've got mail!","Forty letters down, two hundred to go.","Dogs love me. Mostly."],{job:'brings everybody their mail',wear:'bag',pace:3.4,walk:[[-140,-85],[-104,-85,4],[-50,-85,4],[-22,-85,4],[22,-85,4],[50,-85,4],[104,-85,4],[140,-85],[140,-71],[-140,-71]]}),
person0('jog','Runner Skye',27,15,["Can't stop, running!","Lap number nine!","Race me to the lake!"],{job:'runs around the block every day',wear:'band',pace:7,walk:[[-71,-71],[71,-71],[71,97],[-71,97]]}),
person0('dog','Harper',33,16,["This is Biscuit. He likes socks.","He walks ME, really.","Good boy!"],{job:'walks a dog named Biscuit',wear:'dog',pace:2.6,walk:[[71,-71],[140,-71],[140,-24,3],[71,-24]]}),
person0('shop','Mrs. Plum',58,17,["Eggs, milk, forty socks… got everything.","The bakery first, then the library.","What a lovely day!"],{job:'is out shopping',wear:'basket',pace:2.4,walk:[[-108,97,6],[-52,97,6],[-22,97,5],[-22,111],[-108,111]]}),
person0('gramps','Mr. Oak',79,18,["We've been married fifty years!","Slow down and smell the flowers.","In my day, socks had holes."],{job:'takes a walk with his wife',pace:1.7,walk:[[12,97],[96,97,5],[96,111],[12,111]]}),
person0('gran','Mrs. Oak',77,19,["He still holds my hand.","I knit all his sweaters.","Let's get ice cream, dear."],{job:'takes a walk with her husband',pace:1.7,lag:-.8,walk:[[12,98],[96,98,5],[96,112],[12,112]]}),
person0('kid1','Pip',6,20,["Push me on the swing!","I can go down backwards!","Tag!"],{job:'is playing outside',roam:['playground',-3,1,8,3]}),
person0('kid2','Dot Jr.',4,21,["I made a sand cake!","Look, a worm!","Mine!"],{job:'is playing outside',roam:['playground',2,9,4,2]}),
person0('kid3','Milo',9,22,["Bet you can't catch me!","Five more minutes, Mom!","Is it lunch yet?"],{job:'is playing outside',roam:['playground',-10,3,4,3]}),
person0('dad','Mr. Reed',36,23,["Careful on the slide!","Snack time in five minutes!","They have so much energy."],{job:'watches the kids play',wear:'glasses',roam:['playground',12,-9,2,1]}),
person0('skater','Riley',16,24,["Check out this trick!","I only fell twice today!","Helmets are cool."],{job:'practices skateboarding after school',wear:'cap',roam:['skate',0,1,6,3]}),
person0('swim','Coral',30,25,["The sand is so warm.","I found a shell shaped like a sock!","Best beach day ever."],{job:'is having a beach day',wear:'glasses',roam:['pond',-14,24.5,3,2]}),
person0('walk2','Jules',21,26,["I'm late for work!","Coffee first.","Nice weather, huh?"],{job:'is on the way to work',wear:'bag',pace:4.2,walk:[[-12,-85],[-12,-71],[-71,-71],[-71,97],[-22,97,8],[-22,111],[-85,111],[-85,-71],[-60,-85]]}),
person0('paint','Artist Indigo',39,27,["This street needs more pink.","I paint one house a week.","Hold still, you're my muse!"],{job:'paints pictures of the houses',wear:'beret',pace:2,walk:[[-140,-135],[-108,-135,9],[-30,-135,9],[30,-135,9],[108,-135,9],[140,-135],[140,-129],[-140,-129]]}),
person0('neigh','Mr. Bloom',63,28,["My roses won a prize!","Good morning, neighbor!","Have you met Mochi? Lovely kid."],{job:'chats with all the neighbors',wear:'straw',pace:2.2,walk:[[-106,137,6],[-52,137,6],[22,137,6],[106,137,6],[106,152],[-106,152]]})]
for(let p of [...workers,...everyday])if(p.age<18)p.outfit={fit:'striped:'+(p.age%9)+':0',bottom:'jeans:7:0'}
const townies=[...workers,...everyday]
let townClock=rnd(0,300)
// where a walker is right now on their loop
function onWalk(p){if(!p.legs){p.legs=[];p.total=0;p.off=rnd(0,1)*0+(p.lag||0);p.walk.forEach(([x,z,stop=0],i)=>{let [X,Z]=p.walk[(i+1)%p.walk.length],time=Math.hypot(X-x,Z-z)/p.pace;p.legs.push({x,z,X,Z,stop,time,from:p.total});p.total+=stop+time});if(!p.lag&&p.id!=='t_gramps')p.off=rnd(0,p.total)}
let t=((townClock+p.off)%p.total+p.total)%p.total,l=[...p.legs].reverse().find(l=>t>=l.from),q=Math.max(0,(t-l.from-l.stop)/l.time);return {x:l.x+(l.X-l.x)*q,z:l.z+(l.Z-l.z)*q,dir:Math.atan2(l.x-l.X,l.z-l.Z),moving:q>0}}
function townPlace(p){if(p.walk){let w=onWalk(p);return {mode:'walk',...w}}
let [id,x,z,rx,rz]=p.at?[...p.at,0]:p.roam,b=buildings.find(b=>b.id===id);return b?{mode:'roam',x:b.x+x,z:b.z+z,rx,rz:rz||.01}:null}
// work clothes and things people carry
function wearJob(body,w){
let apron=c=>{slab(body,0,1.12,.27,.42,.72,.03,c,.04);slab(body,0,1.04,.292,.22,.16,.02,pale(c,.5),.02);hoop(body,0,1.16,0,.3,.025,c).rotation.x=Math.PI/2},hatY=2.27
if(w==='apron')apron('#ff8fc8')
if(w==='chef'){apron('#ffffff');tube(body,0,hatY+.08,0,.27,.22,'#ffffff');for(let k=0;k<6;k++)egg(body,Math.sin(k)*.17,hatY+.3,Math.cos(k)*.17,.19,.17,.19,'#ffffff')}
if(w==='coat'){let s=lathe(body,0,0,0,[[.42,.62],[.35,.95],[.29,1.23],[.34,1.52]],'#ffffff');s.scale.z=.72;both(s);motif(body,.15,1.36,.28,.07,'paw','#ff5e7e')}
if(w==='bib'&&boyBody){for(let j of [-1,1])turn(slab(body,j*.075,1.5,.235,.12,.1,.05,'#24315f',.02),0,0,j*.25);ball(0,1.5,.262,.03,'#ffd34d',body)}else if(w==='bib'){puff(body,0,1.36,.24,heartShape(.17),.02,'#fffaf0',.02)}
if(w==='tie'){slab(body,0,1.36,.27,.08,.34,.03,'#e5484d',.02)}
if(w==='glasses')glasses(body.children[0]?group(0,1.95,0,body):body,.1,.1,.012,'#24233c','#e8f6ff',.3)
if(w==='cap'){egg(body,0,hatY,0,.35,.2,.35,'#2563eb');slab(body,0,hatY,.36,.36,.04,.3,'#1d4ed8',.02)}
if(w==='straw'){tube(body,0,hatY,0,.62,.04,'#f1d28a');egg(body,0,hatY+.05,0,.33,.24,.33,'#e9c06a');hoop(body,0,hatY+.05,0,.33,.03,'#d9605a').rotation.x=Math.PI/2}
if(w==='beret'){let q=egg(body,.05,hatY+.04,0,.4,.13,.38,'#e5484d');q.rotation.z=-.15;slab(body,.5,1.02,.25,.36,.03,.26,'#c08a52',.02)}
if(w==='band'){hoop(body,0,2.12,0,.345,.035,'#ff3d5e').rotation.x=Math.PI/2}
if(w==='whistle'){strand(body,[[-.12,1.55,.2],[0,1.25,.29],[.12,1.55,.2]],.012,'#ff3d5e');ball(0,1.22,.3,.045,GOLD,body);let q=hoop(body,.52,1.1,0,.32,.09,'#ff5e3a');q.rotation.y=Math.PI/2}
if(w==='mic'){strand(body,[[.1,1.25,.42],[.05,1.62,.4]],.025,'#24233c');ball(.045,1.68,.4,.06,SILVER,body)}
if(w==='bag'){strand(body,[[-.28,1.55,.05],[0,1.3,.29],[.36,.98,.12]],.025,'#8a5a3b');slab(body,.44,.88,0,.14,.38,.46,'#3b82f6',.04);slab(body,.46,1.05,.1,.05,.2,.2,'#ffffff',.01)}
if(w==='basket'){slab(body,.52,.75,.12,.34,.24,.46,'#c08a52',.05);hoop(body,.52,.88,.12,.2,.02,'#8a5a3b');egg(body,.46,.92,.2,.09,.09,.09,'#e5484d');egg(body,.57,.93,.05,.1,.1,.1,'#58bd6e');slab(body,.5,1,.02,.07,.34,.07,'#e9c06a',.03)}
if(w==='dog'){strand(body,[[.42,.95,.15],[.75,.6,.5],[.95,.42,.8]],.012,'#e5484d');plush(body,1,.27,.95,.3,'dog')}}
function townChat(f){let p=f.p;menu(p.name,p.name+' '+p.job+'.',[[option('hi'),()=>{f.hop=.5;exchange('hi',f)}],[option('ask'),()=>nowStage()==='baby'||nowStage()==='toddler'?exchange('ask',f,pick(p.id,p.says)):askDoing(f)],[option('outfit'),()=>exchange('outfit',f)],[option('joke'),()=>{f.hop=.7;exchange('joke',f)}]])}
// ---- the ride shop: in life you buy your car, carpet and sword once you are 20 ----
const gearShop={car:['🚗 Red convertible',60],carpet:['🧞 Flying carpet',90],sword:['⚔️ Party sword',40]}
life.gear??=[]
const gearOk=k=>!gearShop[k]||!party||!life.started||life.age>=20&&(life.gear||[]).includes(k)
function gearBar(){for(let k of Object.keys(gearShop))$(k).hidden=!party||!gearOk(k);if($('walk'))$('walk').hidden=!party}
function rideShop(){if(life.started&&life.age<20)return menu('🚗 Rides & Gear','You have to be 20 to buy these. You are '+life.age+'. Look around as long as you like!',[]);if(!life.started)return menu('🚗 Rides & Gear','You are in party mode, so the car, carpet and sword are already yours.',[])
menu('🚗 Rides & Gear','You have '+record+' coins. Buy it once and keep it.',Object.entries(gearShop).map(([k,[n,c]])=>{let have=(life.gear||[]).includes(k);return [n+(have?' · yours':' · '+c+' 🪙'),()=>{coins(-c);life.gear=[...(life.gear||[]),k];keepLife();gearBar();resume();burst(hero.position.clone().setY(1.5));remember('Bought a '+{car:'car',carpet:'flying carpet',sword:'sword'}[k]);say(n+' is yours! Find it in the bar below',3.5);if(k==='car')achieve('wheels')},have||record<c]}))}
function showroom(g,w,d){
let keep=[wheels,steerWheel],c=group(-3.5,.12,.2,g);c.rotation.y=-2.5;try{buildCar(c)}finally{[wheels,steerWheel]=keep}c.position.y=.12;tube(g,-3.5,.1,.2,3.1,.12,'#ffffff')
let r=group(4.2,.1,-d+1.6,g);for(let k=0;k<3;k++){let q=turn(tube(r,-1.2+k*1.2,.95,0,.3,1.9,['#d6277a','#7c3aed','#0ea5e9'][k]),0);hoop(r,-1.2+k*1.2,.5,0,.31,.04,GOLD).rotation.x=Math.PI/2;hoop(r,-1.2+k*1.2,1.4,0,.31,.04,GOLD).rotation.x=Math.PI/2}
let s=group(-3.5,.1,-d+.45,g);slab(s,0,2,0,5,1.5,.12,'#8a5a3b',.04);for(let k=0;k<3;k++){let q=group(-1.5+k*1.5,2,.14,s);q.rotation.z=.7;slab(q,0,.3,0,.16,1.2,.05,'#dfe7f5',.03);slab(q,0,-.32,0,.46,.09,.09,GOLD,.02);slab(q,0,-.52,0,.1,.32,.09,['#ff5e7e','#7c3aed','#0ea5e9'][k],.02)}}
