// Billionaire Tower: a tycoon behind a portal. Ten tower plates; claim one. Droppers make cash blocks, the belt carries
// them to the Sock Bank, step on the collect pad, then step on green pads (on the ground and on each floor) to build
// droppers, washers, turrets and floor after floor, forever.
const TWZ=2000,TFH=6,THALF=8,inTower=(p=hero.position)=>p.z>=1800
openPlaces.push({id:'tower',name:'BILLIONAIRE TOWER',x:0,z:TWZ,w:112,d:112,park:'tower'})
bigTrips.push(['tower','💰','Billionaire Tower','Let’s go get rich!'])
const PLOTS=[];for(let r of [0,1])for(let c=0;c<5;c++)PLOTS.push({x:(c-2)*44,z:TWZ+(r?24:-24),n:PLOTS.length+1})
const BOARD=[-34,TWZ+57],SPIN=[24,TWZ+56],CODES=[36,TWZ+59]
// ---- kinds of floors ----
const FT=[['Lobby','#f6ead0','#c9a86a','🏛️'],['Café','#ffe1bd','#e07a3f','☕'],['Offices','#dbe8ff','#4f7bd9','💼'],['Hotel','#ffe0ef','#d6528f','🛏️'],['Pool','#d9f8ff','#1fa6c9','🏊'],['Spa','#ece0ff','#8a5bd6','🧖'],['Penthouse','#fff4c4','#d4a017','👑'],
['Arcade','#2b2150','#ff4fd8','🕹️'],['Garden','#dcfce7','#16a34a','🌷'],['Gym','#f1f5f9','#ef4444','🏋️'],['Aquarium','#cffafe','#0891b2','🐠'],['Movie Theater','#3b0a2a','#e11d48','🎬'],['Sky Lounge','#e0e7ff','#6366f1','🍹'],['Sock Museum','#fef3c7','#b45309','🧦'],['Candy Shop','#ffe4f1','#ec4899','🍭'],['Bowling','#fef9c3','#2563eb','🎳'],['Library','#f5e6d3','#7c4a2d','📚'],['Disco','#1e1b4b','#facc15','🪩']]
const POWERS=[['⛲ Wishing fountain','a surprise prize',90,'wish'],['☕ Coffee bar','walk 1.5× faster for 1 minute',180,'speed'],['🤝 Big deal table','instant cash',180,'deal'],['🛎️ Room service bell','×2 money for 1 minute',300,'x2a'],['🤿 Diving board','super jump for 1 minute',180,'jump'],['🛡️ Spa shield','nobody can knock you out for 90 seconds',300,'shield'],['🔐 Gold vault','robbers only get 10% of your bank (always on)',0,'vault'],['🧸 Claw machine','a random prize',120,'claw'],['🌳 Money tree','harvest the cash it grows',0,'tree'],['🏋️ Power weights','your gear hits farther (always on)',0,'strong'],['⚡ Jellyfish zapper','turrets shoot 2× faster for 2 minutes',300,'turbo'],['🍿 Movie premiere','×3 money for 30 seconds',360,'x3'],['🌙 Night shift','×2 money for 2 minutes',420,'x2b'],['🧦 Sock exhibit','+5 sock coins',300,'coins'],['🍭 Sugar rush','fast + super jump for 45 seconds',240,'sugar'],['🎳 Strike lane','instant cash',90,'strike'],['📖 Smart deals','everything costs 5% less (always on)',0,'smart'],['🪩 Dance party','×2 money for 2 minutes',420,'x2c']]
const EARN=['Reception desk','Café tables','Computers','Hotel rooms','Pool tickets','Spa tubs','Penthouse rent','Arcade games','Flower shop','Gym members','Fish tanks','Movie screen','Lounge bar','Museum tickets','Candy jars','Bowling lanes','Book sales','DJ booth']
const FURN=[['Desk & plants','Fountain'],['Café tables','Coffee bar'],['Desks & computers','Meeting table'],['Hotel beds','Lamps & dressers'],['Swimming pool','Loungers'],['Hot tub','Towels & plants'],['Sofa & piano','Gold fountain'],['Arcade games','Claw machine'],['Flower beds','Tree & bench'],['Treadmills','Weights'],['Fish tank','Jellyfish tank'],['Big screen','Red seats'],['Bar & stools','Hanging lights'],['Giant socks','Velvet ropes'],['Candy jars','Giant lollipops'],['Bowling lane','Ball rack'],['Bookshelves','Reading nook'],['Dance floor','Disco ball']]
const typeOf=k=>k<=6?k:7+(k-7)%11
// ---- the endless list of things to buy ----
const GROUND=[['drop',4],['turret',1],['wash',1],['drop',5],['turret',2],['drop',6],['wash',2],['turret',3]]
const DROPNAME=['Dropper','Dropper #2','Dropper #3','Gold Dropper','Pink Dropper','Diamond Dropper','Rainbow Dropper'],WASHNAME=['Sparkle Washer ×2','Bubble Washer ×2','Rainbow Washer ×2']
const nice=n=>{if(n<100)return Math.round(n);let k=10**(Math.floor(Math.log10(n))-1);return Math.round(n/k)*k}
const TL=[]
function tlPush(k,n,loc){let i=TL.length,t={k,n,loc,i};if(k==='fx'){t.floor=n;t.n=loc;t.loc=n}
t.name=k==='drop'?DROPNAME[n]:k==='wash'?WASHNAME[n]:k==='turret'?'Robber turret '+(n+1):k==='mega'?'Mega Washer ×2 #'+n:k==='fdrop'?FT[typeOf(n)][0]+' dropper':k==='floor'?(n===0?'Lobby sign & lights':FT[typeOf(n)][0]+' floor + stairs'):k==='fx'?(t.n?POWERS[typeOf(t.floor)][0]:'💵 '+EARN[typeOf(t.floor)]):{roof:'Roof helipad',heli:'Helicopter',spire:'Sky spire',crown:'Billionaire Crown 👑'}[k]
t.cost=i===0?0:k==='crown'?1e9:nice(15*1.552**i);t.inc=i===0?1:k==='wash'||k==='mega'?0:t.cost/40;TL.push(t)}
function ensure(n){if(!TL.length)for(let a of [['drop',0,'g'],['drop',1,'g'],['floor',0,'g'],['fx',0,0],['drop',2,'g'],['fx',0,1],['turret',0,'g'],['floor',1,'top'],['fx',1,0],['fdrop',1,1],['wash',0,'g'],['fx',1,1],['drop',3,'g']])tlPush(...a)
while(TL.length<n){let k=TL.filter(t=>t.k==='floor').length,g=TL.filter(t=>t.loc==='g'&&t.i>12).length;tlPush('floor',k,'top');tlPush('fx',k,0);if(g<GROUND.length)tlPush(...GROUND[g],'g');else tlPush('mega',g-GROUND.length+1,'g');tlPush('fdrop',k,k);tlPush('fx',k,1);if(k===6)for(let x of ['roof','heli','spire','crown'])tlPush(x,0,x==='roof'?'top':'roof')}}
ensure(60)
const CROWN=TL.findIndex(t=>t.k==='crown')
const TGEAR=[['hook','🪝','Grappling hook',3],['foam','🗡️','Foam sword',6],['bubble','🫧','Bubble blaster',10],['banana','🍌','Banana launcher',15],['glow','✨','Glow sword',20],['chicken','🐔','Rubber chicken',26]]
const PALS=[['Classic','#f8fafc','#bfe8ff',null],['Gold rush','#facc15','#fff1b8','#b45309'],['Bubblegum','#f9a8d4','#ffd1ea','#db2777'],['Midnight','#1e293b','#93c5fd','#6366f1'],['Mint','#6ee7b7','#d1fae5','#059669'],['Lava','#ef4444','#fecaca','#7f1d1d'],['Ocean','#0ea5e9','#bae6fd','#1e3a8a'],['Rainbow','#ffffff','#e9d5ff','rainbow']]
// ---- saving ----
let TW={keys:0,fd:{},cd:{},fxu:{},tree:{},laser:false,laserOn:false,v:3,cash:0,bank:0,owned:[],gear:[],reb:0,tool:null,plot:null,pal:0,codes:[],spin:'',boost:0,earned:0}
try{let s=JSON.parse(localStorage.sockTower||'{}');if(s.v!==3){s.owned=[];s.v=3}TW={...TW,...s}}catch{}
ensure(TW.owned.length+20)
const twSave=()=>{try{localStorage.sockTower=JSON.stringify(TW)}catch{}}
function fmt(n){n=Math.floor(n);let u=[[1e24,'Sp'],[1e21,'Sx'],[1e18,'Qi'],[1e15,'Qa'],[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e3,'K']].find(([v])=>n>=v);return '$'+(u?(n/u[0]).toFixed(n/u[0]<10?2:1).replace(/\.?0+$/,'')+u[1]:n)}
const twHas=i=>TW.owned.includes(i),twIdx=(k,n)=>TL.findIndex(t=>t.k===k&&t.n===n)
const fxOn=k=>Date.now()<(TW.fxu[k]||0),fxMult=()=>(fxOn('x2a')?2:1)*(fxOn('x2b')?2:1)*(fxOn('x2c')?2:1)*(fxOn('x3')?3:1)
const ownedPower=key=>TW.owned.filter(i=>TL[i]?.k==='fx'&&TL[i].n===1&&POWERS[typeOf(TL[i].floor)][3]===key).length
const priceOf=i=>Math.round(TL[i].cost*.95**Math.min(10,ownedPower('smart')))
const boostMult=()=>(Date.now()<TW.boost?2:1)*fxMult(),rebMult=()=>1+TW.reb,allMult=()=>rebMult()*boostMult()
const physWash=o=>o.filter(i=>TL[i]?.k==='wash').length,megaWash=o=>o.filter(i=>TL[i]?.k==='mega').length
const isDrop=t=>t?.k==='drop'||t?.k==='fdrop'
const floorInc=()=>TW.owned.reduce((s,i)=>s+(TL[i]&&!isDrop(TL[i])?TL[i].inc:0),0)*allMult()
const dropInc=()=>TW.owned.reduce((s,i)=>s+(TL[i]?.k==='drop'?TL[i].inc:0),0)*2**(physWash(TW.owned)+megaWash(TW.owned))*allMult()+(TW.owned.reduce((s,i)=>s+(TL[i]?.k==='fdrop'?TL[i].inc:0),0)+extraInc())*2**megaWash(TW.owned)*allMult()
const income=()=>floorInc()+dropInc()
const topFloor=o=>Math.max(0,...o.map(i=>TL[i]?.k==='floor'?TL[i].n:0)),hasRoof=o=>o.includes(CROWN-3),roofY=o=>(topFloor(o)+1)*TFH+.4
const levelY=(L,o)=>L==='g'?0:L==='roof'?roofY(o):L==='top'?(hasRoof(o)?roofY(o):topFloor(o)>0?topFloor(o)*TFH+.4:0):L>0?L*TFH+.4:0
// ---- where things are on a plate ----
const myPlot=()=>TW.plot!=null?PLOTS[TW.plot]:null,W=(pl,lx,lz)=>[pl.x+lx,pl.z+lz],TOW=0,BELT=-7,HX=16,HZ=12,ELX=13,ELZ=8
const dropX=n=>-12+n*2.7,washX=n=>6.5+n*2,BANKX=13.2,TURRETS=[[-14.5,-3],[-14.5,8],[4,-3.6],[-4,-3.6]]
const SN=15,laneX=k=>k%2?11.7:14.5,laneZ=k=>k%2?[-4,10]:[10,-4],HOLE=[-4.6,10.6]
const flightBase=k=>k===0?0:k*TFH+.4
function flights(o){let f=[],top=topFloor(o);for(let i of o){let t=TL[i];if(t?.k==='floor'&&t.n>0)f.push([t.n-1,t.n*TFH+.4])}if(hasRoof(o))f.push([top,roofY(o)]);return f}
const inHole=(lx,lz,k)=>Math.abs(lx-laneX(k))<1.35&&lz>HOLE[0]&&lz<HOLE[1]
const TOOLCOL=['#9ca3af','#60a5fa','#34d399','#fbbf24','#f472b6','#7dd3fc','#ff6b6b']
let tw={ko:0,koAt:null,steal:0,zapT:0,popping:[],root:null,mine:null,theirs:null,pads:[],plaza:[],blocks:[],bunnies:[],shots:[],balls:[],elev:null,hook:null,tick:0,save:0,rotor:[],fire:0,swing:0,cool:0,toolObj:null,friend:null,key:'',turretT:0,send:0,board:null,wheel:null,spinning:0}
// ---- helpers ----
function twLabel(text,y,parent,w=4.2,bg='#24233c'){let a=document.createElement('canvas');a.width=512;a.height=128;let sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(a),depthWrite:false}));sp.material.map.colorSpace=T.SRGBColorSpace;sp.userData.draw=t=>{let c=a.getContext('2d');c.clearRect(0,0,512,128);c.fillStyle=bg;c.beginPath();c.roundRect(4,4,504,120,40);c.fill();c.fillStyle='white';c.textAlign='center';c.font='900 '+Math.min(56,Math.floor(900/Math.max(8,t.length)))+'px sans-serif';c.fillText(t,256,84);sp.material.map.needsUpdate=true};sp.userData.draw(text);sp.scale.set(w,w*.25,1);sp.position.y=y;parent.add(sp);return sp}
const keepIt=o=>{o.userData.keep=true;return o}
const twGlass=(o,op=.28)=>{o.material.transparent=true;o.material.opacity=op;o.material.depthWrite=false;return keepIt(o)}
// ---- the static world over there ----
parks.tower=g=>{block(0,-.3,0,240,.6,130,'#8bd36f',g);block(0,.02,52,14,.03,26,'#d9d4e3',g);block(0,.02,0,236,.03,8,'#d9d4e3',g)
for(let p of PLOTS){let x=p.x,z=p.z-TWZ;block(x,.01,z,38,.02,38,'#b7e59c',g);for(let zz of [-19,19])block(x,.06,z+zz,38,.1,.4,'#fff6c9',g);for(let xx of [-19,19])block(x+xx,.06,z,.4,.1,38,'#fff6c9',g)}
let cols=['#7aa5d8','#93b7e0','#a6c4ea','#8eb0d8','#b5cdee'];for(let i=0;i<40;i++){let x=-130+i%20*13.7,z=i<20?-72:-84,h=20+((i*37)%6)*10;block(x,h/2,z,9,h,9,cols[i%5],g);for(let y=3;y<h-2;y+=3)block(x,y,z+4.55,7,1,.05,'#e8f4ff',g)}
for(let j of [-1,1])for(let i=0;i<5;i++){let z=-50+i*26,h=30+i*7;block(j*132,h/2,z,10,h,12,cols[i%5],g)}
for(let i=0;i<16;i++){let x=-112+i*15;if(Math.abs(x)<9)continue;tube(g,x,1.4,45,.18,2.8,'#4b5563');egg(g,x,3.1,45,.4,.4,.4,'#fff3a8')}
// secret code signs, hidden around the world
for(let [t,x,y,z] of [['TOWER',114,1.3,-46],['BUNNY',-114,1.3,0],['BILLION',0,78,0]])sign('CODE: '+t,y,group(x,0,z,g))}
// ---- floors ----
let palNow=0
function floorShell(g,k){let t=typeOf(k),[name,c1,c2,emo]=FT[t],y=k*TFH,P=PALS[palNow]||PALS[0],trim=P[3]==='rainbow'?['#ef4444','#f59e0b','#facc15','#22c55e','#3b82f6','#a855f7'][k%6]:P[3]||c2
if(k>0)holeSlab(g,y,laneX(k-1),trim,c1);else block(0,.08,0,HX*2-.4,.04,HZ*2-.4,c1,g)
for(let x of [-1,0,1])for(let z of [-1,1])block(x*(HX-.3),y+TFH/2,z*(HZ-.3),.6,TFH,.6,P[1],g);for(let x of [-1,1])block(x*(HX-.3),y+TFH/2,0,.6,TFH,.6,P[1],g)
for(let z of [-1,1])block(0,y+TFH-.25,z*(HZ-.25),HX*2,.5,.5,trim,g);for(let x of [-1,1])block(x*(HX-.25),y+TFH-.25,0,.5,.5,HZ*2,trim,g)
let pane=(x,z,w,ry)=>{let o=twGlass(block(x,y+TFH/2,z,w,TFH-.9,.12,P[2],g),.24);o.rotation.y=ry}
pane(0,-HZ+.1,HX*2-.6,0);pane(-HX+.1,0,HZ*2-.6,PI/2);pane(HX-.1,0,HZ*2-.6,PI/2)
if(k===0){pane(-9.2,HZ-.1,13.4,0);pane(9.2,HZ-.1,13.4,0);block(0,y+TFH-.55,HZ-.1,4.8,.6,.2,trim,g)}else pane(0,HZ-.1,HX*2-.6,0)
keepIt(twLabel(emo+' '+name+(k?' • floor '+(k+1):''),y+TFH-1.3,group(-8,0,HZ+.4,g),3.6,trim))}
function holeSlab(g,y,lx,c,c1){let x0=lx-1.35,x1=lx+1.35,[z0,z1]=HOLE,S=(a,b,c0,d,col,yy,h)=>{if(b-a>.01&&d-c0>.01)block((a+b)/2,yy,(c0+d)/2,b-a,h,d-c0,col,g)}
for(let [col,yy,h,m] of [[c,y+.2,.4,0],[c1,y+.42,.04,.2]]){S(-HX+m,x0,-HZ+m,HZ-m,col,yy,h);S(x1,HX-m,-HZ+m,HZ-m,col,yy,h);S(x0,x1,-HZ+m,z0,col,yy,h);S(x0,x1,z1,HZ-m,col,yy,h)}}
function stairs(g,k,yt){let yb=flightBase(k),[zs,ze]=laneZ(k),x=laneX(k),q=group(0,0,0,g);for(let i=0;i<SN;i++){let yi=yb+(i+1)*(yt-yb)/SN,z=zs+(ze-zs)*(i+.5)/SN,h=Math.max(.1,yi-yb);block(x,yb+h/2,z,2.5,h,Math.abs(ze-zs)/SN+.02,i%2?'#e2e8f0':'#cbd5e1',q);block(x,yi-.02,z,2.55,.05,Math.abs(ze-zs)/SN,'#f59e0b',q)}
for(let j of [-1,1])strand(q,[[x+j*1.3,yb+1,zs],[x+j*1.3,yt+1,ze]],.05,'#64748b');q.userData.fl=k;fuse(q);return q}
function furnish2(g,t,j,y){y+=y?.45:.1
const chair=(x,z,c)=>{block(x,y+.45,z,.6,.12,.6,c,g);block(x,y+.2,z,.1,.4,.1,'#555',g)},plant=(x,z)=>{tube(g,x,y+.35,z,.45,.7,'#b45309');egg(g,x,y+1.3,z,.7,.9,.7,'#22a35a')},lit=(o,c,n=.6)=>keepIt(glow(o,c,n))
const F={
'0,0':()=>{block(-11,y+.55,9.5,5,1.1,1.2,'#7c4a2d',g);block(-11,y+1.12,9.5,5.2,.08,1.4,'#f5deb3',g);block(0,y+.02,8.5,2.6,.03,7,'#d7263d',g);plant(-14.6,10.6);plant(-14.6,-10.6);plant(14.6,-10.6);keepIt(twLabel('💰 Welcome!',2.6,group(-11,0,9.5,g),2.4,'#c9a86a'))},
'0,1':()=>{tube(g,7,y+.3,9,1.7,.6,'#e5e7eb');lit(tube(g,7,y+.62,9,1.5,.06,'#7dd3fc'),'#38bdf8',.5);tube(g,7,y+1.2,9,.25,1.6,'#e5e7eb');lit(egg(g,7,y+2.1,9,.5,.35,.5,'#bae6fd'),'#7dd3fc')},
'1,0':()=>{for(let [x,z] of [[-4,-4],[0,-4],[-4,0],[0,0]]){tube(g,x,y+.75,z,.8,.08,'#fff7ed');tube(g,x,y+.38,z,.08,.75,'#6b4226');chair(x-1.1,z,'#e07a3f');chair(x+1.1,z,'#e07a3f')}},
'1,1':()=>{block(4.5,y+.55,-3,1.2,1.1,7,'#6b4226',g);block(4.5,y+1.12,-3,1.4,.08,7.2,'#fde68a',g);block(4.5,y+1.55,-5,.8,.8,.7,'#9ca3af',g);for(let i=0;i<4;i++)egg(g,4.5,y+1.28,-2+i*.8,.15,.17,.15,'#ffffff');for(let i=0;i<6;i++)block(4.5,y+3.9,-6+i*1.2,1.8,.12,1.2,i%2?'#ffffff':'#e07a3f',g)},
'2,0':()=>{for(let i=0;i<6;i++){let x=-4.5+(i%3)*4,z=-4+Math.floor(i/3)*4.5;block(x,y+.7,z,2.6,.1,1.3,'#f8fafc',g);block(x,y+.35,z,.1,.7,1.2,'#94a3b8',g);lit(block(x,y+1.25,z-.4,1,.65,.06,'#60a5fa',g),'#3b82f6',.5);chair(x,z+1,'#1f2937')}},
'2,1':()=>{block(4,y+.75,-6,4,.12,2.4,'#7c4a2d',g);for(let i=0;i<3;i++){chair(2.6+i*1.4,-7.4,'#3aa0c8');chair(2.6+i*1.4,-4.6,'#3aa0c8')}plant(-6.5,2)},
'3,0':()=>{for(let i=0;i<4;i++){let x=-5+i*3.2;block(x,y+.3,-4.5,2.2,.6,3.4,'#8b5e3c',g);block(x,y+.68,-4.5,2.1,.2,3.3,'#ffffff',g);block(x,y+.82,-5.7,1.6,.22,.7,'#f9fafb',g);block(x,y+.8,-3.8,2.15,.06,1.9,['#d6528f','#60a5fa','#f59e0b','#34d399'][i],g)}},
'3,1':()=>{for(let i=0;i<4;i++){let x=-6.4+i*3.2;block(x,y+.4,-1.8,.7,.8,.7,'#6b4226',g);lit(egg(g,x,y+1.15,-1.8,.25,.3,.25,'#fff7cc'),'#fde68a',.8)}},
'4,0':()=>{block(-1,y+.02,-2,10,.08,7,'#e0f2fe',g);lit(block(-1,y+.06,-2,9,.06,6,'#38bdf8',g),'#0ea5e9',.45);egg(g,-3,y+.2,-2,.6,.2,.6,'#fde047')},
'4,1':()=>{for(let i=0;i<3;i++){block(-5+i*3,y+.35,2.6,1,.3,2,'#ffffff',g);tube(g,-3.5+i*3,y+1.3,2.6,.05,2.6,'#64748b');mesh(new T.ConeGeometry(1.2,.6,8),['#f43f5e','#facc15','#22d3ee'][i],-3.5+i*3,y+2.7,2.6,g)}},
'5,0':()=>{tube(g,-2,y+.4,-3,2,.8,'#f5f5f4');lit(tube(g,-2,y+.82,-3,1.8,.06,'#5eead4'),'#2dd4bf',.5)},
'5,1':()=>{for(let i=0;i<4;i++)block(4,y+.12+i*.22,-5,1.6,.2,.9,['#f9a8d4','#c4b5fd','#ffffff','#a7f3d0'][i],g);plant(6,1);plant(-6.5,1)},
'6,0':()=>{block(-3,y+.02,-2,8,.04,6,'#7f1d1d',g);block(-3,y+.4,-4.6,6,.8,1.2,'#4c1d95',g);block(-5.6,y+.4,-2.4,1.2,.8,3.2,'#4c1d95',g);block(4,y+.55,-5,2.6,1.1,1.6,'#111827',g);block(4,y+1.12,-4.2,2.4,.08,.3,'#ffffff',g);lit(egg(g,-1,y+4.6,-1,.6,.5,.6,'#fef3c7'),'#fbbf24',.9)},
'6,1':()=>{tube(g,3,y+.35,0,1.6,.7,GOLD);lit(tube(g,3,y+.72,0,1.4,.06,'#fde68a'),'#f59e0b');giantSock(g,3,0,.55,GOLD,'#fff3a8','stars').position.y=y+.7},
'7,0':()=>{for(let i=0;i<5;i++){let x=-6+i*2.6;block(x,y+1,-6.5,1.6,2,1.2,['#7c3aed','#db2777','#2563eb','#16a34a','#ea580c'][i],g);lit(block(x,y+1.4,-5.88,1.2,.8,.04,'#22d3ee',g),'#22d3ee',.9)}},
'7,1':()=>{block(3,y+.6,-1,2,1.2,2,'#f43f5e',g);twGlass(block(3,y+2,-1,1.9,1.6,1.9,'#e0f2fe',g),.3);for(let i=0;i<6;i++)egg(g,2.5+(i%3)*.4,y+1.35,-1.4+Math.floor(i/3)*.6,.18,.18,.18,['#facc15','#a78bfa','#34d399'][i%3])},
'8,0':()=>{for(let r=0;r<2;r++){block(-3,y+.3,-6+r*3,9,.6,1.4,'#78350f',g);for(let i=0;i<8;i++)egg(g,-7+i*1.15,y+.8,-6+r*3,.25,.25,.25,['#f43f5e','#facc15','#a855f7','#fb923c'][i%4])}},
'8,1':()=>{tube(g,3,y+1.5,0,.35,3,'#78350f');egg(g,3,y+4,0,2,1.6,2,'#16a34a');block(-3,y+.45,1.5,3,.15,.9,'#a16207',g)},
'9,0':()=>{for(let i=0;i<3;i++){let x=-5+i*3.2;block(x,y+.25,-5,1.3,.5,3,'#1f2937',g);block(x,y+1.3,-6.3,1.2,.1,.4,'#94a3b8',g);lit(block(x,y+1.5,-6.4,.7,.4,.05,'#22c55e',g),'#22c55e',.7)}},
'9,1':()=>{block(3,y+.9,-2,4,.1,.5,'#6b7280',g);for(let j of [-1,1])tube(g,3+j*1.6,y+.9,-2,.45,.35,'#111827').rotation.z=PI/2;for(let i=0;i<4;i++)egg(g,0+i*.9,y+.35,1.5,.3,.3,.3,'#ef4444')},
'10,0':()=>{twGlass(block(-2,y+2,-6.5,10,3.6,1.6,'#67e8f9',g),.45);for(let i=0;i<8;i++)egg(g,-6+i*1.2,y+1.2+(i%3)*.8,-6.5,.25,.15,.08,['#f97316','#facc15','#ec4899','#22d3ee'][i%4])},
'10,1':()=>{twGlass(tube(g,3,y+1.8,0,1.3,3.4,'#a5f3fc'),.35);for(let i=0;i<4;i++)lit(egg(g,2.6+(i%2)*.8,y+1.2+i*.6,0,.25,.2,.25,'#f0abfc'),'#e879f9',.9)},
'11,0':()=>{lit(block(-1,y+2.6,-7.6,12,4,.1,'#f8fafc',g),'#93c5fd',.9)},
'11,1':()=>{for(let r=0;r<3;r++)for(let i=0;i<6;i++){let x=-6+i*2,z=-4+r*2.2;block(x,y+.4,z,1.4,.8,1,'#be123c',g);block(x,y+1,z+.45,1.4,.9,.15,'#be123c',g)}},
'12,0':()=>{block(-3,y+.6,-5.5,8,1.2,1,'#312e81',g);lit(block(-3,y+1.22,-5.5,8.2,.06,1.2,'#a5b4fc',g),'#818cf8');for(let i=0;i<5;i++)tube(g,-6+i*1.6,y+.4,-4.3,.3,.8,'#c7d2fe')},
'12,1':()=>{for(let i=0;i<6;i++)lit(egg(g,-5+i*2,y+4.2,-1,.3,.4,.3,['#fde047','#f9a8d4','#a5f3fc'][i%3]),'#fde047',1)},
'13,0':()=>{for(let i=0;i<3;i++){block(-5+i*4,y+.5,-5,1.4,1,1.4,'#f8fafc',g);giantSock(g,-5+i*4,-5,.35,['#ef4444','#3b82f6','#22c55e'][i],'#ffffff',['stripes','dots','stars'][i]).position.y=y+1}},
'13,1':()=>{for(let i=0;i<5;i++)tube(g,-6+i*3,y+.5,-2.5,.08,1,GOLD);strand(g,[[-6,y+.9,-2.5],[-4.5,y+.6,-2.5],[-3,y+.9,-2.5],[-1.5,y+.6,-2.5],[0,y+.9,-2.5],[1.5,y+.6,-2.5],[3,y+.9,-2.5],[4.5,y+.6,-2.5],[6,y+.9,-2.5]],.06,'#b91c1c')},
'14,0':()=>{block(-3,y+.6,-6,9,1.2,1.2,'#f9a8d4',g);for(let i=0;i<6;i++)twGlass(tube(g,-6.5+i*1.4,y+1.7,-6,.45,1,'#fdf2f8'),.5)},
'14,1':()=>{for(let i=0;i<3;i++){tube(g,-1+i*2.5,y+1.4,0,.08,2.8,'#ffffff');tube(g,-1+i*2.5,y+3,0,.9,.2,['#f472b6','#a78bfa','#34d399'][i]).rotation.x=PI/2}},
'15,0':()=>{block(-2,y+.06,-2,2,.1,11,'#fcd34d',g);for(let i=0;i<6;i++)egg(g,-2.4+(i%3)*.4,y+.45,-7+Math.floor(i/3)*.5,.12,.35,.12,'#ffffff')},
'15,1':()=>{block(4,y+.5,-3,1,1,4,'#374151',g);for(let i=0;i<5;i++)egg(g,4,y+1.25,-4.6+i*.8,.32,.32,.32,['#ef4444','#2563eb','#16a34a','#a855f7','#f59e0b'][i])},
'16,0':()=>{for(let i=0;i<4;i++){block(-6+i*3.6,y+1.6,-7.3,3,3.2,.8,'#7c4a2d',g);for(let s=0;s<3;s++)for(let b=0;b<6;b++)block(-7.2+i*3.6+b*.45,y+.8+s*1,-6.85,.35,.7,.1,['#ef4444','#3b82f6','#facc15','#22c55e'][(b+s)%4],g)}},
'16,1':()=>{block(2,y+.4,0,1.4,.8,1.4,'#b45309',g);block(2,y+1,-.6,1.4,.9,.2,'#b45309',g);tube(g,3.5,y+1,0,.05,2,'#374151');lit(mesh(new T.ConeGeometry(.5,.5,12,1,true),'#fde68a',3.5,y+2,0,g),'#fde68a',.8)},
'17,0':()=>{for(let i=0;i<5;i++)for(let j=0;j<4;j++){let c=['#f43f5e','#22d3ee','#a3e635','#facc15','#c084fc'][(i+j)%5];lit(block(-4+i*2,y+.04,-6+j*2,1.9,.06,1.9,c,g),c,.7)}},
'17,1':()=>{tube(g,0,y+4.6,-1,.04,1,'#9ca3af');let b=egg(g,0,y+4,-1,.7,.7,.7,'#e5e7eb');b.material.metalness=.9;b.material.roughness=.2;keepIt(b)}}
F[t+','+j]?.()}
// ---- one purchase becomes a piece ----
function buildPiece(g,i){let t=TL[i],q=group(0,0,0,g),z=BELT-TOW
if(t.k==='drop'){let n=t.n,x=dropX(n),c=TOOLCOL[n];block(x,1.6,z-1.4,.35,3.2,.35,'#6b7280',q);block(x,3.1,z-.7,.3,.3,1.6,'#6b7280',q);block(x,2.7,z,1.4,1,1.4,c,q);mesh(new T.ConeGeometry(.6,.7,4),c,x,1.9,z,q).rotation.set(PI,PI/4,0);keepIt(twLabel(['Dropper','#2','#3','Gold','Pink','Diamond','Rainbow'][n],3.9,group(x,0,z,q),1.8,c))}
if(t.k==='wash'){let x=washX(t.n),c=['#7dd3fc','#f9a8d4','#c4b5fd'][t.n];for(let j of [-1,1])block(x,1.2,z+j*.95,.4,2.4,.3,c,q);keepIt(glow(block(x,2.45,z,.5,.3,2.3,c,q),c,.6));keepIt(glow(egg(q,x,1.6,z,.3,.3,.3,'#ffffff'),c,.8))}
if(t.k==='fdrop'){let y=t.n*TFH+.45,c=TOOLCOL[t.n%7];block(-8.5,y+.35,-9.5,10,.3,1.6,'#374151',q);for(let j of [-1,1])block(-8.5,y+.62,-9.5+j*.85,10,.25,.1,'#facc15',q);block(-12,y+1.6,-10.9,.35,3.2,.35,'#6b7280',q);block(-12,y+3.1,-10.2,.3,.3,1.6,'#6b7280',q);block(-12,y+2.7,-9.5,1.4,1,1.4,c,q);mesh(new T.ConeGeometry(.6,.7,4),c,-12,y+1.9,-9.5,q).rotation.set(PI,PI/4,0);twGlass(tube(q,-3,(y+1.2)/2,-9.5,.7,y+1.2,'#86efac'),.35);keepIt(glow(hoop(q,-3,y+1.2,-9.5,.72,.08,'#22c55e'),'#22c55e',.8)).rotation.x=PI/2;keepIt(twLabel('💵 Cash chute → Sock Bank',y+2.6,group(-3,0,-9.5,q),3,'#15803d'))}
if(t.k==='mega'){let a=t.n*1.1;keepIt(glow(egg(q,BANKX+Math.cos(a)*1.6,2.9+(t.n%3)*.4,z+Math.sin(a)*1.6,.22,.22,.22,'#fde047'),'#facc15',1))}
if(t.k==='turret'){let [x,zz]=TURRETS[t.n];zz-=TOW;tube(q,x,.5,zz,.9,1,'#475569');tube(q,x,1.1,zz,.6,.3,'#334155');q.userData.turret=[x,zz]}
if(t.k==='floor'){if(t.n){floorShell(q,t.n);stairs(g,t.n-1,t.n*TFH+.4)}else{keepIt(twLabel('💰 BILLIONAIRE TOWER',7.3,group(0,0,HZ+.6,q),7,'#d97706'));for(let i=0;i<11;i++){let a=i/10;keepIt(glow(egg(q,-2.8+a*5.6,6.6+Math.sin(a*PI)*.5,HZ+.3,.14,.14,.14,'#fde047'),'#facc15',1))}for(let j of [-1,1])keepIt(glow(block(j*2.6,3,HZ+.25,.25,6,.25,'#fde047',q),'#facc15',.8));block(0,.03,HZ+3,2.6,.04,6,'#d7263d',q)}}
if(t.k==='fx'){if(t.floor){let sg=group(0,0,0,q);sg.scale.set(1.6,1,1.3);furnish2(sg,typeOf(t.floor),t.n,t.floor*TFH)}else furnish2(q,0,t.n,0)}
if(t.k==='roof'){holeSlab(q,0,laneX(topFloor(ownedNow)),'#475569','#64748b');keepIt(glow(hoop(q,0,.43,0,3.2,.12,'#fde047'),'#facc15',.6)).rotation.x=PI/2;block(-1.1,.43,0,.4,.02,3,'#ffffff',q);block(1.1,.43,0,.4,.02,3,'#ffffff',q);block(0,.43,0,1.8,.02,.4,'#ffffff',q);for(let z of [-1,1])block(0,.9,z*(HZ-.1),HX*2,1,.12,'#e2e8f0',q);for(let x of [-1,1])block(x*(HX-.1),.9,0,.12,1,HZ*2,'#e2e8f0',q)}
if(t.k==='heli'){let h=group(0,.4,0,q);egg(h,0,1,0,1.1,.9,1.6,'#ef4444');keepIt(twGlass(egg(h,0,1.15,.9,.8,.6,.8,'#bfe8ff'),.6));tube(h,0,1.1,-2.2,.18,2.6,'#ef4444').rotation.x=PI/2;for(let j of [-1,1])block(j*.8,.1,0,.12,.12,2.6,'#374151',h);tube(h,0,1.9,0,.1,.3,'#374151');q.userData.heli=1}
if(t.k==='spire'){tube(q,-10,1,-7,1.6,1.2,'#cbd5e1');tube(q,-10,8.4,-7,.15,14,'#e2e8f0',.6);keepIt(glow(egg(q,-10,15.7,-7,.4,.4,.4,'#fef08a'),'#fde047',1))}
if(t.k==='crown'){let c=group(-10,16.4,-7,q);c.scale.setScalar(1.6);lathe(c,0,0,0,[[.9,0],[1,.8]],GOLD);for(let j=0;j<7;j++){let a=j*PI*2/7;mesh(new T.ConeGeometry(.22,.6,5),GOLD,Math.sin(a)*.95,1,Math.cos(a)*.95,c);keepIt(glow(egg(c,Math.sin(a)*1.0,.4,Math.cos(a)*1.0,.12,.12,.12,['#ef4444','#3b82f6','#22c55e'][j%3]),'#ffffff',.3))}}
q.userData.fl=t.k==='floor'||t.k==='fdrop'?t.n:t.k==='fx'?t.floor:0;fuse(q)
if(q.userData.heli){let r=group(0,2.8,0,q);r.userData.rotor=1;block(0,0,0,5.5,.06,.3,'#1f2937',r);block(0,0,0,.3,.06,5.5,'#1f2937',r);}
if(q.userData.turret){let [x,zz]=q.userData.turret,h=group(x,1.5,zz,q);egg(h,0,0,0,.55,.45,.55,'#ef4444');tube(h,0,0,-.7,.14,1,'#1f2937').rotation.x=PI/2;keepIt(glow(egg(h,.25,.2,-.45,.08,.08,.08,'#fde047'),'#fde047',1));h.userData.head=1}
return q}
function drawTower(pl,owned,name,mine,pal=0){palNow=pal;let g=group(pl.x,0,pl.z+TOW,tw.root),z=BELT-TOW
block(0,.03,0,HX*2+1,.06,HZ*2+1,'#cbd5e1',g)
block(.5,.35,z,28,.3,1.6,'#374151',g);for(let x=-13;x<14;x+=1.2)block(x,.52,z,.12,.04,1.5,'#6b7280',g);for(let j of [-1,1])block(.5,.62,z+j*.85,28,.25,.1,'#facc15',g)
block(BANKX,1,z,2.2,2,2.6,'#16a34a',g);block(BANKX,2.05,z,2.4,.15,2.8,'#facc15',g);keepIt(glow(block(BANKX-1.11,.9,z,.05,.8,1.4,'#111827',g),'#22c55e',.4));keepIt(twLabel('🏦 SOCK BANK',3,group(BANKX,0,z,g),2.6,'#16a34a'))
keepIt(twLabel(name+' Tower • Plate '+pl.n,1.6,group(0,0,HZ+4.5,g),5.2,mine?'#d97706':'#6d28d9'))
fuse(g)
let parts=group(0,0,0,g),top=group(0,0,0,g),gs=group(0,0,0,parts);floorShell(gs,0);gs.userData.fl=0;fuse(gs);g.userData={pl,parts,top,owned:[...owned],pal,rs:null};for(let i of owned)if(TL[i]&&!['roof','heli','spire','crown'].includes(TL[i].k))addPiece(g,i)
rebuildTop(g);return g}
function rebuildTop(g){let u=g.userData,o=u.owned;for(let c of [...u.top.children]){u.top.remove(c);clearModel(c)}if(u.rs){u.parts.remove(u.rs);clearModel(u.rs);u.rs=null}
u.top.position.y=roofY(o)-.4;for(let i of o)if(['roof','heli','spire','crown'].includes(TL[i]?.k))addPiece(g,i);if(hasRoof(o)){palNow=u.pal||0;u.rs=stairs(u.parts,topFloor(o),roofY(o))}}
let ownedNow=[]
function addPiece(g,i){palNow=g.userData.pal||0;ownedNow=g.userData.owned;return buildPiece(['roof','heli','spire','crown'].includes(TL[i].k)?g.userData.top:g.userData.parts,i)}
function emptyPlate(pl,claimable){let g=group(pl.x,0,pl.z+TOW,tw.root);block(0,.03,0,HX*2+1,.06,HZ*2+1,'#cbd5e1',g);keepIt(twLabel(claimable?'🏗️ Plate '+pl.n+' is free!':'Plate '+pl.n,1.6,group(0,0,HZ+4.5,g),4.4,'#475569'));fuse(g);return g}
// ---- pads ----
function padAt(pl,lx,lz,y,col,text,dark){let [x,z]=W(pl,lx,lz),g=group(x,y,z,tw.root);keepIt(glow(block(0,.12,0,2.4,.24,2.4,col,g),col,.55));block(0,.03,0,2.8,.06,2.8,'#1f2937',g);let l=twLabel(text,2.1,g,3.6,dark);return {g,x,z,y,l,wait:0}}
const GSLOTS=[[-12,0],[-6,0],[0,0]],LSLOTS=[[-10,8],[-6,8],[-2,8]]
function reachable(t,o){if(t.k==='fdrop')return o.includes(twIdx('floor',t.n));if(t.k==='fx')return t.floor===0?o.includes(twIdx('floor',0)):o.includes(twIdx('floor',t.floor));if(t.loc==='roof')return hasRoof(o);return true}
function nextItems(){let out=[],o=[...TW.owned];for(let i=0;out.length<3;i++){ensure(i+2);if(twHas(i))continue;if(!reachable(TL[i],o))break;out.push(i);o.push(i)}return out}
function nextGear(){return TGEAR.find(t=>!TW.gear.includes(t[0])&&TW.owned.length>t[3])}
function clearPads(){for(let p of tw.pads){tw.root.remove(p.g);clearModel(p.g)}tw.pads=[];tw.cpad=null}
function drawPads(){clearPads();let pl=myPlot()
if(!pl){for(let p of PLOTS)if(p.n-1!==tw.friend?.plot){let q=padAt(p,0,HZ+2.5,0,'#f59e0b','🏗️ Claim plate '+p.n,'#b45309');q.claim=p.n-1;tw.pads.push(q)}return}
let used={};nextItems().forEach(i=>{let t=TL[i],L=t.loc,y=levelY(L,TW.owned),key=L==='g'?'g':y,s=(used[key]=(used[key]||0)+1)-1,[lx,lz]=(L==='g'?GSLOTS:LSLOTS)[Math.min(2,s)],p=padAt(pl,lx,lz,y,'#22c55e',t.name+' • '+(t.cost?fmt(priceOf(i)):'FREE')+(t.inc&&!(t.k==='fx'&&t.n===1)?' • +'+fmt(t.inc*allMult())+'/s':''),'#15803d');p.item=i;p.where=y<1?(L==='g'?'':'in the lobby'):hasRoof(TW.owned)&&Math.abs(y-roofY(TW.owned))<.5?'on the roof':'on floor '+(Math.round((y-.4)/TFH)+1);tw.pads.push(p)})
let gq=nextGear();if(gq){let p=padAt(pl,6,0,0,'#3b82f6','FREE '+gq[1]+' '+gq[2],'#1e3a8a');p.gear=gq;tw.pads.push(p)}
if(TW.owned.includes(CROWN)){let p=padAt(pl,-12,4.5,0,'#a855f7','♻️ Rebirth → ×'+(TW.reb+2)+' money','#6b21a8');p.reb=1;tw.pads.push(p)}
let pp=padAt(pl,-6,4.5,0,'#e879f9','🎨 Paint my tower','#a21caf');pp.paint=1;tw.pads.push(pp)
laserPad();stationPads(pl);xdPads(pl);let c=padAt(pl,9.6,BELT+3.4,0,'#facc15','💰 Collect '+fmt(TW.bank),'#a16207');c.collect=1;tw.pads.push(c);tw.cpad=c}
const upstairs=()=>tw.pads.find(p=>p.item!=null&&p.y>1)
// ---- build everything ----
function wakeTower(){if(!townRoot)return;if(tw.root&&tw.root.parent===townRoot&&tw.key===twKey())return
if(tw.root){killBlocks();townRoot.remove(tw.root);clearModel(tw.root)}Object.assign(tw,{rotor:[],popping:[],blocks:[],bunnies:[],shots:[],balls:[],pads:[],plaza:[],mine:null,theirs:null,hook:null})
tw.root=group(0,0,0,townRoot);fixPlot();tw.key=twKey()
let f=typeof NET!=='undefined'&&NET.friend,me=youName()!=='friend'?youName():meAcct?.().name,mp=myPlot()
for(let pl of PLOTS){let i=pl.n-1;if(i===TW.plot){tw.mine=drawTower(pl,TW.owned,me?me+'’s':'Your',true,TW.pal);xdDraw(tw.mine,TW.fd)}else if(f&&tw.friend&&i===tw.friend.plot){tw.theirs=drawTower(pl,tw.friend.owned||[],f.name+'’s',false,tw.friend.pal||0);xdDraw(tw.theirs,tw.friend.fd)}else emptyPlate(pl,TW.plot==null)}
tw.cab=null;tw.elev=null
tw.lzMine=mp?laserModel(mp):null;tw.lzTheirs=tw.friend?.plot!=null&&tw.friend.plot!==TW.plot?laserModel(PLOTS[tw.friend.plot]):null;tw.ko=0;buildPlaza();buildVault();if(tw.boss){tw.boss.g=null;if(tw.boss.alive)bossShow()}lobbyWalls();drawPads();towerHud(true);towerSend(true)}
const twKey=()=>[TW.plot,TW.pal,typeof NET!=='undefined'&&NET.friend?NET.friend.name:'',tw.friend?.plot,tw.friend?.pal,(tw.friend?.owned||[]).length].join('|')
function fixPlot(){if(TW.plot!=null&&tw.friend&&tw.friend.plot===TW.plot&&!(typeof NET!=='undefined'&&NET.host)){let taken=tw.friend.plot,free=PLOTS.map(p=>p.n-1).find(i=>i!==taken);TW.plot=free;twSave();setTimeout(()=>say('🏗️ '+(NET.friend?.name||'Your friend')+' already had plate '+(taken+1)+', so your tower moved to plate '+(free+1),4),300)}}
function lobbyWalls(){for(let i=solids.length-1;i>=0;i--)if(solids[i].tw)solids.splice(i,1);let add=(pl,o)=>{if(!pl)return;let x=pl.x,z=pl.z+TOW,h=5.6,S=(x0,x1,z0,z1)=>solids.push({x0,x1,z0,z1,h,tw:1});S(x-HX,x+HX,z-HZ-.2,z-HZ+.2);S(x-HX-.2,x-HX+.2,z-HZ,z+HZ);S(x+HX-.2,x+HX+.2,z-HZ,z+HZ);S(x-HX,x-2.4,z+HZ-.2,z+HZ+.2);S(x+2.4,x+HX,z+HZ-.2,z+HZ+.2)}
add(myPlot(),TW.owned);if(tw.friend?.plot!=null)add(PLOTS[tw.friend.plot],tw.friend.owned||[])}
// ---- plaza: leaderboard, daily spin, secret codes ----
function buildPlaza(){let [bx,bz]=BOARD,g=group(bx,0,bz,tw.root);for(let j of [-1,1])block(j*3.4,2.5,0,.3,5,.3,'#334155',g);block(0,4.6,-.05,7.3,5.5,.3,'#1e293b',g);let a=document.createElement('canvas');a.width=512;a.height=384;let m=new T.Mesh(new T.PlaneGeometry(7,5.25),new T.MeshBasicMaterial({map:new T.CanvasTexture(a)}));m.material.map.colorSpace=T.SRGBColorSpace;m.position.set(0,4.6,.12);g.add(m);sign('CODE: SOCKS',4.6,group(0,0,-.7,g));tw.board={a,m};drawBoard()
let [sx,sz]=SPIN,w=group(sx,3.6,sz,tw.root);tw.wheel=w;let cols=['#ef4444','#f59e0b','#facc15','#22c55e','#3b82f6','#a855f7','#ec4899','#14b8a6'];for(let i=0;i<8;i++){let s=mesh(new T.CylinderGeometry(2.4,2.4,.3,16,1,false,i*PI/4,PI/4),cols[i],0,0,0,w);s.rotation.x=PI/2}tube(w,0,0,.2,.3,.5,'#ffffff').rotation.x=PI/2;let st=group(sx,0,sz,tw.root);block(0,1.6,-.4,.4,3.2,.4,'#64748b',st);mesh(new T.ConeGeometry(.35,.8,8),'#111827',0,6.3,.3,st).rotation.x=PI
let sp=padAt({x:sx,z:sz},0,3.4,0,'#f97316','🎡 Daily spin','#c2410c');sp.spin=1
let cp=padAt({x:CODES[0],z:CODES[1]},0,0,0,'#14b8a6','🔑 Secret codes','#0f766e');cp.codes=1;tw.plaza=[sp,cp]}
function drawBoard(){let b=tw.board;if(!b)return;let c=b.a.getContext('2d'),f=typeof NET!=='undefined'&&NET.friend,me=(youName()!=='friend'?youName():meAcct?.().name)||'You',rows=[[me,TW.cash,TW.owned.length]];if(f&&tw.friend)rows.push([f.name,tw.friend.cash||0,(tw.friend.owned||[]).length]);rows.sort((a,b)=>b[1]-a[1])
c.fillStyle='#0f172a';c.fillRect(0,0,512,384);c.fillStyle='#facc15';c.font='900 44px sans-serif';c.textAlign='center';c.fillText('🏆 RICHEST',256,60);rows.forEach((r,i)=>{c.font='800 34px sans-serif';c.fillStyle=i?'#e2e8f0':'#fde047';c.textAlign='left';c.fillText(['🥇','🥈'][i]+' '+String(r[0]).slice(0,10),28,140+i*90);c.textAlign='right';c.fillText(fmt(r[1]),490,140+i*90);c.font='600 20px sans-serif';c.fillStyle='#94a3b8';c.fillText(r[2]+' things built',490,168+i*90)});if(rows.length<2){c.fillStyle='#64748b';c.font='600 24px sans-serif';c.textAlign='center';c.fillText('Tap 👫 to race a friend!',256,310)}b.m.material.map.needsUpdate=true}
function dailySpin(){let day=new Date().toDateString();if(tw.spinning>0)return;if(TW.spin===day){say('🎡 You already spun today! Come back tomorrow.',2.5);return}TW.spin=day;twSave();tw.spinning=2.4;say('🎡 Spinning…',2.4)}
function spinPrize(){let inc=Math.max(1,income()),r=Math.random(),p
if(r<.35){p=Math.max(50,inc*300);TW.cash+=p;say('🎡 You won '+fmt(p)+'!',3.5)}else if(r<.6){p=Math.max(150,inc*900);TW.cash+=p;say('🎡 BIG WIN! '+fmt(p)+'!',3.5)}else if(r<.85){TW.boost=Math.max(Date.now(),TW.boost)+10*60e3;say('🎡 ⚡ ×2 money for 10 minutes!',3.5)}else{p=Math.max(500,inc*3600);TW.cash+=p;say('🎡 JACKPOT! '+fmt(p)+'!!',4)}floaty(SPIN[0],7,SPIN[1],'🎉',1,1.5);twSave()}
const CODEBOOK={SOCKS:['cash',600],TOWER:['cash',300],BUNNY:['cash',480],BILLION:['boost',15]}
function useCode(t){let k=String(t).trim().toUpperCase().replace(/[^A-Z]/g,''),c=CODEBOOK[k];if(!c)return say('🔑 That code doesn’t work. Keep looking!',2.5);if(TW.codes.includes(k))return say('🔑 You already used '+k+'!',2.5);TW.codes.push(k);if(c[0]==='cash'){let p=Math.max(100,income()*c[1]);TW.cash+=p;say('🔑 '+k+' worked! +'+fmt(p),3.5)}else{TW.boost=Math.max(Date.now(),TW.boost)+c[1]*60e3;say('🔑 '+k+' worked! ⚡ ×2 money for '+c[1]+' minutes',3.5)}twSave()}
function codeMenu(){menu('🔑 Secret codes','Codes are hidden around Billionaire Tower. Look everywhere — even way up high!',[['Close',()=>resume()]]);let f=typeForm(t=>{if(d.open)d.close();resume();useCode(t)},'Type a code…');f.id='talkform';f.querySelector('button').textContent='Use code';$('items').before(f)}
// ---- standing on floors ----
function towerYs(owned){let ys=[];for(let i of owned){let t=TL[i];if(t?.k==='floor'&&t.n>0)ys.push(t.n*TFH+.4)}if(hasRoof(owned))ys.push(roofY(owned));return ys}
function towerFloor(p){let y=0,look=(pl,o)=>{if(!pl)return;let x=pl.x,z=pl.z+TOW,lx=p.x-x,lz=p.z-z;if(Math.abs(lx)>HX+.2||Math.abs(lz)>HZ+.2)return;let top=topFloor(o)
for(let i of o){let t=TL[i];if(t?.k!=='floor'||t.n<1)continue;let h=t.n*TFH+.4;if(h>y&&p.y>=h-.45&&!inHole(lx,lz,t.n-1))y=h}
if(hasRoof(o)){let h=roofY(o);if(h>y&&p.y>=h-.45&&!inHole(lx,lz,top))y=h}
for(let [k,yt] of flights(o)){if(Math.abs(lx-laneX(k))>1.3)continue;let [zs,ze]=laneZ(k),u=(lz-zs)/(ze-zs);if(u<-.02||u>1.02)continue;let n=Math.min(SN-1,Math.max(0,Math.floor(u*SN))),yb=flightBase(k),h=yb+(n+1)*(yt-yb)/SN;if(h>y&&p.y>=h-.47)y=h}}
look(myPlot(),TW.owned);if(tw.friend?.plot!=null&&tw.friend.plot!==TW.plot)look(PLOTS[tw.friend.plot],tw.friend.owned||[])
return y}
function towerEdge(p){p.x=T.MathUtils.clamp(p.x,-118,118);p.z=T.MathUtils.clamp(p.z,TWZ-48,TWZ+70);let pl=myPlot();if(!pl||tw.hook)return;let x=pl.x,z=pl.z+TOW
if(p.y>=5&&Math.abs(p.x-x)<HX+1.2&&Math.abs(p.z-z)<HZ+1.2){p.x=T.MathUtils.clamp(p.x,x-HX+.45,x+HX-.45);p.z=T.MathUtils.clamp(p.z,z-HZ+.45,z+HZ-.45)}}
// ---- buying ----
function buyItem(i){let t=TL[i],cost=priceOf(i);if(TW.cash<cost){say('💵 You need '+fmt(cost-TW.cash)+' more for '+t.name,1.6);return false}
TW.cash-=cost;if(t.k==='fx'&&t.n===1&&POWERS[typeOf(t.floor)][3]==='tree')TW.tree[i]=Date.now();TW.owned.push(i);ensure(TW.owned.length+20);twSave();tw.mine.userData.owned.push(i);let g=addPiece(tw.mine,i);g.scale.setScalar(.01);g.userData.pop=0;tw.popping.push(g)
if(t.k==="floor"&&t.n>0&&hasRoof(TW.owned)||t.k==="roof")rebuildTop(tw.mine)
floaty(hero.position.x,hero.position.y+3.2,hero.position.z,'🏗️',.7,1.2)
if(t.k==='crown'){say('👑 YOU ARE A BILLIONAIRE! Keep building higher, or rebirth for ×'+(TW.reb+2)+' money!',6);tw.fire=8;if(life.started)remember?.('Became a billionaire in Billionaire Tower')}else say('🏗️ Built: '+t.name+'!',2)
towerSend();drawPads();let up=upstairs();if(up&&Math.abs(up.y-hero.position.y)>1){let h='⬆️ A green pad is waiting '+up.where+' — take the stairs!';setTimeout(()=>{if(inTower())say(h,3.5)},2100)}return true}
function takeGear(q){TW.gear.push(q[0]);TW.tool=q[0];twSave();say(q[1]+' You got the '+q[2]+'! Press F or tap USE',3.5);floaty(hero.position.x,3,hero.position.z,q[1],.8,1.4);drawPads();toolBar()}
function rebirth(){menu('♻️ Rebirth?','Your tower goes back to the beginning, but you will earn ×'+(TW.reb+2)+' money forever. You keep your plate, your paint and all your gear.',[['♻️ Yes, rebirth!',()=>{resume();TW.reb++;TW.cash=0;TW.bank=0;TW.owned=[];TW.fd={};twSave();tw.key='';wakeTower();say('♻️ Rebirth '+TW.reb+'! Now you earn ×'+rebMult()+' money',4);towerSend()}],['Not yet',()=>resume()]])}
function paintMenu(){menu('🎨 Paint my tower','Pick the colors for your columns, glass and stripes.',PALS.map((p,i)=>[(TW.pal===i?'✅ ':'')+p[0],()=>{resume();TW.pal=i;twSave();tw.key='';wakeTower();say('🎨 Your tower is now '+p[0]+'!',2.5);towerSend()}]))}
function claim(i){TW.plot=i;twSave();tw.key='';wakeTower();say('🏗️ Plate '+(i+1)+' is yours! Walk inside and step on the green pad for a FREE dropper.',4);towerSend()}
// ---- cash blocks ----
let blockGeo,blockMats
function blockStuff(){if(blockGeo)return;blockGeo=new T.BoxGeometry(.55,.55,.55);blockMats=['#22c55e','#38bdf8','#f472b6','#facc15'].map(c=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.25}))}
function dropBlocks(){let pl=myPlot();if(!pl)return;blockStuff();let m0=2**megaWash(TW.owned)*allMult();for(let i of TW.owned){let t=TL[i];if(t?.k==='fdrop'){let fy=t.n*TFH+.45,m=new T.Mesh(blockGeo,blockMats[3]);m.position.set(pl.x-12,fy+2.1,pl.z-9.5);tw.root.add(m);tw.blocks.push({m,v:t.inc*2*m0,w:9,fy});for(let n=0;n<(TW.fd[t.n]||0);n++){let m2=new T.Mesh(blockGeo,blockMats[3]);m2.position.set(pl.x+XDX(n),fy+2.1,pl.z-9.5);tw.root.add(m2);tw.blocks.push({m:m2,v:xdInc(t.n,n)*2*m0,w:9,fy})}continue}if(t?.k!=='drop')continue;let m=new T.Mesh(blockGeo,blockMats[0]);m.position.set(pl.x+dropX(t.n),2.1,pl.z+BELT);tw.root.add(m);tw.blocks.push({m,v:t.inc*2*m0,w:0})}}
function moveBlocks(dt){let pl=myPlot();if(!pl)return;for(let b of [...tw.blocks]){let m=b.m;if(b.held)continue;if(b.fy!=null){if(m.position.y>b.fy+.9)m.position.y=Math.max(b.fy+.9,m.position.y-dt*5);else m.position.x+=dt*3.2;m.rotation.y+=dt;if(m.position.x>pl.x-3.6){TW.bank+=b.v;TW.earned+=b.v;tw.root.remove(m);tw.blocks.splice(tw.blocks.indexOf(b),1)}continue}if(m.position.y>.9)m.position.y=Math.max(.9,m.position.y-dt*5);else m.position.x+=dt*3.2;m.rotation.y+=dt
for(let n=0;n<3;n++)if(TW.owned.includes(twIdx('wash',n))&&b.w<=n&&m.position.x>pl.x+washX(n)){b.w=n+1;b.v*=2;m.material=blockMats[n+1]}
if(m.position.x>pl.x+BANKX-1.2){TW.bank+=b.v;TW.earned+=b.v;tw.root.remove(m);tw.blocks.splice(tw.blocks.indexOf(b),1)}}}
function killBlocks(){for(let b of tw.blocks)b.m.parent?.remove(b.m);tw.blocks=[]}
// ---- dust bunnies and turrets ----
function robberModel(){let g=group(0,0,0,tw.root),b=group(0,0,0,g);for(let j of [-1,1])block(j*.18,.4,0,.26,.8,.3,'#1f2937',b);for(let i=0;i<4;i++)block(0,.95+i*.17,0,.8,.17,.42,i%2?'#f8fafc':'#111827',b);for(let j of [-1,1])block(j*.52,1.2,0,.22,.7,.26,'#f8fafc',b);egg(b,0,1.95,0,.33,.33,.31,'#f2c9a0');block(0,1.98,.24,.62,.16,.12,'#111827',b);for(let j of [-1,1])egg(b,j*.13,1.98,.3,.06,.06,.03,'#ffffff');egg(b,0,2.18,0,.34,.2,.32,'#111827');egg(b,0,1.3,-.4,.38,.42,.3,'#a16207');fuse(b);g.userData.b=b;return g}
const turretCount=()=>TW.owned.filter(i=>TL[i]?.k==='turret').length
function bunnyTick(dt,p){let pl=myPlot();if(!pl)return;let max=TW.owned.length>=20?2:1;if(TW.owned.length>=8&&tw.bunnies.length<max&&Math.random()<dt/40){let sx=pl.x+(Math.random()<.5?-1:1)*(HX+5),sz=pl.z+HZ+10,g=robberModel();g.position.set(sx,0,sz);tw.bunnies.push({g,mode:'in',home:[sx,sz],swing:1,way:[[pl.x,pl.z+HZ+3],[pl.x,pl.z+HZ+1.2]]});say('🦹 A robber is coming to steal from your Sock Bank!',3)}
const DOOR=pl.z+HZ+1.2,INSIDE=pl.z+HZ-2
for(let b of [...tw.bunnies]){let g=b.g;if(b.dead!=null){b.dead-=dt;g.position.y+=dt*6;g.rotation.x+=dt*9;g.rotation.z+=dt*5;if(b.dead<=0){tw.bunnies.splice(tw.bunnies.indexOf(b),1);tw.root.remove(g);clearModel(g)}continue}
if(b.float){g.position.y+=dt*2.5;if(g.position.y>6)poof(b,true);continue}
let go=(x,z,sp)=>{let dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz);if(d<.3)return true;g.position.x+=dx/d*Math.min(d,sp*dt);g.position.z+=dz/d*Math.min(d,sp*dt);g.rotation.y=Math.atan2(dx,dz);g.userData.b.position.y=Math.abs(Math.sin(timer*10))*.15;return false}
b.swing-=dt;let d=Math.hypot(p.x-g.position.x,p.z-g.position.z);if(d<1.6&&Math.abs(p.y-g.position.y)<1.5&&b.swing<=0&&tw.ko<=0){b.swing=2.2;knockOut('💥 A robber knocked you out!');continue}
if(!go(...b.way[0],b.mode==='out'?4:3))continue
let w=b.way.shift();if((w[1]===DOOR||b.mode==='out'&&w[1]===INSIDE)&&TW.laser&&TW.laserOn){floaty(g.position.x,2,g.position.z,'⚡',1,.9);say('⚡ ZAP! Your lasers stopped a robber!',2.5);poof(b,true);continue}
if(b.way.length)continue
if(b.mode==='in'){b.mode='going';b.way=[[pl.x,INSIDE],[pl.x+9.6,pl.z+BELT+2.6]]}
else if(b.mode==='going'){let amt=Math.floor(TW.bank*(ownedPower('vault')?.1:.5));TW.bank-=amt;b.loot=amt;floaty(g.position.x,2.6,g.position.z,amt>0?'💰':'😤',.8,1);if(amt>0)say('😱 A robber grabbed '+fmt(amt)+' from your Sock Bank! Stop them!',3);b.mode='out';b.way=[[pl.x,INSIDE],[pl.x,DOOR],[pl.x,pl.z+HZ+3],b.home]}
else{tw.bunnies.splice(tw.bunnies.indexOf(b),1);tw.root.remove(g);clearModel(g);if(b.loot>0)say('🦹 A robber got away with '+fmt(b.loot)+'!',3)}}}
function poof(b,bonus=true){if(!tw.bunnies.includes(b)||b.dead!=null)return;let g=b.g;floaty(g.position.x,2.2,g.position.z,'💥',.9,1);if(b.loot){TW.bank+=b.loot;floaty(g.position.x,3,g.position.z,'💰',.7,1.2);b.loot=0}if(bonus){let x=Math.max(10,Math.round(income()*6));TW.cash+=x;say('🦹 Robber knocked out! +'+fmt(x),2)}b.dead=.8}
function turretTick(dt){if(!tw.mine)return;let heads=[];tw.mine.userData.parts.traverse(o=>{if(o.userData.head)heads.push(o)});tw.turretT-=dt
for(let h of heads){let w=h.getWorldPosition(new T.Vector3()),t=tw.bunnies.filter(b=>!b.float&&b.dead==null).sort((a,b)=>a.g.position.distanceTo(w)-b.g.position.distanceTo(w))[0];if(!t||t.g.position.distanceTo(w)>20)continue;h.rotation.y=Math.atan2(-(t.g.position.x-w.x),-(t.g.position.z-w.z));if(tw.turretT<=0){let m=egg(tw.root,w.x,w.y,w.z,.22,.22,.22,'#f472b6');tw.balls.push({m,t})}}
if(tw.turretT<=0)tw.turretT=fxOn('turbo')?.55:1.1
for(let s of [...tw.balls]){let alive=tw.bunnies.includes(s.t)&&s.t.dead==null,to=s.t.g.position.clone().setY(1.2),d=to.clone().sub(s.m.position);if(!alive||d.length()<.6){if(alive){floaty(to.x,1.6,to.z,'🧦',.6,.8);poof(s.t,true)}tw.root.remove(s.m);clearModel(s.m);tw.balls.splice(tw.balls.indexOf(s),1);continue}s.m.position.addScaledVector(d.normalize(),dt*22)}}
// ---- gear ----
function toolModel(k){let g=new T.Group();if(k==='hook'){tube(g,0,-.3,0,.06,.7,'#6b7280');hoop(g,0,-.75,.12,.16,.04,'#9ca3af',PI*1.4)}
if(k==='foam'||k==='glow'){tube(g,0,-.1,0,.06,.3,'#7c2d12');block(0,-.28,0,.5,.07,.12,'#facc15',g);let b=block(0,-1.05,0,.16,1.5,.08,k==='foam'?'#60a5fa':'#a5f3fc',g);if(k==='glow')glow(b,'#22d3ee',1.2)}
if(k==='bubble'){block(0,-.3,.15,.22,.5,.6,'#f472b6',g);tube(g,0,-.45,.55,.13,.3,'#a78bfa').rotation.x=PI/2}
if(k==='banana'){block(0,-.3,.2,.28,.4,.8,'#16a34a',g);egg(g,0,-.1,.5,.12,.1,.3,'#facc15')}
if(k==='chicken'){egg(g,0,-.55,.1,.18,.45,.18,'#fde047');egg(g,0,-1.05,.12,.1,.08,.1,'#f97316')}
return g}
function holdTool(){let rig=hero.userData.rig,arm=rig?.arms?.[1],k=party&&inTower()&&run?TW.tool:null;if(tw.toolObj&&(tw.toolObj.userData.k!==k||tw.toolObj.parent!==arm)){tw.toolObj.parent?.remove(tw.toolObj);clearModel(tw.toolObj);tw.toolObj=null}
if(k&&arm&&!tw.toolObj){tw.toolObj=toolModel(k);tw.toolObj.userData.k=k;tw.toolObj.position.set(0,-.85,.15);arm.add(tw.toolObj)}if(tw.toolObj)tw.toolObj.rotation.x=-PI/2+(tw.swing>0?Math.sin(tw.swing*14)*1.2:0)}
function useTool(){if(!TW.tool||tw.cool>0||act)return;let k=TW.tool,p=hero.position,f=new T.Vector3(-Math.sin(angle),0,-Math.cos(angle));tw.cool=k==='hook'?1:.45;tw.swing=.35
let hitAt=(c,r,cone=true)=>{bossTry(c,r,cone,f,k);for(let b of [...tw.bunnies]){let d=b.g.position.clone().sub(c);d.y=0;if(d.length()<r&&(!cone||d.normalize().dot(f)>.2))k==='bubble'?(b.float=1,floaty(b.g.position.x,1.6,b.g.position.z,'🫧',.7,1)):poof(b)}let fr=typeof NET!=='undefined'&&NET.friend?.root;if(fr&&fr.visible){let d=fr.position.clone().sub(c);d.y=0;if(d.length()<r&&(!cone||d.normalize().dot(f)>.2)){netSend({t:'bonk',tool:k,x:p.x,z:p.z});floaty(fr.position.x,fr.position.y+2.6,fr.position.z,{foam:'💥',glow:'✨',bubble:'🫧',banana:'🍌',chicken:'🐔'}[k]||'💥',.7,1)}}}
let reach=1+.5*Math.min(2,ownedPower('strong'));if(k==='foam'||k==='glow'){hitAt(p,(k==='glow'?3.8:2.9)*reach);if(k==='glow')floaty(p.x+f.x*1.5,p.y+1.6,p.z+f.z*1.5,'✨',.5,.5)}
if(k==='chicken'){hitAt(p,2.8,false);floaty(p.x,p.y+2.8,p.z,'🐔',.8,.9);say('🐔 SQUEAK!',1)}
if(k==='bubble'||k==='banana'){let m=k==='bubble'?twGlass(egg(tw.root,p.x,p.y+1.4,p.z,.35,.35,.35,'#a5f3fc'),.55):egg(tw.root,p.x,p.y+1.4,p.z,.13,.12,.35,'#facc15');tw.shots.push({m,v:f.clone().multiplyScalar(k==='bubble'?13:11).setY(k==='banana'?6:0),k,life:1.6,hit:hitAt})}
if(k==='hook'){let ys=[],near=null,mp=myPlot(),fp=tw.friend?.plot!=null?PLOTS[tw.friend.plot]:null;for(let [pl,o] of [[mp,TW.owned],[fp&&!(tw.friend?.laser&&tw.friend?.laserOn)?fp:null,tw.friend?.owned||[]]]){if(!pl)continue;if(Math.abs(p.x-pl.x)<HX+7&&Math.abs(p.z-pl.z-TOW)<HZ+7){ys=towerYs(o);near=pl}}
let up=ys.filter(y=>y>p.y+1).sort((a,b)=>a-b)[0],to;if(near&&up!=null)to=new T.Vector3(T.MathUtils.clamp(p.x,near.x-HX+1,near.x+HX-1),up,T.MathUtils.clamp(p.z,near.z+TOW-HZ+1,near.z+TOW+HZ-1));else to=p.clone().add(f.clone().multiplyScalar(11)).setY(p.y+7)
let rope=strand(tw.root,[[p.x,p.y+1.5,p.z],[(p.x+to.x)/2,(p.y+to.y)/2+1.5,(p.z+to.z)/2],[to.x,to.y+.3,to.z]],.04,'#78350f');tw.hook={from:p.clone(),to,t:0,rope};say(near&&up!=null?'🪝 Up to the next floor!':'🪝 Wheee!',1.2)}}
function shotTick(dt){for(let s of [...tw.shots]){s.v.y-=s.k==='banana'?dt*14:0;s.m.position.addScaledVector(s.v,dt);s.life-=dt;let hit=tw.bunnies.some(b=>b.dead==null&&b.g.position.distanceTo(s.m.position.clone().setY(b.g.position.y))<1.3)||!!(tw.boss?.g&&Math.hypot(s.m.position.x-tw.boss.g.position.x,s.m.position.z-tw.boss.g.position.z)<2.2&&s.m.position.y<7);if(hit||s.life<0||s.m.position.y<.1){if(hit||s.k==='banana')s.hit(s.m.position.clone().setY(0),1.6,false);tw.root.remove(s.m);clearModel(s.m);tw.shots.splice(tw.shots.indexOf(s),1)}}}
function hookTick(dt,p){let h=tw.hook;if(!h)return;h.t+=dt/.55;let k=Math.min(1,h.t);p.lerpVectors(h.from,h.to,k*k*(3-2*k));p.y+=Math.sin(PI*k)*1.2;vy=0;if(k>=1){p.copy(h.to);tw.root.remove(h.rope);clearModel(h.rope);tw.hook=null}}
// ---- elevator ----
function elevTick(){}
// ---- HUD ----
function towerHud(on){let h=$('tcash');if(!h){h=document.createElement('div');h.id='tcash';document.body.append(h);let t=document.createElement('div');t.id='ttools';document.body.append(t)}h.hidden=!on;$('ttools').hidden=!on||!TW.gear.length&&!TW.laser;if(on){let b=TW.boost-Date.now();h.innerHTML='<b>'+fmt(TW.cash)+'</b><span>+'+fmt(income())+'/s'+(TW.reb?' • ♻️×'+rebMult():'')+(b>0?' • ⚡×2 '+Math.floor(b/60e3)+':'+String(Math.floor(b/1e3)%60).padStart(2,'0'):'')+(fxMult()>1?' • 🔥×'+fxMult():'')+(fxOn('speed')?' • ☕':'')+(fxOn('jump')?' • 🦘':'')+(fxOn('shield')?' • 🛡️':'')+(TW.keys?' • 🔑'+TW.keys:'')+(tw.boss?.g?' • 👹 BOSS!':tw.bossNext?' • 👹 '+Math.max(0,Math.floor((tw.bossNext-Date.now())/60e3))+':'+String(Math.max(0,Math.floor((tw.bossNext-Date.now())/1e3))%60).padStart(2,'0'):'')+'</span>';toolBar()}}
function toolBar(){let t=$('ttools');if(!t)return;let key=TW.gear.join()+TW.tool+TW.laser+TW.laserOn;if(t.dataset.k===key)return;t.dataset.k=key;t.innerHTML='';for(let g of TGEAR.filter(g=>TW.gear.includes(g[0]))){let b=document.createElement('button');b.textContent=g[1];b.title=g[2];b.className=TW.tool===g[0]?'on':'';b.onclick=()=>{TW.tool=TW.tool===g[0]?null:g[0];twSave();toolBar()};t.append(b)}if(TW.laser){let l=document.createElement('button');l.textContent=TW.laserOn?'🔴':'⚪';l.title='Lasers '+(TW.laserOn?'ON':'OFF');l.className=TW.laserOn?'on laserbtn':'laserbtn';l.onclick=()=>setLasers(!TW.laserOn);t.prepend(l)}if(TW.tool){let u=document.createElement('button');u.className='use';u.textContent='USE';u.onclick=useTool;t.append(u)}}
setInterval(()=>{let on=!!(party&&run&&hero&&inTower(hero.position));towerHud(on);let rb=$('trestart');if(!rb){rb=document.createElement('button');rb.id='trestart';rb.textContent='↺ Restart';rb.onclick=towerRestartMenu;document.body.append(rb)}rb.hidden=!on||TW.plot==null;if(!on&&tw.toolObj)holdTool()},250)
// ---- every frame ----
function towerTick(dt,p){wakeTower();if(!run)return;tw.tick+=dt;tw.cool-=dt;tw.swing=Math.max(0,tw.swing-dt);holdTool()
for(let g of [...tw.popping]){g.userData.pop+=dt*2.2;let k=Math.min(1,g.userData.pop);g.scale.setScalar(.01+.99*(1-(1-k)**3)*(1+Math.sin(k*PI)*.15));if(k>=1){g.scale.setScalar(1);tw.popping.splice(tw.popping.indexOf(g),1)}}
for(let t of [tw.mine,tw.theirs])t?.userData.top.traverse(o=>{if(o.userData.rotor)o.rotation.y+=dt*9})
insideView(p)
if(tw.spinning>0){tw.spinning-=dt;tw.wheel.rotation.z+=dt*(4+tw.spinning*6);if(tw.spinning<=0)spinPrize()}
if(tw.tick>=2){tw.tick-=2;dropBlocks();let f=floorInc()*2,pl=myPlot();if(f>0&&pl){TW.cash+=f;TW.earned+=f;if(Math.random()<.35)floaty(pl.x,10,pl.z+TOW+HZ,'💵',.7,1.4)}}
moveBlocks(dt);if((tw.save+=dt)>.6){tw.save=0;tw.cpad?.l.userData.draw('💰 Collect '+fmt(TW.bank));for(let q of tw.pads)if(q.station!=null)q.l.userData.draw(stationText(q.station));twSave();drawBoard()}if((tw.send+=dt)>3){tw.send=0;towerSend()}
let pl=myPlot();if(pl&&(tw.fire>0||TW.owned.includes(CROWN)&&Math.random()<dt/3)){tw.fire-=dt;if(Math.random()<dt*6)floaty(pl.x+rnd(-8,8),roofY(TW.owned)+rnd(18,30),pl.z+TOW-5+rnd(-6,6),some(['🎆','🎇','✨','💥']),1.6,1.3)}
laserTick(dt,p);if(koTick(dt,p))return;powerTick(dt,p);hookTick(dt,p);shotTick(dt);turretTick(dt);bossTick(dt,p);vaultTick(dt,p);if(act)return;bunnyTick(dt,p);stealTick(dt,p)
for(let q of [...tw.pads,...tw.plaza]){let on=Math.abs(p.x-q.x)<1.3&&Math.abs(p.z-q.z)<1.3&&Math.abs(p.y-q.y)<.9;if(q.armed===undefined)q.armed=!on;if(!on){q.armed=true;continue}if(!q.armed)continue;q.armed=false;{
if(q.claim!=null)return claim(q.claim)
if(q.station!=null)return useStation(q.station)
if(q.xd!=null)return buyXd(q.xd)
if(q.collect){if(TW.bank>=1){floaty(p.x,2.8,p.z,'💰',.8,1.2);say('💰 +'+fmt(TW.bank),1.6);TW.cash+=TW.bank;TW.bank=0;twSave();q.l.userData.draw('💰 Collect $0')}else say('🏦 The bank is empty. Wait for cash blocks!',1.5)}
else if(q.laser)return laserStep();else if(q.gear)return takeGear(q.gear);else if(q.reb)return rebirth();else if(q.paint)return paintMenu();else if(q.spin)return dailySpin();else if(q.codes)return codeMenu();else if(q.item!=null){if(buyItem(q.item))return}}}}
function towerWelcome(){say(TW.plot==null?'💰 Welcome to Billionaire Tower! Pick one of the 10 plates and step on its orange pad to claim it.':'💰 Billionaire Tower • '+fmt(TW.cash),5)}
// ---- with a friend ----
function towerSend(ask=false){if(typeof netSend==='function'&&typeof NET!=='undefined'&&NET.friend)netSend({t:'tower',fd:TW.fd,owned:TW.owned,plot:TW.plot,cash:Math.floor(TW.cash),pal:TW.pal,laser:TW.laser,laserOn:TW.laserOn,ask})}
function towerHear(m){if(m.t==='tower'){let o=(Array.isArray(m.owned)?m.owned:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<100000);ensure(Math.max(0,...o)+2);tw.friend={owned:o,plot:Number.isInteger(m.plot)&&m.plot>=0&&m.plot<PLOTS.length?m.plot:null,cash:+m.cash||0,pal:Number.isInteger(m.pal)?m.pal:0,laser:!!m.laser,laserOn:!!m.laserOn,fd:Object.fromEntries(Object.entries(m.fd&&typeof m.fd==='object'?m.fd:{}).filter(([k,v])=>Number.isInteger(+k)&&+k>0&&+k<1e4&&Number.isInteger(v)&&v>0&&v<=3))};if(tw.theirs&&JSON.stringify(tw.theirs.userData.fdKey)!==JSON.stringify(tw.friend.fd)){tw.theirs.userData.fdKey=tw.friend.fd;xdDraw(tw.theirs,tw.friend.fd)}if(party&&inTower()&&tw.root&&tw.friend.plot!==TW.plot&&tw.friend.plot!=null&&!tw.lzTheirs)tw.lzTheirs=laserModel(PLOTS[tw.friend.plot]);if(m.ask)towerSend(false)
let th=tw.theirs;if(party&&inTower()&&th&&tw.key!==twKey()&&tw.friend.plot===th.userData.pl.n-1&&(tw.friend.pal||0)===(th.userData.pal||0)&&o.length>th.userData.owned.length&&th.userData.owned.every(i=>o.includes(i))){for(let i of o.filter(i=>!th.userData.owned.includes(i))){th.userData.owned.push(i);if(!['roof','heli','spire','crown'].includes(TL[i].k))addPiece(th,i)}rebuildTop(th);tw.key=twKey();lobbyWalls()}drawBoard();return}
if(m.t==='bonk'&&party&&inTower()&&run&&!act){let p=hero.position;floaty(p.x,p.y+2.8,p.z,{bubble:'🫧',banana:'🍌',chicken:'🐔',glow:'✨'}[m.tool]||'💥',.8,1);knockOut((m.tool==='banana'?'🍌 You slipped! ':m.tool==='bubble'?'🫧 Bubbled! ':'💥 BONK! ')+(NET.friend?.name||'Your friend')+' knocked you out!');return}
if(m.t==='steal'){let amt=Math.floor(TW.bank*(ownedPower('vault')?.1:.5));TW.bank-=amt;twSave();netSend({t:'stolen',amt});if(amt>0)say('😱 '+(NET.friend?.name||'Your friend')+' stole '+fmt(amt)+' from your Sock Bank!',3.5);else say('😅 '+(NET.friend?.name||'Your friend')+' tried to rob your bank, but it was empty!',3);return}
if(m.t==='stolen'){let a=Math.max(0,+m.amt||0);TW.cash+=a;twSave();say(a>0?'🤑 You grabbed '+fmt(a)+' from '+(NET.friend?.name||'their')+'’s bank!':'😤 Their bank was empty!',3);if(a>0)floaty(hero.position.x,3,hero.position.z,'💰',.8,1.2);return}
if(['bstate','bosshit','bossdead','stomp'].includes(m.t))return bossHear(m)
if(m.t==='trestart'){towerRestart('↺ '+(NET.friend?.name||'Your friend')+' restarted both towers! Race to a billion!');return}
if(m.t==='ko'&&NET.friend?.root){let r=NET.friend.root.position;floaty(r.x,r.y+2.4,r.z,'💥',1,1)}}
const press2=press;press=function(k){if(k==='f'&&party&&run&&inTower()&&TW.tool&&!near)return useTool();press2(k)}

