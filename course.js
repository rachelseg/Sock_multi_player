// The course: 200 sections of 10 platforms (400 stages, a checkpoint every 5 platforms), then the giant dryer and the sock drawer.
// makeCourse() decides where everything is; drawRow() builds one platform's visuals when you get near it.
const LAST=2000,GAP=5.35,BOSS_Z=-LAST*GAP-7
let drawn=new Set()
const rnd=(a,b)=>a+Math.random()*(b-a),some=a=>a[Math.floor(Math.random()*a.length)]
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// draws every option once before any comes back, and never the same one twice in a row
function bag(options){let left=[],last;return ()=>{if(!left.length){left=shuffle(options);if(left.at(-1)===last)left.reverse()}return last=left.pop()}}
const palettes=[['#ff718b','#ffc72a','#42beef'],['#b58cff','#ff9bee','#ffe178'],['#1fb5c9','#ff8fc8','#c5f36b'],['#ff9130','#fff0a8','#ff5e7e'],['#5ed6a4','#7ab8ff','#ffd1e8'],['#ff6fb5','#8be0ff','#fff3b8'],['#8d7bff','#6ff0d0','#ffb86b'],['#ef5da8','#fcd34d','#60a5fa'],['#34d399','#f9a8d4','#fde68a'],['#f97366','#a5b4fc','#bef264']]
// the first ten sections, in their set order (x, closer/farther, height, size, angle)
const plans={
0:['ball','BALL HOPS',[[-.6,.3,0,1.12],[1.3,.1,.35,.8],[-.9,.2,.1,1],[.7,-.35,.5,1.16]]],
1:['pencil','PENCILS',[[-1.2,.5,0,0,.0],[1.1,.2,.25,0,3.1416],[-.4,-.5,0,0,.16],[1.4,.2,.4,0,2.95]]],
2:['zig','ZIGZAG',[[-2.65,0,0],[2.65,0,0],[-1.5,.3,0],[2.2,0,0]],'sharp'],
3:['hazard','SPIN ZONE','slbf'],
4:['pencil','PENCIL TWIST',[[1.3,.8,.35,0,.5],[-1.2,.3,.8,0,2.55],[.3,-.6,.2,0,-.36],[-.8,.1,.65,0,3.6]]],
5:['ball','PLANET HOPS',[[-1.9,1.1,.5,.8],[.4,1.3,1.1,1.2],[2.1,-.5,.3,.74],[-.7,-.8,.9,.95]],'planet'],
6:['zig','SQUIGGLE',[[1.5,.2,.7],[-2.1,-.4,.15],[.9,.3,1],[-1.2,-.2,.4]],'wave'],
7:['hazard','LASERS','drms'],
8:['ball','TINY TOPS',[[1.6,.6,.7,.68],[-.4,-.3,1.3,.82],[-2,.2,.55,.64],[.1,-.3,1,.74]],'yarn'],
9:['zig','STAIR ZAG',[[-2.7,.4,.8],[-.6,0,1.6],[2.7,.3,.9],[.5,-.2,1.5]],'square']}
const titles={ball:['BALL BOUNCE','MARBLE RUN','BIG BALLS'],yarn:['YARN PILE','KNIT KNOTS'],planet:['ORBIT','RING WORLD'],pencil:['PENCIL BOX','SCRIBBLE'],sharp:['CROOKED','ZAG AGAIN'],wave:['RIBBON','WIGGLE'],square:['CORNERS','RIGHT TURN'],arc:['BIG BEND','RAINBOW'],hump:['HUMPS','ROLLER'],snake:['SNAKE','SLITHER'],hazard:['TRAP ALLEY','WATCH OUT','DANGER ZONE'],tramp:['BOING BOING','TRAMPOLINES','SUPER BOUNCE'],spin:['SPIN CITY','MERRY-GO-ROUND','DIZZY DISCS'],rainbow:['RAINBOW BLINK','NOW YOU SEE ME','GLOW BLOCKS'],tunnel:['VANISHING TUNNEL','DON’T LOOK BACK','TUNNEL RUN'],ladder:['LADDER TOWER','CLIMB TIME','SKY LADDERS'],slide:['MEGA SLIDE','WHEEEE','SLIP N SLIDE'],lava:['THE FLOOR IS LAVA','HOT HOT HOT','LAVA SWAP'],mover:['SLIDERS','MOVING BLOCKS','SWAY AWAY'],stairs:['VANISHING STAIRS','DON’T STOP!','KEEP MOVING'],glass:['RAINBOW BRIDGE','GLASS WALK','SHATTER PATH'],button:['BUTTONS','BUTTON UP','SEW MANY'],spool:['SPOOLS','THREAD TOPS'],soap:['SOAP BARS','SLIPPERY'],float:['CLOUD DRIFT','FLOATERS'],lift:['SPRINGS','UP AND DOWN']}
const openings={
climb:()=>({R:6,five:5,list:[{y:1.5,link:1},{y:6,link:2},{y:6,link:3,belt:true},{y:6,link:4,belt:true}]}),
hill:()=>({R:6,five:5,list:[{y:1.5,link:1},{y:3,link:1,type:some(['r','l'])},{y:4.5,link:1},{y:6,link:1,type:some(['s','d'])}]}),
run:()=>{let t=shuffle(['l','r','s','m','b','d','n','f']);return {R:0,five:0,list:[0,1,2,3].map(k=>({y:0,type:t[k],x:rnd(.5,2)*(k%2?1:-1)}))}},
tower:()=>({R:9,five:5,list:[{y:4.5,link:2},{y:4.5,link:3,type:some(['s','l','d'])},{y:9,link:2},{y:9,link:4}]}),
belts:()=>({R:0,five:3,list:[{y:0,link:3,belt:true},{y:0,link:4,type:some(['r','d'])},{y:0,link:3,belt:true},{y:0,link:4,type:some(['s','l'])}]}),
steps:()=>{let f=some([-1,1]);return {R:3,five:0,list:[0,1,2,3].map(k=>({y:.7*(k+1),x:rnd(.4,1.25)*(k%2?f:-f),shape:'button',disc:rnd(1.4,1.75)}))}},
mix:()=>({R:3,five:3,list:[{y:1.5,link:1},{y:1.5,link:3,type:some(['d','s'])},{y:3,link:1},{y:3,link:4,type:some(['r','b','l'])}]})}

