// The car and carpet: how they look, who sits in them, and taking them back into the course.
let done=false,lap=false,rideTurn=0,rideLean=0,flung=[],crew=[],portal=null,portalWait=0,wheels=[],steerWheel=null,rollBy=0,lastRide=null,skipping=false
const inRide=()=>gear==='car'||gear==='carpet',rideScale=()=>party?Math.max(.62,bodySize()):.8
const seatsOf={car:[[.5,.6,.12],[-.5,.62,1.06],[.5,.62,1.06]],carpet:[[-.86,.05,-.75],[.86,.05,-.75],[0,.05,1.25]]}
// ---- the convertible: front faces -z, driver on the left ----
function buildCar(v){
wheels=[];let paint='#e8234f',chrome='#dfe3ee',rubber='#17151d',cabin='#f2dcc0',gloss=o=>{o.material.roughness=.16;o.material.metalness=.12;return o},shine=o=>{o.material.roughness=.12;o.material.metalness=.45;return o}
let side=(pts,width,col,x=0,bevel=.035)=>{let s=new T.Shape();pts(s);let g=new T.ExtrudeGeometry(s,{depth:width-bevel*2,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:16});g.translate(0,0,-(width-bevel*2)/2);g.rotateY(-Math.PI/2);return mesh(g,col,x,0,0,v)}
// in these outlines x is front(-) to back(+), y is up
let panel=s=>{s.moveTo(-2.2,.46);s.quadraticCurveTo(-2.3,.7,-2.12,.86);s.quadraticCurveTo(-1.5,1.0,-.72,1.04);s.lineTo(-.6,.98);s.lineTo(1.35,.98);s.quadraticCurveTo(1.9,1.06,2.2,.94);s.quadraticCurveTo(2.32,.7,2.2,.44);s.lineTo(1.98,.36);s.absarc(1.45,.42,.53,-.12,Math.PI+.12,false);s.lineTo(-.9,.3);s.absarc(-1.45,.42,.53,-.12,Math.PI+.12,false);s.closePath()}
for(let j of [-1,1])gloss(side(panel,.17,paint,j*1.04))
gloss(side(s=>{s.moveTo(-2.18,.5);s.quadraticCurveTo(-2.28,.72,-2.08,.87);s.quadraticCurveTo(-1.4,1.05,-.68,1.09);s.lineTo(-.68,.6);s.lineTo(-1.0,.5);s.closePath()},1.62,paint))
gloss(side(s=>{s.moveTo(-2.1,.84);s.quadraticCurveTo(-1.4,1.02,-.68,1.06);s.lineTo(-.68,.96);s.lineTo(-2.05,.78);s.closePath()},2.0,paint))
gloss(side(s=>{s.moveTo(1.5,.5);s.lineTo(1.5,1.03);s.quadraticCurveTo(1.95,1.1,2.18,.95);s.quadraticCurveTo(2.3,.7,2.16,.48);s.closePath()},2.0,paint))
for(let j of [-1,1])strand(v,[[j*.42,.965,-1.95],[j*.5,1.075,-1.3],[j*.56,1.11,-.72]],.018,dark(paint,.82))
slab(v,0,.36,.3,1.94,.1,3,'#2a2833',.03);slab(v,0,.4,0,1.86,.03,2.5,'#6b4b3a',.01)
// cabin
slab(v,0,.98,-.6,1.9,.2,.22,'#2a2833',.06);slab(v,0,1.05,-.56,1.9,.05,.2,cabin,.02)
for(let k of [-1,1]){let d=shine(tube(v,-.5+k*.13,1.0,-.475,.085,.03,'#fdfdfd'));d.rotation.x=Math.PI/2;turn(slab(v,-.5+k*.13,1.02,-.455,.012,.08,.01,'#ff3b30',.003),0,0,k*.6)}
let glowScreen=slab(v,.06,.99,-.482,.3,.14,.02,'#58c7ff',.012);glow(glowScreen,'#2f9be8',.6)
for(let [x,z] of [[-.5,.12],[.5,.12],[-.5,1.06],[.5,1.06]]){slab(v,x,.52,z+.04,.78,.2,.7,cabin,.08);let b=slab(v,x,.93,z+.4,.76,.72,.17,cabin,.08);b.rotation.x=.12;for(let q of [-.18,0,.18])slab(v,x+q,.93,z+.31,.02,.5,.02,dark(cabin,.8),.008);slab(v,x,1.36,z+.45,.36,.2,.13,cabin,.06)}
steerWheel=group(-.5,1.03,-.3,v);steerWheel.rotation.x=-.5;hoop(steerWheel,0,0,0,.19,.024,'#1d1b24');slab(steerWheel,0,0,0,.36,.05,.03,'#1d1b24',.012);slab(steerWheel,0,-.09,0,.05,.18,.03,'#1d1b24',.012);heart(steerWheel,0,0,.02,.045,'#ffffff',.01)
// windshield
let glass=slab(v,0,1.4,-.52,1.8,.6,.02,'#bfeaff',.01);glass.rotation.x=.42;glass.material.transparent=true;glass.material.opacity=.3;glass.material.roughness=.03;glass.userData.decal=true
for(let [a,b] of [[[-.93,1.07,-.66],[-.9,1.7,-.38]],[[.93,1.07,-.66],[.9,1.7,-.38]],[[-.9,1.7,-.38],[.9,1.7,-.38]]])shine(strand(v,[a,a.map((q,i)=>(q+b[i])/2),b],.028,'#2a2833'))
shine(slab(v,0,1.6,-.36,.32,.09,.04,'#2a2833',.02))
// face: lights, grille, bumpers, badge, plate
for(let j of [-1,1]){
let h=shine(oval(j*.74,.77,-2.13,.21,.115,.08,'#ffffff',v));h.rotation.y=j*.3;glow(shine(oval(j*.74,.77,-2.17,.13,.075,.07,'#fff6d6',v)),'#ffe9a8',.8);glow(slab(v,j*.8,.6,-2.21,.2,.05,.05,'#ff9a2e',.02),'#ff8a00',.4)
glow(slab(v,j*.72,.8,2.235,.42,.12,.06,'#ff2340',.03),'#ff1030',.65);glow(slab(v,j*.42,.8,2.245,.12,.09,.05,'#ffffff',.02),'#ffffff',.2)
let e=shine(tube(v,j*.62,.4,2.24,.062,.2,chrome));e.rotation.x=Math.PI/2;let e2=tube(v,j*.62,.4,2.3,.045,.09,'#0f0e13');e2.rotation.x=Math.PI/2
// mirrors, door lines, handles, side trim
strand(v,[[j*1.08,1.03,-.5],[j*1.18,1.12,-.5]],.02,'#2a2833');gloss(oval(j*1.24,1.15,-.5,.11,.085,.07,paint,v));shine(oval(j*1.24,1.15,-.445,.085,.062,.02,'#cfeaff',v))
for(let z of [-.55,.72])strand(v,[[j*1.128,.96,z],[j*1.132,.7,z+.02],[j*1.128,.42,z+.06]],.008,dark(paint,.5))
shine(slab(v,j*1.14,.84,.5,.03,.04,.22,chrome,.014));shine(slab(v,j*1.128,.38,0,.03,.07,1.85,chrome,.02))}
slab(v,0,.64,-2.17,.86,.2,.08,'#17151d',.04);for(let k=-4;k<=4;k++)shine(slab(v,k*.09,.64,-2.215,.02,.16,.02,chrome,.006))
shine(slab(v,0,.45,-2.2,2.05,.13,.2,chrome,.05));shine(slab(v,0,.47,2.2,2.05,.13,.2,chrome,.05));shine(heart(v,0,.82,-2.17,.07,'#ffd25a',.02))
let c=document.createElement('canvas');c.width=256;c.height=96;let x=c.getContext('2d');x.fillStyle='#fffaf0';x.fillRect(0,0,256,96);x.strokeStyle='#1d4ed8';x.lineWidth=8;x.strokeRect(6,6,244,84);x.fillStyle='#1d4ed8';x.font='900 58px sans-serif';x.textAlign='center';x.fillText('SOCKS 1',128,69);let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
for(let z of [-1,1]){let o=mesh(new T.PlaneGeometry(.46,.17),'#ffffff',0,z<0?.46:.62,z*(z<0?2.32:2.262),v);o.material.map=map;if(z<0)o.rotation.y=Math.PI}
strand(v,[[.95,1.05,1.75],[.96,1.45,1.85],[.96,1.85,1.98]],.009,chrome);ball(.96,1.86,1.98,.025,'#ff4f8b',v)
// wheels: tyre, alloy rim, five spokes, brake disc
for(let z of [-1.45,1.45])for(let j of [-1,1]){let steer=group(j*.97,.42,z,v),spin=group(0,0,0,steer);wheels.push({steer,spin,front:z<0})
let tyre=lathe(spin,0,0,0,[[.27,-.13],[.37,-.145],[.415,-.11],[.42,0],[.415,.11],[.37,.145],[.27,.13]],rubber);tyre.rotation.z=Math.PI/2;tyre.material.roughness=.95
for(let k=0;k<22;k++){let a=k*.2856;let t=slab(spin,0,Math.cos(a)*.418,Math.sin(a)*.418,.2,.018,.035,'#24212c',.004);t.rotation.x=a}
let rim=shine(lathe(spin,0,0,0,[[.285,-.1],[.29,.1],[.25,.12],[.24,.06]],chrome));rim.rotation.z=-j*Math.PI/2
let disc0=tube(spin,-j*.02,0,0,.2,.03,'#8d92a3');disc0.rotation.z=Math.PI/2
for(let k=0;k<5;k++){let a=k*1.2566,s=shine(slab(spin,j*.1,Math.cos(a)*.14,Math.sin(a)*.14,.04,.27,.075,chrome,.015));s.rotation.x=a}
let hub=shine(tube(spin,j*.125,0,0,.055,.03,'#e8234f'));hub.rotation.z=Math.PI/2}}
function buildCarpet(v){
let o=slab(v,0,-.06,0,2.9,.1,3.7,'#c7268d',.04);dress2(o,'argyle','#c7268d','#ffcf3d',2,3);for(let j of [-1,1]){slab(v,j*1.4,-.05,0,.12,.13,3.72,'#ffbd20',.04);slab(v,0,-.05,j*1.8,2.92,.13,.12,'#ffbd20',.04);for(let k=-6;k<=6;k++)slab(v,k*.22,-.07,j*2.0,.07,.05,.32,'#ffdb53',.02)
for(let z of [-1.8,1.8]){strand(v,[[j*1.42,-.05,z],[j*1.6,-.12,z*1.08],[j*1.62,-.35,z*1.1]],.025,'#ffdb53');egg(v,j*1.62,-.42,z*1.1,.07,.12,.07,'#7c3aed')}}
shiny(starry(v,0,.02,0,.45,'#fff3b8',.02)).rotation.x=-Math.PI/2}

