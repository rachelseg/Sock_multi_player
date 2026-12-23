const T=THREE,c=$('board'),d=$('popup'),held=new Set()
let renderer,scene,cam,hero,bubble,shadow,level=1,run=false,shield=false,ghost=0,rows=[],last=0,clock=0,notice=0,floor=0,vy=0,buffer=0,checkpoint=0,step=0,raf,dead=false
const speed=7.4,gravity=25,jumpV=10.8
function coins(n){record+=n;score();try{localStorage.sockcoins=record}catch{}}
function modal(t,m,btn,fn,edit=true){$('talkform')?.remove();$('items').hidden=true;run=false;held.clear();cancelAnimationFrame(raf);$('title').textContent=t;$('msg').textContent=m;$('ok').textContent=btn;$('edit').hidden=!edit;$('ok').onclick=()=>{d.close();fn()};d.showModal()}
$('edit').onclick=()=>{$('jump').textContent='JUMP';d.close();$('home').hidden=false;$('arena').hidden=true;$('person').click()}
d.oncancel=e=>e.preventDefault()
$('pause').onclick=()=>modal('Laundry break','Your socks are safe for now.','Resume',resume)
$('help').onclick=()=>{let playing=run;if(party&&run)return modal('Sock party','Choose any free ride. Take the car or the sword and smash cones, pins, towers, dryers and even the bots. Drive through blue gates, bounce on trampolines or fly through gold hoops. Hold Space to rise or X to descend. Release to hover. The sword pops balloons too. Drive or walk through the purple portal to go back into the course. With the car or carpet, press Get in! so your friends can ride along. Walk out of the meadow to explore the neighborhood: buy a house, get a job, adopt a pet. Press 🎂 to grow up and 🗺️ to travel. Tap the purple button, or press F, to do things. Press T to talk to people. Drag with your mouse or finger to look around, scroll or pinch to zoom, and press V or 👀 to see through your own eyes. Press M or 🔊 to turn the crying sound on or off. Tap 👫 to play with a friend, and tap your picture in the corner to switch players. As a baby or kid, press G to be picked up, C to cry. Press Enter to type what you want to say. Open Prizes for a crown, a gift or a new run.','Got it',resume,false);modal('3D sock obby','Move with WASD, arrows or the screen buttons. Jump with Space or JUMP. Drag to look around, scroll to zoom. Land on the floating platforms and reach the open drawer. Walk up ramps. Line up with the yellow ladder and hold forward to climb. Cross bridges and jump over gaps, red lasers and spinners. Walk off an edge and you fall. Spinners knock you off. Orange tiles wobble and blue arrows boost jumps. Shield absorbs one hit or fall. Invisibility blocks hazards and suction for 5 seconds. Green checkpoints save every 5 of the 500 platforms. Race the bots to the end, chat with them using 💬, or turn them off on the home screen. Finish once and you can come back with the car or carpet. The car smashes traps and drives up walls. At the giant dryer, stand on all 3 switches, then jump into the drawer!','Got it',()=>{if(playing)resume()},false)}
function say(t,n=2){$('tip').textContent=t;notice=n}
// pay 100 coins to jump ahead to the next checkpoint
// restart for free: back to your checkpoint, or the whole obby from stage 1
// the farthest checkpoint you ever reached; you can go back to any checkpoint up to it
var best=0
// a stage is one checkpoint: every 5 obstacles. The obby has 400 stages, then the dryer.
const STAGES=LAST/5,stageAt=i=>Math.floor(Math.min(i,LAST)/5),stageName=i=>stageAt(i)?'Stage '+stageAt(i):'the start'
function goStage(n){n=Math.max(0,Math.min(best,n*5));n-=n%5;resume();saved=checkpoint=n;persist();spawn();say(n?'📍 '+stageName(n)+'. Go go go!':'🔄 Back to the start. Go go go!',2)}
function stageMenu(){let top=stageAt(best),marks=[0];for(let k=5;k<=top;k+=k<20?5:k<100?20:50)marks.push(k);if(top&&!marks.includes(top))marks.push(top);menu('🗺️ Pick a stage','You can go to any stage you have reached, up to stage '+top+' of '+STAGES+'. Type a number or tap one.',marks.map(n=>[n?'📍 Stage '+n+(n===top?' (farthest)':''):'🔄 The start',()=>goStage(n)]));let form=typeForm(t=>{let n=parseInt(t,10);if(!Number.isFinite(n))return say('Type a stage number',1.5);if(n>top)return say('You have only reached stage '+top+' so far',2);d.close();goStage(n)},'Stage number, like 25');form.id='talkform';let inp=form.querySelector('input');if(inp){inp.inputMode='numeric'}form.querySelector('button').textContent='Go!';$('items').before(form)}
function restartMenu(){if(party||apart>0||$('arena').hidden)return;menu('↺ Restart','It’s free! Your coins stay with you.',[['📍 Back to my last checkpoint'+(checkpoint?' (stage '+stageAt(checkpoint)+')':''),()=>{resume();spawn();say('📍 Back at '+stageName(checkpoint),1.6)}],['🗺️ Pick any stage I have reached',stageMenu],['🔄 Start the obby over',()=>menu('🔄 Start over?','You go back to the start. You keep your coins and clothes, and you can still jump back to any stage you have reached.',[['Yes, start over!',()=>{resume();saved=checkpoint=0;persist();spawn();say('🔄 Back to the start. Go go go!',2)}],['No, keep my place',()=>resume()]])]])}
function skipCheckpoint(){if(!run||party||apart>0)return;if(checkpoint>=LAST)return;if(record<100)return say('You need 100 🪙 to skip. You have '+record,2);let next=Math.min(LAST,checkpoint-checkpoint%5+5);coins(-100);saved=checkpoint=next;persist();spawn();say('⏭ Skipped to stage '+stageAt(next)+'!',2)}
function buy(k){if(!run)return
if(k==='shield'&&shield||k==='ghost'&&ghost>0)return
let cost=k==='shield'?5:8;if(record<cost)return say('Need '+(cost-record)+' more coins')
coins(-cost);if(cost===5)shield=true;else ghost=5}
$('shield').onclick=()=>buy('shield');$('skipcp').onclick=skipCheckpoint;$('restart').onclick=restartMenu;$('ghost').onclick=()=>buy('ghost')
function press(k){if(!run)return;if(arr)return arrangeKey(k);if(k==='f'){doIt();return}if(k==='t'){talkTo();return}if(k==='g'){life.started&&life.age>=20?toggleHold():toggleCarry();return}if(k==='c'){cryNow();return}if((party||lap)&&gear==='carpet'&&(k===' '||k==='x')){held.add(k);return}if(party&&(k==='q'||k==='e'))return;if(k===' '&&party&&gear==='sword')swing();else if(k===' ')buffer=.18;else if(k==='q'||k==='e')buy(k==='q'?'shield':'ghost');else held.add(k)}
const key=e=>({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'}[e.key]||e.key.toLowerCase())
onkeydown=e=>{if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;if(e.key==='Enter'&&run&&!act&&$('phrases').hidden&&e.target.tagName!=='BUTTON'){e.preventDefault();$('talk').click();$('phrases').querySelector('input')?.focus();return}if(run&&['w','a','s','d',' ','q','e','x','f','t','g','c'].includes(key(e))){e.preventDefault();if(!e.repeat)press(key(e))}}
onkeyup=e=>held.delete(key(e))
for(let el of document.querySelectorAll('[data-k]')){
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);el.classList.add('on');press(el.dataset.k)}
el.onlostpointercapture=()=>{held.delete(el.dataset.k);el.classList.remove('on')}}
onblur=()=>{if(run)$('pause').click()}
function mesh(geo,color,x,y,z,parent=scene){let o=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.72}));o.position.set(x,y,z);parent.add(o);return o}
function block(x,y,z,w,h,l,color,parent){return mesh(new T.BoxGeometry(w,h,l),color,x,y,z,parent)}
function group(x,y,z,parent=scene){let o=new T.Group();parent.add(o);o.position.set(x,y,z);return o}
function ball(x,y,z,r,col,parent){return mesh(new T.SphereGeometry(r,14,10),col,x,y,z,parent)}
function sign(str,y,parent){let a=document.createElement('canvas');a.width=512;a.height=112;let ctx=a.getContext('2d');ctx.fillStyle=ink;ctx.roundRect(0,0,512,112,35);ctx.fill();ctx.fillStyle='white';ctx.font='900 52px sans-serif';if(str.length>11)ctx.font='900 '+Math.floor(570/str.length)+'px sans-serif';ctx.textAlign='center';ctx.fillText(str,256,74);let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;let sp=new T.Sprite(new T.SpriteMaterial({map}));sp.scale.set(3.4,.745,1);sp.position.y=y;parent.add(sp)}
function setup(){lap=false;prop=null;act=quest=near=pet=townRoot=null;resetFolk();buildings=[];doings=[];solids=[];$('do').hidden=true;$('fade').classList.remove('on');flung=[];portal=null;lastRide=null;rideTurn=0;$('down').hidden=true;party=false;partyRoot=null;vehicle=null;gear='walk';$('loot').hidden=true;document.querySelector('.controls').hidden=false;jet=boots=freeze=0;extraJump=false;
if(scene)scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})
scene=new T.Scene();scene.background=new T.Color('#96dbff');scene.fog=new T.Fog('#c1e7ff',18,54)
cam=new T.PerspectiveCamera(55,1,.05,100)
scene.add(new T.HemisphereLight(0xfffaff,0xd2b2ff,2));let sun=new T.DirectionalLight(0xfff0cf,2);sun.position.set(-6,12,5);scene.add(sun)
boss=null; pads=[]; gusts=[]; off=false; arenaTime=0
drawn=new Set();rows=makeCourse()
hero=group(0,0,0);buildPerson(hero)
bubble=ball(0,1.16,0,1.58,'#38caff',hero);bubble.material.transparent=true;bubble.material.opacity=.32;bubble.material.depthWrite=false
shadow=mesh(new T.CircleGeometry(.55,24),ink,0,.02,0);shadow.rotation.x=-Math.PI/2;shadow.material.transparent=true;shadow.material.opacity=.33
}
function resize(){if(!renderer||!cam||!c.clientWidth)return;renderer.setSize(c.clientWidth,c.clientHeight,false);cam.aspect=c.clientWidth/c.clientHeight;cam.fov=cam.aspect<.85?68:54;cam.updateProjectionMatrix()}
onresize=resize
function spawn(){climb=shove=null;swept=false;let r=rows[checkpoint];hero.position.set(r.x,r.h,r.z+(checkpoint===LAST?8:0));groundY=r.h;drawNear(hero.position.z,true);for(let q of rows)if(q.fade&&(q.gone||q.touched)){q.gone=q.touched=false;q.fadeT=0;if(q.p){q.p.visible=true;q.p.scale.setScalar(1)}}for(let q of rows)if(q.type==="f")q.crack=0;floor=step=checkpoint;vy=buffer=0;held.clear();dead=false}
function resume(){resize();run=true;last=performance.now();raf=requestAnimationFrame(frame)}
function game(){
$('home').hidden=true;$('arena').hidden=false;$('team').textContent=$('names').value||'My socks'
if(!renderer){try{renderer=new T.WebGLRenderer({canvas:c,antialias:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio))}catch{modal('3D graphics unavailable','Open this game in a browser with WebGL enabled.','Back',()=>$('edit').click(),false);return}}
checkpoint=saved;clock=ghost=0;shield=false;crew=[];setup();if(saved===LAST+1||skipping){skipping=false;checkpoint=LAST;spawn();startBots();enterParty();resume();return}lap=done;spawn();startBots();rideBar();talkWait=1.6;say(checkpoint===LAST?'Hit all 3 switches!':checkpoint?'Stage '+stageAt(checkpoint)+' • Keep going!':'Walk up the ramp • Hold forward to climb',3);resume()}
$('start').onclick=game
$('skip').onclick=()=>{if(saved===LAST+1){saved=0;grabbed.clear();persist()}else skipping=true;game()}
$('toparty').onclick=()=>{if(!run||party)return;if(!lifeOpen())return say('🔒 Reach stage '+LIFE_AT/5+' to unlock Life! You are on stage '+stageAt(Math.max(checkpoint,best)),2.6);held.clear();buffer=vy=0;enterParty()}
$('do').onclick=doIt;$('skipact').onclick=skipAct;$('life').onclick=()=>{if(run&&party&&!act)lifeMenu()};$('map').onclick=()=>{if(run&&party&&!act)mapMenu()}
$('ride').onclick=()=>{if(run)callCrew()}
function hit(fall,reason){talkAbout('youfell');if(lap&&!shield){spawn();say('Back to checkpoint '+checkpoint);return}
if(shield){shield=false;if(fall)spawn();else ghost=1.2;say('Shield saved the pair!');return}
dead=true;modal(reason||(fall?'Into the laundry pile!':'CHOMP!'),'Try again from '+(checkpoint?'your last checkpoint.':'the start.'),'Try again',()=>{spawn();resume()})}
function update(dt){
if(party){partyTick(dt);return}
if(freeze<=0)clock+=dt;freeze=Math.max(0,freeze-dt);jet=Math.max(0,jet-dt);boots=Math.max(0,boots-dt);ghost=Math.max(0,ghost-dt);notice-=dt;if(notice<=0)$('tip').textContent=(jet||boots||freeze)?[jet?'Double jump '+Math.ceil(jet):'',boots?'Grip '+Math.ceil(boots):'',freeze?'Freeze '+Math.ceil(freeze):''].filter(Boolean).join(' · '):step===LAST?(off?'Jump into the drawer!':pads.map((a,i)=>a.on?'✓':['← Left','Right →','Center ↑'][i]).join('  ·  ')):''
let pos=hero.position
if(!off&&(floor===LAST||pos.z<BOSS_Z+10)){fight(pos,dt);if(!run)return}
for(let i of drawn){let r=rows[i],diff=Math.min(i,100)
if(r.type==='f'&&!r.crack)r.p.position.y=r.h;if(r.type==='f'&&r.crack>0){r.crack+=dt;r.p.rotation.z=Math.sin(r.crack*38)*.022*Math.max(0,1-r.crack);if(r.crack>1.1)r.crack=0}
if(r.belt){r.belt.forEach((b,j)=>b.position.z=((clock*6+j*1.1)%4)-2)
}
if(r.bar)r.bar.rotation.y=clock*(1.15+diff*.012)
if(r.type==='r'&&r.beam)r.beam.position.z=Math.sin(clock*1.95)*1.2
if(r.spin&&r.wheel){let a=r.spin*dt;r.wheel.rotation.y+=a;if(floor===i){let x=pos.x-r.x,z=pos.z-r.z,c=Math.cos(a),s=Math.sin(a);pos.x=r.x+x*c+z*s;pos.z=r.z-x*s+z*c;angle+=a}}
if(r.blink!=null){let t=(clock+r.blink)%4.2,gone=t>3.3;if(r.glow){r.glow.color.setHSL((clock*.15+i*.13)%1,.85,.62);r.glow.emissive.copy(r.glow.color);r.glow.emissiveIntensity=t>2.6&&!gone?.35+.4*Math.sin(clock*30):.35}if(gone!==!!r.gone){r.gone=gone;r.p.visible=!gone;if(gone&&floor===i)floor=-1}}
if(r.fade){if(r.touched&&floor!==i&&step>i&&!r.gone){r.fadeT=(r.fadeT||0)+dt;r.p.scale.setScalar(Math.max(.05,1-r.fadeT*1.6));if(r.fadeT>.6){r.gone=true;r.p.visible=false}}if(r.glow)r.glow.emissive?.setHSL((clock*.3+i*.1)%1,.9,.35)}
if(r.halves){let on=Math.floor((clock+r.lava)/2.4)%2,warn=((clock+r.lava)%2.4)>1.8;r.lavaSide=on?1:-1;r.halves.forEach((m,j)=>{let hot=(j?1:-1)===r.lavaSide;m.color.set(hot?'#ff4d12':warn&&!hot?'#ffb27a':'#5ed6a4');m.emissive.set(hot?'#ff2200':'#000000')})}
if(r.flag)r.flag.material.color.set(i<=checkpoint?'#39e08b':'#ff4f8b')
if(r.moving){let prev=r.x;r.x=r.p.position.x=r.base+Math.sin(clock*(1+diff*.009)+i)*(r.amp||.85);if(floor===i)pos.x+=r.x-prev}
if(r.coin){r.coin.rotation.z=clock;r.coin.rotation.y=clock*2;r.coin.position.y=.82+.1*Math.sin(clock*3)}
if(r.dryer)r.dryer.position.x=(r.w/2-.64)*Math.sin(clock*(1+diff*.016))
if(r.lift)r.h=r.p.position.y=r.baseH+Math.sin(clock*1.5+i)*r.lift}
if(lap&&gear==='carpet'){carpetRide(dt,pos);return}
if(floor>=0)extraJump=true
if(buffer>0&&floor<0&&extraJump&&jet&&!climb){vy=jumpV;extraJump=false;buffer=0}
if(buffer>0&&floor>=0){vy=rows[floor].type==="b"?13:rows[floor].belt?12.65:jumpV;floor=-1;buffer=0}
buffer-=dt
let [dx,dz]=climb?rawDir():walkDir(),m=(gear==='car'?11.5:speed*(typeof fast!=='undefined'&&fast>0?1.55:1))*dt/Math.max(1,Math.hypot(dx,dz))
if(climb){
pos.y=Math.max(climb.low,Math.min(climb.h,pos.y-dz*dt*(gear==='car'?11:4.6)));vy=buffer=0;shadow.visible=false
if(pos.y>=climb.h){pos.z=climb.z+1.66;step=floor=climb.i;groundY=climb.h;climb=null;notice=0}
else if(pos.y===climb.low&&dz>0){pos.z+=.27;groundY=climb.low;climb=null;floor=-1}
return}
let belt=rows[floor]
if(belt?.belt&&pos.z>=belt.z-2.2&&!boots&&!freeze&&gear!=='car')pos.z+=dt*(10.8+Math.min(2,floor*.02))
if(shove){pos.x+=shove.x*dt;pos.z+=shove.z*dt;shove.t-=dt;if(shove.t<=0)shove=null;m*=.2}else if(floor>=0)swept=false
if(lap&&(dx||dz))angle=Math.atan2(-dx,-dz)
pos.x+=dx*m;pos.z+=dz*m
for(let i=Math.max(1,step-2);i<=Math.min(LAST-1,step+3);i++){
let r=rows[i];if(!r.link)continue
let wall=r.z+2.2
if(r.link===2&&pos.z<wall+.42&&pos.z>wall-2&&pos.y<r.h-.05&&Math.abs(pos.x)<4){
pos.z=wall+.42
if(Math.abs(pos.x)<(gear==='car'?4:1.45)&&dz<0&&pos.y>=r.low-.18){climb=r;floor=-1;if(gear!=='car')pos.x=0;vy=0;say('Hold ↑ to climb • ↓ to descend',30);return}
if(dz<0)say('Line up with the yellow ladder',.6)
}
}
let g,landed=floor<0
if(floor>=0){
// on the ground: anything taller than a step is a wall, otherwise follow the surface
vy=0;pushOut(pos,.45);g=ground(pos.x,pos.z,pos.y-.6,pos.y+.45)
}else{
let old=pos.y;vy-=gravity*dt;pos.y+=vy*dt
g=ground(pos.x,pos.z,pos.y,vy<=0?old+.35:pos.y+.35)
if(g&&vy>0){pos.y=g.y;g=null}
if(!g)pushOut(pos)
}
if(g){pos.y=groundY=g.y;vy=0;floor=step=g.i;if(g.top&&stand(g.i,rows[g.i],pos,landed))return}else floor=-1
let under=ground(pos.x,pos.z,-1e9,pos.y+.05);shadow.visible=!!under;if(under)shadow.position.set(pos.x,under.y+.03,pos.z)
for(let i of drawn){let r=rows[i]
let x=pos.x-r.x,z=pos.z-r.z
// hazards and coins only count on their own platform
if(Math.abs(x)>r.w/2+.15||Math.abs(z)>r.l/2+.05)continue
if(r.coin?.visible&&Math.abs(x)<1.15&&Math.abs(z)<1.62&&pos.y>=r.h-.8&&pos.y<r.h+2.8){coins(1);r.coin.visible=false;grabbed.add(i);persist()}
if(pos.y>=r.h-.1&&pos.y<r.h+.55&&!ghost){
if(r.beam&&Math.abs(z-r.beam.position.z)<(gear==='car'?1.2:.31)){if(gear==='car')ram(r,'beam');else{hit(false,'Socks toasted! 🔥');return}}
if(r.bar&&gear==='car'&&Math.abs(z*Math.cos(r.bar.rotation.y)+x*Math.sin(r.bar.rotation.y))<1.1)ram(r,'bar')
if(r.bar&&Math.abs(z*Math.cos(r.bar.rotation.y)+x*Math.sin(r.bar.rotation.y))<.33){if(shield){hit(false);return}if(!shove)sweep(pos,x,z)}}
if(r.dryer&&gear==='car'&&Math.abs(z)<2&&Math.abs(x-r.dryer.position.x)<1.8)ram(r,'dryer')
if(r.dryer&&!ghost&&Math.abs(z)<.87&&Math.abs(x-r.dryer.position.x)<1.02&&pos.y<r.h+1.46&&pos.y>=r.h-.3){hit(false);return}
}
if(pos.y<groundY-3.6&&!ground(pos.x,pos.z,-1e9,pos.y+.05)){if(swept){talkAbout('youfell');spawn()}else hit(true)}
}
function frame(now){if(!run)return;let dt=Math.min(.06,(now-last)/1000),whole=dt;last=now;while(dt>0&&run){let t=Math.min(dt,.01);update(t);dt-=t}
if(!party){drawNear(hero.position.z);tintSky(hero.position.z)}botTick(whole)
let pos=hero.position,y=climb||floor>=0?pos.y:groundY+(pos.y>groundY?(pos.y-groundY)*.38:0)
cam.position.set(pos.x*.8,y+(step===LAST?9:6.35),pos.z+(step===LAST?9:7.35));cam.lookAt(pos.x*.8,y+.78,pos.z-2.45)
bubble.visible=shield
let [dx,dz]=climb?rawDir():walkDir()
pose(hero,climb?clock:strideTime(whole,!!(dx||dz)),!!(dx||dz),!!climb,climb?0:dx||dz?Math.atan2(-dx,-dz):0,!climb&&(party?gear!=='car'&&gear!=='carpet'&&pos.y>.06:floor<0))
if(party)partyCamera(pos);looseTick(whole);if(!party&&shake)cam.position.x+=shake*.25*Math.sin(clock*70);rideFrame(whole);lifeFrame(whole);folkFrame(whole);if(hero.userData.faded!==!!ghost){hero.userData.faded=!!ghost;hero.userData.rig.body.traverse(a=>{if(a.material){a.material.transparent=!!ghost||a.isSprite===true||a.userData.decal===true;a.userData.solid??=a.material.opacity;a.material.opacity=a.userData.solid*(ghost?.43:1);a.material.needsUpdate=true}})}
$('shopRow').hidden=party||!atShop()
$('time').textContent=party?(!inMeadow(hero.position)?(inTower()?innerWidth<620?'💰':'💰 Billionaire Tower':inFash()?innerWidth<620?'👗':'👗 Style City':inLand()?innerWidth<620?'🧦':'🧦 Lost Socks':innerWidth<620?'🏘️':'🏘️ Neighborhood'):gear==='carpet'?hero.position.y.toFixed(1)+' m • '+ringScore+'/10':gear==='car'?'Gate '+gateScore+'/8 • 💥 '+smashed:'🎈 '+popped+'/12'+(gear==='sword'?' • 💥 '+smashed:'')):step>=LAST?(off?'Drawer →':'Boss '+pads.filter(p=>p.on).length+'/3'):(innerWidth<620?'':'Stage ')+stageAt(step)+' / '+STAGES
$('skipcp').hidden=checkpoint>=LAST;$('shield').textContent=shield?'Shield ✓':'Shield · 5 🪙';$('ghost').textContent=ghost?'Invisible '+ghost.toFixed(1)+'s':'Invisible · 8 🪙'
drawView();if(run)raf=requestAnimationFrame(frame)}
let climb=null,boss,pads=[],gusts=[],off=false,arenaTime=0,saved=0,grabbed=new Set()
try{let v=JSON.parse(localStorage.obbySave);if(v){saved=v.n||v.saved<100?v.saved:100;if(v.n&&v.n!==LAST&&v.saved>=v.n+1)saved=LAST+1;else if(v.n&&v.n!==LAST&&v.saved>LAST)saved=LAST;grabbed=new Set(v.grabbed);done=!!v.done||v.saved===LAST+1||!v.n&&v.saved>100;best=v.n===LAST?Math.max(v.best||0,saved<=LAST?saved:0):Math.min(v.saved||0,v.n||0,LAST);best-=best%5}}catch{}
// Life opens once you reach stage 10
var LIFE_AT=50
function lifeOpen(){return done||best>=(LIFE_AT||50)}
function lifeButton(){let b=$('toparty');b.textContent=lifeOpen()?'🏘️ Skip to life':'🔒 Life opens at stage '+LIFE_AT/5;b.classList.toggle('locked',!lifeOpen())}
function persist(){let was=lifeOpen();try{if(saved<=LAST)best=Math.max(best,saved);localStorage.obbySave=JSON.stringify({saved,grabbed:[...grabbed],n:LAST,done,best})}catch{}$('start').textContent=saved===LAST+1?'Enter party ▶':saved?'Resume at stage '+stageAt(saved)+' ▶':'Play 3D obby ▶';$('skip').hidden=!lifeOpen();$('skip').textContent=saved===LAST+1?'↺ Course':'🏘️ Go to life';lifeButton();if(!was&&lifeOpen()&&run&&!party)setTimeout(()=>say('🏘️ Life is unlocked! Tap “Skip to life” any time',4),1200)}
persist()
function makeBoss(r){
let p=r.p
for(let [x,z] of [[-5,4],[5,2],[0,-3.6]]){
let a=group(x,0,z,p);pads.push(a)
mesh(new T.CylinderGeometry(1.4,1.55,.22,24),'#ffcd06',0,.1,0,a)
for(let v of [-1,1])block(0,.23,0,1.5,.04,.32,ink,a).rotation.y=v*.78
}
boss=group(0,0,-8,p)
block(0,3,0,7,6,2,'#f34d70',boss)
block(0,5.31,1,6.75,1.12,.18,'#fff2d8',boss)
for(let j of [-1,1]){block(j*1.2,5.36,1.13,1.8,.28,.19,ink,boss).rotation.z=j*.27;ball(j*2.85,5.31,1.13,.29,'#ff445a',boss)}
for(let j=0;j<3;j++)mesh(new T.CylinderGeometry(2.3-j*.2,2.3-j*.2,.22,40),['#611458','#e9ddff',ink][j],0,2.41,1.15+j*.14,boss).rotation.x=Math.PI/2
for(let i=0;i<18;i++){let a=i*Math.PI/9;mesh(new T.ConeGeometry(.3,.72,4),'white',Math.sin(a)*1.57,2.41+Math.cos(a)*1.57,1.65,boss).rotation.z=Math.PI-a}
sign('THE DEVOURER',6.7,boss)
for(let j=0;j<20;j++)gusts.push(block(0,0,0,.07,.06,1,'#d2faff',boss))
}
function fight(pos,dt){
arenaTime+=dt
let pull=arenaTime%4>2.4?5.4:1.45
for(let [i,a] of gusts.entries()){let f=(arenaTime*.66+i*.21)%1;a.position.set(Math.sin(i*15)*6*(1-f),.52+f*2,15-13*f);a.scale.z=pull*.32}
if(!ghost&&!inRide()&&pos.z<BOSS_Z+7){
pos.z-=dt*pull;pos.x-=dt*pos.x*pull*.073
if(pos.z<BOSS_Z-5&&Math.abs(pos.x)<3.7){hit(false,'Slurped up!');if(run)spawn()}
}
if(pos.z<BOSS_Z-5)pos.z=BOSS_Z-5
}
function connect(r){
let part=r.link
let height=part===1?1.5:0,length=Math.hypot(.95,height)
let road=block(0,r.low-r.h+height/2-.09,2.675,r.linkWidth,.19,length+.12,part===1?'#ffc452':'#ffb979',r.p)
road.rotation.x=Math.atan2(height,.95)
if(part===2){
block(0,-2.32,1.87,r.w,4.4,.5,'#5952ac',r.p)
for(let x of [-1.32,1.32])block(x,-2.04,2.22,.2,4.98,.21,'#ffac13',r.p)
for(let y=-4.25;y<=0;y+=.45)block(0,y,2.24,2.65,.15,.2,'#ffeb59',r.p)
sign('↑ CLIMB',-1.75,group(2.65,0,2.27,r.p))
}
if(part===4){for(let side of [-1,1]){for(let z of [1.55,3.8])block(side*1.78,.38,z,.12,.85,.12,ink,r.p);block(side*1.78,.8,2.65,.1,.13,2.48,'#fff4dd',r.p)}}
}

