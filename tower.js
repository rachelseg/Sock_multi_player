// Billionaire Tower: a tycoon behind a portal. Droppers make cash blocks, the belt carries them to the Sock Bank,
// you step on the collect pad, and step on green pads to buy droppers, washers and whole floors of your tower.
const TWZ=2000,TFH=6,THALF=8,inTower=(p=hero.position)=>p.z>=1800
openPlaces.push({id:'tower',name:'BILLIONAIRE TOWER',x:0,z:TWZ,w:112,d:112,park:'tower'})
bigTrips.push(['tower','💰','Billionaire Tower','Let’s go get rich!'])
// ---- what you can buy, in order ----
const TFLOORS=[['Lobby','#f6ead0','#c9a86a'],['Café','#ffe1bd','#e07a3f'],['Offices','#dbe8ff','#4f7bd9'],['Offices','#e4f3ff','#3aa0c8'],['Hotel','#ffe0ef','#d6528f'],['Hotel Pool','#d9f8ff','#1fa6c9'],['Hotel Spa','#ece0ff','#8a5bd6'],['Penthouse','#fff4c4','#d4a017']]
const TLIST=[
['drop',0,'Dropper'],['drop',1,'Dropper #2'],['floor',0,'Lobby walls'],['fx',0,'Lobby desk & plants'],['drop',2,'Dropper #3'],['fx',1,'Lobby fountain'],['wash',0,'Sparkle Washer ×2'],
['floor',1,'Café floor + elevator'],['fx',2,'Café tables'],['drop',3,'Gold Dropper'],['fx',3,'Coffee bar'],['floor',2,'Offices floor'],['fx',4,'Desks & computers'],['drop',4,'Pink Dropper'],
['floor',3,'Offices floor 2'],['fx',5,'Meeting room'],['wash',1,'Bubble Washer ×2'],['floor',4,'Hotel floor'],['fx',6,'Hotel beds'],['drop',5,'Diamond Dropper'],['floor',5,'Pool floor'],['fx',7,'Swimming pool'],
['floor',6,'Spa floor'],['fx',8,'Hot tub & towels'],['wash',2,'Rainbow Washer ×2'],['floor',7,'Penthouse'],['fx',9,'Sofa & piano'],['drop',6,'Rainbow Dropper'],['fx',10,'Gold fountain'],
['roof',0,'Roof helipad'],['heli',0,'Helicopter'],['spire',0,'Sky spire'],['crown',0,'Billionaire Crown 👑']]
const nice=n=>{if(n<100)return Math.round(n);let k=10**(Math.floor(Math.log10(n))-1);return Math.round(n/k)*k}
TLIST.forEach((t,i)=>{t.cost=i===0?0:i===TLIST.length-1?1e9:nice(15*1.756**i);t.inc=i===0?1:t[0]==='wash'?0:t.cost/40})
const TGEAR=[['hook','🪝','Grappling hook',3],['foam','🗡️','Foam sword',6],['bubble','🫧','Bubble blaster',10],['banana','🍌','Banana launcher',15],['glow','✨','Glow sword',20],['chicken','🐔','Rubber chicken',26]]
let TW={cash:0,bank:0,owned:[],gear:[],reb:0,tool:null}
try{TW={...TW,...JSON.parse(localStorage.sockTower||'{}')}}catch{}
const twSave=()=>{try{localStorage.sockTower=JSON.stringify(TW)}catch{}}
function fmt(n){n=Math.floor(n);let u=[[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e3,'K']].find(([v])=>n>=v);return '$'+(u?(n/u[0]).toFixed(n/u[0]<10?2:1).replace(/\.?0+$/,'')+u[1]:n)}
const twHas=i=>TW.owned.includes(i),twIdx=(k,n)=>TLIST.findIndex(t=>t[0]===k&&t[1]===n)
const rebMult=()=>1+TW.reb,washMult=o=>2**TLIST.filter((t,i)=>t[0]==='wash'&&o.includes(i)).length
const floorInc=()=>TLIST.reduce((s,t,i)=>s+(twHas(i)&&t[0]!=='drop'?t.inc:0),0)*rebMult()
const dropInc=()=>TLIST.reduce((s,t,i)=>s+(twHas(i)&&t[0]==='drop'?t.inc:0),0)*washMult(TW.owned)*rebMult()
// ---- where things are on a plot ----
const twSide=()=>typeof NET!=='undefined'&&NET.on&&NET.friend&&!NET.host?1:-1
const plotX=side=>side*24,towerZ=TWZ-9,beltZ=TWZ+5
const dropX=n=>-12+n*2.7,washX=n=>6.5+n*2,BANKX=13.2
const TOOLCOL=['#9ca3af','#60a5fa','#34d399','#fbbf24','#f472b6','#7dd3fc','#ff6b6b']
let tw={popping:[],root:null,mine:null,theirs:null,pads:[],blocks:[],bunnies:[],shots:[],elev:null,hook:null,wait:0,save:0,tick:0,rotor:[],fire:0,swing:0,cool:0,toolObj:null,friend:null,key:''}
// ---- little helpers ----
function twLabel(text,y,parent,w=4.2,bg='#24233c'){let a=document.createElement('canvas');a.width=512;a.height=128;let sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(a),depthWrite:false}));sp.material.map.colorSpace=T.SRGBColorSpace;sp.userData.draw=t=>{let c=a.getContext('2d');c.clearRect(0,0,512,128);c.fillStyle=bg;c.beginPath();c.roundRect(4,4,504,120,40);c.fill();c.fillStyle='white';c.textAlign='center';c.font='900 '+Math.min(56,Math.floor(900/Math.max(8,t.length)))+'px sans-serif';c.fillText(t,256,84);sp.material.map.needsUpdate=true};sp.userData.draw(text);sp.scale.set(w,w*.25,1);sp.position.y=y;parent.add(sp);return sp}
const keepIt=o=>{o.userData.keep=true;return o}
const twGlass=(o,op=.28)=>{o.material.transparent=true;o.material.opacity=op;o.material.depthWrite=false;return keepIt(o)}
// ---- the static world over there ----
parks.tower=g=>{block(0,-.3,0,104,.6,96,'#8bd36f',g);block(0,.01,40,10,.03,26,'#d9d4e3',g)
for(let j of [-1,1]){block(j*24,.02,-1,36,.04,40,'#b7e59c',g);for(let z of [-21,19])block(j*24,.06,z,36,.1,.4,'#fff6c9',g);for(let x of [-18,18])block(j*24+x,.06,-1,.4,.1,40,'#fff6c9',g)}
// city skyline all around
let cols=['#7aa5d8','#93b7e0','#a6c4ea','#8eb0d8','#b5cdee'];for(let i=0;i<30;i++){let a=i/30*PI*2,r=62+(i%3)*5,h=18+((i*37)%5)*9,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>30&&Math.abs(x)<20)continue;block(x,h/2,z,7,h,7,cols[i%5],g);for(let y=3;y<h-2;y+=3)block(x,y,z+(z<0?3.55:-3.55),5.4,1,.05,'#e8f4ff',g)}
for(let i=0;i<14;i++){let x=-48+i*7.4;if(Math.abs(x)<7)continue;tube(g,x,1.4,30,.18,2.8,'#4b5563');egg(g,x,3.1,30,.4,.4,.4,'#fff3a8')}}
// ---- one purchase becomes a piece of the tower ----
function floorShell(g,k){let [name,c1,c2]=TFLOORS[k],y=k*TFH;if(k>0)block(0,y+.2,0,THALF*2,.4,THALF*2,c2,g);block(0,y+.42,0,THALF*2-.4,.04,THALF*2-.4,c1,g)
for(let x of [-1,1])for(let z of [-1,1])block(x*(THALF-.3),y+TFH/2,z*(THALF-.3),.6,TFH,.6,'#f8fafc',g)
block(0,y+TFH-.25,0,THALF*2,.5,THALF*2,c2,g).scale.set(1,1,1)
let pane=(x,z,w,ry)=>{let o=twGlass(block(x,y+TFH/2,z,w,TFH-.9,.12,'#bfe8ff',g),.26);o.rotation.y=ry}
pane(0,-THALF+.1,THALF*2-.6,0);pane(-THALF+.1,0,THALF*2-.6,PI/2);pane(THALF-.1,0,THALF*2-.6,PI/2)
if(k===0){pane(-5.2,THALF-.1,5.6,0);pane(5.2,THALF-.1,5.6,0);block(0,y+TFH-1.2,THALF-.1,4.8,1.5,.2,c2,g)}else pane(0,THALF-.1,THALF*2-.6,0)
keepIt(twLabel((k===0?'🏛️ ':k===1?'☕ ':k<4?'💼 ':k<7?'🛏️ ':'👑 ')+name,y+TFH-1.3,group(0,0,THALF+.4,g),3.6,c2))}
function twFurnish(g,f){let y,F=(k)=>{y=k*TFH+.45}
const chair=(x,z,c)=>{block(x,y+.45,z,.6,.12,.6,c,g);block(x,y+.2,z,.1,.4,.1,'#555',g)}
if(f===0){F(0);block(-3,y+.55,-4,5,1.1,1.2,'#7c4a2d',g);block(-3,y+1.12,-4,5.2,.08,1.4,'#f5deb3',g);block(0,y+.02,3,2.6,.03,9,'#d7263d',g);for(let [x,z] of [[-6.5,-6.5],[6.5,-6.5],[-6.5,5.5]]){tube(g,x,y+.35,z,.45,.7,'#b45309');egg(g,x,y+1.3,z,.7,.9,.7,'#22a35a')}keepIt(twLabel('💰 BILLIONAIRE TOWER',y+3.2,group(-3,0,-6.9,g),4.4,'#c9a86a'))}
if(f===1){F(0);tube(g,3,y+.3,-2,1.7,.6,'#e5e7eb');keepIt(glow(tube(g,3,y+.62,-2,1.5,.06,'#7dd3fc'),'#38bdf8',.5));tube(g,3,y+1.2,-2,.25,1.6,'#e5e7eb');keepIt(glow(egg(g,3,y+2.1,-2,.5,.35,.5,'#bae6fd'),'#7dd3fc',.6))}
if(f===2){F(1);for(let [x,z] of [[-4,-4],[0,-4],[-4,0],[0,0]]){tube(g,x,y+.75,z,.8,.08,'#fff7ed');tube(g,x,y+.38,z,.08,.75,'#6b4226');chair(x-1.1,z,'#e07a3f');chair(x+1.1,z,'#e07a3f')}}
if(f===3){F(1);block(4.5,y+.55,-3,1.2,1.1,7,'#6b4226');block(4.5,y+1.12,-3,1.4,.08,7.2,'#fde68a');block(4.5,y+1.55,-5,.8,.8,.7,'#9ca3af');for(let i=0;i<4;i++)egg(g,4.5,y+1.28,-2+i*.8,.15,.17,.15,'#ffffff');for(let i=0;i<6;i++)block(4.5,y+3.9,-6+i*1.2,1.8,.12,1.2,i%2?'#ffffff':'#e07a3f',g)}
if(f===4||f===5){F(f===4?2:3);if(f===4)for(let i=0;i<6;i++){let x=-4.5+(i%3)*4,z=-4+Math.floor(i/3)*4.5;block(x,y+.7,z,2.6,.1,1.3,'#f8fafc',g);block(x,y+.35,z,.1,.7,1.2,'#94a3b8',g);keepIt(glow(block(x,y+1.25,z-.4,1,.65,.06,'#60a5fa',g),'#3b82f6',.5));chair(x,z+1,'#1f2937')}
else{block(-1,y+.75,-1,7,.12,3,'#7c4a2d',g);for(let i=0;i<4;i++){chair(-3.8+i*1.9,-3.2,'#3aa0c8');chair(-3.8+i*1.9,1.2,'#3aa0c8')}block(-1,y+2.3,-7.6,6,2.4,.1,'#ffffff',g);block(-1,y+2.3,-7.67,6.2,2.6,.06,'#94a3b8',g);tube(g,6,y+.35,-6,.45,.7,'#b45309');egg(g,6,y+1.4,-6,.7,1,.7,'#16a34a')}}
if(f===6){F(4);for(let i=0;i<4;i++){let x=-5+i*3.2;block(x,y+.3,-4.5,2.2,.6,3.4,'#8b5e3c',g);block(x,y+.68,-4.5,2.1,.2,3.3,'#ffffff',g);block(x,y+.82,-5.7,1.6,.22,.7,'#f9fafb',g);block(x,y+.8,-3.8,2.15,.06,1.9,['#d6528f','#60a5fa','#f59e0b','#34d399'][i],g);block(x,y+.4,-2.3,.6,.8,.6,'#6b4226',g)}}
if(f===7){F(5);block(-1,y+.02,-1,10,.08,7,'#e0f2fe',g);keepIt(glow(block(-1,y+.06,-1,9,.06,6,'#38bdf8',g),'#0ea5e9',.45));for(let i=0;i<3;i++){block(-5+i*3,y+.35,4.6,1,.3,2.2,'#ffffff',g)}strand(g,[[3.4,y,-3.7],[3.4,y+1.2,-3.7],[3.4,y+1.2,-3.3]],.05,'#cbd5e1');egg(g,-3,y+.2,-1,.6,.2,.6,'#fde047')}
if(f===8){F(6);tube(g,-2,y+.4,-2,2,.8,'#f5f5f4');keepIt(glow(tube(g,-2,y+.82,-2,1.8,.06,'#5eead4'),'#2dd4bf',.5));for(let i=0;i<4;i++)block(4,y+.12+i*.22,-5,1.6,.2,.9,['#f9a8d4','#c4b5fd','#ffffff','#a7f3d0'][i],g);for(let [x,z] of [[6,4],[-6,4]]){tube(g,x,y+.35,z,.45,.7,'#a16207');egg(g,x,y+1.3,z,.8,.9,.8,'#15803d')}}
if(f===9){F(7);block(-3,y+.02,-1,8,.04,6,'#7f1d1d',g);block(-3,y+.4,-3.6,6,.8,1.2,'#4c1d95',g);block(-5.6,y+.4,-1.4,1.2,.8,3.2,'#4c1d95',g);block(4,y+.55,-4,2.6,1.1,1.6,'#111827',g);block(4,y+1.12,-3.2,2.4,.08,.3,'#ffffff',g);keepIt(glow(egg(g,-1,y+4.6,-1,.6,.5,.6,'#fef3c7'),'#fbbf24',.9))}
if(f===10){F(7);tube(g,3,y+.35,3,1.6,.7,GOLD);keepIt(glow(tube(g,3,y+.72,3,1.4,.06,'#fde68a'),'#f59e0b',.6));giantSock(g,3,3,.55,GOLD,'#fff3a8','stars').position.y=y+.7}}
function buildPiece(g,i,side){let [k,n]=TLIST[i],q=group(0,0,0,g)
if(k==='drop'){let x=dropX(n),z=beltZ-towerZ,c=TOOLCOL[n];block(x,1.6,z-1.4,.35,3.2,.35,'#6b7280',q);block(x,3.1,z-.7,.3,.3,1.6,'#6b7280',q);block(x,2.7,z,1.4,1,1.4,c,q);mesh(new T.ConeGeometry(.6,.7,4),c,x,1.9,z,q).rotation.set(PI,PI/4,0);keepIt(twLabel(n?TLIST[i][2].replace('Dropper','').trim()||'#'+(n+1):'Dropper',3.9,group(x,0,z,q),1.8,c))}
if(k==='wash'){let x=washX(n),z=beltZ-towerZ,c=['#7dd3fc','#f9a8d4','#c4b5fd'][n];for(let j of [-1,1])block(x,1.2,z+j*.95,.4,2.4,.3,c,q);keepIt(glow(block(x,2.45,z,.5,.3,2.3,c,q),c,.6));keepIt(glow(egg(q,x,1.6,z,.3,.3,.3,'#ffffff'),c,.8))}
if(k==='floor'){floorShell(q,n);if(n>=1)for(let h of n===1?[0,1]:[n]){twGlass(tube(q,5.6,h*TFH+TFH/2,5.4,1.25,TFH,'#c7f0ff'),.18);keepIt(glow(hoop(q,5.6,h*TFH+.5,5.4,1.25,.06,'#fde047'),'#fbbf24',.4)).rotation.x=PI/2}}
if(k==='fx')twFurnish(q,n)
if(k==='roof'){let y=8*TFH;block(0,y+.2,0,THALF*2,.4,THALF*2,'#475569',q);keepIt(glow(hoop(q,0,y+.43,1.5,3.2,.12,'#fde047'),'#facc15',.6)).rotation.x=PI/2;block(-1.1,y+.43,1.5,.4,.02,3,'#ffffff',q);block(1.1,y+.43,1.5,.4,.02,3,'#ffffff',q);block(0,y+.43,1.5,1.8,.02,.4,'#ffffff',q);for(let j=0;j<4;j++){let a=j*PI/2;block(Math.sin(a)*(THALF-.1),y+.9,Math.cos(a)*(THALF-.1),j%2?.12:THALF*2,1,j%2?THALF*2:.12,'#e2e8f0',q)}}
if(k==='heli'){let y=8*TFH+.4,h=group(0,y,1.5,q);egg(h,0,1,0,1.1,.9,1.6,'#ef4444');keepIt(twGlass(egg(h,0,1.15,.9,.8,.6,.8,'#bfe8ff'),.6));tube(h,0,1.1,-2.2,.18,2.6,'#ef4444').rotation.x=PI/2;for(let j of [-1,1])block(j*.8,.1,0,.12,.12,2.6,'#374151',h);tube(h,0,1.9,0,.1,.3,'#374151');q.userData.heli=y}
if(k==='spire'){let y=8*TFH+.4;tube(q,0,y+.6,-5,1.6,1.2,'#cbd5e1');tube(q,0,y+8,-5,.15,14,'#e2e8f0',.6);keepIt(glow(egg(q,0,y+15.3,-5,.4,.4,.4,'#fef08a'),'#fde047',1))}
if(k==='crown'){let y=8*TFH+16,c=group(0,y,-5,q);c.scale.setScalar(1.6);lathe(c,0,0,0,[[.9,0],[1,.8]],GOLD);for(let j=0;j<7;j++){let a=j*PI*2/7;mesh(new T.ConeGeometry(.22,.6,5),GOLD,Math.sin(a)*.95,1,Math.cos(a)*.95,c);keepIt(glow(egg(c,Math.sin(a)*1.0,.4,Math.cos(a)*1.0,.12,.12,.12,['#ef4444','#3b82f6','#22c55e'][j%3]),'#ffffff',.3))}}
fuse(q);if(q.userData.heli!=null){let r=group(0,q.userData.heli+2,1.5,q);block(0,0,0,5.5,.06,.3,'#1f2937',r);block(0,0,0,.3,.06,5.5,'#1f2937',r);tw.rotor.push(r)}return q}
function drawTower(owned,side,name,mine){let g=group(plotX(side),0,towerZ,tw.root)
block(0,.08,0,THALF*2+1,.16,THALF*2+1,'#cbd5e1',g)
// belt and the bank
let bz=beltZ-towerZ;block(.5,.35,bz,28,.3,1.6,'#374151',g);for(let x=-13;x<14;x+=1.2)block(x,.52,bz,.12,.04,1.5,'#6b7280',g);for(let j of [-1,1])block(.5,.62,bz+j*.85,28,.25,.1,'#facc15',g)
block(BANKX,1,bz,2.2,2,2.6,'#16a34a',g);block(BANKX,2.05,bz,2.4,.15,2.8,'#facc15',g);keepIt(glow(block(BANKX-1.11,.9,bz,.05,.8,1.4,'#111827',g),'#22c55e',.4));keepIt(twLabel('🏦 SOCK BANK',3,group(BANKX,0,bz,g),2.6,'#16a34a'))
keepIt(twLabel((name||'Your')+' Tower'+(mine?'':' '),1.6,group(0,0,THALF+10,g),5,mine?'#d97706':'#6d28d9'))
fuse(g)
let parts=group(0,0,0,g);for(let i of owned)if(TLIST[i])buildPiece(parts,i,side)
g.userData={side,parts,owned:[...owned]};return g}
// ---- pads you step on ----
function padSlots(side){let x=plotX(side);return {items:[[x-12,TWZ+12],[x-6,TWZ+12],[x,TWZ+12]],gear:[x+6,TWZ+12],collect:[x+BANKX,TWZ+8.4],reb:[x-6,TWZ+16]}}
function makePad(x,z,col,text){let g=group(x,0,z,tw.root);keepIt(glow(block(0,.12,0,2.4,.24,2.4,col,g),col,.55));block(0,.03,0,2.8,.06,2.8,'#1f2937',g);let l=twLabel(text,2.1,g,3.6,col==='#22c55e'?'#15803d':col==='#ef4444'?'#b91c1c':'#1e3a8a');return {g,x,z,l,wait:0}}
function nextItems(){let out=[];for(let i=0;i<TLIST.length&&out.length<3;i++)if(!twHas(i))out.push(i);return out}
function nextGear(){return TGEAR.find(t=>!TW.gear.includes(t[0])&&TW.owned.length>t[3])}
function drawPads(){for(let p of tw.pads){tw.root.remove(p.g);clearModel(p.g)}tw.pads=[];let s=padSlots(twSide())
nextItems().forEach((i,j)=>{let t=TLIST[i],p=makePad(...s.items[j],'#22c55e',t[2]+' • '+(t.cost?fmt(t.cost):'FREE'));p.item=i;tw.pads.push(p)})
let gq=nextGear();if(gq){let p=makePad(...s.gear,'#3b82f6','FREE '+gq[1]+' '+gq[2]);p.gear=gq;tw.pads.push(p)}
if(TW.owned.length>=TLIST.length){let p=makePad(...s.reb,'#a855f7','♻️ Rebirth → ×'+(TW.reb+2)+' money');p.reb=1;tw.pads.push(p)}
let c=makePad(...s.collect,'#facc15','💰 Collect '+fmt(TW.bank));c.collect=1;tw.pads.push(c);tw.cpad=c}
// ---- build everything when you arrive ----
function wakeTower(){if(!townRoot)return;if(tw.root&&tw.root.parent===townRoot&&tw.key===twKey())return
tw.builds=(tw.builds||0)+1;if(tw.root){killBlocks();townRoot.remove(tw.root);clearModel(tw.root)}tw.rotor=[];tw.popping=[];tw.blocks=[];tw.bunnies=[];tw.shots=[]
tw.root=group(0,0,0,townRoot);tw.key=twKey();let side=twSide()
let me=youName()!=='friend'?youName():meAcct?.().name;tw.mine=drawTower(TW.owned,side,me?me+'’s':'Your',true)
let f=typeof NET!=='undefined'&&NET.friend;tw.theirs=f&&tw.friend?drawTower(tw.friend.owned||[],-side,f.name+'’s',false):drawTower([],-side,f?f.name+'’s':'Friend’s',false)
if(!f)keepIt(twLabel('👫 A friend’s tower goes here',3,group(plotX(-side),0,TWZ+6,tw.root),5,'#6d28d9'))
tw.cab=group(plotX(side)+5.6,0,towerZ+5.4,tw.root);tw.cab.visible=twHas(twIdx('floor',1));keepIt(glow(tube(tw.cab,0,.08,0,1.15,.16,'#fde047'),'#facc15',.5));tw.elev={y:0,to:0,need:false}
lobbyWalls();drawPads();towerHud(true);towerSend(true)}
const twKey=()=>[twSide(),typeof NET!=='undefined'&&NET.friend?NET.friend.name:'',JSON.stringify(tw.friend?.owned||[])].join('|')
function lobbyWalls(){for(let i=solids.length-1;i>=0;i--)if(solids[i].tw)solids.splice(i,1);let add=(side,owned)=>{if(!owned.includes(twIdx('floor',0)))return;let x=plotX(side),z=towerZ,h=5.6,S=(x0,x1,z0,z1)=>solids.push({x0,x1,z0,z1,h,tw:1});S(x-THALF,x+THALF,z-THALF-.2,z-THALF+.2);S(x-THALF-.2,x-THALF+.2,z-THALF,z+THALF);S(x+THALF-.2,x+THALF+.2,z-THALF,z+THALF);S(x-THALF,x-2.4,z+THALF-.2,z+THALF+.2);S(x+2.4,x+THALF,z+THALF-.2,z+THALF+.2)}
add(twSide(),TW.owned);if(tw.friend)add(-twSide(),tw.friend.owned||[])}
// ---- floors you can stand on ----
function towerYs(owned){let ys=[];TLIST.forEach((t,i)=>{if(!owned.includes(i))return;if(t[0]==='floor'&&t[1]>0)ys.push(t[1]*TFH+.4);if(t[0]==='roof')ys.push(8*TFH+.4)});return ys}
function towerFloor(p){let y=0,side=twSide(),look=(owned,s)=>{let x=plotX(s);if(Math.abs(p.x-x)>THALF+.2||Math.abs(p.z-towerZ)>THALF+.2)return;for(let h of towerYs(owned))if(h>y&&p.y>=h-.45)y=h}
look(TW.owned,side);if(tw.friend)look(tw.friend.owned||[],-side)
if(tw.cab?.visible&&Math.hypot(p.x-tw.cab.position.x,p.z-tw.cab.position.z)<1.3&&p.y>=tw.elev.y-.6)y=Math.max(y,tw.elev.y)
return y}
function towerEdge(p){p.x=T.MathUtils.clamp(p.x,-48,48);p.z=T.MathUtils.clamp(p.z,TWZ-34,TWZ+44)
for(let s of [twSide()]){let x=plotX(s);if(p.y>=5&&Math.abs(p.x-x)<THALF+1.2&&Math.abs(p.z-towerZ)<THALF+1.2&&!tw.hook){p.x=T.MathUtils.clamp(p.x,x-THALF+.45,x+THALF-.45);p.z=T.MathUtils.clamp(p.z,towerZ-THALF+.45,towerZ+THALF-.45)}}}
// ---- buying ----
function buyItem(i){let t=TLIST[i];if(TW.cash<t.cost){say('💵 You need '+fmt(t.cost-TW.cash)+' more for '+t[2],1.6);return false}
TW.cash-=t.cost;TW.owned.push(i);twSave();let g=buildPiece(tw.mine.userData.parts,i,twSide());g.scale.setScalar(.01);g.userData.pop=0;tw.popping.push(g)
if(t[0]==='floor'&&t[1]===1)tw.cab.visible=true;if(t[0]==='floor'&&t[1]===0)lobbyWalls()
floaty(hero.position.x,3.2,hero.position.z,'🏗️',.7,1.2);if(t[0]==='crown'){say('👑 YOU ARE A BILLIONAIRE! Your tower is finished!',6);tw.fire=8;if(life.started)remember?.('Built a whole Billionaire Tower')}else say('🏗️ Built: '+t[2]+'!',2)
towerSend();drawPads();return true}
function takeGear(q){TW.gear.push(q[0]);TW.tool=q[0];twSave();say(q[1]+' You got the '+q[2]+'! Press F or tap USE',3.5);floaty(hero.position.x,3,hero.position.z,q[1],.8,1.4);drawPads();toolBar()}
function rebirth(){menu('♻️ Rebirth?','Your tower goes back to the beginning, but you will earn ×'+(TW.reb+2)+' money forever. You keep all your gear.',[['♻️ Yes, rebirth!',()=>{resume();TW.reb++;TW.cash=0;TW.bank=0;TW.owned=[];twSave();tw.key='';wakeTower();say('♻️ Rebirth '+TW.reb+'! Now you earn ×'+rebMult()+' money',4);towerSend()}],['Not yet',()=>resume()]])}
// ---- the cash blocks ----
let blockGeo,blockMats
function blockStuff(){if(blockGeo)return;blockGeo=new T.BoxGeometry(.55,.55,.55);blockMats=['#22c55e','#38bdf8','#f472b6','#facc15'].map(c=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.25}))}
function dropBlocks(){blockStuff();let side=twSide(),x0=plotX(side);for(let [i,t] of TLIST.entries()){if(t[0]!=='drop'||!twHas(i))continue;let m=new T.Mesh(blockGeo,blockMats[0]);m.position.set(x0+dropX(t[1]),2.1,beltZ);tw.root.add(m);tw.blocks.push({m,v:t.inc*2*rebMult(),w:0,x0})}}
function moveBlocks(dt){let side=twSide(),x0=plotX(side);for(let b of [...tw.blocks]){let m=b.m;if(b.held)continue;if(m.position.y>.9)m.position.y=Math.max(.9,m.position.y-dt*5);else m.position.x+=dt*3.2;m.rotation.y+=dt
for(let n=0;n<3;n++)if(twHas(twIdx('wash',n))&&b.w<=n&&m.position.x>x0+washX(n)){b.w=n+1;b.v*=2;m.material=blockMats[n+1];if(Math.random()<.3)floaty(m.position.x,2.4,m.position.z,'✨',.35,.6)}
if(m.position.x>x0+BANKX-1.2){TW.bank+=b.v;tw.root.remove(m);tw.blocks.splice(tw.blocks.indexOf(b),1)}}}
// ---- dust bunnies sneak in and steal cash blocks ----
function bunnyModel(){let g=group(0,0,0,tw.root);egg(g,0,.5,0,.5,.45,.5,'#9ca3af');egg(g,0,.9,.1,.35,.32,.32,'#b8bec8');for(let j of [-1,1]){tube(g,j*.15,1.3,0,.07,.5,'#9ca3af');egg(g,j*.12,.98,.38,.07,.08,.04,'#111827')}egg(g,0,.88,.42,.05,.04,.04,'#f9a8d4');fuse(g);return g}
function bunnyTick(dt,p){if(TW.owned.length>=4&&tw.bunnies.length<2&&Math.random()<dt/22){let side=twSide(),x=plotX(side)+(Math.random()<.5?-17:17),g=bunnyModel();g.position.set(x,0,TWZ+rnd(4,16));tw.bunnies.push({g,mode:'in',home:[x,g.position.z]});say('🐰 A dust bunny is sneaking in to steal your cash!',2.5)}
for(let b of [...tw.bunnies]){let g=b.g,go=(x,z,sp)=>{let dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz);if(d<.3)return true;g.position.x+=dx/d*Math.min(d,sp*dt);g.position.z+=dz/d*Math.min(d,sp*dt);g.rotation.y=Math.atan2(dx,dz);g.position.y=Math.abs(Math.sin(timer*12))*.25;return false}
if(b.float){g.position.y+=dt*2.5;if(g.position.y>7)poof(b,true);continue}
if(b.mode==='in'){let t=tw.blocks.filter(q=>!q.held&&q.m.position.y<1)[0];if(!t){go(...b.home,2);continue}if(go(t.m.position.x,beltZ+1.1,3.4)){b.mode='out';b.loot=t;t.held=true;g.add(t.m);t.m.position.set(0,1.5,0)}}
else if(go(...b.home,3)){tw.bunnies.splice(tw.bunnies.indexOf(b),1);g.remove(b.loot.m);tw.root.remove(g);clearModel(g);say('🐰 A dust bunny ran off with '+fmt(b.loot.v)+'!',2.5);tw.blocks.splice(tw.blocks.indexOf(b.loot),1)}
if(Math.hypot(p.x-g.position.x,p.z-g.position.z)<1.2&&p.y<1.5)poof(b,true)}}
function poof(b,bonus=true){let g=b.g;floaty(g.position.x,1.4,g.position.z,'💨',.7,.9);if(b.loot){TW.cash+=b.loot.v;g.remove(b.loot.m);tw.blocks.splice(tw.blocks.indexOf(b.loot),1)}if(bonus){let x=Math.max(5,Math.round((floorInc()+dropInc())*4));TW.cash+=x;floaty(g.position.x,2.3,g.position.z,'💵',.6,1.2);say('🐰 Poof! You got '+fmt(x)+(b.loot?' and your cash back':''),2)}tw.bunnies.splice(tw.bunnies.indexOf(b),1);tw.root.remove(g);clearModel(g)}
// ---- gear ----
function toolModel(k){let g=new T.Group();if(k==='hook'){tube(g,0,-.3,0,.06,.7,'#6b7280');hoop(g,0,-.75,.12,.16,.04,'#9ca3af',PI*1.4)}
if(k==='foam'||k==='glow'){tube(g,0,-.1,0,.06,.3,'#7c2d12');block(0,-.28,0,.5,.07,.12,'#facc15',g);let b=block(0,-1.05,0,.16,1.5,.08,k==='foam'?'#60a5fa':'#a5f3fc',g);if(k==='glow')glow(b,'#22d3ee',1.2)}
if(k==='bubble'){block(0,-.3,.15,.22,.5,.6,'#f472b6',g);tube(g,0,-.45,.55,.13,.3,'#a78bfa').rotation.x=PI/2}
if(k==='banana'){block(0,-.3,.2,.28,.4,.8,'#16a34a',g);egg(g,0,-.1,.5,.12,.1,.3,'#facc15')}
if(k==='chicken'){egg(g,0,-.55,.1,.18,.45,.18,'#fde047');egg(g,0,-1.05,.12,.1,.08,.1,'#f97316')}
return g}
function holdTool(){let rig=hero.userData.rig,arm=rig?.arms?.[1],k=inTower()&&run?TW.tool:null;if(tw.toolObj&&(tw.toolObj.userData.k!==k||tw.toolObj.parent!==arm)){tw.toolObj.parent?.remove(tw.toolObj);clearModel(tw.toolObj);tw.toolObj=null}
if(k&&arm&&!tw.toolObj){tw.toolObj=toolModel(k);tw.toolObj.userData.k=k;tw.toolObj.position.set(0,-.85,.15);arm.add(tw.toolObj)}if(tw.toolObj)tw.toolObj.rotation.x=-PI/2+(tw.swing>0?Math.sin(tw.swing*14)*1.2:0)}
function useTool(){if(!TW.tool||tw.cool>0||act)return;let k=TW.tool,p=hero.position,f=new T.Vector3(-Math.sin(angle),0,-Math.cos(angle));tw.cool=k==='hook'?1:.45;tw.swing=.35
let hitAt=(c,r,cone=true)=>{for(let b of [...tw.bunnies]){let d=b.g.position.clone().sub(c);d.y=0;if(d.length()<r&&(!cone||d.normalize().dot(f)>.2))k==='bubble'?(b.float=1,floaty(b.g.position.x,1.6,b.g.position.z,'🫧',.7,1)):poof(b)}let fr=typeof NET!=='undefined'&&NET.friend?.root;if(fr&&NET.friend.root.visible){let d=fr.position.clone().sub(c);d.y=0;if(d.length()<r&&(!cone||d.normalize().dot(f)>.2)){netSend({t:'bonk',tool:k,x:p.x,z:p.z});floaty(fr.position.x,2.6,fr.position.z,{foam:'💥',glow:'✨',bubble:'🫧',banana:'🍌',chicken:'🐔'}[k]||'💥',.7,1)}}}
if(k==='foam'||k==='glow'){hitAt(p,k==='glow'?3.8:2.9);if(k==='glow')floaty(p.x+f.x*1.5,1.6,p.z+f.z*1.5,'✨',.5,.5)}
if(k==='chicken'){hitAt(p,2.8,false);floaty(p.x,2.8,p.z,'🐔',.8,.9);say('🐔 SQUEAK!',1)}
if(k==='bubble'||k==='banana'){let m=k==='bubble'?twGlass(egg(tw.root,p.x,1.4,p.z,.35,.35,.35,'#a5f3fc'),.55):egg(tw.root,p.x,1.4,p.z,.13,.12,.35,'#facc15');tw.shots.push({m,v:f.clone().multiplyScalar(k==='bubble'?13:11).setY(k==='banana'?6:0),k,life:1.6,hit:hitAt})}
if(k==='hook'){let ys=[],near=null;for(let s of [twSide(),-twSide()]){let x=plotX(s);if(Math.abs(p.x-x)<THALF+7&&Math.abs(p.z-towerZ)<THALF+7){ys=towerYs(s===twSide()?TW.owned:tw.friend?.owned||[]);near=x}}
let up=ys.filter(y=>y>p.y+1).sort((a,b)=>a-b)[0],to;if(near!=null&&up!=null)to=new T.Vector3(T.MathUtils.clamp(p.x,near-THALF+1,near+THALF-1),up,T.MathUtils.clamp(p.z,towerZ-THALF+1,towerZ+THALF-1));else to=p.clone().add(f.clone().multiplyScalar(11)).setY(p.y+7)
let rope=strand(tw.root,[[p.x,p.y+1.5,p.z],[(p.x+to.x)/2,(p.y+to.y)/2+1.5,(p.z+to.z)/2],[to.x,to.y+.3,to.z]],.04,'#78350f');tw.hook={from:p.clone(),to,t:0,rope};say(up!=null&&near!=null?'🪝 Up to the next floor!':'🪝 Wheee!',1.2)}}
function shotTick(dt){for(let s of [...tw.shots]){s.v.y-=s.k==='banana'?dt*14:0;s.m.position.addScaledVector(s.v,dt);s.life-=dt;let hit=tw.bunnies.some(b=>b.g.position.distanceTo(s.m.position.clone().setY(b.g.position.y))<1.2);if(hit||s.life<0||s.m.position.y<.1){if(hit||s.k==='banana')s.hit(s.m.position.clone().setY(0),1.6,false);tw.root.remove(s.m);clearModel(s.m);tw.shots.splice(tw.shots.indexOf(s),1)}}}
function hookTick(dt,p){let h=tw.hook;if(!h)return;h.t+=dt/.55;let k=Math.min(1,h.t);p.lerpVectors(h.from,h.to,k*k*(3-2*k));p.y+=Math.sin(PI*k)*1.2;vy=0;if(k>=1){p.copy(h.to);tw.root.remove(h.rope);clearModel(h.rope);tw.hook=null}}
// ---- the elevator ----
function elevTick(dt,p){let e=tw.elev,c=tw.cab;if(!e||!c?.visible)return;if(Math.abs(e.y-e.to)>.01){let s=Math.sign(e.to-e.y);e.y+=s*Math.min(Math.abs(e.to-e.y),dt*8);c.position.y=e.y;return}
let close=Math.hypot(p.x-c.position.x,p.z-c.position.z)<1.15,inside=close&&Math.abs(p.y-e.y)<.7;if(close&&!inside&&p.y>e.y+.7&&!act){e.to=p.y;say('🛗 The elevator is coming!',1.2);return}if(!inside){e.need=false;return}if(e.need||act)return;e.need=true
let ys=[['🏛️ Lobby',0],...TLIST.map((t,i)=>twHas(i)&&t[0]==='floor'&&t[1]>0?[TFLOORS[t[1]][0]+' (floor '+(t[1]+1)+')',t[1]*TFH+.4]:null).filter(Boolean)];if(twHas(twIdx('roof',0)))ys.push(['🚁 Roof',8*TFH+.4])
menu('🛗 Elevator','Which floor?',ys.map(([n,y])=>[n,()=>{resume();e.to=y;e.need=true}]))}
// ---- the money HUD and gear bar ----
function towerHud(on){let h=$('tcash');if(!h){h=document.createElement('div');h.id='tcash';document.body.append(h);let t=document.createElement('div');t.id='ttools';document.body.append(t)}h.hidden=!on;$('ttools').hidden=!on||!TW.gear.length;if(on){h.innerHTML='<b>'+fmt(TW.cash)+'</b><span>+'+fmt(floorInc()+dropInc())+'/s'+(TW.reb?' • ♻️×'+rebMult():'')+'</span>';toolBar()}}
function toolBar(){let t=$('ttools');if(!t)return;let key=TW.gear.join()+TW.tool;if(t.dataset.k===key)return;t.dataset.k=key;t.innerHTML='';for(let g of TGEAR.filter(g=>TW.gear.includes(g[0]))){let b=document.createElement('button');b.textContent=g[1];b.title=g[2];b.className=TW.tool===g[0]?'on':'';b.onclick=()=>{TW.tool=TW.tool===g[0]?null:g[0];twSave();toolBar()};t.append(b)}if(TW.tool){let u=document.createElement('button');u.className='use';u.textContent='USE';u.onclick=useTool;t.append(u)}}
setInterval(()=>{let on=!!(party&&run&&hero&&inTower(hero.position));towerHud(on);if(!on&&tw.toolObj)holdTool()},250)
// ---- every frame over there ----
function towerTick(dt,p){wakeTower();if(!run)return;tw.tick+=dt;tw.cool-=dt;tw.swing=Math.max(0,tw.swing-dt);holdTool()
for(let g of [...tw.popping]){g.userData.pop+=dt*2.2;let k=Math.min(1,g.userData.pop);g.scale.setScalar(.01+.99*(1-(1-k)**3)*(1+Math.sin(k*PI)*.15));if(k>=1){g.scale.setScalar(1);tw.popping.splice(tw.popping.indexOf(g),1)}}
for(let r of tw.rotor)r.rotation.y+=dt*9
if(tw.tick>=2){tw.tick-=2;dropBlocks();let f=floorInc()*2;if(f>0){TW.cash+=f;if(Math.random()<.35)floaty(plotX(twSide()),12,towerZ+THALF,'💵',.7,1.4)}}
moveBlocks(dt);if(tw.cpad&&(tw.save+=dt)>.5){tw.save=0;tw.cpad.l.userData.draw('💰 Collect '+fmt(TW.bank));twSave()}
if(tw.fire>0||TW.owned.includes(TLIST.length-1)&&Math.random()<dt/3){tw.fire-=dt;if(Math.random()<dt*6)floaty(plotX(twSide())+rnd(-8,8),rnd(52,72),towerZ-5+rnd(-6,6),some(['🎆','🎇','✨','💥']),1.6,1.3)}
hookTick(dt,p);elevTick(dt,p);shotTick(dt);if(act)return;bunnyTick(dt,p)
for(let q of tw.pads){q.wait-=dt;if(q.wait>0)continue;if(Math.abs(p.x-q.x)<1.3&&Math.abs(p.z-q.z)<1.3&&p.y<1){q.wait=1.2;if(q.collect){if(TW.bank>=1){floaty(p.x,2.8,p.z,'💰',.8,1.2);say('💰 +'+fmt(TW.bank),1.6);TW.cash+=TW.bank;TW.bank=0;twSave();q.l.userData.draw('💰 Collect $0')}else say('🏦 The bank is empty. Wait for cash blocks!',1.5)}else if(q.gear)takeGear(q.gear);else if(q.reb)rebirth();else if(q.item!=null){if(buyItem(q.item))return}}}}
function towerWelcome(){say(TW.owned.length?'💰 Billionaire Tower • '+fmt(TW.cash):'💰 Welcome to Billionaire Tower! Step on the green pad to get your first dropper FREE.',5)}
// ---- playing with a friend ----
function towerSend(ask=false){if(typeof netSend==='function'&&typeof NET!=='undefined'&&NET.friend)netSend({t:'tower',owned:TW.owned,ask})}
function towerHear(m){if(m.t==='tower'){tw.friend={owned:(Array.isArray(m.owned)?m.owned:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<TLIST.length)};if(m.ask)towerSend(false);if(party&&inTower()&&tw.root&&tw.key.split('|')[0]==String(twSide()))redrawTheirs();return}
if(m.t==='bonk'&&party&&inTower()&&run&&!act){let p=hero.position,d=new T.Vector3(p.x-(+m.x||0),0,p.z-(+m.z||0));if(d.length()<.01)d.set(0,0,1);d.normalize();let k=m.tool==='bubble'?0:2.4;p.x+=d.x*k;p.z+=d.z*k;vy=m.tool==='bubble'?13:8;floaty(p.x,2.8,p.z,{bubble:'🫧',banana:'🍌',chicken:'🐔',glow:'✨'}[m.tool]||'💥',.8,1);say(m.tool==='banana'?'🍌 You slipped on a banana!':m.tool==='bubble'?'🫧 You got bubbled!':'💥 BONK!',1.4)}}

function killBlocks(){for(let b of tw.blocks)b.m.parent?.remove(b.m);for(let b of tw.bunnies)if(b.loot)b.g.remove(b.loot.m);for(let s of tw.shots){}tw.blocks=[]}
function redrawTheirs(){if(!tw.root||tw.root.parent!==townRoot)return;let side=twSide(),f=typeof NET!=='undefined'&&NET.friend;if(tw.theirs){tw.root.remove(tw.theirs);clearModel(tw.theirs)}let r=tw.rotor.filter(o=>{let m=false;o.traverseAncestors(a=>{if(a===tw.mine)m=true});return m});tw.rotor=r;tw.theirs=drawTower(tw.friend?.owned||[],-side,f?f.name+'’s':'Friend’s',false);tw.key=twKey();lobbyWalls()}
const press2=press;press=function(k){if(k==='f'&&party&&run&&inTower()&&TW.tool&&!near)return useTool();press2(k)}