// ---- people in the ride ----
function sitDown(root,driver,t,fast){let {body,arms,legs}=root.userData.rig,flat=gear==='carpet';body.rotation.y=Math.PI
legs.forEach(l=>{l.rotation.x=-1.42;l.userData.knee.rotation.x=flat?.05:1.0})
arms.forEach((a,i)=>{let k=i?1:-1,up=!driver&&fast;a.rotation.x=driver?-.95:up?-2.7+.18*Math.sin(t*14+i):-.35;a.rotation.z=k*(driver?-.05:up?.25:.12);a.userData.elbow.rotation.set(driver?-.75:up?-.15:-.8,0,driver?-k*.25:0);if(a.userData.sock)a.userData.sock.visible=false})}
function standUp(root){for(let a of root.userData.rig.arms)if(a.userData.sock)a.userData.sock.visible=true}
const riders=()=>bots.filter(b=>b.ride!=null)
function letOut(b){b.ride=b.calling=null;standUp(b.root);b.root.quaternion.identity();b.root.scale.setScalar(1);b.seg=null;b.plan=[];b.fall=b.bonk=null
if(party){let a=rnd(0,6.28);b.party=true;b.pos.set(hero.position.x+Math.sin(a)*3.4,0,hero.position.z+Math.cos(a)*3.4);b.goal=null;b.v=6}else reset(b,Math.max(0,Math.min(LAST-1,step)))}
function hopIn(b,seat){b.ride=seat;b.calling=null;b.bonk=null;b.done=false;b.dot.visible=false;b.root.rotation.set(0,0,0);talkAbout('ride',b)}
function callCrew(){
if(!inRide())return
let inside=riders(),coming=bots.filter(b=>b.calling!=null);if(inside.length||coming.length){inside.forEach(letOut);coming.forEach(b=>b.calling=null);say('Everybody out!',1.2);return}
let list=bots.filter(b=>b.ride==null&&!b.bonk).sort((a,b)=>a.pos.distanceTo(hero.position)-b.pos.distanceTo(hero.position)).slice(0,3-(party&&gear==='car'?withIds().length:0))
if(!list.length)return say(botsOn?'Nobody is around yet':'Turn bots on to have passengers',1.6)
if(party)for(let b of list)if(b.pos.distanceTo(hero.position)>30)b.pos.set(hero.position.x+rnd(-14,14),0,hero.position.z+12);list.forEach((b,k)=>party?(b.calling=k,b.callTime=9):hopIn(b,k));say(party?'Hop in! Wait for your friends':'All aboard!',1.6);if(party)talkAbout('coming',list[0])}
// a called bot runs to the ride and climbs in
function botComing(b,dt){let dx=hero.position.x-b.pos.x,dz=hero.position.z-b.pos.z,d=Math.hypot(dx,dz);b.callTime-=dt;if(!inRide()||b.callTime<0){b.calling=null;return}
b.pos.y=0;if(d<2.7&&hero.position.y<2.2)return hopIn(b,b.calling);b.pos.x+=dx/d*dt*10;b.pos.z+=dz/d*dt*10;b.dir=Math.atan2(-dx,-dz);b.root.position.copy(b.pos);b.dot.position.set(b.pos.x,.03,b.pos.z);pose(b.root,b.clock,true,false,b.dir,false)}

