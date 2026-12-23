// What families do with their own day. Nobody trails after you: they cook, clean, garden, nap, dance and go out.
const dayPlan=['cook','tv','sweep','water','eat','read','dance','nap','shop'],SLOT=26
let dayClock=0,buddySpot=null
function chorePlace(b,i,home=true){let slot=Math.floor((dayClock+i*7)/SLOT),k=dayPlan[(slot+i*3)%dayPlan.length];if(k==='shop'&&(i!==1||!home))k='dance';if(home&&b.family===life.family&&worried())k='worry';else if(hang)k=['cook','nap','water'][i]||'water';if(k==='shop'){let m=placeById('market');return {mode:'roam',x:m.x-2,z:m.z+2.4,rx:4,rz:1}}
let F=furnitureOf(b),d=b_d(b)/2,at={cook:[...F.stove,PI-.3,'stand',0],tv:[F.couch[0]+.15,F.couch[1]+.5-i*.5,PI/2,'sit',.72],eat:[F.table[0]+1.45,F.table[1],-PI/2,'sit',.66],sweep:[b.x+Math.sin(dayClock*.35+i)*2.6,b.z+1+Math.cos(dayClock*.27)*1.6,0,'stand',0],water:[b.x+3.4+(i%2)*1.2,b.z+d+2.3,PI,'stand',0],read:[b.x-1.2,b.z+1.4,.3,'sit',.2],dance:[b.x+1.3,b.z+.6,0,'stand',0],nap:[F.bed[0],F.bed[1],0,'lie',1.1],worry:[b.x-2.4+i*2.4,b.z+d+5.2,0,'stand',0]}[k];let tf=tfOf(b,{cook:'kitchen',tv:'living',eat:'table',nap:'bed'}[k]),[X,Z]=mapP(tf,at[0],at[1]);return {mode:'chore',b,k,x:X,z:Z,x0:at[0],z0:at[1],tf,ry:at[2],kind:at[3],y:at[4]}}
// things they hold while doing it
function choreTool(f,k){if(f.toolFor===k)return;f.tool?.removeFromParent();clearModel(f.tool);f.tool=null;f.toolFor=k;if(!['cook','sweep','water','read'].includes(k))return;let g=f.tool=group(0,0,0,f.root.userData.rig.body)
if(k==='cook'){g.position.set(-.2,1.28,.75);tube(g,0,0,0,.24,.06,'#2a2833');strand(g,[[0,0,-.2],[0,.02,-.45]],.03,'#8a5a3b');tube(g,0,.05,0,.18,.04,'#f2c14e')}
if(k==='sweep'){g.position.set(-.1,.95,.5);strand(g,[[0,-.75,.15],[0,.75,-.1]],.03,'#c08a52');slab(g,0,-.82,.17,.42,.2,.12,'#f1d28a',.03)}
if(k==='water'){g.position.set(-.2,1.05,.6);tube(g,0,0,0,.16,.26,'#38bdf8');strand(g,[[0,-.02,.12],[0,.12,.42]],.035,'#38bdf8')}
if(k==='read'){g.position.set(0,1.32,.55);g.rotation.x=.7;for(let j of [-1,1]){let o=slab(g,j*.14,0,0,.28,.03,.36,'#fffaf0',.01);o.rotation.z=j*.2}slab(g,0,-.035,0,.6,.02,.4,'#e5484d',.01)}}
function choreMove(f,s,dt){
let b=s.b,front=b.z+b_d(b)/2,inside=z=>z<front,out=inside(f.pos.z)!==inside(s.z),tx=s.x,tz=s.z,y=s.y
if(Math.hypot(f.pos.x-b.x,f.pos.z-b.z)>26){f.pos.set(s.x,0,s.z);f.arrived=0}
if(out){let near=Math.abs(f.pos.x-b.x)<.5;tx=b.x;tz=near?front+(inside(f.pos.z)?1.2:-1.2):front+(inside(f.pos.z)?-1.3:1.3)}
let dx=tx-f.pos.x,dz=tz-f.pos.z,d=Math.hypot(dx,dz),t=f.clock
if(f.doing!==s.k){f.doing=s.k;f.arrived=0}
if(!out&&d<(f.arrived?1.1:.25)&&!(s.k==='sweep'&&d>.25)){f.arrived=Math.min(1,(f.arrived||0)+dt*2);choreTool(f,s.k);let q=f.arrived,size=sizeAt(ageOf(f.p)),lie=s.kind==='lie',X0=s.tf?s.x0:tx,Z0=s.tf?s.z0:tz,r=pt(f,X0,s.kind==='sit'?y+(size<.7&&s.k==='eat'?.25:0):lie?y:s.k==='dance'?Math.abs(Math.sin(t*6))*.12:0,lie?Z0-1.1+2.02*size:Z0,s.ry+(s.k==='dance'?Math.sin(t*2)*.7:s.k==='worry'?Math.sin(t*1.1)*1.1:0),s.kind,t);carryOver(f,s.tf)
f.pos.set(tx,0,tz)
if(s.k==='cook'){arm(r,1,-1.2+Math.sin(t*9)*.07,-.1,-.4);arm(r,0,-.8+Math.sin(t*3)*.3,-.2,-.6)}
if(s.k==='sweep'||s.k==='water'){arm(r,1,-1+Math.sin(t*4)*.25,-.1,-.3);arm(r,0,s.k==='sweep'?-1.2+Math.sin(t*4)*.25:-.3,.2,-.4)}
if(s.k==='worry'){arm(r,1,-2.3,-.55,-1.35);arm(r,0,-.6,.2,-1)}
if(s.k==='read'){arm(r,0,-1.1,.05,-.5);arm(r,1,-1.1,-.05,-.5)}
if(s.k==='eat'){let e=Math.max(0,Math.sin(t*2.6));arm(r,1,-.75-.95*e,-.1,-.6-.9*e)}
if(s.k==='dance'){arm(r,0,-1.8+Math.sin(t*6),-.5,-.4);arm(r,1,-1.8-Math.sin(t*6),.5,-.4)}
if(s.k==='tv'&&t%9>7.6){arm(r,0,-2,-.3);arm(r,1,-2,.3)}
if(f.pos.distanceTo(hero.position)<16&&(f.puff=(f.puff||rnd(0,2))-dt)<0){f.puff=2.4;let e={cook:'♨️',water:'💧',read:'📖',dance:'🎵',nap:'💤',eat:'😋',tv:t%9>7?'😂':'',sweep:'✨',worry:some(['😟','❓','💭'])}[s.k];if(e)floaty(tx,s.k==='nap'?1.8:2.35*size+.2,lie?tz-1:tz,e,.42)}
return}
choreTool(f,s.k==='sweep'?'sweep':'');f.arrived=0;if(!out&&s.k!=='sweep'&&b.furn){let key=s.k+Math.round(tx*4)+','+Math.round(tz*4);if(f.wayTo!==key){f.wayTo=key;f.way=routeAround(b,[f.pos.x,f.pos.z],[tx,tz]).slice(1)}while(f.way.length>1&&Math.hypot(f.way[0][0]-f.pos.x,f.way[0][1]-f.pos.z)<.12)f.way.shift();if(f.way.length){dx=f.way[0][0]-f.pos.x;dz=f.way[0][1]-f.pos.z;d=Math.hypot(dx,dz)}}else f.wayTo=null;let m=Math.min(d,2.7*dt);if(d>.01){f.pos.x+=dx/d*m;f.pos.z+=dz/d*m;f.dir=Math.atan2(-dx,-dz)}if(s.k==='sweep')keepOffFurniture(f.pos,.3);pt(f,f.pos.x,0,f.pos.z,f.dir+PI,'walk',t)}
// on a family trip everybody looks around by themselves
function tripPlace(i){let b=placeById(outing),w=(b.w||14)/2,d=b_d(b)/2;return b.park?{mode:'roam',x:b.x+(i-1)*4,z:b.z+d-(b.park==='lake'?4:.5),rx:4,rz:2}:{mode:'roam',x:b.x+(i-1)*3,z:b.z+.8,rx:Math.max(1.5,w/2-1),rz:d-3}}
// ---- grown-ups decide things for a baby ----
let decideWait=38
function decideTick(dt){if(!cared()||life.age>=3||outing||act||carrier||quest||visit||!run)return;if((decideWait-=dt)>0)return;decideWait=rnd(48,75);if(Object.values(needs).some(v=>v<30))return;let f=parentNear();if(Math.random()<.4){let t=some(trips);folkSay(f,null,some(['I know! ','Come on, baby! ','Everybody in the car! '])+t[3]);tripWait=110;return void setTimeout(()=>{if(run&&!act&&cared())takeOut(t[0],t[3])},1800)}
let k=some(['book','play','bath']);folkSay(f,null,{book:"It's story time, I say!",play:'You look like you want to FLY!',bath:'I think you need some bubbles.'}[k]);setTimeout(()=>{if(run&&!act&&cared())careFor(k,folk.find(q=>q.id===f.id))},1700)}
// ---- the babies at Little Sprouts ----
// do: nap in a crib, crawl around, stack blocks or clap
const sprouts=[['Bean','crawl',2.5,2.2],['Oliver','crawl',-3,1.6],['Teddy','nap',2],['Miles','blocks',5.6,2.6],['Ziggy','clap',1.4,-.4],['Cody','nap',0],['Pip-Pip','blocks',-5.6,3]].map(([name,does,x,z],i)=>person0('sp'+i,name,1+i%2,60+i,["Goo!","Ba ba ba!","Pbbbt!","Gah! Gah!","Mama?"],{job:'is a baby at Little Sprouts',baby:does,bx:x,bz:z||0,wear:'bib'}))
sprouts.forEach((p,i)=>{p.outfit={fit:'striped:'+[2,10,6,11,4,0,9][i]+':0',bottom:'sweats:'+[12,14,7,10,12,9,13][i]+':0'};if(i%2)makeGuy(p,[8,i%5,7,p.outfit.fit,p.outfit.bottom]);else p.look[1]=[2,0,1,5][i>>1]})
townies.unshift(...sprouts)
function babyPlace(p){let b=placeById('nursery'),w=b.w/2,d=b.d/2;return p.baby==='nap'?{mode:'baby',b,x:b.x-w+2+p.bx*2.5,z:b.z-3.6}:{mode:'baby',b,x:b.x+p.bx,z:b.z+p.bz}}
function crawlPose(f,ry,moving){let r=pt(f,f.pos.x,0,f.pos.z,ry,'walk',0),s=r.s,k=moving?Math.sin(f.clock*9):0;r.body.rotation.x=1.05;r.body.position.set(-Math.sin(ry)*.85*s,.17*s,-Math.cos(ry)*.85*s);r.arms.forEach((a,i)=>{let q=i?1:-1;a.rotation.set(-1.2+k*q*.45,0,q*.12);a.userData.elbow.rotation.set(0,0,0)});r.legs.forEach((l,i)=>{l.rotation.x=-1.15-k*(i?1:-1)*.4;l.userData.knee.rotation.x=1.6})}
function babyMove(f,s,dt){let p=f.p,t=f.clock,size=sizeAt(ageOf(p)),b=s.b;if(p.mykid&&p.need)return kidCryPose(f);if(p.mykid&&f.bits&&p.baby!=='blocks'){f.bits.removeFromParent();clearModel(f.bits);f.bits=null}if(!f.bits&&p.baby==='blocks'){f.bits=group(0,0,0,f.root.userData.rig.body);for(let k=0;k<4;k++)slab(f.bits,k===3?.0:-.35+k*.35,k===3?1.42:.98,.95,.3,.3,.3,['#ff5e7e','#38bdf8','#ffd34d','#7ddc6c'][k],.05)}
if(p.baby==='nap'){pt(f,(s.x0??s.x)-.45+1.05*size,.95,s.z0??s.z,PI/2,'lie',t);carryOver(f,s.tf);f.pos.set(s.x,0,s.z);if((f.puff=(f.puff||1)-dt)<0&&f.pos.distanceTo(hero.position)<18){f.puff=1.7;floaty(s.x-.5,1.6,s.z,'💤',.38)}return}
if(p.baby==='crawl'){if(!f.goal||(f.wait-=dt)<0){f.goal=p.spot?[p.spot[0]+rnd(-1.8,1.8),p.spot[1]+rnd(-1.6,1.6)]:p.k&&atCare(p.k)?[b.x+rnd(-1,6.5),b.z+rnd(0,4)]:p.waiting!==undefined?[b.x+rnd(-6,6),b.z+rnd(-2,4)]:p.mykid?[b.x+rnd(-3.5,4),b.z+rnd(-.8,3.4)]:[b.x+rnd(-6.5,6.5),b.z+rnd(-1.8,4)];f.wait=rnd(4,8)}let dx=f.goal[0]-f.pos.x,dz=f.goal[1]-f.pos.z,d=Math.hypot(dx,dz),go=d>.3&&f!==nearFolk;if(go){f.pos.x+=dx/d*dt*1.1;f.pos.z+=dz/d*dt*1.1;f.dir=Math.atan2(-dx,-dz);keepOffFurniture(f.pos,.24)}return crawlPose(f,f.dir+PI,go)}
let r=pt(f,s.x,.2*size,s.z,p.bx<0?.5:-.4,'sit',t);f.pos.set(s.x,0,s.z);if(p.baby==='clap'){let c=Math.sin(t*9);arm(r,0,-1.25,.35+.25*c,-.5);arm(r,1,-1.25,-.35-.25*c,-.5)}else{arm(r,0,-1+Math.sin(t*5)*.4,.1,-.2);arm(r,1,-1+Math.cos(t*4)*.4,-.1,-.2);if(t%7>6.4)r.arms.forEach(a=>a.rotation.x=-2.7)}
if((f.puff=(f.puff||2)-dt)<0&&f.pos.distanceTo(hero.position)<18){f.puff=3.2;floaty(s.x,1.35,s.z,p.baby==='clap'?'👏':'🧸',.38)}}