function insideView(p){for(let t of [tw.mine,tw.theirs]){if(!t)continue;let pl=t.userData.pl,inside=Math.abs(p.x-pl.x)<HX&&Math.abs(p.z-pl.z-TOW)<HZ,pf=inside?Math.floor(p.y/TFH+.1):1e9;for(let c of t.userData.parts.children)c.visible=(c.userData.fl||0)<=pf;t.userData.top.visible=pf>topFloor(t.userData.owned);if(t===tw.mine)for(let q of tw.pads)q.g.visible=q.y<(pf+1)*TFH}}

function knockOut(why){if(tw.ko>0||!party)return;if(fxOn('shield')){floaty(hero.position.x,hero.position.y+2.6,hero.position.z,'🛡️',.9,1);return say('🛡️ Your spa shield blocked it!',1.6)}let p=hero.position;groundY=p.y;try{breakApart()}catch{}tw.ko=1.6;tw.koAt=p.clone();held.clear();say(why,2.2);if(typeof netSend==='function'&&NET?.friend)netSend({t:'ko'})}
function koTick(dt,p){if(tw.ko<=0)return false;tw.ko-=dt;held.clear();vy=0;p.copy(tw.koAt);if(tw.ko<=0){clearPieces();hero.visible=true;let pl=myPlot();if(pl)p.set(pl.x,0,pl.z+HZ+3);else p.set(0,0,TWZ+50);angle=0;say('😵 You popped back at your tower door',2)}return true}
// ---- laser door ----
function laserModel(pl){let g=group(pl.x,0,pl.z+HZ,tw.root),posts=group(0,0,0,g),beams=group(0,0,0,g);for(let j of [-1,1]){block(j*2.55,1.6,0,.3,3.2,.4,'#374151',posts);for(let i=0;i<4;i++)keepIt(glow(egg(posts,j*2.4,.5+i*.7,0,.09,.09,.09,'#ef4444'),'#ef4444',1))}for(let i=0;i<4;i++){let b=keepIt(glow(block(0,.5+i*.7,0,4.8,.06,.06,'#ff3b3b',beams),'#ff2222',1.5));b.material.transparent=true;b.material.opacity=.85}g.userData={posts,beams};return g}
function laserTick(dt,p){let mine=myPlot(),fp=tw.friend?.plot!=null&&tw.friend.plot!==TW.plot?PLOTS[tw.friend.plot]:null
for(let [g,own,on] of [[tw.lzMine,TW.laser,TW.laserOn],[tw.lzTheirs,tw.friend?.laser,tw.friend?.laserOn]]){if(!g)continue;g.userData.posts.visible=!!own;g.userData.beams.visible=!!(own&&on);if(own&&on)g.userData.beams.children.forEach((b,i)=>b.material.opacity=.6+.35*Math.sin(timer*12+i))}
if(fp&&tw.friend.laser&&tw.friend.laserOn&&Math.abs(p.x-fp.x)<2.5&&Math.abs(p.z-(fp.z+HZ))<.7&&p.y<3.2){p.z=fp.z+HZ+1.2;floaty(p.x,2,p.z,'⚡',1,.9);knockOut('⚡ ZAP! '+(NET.friend?.name||'Their')+' lasers got you!')}}
function laserPad(){let pl=myPlot();if(!pl)return;let p=padAt(pl,-5,8.5,0,'#ef4444',TW.laser?'🔴 Lasers: '+(TW.laserOn?'ON':'OFF')+' (step to switch)':'🔴 Laser door • $300','#991b1b');p.laser=1;tw.pads.push(p);tw.lpad=p}
function laserStep(){if(!TW.laser){if(TW.cash<300)return say('💵 You need '+fmt(300-TW.cash)+' more for the laser door',1.8);TW.cash-=300;TW.laser=true;TW.laserOn=true;twSave();say('🔴 Laser door built and ON! Only you can get through.',3.5)}else setLasers(!TW.laserOn);drawPads();toolBar();towerSend()}
function setLasers(on){TW.laserOn=on;twSave();say(on?'🔴 Lasers ON — only you can get in':'⚪ Lasers OFF — anyone can walk in',2.5);if(tw.lpad)tw.lpad.l.userData.draw('🔴 Lasers: '+(on?'ON':'OFF')+' (step to switch)');toolBar();towerSend()}
// ---- your friend can rob your Sock Bank (and you can rob theirs) ----
function stealTick(dt,p){tw.steal-=dt;let fp=tw.friend?.plot!=null&&tw.friend.plot!==TW.plot?PLOTS[tw.friend.plot]:null;if(!fp||tw.steal>0||tw.ko>0)return;if(Math.abs(p.x-(fp.x+9.6))<1.4&&Math.abs(p.z-(fp.z+BELT+3.4))<1.4&&p.y<1){tw.steal=6;netSend({t:'steal'});say('🤫 Grabbing cash from '+(NET.friend?.name||'their')+'’s Sock Bank…',1.5)}}