// new kinds of sections. Each adds four platforms and says how much higher the next section starts
const fun={
tramp:(top,add)=>{[0,4,4,8].forEach((y,k)=>add(k%2?{shape:'cloud',w:3.2,l:3.2,h:top+y,x:rnd(-1.4,1.4)}:{shape:'tramp',disc:1.9,bounce:true,h:top+y,x:rnd(-1.6,1.6)}));return 8},
spin:(top,add)=>{let d=some([-1,1]);for(let k=0;k<4;k++)add({shape:'spin',disc:1.75,spin:d*(k%2?-1:1)*rnd(.7,1.15),h:top+k*.4,x:(k%2?1:-1)*rnd(.6,1.6)});return 1.2},
rainbow:(top,add)=>{let p=rnd(0,9);for(let k=0;k<4;k++)add({shape:'blink',w:2.9,l:2.9,h:top+k*.35,x:rnd(-1.8,1.8),blink:p+k*1.6});return 1.05},
tunnel:(top,add)=>{let x=rnd(-1.5,1.5);for(let k=0;k<4;k++)add({shape:'tunnel',w:2.3,l:GAP+.2,h:top,x,fade:true});return 0},
ladder:(top,add)=>{for(let k=0;k<4;k++)add({shape:'tower',w:5.2,l:4,h:top+3.6*(k+1),link:2});return 14.4},
slide:(top,add)=>{let drop=Math.min(1.8,top/5);for(let k=0;k<4;k++)add({zig:'slide',disc:1.25,shape:'zig',style:'slide',h:top-drop*(k+1),x:(k%2?1:-1)*rnd(.8,2)});return -drop*4},
lava:(top,add)=>{let p=rnd(0,9);for(let k=0;k<4;k++)add({shape:'lava',w:7,l:4.2,h:top,lava:p+k*.9});return 0},
stairs:(top,add)=>{let x=rnd(-1,1),dir=some([-1,1]);for(let k=0;k<4;k++)add({shape:'vstep',w:2.8,l:2.6,h:top+.9*(k+1),x:x+dir*k*.5,timed:true});return 3.6},
glass:(top,add)=>{let x=rnd(-1.2,1.2);for(let k=0;k<4;k++)add({shape:'glass',w:2.6,l:GAP+.2,h:top,x,fade:true,glass:true});return 0},
mover:(top,add)=>{for(let k=0;k<4;k++)add({shape:'mover',w:2.6,l:2.6,h:top+k*.3,moving:true,amp:rnd(1.6,2.6),x:0});return .9}}
function makeCourse(){
let list=[],base=0,pal=palettes[0]
const add=o=>{let i=list.length,r={i,x:0,z:-i*GAP,h:0,w:7.6,l:4.2,type:'safe',...o};r.z+=o.dz||0;r.save=i%5===0;if(r.save)r.w=9;if(r.type==='n')r.w=5.3;if(r.type==='m')r.moving=true;if(r.link)r.low=list[i-1].h;r.linkWidth=r.link===4?3.6:5.2;if(r.disc)r.w=r.l=2*r.disc;if(r.shape==='ball')r.w=r.l=3.42*r.size;r.base=r.x;r.baseH=r.h;r.pal=pal;list.push(r);let p=list[i-1];if(p&&(r.zig||p.zig))r.path=pathTo(r,p,r.zig||p.zig);return r}
let nextOpen=bag(Object.keys(openings)),nextClose=bag(['ball','pencil','zig','hazard','button','spool','soap','float','lift','ball','zig','tramp','spin','rainbow','tunnel','ladder','slide','lava','mover','tramp','rainbow','tunnel','spin','stairs','glass','stairs','glass']),nextZig=bag(['sharp','wave','square','arc','hump','snake']),nextBall=bag(['plain','yarn','planet']),nextPal=bag(palettes),used={}
for(let s=0;s<LAST/10;s++){
pal=s<10?['#fc98c1','#ffe178','#c8abff']:nextPal()
let open=s<10?openings.climb():openings[nextOpen()]()
add({h:base,l:4.4})
for(let o of open.list){let {y,belt,...rest}=o;add({...rest,hasBelt:belt,h:base+y,l:4.4})}
let kind,title,spots,style,top=base+open.R
if(s<10){[kind,title,spots,style]=plans[s];let flip=some([-1,1]),j=n=>rnd(-n,n)
if(kind!=='hazard')spots=spots.map(([x,z,y,m,a])=>({x:x*flip+j(.3),dz:z+j(.25),y:Math.max(0,y+(y?j(.12):0)),size:m?m*(1+j(.05)):1,angle:flip<0&&a!==undefined?Math.PI-a:a||0}))
}else{kind=nextClose();if(kind==='zig')style=nextZig();if(kind==='ball')style=nextBall();let t=titles[titles[style]?style:kind];used[t]=(used[t]??-1)+1;title=t[used[t]%t.length]}
add({h:top,l:4.4,link:open.five,title})
let shape={shape:kind==='hazard'?undefined:kind,style},rise=0
if(fun[kind])rise=fun[kind](top,add)
else if(kind==='hazard'){let types=s<10?[...spots]:shuffle(['l','r','s','m','b','d','n','f','s']).slice(0,4);types.forEach((type,k)=>add({h:top,type,x:s<10?[1.9,-1.6,0,2][k]:rnd(.3,2)*(k%2?1:-1)}))}
else{
let climbs=s>=10&&['button','lift','spool'].includes(kind)&&Math.random()<.6,dir=some([-1,1]),before=list.at(-1)
for(let k=0;k<4;k++){let o
if(s<10){let q=spots[k];o={x:q.x,dz:q.dz,h:top+q.y,size:q.size,angle:q.angle}}
else for(let tries=0;tries<80;tries++){
let wide=tries<60?1:.45;dir=-dir
o={x:rnd(.3,2.5)*wide*dir,dz:rnd(-.6,.6)*wide,h:top+(climbs?.75*(k+1):rnd(0,1.3)*wide),size:rnd(.66,1.2),angle:rnd(-.6,.6)+(Math.random()<.5?Math.PI:0)}
if(kind==='button')o.disc=rnd(1.15,1.75);if(kind==='spool')o.disc=rnd(1.1,1.5);if(kind==='float'||kind==='lift')o.disc=rnd(1.35,1.75)
if(kind==='soap'){o.w=rnd(3.2,5);o.l=rnd(2.2,2.8);o.angle=rnd(-.7,.7)}
if(kind==='zig'||reachable(before,{...o,...shape,z:-list.length*GAP+o.dz,i:list.length}))break}
if(kind==='zig')Object.assign(o,{zig:style,...(style==='wave'||style==='snake'||style==='arc'?{disc:1.25}:{w:2.16,l:2.16})})
if(kind==='pencil')Object.assign(o,{w:7,l:2.25})
if(kind==='float')o.moving=true;if(kind==='lift')o.lift=.55
before=add({...o,...shape})}
if(climbs)rise=2.6}
base=top+rise}
add({x:0,z:BOSS_Z,h:base,w:16,l:20});Object.assign(list[LAST],{z:BOSS_Z,w:16})
add({z:BOSS_Z-12,h:base,w:7,l:4.5});Object.assign(list[LAST+1],{z:BOSS_Z-12,save:false,w:7})
return list}
// can a normal running jump make it from a to b?
function reachable(a,b){
let A=surfaces(a,a.i).filter(s=>s.top),B=surfaces(b,b.i).filter(s=>s.top),q=nearest(B[0],b,a.x,a.z),p=nearest(A[0],a,q.x,q.z);q=nearest(B[0],b,p.x,p.z);b.solid=null
let gap=Math.hypot(p.x-q.x,p.z-q.z)+(a.moving?.4:0)+(b.moving?.4:0)+(b.shape==='ball'?.5*b.size:0)+(a.shape==='ball'?.5*a.size:0),up=b.h-a.h+(a.lift||0)*.5+(b.lift||0)*.5
let apart=b.shape!=='ball'||a.shape!=='ball'||Math.hypot(a.x-b.x,a.z-b.z)>2.22*(a.size+b.size)+.5
return apart&&up<1.35&&gap<3.5-Math.max(0,up)*.9}
// a path is a list of points relative to the platform it leads to
function pathTo(r,prev,style){
let a=[prev.x-r.x,prev.h-r.h,prev.z-r.z-(prev.disc||prev.l/2)+.12],b=[0,0,(r.disc||r.l/2)-.12],mix=q=>a.map((v,i)=>v+(b[i]-v)*q),side=r.x>prev.x?1:-1
let curve=(n,dx,dy)=>Array.from({length:n+1},(_,i)=>{let q=i/n,p=mix(q);p[0]+=dx(q)*side;p[1]+=dy(q);return p}),pi=Math.PI
if(style==='wave')return curve(18,q=>Math.sin(q*pi*2)*1.15,q=>Math.sin(q*pi)*.5)
if(style==='snake')return curve(26,q=>Math.sin(q*pi*3)*.95,()=>0)
if(style==='arc')return curve(18,q=>-Math.sin(q*pi)*1.9,q=>Math.sin(q*pi)*.85)
if(style==='slide')return curve(20,q=>Math.sin(q*pi)*.7,()=>0)
if(style==='hump')return curve(20,()=>0,q=>(1-Math.cos(q*pi*4))*.27)
if(style==='square'){let m=mix(.5);return [a,[a[0],m[1],m[2]],[b[0],m[1],m[2]],b].filter((p,i,l)=>!i||Math.hypot(p[0]-l[i-1][0],p[2]-l[i-1][2])>.05)}
return [a,b]}

