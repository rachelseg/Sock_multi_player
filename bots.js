// Computer players. They follow the same platforms, jump, hop spinners, miss sometimes and restart at checkpoints.
let bots=[],botQueue=[],botsOn=true,placeTimer=0
try{botsOn=localStorage.sockBots!=='off'}catch{}
const botCast=[
{name:'Mochi',tint:'#ff8fc8',look:[1,5,5,1,0,0,0,0],outfit:{fit:'sweater:10:0',bottom:'jeans:7:0',phones:'phones:12:3'},sock:[4,1,1]},
{name:'Zippy',tint:'#ffcf3d',look:[3,1,0,3,4,2,0,0],outfit:{fit:'bighoodie:2:2',bottom:'cargos:14:0'},sock:[2,2,0]},
{name:'Pixel',tint:'#58d5ff',look:[0,3,4,4,5,4,0,0],outfit:{fit:'striped:15:4',bottom:'jeans:15:0',beanie:'beanie:6:0'},sock:[6,3,2]},
{name:'Waffles',tint:'#ff9852',look:[4,2,1,0,2,1,0,0],outfit:{fit:'cardigan:13:0',bottom:'sweats:12:0'},sock:[5,4,0]},
{name:'Comet',tint:'#b58cff',look:[5,4,0,2,3,3,0,0],outfit:{fit:'offshoulder:8:0',bottom:'flares:9:0'},sock:[1,4,1]},
{name:'Noodle',tint:'#6fe39a',look:[2,0,2,5,1,5,0,0],outfit:{fit:'cami:4:0',bottom:'pleated:14:0'},sock:[3,2,3]}]
// Merges a finished avatar into one mesh per moving part, so a crowd stays cheap to draw.
function bake(root){
let {body,legs,arms}=root.userData.rig,nodes=[body,...legs,...legs.map(l=>l.userData.knee),...arms,...arms.map(a=>a.userData.elbow)],stop=new Set(nodes)
root.updateMatrixWorld(true)
for(let node of nodes){
let pos=[],nor=[],col=[],idx=[],keep=[],inv=node.matrixWorld.clone().invert(),v=new T.Vector3(),c=new T.Color()
let put=(o,m)=>{let g=o.geometry,p=g.attributes.position,n=g.attributes.normal,k=g.attributes.color,N=new T.Matrix3().getNormalMatrix(m),start=pos.length/3,shade=o.material.map?.86:1,tone=o.userData.tone?new T.Color(o.userData.tone):o.material.color
for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(N).normalize();nor.push(v.x,v.y,v.z);c.copy(tone).multiplyScalar(shade);if(k&&o.material.vertexColors){c.r*=k.getX(i);c.g*=k.getY(i);c.b*=k.getZ(i)}col.push(c.r,c.g,c.b)}
if(g.index)for(let i=0;i<g.index.count;i++)idx.push(start+g.index.getX(i));else for(let i=0;i<p.count;i++)idx.push(start+i)}
let go=o=>{for(let q of o.children){if(stop.has(q))continue;if(q.isMesh){let m=inv.clone().multiply(q.matrixWorld);if(q.userData.decal)keep.push([q,m]);else{if(q.isInstancedMesh){let one=new T.Matrix4();for(let i=0;i<q.count;i++){q.getMatrixAt(i,one);put(q,m.clone().multiply(one))}}else put(q,m);q.geometry.dispose();q.material.dispose()}}go(q)}}
go(node)
for(let q of [...node.children])if(!stop.has(q))node.remove(q)
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx)
node.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.65,side:T.DoubleSide})))
for(let [q,m] of keep){m.decompose(q.position,q.quaternion,q.scale);node.add(q)}}}
function makeBot(cast,k){
let mine=[look,outfit,trial,color,pattern,face],root
try{lite=true;look=cast.look;outfit=cast.outfit;trial=null;[color,pattern,face]=cast.sock;root=group(0,0,0);root.userData.bot=true;buildPerson(root);bake(root)}
finally{lite=false;[look,outfit,trial,color,pattern,face]=mine}
sign(cast.name,2.95,root);root.children.at(-1).scale.set(1.7,.37,1)
let dot=mesh(new T.CircleGeometry(.5,20),ink,0,.02,0);dot.rotation.x=-Math.PI/2;dot.material.transparent=true;dot.material.opacity=.28
let at=Math.max(0,Math.min(LAST-1,checkpoint)),row=rows[at],b={...cast,root,dot,i:at,lane:(k-2.5)*.42,speed:rnd(5.6,7),skill:rnd(.8,.97),plan:[],wait:rnd(.3,1.6),clock:rnd(0,9),pos:new T.Vector3(),dir:0,hop:0}
b.at=spotOn(row,row.w>8?(k-2.5)*1.35+(k>2?.5:-.5):0,0,row.w>8?.3+(k%2)*.9:0);place(b,b.at);bots.push(b);let seat=crew.find(q=>q[0]===b.name);if(seat&&inRide())b.ride=seat[1];return b}
function startBots(){bots=[];botQueue=botsOn?botCast.slice(0,innerWidth<760?4:6).map((c,k)=>[c,k]):[];$('place').hidden=$('race').hidden=$('talk').hidden=!botsOn;$('phrases').hidden=true;$('chat').replaceChildren();ahead={};$('race').innerHTML='<i class="me"></i>'+botQueue.map(([c])=>`<i style="background:${c.tint}" title="${c.name}"></i>`).join('')}
const spotOn=(r,x=0,y=0,z=0)=>({r,x,y,z}),where=p=>[p.r.x+p.x,p.r.h+p.y,p.r.z+p.z]
function place(b,p){b.pos.set(...where(p))}
// a spot on top of platform r, as near to (x,z) as possible but a step in from the edge
function topSpot(r,x,z,inset){
x-=r.x;z-=r.z
if(r.shape==='ball'||r.disc){let lim=Math.max(.2,(r.disc||1.6*r.size)-inset),d=Math.hypot(x,z)||1,k=Math.min(1,lim/d);return spotOn(r,x*k,0,z*k)}
let c=Math.cos(r.angle||0),n=Math.sin(r.angle||0),w=Math.max(.1,(r.shape==='pencil'?3.2:r.w/2)-inset),l=Math.max(.1,(r.shape==='pencil'?.95:r.l/2)-inset*.8),u=Math.max(-w,Math.min(w,x*c-z*n)),v=Math.max(-l,Math.min(l,x*n+z*c));return spotOn(r,u*c+v*n,0,-u*n+v*c)}
function planNext(b){
let r=rows[b.i],n=rows[b.i+1],L=b.lane,out=[],go=(kind,to)=>out.push({kind,to})
if(!n)return
if(b.i===LAST){if(!off)return;go('walk',spotOn(r,L,0,-9.5));go('jump',spotOn(n,L*.8,0,.4))}
else if(n.path){for(let p of n.path)go('walk',spotOn(n,p[0],p[1],p[2]));go('walk',spotOn(n,0,0,0))}
else if(n.link===1){go('walk',spotOn(n,L,n.low-n.h,3.2));go('walk',spotOn(n,L,0,2.1));go('walk',spotOn(n,L,0,.3))}
else if(n.link===2){go('walk',spotOn(n,L*.35,n.low-n.h,2.66));go('climb',spotOn(n,L*.35,0,2.66));go('walk',spotOn(n,L*.35,0,1.3))}
else if(n.link&&n.hasBelt){go('walk',spotOn(n,L*.7,0,2.5));go('jump',spotOn(n,L*.7,0,.3));go('jump',spotOn(n,L*.7,0,-2))}
else if(n.link)go('walk',spotOn(n,L,0,.5))
else{let near=topSpot(r,n.x+L,n.z,.35),land=topSpot(n,where(near)[0]*.5+(n.x+L)*.5,where(near)[2],n.i===LAST?1:.6);near=topSpot(r,where(land)[0],where(land)[2],.35);go('walk',near);go('jump',land);if(n.i===LAST)go('walk',spotOn(n,L*3.4,0,6+(b.lane>0?1:0)));else if(!n.shape)go('walk',spotOn(n,L,0,0))}
b.plan=out}
function reset(b,i){b.i=Math.max(0,i);b.plan=[];b.fall=null;b.seg=null;b.hop=0;b.wait=rnd(.5,1.3);let r=rows[b.i];b.at=spotOn(r,r.w>8?b.lane*2:0,0,r.w>8?.4:0);place(b,b.at)}
function botTick(dt){
if(botQueue.length&&(placeTimer-=dt)<0){placeTimer=.12;makeBot(...botQueue.shift())}
for(let b of bots){
b.clock+=dt;if(b.ride!=null){if(!party)b.i=step;continue}
if(party){if(act?.kind==='scene'&&act.cast.includes(b))continue;botParty(b,dt);continue}
let lead=b.i-step,jumping=false,climbing=false,moving=false,far=Math.abs(b.pos.z-hero.position.z)>52
if(lead<-14&&far&&!b.done)reset(b,step-9)
if(b.done){b.root.visible=b.dot.visible=false;continue}
if(b.fall){b.fall.v-=25*dt;b.pos.x+=b.fall.x*dt;b.pos.z+=b.fall.z*dt;b.pos.y+=b.fall.v*dt;b.fall.t-=dt;jumping=true;if(b.fall.t<0)reset(b,Math.floor(b.i/5)*5)}
else{
let pace=b.speed*(lead>8?.5:lead>3?.82:lead<-6?1.6:lead<-2?1.18:1)
if(!b.seg&&(b.wait-=dt)<=0&&(lead<16||b.i===LAST&&off)){
if(!b.plan.length)planNext(b)
let s=b.plan.shift();if(s){let A=where(b.at),B=where(s.to),d=Math.hypot(A[0]-B[0],A[2]-B[2]);b.seg={...s,from:b.at,t:0,time:s.kind==='climb'?Math.max(.2,(B[1]-A[1])/4.6):s.kind==='jump'?Math.max(.62,d/7.4):Math.max(.03,d/pace),up:1.35+Math.max(0,B[1]-A[1])*.6,miss:s.kind==='jump'&&b.i<LAST&&!s.to.r.hasBelt&&Math.random()>b.skill+(1-b.skill)*.7}
if(s.kind==='jump'&&!s.to.r.hasBelt&&!b.ready){b.ready=true;b.plan.unshift(s);b.seg=null;b.wait=rnd(.02,.45)}else b.ready=false}}
if(b.seg){let s=b.seg;s.t+=dt;let q=Math.min(1,s.t/s.time),A=where(s.from),B=where(s.to),dx=B[0]-A[0],dz=B[2]-A[2];moving=true
b.pos.set(A[0]+dx*q,A[1]+(B[1]-A[1])*q,A[2]+dz*q);if(Math.hypot(dx,dz)>.05)b.dir=Math.atan2(-dx,-dz)
if(s.kind==='jump'){jumping=true;b.pos.y+=4*s.up*q*(1-q);if(s.miss&&q>.6){b.fall={x:dx/s.time*.35,z:dz/s.time*.35,v:-2,t:1.5};if(!far)talkAbout('ifell',b,false);b.seg=null}}
if(s.kind==='climb'){climbing=true;b.dir=0}
if(b.seg&&q>=1){b.at=s.to;b.seg=null;if(s.to.r.i!==b.i&&!b.plan.length||s.to.r.i>b.i&&s.kind==='jump'&&!s.to.r.hasBelt)b.i=s.to.r.i;if(b.i===LAST+1)b.done=true}
}else place(b,b.at)
// traps
let r=(b.seg?.to||b.at).r;if(!jumping&&!climbing&&b.hop<=0){let x=b.pos.x-r.x,z=b.pos.z-r.z,close=9,on=Math.abs(z)<r.l/2&&Math.abs(b.pos.y-r.h)<.4
if(on&&r.bar)close=Math.abs(z*Math.cos(r.bar.rotation.y)+x*Math.sin(r.bar.rotation.y));if(on&&r.beam)close=Math.abs(z-r.beam.position.z)
if(close<.75&&!b.judged){b.judged=true;if(Math.random()<b.skill+.04)b.hop=.55;else b.doomed=true}
if(close>1.1)b.judged=b.doomed=false
if(b.doomed&&close<.3){b.doomed=b.judged=false;let d=Math.hypot(x,z)||1;b.fall={x:(z/d+x/d*.7)*9,z:(-x/d+z/d*.7)*9,v:5,t:1.6};b.seg=null}}
if(b.hop>0){b.hop-=dt;let q=1-Math.max(0,b.hop)/.55;b.pos.y+=4*1.05*q*(1-q);jumping=true}
if(b.i===LAST&&!b.seg&&!off){let q=(b.clock*1.3)%1;b.pos.y+=1.1*4*q*(1-q);jumping=q>.05&&q<.95;b.dir=b.clock*2}}
b.root.visible=!far;b.dot.visible=!far&&!jumping&&!climbing&&!b.fall
b.root.position.copy(b.pos);b.dot.position.set(b.pos.x,b.pos.y+.03,b.pos.z)
if(!far)pose(b.root,b.clock,moving&&!jumping,climbing,b.dir,jumping)}
if(botsOn)talkTick(dt)
if((botTick.t=(botTick.t||0)-dt)<0&&botsOn){botTick.t=.2;let mine=party?LAST+2:step-hero.position.z*.001,all=bots.map(b=>b.done?LAST+1:b.i-b.pos.z*.001),n=1+all.filter(v=>v>mine).length
if(!party)$('place').textContent=n+['th','st','nd','rd'][n>3?0:n]+' of '+(bots.length+botQueue.length+1)
let dots=$('race').children,pct=v=>Math.max(0,Math.min(100,v/LAST*100))+'%';if(dots[0]){dots[0].style.left=pct(party?LAST:step);bots.forEach((b,k)=>{if(dots[k+1])dots[k+1].style.left=pct(b.i)})}}}
function botParty(b,dt){
if(!b.party){b.party=true;b.done=false;b.pos.set(rnd(-14,14),0,rnd(-12,10));b.goal=null;b.v=0}
if(!b.checkWait||(b.checkWait-=dt)<0){b.checkWait=1;strollCheck(b)}
if(b.bonk)return botBonk(b,dt);if(b.calling!=null)return botComing(b,dt)
if(!b.goal||(b.wait-=dt)<0){b.goal=strollGoal(b);b.wait=rnd(1.5,5);if(Math.random()<.5&&!b.pos.y&&inMeadow(b.pos))b.v=9}
let dx=b.goal[0]-b.pos.x,dz=b.goal[1]-b.pos.z,d=Math.hypot(dx,dz),moving=d>.5
let pace=inMeadow(b.pos)?5:2.2;if(moving){b.pos.x+=dx/d*dt*pace;b.pos.z+=dz/d*dt*pace;b.dir=Math.atan2(-dx,-dz);if(!b.pos.y)keepOffFurniture(b.pos,.38)}else {if(inMeadow(b.pos))b.dir=b.clock*3;else if(Math.hypot(hero.position.x-b.pos.x,hero.position.z-b.pos.z)<7)b.dir=Math.atan2(b.pos.x-hero.position.x,b.pos.z-hero.position.z)}
for(let s of springs)if(Math.hypot(b.pos.x-s.position.x,b.pos.z-s.position.z)<2.8&&b.pos.y<.3&&b.v<=0)b.v=17
b.v-=24*dt;b.pos.y=Math.max(0,b.pos.y+b.v*dt);if(!b.pos.y)b.v=0
b.root.visible=b.dot.visible=b.pos.distanceTo(hero.position)<75;b.root.position.copy(b.pos);b.dot.position.set(b.pos.x,inMeadow(b.pos)?.03:.12,b.pos.z);pose(b.root,b.clock,moving&&!b.pos.y,false,b.dir,b.pos.y>.05);b.root.userData.rig.body.scale.setScalar(botSize());b.root.userData.rig.body.position.set(0,0,0);b.root.userData.rig.body.rotation.x=0}