// ---- power-up stations: every floor gives you something ----
function stationPads(pl){for(let i of TW.owned){let t=TL[i];if(t?.k!=='fx'||t.n!==1)continue;let P=POWERS[typeOf(t.floor)],y=t.floor?t.floor*TFH+.4:0,[lx,lz]=t.floor?[-13.5,0]:[7,6.2],q=padAt(pl,lx,lz,y,P[2]||P[3]==='tree'?'#a855f7':'#64748b',stationText(i),P[2]||P[3]==='tree'?'#6b21a8':'#334155');q.station=i;q.wait=0;tw.pads.push(q)}}
function stationText(i){let P=POWERS[typeOf(TL[i].floor)],k=P[3];if(k==='tree')return P[0]+' • harvest '+fmt(treeCash(i));if(!P[2])return P[0]+' • always on';let left=Math.ceil(((TW.cd[i]||0)-Date.now())/1000);return P[0]+' • '+(left>0?Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'READY!')}
const treeCash=i=>Math.max(1,income()*Math.min(300,(Date.now()-(TW.tree[i]||Date.now()))/1000)*.5)
function useStation(i){let P=POWERS[typeOf(TL[i].floor)],k=P[3],now=Date.now(),inc=Math.max(1,income()),p=hero.position,win=n=>{TW.cash+=n;floaty(p.x,p.y+3,p.z,'💵',.8,1.2);return n}
if(!P[2]&&k!=='tree')return say(P[0]+': '+P[1]+'!',3)
if(k==='tree'){let n=win(treeCash(i));TW.tree[i]=now;twSave();return say('🌳 You harvested '+fmt(n)+' from the money tree!',3)}
if((TW.cd[i]||0)>now)return say(P[0]+' is recharging…',1.6)
TW.cd[i]=now+P[2]*1000;let fx=(key,s)=>{TW.fxu[key]=Math.max(now,TW.fxu[key]||0)+s*1000}
if(k==='wish'){let r=Math.random();if(r<.6)say('⛲ The fountain gave you '+fmt(win(inc*60))+'!',3);else if(r<.85){TW.boost=Math.max(now,TW.boost)+60e3;say('⛲ Wish granted: ×2 money for 1 minute!',3)}else{coins(3);say('⛲ You found 3 sock coins in the fountain!',3)}}
if(k==='speed'){fx('speed',60);say('☕ Zoom! You walk 1.5× faster for 1 minute',3)}
if(k==='deal'){say('🤝 Big deal! +'+fmt(win(inc*120)),3)}
if(k==='x2a'){fx('x2a',60);say('🛎️ Room service! ×2 money for 1 minute',3)}
if(k==='jump'){fx('jump',60);say('🤿 Super jump for 1 minute!',3)}
if(k==='shield'){fx('shield',90);say('🛡️ Spa shield on! Nobody can knock you out for 90 seconds',3)}
if(k==='claw'){let r=Math.random();if(r<.5)say('🧸 The claw grabbed '+fmt(win(inc*180))+'!',3);else if(r<.8){TW.boost=Math.max(now,TW.boost)+90e3;say('🧸 Prize: ×2 money for 90 seconds!',3)}else{coins(5);say('🧸 Prize: 5 sock coins!',3)}}
if(k==='turbo'){fx('turbo',120);say('⚡ Turrets shoot 2× faster for 2 minutes!',3)}
if(k==='x3'){fx('x3',30);say('🍿 Movie premiere! ×3 money for 30 seconds',3)}
if(k==='x2b'){fx('x2b',120);say('🌙 Night shift! ×2 money for 2 minutes',3)}
if(k==='coins'){coins(5);say('🧦 Visitors loved the exhibit: +5 sock coins!',3)}
if(k==='sugar'){fx('speed',45);fx('jump',45);say('🍭 Sugar rush! Fast and bouncy for 45 seconds',3)}
if(k==='strike'){say('🎳 STRIKE! +'+fmt(win(inc*60)),3)}
if(k==='x2c'){fx('x2c',120);say('🪩 Dance party! ×2 money for 2 minutes',3)}
twSave()}
let lastVy=0
function powerTick(dt,p){if(fxOn('speed')&&!act){let [dx,dz]=walkDir();if(dx||dz){let m=dt*walkSpeed()*.5/Math.hypot(dx,dz);p.x+=dx*m;p.z+=dz*m;towerEdge(p);keepOut(p,.4)}}if(fxOn('jump')&&vy>8&&lastVy<=0.01)vy=15;lastVy=vy}

