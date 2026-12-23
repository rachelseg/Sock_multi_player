// The stroller: one, two or three seats, depending on how many little ones are riding.
let strolled=[],stroller=null,strollNext=[],strollerAt=null
const isStrolled=id=>strolled.includes(id),withIds=()=>[...heldIds(),...strolled],withKids=()=>withIds().map(id=>folk.find(f=>f.id===id)).filter(Boolean)
const seatX=(i,n)=>(i-(n-1)/2)*.66
function buildStroller(n){let g=group(0,0,0,townRoot),w=n*.66,made=lite,tints=['#38bdf8','#ff8fc8','#a7e36b'],bar='#3a3550';lite=true;try{
for(let j of [-1,1]){strand(g,[[j*(w/2+.03),.2,.42],[j*(w/2+.03),.5,.1],[j*(w/2+.03),.85,-.42],[j*(w/2+.03),1.1,-.74]],.03,bar);strand(g,[[j*(w/2+.03),.5,.12],[j*(w/2+.03),.32,-.16],[j*(w/2+.03),.2,-.4]],.03,bar)
for(let z of [.45,-.42]){let q=tube(g,j*(w/2+.06),z>0?.17:.2,z,z>0?.17:.2,.09,'#1d1b26');q.rotation.z=PI/2;let h=tube(g,j*(w/2+.115),z>0?.17:.2,z,.08,.03,'#ffd34d');h.rotation.z=PI/2}}
let handle=tube(g,0,1.1,-.74,.045,w+.1,'#ff8a5c');handle.rotation.z=PI/2;slab(g,0,.2,-.42,w,.035,.05,bar,.01);slab(g,0,.24,0,w-.04,.12,.5,'#6d6488',.05)
for(let i=0;i<n;i++){let c=tints[i],q=group(seatX(i,n),0,0,g);slab(q,0,.52,.02,.58,.1,.5,c,.05);let b=slab(q,0,.84,-.27,.58,.66,.09,c,.06);b.rotation.x=-.2;for(let j of [-1,1])slab(q,j*.29,.68,-.02,.05,.24,.44,dark(c,.82),.02)
let hood=both(mesh(new T.SphereGeometry(.42,18,9,0,PI,0,PI*.5),c,0,1.13,-.3,q));hood.rotation.set(-.12,PI,0);hood.scale.set(.78,.72,.95);for(let k=0;k<3;k++)turn(hoop(q,0,1.13,-.3-k*.12,.325-.05*k*k*.5,.014,'#ffffff',PI),0,0,0)
slab(q,0,.72,.27,.6,.07,.07,dark(c,.7),.03);slab(q,0,.3,.38,.5,.05,.2,dark(c,.75),.02);motif(q,0,.4,.29,.08,'star','#fff3b8')}
let cup=tube(g,w/2-.12,1.17,-.7,.06,.14,'#ffffff');cup.material&&tube(g,w/2-.12,1.25,-.7,.065,.03,'#ff8a5c')}finally{lite=made}fuse(g);return {g,n}}
function dropStroller(){if(stroller){stroller.g.removeFromParent();clearModel(stroller.g);stroller=null}strollerAt=null}
function resetStroller(){strolled=[];strollNext=[];stroller=null;strollerAt=null}
// build the right size whenever the number of riders changes
function needStroller(n=strolled.length){if(!n)return dropStroller();if(!stroller||stroller.n!==n||stroller.g.parent!==townRoot){if(stroller){stroller.g.removeFromParent();clearModel(stroller.g)}stroller=buildStroller(n)}return stroller}
function parkStroller(x,y,z,h){strollerAt=[x,y,z,h];if(stroller){stroller.g.position.set(x,y,z);stroller.g.rotation.y=h;stroller.g.visible=true}}
const pushSpot=h=>{let p=hero.position;return [p.x+Math.sin(h)*1.42,p.z+Math.cos(h)*1.42]}
function strollerFrame(dt){if(!strolled.length&&!act?.stroll){if(stroller)dropStroller();return}needStroller(act?.stroll||strolled.length);if(act?.parks)return;let p=hero.position,rig=hero.userData.rig
if(gear==='car'&&vehicle||gear==='carpet'&&vehicle||act?.car){stroller.g.visible=false;strollerAt=null;return}
if(act&&strollerAt)return void(stroller.g.visible=true)
let h=rig.body.rotation.y,[x,z]=pushSpot(h),q={x,y:0,z};keepOut(q,.4);keepOffFurniture(q,.3);let wet0=waterAt(q)?.depth||waterAt(p)?.depth;if(wet0&&strollerAt&&Math.hypot(strollerAt[0]-p.x,strollerAt[2]-p.z)<30)return
let k=strollerAt&&Math.hypot(strollerAt[0]-q.x,strollerAt[2]-q.z)<4?Math.min(1,dt*16):1,a=strollerAt||[q.x,0,q.z,h],dh=((h-a[3]+PI)%(2*PI)+2*PI)%(2*PI)-PI;parkStroller(a[0]+(q.x-a[0])*k,p.y,a[2]+(q.z-a[2])*k,a[3]+dh*k)
if(!act&&!swimming){for(let i of [0,1])arm(rig,i,-1.0,0,-.08);for(let m of rig.arms)if(m.userData.sock)m.userData.sock.visible=false}}
// where seat number i is, in the world
function strollerSeat(i,n=stroller?.n||1){let [x,y,z,h]=strollerAt||[hero.position.x,0,hero.position.z,0],sx=seatX(i,n);return [x+Math.cos(h)*sx,y+.6,z-Math.sin(h)*sx,h]}
function sitStroller(f){let i=strolled.indexOf(f.id);if(gear==='car'&&vehicle)return rideAlong(f);if(gear==='carpet'&&vehicle){let v=new T.Vector3(seatX(i,strolled.length),.08,1.05).applyMatrix4(vehicle.matrixWorld);pt(f,v.x,v.y,v.z,angle+PI,'sit',f.clock);f.dot.visible=false;f.tag.visible=false;return}
let [x,y,z,h]=strollerSeat(i),r=pt(f,x,y,z,h,'sit',f.clock),t=f.clock+i*2,nap=f.p.need!=='food'&&!f.p.need&&t%40>26;r.arms.forEach((m,j)=>m.rotation.set(f.p.need?-2.2+Math.sin(t*11+j)*.3:nap?-.6:-1-.6*Math.max(0,Math.sin(t*2.1+j*2)),0,0));if(nap){r.head.rotation.x=.3;r.head.rotation.z=.18;if((f.zz=(f.zz||0)-.016)<0){f.zz=1.6;floaty(x,1.7,z,'💤',.32,1.4)}}r.legs.forEach((l,j)=>l.rotation.x+=nap?0:Math.sin(t*4+j*PI)*.12);f.dot.visible=false;f.tag.visible=false}
function outOfStroller(id){strolled=strolled.filter(q=>q!==id)}
// lift one little one into the stroller and click the belt
function rollIn(f){f=again(f);if(!f||strolled.length>2)return;let id=f.id,p=hero.position,h=hero.userData.rig.body.rotation.y,held0=isHeld(id),P=held0?packAt(f)[0]:null,n=strolled.length+1,s=sizeAt(ageOf(f.p)),x=p.x,z=p.z,old=strollerAt,first=!strolled.length
let room=insideOf(p),[sx,sz]=pushSpot(h),q={x:sx,y:0,z:sz};keepOut(q,.5);if(room)keepOffFurniture(q,.4);if(old)q={x:old[0],z:old[2]}
play({keep:true,carry:true,parks:true,stroll:n,cast:[f],long:2.7,start(a){a.w=P?[P.x,P.y+.8*s,P.z]:[f.pos.x,.3,f.pos.z];needStroller(n);parkStroller(q.x,0,q.z,old?old[3]:h);if(first)burst(vec(q.x,1,q.z))},
frame(a,u){let k=ease(clamp01((u-.25)/1)),[tx,ty,tz,H]=strollerSeat(n-1,n),face0=Math.atan2(q.x-x,q.z-z),r=pt(hero,x,0,z,face0,'stand',u),lean=Math.sin(PI*clamp01((u-.1)/2.2));r.body.rotation.x=.28*lean;pt(f,a.w[0]+(tx-a.w[0])*k,a.w[1]+(ty-a.w[1])*k+Math.sin(PI*k)*.55,a.w[2]+(tz-a.w[2])*k,H,'sit',u).arms.forEach((m,i)=>m.rotation.set(-1.2-.5*Math.sin(PI*k),0,0));f.dot.visible=false;let w=k>=1&&u<1.9?Math.sin(u*14)*.12:0;arm(r,0,-1.25-.3*Math.sin(PI*k)+w,.12,-.25);arm(r,1,-1.25-.3*Math.sin(PI*k)-w,-.12,-.25);if(u>1.9&&!a.ck){a.ck=1;floaty(tx,1.8,tz,'✨',.5,1)}},
cam:()=>[(x+q.x)/2+2.6,3,(z+q.z)/2+4.3,(x+q.x)/2,.95,(z+q.z)/2],say:[[.3,()=>sayWords(some(['Into the stroller you go!','Ready to roll?','Front row seat for you!']))],[2,()=>sayWords('Click!')]],
end(){letGo(id);if(!isStrolled(id))strolled.push(id);f.p.spot=null;angle=facing=h-PI;if(!life.did.stroll){life.did.stroll=1;keepLife();say(n===1?'Push it anywhere. It grows when more little ones ride!':n===2?'It’s a double stroller now!':'It’s a triple stroller now!',3)}else if(n>1)say(n===2?'👶👶 Double stroller!':'👶👶👶 Triple stroller!',2)}})}
// who the stroller button is about: whoever isn't riding or being carried yet, or else someone you carry
function strollerPick(){if(strolled.length>2)return null;let out=littleOnes().filter(k=>!isHeld(k.id)&&!isStrolled(k.id)),far=k=>folk.find(f=>f.id===k.id)?.pos.distanceTo(hero.position)??999;return out.sort((a,b)=>far(a)-far(b))[0]||littleOnes().find(k=>k.id===(holding2||holding))||null}
function strollerTap(){if(!run||act||quest||inRide()&&(equip('walk'),hero.position.y=0,false))return;let k=strollerPick();if(!k)return;let here0=folk.some(f=>f.id===k.id),f=actor(kidPerson(k));isHeld(k.id)?rollIn(f):fetchKid(f,here0,null,true)}
$('roll').onclick=strollerTap