// ---- moving with the ride: runs once per drawn frame, after everyone is posed ----
function rideFrame(dt){
let rig=hero.userData.rig,on=(party||lap)&&inRide()&&vehicle;$('ride').hidden=!on;if(on)$('ride').textContent=riders().length?'🚪 Out':'🙋 Get in!'
if(!on){if(hero.userData.sat){hero.userData.sat=false;hero.quaternion.identity();rig.body.position.set(0,0,0);rig.body.scale.setScalar(1);rig.body.rotation.x=0;standUp(hero)}lastRide=null;shadow.scale.setScalar(1);return}
hero.userData.sat=true
let p=hero.position,was=lastRide||p.clone(),vx=(p.x-was.x)/Math.max(dt,.001),vz=(p.z-was.z)/Math.max(dt,.001),speed=Math.min(40,Math.hypot(vx,vz));lastRide=p.clone()
let gap=((angle-rideTurn+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,step0=gap*Math.min(1,dt*(gear==='car'?9:6));rideTurn+=step0;rideLean+=((speed>2?Math.max(-1,Math.min(1,gap*1.4)):0)-rideLean)*Math.min(1,dt*8)
let k=rideScale(),car=gear==='car',t=timer+clock,up=climb&&car?1.25:!party&&car&&floor<0?Math.max(-.35,Math.min(.35,vy*.03)):0
vehicle.scale.setScalar(k);vehicle.rotation.order='YXZ';vehicle.rotation.set(up+(car?0:Math.sin(t*1.7)*.03),rideTurn,rideLean*(car?.07:.22))
vehicle.position.set(p.x,car?(party?p.y-.48:p.y)+(speed>3?Math.sin(t*38)*.012:0):p.y+Math.sin(t*2.2)*.06,p.z);if(climb&&car)vehicle.position.z+=.35
if(car){rollBy-=speed*dt/(.42*k);for(let w of wheels){w.spin.rotation.x=rollBy;w.steer.rotation.y=w.front?Math.max(-.5,Math.min(.5,gap*.9+rideLean*.25)):0}if(steerWheel)steerWheel.rotation.z=rideLean*1.4}
vehicle.updateMatrixWorld()
hero.quaternion.copy(vehicle.quaternion);rig.body.scale.setScalar(k)
if(car){let q=new T.Vector3(-.5,-.33,.12).multiplyScalar(k);q.y+=vehicle.position.y-p.y;rig.body.position.copy(q);sitDown(hero,true,t,false)}
else{rig.body.position.set(0,vehicle.position.y-p.y,0);rig.body.rotation.y=Math.PI;rig.legs.forEach((l,i)=>{l.rotation.set(i?.18:-.18,0,0);l.userData.knee.rotation.x=.12});rig.arms.forEach((a,i)=>{a.rotation.set(-.15,0,(i?1:-1)*(.75+.1*Math.sin(t*3)))})}
for(let b of riders()){let s=seatsOf[gear][b.ride];if(!s)continue;let v=new T.Vector3(s[0],s[1]-.95,s[2]).applyMatrix4(vehicle.matrixWorld);b.root.visible=true;b.dot.visible=false;b.root.scale.setScalar(k);b.root.quaternion.copy(vehicle.quaternion);b.root.position.copy(v);b.pos.copy(p);sitDown(b.root,false,b.clock,speed>14||climb||p.y>3&&party)}
shadow.scale.setScalar((car?2.5:3)*k)
if(!party)cam.position.y+=1.1,cam.position.z+=2.2}

// ---- the course with a ride ----
// the car knocks traps off instead of being hurt by them
function ram(r,what){let o=r[what];if(!o)return;r[what]=null;flung.push({o,r,v:[rnd(-5,5),9+rnd(0,4),-14],s:[rnd(-8,8),rnd(-6,6),rnd(-8,8)],t:1.6});shake=.7;coins(1);say(what==='dryer'?'BONK! Bye, dryer!':what==='bar'?'Spinner smashed!':'Laser smashed!',1);if(Math.random()<.5)talkAbout('smash')}
function looseTick(dt){shake=party?shake:Math.max(0,shake-dt*2.4);flung=flung.filter(l=>{l.t-=dt;if(l.t<0||!l.r.p){l.o.visible=false;return false}l.v[1]-=24*dt;l.o.position.x+=l.v[0]*dt;l.o.position.y+=l.v[1]*dt;l.o.position.z+=l.v[2]*dt;l.o.rotation.x+=l.s[0]*dt;l.o.rotation.y+=l.s[1]*dt;l.o.rotation.z+=l.s[2]*dt;return true})}
// the carpet flies over the course, rises over walls and can't fall out of the sky
function carpetRide(dt,pos){
let [dx,dz]=walkDir(),m=15*dt/Math.max(1,Math.hypot(dx,dz));if(dx||dz)angle=Math.atan2(-dx,-dz)
pos.x=T.MathUtils.clamp(pos.x+dx*m,-20,20);pos.z=T.MathUtils.clamp(pos.z+dz*m,off?BOSS_Z-12.5:BOSS_Z-5,5);pos.y+=dt*9*(Number(held.has(' '))-Number(held.has('x')))
step=pos.z<BOSS_Z-10?LAST+1:pos.z<BOSS_Z+10?LAST:T.MathUtils.clamp(Math.round(-pos.z/GAP),0,LAST-1);let r=rows[step],low=r.h-2.5
for(let z of [pos.z,pos.z-1.8,pos.z-3.4,pos.z+1.6]){let g=ground(pos.x,z,-1e9,r.h+7);if(g)low=Math.max(low,g.y+.75)}
if(pos.y<low)pos.y=Math.min(low,pos.y+dt*17);pos.y=Math.min(pos.y,r.h+15);groundY=pos.y;floor=step;vy=0;climb=null
let u=ground(pos.x,pos.z,-1e9,pos.y+.05);shadow.visible=!!u;if(u)shadow.position.set(pos.x,u.y+.03,pos.z)
for(let i of drawn){let q=rows[i];if(q.coin?.visible&&Math.abs(pos.x-q.x)<1.9&&Math.abs(pos.z-q.z)<2&&pos.y<q.h+3.4&&pos.y>q.h-1.5){coins(1);q.coin.visible=false;grabbed.add(i);persist()}}
let save=Math.floor(Math.min(step,LAST)/5)*5;if(save>checkpoint){saved=checkpoint=save;persist();say(save===LAST?'Fly low over all 3 switches!':'★ Checkpoint '+save+' saved!')}
if(step===LAST&&pos.y<r.h+2.6||step===LAST+1&&pos.y<r.h+4)stand(step,r,pos,false)}
function rideBar(){let show=party||lap;$('loot').hidden=!show;$('sword').hidden=$('prize').hidden=$('life').hidden=$('map').hidden=!party;$('toparty').hidden=party;lifeButton();gearBar()}
// going back in through the portal, or straight to the party
function enterCourse(from,ride){
crew=riders().map(b=>[b.name,b.ride]);checkpoint=saved=from;if(!from)grabbed.clear();persist();clock=ghost=0;shield=false;setup();lap=true;spawn();startBots();rideBar();equip(ride);say(ride==='car'?'Drive! Space hops over gaps':ride==='carpet'?'Fly! Space ↑ or X ↓':'Back in the course!',3);resume()}
function askCourse(){
let ride=inRide()?gear:'walk',go=from=>()=>enterCourse(from,ride)
menu('Back to the course?',ride==='walk'?'You are on foot. For a ride, pick Car or Carpet first, or switch once you are in.':'You are taking the '+ride+(riders().length?' and your friends!':'!'),[['Start from 0',go(0)],['Start from 100',go(100)],['Start from 200',go(200)],['Start from 300',go(300)],['Start from 400',go(400)],['Fight the giant dryer',go(LAST)]])}
function buildPortal(field){
let g=group(-12,0,1,field);g.rotation.y=.62;portal={g,swirl:[]};portalWait=1
for(let j of [-1,1]){tube(g,j*3.1,1.7,0,.42,3.4,'#7c3aed');for(let k=0;k<4;k++)turn(hoop(g,j*3.1,.4+k*.9,0,.45,.08,k%2?'#ffd25a':'#ffffff'),Math.PI/2);starry(g,j*3.1,3.9,0,.5,'#ffd25a',.12)}
hoop(g,0,3.3,0,3.1,.4,'#7c3aed',Math.PI);for(let k=0;k<9;k++){let a=.35+k*.305;motif(g,Math.cos(a)*3.1,3.3+Math.sin(a)*3.1,.42,.24,['star','heart','bolt'][k%3],['#ffd25a','#ff6fb5','#6ff0ff'][k%3])}
let sheet=both(mesh(new T.CircleGeometry(2.75,40),'#8b5cf6',0,2.75,0,g));sheet.material.transparent=true;sheet.material.opacity=.45;glow(sheet,'#7c3aed',.5)
for(let k=0;k<4;k++){let h=hoop(g,0,2.75,.04+k*.03,.55+k*.58,.07,['#6ff0ff','#ff6fb5','#ffd25a','#ffffff'][k],4.4);glow(h,h.material.color,.5);portal.swirl.push(h)}
sign('BACK TO COURSE',7.35,g)}
function portalTick(dt,p){
portal.swirl.forEach((h,k)=>h.rotation.z+=dt*(k%2?-1.5:1.8));let q=portal.g.worldToLocal(p.clone()),near=Math.abs(q.x)<2.7&&Math.abs(q.z)<.9&&p.y<6
if(portalWait>0){if(!near)portalWait-=dt;return}if(near){portalWait=.6;askCourse()}}