// ---- restart: with a friend, both towers start over together ----
function towerRestartMenu(){if(!run)return;let f=typeof NET!=='undefined'&&NET.friend;menu('↺ Restart the tower?',f?'You AND '+f.name+' both start over from nothing, at the same time. Who gets to a billion first?':'Your tower starts over from nothing. You keep your plate and paint.',[['↺ Yes, restart'+(f?' us both!':'!'),()=>{resume();if(f)netSend({t:'trestart'});towerRestart(f?'↺ You restarted both towers! Race to a billion!':'↺ Your tower starts over!')}],['No, keep building',()=>resume()]])}
function towerRestart(msg){Object.assign(TW,{keys:0,fd:{},owned:[],cash:0,bank:0,gear:[],tool:null,laser:false,laserOn:false,reb:0,cd:{},fxu:{},tree:{},boost:0});twSave();towerSend();if(!(party&&inTower())){say(msg,4);return}
if(d.open)d.close();tw.ko=0;clearPieces?.();hero.visible=true;tw.key='';wakeTower();let pl=myPlot();if(pl)hero.position.set(pl.x,0,pl.z+HZ+3);angle=0;vy=0;held.clear();say(msg,4);run=false;cancelAnimationFrame(raf);countdown(3)}

// ---- more droppers on every floor: each floor's belt holds 4 ----
const XDX=n=>-10+n*2,fdIdx=k=>twIdx('fdrop',k),xdCost=(k,n)=>Math.round(TL[fdIdx(k)].cost*1.8**(n+1)*.95**Math.min(10,ownedPower('smart'))),xdInc=(k,n)=>TL[fdIdx(k)].cost*1.8**(n+1)/40
const extraInc=()=>Object.entries(TW.fd).reduce((s,[k,c])=>{for(let n=0;n<c;n++)s+=xdInc(+k,n);return s},0)
function xdDraw(g,fd){let u=g.userData;for(let x of u.xd||[]){u.parts.remove(x);clearModel(x)}u.xd=[];for(let [k,c] of Object.entries(fd||{})){k=+k;let y=k*TFH+.45,q=group(0,0,0,u.parts);for(let n=0;n<c;n++){let x=XDX(n),col=TOOLCOL[(k+n+1)%7];block(x,y+1.6,-10.9,.35,3.2,.35,'#6b7280',q);block(x,y+3.1,-10.2,.3,.3,1.6,'#6b7280',q);block(x,y+2.7,-9.5,1.4,1,1.4,col,q);mesh(new T.ConeGeometry(.6,.7,4),col,x,y+1.9,-9.5,q).rotation.set(PI,PI/4,0)}q.userData.fl=k;fuse(q);u.xd.push(q)}}
function xdPads(pl){for(let i of TW.owned){let t=TL[i];if(t?.k!=='fdrop')continue;let k=t.n,c=TW.fd[k]||0;if(c>=3)continue;let q=padAt(pl,-7,-6.4,k*TFH+.4,'#22c55e','➕ Dropper '+(c+2)+'/4 • '+fmt(xdCost(k,c))+' • +'+fmt(xdInc(k,c)*allMult())+'/s','#15803d');q.xd=k;tw.pads.push(q)}}
function buyXd(k){let c=TW.fd[k]||0,cost=xdCost(k,c);if(c>=3)return;if(TW.cash<cost)return say('💵 You need '+fmt(cost-TW.cash)+' more for another dropper',1.6);TW.cash-=cost;TW.fd[k]=c+1;twSave();xdDraw(tw.mine,TW.fd);say('🏗️ Floor '+(k+1)+' now has '+(c+2)+' droppers!',2);floaty(hero.position.x,hero.position.y+3,hero.position.z,'🏗️',.7,1.2);towerSend();drawPads()}