// ---- visuals ----
function drawNear(z,all){
let at=Math.round(-z/GAP),lo=Math.max(0,at-6),hi=Math.min(LAST+1,at+12),made=0
for(let i of [...drawn])if((i<lo||i>hi)&&i<LAST){let r=rows[i];scene.remove(r.p);r.p.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});r.p=r.belt=r.beam=r.bar=r.coin=r.dryer=null;drawn.delete(i)}
for(let i=lo;i<=hi;i++)if(!drawn.has(i)){drawRow(rows[i]);if(!all&&++made>=2)break}}
const zigColors={sharp:['#823ec7','#ffe647','#ff9bee'],wave:['#1fb5c9','#ffffff','#ff8fc8'],square:['#3b3560','#ff9130','#ffc93c'],arc:['#ff5e9c','#ffe178','#8be0ff'],hump:['#2f9e6e','#d9ff8a','#ffd166'],snake:['#5b48d6','#7df0ff','#ffb3e6'],slide:['#ff4fa3','#ffffff','#ffd84a']}
function drawRow(r){
let {i,x,h,z,w,l,type,save,pal}=r,p=r.p=group(x,h,z),end=i===LAST+1,boss=i===LAST;drawn.add(i)
if(r.shape)drawShape(r,p)
else{
block(0,-.46,0,w,.78,l,end?'#be714e':'#7164bb',p)
let tile=block(0,-.12,0,w+.06,.24,l+.06,end?'#ffcf84':save?'#65efbd':pal[i%3],p)
if(type==='f')tile.material.color.set('#fc8641');if(type==='b')tile.material.color.set('#3892ff')}
if(r.path){let c=zigColors[r.zig||rows[i-1].zig];strip(p,r.path,.86,.32,c[0],0,-.012);for(let j of [-1,1])strip(p,r.path,.062,.03,c[1],j*.77,.012)}
if(r.link)connect(r)
if(r.hasBelt){
r.belt=[];block(0,.015,0,w,.055,4.4,ink,p)
for(let j of [-1,1])block(j*3.67,.066,0,.16,.1,4.4,'#ffb600',p)
for(let n=0;n<4;n++){let a=group(0,.07,0,p);r.belt.push(a);for(let q of [-2.25,0,2.25])for(let j of [-1,1])block(q+j*.39,0,0,.99,.055,.22,'#ff9130',a).rotation.y=j*.55}
if(!rows[i-1].hasBelt)sign('JUMP × 2',1.12,group(-3,0,1.8,p))}
if(r.title)sign(r.title,.91,group(3.3,0,-1.1,p))
if(i>0&&i%25===0)sign('★ SHOP',i%10===5?1.75:1.62,group(3.15,0,boss?8:0,p))
if(end){block(0,.95,-2.1,6,2,.3,'#bd694b',p);for(let a of [-1,1])block(a*2.88,.4,0,.23,.8,l,'#e89a59',p);block(0,.18,2.16,6,.5,.18,'#ffc376',p);block(0,.23,2.34,1.4,.19,.2,ink,p);sign('SOCK DRAWER',2.55,p)}
else if(boss)makeBoss(r)
else if(save&&i){sign('STAGE '+(i/5),.62,group(-4,0,-1.46,p));let f=group(w/2-.4,0,-l/2+.4,p);tube(f,0,1.1,0,.05,2.2,'#ffffff');let fl=block(.42,1.95,0,.8,.5,.05,i>checkpoint?'#ff4f8b':'#39e08b',f);r.flag=fl}
if(type==='l'||type==='r'){
r.beam=group(0,0,0,p);let b=block(0,.19,0,w,.13,.13,'#ff1656',r.beam);b.material.emissive.set('#ff0033');block(0,.22,.075,w,.045,.02,'white',r.beam)
for(let side of [-1,1])block(side*w/2,.23,0,.27,.46,.43,ink,r.beam);if(type==='l')r.beam.position.z=.82}
if(type==='f'){r.crack=0;sign('WOBBLY',.42,group(-2.6,0,0,p))}
if(type==='s'){r.bar=group(0,.29,0,p);block(0,0,0,w,.28,.28,'#ff2048',r.bar);ball(0,0,0,.27,ink,r.bar)}
if(type==='b')for(let v of [-1,1])block(v*.42,.03,0,1.16,.05,.21,'#ffffff',p).rotation.y=-v*.62
if(type==='d'){
let b=r.dryer=group(0,0,0,p);block(0,.76,0,1.45,1.52,1.1,'#ff435e',b);block(0,1.32,.56,1.33,.28,.06,'#fff7de',b);for(let a of [-.47,-.22])ball(a,1.32,.61,.08,ink,b)
for(let j=0;j<2;j++)mesh(new T.CylinderGeometry(.51-j*.1,.51-j*.1,.09,28),j?ink:'#ece6ff',0,.62,.59+j*.06,b).rotation.x=Math.PI/2
for(let a of [-1,1])for(let u of [-1,0,1])mesh(new T.ConeGeometry(.103,.19,4),'white',u*.19,.62+a*.22,.71,b).rotation.z=a>0?Math.PI:0}
if(i&&i<LAST){r.coin=mesh(new T.CylinderGeometry(.39,.39,.13,24),'#ffb701',0,.85,0,p);r.coin.rotation.x=Math.PI/2;mesh(new T.CylinderGeometry(.295,.295,.15,24),'#ffea50',0,0,0,r.coin);r.coin.visible=!grabbed.has(i)}
if(i%2===0)for(let j of [-1,1]){let k0=(i*7919)%97/97,cloud=group(j*(10+k0*11)-x,-4+((i*31)%53)/9,0,p);for(let k=-1;k<=1;k++)ball(k*1.8,0,0,2.4-Math.abs(k)*.8,'#fffaff',cloud)}}
function drawShape(r,p){
let {shape,style,pal}=r,col=pal[r.i%3],alt=pal[(r.i+1)%3],hoop3=(g,R,t,c,y,rx=0,rz=0)=>{let o=mesh(new T.TorusGeometry(R,t,8,40),c,0,y,0,g);o.rotation.set(rx,rz,0);return o}
if(shape==='ball'){let g=group(0,0,0,p);g.scale.setScalar(r.size)
mesh(new T.SphereGeometry(2.22,28,18,0,6.283,.74,2.402),col,0,-1.7,0,g);mesh(new T.CylinderGeometry(1.65,1.65,.16,32),'#fff7db',0,-.07,0,g);mesh(new T.CylinderGeometry(1.5,1.5,.18,32),col,0,-.06,0,g)
if(style==='planet'){let o=hoop3(g,3,.13,'#fff8de',-1.7);o.scale.z=.4;o.rotation.set(1.35,.25,0)}
else if(style==='yarn')for(let n of [-.9,-.6,-.3,.3,.6,.9])hoop3(g,2.17,.07,n>0?alt:'#fff8de',-1.7,1.57+n*.7,n)
else for(let n of [-1,1])hoop3(g,2.16,.074,'#fff8de',-1.7,n*.92)}
else if(shape==='pencil'){let g=group(0,0,0,p);g.rotation.y=r.angle
for(let [x,len,rad,c] of [[0,6.3,1.15,col],[3.25,.51,1.18,'#b8ccdc'],[3.99,.98,1.13,'#fe7997']]){let o=mesh(new T.CylinderGeometry(rad,rad,len,8),c,x,-1.06,0,g);o.rotation.z=Math.PI/2;o.rotateY(Math.PI/8)}
for(let [x,rad,len,c] of [[-4.12,1.14,2,'#ffda9e'],[-5.03,.317,.63,ink]])mesh(new T.ConeGeometry(rad,len,8),c,x,-1.06,0,g).rotation.z=Math.PI/2}
else if(shape==='zig'){let c=zigColors[r.zig][2]
if(r.disc){mesh(new T.CylinderGeometry(1.25,1.1,.4,32),c,0,-.2,0,p);hoop3(p,1.2,.07,'#ffffff',-.05,Math.PI/2)}
else{block(0,-.18,0,2.16,.36,2.16,c,p);if(r.zig==='square')block(0,-.5,0,1.5,.36,1.5,'#ff9130',p)}}
else if(shape==='soap'){let g=group(0,0,0,p);g.rotation.y=r.angle;slab(g,0,-.42,0,r.w,.84,r.l,col,.2);slab(g,0,.0,0,r.w*.62,.03,r.l*.5,alt,.014);for(let k=0;k<7;k++){let b=ball(((k*37)%11/11-.5)*r.w,-.5-(k%3)*.22,(k%2?1:-1)*(r.l/2+.05),.14+.05*(k%3),'#f4fbff',g);b.material.roughness=.1}}
else{let d=r.disc
if(shape==='button'){mesh(new T.CylinderGeometry(d,d*.94,.36,36),col,0,-.18,0,p);hoop3(p,d*.9,.09,alt,-.02,Math.PI/2);for(let a of [-1,1])for(let b of [-1,1])mesh(new T.CylinderGeometry(d*.13,d*.13,.03,16),ink,a*d*.27,.0,b*d*.27,p);for(let k of [-1,1])block(0,.03,0,d*.78,.035,.1,'#fff8de',p).rotation.y=k*Math.PI/4}
if(shape==='spool'){mesh(new T.CylinderGeometry(d,d,.26,32),'#e8b878',0,-.13,0,p);mesh(new T.CylinderGeometry(d*.3,d*.3,.02,20),ink,0,.005,0,p);mesh(new T.CylinderGeometry(d*.74,d*.74,2.1,28),col,0,-1.3,0,p);for(let k=0;k<9;k++)hoop3(p,d*.75,.07,k%2?col:alt,-.42-k*.22,Math.PI/2);mesh(new T.CylinderGeometry(d,d,.26,32),'#e8b878',0,-2.45,0,p)}
if(shape==='float'){mesh(new T.CylinderGeometry(d,d,.2,32),col,0,-.1,0,p);for(let k=0;k<9;k++){let a=k*.698;ball(Math.cos(a)*d*.78,-.36,Math.sin(a)*d*.78,.42+.1*(k%2),'#fffaff',p)}ball(0,-.55,0,d*.6,'#fffaff',p)}
if(shape==='lift'){mesh(new T.CylinderGeometry(d,d,.28,32),col,0,-.14,0,p);hoop3(p,d*.93,.08,alt,-.08,Math.PI/2);let pts=[];for(let k=0;k<=70;k++)pts.push(new T.Vector3(Math.cos(k*.55)*.6,-.3-k*.03,Math.sin(k*.55)*.6));mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),140,.08,6),'#d7dbea',0,0,0,p);mesh(new T.CylinderGeometry(.85,.85,.2,24),ink,0,-2.5,0,p)}}}
// drawing the new kinds
const drawShape0=drawShape
drawShape=function(r,p){let {shape,pal}=r,col=pal[r.i%3],alt=pal[(r.i+1)%3]
if(shape==='tramp'){let d=r.disc;tube(p,0,-.5,0,d,.5,'#3b3560');tube(p,0,-.05,0,d*.86,.1,'#ff4fa3');let h=mesh(new T.TorusGeometry(d*.93,.12,8,36),'#ffd84a',0,-.02,0,p);h.rotation.x=Math.PI/2;for(let k=0;k<6;k++){let a=k*1.047;tube(p,Math.cos(a)*d*.8,-1.1,Math.sin(a)*d*.8,.07,1.2,'#8b8fa8')}sign('BOING!',.5,group(0,0,-d-.2,p));return}
if(shape==='spin'){let g=r.wheel=group(0,0,0,p),d=r.disc;tube(g,0,-.2,0,d,.4,col);for(let k=0;k<3;k++){let a=block(0,.02,0,d*1.7,.05,.25,k%2?'#ffffff':alt,g);a.rotation.y=k*1.047}tube(g,0,.04,0,.35,.08,'#ffd84a');tube(p,0,-1.6,0,.3,2.6,'#3b3560');return}
if(shape==='blink'){let b=block(0,-.25,0,r.w,.5,r.l,col,p);b.material.emissive=new T.Color(col);b.material.emissiveIntensity=.35;r.glow=b.material;block(0,.02,0,r.w*.7,.04,r.l*.7,'#ffffff',p).material.transparent=true;return}
if(shape==='cloud'){block(0,-.25,0,r.w,.5,r.l,'#ffffff',p);for(let k=0;k<6;k++)ball(Math.cos(k)*r.w*.5,-.4,Math.sin(k)*r.l*.5,.6,'#fffaff',p);return}
if(shape==='tunnel'){let b=block(0,-.25,0,r.w,.5,r.l,col,p);r.glow=b.material;for(let z of [-r.l/4,r.l/4]){let a=mesh(new T.TorusGeometry(r.w*.75,.13,8,24,Math.PI),alt,0,0,z,p);a.material.color?.set(alt);a.material.emissive?.set(alt);a.material.emissiveIntensity=.4}let roof=mesh(new T.CylinderGeometry(r.w*.75,r.w*.75,r.l,20,1,true,-Math.PI/2,Math.PI),'#9fe8ff',0,0,0,p);roof.rotation.x=Math.PI/2;roof.rotation.y=Math.PI/2;roof.material.transparent=true;roof.material.opacity=.32;roof.material.side=T.DoubleSide;return}
if(shape==='tower'){block(0,-.46,0,r.w,.78,r.l,'#7164bb',p);block(0,-.12,0,r.w+.06,.24,r.l+.06,col,p);block(0,-2.4,0,r.w*.8,3.6,r.l*.8,'#5952ac',p);return}
if(shape==='lava'){block(0,-.46,0,r.w,.78,r.l,'#3b3560',p);r.halves=[-1,1].map(j=>{let t=block(j*r.w/4,-.1,0,r.w/2-.08,.26,r.l,'#ff5a1f',p);t.material.emissive=new T.Color('#ff3300');return t.material});return}
if(shape==='mover'){let b=block(0,-.25,0,r.w,.5,r.l,alt,p);for(let j of [-1,1])block(j*(r.w/2+.1),-.25,0,.12,.3,r.l*.6,'#ffd84a',p);return}
drawShape0(r,p)}
// the sky changes every 100 platforms
const skies=[['#96dbff','#c1e7ff'],['#ffb48f','#ffd9b8'],['#f5a8e0','#ffd6f1'],['#4a48a0','#7a6fc9'],['#7fe3d2','#d2fff0'],['#ffd36b','#fff1c2'],['#b6a4ff','#e6dcff'],['#8ee08a','#e0ffd6'],['#ff8fb1','#ffd9e6'],['#2f3a7a','#5866b8']]
function tintSky(z){if(party)return;let q=Math.max(0,-z/GAP/100)%skies.length,k=Math.floor(q),f=Math.max(0,Math.min(1,(q-k-.9)*10)),mix=n=>new T.Color(skies[k][n]).lerp(new T.Color(skies[(k+1)%skies.length][n]),f);scene.background.copy(mix(0));scene.fog.color.copy(mix(1))}
