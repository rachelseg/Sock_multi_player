// ---- playing with a friend: one of you shares a room code, the other types it in ----
// Each game sends where its player is about 12 times a second, and anything they say.
// On GitHub it connects through PeerJS (a free connection service). Add ?local to the address to test two tabs on one computer.
const NET={on:false,code:'',host:false,peer:null,conn:null,ch:null,friend:null,role:'',offset:0,quiet:false,sent:0,last:''}
// a little note in the top left corner when your friend comes or goes
function toast(text){let box=$('toasts');if(!box){box=document.createElement('div');box.id='toasts';box.setAttribute('role','status');document.body.append(box)}let t=document.createElement('div');t.className='toast';t.textContent=text;box.append(t);setTimeout(()=>t.classList.add('out'),4200);setTimeout(()=>t.remove(),4800)}
const codeLetters='ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const peerIdOf=c=>'sockrescue-v1-'+c
function netSend(o){if(!NET.on)return;try{if(NET.ch)NET.ch.postMessage({from:NET.me,...o});else if(NET.conn?.open)NET.conn.send(o)}catch{}}
NET.me=Math.random().toString(36).slice(2)
function myCard(){return {t:'hi',name:youName()==='friend'?(meAcct().name||'Friend'):youName(),pic:meAcct().pic,look,outfit:{...outfit},color,pattern,face,boy:look[1]>5,life:life.started?{age:life.age,family:life.family,sibs:life.sibs||[],body:life.body}:null,role:NET.role,offset:NET.offset}}
// ---- the menu ----
function friendMenu(){if(NET.on)return openLobby();let open=()=>menu('👫 Play with a friend',NET.on?(NET.friend?'You are playing with '+NET.friend.name+'! Room '+NET.code:'Waiting for your friend… Tell them this code: '+NET.code):'Play together in the obby, your life, Style City and the Land of Lost Socks.',NET.on?[...(NET.friend?[['🧭 Go to '+NET.friend.name,()=>{resume();goToFriend()}]]:[]),['👋 Stop playing together',()=>{resume();netLeave(true)}]]:[['🏠 Start a room',()=>netHost()],['🔑 Join my friend’s room',joinMenu]]);open()}
function joinMenu(){menu('🔑 Join a room','Type the code your friend sees, like SOCK-7K2P.',[]);let form=typeForm(t=>{let c=t.toUpperCase().replace(/^SOCK-?/,'').replace(/[^A-Z0-9]/g,'').slice(0,4);if(c.length<4)return say('That code needs 4 letters or numbers',2);d.close();resume();netJoin(c)},'SOCK-…');form.id='talkform';form.querySelector('button').textContent='Join!';$('items').before(form)}
// ---- connecting ----
const local=()=>/[?&]local/.test(location.search)||!window.peerjs
function netHost(){let c=Array.from({length:4},()=>codeLetters[Math.floor(Math.random()*codeLetters.length)]).join('');NET.host=true;d.open&&d.close();netOpen(c);openLobby()}
function netJoin(c){NET.host=false;netOpen(c);openLobby()}
function netOpen(c){netLeave(false);NET.on=true;NET.code='SOCK-'+c;NET.seed=[...c].reduce((h,ch)=>(h*31+ch.charCodeAt(0))>>>0,7);NET.friend=null;NET.arrived=false;netButton()
if(local()){NET.ch=new BroadcastChannel('sock-'+c);NET.ch.onmessage=e=>{if(e.data.from!==NET.me)hear(e.data)};if(!NET.host)netSend({t:'knock'});return}
let P=peerjs.Peer;if(NET.host){NET.peer=new P(peerIdOf(c));NET.peer.on('connection',conn=>{if(NET.conn?.open){conn.on('open',()=>{conn.send({t:'full'});setTimeout(()=>conn.close(),500)});return}wire(conn)})}
else{NET.peer=new P();NET.peer.on('open',()=>wire(NET.peer.connect(peerIdOf(c),{reliable:true})))}
NET.peer.on('error',e=>{let t=e.type==='unavailable-id'?'That room code is busy. Try again!':e.type==='peer-unavailable'?'No room called '+NET.code+'. Check the code, and make sure your friend’s game is open.':e.type==='network'||e.type==='server-error'||e.type==='socket-error'?'Could not reach the internet to find your friend. Some school or work networks block this.':'Connection problem: '+e.type;say('😕 '+t,5);if(e.type!=='disconnected')netLeave(false)})}
function wire(conn){NET.conn=conn;conn.on('open',()=>netSend(myCard()));conn.on('data',hear);conn.on('close',()=>{if(NET.friend)toast('👋 '+NET.friend.name+' left the game');dropFriend();NET.conn=null;netButton();lobbyDraw()})}
function netLeave(tell){closeLobby(false);if(tell)netSend({t:'bye'});try{NET.ch?.close()}catch{}try{NET.conn?.close()}catch{}try{NET.peer?.destroy()}catch{}NET.ch=NET.conn=NET.peer=null;let was=NET.on;NET.on=false;NET.code='';dropFriend();if(was&&NET.role)restoreLife();NET.role='';NET.offset=0;NET.seed=null;netButton()}
// ---- hearing the other game ----
function hear(m){if(!m||typeof m!=='object')return
if(m.t==='knock'){netSend(myCard());return}
if(m.t==='full'){say('😕 That room already has two players',3);netLeave(false);return}
if(m.t==='bye'){if(NET.friend)toast('👋 '+NET.friend.name+' left the game');dropFriend();lobbyDraw();return}
if(m.t==='hi'){let first=!NET.friend;NET.friend={...NET.friend,...cleanCard(m)};buildFriend();if(first){netSend(myCard());toast(NET.friend.pic+' '+NET.friend.name+' joined your game!');towerSend(true);say('👫 Tap 👫 to go to '+NET.friend.name,3);chatLine('👫',NET.friend.name+' is here!','#ffd84a');}netButton();lobbyDraw();return}
if(!NET.friend)return
if(m.t==='at'){NET.friend.at=m;return}
if(['tower','bonk','steal','stolen','ko','trestart','bstate','bosshit','bossdead','stomp'].includes(m.t))return towerHear(m)
if(m.t==='go'&&m.what==='tolife')return friendToLife()
if(m.t==='go'&&!NET.host)return startTogether(m.what)
if(m.t==='say'&&typeof m.text==='string'){let text=m.text.slice(0,120);if(NET.friend.root){let b=NET.friend.voice={root:NET.friend.root,name:NET.friend.name,tint:'#ffd84a'};speak(b,text);b.bubble.position.y=2.6*NET.friend.size+.4+b.bubble.scale.y/2;setTimeout(()=>b.bubble&&hush(b),3200)}else chatLine(NET.friend.name,text,'#ffd84a');return}
if(m.t==='age'&&NET.role&&life.started&&Number.isFinite(m.age)){NET.quiet=true;try{setAge(Math.max(0,m.age-(m.offset||0)+NET.offset),false)}finally{NET.quiet=false}return}
if(m.t==='show')return showInvite(m)
if(m.t==='ready'&&show&&m.outfit){let q=show.list.find(o=>o.friend);if(q){q.worn=q.p.outfit=cleanOutfit(m.outfit);let f=folk.find(f=>f.p===q.p);if(f)dropFolk(f)}return}}
const cleanOutfit=o=>{let r={};if(o&&typeof o==='object')for(let [k,v] of Object.entries(o))if(typeof v==='string'&&v.length<60&&/^[a-z]+$/.test(k))r[k]=v;return r}
function cleanCard(m){let n=String(m.name||'Friend').replace(/\s+/g,' ').trim().slice(0,16)||'Friend',num=(v,max)=>Number.isInteger(v)&&v>=0&&v<max?v:0,lk=Array.isArray(m.look)?m.look.slice(0,8).map((v,i)=>num(v,30)):[2,4,0,0,0,0,0,0];while(lk.length<8)lk.push(0)
return {name:n,pic:typeof m.pic==='string'?m.pic.slice(0,4):'🙂',look:lk,outfit:cleanOutfit(m.outfit),color:num(m.color,20),pattern:num(m.pattern,10),face:num(m.face,10),boy:!!m.boy,life:m.life&&typeof m.life==='object'?{age:Math.max(0,Math.min(96,+m.life.age||0)),family:String(m.life.family||''),sibs:Array.isArray(m.life.sibs)?m.life.sibs.slice(0,3):[]}:null,role:String(m.role||'').slice(0,10),offset:+m.offset||0}}
// ---- your friend in your world ----
function dropFriend(){let f=NET.friend;if(f?.root){f.root.removeFromParent();clearModel(f.root)}if(NET.friend)NET.friend.root=null;NET.friend=null}
function buildFriend(){let f=NET.friend,age=f.at?.age??f.life?.age,key=JSON.stringify([f.look,f.outfit,f.color,f.pattern,f.face,age==null?20:Math.min(20,age)]);if(f.root&&f.key===key)return;if(f.root){f.root.removeFromParent();clearModel(f.root)}f.key=key
let mine=[look,outfit,trial,color,pattern,face],l0=lite;try{lite=true;look=f.look;outfit=f.outfit;trial=null;color=f.color;pattern=f.pattern;face=f.face;let root=group(0,0,0,scene);buildPerson(root);f.root=root;f.size=age==null?1:sizeAt(age);if(age!=null&&age<20)root.userData.rig.head.scale.multiplyScalar(headAt(age));root.userData.rig.body.scale.setScalar(f.size);sign(f.pic+' '+f.name,2.45*f.size+.42,root);f.tag=root.children.at(-1);root.visible=false}finally{lite=l0;[look,outfit,trial,color,pattern,face]=mine}}
const worldNow=()=>party?'p':$('arena').hidden?'':'o'
let friendClock=0
function friendFrame(){if(!NET.on)return;courseCheck();let t=performance.now();netTell(t);let f=NET.friend;if(!f?.root)return;let a=f.at;if(!a||a.w!==worldNow()&&!(a.w&&act&&party&&a.w==='p')){f.root.visible=false;return}
if(a.age!=null&&Math.min(20,a.age)!==Math.min(20,f.lastAge??a.age)){f.lastAge=a.age;buildFriend();if(!f.root)return}f.lastAge=a.age
if(f.root.parent!==scene){f.key=null;f.root=null;buildFriend();if(!f.root)return}
let r=f.root,dt=Math.min(.1,(t-(f.t||t))/1000);f.t=t;friendClock+=dt;let to=new T.Vector3(a.x,a.y,a.z);if(r.position.distanceTo(to)>12)r.position.copy(to);else r.position.lerp(to,Math.min(1,dt*12));r.visible=r.position.distanceTo(hero.position)<400
pose(r,friendClock,!!a.mv,false,a.dir||0,!!a.air)}
function netTell(t){if(!NET.friend&&!NET.ch)return;if(t-NET.sent<80)return;NET.sent=t;let p=hero.position,rig=hero.userData.rig,mv=Math.hypot(p.x-(NET.px??p.x),p.z-(NET.pz??p.z))>.02;NET.px=p.x;NET.pz=p.z
let air=party?p.y>(typeof landFloor==='function'?landFloor(p):0)+.08&&!inRide():floor<0
let k=JSON.stringify([look,outfit,color,pattern,face]);if(k!==NET.cardKey){if(NET.cardKey&&NET.friend)netSend(myCard());NET.cardKey=k}
netSend({t:'at',w:worldNow(),x:+p.x.toFixed(2),y:+p.y.toFixed(2),z:+p.z.toFixed(2),dir:+(rig.body.rotation.y-PI).toFixed(2),mv,air,age:isLiving()?life.age:null})}
const drawView3=drawView
drawView=function(){drawView3();try{friendFrame()}catch(e){if(window.netTest)throw e}}
// what you say, your friend hears
const sayWords1=sayWords
sayWords=function(text){sayWords1(text);if(NET.on)netSend({t:'say',text:amBaby()?'Goo goo!':String(text).slice(0,120)})}
// ---- the obby is the same for both of you ----
function seeded(s){return ()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const makeCourse0=makeCourse
makeCourse=function(){if(!NET.seed){let l=makeCourse0();l.seed=null;return l}let r=Math.random;Math.random=seeded(NET.seed);try{let l=makeCourse0();l.seed=NET.seed;return l}finally{Math.random=r}}
function sameCourse(){for(let i of [...drawn]){let r=rows[i];if(r?.p){scene.remove(r.p);clearModel(r.p)}drawn.delete(i)}rows=makeCourse();spawn();startBots?.();say('🧦 You and '+(NET.friend?.name||'your friend')+' have the same obby now!',3)}
// whenever you are in the obby during a room, make sure it is the shared one
function courseCheck(){if(!NET.seed||party||$('arena').hidden||!run||act)return;if(rows.seed!==NET.seed)sameCourse()}
// ---- going to your friend ----
function goToFriend(){let f=NET.friend,a=f?.at;if(!a||!a.w)return say(f.name+' is still getting ready',2.5);if(act)return
if(a.w==='o'&&party){say('🧦 '+f.name+' is in the obby! Off you go…',2.5);let i=Math.max(0,Math.min(LAST,Math.round(-a.z/GAP)));saved=i-i%5;persist();game();return}
if(a.w==='p'&&!party){enterParty()}
if(a.w==='o'){let i=Math.max(0,Math.min(LAST,Math.round(-a.z/GAP))),r=rows[i];checkpoint=Math.max(checkpoint,i-i%5);hero.position.set(a.x+.8,r.h+.05,a.z);floor=step=i;vy=0;drawNear(hero.position.z,true);return say('👫 Here you are, next to '+f.name+'!',2)}
if(inRide())equip('walk');hero.position.set(a.x+1.2,Math.max(0,a.y),a.z+.6);say('👫 Here you are, next to '+f.name+'!',2)}
// ---- one shared life ----
function chooseRole(){let h=NET.friend?.life;if(!h)return
let go=(role,offset,fam)=>()=>{resume();joinLife(role,offset,fam)},other=families.find(q=>q.id!==h.family)?.id
menu('👫 Join '+NET.friend.name+'’s life?',NET.friend.name+' is '+h.age+(h.family?' and lives with the '+(families.find(q=>q.id===h.family)?.name||'')+' family':'')+'. Who will you be? Your own life is saved and comes back when you stop playing together.',[['👯 Twins — same family, same age',go('twin',0,h.family)],['🤝 Best friends — same age, your own family next door',go('friend',0,h.family?other:'')],['🏡 Live alongside each other — keep my own life',()=>{resume();if(NET.role)restoreLife();NET.role=null;if(!party)enterParty();setTimeout(()=>{goToFriend();say('🏡 You live your own life next to '+NET.friend.name+'!',3.5)},400)}]])}
function joinLife(role,offset,fam){if(!NET.role)try{realLS.setItem((meAcct().id==='p1'?'':meAcct().id+':')+'sockLifeBackup',JSON.stringify(life))}catch{}let h=NET.friend.life;NET.role=role;NET.offset=offset
life={...fresh0(),body:life.body,started:true,family:fam||h.family,age:Math.max(0,h.age+offset),sibs:role==='friend'?[]:h.sibs};if(life.age<6&&!life.family)life.family=h.family;centered=true;keepLife();resetFolk();setAge(life.age,true);netSend(myCard());let words={twin:'twin',big:'big '+(look[1]>5?'brother':'sister'),little:'little '+(look[1]>5?'brother':'sister'),friend:'best friend'}[role];remember('Joined '+NET.friend.name+'’s life as their '+words);if(!party)enterParty();setTimeout(()=>{goToFriend();say('👫 You are '+NET.friend.name+'’s '+words+'!',4)},400)}
function restoreLife(){try{let k=(meAcct().id==='p1'?'':meAcct().id+':')+'sockLifeBackup',v=realLS.getItem(k);if(v){life=JSON.parse(v);realLS.removeItem(k);keepLife();resetFolk();if(life.started)setAge(life.age,true);else redress();say('🏡 You are back in your own life',3)}}catch{}}
// growing up together
const setAge1=setAge
setAge=function(n,quiet){setAge1(n,quiet);if(NET.on&&NET.friend&&!NET.quiet&&(NET.role||NET.friend.role))netSend({t:'age',age:life.age,offset:NET.offset})}
// ---- fashion shows together ----
let netTheme=null
function showInvite(m){let th=themes.find(t=>t.name===m.theme);if(!th)return;if(!party||!inFash()||act||show){say('👗 '+NET.friend.name+' is in a fashion show in Style City!',3.5);return}menu('👗 '+NET.friend.name+' started a fashion show!','The theme is '+th.icon+' '+th.name+'. Join the show?',[['💃 Yes! I’ll walk too',()=>{resume();netTheme=th;startShow(false,true)}],['🙅 Not this time',()=>resume()]])}
const startShow1=startShow
startShow=function(judging=false,invited=false){startShow1(judging);netTheme=null
if(!show||!NET.friend)return;if(!invited&&!judging)netSend({t:'show',theme:show.theme.name})
let f=NET.friend,q=show.list.find(o=>!o.me);if(!q||judging&&false)return;q.name=f.name;q.friend=true;q.tint='#ffd84a';q.worn=q.p.outfit={...f.outfit};Object.assign(q.p,{name:f.name,look:f.look,boy:f.boy,tint:'#ffd84a'})}
const readyNow1=readyNow
readyNow=function(){readyNow1();if(NET.friend&&show?.worn)netSend({t:'ready',outfit:show.worn})}
// ---- the waiting room: everyone waits until the person who made the room starts ----
let lobbyWas=null
function openLobby(){let L=$('lobby');if(!L){L=document.createElement('div');L.id='lobby';L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');document.body.append(L)}if(L.hidden!==false){lobbyWas=run;if(run){run=false;held.clear();cancelAnimationFrame(raf)}}L.hidden=false;lobbyDraw()}
function closeLobby(go=true){let L=$('lobby');if(!L||L.hidden)return;L.hidden=true;if(go&&lobbyWas&&!run&&!d.open)resume();lobbyWas=null}
function lobbyDraw(){let L=$('lobby');if(!L||L.hidden)return;L.replaceChildren();let el=(tag,cls,text)=>{let x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;L.append(x);return x}
el('h2',null,'🏁 Waiting room');let c=el('div','lcode');c.append(Object.assign(document.createElement('small'),{textContent:'Room code'}),Object.assign(document.createElement('b'),{textContent:NET.code}))
let list=el('div','lplayers'),me=meAcct(),row=(pic,name,tag)=>{let r=document.createElement('div');r.className='lp';let a=document.createElement('span');a.textContent=pic;let b=document.createElement('b');b.textContent=name;let t=document.createElement('small');t.textContent=tag;r.append(a,b,t);list.append(r)},myName=youName()==='friend'?(me.name||'You'):youName()
let hostName=NET.host?myName:NET.friend?.name||'…'
if(NET.host){row(me.pic,myName,'👑 made the room · you');if(NET.friend)row(NET.friend.pic,NET.friend.name,'ready ✓');else row('⏳','Waiting for your friend…','tell them the code')}
else{if(NET.friend)row(NET.friend.pic,NET.friend.name,'👑 made the room');else row('⏳','Looking for the room…','');row(me.pic,myName,'you · ready ✓')}
if(NET.host){let go=el('button','lgo','🏁 Start the obby together!');go.disabled=!NET.friend;go.onclick=()=>{if(!NET.friend)return;netSend({t:'go',what:'obby'});startTogether('obby')};if(life.started){let lf=el('button','lalt','🏘️ Play in my life together instead');lf.disabled=!NET.friend;lf.onclick=()=>{netSend({t:'go',what:'life'});startTogether('life')}}el('p','lhint',NET.friend?'Everyone starts at stage 1 at the same time.':'Your friend opens the game, taps 👫, chooses “Join my friend’s room” and types the code.')}
else el('p','lwait',NET.friend?'Waiting for '+hostName+' to start…':'Connecting…')
let leave=el('button','lleave','👋 Leave the room');leave.onclick=()=>{netLeave(true)}}
function startTogether(what){closeLobby(false);if(d.open)d.close();if(what==='life'){if(!NET.host)chooseRole();else{resume();say('🏘️ '+(NET.friend?.name||'Your friend')+' is joining your life!',3)}return}
if(inRide?.())equip('walk');if(rows.seed!==NET.seed){for(let i of [...drawn]){let r=rows[i];if(r?.p){scene.remove(r.p);clearModel(r.p)}drawn.delete(i)}rows=makeCourse()}saved=0;persist();game();run=false;cancelAnimationFrame(raf);countdown(3)}
function countdown(n){let c=$('countdown');if(!c){c=document.createElement('div');c.id='countdown';document.body.append(c)}c.hidden=false;c.textContent=n||'GO!';c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');if(n)return setTimeout(()=>countdown(n-1),900);resume();setTimeout(()=>c.hidden=true,700)}
// ---- the 👫 button ----
function netButton(){for(let b of document.querySelectorAll('.netbtn')){b.textContent=NET.friend?'👫✓':'👫';b.classList.toggle('on',!!NET.friend);b.setAttribute('aria-label',NET.friend?'Playing with '+NET.friend.name:'Play with a friend')}}
for(let at of [document.querySelector('#arena .hud')]){let b=document.createElement('button');b.className='netbtn';b.onclick=()=>{if(run||party)friendMenu()};at.insertBefore(b,at.querySelector('.acct'))}
netButton()
addEventListener('beforeunload',()=>netSend({t:'bye'}))

// ---- skipping to life together ----
function friendToLife(){if(!NET.friend)return;closeLobby?.(false);if(d.open)d.close()
if(inRide?.())equip('walk');if(!run){skipping=true;game()}else if(!party)enterParty();resume()
let h=NET.friend.life;toast(NET.friend.pic+' '+NET.friend.name+' went to life — you came too!')
if(h)setTimeout(chooseRole,600);else say('🏘️ '+NET.friend.name+' is starting a brand new life. Start yours too!',4)}
$('toparty').addEventListener('click',()=>{if(!party||!NET.friend)return;netSend(myCard());netSend({t:'go',what:'tolife'});say('🏘️ Bringing '+NET.friend.name+' to life with you!',3)})