let party=false,partyRoot,gear='walk',vehicle,jet=0,boots=0,freeze=0,extraJump=false,beltMsg=-1,popped=0,balloons=[],timer=0,flight=0,angle=0,hat,tiles=[],slash=0
function atShop(){return floor>0&&floor%25===0&&(floor!==LAST||hero.position.z>BOSS_Z+7)}
function menu(t,desc,options){$('talkform')?.remove()
modal(t,desc,'Back',resume,false)
let box=$('items');box.innerHTML='';box.hidden=false
options.forEach(([name,fn,disabled])=>{let b=document.createElement('button');b.textContent=name;b.disabled=!!disabled;b.onclick=()=>{d.close();fn()};box.append(b)})
}
$('shop').onclick=()=>{if(!atShop())return
let offers=[['Double jump • 35s',6,()=>jet=35],['Grip boots • 60s',4,()=>boots=60],['Freeze moving traps • 25s',7,()=>freeze=25]]
menu('Checkpoint shop',record+' coins • Grip boots stop backward belts. Jump once more in midair with the jump upgrade.',offers.map(([n,c,f])=>[n+' · '+c+' 🪙',()=>{coins(-c);f();resume()},record<c]))}
function makeHat(){hat=group(0,2.37,0,hero.userData.rig.body);hat.visible=false
mesh(new T.CylinderGeometry(.38,.31,.19,16),'#ffbe24',0,0,0,hat)
for(let i=0;i<6;i++)mesh(new T.ConeGeometry(.12,.27,5),'#ffcc36',.29*Math.sin(i*Math.PI/3),.16,.29*Math.cos(i*Math.PI/3),hat)}
function enterParty(){
let kept='walk';lap=false;flung=[];if(!done){done=true;persist()}
party=true;off=true;ghost=0;shield=false;climb=null;timer=popped=flight=angle=slash=0;balloons=[];tiles=[]
held.clear();buffer=vy=0;floor=step=LAST
$('loot').hidden=false;document.querySelector('.controls').hidden=true
for(let i of drawn)rows[i].p.visible=false;hero.position.set(0,0,7)
buildField()
if(!gearOk(kept))kept='walk';makeHat();if(life.started)redress();setPet();if(life.at){hero.position.set(life.at[0],0,life.at[1]);life.at=null;keepLife()}lifeChip()
equip(kept);rideBar();talkWait=1.5;say('Party meadow • Walk out any side to explore the neighborhood!',5)}
function equip(k){
if(!party&&k!=='walk'){if(run)say('No rides in the obby. Jump it yourself!',2);k='walk'}
if(!gearOk(k)){say(life.age<20?'You can get that when you are 20':'Buy that at Rides & Gear first',2);k='walk'}
if(!party&&!lap||party&&!partyRoot)return
if(!['car','carpet'].includes(k)||gear!==k)riders().forEach(b=>{if(k==='car'||k==='carpet')return;letOut(b)})
if(lap&&!party&&floor>=0&&gear==='carpet')floor=-1
$('down').hidden=k!=='carpet';held.clear();if(vehicle){scene.remove(vehicle);clearModel(vehicle)}
vehicle=group(0,0,0);gear=k;angle=flight=slash=buffer=vy=0
for(let id of ['walk','car','carpet','sword'])$(id).setAttribute('aria-pressed',id===k)
$('jump').textContent=k==='sword'?'SWING':k==='carpet'?'UP':k==='car'?(party?'BOOST':'HOP'):'JUMP'
if(k==='car'){buildCar(vehicle);say(party?'Smash everything! • Space to boost':'Drive! Space hops over gaps')}
if(k==='carpet'){buildCarpet(vehicle);say('Hold Space ↑ or X ↓ • Release to hover')}
if(k==='sword'){block(0,1,-1.95,.24,.21,2.6,'#77f5ff',vehicle);block(0,1,-.94,.97,.26,.25,'#ffce42',vehicle);say('Swing at anything! It all goes flying')}
}
for(let id of ['walk','car','carpet','sword'])$(id).onclick=()=>id==='car'?takeCar():equip(id)
function swing(){slash=.42;let count=0,p=hero.position;for(let b of balloons)if(b.visible&&b.position.distanceTo(p)<3.65){b.visible=false;popped++;count++;coins(1);burst(b.position)}
let hits=swordHit(p);say(hits||(count?'Pop! +'+count+' coins':'Get closer to something and swing!'),1.2)}
$('prize').onclick=()=>menu('Prize booth','Free victory crown and 2 coins per gift!',[['Wear a gold crown',()=>{hat.visible=true;resume()}],['Open a gift',()=>{coins(2);gift=true;say('You got 2 bonus coins!');resume()},gift],['Restart course from 0',()=>{saved=0;grabbed.clear();persist();$('jump').textContent='JUMP';game()}]])
let gift=false
function partyTick(dt){
timer+=dt;notice-=dt;if(notice<0)$('tip').textContent=''
if(act){held.clear();buffer=0;actTick(dt,hero.position);townTick(hero.position);petTick(dt,hero.position);shadow.position.set(hero.position.x,.05,hero.position.z);if(vehicle)vehicle.position.copy(hero.position);return}
let p=hero.position,[dx,dz]=walkDir()
if(buffer>0){if(gear==='carpet')flight=0;else if(gear==='car')flight=1;else if(p.y===landFloor(p))vy=9;buffer=0}
let m=dt*(gear==='car'?(flight?28:16):gear==='carpet'?17:walkSpeed())/Math.max(1,Math.hypot(dx,dz))
if(gear==='car')flight=Math.max(0,flight-dt)
if(dx||dz)angle=Math.atan2(-dx,-dz)
let oldX=p.x,oldZ=p.z;if(farAway(p)){p.x+=dx*m;p.z+=dz*m;landEdge(p)}else{p.x=T.MathUtils.clamp(p.x+dx*m,-TOWN.x,TOWN.x);p.z=T.MathUtils.clamp(p.z+dz*m,TOWN.z0,TOWN.z1)}keepOut(p,gear==='car'?1.7:gear==='carpet'?1.4:.25+.25*bodySize());keepOffFurniture(p,inRide()?.8:.2+.23*bodySize());hardStop(p,oldX,oldZ);lakeRules(p)
if(gear==='carpet')p.y=T.MathUtils.clamp(p.y+dt*9*(Number(held.has(' '))-Number(held.has('x'))),.5,32)
else if(gear==='car'){vy-=dt*24;p.y=Math.max(.48,p.y+vy*dt);if(p.y===.48)vy=0}
else{let low=landFloor(p);vy-=dt*(inLand(p)?15:24);p.y=Math.max(low,p.y+vy*dt);if(p.y<=low)vy=0}
fieldTick(dt,p);crashTick(dt,p);portalTick(dt,p);if(!run)return;lifeTick(dt,p);if(!run)return;vehicle.position.copy(p);if(gear==='car')vehicle.position.y=p.y-.48
slash=Math.max(0,slash-dt);vehicle.rotation.y=angle+slash*15
shadow.position.set(p.x,landFloor(p)+.05,p.z);shadow.visible=true
for(let [i,b] of balloons.entries())b.position.y=.22+.22*Math.sin(timer*2+i)
}
function partyCamera(p){let height=gear==='carpet'?p.y*.32:0,[H,D,s]=inRide()?[6.3,10,1]:lifeCam();cam.position.set(p.x+shake*.35*Math.sin(timer*71),p.y+H+height+shake*.3*Math.sin(timer*83),p.z+D);cam.lookAt(p.x,p.y*.86+.5*s,p.z-2*s);cam.far=240;cam.updateProjectionMatrix();hero.userData.rig.body.rotation.y=angle+Math.PI}
dress()
let rings=[],gates=[],springs=[],ringScore=0,gateScore=0,disco,fireworks=[]
function buildField(){
rings=[];gates=[];springs=[];ringScore=gateScore=0;fireworks=[]
let field=partyRoot=group(0,0,0)
scene.background=new T.Color('#90dfff');scene.fog=new T.Fog('#d1faff',45,135)
for(let n=0;n<12;n++)block(-55+10*n,-.23,0,10,.36,120,n%2?'#8ad16e':'#94d975',field)
for(let j of [-1,1]){
for(let a=0;a<2;a++){
for(let e of [-1,1])block(a?60*j:e*34,.36,a?e*34:60*j,a?.4:52,.7,a?52:.4,'#fffbdb',field)
for(let i=-5;i<=5;i++){if(!i)continue
let tree=group(a?64*j:i*11,0,a?i*11:64*j,field)
block(0,1.6,0,1.3,4,1.3,'#a0613b',tree);oval(0,5,0,3.5,4+Math.cos(i),3.5,i%3?'#399d69':'#f39bbc',tree)
}}
}
for(let n=0;n<24;n++){let a=n*Math.PI/12;oval(290*Math.sin(a),0,270*Math.cos(a),52,34+16*Math.sin(n),50,'#6bc6ac',field)}
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)tiles.push(block(i*2,-.04,j*2,1.97,.13,1.97,'#ff99de',field))
buildCrash(field);buildPortal(field);buildTown(field)
disco=mesh(new T.IcosahedronGeometry(.99,1),'#bd99ff',0,6.3,0,field);disco.material.flatShading=true
for(let i=0;i<12;i++){let a=i*Math.PI/6,b=group(15*Math.sin(a),0,15*Math.cos(a),field);ball(0,1.28,0,.68,['#ff4380','#22daff','#ffbb30'][i%3],b).scale.y=1.24;block(0,.34,0,.035,.8,.035,'white',b);balloons.push(b)}
for(let i=0;i<10;i++){let a=i*Math.PI/5,x=31*Math.sin(a),z=-31*Math.cos(a)
let r=group(x,3+i*2.6,z,field);r.rotation.y=-a+Math.PI/2
mesh(new T.TorusGeometry(3.4,.25,10,32),'#ffb314',0,0,0,r);sign((3+i*2.6).toFixed(1)+' m',4.4,r)
rings.push(r)}
for(let i=0;i<8;i++){let a=i*Math.PI/4,x=46*Math.sin(a),z=-46*Math.cos(a)
let gate=group(x,0,z,field);gate.rotation.y=-a+Math.PI/2
for(let j of [-1,1])block(5*j,2.1,0,.5,4.2,.6,'#2441fa',gate)
block(0,4.2,0,10.5,.55,.6,'#2441fa',gate);sign('GATE '+(i+1),5.1,gate);gates.push(gate)
if(!i){mesh(new T.RingGeometry(40,52,96),'#525371',0,.01,0,field).rotation.x=-Math.PI/2
for(let j=0;j<48;j++){let v=j*Math.PI/24;block(46*Math.sin(v),.023,46*Math.cos(v),2.7,.018,.22,'white',field).rotation.y=v}}
}
for(let j of [-1,1])for(let k of [-1,1]){
let b=group(j*17,0,k*17,field);springs.push(b)
mesh(new T.CylinderGeometry(3,3,.34,24),'#7532d9',0,.12,0,b)
mesh(new T.TorusGeometry(2.77,.24,8,28),'#ffac54',0,.26,0,b).rotation.x=Math.PI/2;sign('BOUNCE!',1,group(0,0,-3,b))}
for(let i=0;i<32;i++){let b=block(0,0,0,.13,.33,.08,['#ff51b4','#ffde43','#42efff'][i%3],field);b.visible=false;fireworks.push(b)}
}
function burst(p){fireworks.forEach((b,i)=>{b.position.copy(p);b.visible=true;b.userData.life=1.3;b.rotation.z=i})}
function fieldTick(dt,p){
disco.rotation.y+=dt;tiles.forEach((o,i)=>o.material.color.setHSL((i*.33+timer*.25)%1,.94,.67))
for(let [i,b] of fireworks.entries())if(b.visible){b.userData.life-=dt;b.position.x+=Math.cos(i)*dt*5;b.position.z+=Math.sin(i)*dt*5;b.position.y+=dt*(b.userData.life*16-7);b.rotation.x+=dt*6;b.visible=b.userData.life>0}
if(gear==='walk'||gear==='sword')for(let b of springs)if(Math.hypot(p.x-b.position.x,p.z-b.position.z)<3&&p.y<.38&&vy<=0){vy=22;burst(p);say('Boing!',1)}
if(gear==='carpet')for(let b of rings)if(b.visible&&p.distanceTo(b.position)<3.15){b.visible=false;ringScore++;coins(2);burst(p);say(ringScore===10?'Sky champion!':'Sky ring +2 coins',1.4)}
if(gear==='car')for(let b of gates)if(!b.userData.done&&p.distanceTo(b.position)<4.8){b.userData.done=true;gateScore++;coins(2);burst(p);for(let part of b.children)if(part.isMesh)part.material.color.set('#67ff75');say(gateScore===8?'Race champion!':'Gate cleared +2 coins',1.4)}
}
// ---- course shapes and solid surfaces ----
let groundY=0,shove=null,swept=false
// a spinner knocks you off its platform; no message, and a fall after it restarts you quietly
function sweep(pos,x,z){let d=Math.hypot(x,z)||.01,ux=d<.2?0:x/d,uz=d<.2?1:z/d,vx=uz+ux*.7,vz=-ux+uz*.7,l=Math.hypot(vx,vz);shove={x:vx/l*13,z:vz/l*13,t:.6};swept=true;vy=5;floor=-1}
function surfaces(r,i){
if(!r.solid){
let list=r.solid=[]
if(r.shape==='ball')list.push({ball:r.size,i,top:true})
else if(r.shape==='pencil'){let c=Math.cos(r.angle),s=Math.sin(r.angle),at=(x,y)=>[x*c,y,-x*s];list.push({cx:.6*c,cz:-.6*s,w:3.9,l:1.08,a:r.angle,deep:2.1,i,top:true},{seg:[at(-3.2,0),at(-4.75,-.8)],w:.62,i,top:true})}
else if(r.disc)list.push({disc:r.disc,deep:r.shape==='spool'?2.5:.45,i,top:true})
else if(r.shape==='soap')list.push({cx:0,cz:0,w:r.w/2,l:r.l/2,a:r.angle,deep:.85,i,top:true})
else list.push({cx:0,cz:0,w:r.w/2,l:r.l/2,a:0,deep:.85,i,top:true})
if(i===LAST)for(let p of pads)list.push({disc:1.5,cx:p.position.x,cz:p.position.z,y:.21,i,top:true})
if(r.link)list.push({seg:r.link===1?[[0,0,2.2],[0,-1.5,3.15]]:r.link===2?[[0,r.low-r.h,2.2],[0,r.low-r.h,3.2]]:[[0,0,2.2],[0,0,3.15]],w:r.linkWidth/2,flat:true,i:i-1})
if(r.path)for(let k=1;k<r.path.length;k++)list.push({seg:[r.path[k-1],r.path[k]],w:.86,square:true,i:k*2<=r.path.length?i-1:i})}
return r.solid}
// nearest standing point on one surface: {x,z,y,d}
function nearest(s,r,x,z){
const m=.14;x-=r.x;z-=r.z;let X,Z,y=s.y||0
if(s.ball){let d=Math.hypot(x,z),lim=2.18*s.ball,k=d>lim?lim/d:1;X=x*k;Z=z*k;d=Math.min(d,lim);if(d>1.68*s.ball)y=-1.7*s.ball+Math.sqrt((2.22*s.ball)**2-d*d)}
else if(s.disc){let a=x-(s.cx||0),b=z-(s.cz||0),d=Math.hypot(a,b),k=d>s.disc+m?(s.disc+m)/d:1;X=(s.cx||0)+a*k;Z=(s.cz||0)+b*k}
else if(s.seg){
let [[ax,ay,az],[bx,by,bz]]=s.seg,len=Math.hypot(bx-ax,bz-az)||.001,ux=(bx-ax)/len,uz=(bz-az)/len,e=s.square?s.w:s.flat?0:.1
let t=Math.max(-e,Math.min(len+e,(x-ax)*ux+(z-az)*uz)),q=Math.max(-s.w-m,Math.min(s.w+m,(x-ax)*-uz+(z-az)*ux))
X=ax+ux*t-uz*q;Z=az+uz*t+ux*q;y=ay+(by-ay)*Math.max(0,Math.min(1,t/len))}
else{let c=Math.cos(s.a),n=Math.sin(s.a),a=x-s.cx,b=z-s.cz,u=Math.max(-s.w-m,Math.min(s.w+m,a*c-b*n)),v=Math.max(-s.l-m,Math.min(s.l+m,a*n+b*c));X=s.cx+u*c+v*n;Z=s.cz-u*n+v*c}
return {x:X+r.x,z:Z+r.z,y:y+r.h,d:Math.hypot(X-x,Z-z),i:s.i,top:s.top}}
function *nearby(){for(let i=Math.max(0,step-3);i<=Math.min(rows.length-1,step+4);i++){if(rows[i].gone)continue;for(let s of surfaces(rows[i],i))yield [s,rows[i]]}}
function ground(x,z,lo,hi){let best;for(let [s,r] of nearby()){let g=nearest(s,r,x,z);if(g.d<1e-6&&g.y>=lo&&g.y<=hi&&(!best||g.y>best.y))best=g}return best}
// sides of platforms, balls and pencils are solid
function pushOut(pos,step=.02){
for(let [s,r] of nearby()){
let y=pos.y-r.h
if(s.ball){let R=2.22*s.ball,h=y+1.7*s.ball,x=pos.x-r.x,z=pos.z-r.z,d=Math.hypot(x,z)||.01;if(h<.4*R&&h>-R&&y<-step){let w=Math.sqrt(R*R-h*h)+.1;if(d<w){pos.x=r.x+x/d*w;pos.z=r.z+z/d*w}}}
else if(s.disc){if(s.deep&&y<-step&&y>-s.deep){let x=pos.x-r.x,z=pos.z-r.z,d=Math.hypot(x,z)||.01,w=s.disc+.16;if(d<w){pos.x=r.x+x/d*w;pos.z=r.z+z/d*w}}}
else if(s.deep&&y<-step&&y>-s.deep){let c=Math.cos(s.a),n=Math.sin(s.a),a=pos.x-r.x-s.cx,b=pos.z-r.z-s.cz,u=a*c-b*n,v=a*n+b*c,W=s.w+.16,L=s.l+.16
if(Math.abs(u)<W&&Math.abs(v)<L){if(W-Math.abs(u)<L-Math.abs(v))u=u<0?-W:W;else v=v<0?-L:L;pos.x=r.x+s.cx+u*c+v*n;pos.z=r.z+s.cz-u*n+v*c}}}}
// everything that happens while standing on platform i; true stops this update
function stand(i,r,pos,landed){
if(r.belt&&!boots&&!freeze&&i!==beltMsg){say('Reverse belt! Hold ↑ and jump twice',1.4);beltMsg=i}
if(r.type==='f'&&landed&&!r.crack)r.crack=.01
if(r.bounce){vy=16.5;floor=-1;buffer=0;r.p.scale.y=.8;setTimeout(()=>r.p&&(r.p.scale.y=1),120);if(landed&&Math.random()<.3)say('BOING!',.6);return true}
if(r.fade)r.touched=true
if(r.halves&&Math.sign(pos.x-r.x||1)===r.lavaSide&&Math.abs(pos.x-r.x)>.15){hit(false,'Ouch! The floor is lava!');return true}
if(r.zig==='slide'||rows[i+1]?.zig==='slide')pos.z-=3*1/60
if(r.shape==='ball'&&pos.y<r.h-.12){let x=pos.x-r.x,z=pos.z-r.z,d=Math.hypot(x,z);pos.x-=x/d*.02;pos.z-=z/d*.02}
if(r.save&&i>checkpoint){saved=checkpoint=i;persist();if(i%25===0||Math.random()<.2)talkAbout('checkpoint');say(i===LAST?'Boss! Step on all 3 yellow switches':i%25===0?'Checkpoint saved • Shop open!':'★ Stage '+stageAt(i)+' saved!')}
if(i===LAST&&!off)for(let pad of pads)if(!pad.on&&Math.hypot(pad.position.x-pos.x+r.x,pad.position.z-pos.z+r.z)<1.58){pad.on=true;pad.children[0].material.color.set('#39ffac');coins(2);let n=pads.filter(a=>a.on).length;say(n+'/3 switches!');if(n===3){off=true;boss.visible=false;say('Dryer defeated! Jump to the drawer!',4)}}
if(i===rows.length-1){if(!off){hit(false,'The dryer caught you!');return true}coins(25);saved=LAST+1;persist();enterParty();return true}}
// flat strip that follows a path, with clean corners
function strip(parent,pts,half,thick,col,shift=0,lift=0){
let L=[],R=[]
pts.forEach((p,i)=>{let dir=(a,b)=>{let x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z)||1;return [x/l,z/l]},A=i?dir(pts[i-1],p):dir(p,pts[1]),B=i<pts.length-1?dir(p,pts[i+1]):A
let nx=-(A[1]+B[1]),nz=A[0]+B[0],l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;let k=1/Math.max(.5,nx*-A[1]+nz*A[0])
L.push([p[0]+nx*(shift-half)*k,p[1]+lift,p[2]+nz*(shift-half)*k]);R.push([p[0]+nx*(shift+half)*k,p[1]+lift,p[2]+nz*(shift+half)*k])})
let pos=[],down=([x,y,z])=>[x,y-thick,z],quad=(a,b,c,d)=>pos.push(...a,...b,...c,...a,...c,...d)
for(let i=1;i<pts.length;i++){let a=L[i-1],b=R[i-1],c=R[i],d=L[i];quad(a,b,c,d);quad(down(d),down(c),down(b),down(a));quad(a,d,down(d),down(a));quad(c,b,down(b),down(c))}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();let m=mesh(g,col,0,0,0,parent);m.material.side=T.DoubleSide;return m}
$('bots').onclick=()=>{botsOn=!botsOn;try{localStorage.sockBots=botsOn?'on':'off'}catch{}botLabel()}
function botLabel(){$('bots').textContent='🏁 Bots: '+(botsOn?'on':'off');$('bots').setAttribute('aria-pressed',botsOn)}
botLabel()
setupTalk()
