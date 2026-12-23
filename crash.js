// Party field: things to smash with the car. Everything pops back up a few seconds later.
let smash=[],smashed=0,shake=0,combo=0,comboTime=0,carWas=null
function buildCrash(field){
smash=[];smashed=shake=combo=0;carWas=null
// mid = height of the middle, so it tumbles around its center; weight slows it down
let add=(x,y,z,r,mid,weight,draw,stack)=>{let g=group(x,y+mid,z,field),in0=group(0,-mid,0,g);draw(in0);let o={g,home:[x,y+mid,z],turn:rnd(0,6),r,mid,weight,stack,wait:0,fly:null,paid:false};g.rotation.y=o.turn;smash.push(o);return o}
let colors=['#ff4f8b','#ffc72a','#38bdf8','#7ddc6c','#a78bfa','#ff8a3d']
let cone=(x,z)=>add(x,0,z,.55,.55,.7,g=>{block(0,.06,0,1,.12,1,'#ff7a1a',g);mesh(new T.ConeGeometry(.38,1.25,16),'#ff7a1a',0,.72,0,g);mesh(new T.CylinderGeometry(.2,.27,.24,16),'#ffffff',0,.68,0,g)})
for(let i=0;i<8;i++)for(let k of [-1,0,1]){let a=(i+.5+k*.17)*Math.PI/4,r=46+(k?-2.4:2.4);cone(Math.sin(a)*r,-Math.cos(a)*r)}
// giant bowling pins
for(let row=0;row<4;row++)for(let k=0;k<=row;k++)add((k-row/2)*1.7,0,-24-row*1.5,.55,1,.8,g=>{let o=mesh(new T.LatheGeometry([[0,0],[.3,0],[.44,.5],[.4,.9],[.2,1.35],[.19,1.5],[.27,1.75],[.2,2],[0,2.05]].map(([r,y])=>new T.Vector2(r,y)),18),'#fffaf0',0,0,0,g);for(let y of [1.36,1.5]){let h=mesh(new T.TorusGeometry(.2,.035,8,20),'#ff3d5e',0,y,0,g);h.rotation.x=Math.PI/2}}).turn=0
// block towers
;[[25,-3],[-25,-3],[24,8],[-24,8]].forEach(([x,z],n)=>{for(let row=0;row<3;row++)for(let k=0;k<3-row;k++)add(x,row*1.4,z+(k-(2-row)/2)*1.5,.8,.7,1,g=>{let c=colors[(row*3+k+n)%6];slab(g,0,.7,0,1.38,1.38,1.38,c,.12);for(let j of [-1,1])motif(g,j*.71,.7,0,.36,['star','heart','moon','bolt'][n],'#ffffff').rotation.y=j*Math.PI/2},'tower'+n).turn=0})
// beach balls
for(let i=0;i<7;i++){let a=i*.9+.3,r=21+(i%3)*2.6;add(Math.sin(a)*r,0,Math.cos(a)*r,.95,.95,.45,g=>{let o=mesh(new T.SphereGeometry(.95,24,16),'#ffffff',0,.95,0,g),p=o.geometry.attributes.position,c=[];for(let k=0;k<p.count;k++){let w=Math.floor((Math.atan2(p.getZ(k),p.getX(k))+Math.PI+.001)/(Math.PI/3))%6,q=new T.Color(w%2?'#ffffff':colors[(w/2+i)%6|0]);c.push(q.r,q.g,q.b)}o.geometry.setAttribute('color',new T.Float32BufferAttribute(c,3));o.material.vertexColors=true})}
// grumpy little dryers
for(let [x,z] of [[29,-25],[-29,-25],[30,24],[-30,24]])add(x,0,z,1.05,1,1.7,g=>{slab(g,0,1,0,1.7,2,1.5,'#f34d70',.12);slab(g,0,1.78,.74,1.55,.34,.08,'#fff2d8',.03);for(let j of [-1,1]){slab(g,j*.36,1.8,.8,.42,.09,.05,ink,.02).rotation.z=j*.3}for(let k=0;k<2;k++){let o=mesh(new T.CylinderGeometry(.6-k*.12,.6-k*.12,.08,28),k?ink:'#e9ddff',0,.88,.76+k*.05,g);o.rotation.x=Math.PI/2}for(let k=0;k<10;k++){let a=k*.628,t=mesh(new T.ConeGeometry(.075,.18,4),'white',Math.sin(a)*.38,.88+Math.cos(a)*.38,.86,g);t.rotation.z=Math.PI-a}}).turn=0
// baskets full of socks
for(let [x,z] of [[9.5,-9],[-9.5,-9],[10,11],[-10,11],[0,24],[7,27]])add(x,0,z,.85,.55,.8,g=>{mesh(new T.CylinderGeometry(.85,.65,.95,20),'#7fd6ff',0,.48,0,g);for(let y of [.3,.62,.95]){let h=mesh(new T.TorusGeometry(.69+y*.17,.05,8,24),'#ffffff',0,y,0,g);h.rotation.x=Math.PI/2}for(let k=0;k<6;k++)egg(g,Math.cos(k)*.4,1+.08*(k%2),Math.sin(k)*.4,.3,.2,.24,colors[k])})
// round trees that topple
for(let i=0;i<8;i++){let a=(i+.5)*Math.PI/4,x=Math.sin(a)*37,z=Math.cos(a)*37;add(x,0,z,.9,1.6,1.5,g=>{mesh(new T.CylinderGeometry(.22,.3,1.7,10),'#a0613b',0,.85,0,g);let c=i%2?'#f39bbc':'#46b46e';egg(g,0,2.4,0,1.15,1.05,1.15,c);egg(g,.5,2.9,.2,.6,.55,.6,pale(c,.2));egg(g,-.5,2.8,-.2,.55,.5,.55,pale(c,.12))})}}
function launch(o,vx,vz,push){if(o.fly)return;let k=push/o.weight;o.fly={x:vx*k+rnd(-2,2),z:vz*k+rnd(-2,2),y:(4+Math.hypot(vx,vz)*.32*push)/Math.sqrt(o.weight),rx:rnd(-9,9),ry:rnd(-4,4),rz:rnd(-9,9),t:0,rest:0}
smashed++;if(!o.paid){o.paid=true;coins(1)}
// the rest of a tower comes down too
if(o.stack)for(let q of smash)if(q!==o&&q.stack===o.stack&&!q.fly){let s=o.stack;q.stack=null;launch(q,vx*rnd(.3,.8),vz*rnd(.3,.8),push*.8);q.stack=s}}
function crashTick(dt,p){
let was=carWas||p.clone(),vx=(p.x-was.x)/dt,vz=(p.z-was.z)/dt,speed=Math.hypot(vx,vz);carWas=p.clone();if(speed>40)speed=vx=vz=0
shake=Math.max(0,shake-dt*2.2);if((comboTime-=dt)<0)combo=0
let boom=(at,text)=>{combo++;comboTime=1.6;shake=Math.min(1,.35+speed*.02);burst(at);say(combo>1?text+' ×'+combo:text,1.2)}
if(gear==='car'&&speed>4&&p.y<2.2){
let top=2.6
for(let o of smash){if(o.fly||o.wait||o.home[1]-o.mid>top)continue;let dx=o.g.position.x-p.x,dz=o.g.position.z-p.z,d=Math.hypot(dx,dz)||.01;if(d<o.r+1.7){launch(o,vx*.8+dx/d*7,vz*.8+dz/d*7,1);boom(o.g.position,flight?'KABOOM!':'CRASH!')}}
for(let b of balloons)if(b.visible&&Math.hypot(b.position.x-p.x,b.position.z-p.z)<1.9){b.visible=false;popped++;coins(1);boom(b.position,'POP!')}
for(let b of bots)if(b.party&&!b.bonk&&b.ride==null&&b.calling==null&&b.pos.y<2){let dx=b.pos.x-p.x,dz=b.pos.z-p.z,d=Math.hypot(dx,dz)||.01;if(d<1.9){b.bonk={x:vx*.7+dx/d*6,z:vz*.7+dz/d*6,y:8+speed*.25,spin:rnd(7,12)*(Math.random()<.5?-1:1),t:0};if(Math.random()<.6)talkAbout('bonk',b);boom(b.pos,b.name+' went flying!')}}
for(let g of gates){let q=g.rotation.y,s=Math.sin(q),c=Math.cos(q);for(let j of [-1,1])if(!(g.userData.wobble>0)&&Math.hypot(g.position.x+5*j*c-p.x,g.position.z-5*j*s-p.z)<1.4){g.userData.wobble=1.4;boom(p,'CLANG!')}}}
if(gear==='car')for(let b of springs)if(Math.hypot(p.x-b.position.x,p.z-b.position.z)<3&&p.y<.7&&vy<=0){vy=17;burst(p);say('Flying car!',1.2)}
for(let g of gates)if(g.userData.wobble>0){g.userData.wobble-=dt;g.rotation.z=Math.max(0,g.userData.wobble)*.12*Math.sin(g.userData.wobble*22)}
for(let o of smash){let g=o.g,f=o.fly
if(f){f.t+=dt;f.y-=24*dt;g.position.x+=f.x*dt;g.position.y+=f.y*dt;g.position.z+=f.z*dt;g.rotation.x+=f.rx*dt;g.rotation.y+=f.ry*dt;g.rotation.z+=f.rz*dt
for(let k of ['x','z'])if(Math.abs(g.position[k])>58.5){g.position[k]=Math.sign(g.position[k])*58.5;f[k]*=-.6}
let floorY=Math.min(o.r,o.mid)*.85;if(g.position.y<floorY){g.position.y=floorY;if(f.y<-3)f.y*=-.42;else f.y=0;let s=Math.exp(-dt*(f.y?18:2.6));f.x*=s;f.z*=s;f.rx*=s;f.ry*=s;f.rz*=s}
let v=Math.hypot(f.x,f.z);if(v>5&&f.t>.05)for(let q of smash)if(!q.fly&&!q.wait&&Math.abs(q.g.position.y-g.position.y)<1.3&&Math.hypot(q.g.position.x-g.position.x,q.g.position.z-g.position.z)<(q.r+o.r)*.9){launch(q,f.x*.8,f.z*.8,.75);f.x*=.6;f.z*=.6}
if(v<.6&&!f.y)f.rest+=dt;if(f.rest>3.5||f.t>9){o.fly=null;o.wait=1}}
else if(o.wait){// shrink away, then pop up at home once the car has moved off
if(o.wait>.5){o.wait-=dt*2;g.scale.setScalar(Math.max(.01,(o.wait-.5)*2));if(o.wait<=.5)o.wait=.5}
if(o.wait===.5&&Math.hypot(o.home[0]-p.x,o.home[2]-p.z)>6&&(!o.stack||smash.every(q=>q.stack!==o.stack||q.wait===.5||!q.fly&&!q.wait||q.wait<.5))){g.position.set(...o.home);g.rotation.set(0,o.turn,0);o.wait=.49}
if(o.wait<.5){o.wait-=dt*1.4;let q=Math.min(1,1-o.wait/.49);g.scale.setScalar(Math.max(.01,q+.25*Math.sin(q*Math.PI)));if(o.wait<=0){o.wait=0;g.scale.setScalar(1)}}}}}
// a sword swing spins all the way around, so it hits everything within reach
function swordHit(p){
let n=0,last='',away=(x,z,f)=>{let dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)||.01;return [dx/d*f,dz/d*f,d]}
for(let o of smash){if(o.fly||o.wait||o.home[1]-o.mid>p.y+2.8)continue;let [x,z,d]=away(o.g.position.x,o.g.position.z,17);if(d<o.r+3&&p.y<o.g.position.y+o.mid+1.5){launch(o,x,z,1);n++;burst(o.g.position)}}
for(let b of bots)if(b.party&&!b.bonk&&Math.abs(b.pos.y-p.y)<2.5){let [x,z,d]=away(b.pos.x,b.pos.z,13);if(d<3.4){b.bonk={x,z,y:12,spin:rnd(7,12)*(Math.random()<.5?-1:1),t:0};n++;if(Math.random()<.5)talkAbout('bonk',b);last=b.name;burst(b.pos)}}
for(let g of gates){let s=Math.sin(g.rotation.y),c=Math.cos(g.rotation.y);for(let j of [-1,1])if(!(g.userData.wobble>0)&&Math.hypot(g.position.x+5*j*c-p.x,g.position.z-5*j*s-p.z)<3){g.userData.wobble=1.4;n++}}
if(!n)return '';combo+=n;comboTime=1.6;shake=Math.min(1,.4+n*.06);return (last?last+' went flying!':n>3?'MEGA SLASH!':'WHACK!')+(combo>1?' ×'+combo:'')}
// a bonked bot tumbles through the air, lands, sits dizzy, then carries on
function botBonk(b,dt){let k=b.bonk;k.t+=dt;k.y-=24*dt;b.pos.x=Math.max(-57,Math.min(57,b.pos.x+k.x*dt));b.pos.z=Math.max(-57,Math.min(57,b.pos.z+k.z*dt));b.pos.y+=k.y*dt
if(b.pos.y<=0){b.pos.y=0;if(k.y<-6){k.y*=-.4;k.spin*=.5}else{k.y=0;k.down=(k.down||0)+dt}k.x*=k.y?.6:Math.exp(-dt*6);k.z*=k.y?.6:Math.exp(-dt*6)}
let r=b.root;r.position.copy(b.pos);r.rotation.x=k.down?-1.45*Math.max(0,1-Math.max(0,k.down-1)*3):r.rotation.x+k.spin*dt;if(k.down)r.position.y+=.22*Math.min(1,Math.abs(r.rotation.x));b.dot.position.set(b.pos.x,.03,b.pos.z);pose(r,b.clock,false,false,b.dir,!k.down)
if(k.down>1.35){r.rotation.x=0;b.bonk=null;b.goal=null;b.v=0}}