// ---- the boss: the Lint King stomps around the middle street every 5 minutes ----
const BOSS_HP=30,BOSS_EVERY=5*60e3,BDMG={foam:1,glow:2,bubble:1,banana:2,chicken:1}
const bossBoss=()=>!(typeof NET!=='undefined'&&NET.friend)||NET.host||!(NET.friend.root&&NET.friend.root.position.z>=1800)
function bossModel(){let g=group(0,0,0,tw.root),b=group(0,0,0,g);tube(b,0,3.2,0,1.7,5.2,'#9ca3af');for(let i=0;i<4;i++)tube(b,0,1.2+i*1.3,0,1.74,.35,i%2?'#7c3aed':'#ef4444');egg(b,0,5.9,0,1.7,1,1.7,'#9ca3af');egg(b,1.2,.6,.9,1.3,.6,1.6,'#9ca3af');for(let j of [-1,1]){egg(b,j*.6,4.9,1.45,.38,.42,.2,'#ffffff');egg(b,j*.6,4.85,1.6,.16,.2,.1,'#111827');block(j*.6,5.45,1.5,.7,.14,.1,'#111827',b).rotation.z=j*.35;tube(b,j*2,3.4,0,.32,2.6,'#9ca3af').rotation.z=j*.5}block(0,4.1,1.55,1.1,.25,.1,'#7f1d1d',b);let c=group(0,6.7,0,b);lathe(c,0,0,0,[[.9,0],[1,.7]],GOLD);for(let j=0;j<5;j++){let a=j*PI*2/5;mesh(new T.ConeGeometry(.2,.55,5),GOLD,Math.sin(a)*.95,.95,Math.cos(a)*.95,c)}fuse(b);let hp=twLabel('',8.4,g,5,'#7f1d1d');g.userData={b,hp};return g}
function bossShow(){let B=tw.boss;if(!B.g){B.g=bossModel();B.g.position.set(B.x,0,B.z)}B.g.userData.hp.userData.draw('👹 LINT KING '+'█'.repeat(Math.ceil(B.hp/B.max*10))+'░'.repeat(10-Math.ceil(B.hp/B.max*10))+' '+B.hp)}
function bossGone(){let B=tw.boss;if(B?.g){tw.root.remove(B.g);clearModel(B.g)}tw.boss=null}
function bossSpawn(){tw.boss={x:0,z:TWZ,hp:BOSS_HP,max:BOSS_HP,alive:1,stomp:4,send:0,life:180,g:null};tw.bossHitMe=false;bossShow();say('👹 The LINT KING appeared in the middle street! Beat him for a prize!',4);if(typeof NET!=='undefined'&&NET.friend)netSend({t:'bstate',x:0,z:TWZ,hp:BOSS_HP,max:BOSS_HP,alive:1})}
function bossTick(dt,p){if(!tw.bossNext)tw.bossNext=Date.now()+60e3;let me=bossBoss(),B=tw.boss
if(me&&!B&&Date.now()>=tw.bossNext)return bossSpawn()
if(!B)return;if(!B.g)bossShow();let g=B.g
if(me){B.life-=dt;if(B.life<=0){say('👹 The Lint King got bored and stomped away…',3);bossGone();tw.bossNext=Date.now()+BOSS_EVERY;if(NET?.friend)netSend({t:'bstate',alive:0,next:BOSS_EVERY});return}
let tg=[p];if(NET?.friend?.root?.visible)tg.push(NET.friend.root.position);tg=tg.filter(q=>q.y<3&&Math.abs(q.z-TWZ)<20).sort((a,b)=>Math.hypot(a.x-B.x,a.z-B.z)-Math.hypot(b.x-B.x,b.z-B.z))[0]
if(tg){let dx=tg.x-B.x,dz=tg.z-B.z,d=Math.hypot(dx,dz);if(d>1.5){B.x+=dx/d*Math.min(d,2.3*dt);B.z+=dz/d*Math.min(d,2.3*dt)}g.rotation.y=Math.atan2(dx,dz)}
B.x=T.MathUtils.clamp(B.x,-110,110);B.z=T.MathUtils.clamp(B.z,TWZ-5,TWZ+5);B.stomp-=dt;if(B.stomp<=0){B.stomp=4;stomp(B.x,B.z);if(NET?.friend)netSend({t:'stomp',x:B.x,z:B.z})}
if((B.send-=dt)<=0&&NET?.friend){B.send=.2;netSend({t:'bstate',x:B.x,z:B.z,hp:B.hp,max:B.max,alive:1})}}
g.position.x+=(B.x-g.position.x)*Math.min(1,dt*8);g.position.z+=(B.z-g.position.z)*Math.min(1,dt*8);g.userData.b.position.y=Math.abs(Math.sin(timer*3))*.3}
function stomp(x,z){if(tw.boss?.g)tw.boss.g.userData.b.position.y=0;for(let i=0;i<8;i++){let a=i*PI/4;floaty(x+Math.cos(a)*3,.6,z+Math.sin(a)*3,'💥',.7,.6)}let p=hero.position;if(Math.hypot(p.x-x,p.z-z)<4&&p.y<2)knockOut('👹 The Lint King stomped you!')}
function bossTry(c,r,cone,f,k){let B=tw.boss;if(!B?.g||!BDMG[k])return;let d=B.g.position.clone().sub(c);d.y=0;if(d.length()<r+1.8&&(!cone||d.length()<1.9||d.normalize().dot(f)>-.1))bossHit(BDMG[k])}
function bossHit(n){let B=tw.boss;if(!B||!B.alive)return;tw.bossHitMe=true;floaty(B.g.position.x+rnd(-1,1),6,B.g.position.z,'💢',.8,.7);if(bossBoss()){B.hp=Math.max(0,B.hp-n);bossShow();if(B.hp<=0)bossDie()}else netSend({t:'bosshit',dmg:n})}
function bossDie(){let B=tw.boss;if(!B)return;for(let i=0;i<10;i++)floaty(B.g.position.x+rnd(-3,3),rnd(2,8),B.g.position.z+rnd(-3,3),some(['🎉','✨','🧦','💥']),1,1.4);bossGone();tw.bossNext=Date.now()+BOSS_EVERY;if(bossBoss()&&NET?.friend)netSend({t:'bossdead',next:BOSS_EVERY});bossPrize()}
function bossPrize(){if(!tw.bossHitMe)return say('👹 The Lint King was defeated! Hit him next time to win a prize.',3);tw.bossHitMe=false;if(Math.random()<.5){TW.keys++;twSave();say('🔑 You beat the Lint King and won a KEY! Use it in the Vault of 10 Doors.',4.5)}else{let n=Math.max(5000,income()*300);TW.cash+=n;twSave();say('👑 You beat the Lint King! +'+fmt(n),4.5)}floaty(hero.position.x,hero.position.y+3,hero.position.z,'🏆',1,1.5)}
function bossHear(m){if(m.t==='bstate'){if(!m.alive){bossGone();tw.bossNext=Date.now()+(+m.next||BOSS_EVERY);return}if(bossBoss()&&NET.host)return;let B=tw.boss;if(!B){tw.boss=B={x:+m.x||0,z:+m.z||TWZ,hp:+m.hp||1,max:+m.max||BOSS_HP,alive:1,g:null,stomp:4,send:0,life:180};if(party&&inTower()){say('👹 The LINT KING appeared in the middle street! Beat him for a prize!',4)}}B.x=+m.x||0;B.z=+m.z||TWZ;if(B.hp!==+m.hp){B.hp=+m.hp;if(B.g)bossShow()}return}
if(m.t==='bosshit'&&tw.boss&&bossBoss()){let B=tw.boss;B.hp=Math.max(0,B.hp-Math.min(3,Math.max(0,+m.dmg||0)));bossShow();if(B.hp<=0)bossDie();return}
if(m.t==='bossdead'){if(tw.boss){if(tw.boss.g)for(let i=0;i<10;i++)floaty(tw.boss.g.position.x+rnd(-3,3),rnd(2,8),tw.boss.g.position.z+rnd(-3,3),some(['🎉','✨','🧦']),1,1.4);bossGone()}tw.bossNext=Date.now()+(+m.next||BOSS_EVERY);if(party&&inTower())bossPrize();return}
if(m.t==='stomp'&&party&&inTower()){stomp(+m.x||0,+m.z||TWZ)}}
// ---- the Vault of 10 Doors: a key opens a door full of coins ----
const VX=-80,VZ=TWZ+57
function buildVault(){for(let i=solids.length-1;i>=0;i--)if(solids[i].tw2)solids.splice(i,1);let g=group(VX,0,VZ,tw.root),S=(x0,x1,z0,z1)=>solids.push({x0:VX+x0,x1:VX+x1,z0:VZ+z0,z1:VZ+z1,h:5,tw2:1})
block(0,.02,0,25,.04,13,'#3b0764',g);block(0,4.9,6.3,25,.4,.6,GOLD,g);block(0,2.5,6.5,25,5,.4,'#4c1d95',g);for(let j of [-1,1])block(j*12.5,2.5,0,.4,5,13,'#4c1d95',g);for(let j of [-1,1])block(j*8,2.5,-6.5,9,5,.4,'#4c1d95',g);block(0,4.6,-6.5,7,.8,.4,GOLD,g)
keepIt(twLabel('🔑 VAULT OF 10 DOORS',6,group(0,0,-6.8,g),6,'#6d28d9'));S(-12.5,12.5,6.3,6.7);S(-12.7,-12.3,-6.5,6.5);S(12.3,12.7,-6.5,6.5);S(-12.5,-3.5,-6.7,-6.3);S(3.5,12.5,-6.7,-6.3);fuse(g)
tw.doors=[];for(let i=0;i<10;i++){let x=-9.9+i*2.2,d=group(VX+x,0,VZ+6.2,tw.root),col=['#ef4444','#f97316','#facc15','#22c55e','#14b8a6','#3b82f6','#6366f1','#a855f7','#ec4899','#f43f5e'][i];d.rotation.y=PI;block(0,1.6,0,1.9,3.2,.2,'#1e1b4b',d);keepIt(glow(egg(d,0,.6,.4,.35,.15,.35,'#fde047'),'#facc15',.6));let piv=group(-.8,0,.12,d);block(.8,1.5,0,1.6,3,.15,col,piv);egg(piv,1.35,1.5,.12,.1,.1,.1,GOLD);keepIt(twLabel(String(i+1),3.6,d,1.2,col));block(0,.05,.9,1.7,.06,1.2,'#fef3c7',d);tw.doors.push({x:VX+x,z:VZ+6.2,piv,open:0,wait:0})}}
function vaultTick(dt,p){if(!tw.doors)return;for(let [i,d] of tw.doors.entries()){if(d.open>0){d.open-=dt;d.piv.rotation.y=-1.6*Math.min(1,(4-d.open)*3,d.open*2)}else d.piv.rotation.y=0;d.wait-=dt;if(d.wait>0||d.open>0)continue;if(Math.abs(p.x-d.x)<.85&&d.z-p.z<1.6&&d.z-p.z>0&&p.y<1){d.wait=2;openDoor(i)}}}
function openDoor(i){let d=tw.doors[i];if(TW.keys<=0)return say('🔑 You need a key! Beat the Lint King to win one.',2.5);TW.keys--;d.open=4;let jack=Math.random()<.1,n=Math.max(10000,income()*600)*(jack?5:1);TW.cash+=n;twSave();for(let k=0;k<14;k++)floaty(d.x+rnd(-1.5,1.5),rnd(1,4),d.z-rnd(.5,2),some(['🪙','💰','💵',jack?'💎':'🪙']),.8,1.5);say(jack?'💎 JACKPOT DOOR '+(i+1)+'! +'+fmt(n)+'!!':'🚪 Door '+(i+1)+' was full of coins! +'+fmt(n),4)}
