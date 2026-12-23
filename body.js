// ---- how your body works in your life: hearing or deaf, two legs or one, walking, crutches or a wheelchair ----
const bodyNow=()=>isLiving()?life.body||noBody:noBody
const rolls=()=>bodyNow().move==='chair'&&life.age>=3,onCrutches=()=>bodyNow().move==='crutch'&&life.age>=3,signs=()=>!!bodyNow().deaf
const gearTints=[['💗 Pink','#ff5fa2'],['💙 Blue','#2f8cff'],['💜 Purple','#8b5cf6'],['💚 Green','#22c07a'],['❤️ Red','#f2415a'],['💛 Gold','#ffc531']]
// you can pick as many as you like; crutches and a wheelchair take turns
let draftBody=null
function pickBody(then){let b=draftBody={...noBody,...(then?{}:life.body||{})},go=()=>{let c={...b};if(!c.deaf)c.ears='';bornWith=c;resume();then?.();setBody(c)}
let color=(what,key,next)=>menu('What color?','Pick a color for your '+what+'.',gearTints.map(([n,c])=>[n,()=>{b[key]=c;next()}])),tintAid=()=>b.move?color(b.move==='chair'?'wheelchair':'crutches','tint',go):go()
let ears=()=>menu('🧏 I’m deaf','You talk with your hands, in sign language, and people sign back to you. Do you wear anything on your ears?',[['👂 Hearing aids',()=>{b.ears='aid';color('hearing aids','earTint',tintAid)}],['🌀 Cochlear implants',()=>{b.ears='ci';color('cochlear implants','earTint',tintAid)}],['🤟 No, just me',()=>{b.ears='';tintAid()}]])
let show=()=>{let box=on=>on?'☑ ':'☐ ',any=b.deaf||b.one||b.move,flip=fn=>()=>{fn();show()};menu('Who are you in this life?','Tap everything that is you. You can pick more than one! Everybody can do everything here, and you can change this later in the 🎂 Life menu.',[
[box(b.deaf)+'🧏 I’m deaf',flip(()=>b.deaf=!b.deaf)],[box(b.one)+'🦵 I have one leg',flip(()=>{b.one=!b.one;if(b.one&&!b.move)b.move='crutch'})],[box(b.move==='chair')+'🧑‍🦽 I use a wheelchair',flip(()=>b.move=b.move==='chair'?(b.one?'crutch':''):'chair')],[box(b.move==='crutch')+'🩼 I use crutches',flip(()=>b.move=b.move==='crutch'?(b.one?'chair':''):'crutch')],
[any?'✅ Done! This is me':'🚶 None of these. I walk and I hear',()=>b.deaf?ears():tintAid()]])}
show()}
function setBody(b){if(!life.started)return;life.body={...noBody,...b};dropAids();keepLife();redress();bodyIcons();if(life.age<3&&b.move)setTimeout(()=>run&&say(b.move==='chair'?'🧑‍🦽 You crawl like every baby. You get your own wheelchair at 3!':'🩼 You crawl like every baby. You get your crutches at 3!',4),600)}
const bodyWords=()=>{let b=bodyNow();return [b.deaf?'🧏 Deaf':'',b.one?'🦵 One leg':'',b.move==='chair'?'🧑‍🦽 Wheelchair':b.move==='crutch'?'🩼 Crutches':''].filter(Boolean).join(' • ')}
function bodyIcons(){let t=signs()?'📹':'📞';if($('phone').textContent!==t){$('phone').textContent=t;$('phone').setAttribute('aria-label',signs()?'Video call':'Phone')}}
// ---- things you wear ----
const buildPerson0=buildPerson
buildPerson=function(root,preview=false){let b=root===hero?bodyNow():noBody,was=look;try{if(b.one){look=[...look];look[7]=1}buildPerson0(root,preview)}finally{look=was}
if(b.ears)wearEars(root.userData.rig.head,b.ears,b.earTint||b.tint||'#2f8cff')}
function wearEars(head,kind,c){for(let j of [-1,1]){let g=group(j*(look[1]>5?.31:.4),.02,.07,head);g.scale.setScalar(look[1]>5?1:1.25);if(kind==='aid'){strand(g,[[j*.07,-.02,-.05],[j*.085,.09,-.06],[j*.08,.13,.0],[j*.06,.1,.06]],.032,c);strand(g,[[j*.06,.1,.06],[j*.075,.02,.08],[j*.05,-.03,.06]],.013,'#ffffff');ball(j*.04,-.04,.055,.03,c,g)}
else{strand(g,[[j*.07,-.04,-.03],[j*.085,.06,-.04],[j*.07,.1,.03]],.032,c);let d=tube(g,j*.1,.17,-.13,.085,.045,c);d.rotation.z=PI/2;let e=tube(g,j*.125,.17,-.13,.035,.02,'#ffffff');e.rotation.z=PI/2;strand(g,[[j*.085,.04,-.05],[j*.12,.08,-.12],[j*.11,.15,-.13]],.012,'#fffaf0')}}}
// ---- the wheelchair ----
let myChair=null,sticks=null
function dropAids(){for(let o of [myChair?.g,...(sticks?.list||[])])if(o){o.removeFromParent();clearModel(o)}myChair=sticks=null}
function buildChair(c){let g=group(0,0,0,scene),made=lite,bar='#4a4f66',dk='#26243a',spin=[],front=[];lite=true;try{
slab(g,0,.49,.02,.72,.1,.62,dk,.04);slab(g,0,.55,.02,.66,.05,.56,c,.03);let b=slab(g,0,.9,-.36,.7,.62,.09,c,.05);b.rotation.x=-.12;motif(g,0,.95,-.44,.13,'star','#ffffff').rotation.y=PI
for(let j of [-1,1]){strand(g,[[j*.33,1.18,-.44],[j*.34,.55,-.32],[j*.34,.5,.34],[j*.27,.16,.62]],.032,bar);strand(g,[[j*.33,1.18,-.44],[j*.33,1.2,-.6]],.035,dk);strand(g,[[j*.34,.52,.18],[j*.3,.2,.34]],.026,bar)
slab(g,j*.17,.1,.68,.27,.035,.24,dk,.015)
let w=group(j*.45,.42,-.08,g);w.rotation.z=j*.06;let turnOn=group(0,0,0,w);spin.push(turnOn);turn(hoop(turnOn,0,0,0,.39,.042,'#1d1b26'),0,PI/2);turn(hoop(turnOn,j*.055,0,0,.33,.018,SILVER),0,PI/2);for(let k=0;k<5;k++){let a=k*PI/5;strand(turnOn,[[0,Math.sin(a)*.37,Math.cos(a)*.37],[0,-Math.sin(a)*.37,-Math.cos(a)*.37]],.011,k%2?c:'#ffffff')}let hub=tube(turnOn,j*.03,0,0,.07,.07,c);hub.rotation.z=PI/2
let q=group(j*.29,.1,.38,g);front.push(q);let f=tube(q,0,0,0,.1,.055,'#1d1b26');f.rotation.z=PI/2;let h=tube(q,j*.02,0,0,.045,.04,c);h.rotation.z=PI/2}
let loose=[...spin,...front].map(o=>[o,o.parent]);loose.forEach(([o])=>o.removeFromParent());fuse(g);for(let [o,p] of loose){fuse(o);if(p===g)g.add(o);else{let h=group(p.position.x,p.position.y,p.position.z,g);h.rotation.copy(p.rotation);h.add(o)}}}finally{lite=made}
return {g,spin,front,roll:0,at:null}}
function needChair(){if(!myChair||myChair.g.parent!==scene||myChair.c!==(bodyNow().tint||'#2f8cff')){dropAids();let c=bodyNow().tint||'#2f8cff';myChair=buildChair(c);myChair.c=c}return myChair}
function putChair(x,y,z,h,s,tip=0){let w=myChair,o=w.at,d=o?Math.hypot(x-o[0],z-o[2]):0,go=o&&d<3?(x-o[0])*Math.sin(h)+(z-o[2])*Math.cos(h):0,side=o?((h-o[3]+PI)%(2*PI)+2*PI)%(2*PI)-PI:0;w.speed=d<3?d:0;w.go=go;w.roll+=go/(.42*s)
w.spin.forEach((q,i)=>q.rotation.x+=(go+(i?-1:1)*side*.4*s)/(.42*s));w.front.forEach(q=>q.rotation.x+=go/(.1*s));w.at=[x,y,z,h];w.g.position.set(x,y,z);w.g.rotation.set(0,0,0);w.g.rotation.order='YXZ';w.g.rotation.y=h;w.g.rotation.x=tip;w.g.scale.setScalar(s);w.g.visible=true}
// ---- crutches ----
function buildSticks(c){let made=lite;lite=true;try{return {c,list:[0,1].map(()=>{let g=group(0,0,0,scene),pole=group(0,0,0,g);tube(pole,0,-.5,0,.028,1,SILVER);let foot=tube(g,0,0,0,.05,.09,'#26243a');strand(g,[[0,0,0],[0,.18,-.035],[0,.36,-.05]],.028,c);let h=tube(g,0,0,.05,.035,.2,c);h.rotation.x=PI/2;let cuff=hoop(g,0,.34,.02,.11,.03,c,PI*1.5);cuff.rotation.x=PI/2;g.userData={pole,foot};return g})}}finally{lite=made}}
function needSticks(){let c=bodyNow().tint||'#2f8cff';if(!sticks||sticks.list[0].parent!==scene||sticks.c!==c){dropAids();sticks=buildSticks(c)}return sticks}
function putStick(g,top,tip,s){let v=top.clone().sub(tip),L=Math.max(.2,v.length());g.visible=true;g.position.copy(top);g.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());g.scale.setScalar(s);g.userData.pole.scale.y=L/s;g.userData.foot.position.y=-L/s+.03}
// ---- every frame, after you are posed and before you are drawn ----
const handSpot=(rig,i)=>{let e=rig.arms[i].userData.elbow;e.updateWorldMatrix(true,false);return e.localToWorld(new T.Vector3(0,-.42,.03))}
const isRaised=a=>a.rotation.x<-.95||a.rotation.x>.9||Math.abs(a.rotation.z)>.75
function bodyFrame(){if(party)bodyIcons();if(signs())signFrame();if(!isLiving()&&(myChair||sticks))dropAids()}
// worn babies and strollers follow your body, so this runs right after you are posed
const lifeFrame0=lifeFrame,sceneFrame0=sceneFrame,careFrame0=careFrame,weddingFrame0=weddingFrame
lifeFrame=function(dt){lifeFrame0(dt);if(party&&!['scene','care','wedding'].includes(act?.kind))aidPose()}
sceneFrame=function(){sceneFrame0();aidPose()}
careFrame=function(){careFrame0();aidPose()}
weddingFrame=function(){weddingFrame0();aidPose()}
function aidPose(){let sit0=rolls(),crutch=onCrutches();if(!sit0&&!crutch){if(myChair||sticks)dropAids()}
if(!isLiving())return
let rig=hero.userData.rig,{body,legs,arms,head}=rig,s=bodySize(),p=hero.position,a=act
if(sit0||crutch){let aid=sit0?needChair():needSticks(),show=v=>{for(let g of sit0?[myChair.g]:sticks.list)g.visible=v},hy=body.rotation.y
let board=a?.kind==='glide'&&a.pose==='board'&&sit0,away=!hero.visible||carrier||inRide()||a&&(a.ride||a.car||a.kind==='glide'&&!board)||a?.kind==='care'&&a.t<.55+a.walk,wet=waterAt(p),swim=!a&&swimming||wet?.depth>swimDepth(s)&&p.y<.3
let lying=Math.abs(body.rotation.x)>.8||Math.abs(body.rotation.z)>.8,sitting=legs.every(l=>l.rotation.x<-1)
if(away&&!(a?.kind==='glide')||hero.userData.sat&&inRide()){show(false);aid.at=null}
else if(swim||a?.kind==='glide'&&!board){show(!!aid.at)}
else{body.updateWorldMatrix(true,false);let q=new T.Vector3().setFromMatrixPosition(body.matrixWorld)
if((lying||sitting)&&!board){// you moved over to a seat or a bed: your things wait right beside you
let f=Math.max(0,landFloor(vec(q.x,Math.max(q.y,p.y)+.4,q.z))),r=hy,x=q.x-Math.cos(r)*1.0*Math.max(.75,s),z=q.z+Math.sin(r)*1.0*Math.max(.75,s)
if(sit0)putChair(x,f,z,r,s);else{sticks.at=[x,f,z];sticks.list.forEach((g,i)=>putStick(g,vec(q.x-Math.cos(r)*(.5+i*.1)*s,f+.8*s,q.z+Math.sin(r)*(.5+i*.1)*s),vec(q.x-Math.cos(r)*(.72+i*.12)*s,f,q.z+Math.sin(r)*(.72+i*.12)*s),s))}}
else if(sit0){let air=!a&&p.y>landFloor(p)+.06,tip=board?body.rotation.x*.6:air?-.22:0;if(board){if(prop)prop.visible=false;hy=angle+PI;body.rotation.set(0,hy,0);body.position.set(0,0,0);let d=a.path.getTangent(Math.min(1,a.t/a.time));tip=-Math.asin(Math.max(-1,Math.min(1,d.y)));q.copy(p)}
putChair(q.x,q.y,q.z,hy,s,tip);let w=myChair,rolling=w.speed>.012;w.easy=(w.easy||0)*.8+(rolling?.2:0)
body.position.y-=.33*s;body.rotation.x=air||board?tip:rolling&&!a?.09:0;body.rotation.z=0
legs.forEach((l,i)=>{l.rotation.set(-1.42,0,0);l.userData.knee.rotation.set(1.0,0,0)})
if(!strolled.length||a)arms.forEach((m,i)=>{let k=i?1:-1;if(m.userData.sock)m.userData.sock.visible=false;if(isRaised(m)&&!air||holding&&!harnessOn())return;let push=Math.sin(w.roll*1.5);if(w.easy>.35&&!air){m.rotation.set(.12-.62*push,0,k*.26);m.userData.elbow.rotation.set(-.75-.3*push,0,0)}else if(air){m.rotation.set(-.1,0,k*.3);m.userData.elbow.rotation.set(-.5,0,0)}else{m.rotation.set(-.42,0,k*.1);m.userData.elbow.rotation.set(-.85,0,-k*.2)}})}
else{let o=sticks.at,d=o?Math.hypot(q.x-o[0],q.z-o[2]):0;sticks.at=[q.x,q.y,q.z];if(d>3)d=0;sticks.go=(sticks.go||0)*.8+(d>.012?.2:0);sticks.step=(sticks.step||0)+d*1.9/s;let moving=sticks.go>.35,ph=moving?Math.sin(sticks.step):0,air=!a&&p.y>landFloor(p)+.06,busy=strolled.length&&!a
if(moving&&!air){body.position.y+=(.05*Math.abs(Math.cos(sticks.step))-(a?0:body.position.y))*1;body.rotation.x=.06-.08*ph;body.rotation.z=0;legs.forEach(l=>{l.rotation.x=.42*ph;l.userData.knee.rotation.x=.12+.3*Math.max(0,Math.cos(sticks.step))})}
arms.forEach((m,i)=>{let k=i?1:-1;if(m.userData.sock)m.userData.sock.visible=false;if(!busy&&!isRaised(m)||air){m.rotation.set(-.22-.42*ph,0,k*.2);m.userData.elbow.rotation.set(-.42,0,0)}})
let fx=Math.sin(hy),fz=Math.cos(hy),floor=q.y+(moving&&!a?-body.position.y+0:0);floor=a?q.y:landFloor(p)+(air?p.y-landFloor(p):0)
arms.forEach((m,i)=>{let h=handSpot(rig,i),k=i?1:-1,up=h.y-floor>1.32*s;if(up)return putStick(sticks.list[i],h,h.clone().setY(h.y-.78*s),s);let out=.12*s,sw=(.1-.3*ph)*s;putStick(sticks.list[i],h,vec(h.x+Math.cos(hy)*k*out+fx*sw,floor+(air?.05:0),h.z-Math.sin(hy)*k*out+fz*sw),s)})}}}}
const harnessOn=()=>!!hero.userData.rig.harness?.visible
// ---- sign language: hands talk while the words show ----
let signUntil=0,signWord=0
function signArms(rig,t,seed=0){let beat=Math.floor(t*2.6)+seed,q=ease(clamp01((t*2.6%1)*2.4)),shape=n=>[[-1.25,.32,-1.35],[-1.55,.12,-1.0],[-.95,-.12,-1.55],[-1.7,-.05,-1.35],[-1.15,.45,-.8],[-1.35,-.2,-1.2]][((n*7+3)%6+6)%6]
rig.arms.forEach((m,i)=>{let k=i?1:-1,a=shape(beat-1+(i?0:(beat>>1)%2*2)),b=shape(beat+(i?0:(beat>>1)%2*2)),v=a.map((x,j)=>x+(b[j]-x)*q);m.rotation.set(v[0],0,k*v[1]);m.userData.elbow.rotation.set(v[2],0,-k*.25+Math.sin(t*14+i)*.06);if(m.userData.sock)m.userData.sock.visible=false})}
const canSign=rig=>rig&&!rig.legs.every(l=>l.rotation.x<-1.2&&Math.abs(rig.body.rotation.x)>.8)
function signFrame(){let t=timer;if(t<signUntil&&!carrier&&!swimming&&life.age>=1&&!(gear==='car'&&inRide())&&canSign(hero.userData.rig)&&!(life.age<3&&!act)){let rig=hero.userData.rig;signArms(rig,t)
// crutches hang from your arms while your hands talk
if(onCrutches()&&sticks?.list[0].visible)rig.arms.forEach((m,i)=>{let h=handSpot(rig,i),s=bodySize(),low=landFloor(hero.position)+.04;putStick(sticks.list[i],h,h.clone().setY(Math.max(low,h.y-.8*s)),s)})}
for(let f of [...folk,...bots])if(f.signUntil>t&&f.bubble&&f.root.visible){let rig=f.root.userData.rig;if(!rig||f.id===carrier||f.p&&ageOf(f.p)<3||Math.abs(rig.body.rotation.x)>.8)continue;signArms(rig,t,f.name.length)}}
const speak0=speak
speak=function(b,text){if(!signs())return speak0(b,text);let me=b.root===hero,baby=b.p&&ageOf(b.p)<3||me&&life.age<1;if(!baby){if(me)signUntil=timer+2.8;else b.signUntil=timer+3.2}speak0(b,baby?text:'🤟 '+text)}
// a baby's cry makes the lights blink softly, so you see it
const folkSay0=folkSay
folkSay=function(f,kind,text){folkSay0(f,kind,text);if(signs()&&/^WAAA/.test(text||'')){let e=$('blinker');e.classList.remove('on');void e.offsetWidth;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2600)}}
