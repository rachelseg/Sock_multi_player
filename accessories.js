// Sculpted accessories. Loaded after runner.js and before obby.js.
// Each design gets m (main color), a (trim color) and the avatar parts to attach to.
// Hair is close to a ball of radius HAIR around (0,.1,0) in head space.
const HAIR=.455
catalog.push(...[
['beanie','head','Chunky beanie','🧶',4],['clips','head','Butterfly clips','🦋',3],['headshades','head','Sunnies on top','😎',4],
['bag','extra','Shoulder bag','👜',5],['armwarmers','extra','Arm warmers','🧤',4],['bracelets','extra','Bracelet stack','📿',2],['buddy','extra','Shoulder bunny','🐇',6],['flutter','extra','Butterfly aura','✨',7],
['warmers','extra','Leg warmers','🧦',4],['belt','extra','Star belt','⭐',3]
].map(([id,slot,name,icon,price])=>({id,slot,name,icon,price})))
categories.extra='Extras'
const dark=(c,n=.6)=>new T.Color(c).multiplyScalar(n),pale=(c,n=.5)=>new T.Color(c).lerp(new T.Color('white'),n)
const shiny=(o,r=.22,metal=0)=>{o.material.roughness=r;o.material.metalness=metal;return o}
const glow=(o,c,n=.7)=>{o.material.emissive.set(c);o.material.emissiveIntensity=n;return o}
const both=o=>{o.material.side=T.DoubleSide;return o}
const turn=(o,x=0,y=0,z=0)=>{o.rotation.set(x,y,z);return o}
const lathe=(p,x,y,z,pts,c,from=0,arc=Math.PI*2)=>both(mesh(new T.LatheGeometry(pts.map(([r,h])=>new T.Vector2(r,h)),40,from,arc),c,x,y,z,p))
const hoop=(p,x,y,z,r,t,c,arc=Math.PI*2)=>mesh(new T.TorusGeometry(r,t,10,40,arc),c,x,y,z,p)
const tube=(p,x,y,z,r,h,c,r2=r)=>mesh(new T.CylinderGeometry(r,r2,h,24),c,x,y,z,p)
// a headband over the top of the hair, ear to ear
const band=(p,t,c,r=HAIR)=>hoop(p,0,.1,.03,r,t,c,Math.PI)
// a mount on the hair: local z points straight out
function spot(p,x,y,z,r=HAIR){let v=new T.Vector3(x,y,z).normalize(),g=group(v.x*r,.1+v.y*r,v.z*r,p);let side=new T.Vector3(v.z,0,-v.x).normalize();g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(side,new T.Vector3().crossVectors(v,side),v));return g}
// soft extruded cut-out
function puff(p,x,y,z,shape,depth,c,bevel=.012){let g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:10});g.translate(0,0,-depth/2);return mesh(g,c,x,y,z,p)}
function heartShape(r){let s=new T.Shape();s.moveTo(0,-r);s.bezierCurveTo(-r*1.7,r*.1,-r*.9,r*1.25,0,r*.45);s.bezierCurveTo(r*.9,r*1.25,r*1.7,r*.1,0,-r);return s}
function starShape(r,n=5,inner=.5){let s=new T.Shape();for(let i=0;i<=n*2;i++){let q=i*Math.PI/n,k=i%2?r*inner:r;s[i?'lineTo':'moveTo'](Math.sin(q)*k,Math.cos(q)*k)}return s}
function wingShape(w,h,low){let s=new T.Shape();s.moveTo(0,0);if(low){s.bezierCurveTo(w*.5,-h*.05,w*1.05,-h*.35,w*.8,-h*.75);s.bezierCurveTo(w*.65,-h*1.1,w*.25,-h*.85,0,0)}else{s.bezierCurveTo(w*.15,h*.7,w*.7,h*1.15,w,h*.95);s.bezierCurveTo(w*1.18,h*.6,w*.85,h*.05,0,0)}return s}
const heart=(p,x,y,z,r,c,d=.02)=>shiny(puff(p,x,y,z,heartShape(r),d,c,r*.18))
const starry=(p,x,y,z,r,c,d=.02)=>shiny(puff(p,x,y,z,starShape(r),d,c,r*.16))
const gem=(p,x,y,z,r,c)=>{let o=shiny(mesh(new T.OctahedronGeometry(r,0),c,x,y,z,p),.08);o.material.flatShading=true;o.scale.z=.6;return o}
// many small balls drawn as one object
function beads(p,pts,r,c){let o=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshStandardMaterial({color:c,roughness:.18}),pts.length),q=new T.Matrix4();pts.forEach(([x,y,z],i)=>{let k=Array.isArray(r)?r[i]:r;o.setMatrixAt(i,q.makeScale(k,k,k).setPosition(x,y,z))});p.add(o);return o}
// soft fur: one mesh of fine spikes over an egg shape
function fluff(p,x,y,z,w,h,d,n,len,c){
let pos=[],nor=[],v=new T.Vector3(),u=new T.Vector3(),s=new T.Vector3(),core=oval(x,y,z,w,h,d,c,p)
for(let i=0;i<n;i++){let q=1-2*(i+.5)/n,f=Math.sqrt(1-q*q),t=i*2.39996;v.set(f*Math.cos(t),q,f*Math.sin(t));u.set(-v.z,.01,v.x).normalize();s.crossVectors(v,u)
let base=[v.x*w*.94,v.y*h*.94,v.z*d*.94],l=len*(.7+.6*((i*7)%10)/10),tip=[v.x*(w+l),v.y*(h+l)-l*.35,v.z*(d+l)],r=len*.42
for(let k=0;k<3;k++){for(let m of [k,k+1]){let e=m*2.0944;pos.push(...base.map((b,j)=>b+r*(u.getComponent(j)*Math.cos(e)+s.getComponent(j)*Math.sin(e))))}pos.push(...tip);for(let m=0;m<3;m++)nor.push(v.x,v.y,v.z)}}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));let o=both(mesh(g,c,x,y,z,p));o.material.roughness=1;return core}
// tapered tube along a curve
function horn(p,pts,radius,c,N=26,M=14){
let g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),N,1,M,false),curve=g.parameters.path,v=g.attributes.position
for(let i=0;i<=N;i++){let o=curve.getPointAt(i/N),r=radius(i/N);for(let j=0;j<=M;j++){let k=i*(M+1)+j;v.setXYZ(k,o.x+(v.getX(k)-o.x)*r,o.y+(v.getY(k)-o.y)*r,o.z+(v.getZ(k)-o.z)*r)}}
g.computeVertexNormals();return both(mesh(g,c,0,0,0,p))}
// ribbon bow: two folded loops, tails and a knot, in local x/y facing z
function ribbon(p,x,y,z,s,c,a,tails=true){
let g=group(x,y,z,p);g.scale.setScalar(s)
for(let j of [-1,1]){
let loop=new T.Shape();loop.moveTo(0,-.05);loop.bezierCurveTo(j*.3,-.2,j*.95,-.62,j*1.02,-.2);loop.bezierCurveTo(j*1.08,.1,j*1.08,.3,j*.98,.52);loop.bezierCurveTo(j*.8,.75,j*.3,.25,0,.08)
turn(puff(g,0,0,0,loop,.13,c,.07),0,-j*.25,0)
let fold=new T.Shape();fold.moveTo(j*.16,0);fold.bezierCurveTo(j*.4,-.1,j*.72,-.28,j*.8,-.05);fold.bezierCurveTo(j*.84,.1,j*.8,.34,j*.7,.34);fold.bezierCurveTo(j*.5,.24,j*.3,.1,j*.16,0)
turn(puff(g,0,0,.1,fold,.04,dark(c,.72),.03),0,-j*.25,0)
if(tails){let t=new T.Shape();t.moveTo(j*.02,-.02);t.bezierCurveTo(j*.2,-.5,j*.25,-.9,j*.62,-1.42);t.lineTo(j*.4,-1.32);t.lineTo(j*.2,-1.5);t.bezierCurveTo(j*.02,-1,0,-.5,-j*.1,-.05);puff(g,0,0,-.05,t,.05,dark(c,.88),.03)}}
shiny(slab(g,0,.02,.13,.36,.38,.3,a||pale(c,.25),.14));return g}
function butterfly(p,x,y,z,s,c,a){let g=group(x,y,z,p);g.scale.setScalar(s)
for(let j of [-1,1]){let side=group(0,0,0,g);side.rotation.y=-j*.55;side.scale.x=j
for(let low of [0,1]){let o=both(shiny(puff(side,0,0,0,wingShape(1,low?.8:.95,low),.05,low?pale(c,.25):c,.03),.25));let i=puff(side,.12,low?-.1:.1,.055,wingShape(.6,low?.5:.6,low),.02,a,.01);both(i)}
strand(g,[[0,.1,0],[j*.12,.45,.05],[j*.3,.62,.08]],.022,'#2a2333')}
oval(0,0,.04,.07,.34,.07,'#2a2333',g);return g}
function flowerHead(p,x,y,z,r,c,a){let g=group(x,y,z,p);for(let layer of [0,1])for(let i=0;i<6-layer;i++){let q=i*Math.PI*2/(6-layer)+layer*.4,k=r*(layer?.62:1),o=mesh(new T.SphereGeometry(1,10,7),layer?pale(c,.35):c,Math.cos(q)*k*.62,Math.sin(q)*k*.62,.012+layer*.03,g);o.scale.set(k*.5,k*.36,r*.14);o.rotation.set(0,0,q);o.rotateY(-.35)}
beads(g,[[0,0,.06],...[0,1,2,3,4].map(i=>[Math.cos(i*1.257)*r*.16,Math.sin(i*1.257)*r*.16,.05])],r*.11,a);return g}
const leaf=(p,x,y,z,r,q)=>{let o=oval(x,y,z,r,r*.42,r*.12,'#4c9d5b',p);o.rotation.z=q;return o}
const knit=o=>wear(o,'knit')
// chain that hangs across the chest
const chain=(w,drop,n,lift=0)=>Array.from({length:n},(_,i)=>{let q=i/(n-1)*2-1,y=1.635+lift-drop*(1-q*q);return [q*w,y,(y>1.6?.1:.12+Math.min(.075,(1.6-y)*.85))*Math.sqrt(1-q*q*.72)+(drop>.1?.035*(1-q*q):.03)]})
const lens=(p,x,y,z,w,h,c,o=1)=>{let l=shiny(oval(x,y,z,w,h,.012,c,p),.05);l.material.transparent=o<1;l.material.opacity=o;l.userData.decal=o<1;return l}
function glasses(p,w,h,t,frame,glassColor,see=1){
for(let j of [-1,1]){let r=hoop(p,j*.128,.006,.348,1,t/w,frame);r.scale.set(w,h,w);turn(r,0,j*.22,0);lens(p,j*.128,.006,.345,w*.97,h*.97,glassColor,see).rotation.y=j*.22
if(see===1)turn(block(j*.128-.03,.03,.362,.016,h*.8,.004,'#ffffff',p),0,j*.22,-.5)
strand(p,[[j*(.128+w*.95),.02,.335],[j*.325,.03,.24],[j*.36,.03,.02]],t*.8,frame)}
strand(p,[[-.128+w*.9,.02,.355],[0,.045,.368],[.128-w*.9,.02,.355]],t*.85,frame)}

const accessories={
cap({m,a,head}){
let shell=lathe(head,0,.1,0,[[0,.5],[.13,.485],[.25,.435],[.36,.345],[.44,.23],[.478,.1],[.482,.06]],m);
lathe(head,0,.1,0,[[.484,.055],[.492,.075],[.487,.1]],a)
for(let i=0;i<6;i++){let q=i*Math.PI/3+.52;strand(head,[[0,.603,0],[.255*Math.sin(q),.543,.255*Math.cos(q)],[.445*Math.sin(q),.33,.445*Math.cos(q)],[.487*Math.sin(q),.17,.487*Math.cos(q)]],.005,dark(m,.65));ball(.37*Math.sin(q+.5),.44,.37*Math.cos(q+.5),.015,a,head)}
ball(0,.606,0,.034,a,head)
let brim=group(0,.17,0,head);brim.rotation.x=.14
lathe(brim,0,0,0,[[.45,.012],[.58,.022],[.7,.002],[.755,-.03],[.75,-.045],[.7,-.018],[.58,.002],[.45,-.008]],m,-.92,1.84)
for(let r of [.56,.63,.7])lathe(brim,0,0,0,[[r,.024-.13*(r-.56)],[r+.008,.024-.13*(r-.56)]],a,-.86,1.72)
let patch=group(0,.36,.43,head);patch.rotation.x=-.5;shiny(tube(patch,0,0,0,.115,.03,a)).rotation.x=Math.PI/2;starry(patch,0,0,.025,.075,m)},
ears({m,a,head}){
band(head,.022,dark(m,.75))
for(let j of [-1,1]){let g=group(j*.265,.46,.05,head);g.rotation.set(-.08,j*.25,-j*.42)
let s=new T.Shape();s.moveTo(-.15,-.04);s.bezierCurveTo(-.14,.12,-.06,.27,0,.31);s.bezierCurveTo(.06,.27,.14,.12,.15,-.04);s.quadraticCurveTo(0,-.09,-.15,-.04)
puff(g,0,0,0,s,.05,m,.035);let i=puff(g,0,.02,.055,s,.01,a,.012);i.scale.set(.62,.68,1)
fluff(g,0,.0,.075,.075,.05,.02,46,.06,pale(m,.7))
for(let k=0;k<3;k++)strand(g,[[-.1+k*.02,.02,.05],[-.12+k*.03,.12,.05],[-.05+k*.03,.23,.04]],.008,dark(m,.8))
let bow=ribbon(g,j*.02,-.07,.1,.085,a,m,false);bow.rotation.z=j*.2}
let bell=group(.38,.33,.2,head);shiny(ball(0,0,0,.045,'#ffcf47',bell),.15);shiny(hoop(bell,0,0,0,.046,.007,'#c98f1e')).rotation.x=Math.PI/2},
halo({m,a,head}){
let g=group(0,.78,-.04,head);g.rotation.x=.16
glow(turn(hoop(g,0,0,0,.36,.034,m),Math.PI/2),m,.55);glow(turn(hoop(g,0,0,0,.36,.046,'#ffffff'),Math.PI/2),'#ffffff',.15).scale.z=.3
beads(g,Array.from({length:20},(_,i)=>[.42*Math.cos(i*.314),.0,.42*Math.sin(i*.314)]),.017,'#fffaf0')
for(let i=0;i<8;i++){let q=i*Math.PI/4,o=glow(starry(g,.42*Math.sin(q),i%2?.05:-.05,.42*Math.cos(q),i%2?.05:.075,a),a,.35);o.rotation.y=q}
for(let j of [-1,1])for(let k=0;k<3;k++)turn(both(puff(g,j*(.4+k*.06),.02+k*.03,-.06,wingShape(.24-.03*k,.13,0),.012,pale(m,.75),.008)),0,j<0?Math.PI:0,.1*k)},
tiara({m,a,head}){
let g=group(0,.36,.04,head);g.rotation.x=.12
shiny(turn(hoop(g,0,0,0,.4,.018,m),Math.PI/2),.15,.35);shiny(turn(hoop(g,0,.06,0,.385,.009,m),Math.PI/2),.15,.35)
for(let i=-5;i<=5;i++){let q=i*.24,x=.395*Math.sin(q),z=.395*Math.cos(q),h=.3-.042*Math.abs(i),p=group(x,0,z,g);p.rotation.y=q
for(let j of [-1,1])shiny(strand(p,[[j*.045,.01,0],[j*.055,h*.45,.012],[j*.012,h*.72,.01],[0,h,0]],.009,m),.15,.35)
gem(p,0,h*.4,.016,i%2?.027:.038,a);ball(0,h+.018,0,i%2?.016:.024,'#fffaf0',p)}
beads(g,Array.from({length:23},(_,i)=>{let q=(i-11)*.115;return [.412*Math.sin(q),.03,.412*Math.cos(q)]}),.012,'#fffaf0')
heart(g,0,.13,.42,.05,a)},
bunny({m,a,head}){
band(head,.024,m)
for(let j of [-1,1]){let bent=j>0,line=bent?[[.17,.5,.03],[.24,.8,.05],[.37,.95,.08],[.52,.8,.14]]:[[-.17,.5,.03],[-.22,.75,.02],[-.27,1,0],[-.27,1.2,-.03]]
let ear=horn(head,line,q=>.035+.075*Math.sin(Math.PI*Math.min(1,q*.93+.07))**.75,m);
let inner=horn(head,line.map(([x,y,z])=>[x,y,z+.045]),q=>.004+.047*Math.sin(Math.PI*q)**.8,a)
fluff(head,j*.17,.52,.05,.07,.05,.06,50,.045,pale(m,.6))}
let b=ribbon(head,-.05,.57,.12,.15,a,m);b.rotation.x=-.45},
phones({m,a,head}){
let top=hoop(head,0,.1,.03,HAIR+.055,.045,m,Math.PI);top.scale.z=1.7;shiny(top,.3)
let pad=hoop(head,0,.1,.03,HAIR+.02,.035,a,Math.PI*.6);pad.rotation.z=Math.PI*.2;pad.scale.z=1.6
for(let j of [-1,1]){
shiny(slab(head,j*(HAIR+.055),.12,.03,.045,.2,.09,'#d9dbe6',.02),.2,.4)
let c=group(j*(HAIR+.045),-.03,.03,head);c.rotation.z=-j*Math.PI/2
lathe(c,0,-.055,0,[[.1,-.03],[.165,-.025],[.185,.0],[.185,.035],[.16,.055],[.1,.05]],dark(a,.9))
shiny(lathe(c,0,-.005,0,[[.175,0],[.19,.02],[.192,.07],[.17,.105],[.12,.12],[0,.122]].map(([r,h])=>[r,-h]).map(([r,h])=>[r,-h]),m),.25)
glow(turn(hoop(c,0,.115,0,.115,.012,a),Math.PI/2),a,.6);let s=starry(c,0,.125,0,.07,a);s.rotation.x=-Math.PI/2
let e=group(j*.27,.53,.03,head);e.rotation.z=-j*.42;let t=new T.Shape();t.moveTo(-.1,0);t.quadraticCurveTo(-.07,.14,0,.2);t.quadraticCurveTo(.07,.14,.1,0);t.lineTo(-.1,0)
shiny(puff(e,0,0,0,t,.05,m,.025),.3);glow(puff(e,0,.02,.05,t,.008,a,.006),a,.5).scale.set(.6,.62,1)}},
wizard({m,a,head}){
let g=group(0,.3,-.01,head);g.rotation.x=-.08
let brim=lathe(g,0,0,0,[[.42,.035],[.55,.02],[.7,-.01],[.82,.02],[.835,.008],[.7,-.03],[.55,0],[.42,.015]],m),v=brim.geometry.attributes.position
for(let i=0;i<v.count;i++){let r=Math.hypot(v.getX(i),v.getZ(i)),q=Math.atan2(v.getX(i),v.getZ(i));v.setY(i,v.getY(i)+Math.max(0,r-.5)*.24*Math.sin(q*3+.7))}brim.geometry.computeVertexNormals()
horn(g,[[0,-.02,0],[.01,.2,0],[-.03,.45,-.03],[.06,.68,-.08],[.24,.8,-.1],[.38,.74,-.08]],q=>.455*(1-q)**.85+.012+.012*Math.sin(q*22)*(1-q),m,40,26)
lathe(g,0,0,0,[[.452,.02],[.462,.05],[.445,.12],[.43,.13]],a)
shiny(slab(g,0,.075,.46,.15,.12,.03,'#ffce4d',.02),.15,.4);slab(g,0,.075,.472,.085,.065,.02,a,.01)
for(let [x,y,z,r] of [[.2,.24,.33,.06],[-.22,.3,.25,.045],[.0,.38,.29,.04],[.05,.52,.15,.035]])starry(g,x,y,z,r,'#ffe07a').rotation.set(-.3,x*2,.3)
let moon=hoop(g,.4,.63,-.08,.045,.013,'#ffe07a',4.4);strand(g,[[.38,.74,-.08],[.4,.69,-.08]],.006,a)},
cowboy({m,a,head}){
let g=group(0,.27,0,head);g.rotation.x=-.1
let o=knit(lathe(g,0,0,0,[[.45,.02],[.6,.01],[.76,-.035],[.88,-.09],[.885,-.105],[.75,-.055],[.6,-.012],[.45,0]],m)),v=o.geometry.attributes.position
for(let i=0;i<v.count;i++){let r=Math.hypot(v.getX(i),v.getZ(i)),q=Math.atan2(v.getX(i),v.getZ(i));v.setY(i,v.getY(i)+Math.max(0,r-.55)*.13*Math.sin(q*4))}o.geometry.computeVertexNormals()
knit(lathe(g,0,0,0,[[.47,0],[.465,.12],[.42,.25],[.3,.33],[0,.355]],m))
lathe(g,0,0,0,[[.474,.02],[.482,.06],[.474,.11]],a);let b=ribbon(g,0,.06,-.5,.18,a,a);b.rotation.y=Math.PI
flowerHead(g,.36,.1,.34,.13,'#fff3f7','#ffc93c').rotation.y=.8;flowerHead(g,.2,.08,.45,.09,pale(a,.4),'#ffc93c').rotation.y=.4;leaf(g,.45,.04,.24,.09,-.5)},
flower({m,a,head}){
band(head,.016,'#6a9b5b')
for(let i=0;i<9;i++){let q=.35+i*.305,big=i===2||i===5,g=spot(head,Math.cos(q),Math.sin(q),.09+.07*Math.sin(i*2.3),HAIR+.02);flowerHead(g,0,0,0,big?.15:.095,i%3===1?pale(m,.65):m,a);if(i%2)leaf(g,.09,-.05,-.01,.08,-.6)}
let one=spot(head,.72,.34,.62,HAIR+.03);flowerHead(one,0,0,0,.2,m,a);leaf(one,-.17,-.06,-.01,.11,.4);leaf(one,.12,-.16,-.01,.11,-.9)
beads(head,Array.from({length:19},(_,i)=>{let q=.35+i*.135;return [Math.cos(q)*(HAIR+.02),.1+Math.sin(q)*(HAIR+.02),.09]}),.014,'#fffaf0')},
bow({m,a,head}){
let g=spot(head,.02,.62,-.78,HAIR+.05);let up=ribbon(g,0,0,.03,.42,m,a);wear(up.children[0],'rib')
for(let j of [-1,1]){let s=spot(head,j*.86,.32,.38,HAIR+.03),b=ribbon(s,0,0,.01,.125,m,a);b.rotation.z=-j*.15}},
party({m,a,head}){
let g=group(.1,.5,.02,head);g.rotation.z=-.2
let c=mesh(new T.ConeGeometry(.235,.55,32,1),m,0,.25,0,g)
for(let i=0;i<4;i++){let y=.05+i*.12,r=.235*(1-(y+.025)/.55);turn(hoop(g,0,y,0,r,.014,i%2?'#fffaf0':a),Math.PI/2)}
for(let i=0;i<9;i++){let y=.1+(i%3)*.12,q=i*2.2,r=.235*(1-(y+.025)/.55);ball(r*Math.sin(q),y,r*Math.cos(q),.02,['#fffaf0',a,'#ffd84d'][i%3],g)}
fluff(g,0,.55,0,.05,.05,.05,110,.065,a);fluff(g,0,-.02,0,.23,.03,.23,150,.05,'#fffaf0')
strand(head,[[-.3,.45,.05],[-.46,.1,.12],[-.3,-.25,.2],[0,-.335,.22],[.3,-.25,.2],[.46,.1,.12],[.34,.4,.05]],.006,a)},
antenna({m,a,head}){
band(head,.02,m)
for(let j of [-1,1]){let pts=[];for(let i=0;i<=54;i++){let q=i/54;pts.push([j*(.17+.12*q)+.026*Math.cos(i*.75),.52+.36*q,.03+.026*Math.sin(i*.75)])}
mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),110,.008,6),'#d9dbe6',0,0,0,head)
let g=group(j*.3,.96,.03,head);g.rotation.z=-j*.2;glow(shiny(puff(g,0,0,0,starShape(.12),.05,a,.03)),a,.4);for(let k of [-1,1])oval(k*.03,.01,.055,.012,.018,.008,'#2a2333',g);strand(g,[[-.02,-.025,.056],[0,-.036,.058],[.02,-.025,.056]],.005,'#2a2333')}},
beanie({m,a,head}){
knit(lathe(head,0,.1,-.02,[[0,.6],[.12,.59],[.27,.52],[.39,.4],[.465,.25],[.49,.12]],m))
for(let i=0;i<30;i++){let q=i*Math.PI/15;slab(head,.497*Math.sin(q),.25,.497*Math.cos(q)-.02,.09,.17,.06,i%2?m:pale(m,.12),.03).rotation.y=q}
for(let j of [-1,1]){let e=group(j*.27,.6,-.02,head);e.rotation.z=-j*.5;let t=new T.Shape();t.moveTo(-.12,-.05);t.quadraticCurveTo(-.09,.13,0,.18);t.quadraticCurveTo(.09,.13,.12,-.05);t.lineTo(-.12,-.05);knit(puff(e,0,0,0,t,.06,m,.035))}
slab(head,.2,.25,.475,.12,.09,.02,a,.012).rotation.y=.4;heart(head,.2,.25,.495,.028,m).rotation.y=.4},
clips({m,a,head}){
for(let [x,y,z,s,c] of [[-.62,.5,.62,.13,m],[-.82,.22,.55,.1,pale(m,.4)],[.7,.42,.6,.12,m],[.3,.86,.42,.09,pale(m,.4)]])butterfly(spot(head,x,y,z,HAIR+.03),0,0,0,s,c,a).rotation.z=x
for(let [x,y,z] of [[.86,.12,.5],[.9,-.02,.45]]){let g=spot(head,x,y,z,HAIR+.02);for(let k of [-1,1])shiny(slab(g,0,0,0,.13,.026,.02,a,.01)).rotation.z=k*.75}
let g=spot(head,-.88,-.03,.5,HAIR+.02);starry(g,0,0,0,.055,a)},
headshades({m,a,head}){
let g=group(0,.33,.12,head);g.rotation.x=-.52;g.scale.setScalar(1.22)
let f=group(0,0,-.03,g);glasses(f,.125,.088,.022,m,'#1c1822');f.children.forEach(o=>{if(o.geometry.type==='TorusGeometry')wear(o,'leopard')})
for(let j of [-1,1])starry(g,j*.26,.02,.29,.024,a)},

shades({m,a,face}){glasses(face,.112,.076,.019,m,'#17131c');face.children.slice(-7).forEach(o=>{if(o.geometry.type==='TorusGeometry')wear(o,'leopard')});for(let j of [-1,1])gem(face,j*.245,.03,.318,.018,a)},
round({m,a,face}){glasses(face,.105,.1,.0085,m,'#dff3ff',.22)
for(let j of [-1,1]){let pts=[];for(let i=0;i<=16;i++){let q=i/16;pts.push([j*(.34-.03*Math.sin(q*3)),.0-.34*Math.sin(q*Math.PI*.5),.12+.12*Math.sin(q*3)])}beads(face,pts,pts.map((_,i)=>i%4?.007:.013),a)}},
visor({m,a,face}){
let c=both(shiny(mesh(new T.CylinderGeometry(.352,.34,.15,40,1,true,-1.25,2.5),m,0,.01,.012,face),.05));c.material.transparent=true;c.material.opacity=.72;c.userData.decal=true
for(let k of [-1,1]){let h=turn(hoop(face,0,.01+k*.076,.012,k>0?.355:.343,.012,'#2a2838',2.5),Math.PI/2,0,Math.PI/2-1.25);h.rotation.set(Math.PI/2,0,.32)}
for(let k=0;k<3;k++)glow(turn(hoop(face,0,.045-k*.03,.012,.356-k*.002,.004,a,1.9-k*.4),Math.PI/2,0,.62+k*.2),a,1)
for(let j of [-1,1]){let g=group(j*.36,.01,.1,face);shiny(tube(g,0,0,0,.075,.07,'#e9eaf2')).rotation.z=Math.PI/2;glow(turn(hoop(g,j*.036,0,0,.05,.01,a),0,Math.PI/2),a,.9);slab(g,0,.11,-.02,.03,.17,.05,m,.012).rotation.x=-.3}},
patch({m,a,face}){
let g=group(.128,.006,.33,face);g.rotation.y=.35;let big=puff(g,0,0,0,heartShape(.115),.014,pale(m,.6),.012);let h=heart(g,0,0,.014,.095,m,.014)
beads(g,Array.from({length:22},(_,i)=>{let q=i/22,p=heartShape(.112).getPointAt(q);return [p.x,p.y,.018]}),.009,'#fffaf0');ribbon(g,.0,-.0,.035,.045,a,a)
strand(face,[[.2,.05,.29],[.33,.13,.16],[.4,.2,-.02]],.012,m);strand(face,[[.06,.04,.335],[-.1,.12,.33],[-.27,.2,.24],[-.38,.26,.02]],.012,m)},
blush({m,a,face}){
for(let j of [-1,1]){let g=group(j*.2,-.075,.262,face);g.rotation.y=j*.68;let o=oval(0,0,0,.07,.04,.006,m,g);o.material.transparent=true;o.material.opacity=.5;o.userData.decal=true
starry(g,-j*.025,.012,.012,.034,a,.008);heart(g,j*.035,-.012,.012,.02,m,.008);gem(g,j*.005,-.04,.01,.012,'#ffffff');gem(g,j*.055,.03,.008,.011,'#ffffff')}
let n=group(0,-.045,.33,face);slab(n,0,0,0,.12,.036,.012,pale(a,.3),.006).rotation.z=.12;heart(n,0,0,.01,.012,m,.004)},

pack({m,a,body}){
let g=group(0,1.24,-.56,body)
let sack=slab(g,0,0,0,.6,.64,.3,m,.14);knit(sack);slab(g,0,.02,-.02,.612,.03,.312,dark(m,.7),.014)
for(let j of [-1,1]){let e=group(j*.2,.33,0,g);e.rotation.z=-j*.2;knit(oval(0,.05,0,.105,.13,.06,m,e));oval(0,.05,-.045,.06,.085,.03,a,e)
oval(j*.11,.13,-.155,.026,.036,.014,'#2a2333',g);ball(j*.103,.145,-.166,.009,'white',g);oval(j*.17,.075,-.15,.036,.018,.01,'#f79aa8',g)
strand(body,[[j*.2,1.5,-.4],[j*.24,1.61,-.1],[j*.235,1.6,.1],[j*.225,1.44,.215],[j*.235,1.2,.18],[j*.27,1.05,.02],[j*.24,.98,-.36]],.03,dark(m,.8));shiny(slab(body,j*.226,1.38,.222,.08,.05,.03,'#ffce4d',.012))}
oval(0,.085,-.162,.018,.013,.01,'#2a2333',g);strand(g,[[-.03,.06,-.162],[-.015,.05,-.165],[0,.066,-.166],[.015,.05,-.165],[.03,.06,-.162]],.005,'#2a2333')
slab(g,0,-.16,-.15,.42,.24,.09,a,.05);strand(g,[[-.16,-.07,-.2],[0,-.075,-.205],[.16,-.07,-.2]],.007,dark(a,.6));heart(g,0,-.18,-.21,.05,m)
for(let i=0;i<3;i++){let x=.27,y=-.12-i*.06;ball(x,y,-.16,.022,[m,'#fffaf0',a][i],g)}starry(g,.27,-.33,-.16,.05,'#ffd84d')
hoop(g,0,.35,.02,.07,.018,dark(m,.7),Math.PI)},
wings({m,a,body}){
for(let j of [-1,1]){let w=group(j*.08,1.36,-.42,body);w.rotation.y=j*.28
for(let row=0;row<3;row++)for(let i=0;i<11-row*2;i++){let q=i/(10-row*2),len=(1.02-.2*row)*(.55+.45*Math.sin(.5+q*2)),dir=1.12-q*2.05,x0=.06+.3*Math.min(1,(1-q)*1.5),y0=.02+.3*(1-q)
let f=new T.Shape();f.moveTo(0,-.018);f.bezierCurveTo(len*.4,-.1,len*.85,-.095,len,0);f.bezierCurveTo(len*.85,.06,len*.4,.07,0,.018)
let h=group(j*x0,y0,-.02*row-.004*i,w);h.scale.x=j;let o=puff(h,0,0,0,f,.012,row===0?m:row===1?pale(m,.35):pale(m,.65),.009);both(o);h.rotation.z=j*dir;if(row===0&&i%2===0)strand(h,[[.05,0,-.02],[len*.9,0,-.02]],.005,a)}
horn(w,[[0,-.02,-.05],[j*.16,.2,-.06],[j*.34,.42,-.06],[j*.5,.62,-.05]],q=>.055*(1-q*.75),pale(m,.75));gem(w,j*.05,.03,-.11,.05,a)
beads(w,Array.from({length:12},(_,i)=>{let q=i/11;return [j*(.05+q*.45),.05+q*.55,-.115]}),.014,'#fffaf0')}},
cape({m,a,body}){
let U=48,V=20,sheet=(grow,c,back)=>{let pos=[],idx=[];for(let v=0;v<=V;v++)for(let u=0;u<=U;u++){let q=v/V,t=(u/U-.5)*(2.1+.5*q),r=.27+.36*q+grow,fold=.05*q*Math.sin(t*9+1);pos.push(Math.sin(t)*(r+fold)*1.12,1.6-1.36*q-.05*Math.cos(t*9)*q,-Math.cos(t)*(r+fold)*.95-.1*Math.sin(q*3)-.06)}
for(let v=0;v<V;v++)for(let u=0;u<U;u++){let n=v*(U+1)+u;idx.push(n,n+1,n+U+1,n+1,n+U+2,n+U+1)}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();both(mesh(g,c,0,0,0,body));return pos}
sheet(0,a);let p=sheet(.018,m),edge=[];for(let u=0;u<=U;u+=2){let n=(V*(U+1)+u)*3;edge.push([p[n],p[n+1],p[n+2]])}
strand(body,edge,.022,a);beads(body,edge,.028,'#fffaf0')
fluff(body,0,1.6,-.05,.3,.07,.22,230,.07,'#fffaf0');for(let j of [-1,1])starry(body,j*.13,1.55,.2,.05,'#ffd84d');beads(body,Array.from({length:9},(_,i)=>{let q=(i-4)/4;return [q*.12,1.52-.05*(1-q*q),.215]}),.013,'#ffd84d')
let s=starry(body,0,.98,-.72,.17,a);s.rotation.x=.2},
rocket({m,a,body}){
let g=group(0,1.24,-.56,body);shiny(slab(g,0,.02,.06,.3,.5,.14,'#5a5f73',.05),.3,.3);glow(shiny(tube(g,0,.12,-.03,.07,.04,a)),a,.6).rotation.x=Math.PI/2
for(let j of [-1,1]){let t=group(j*.2,0,-.03,g)
shiny(lathe(t,0,0,0,[[0,.48],[.04,.46],[.1,.38],[.145,.27],[.155,.15],[.155,-.2],[.13,-.27],[.08,-.28]],m),.2);shiny(lathe(t,0,0,0,[[.158,.12],[.164,.14],[.164,.2],[.158,.22]],a));shiny(lathe(t,0,0,0,[[.158,-.12],[.164,-.1],[.164,-.06],[.158,-.04]],a))
shiny(lathe(t,0,-.27,0,[[.07,0],[.075,-.04],[.13,-.13],[.12,-.13],[.06,-.03]],'#5a5f73'),.3,.4)
for(let [r,h,c] of [[.1,.36,'#ff8a2b'],[.065,.27,'#ffd84d'],[.035,.18,'#ffffff']])glow(mesh(new T.ConeGeometry(r,h,16),c,0,-.4-h/2+.03,0,t),c,.9).rotation.x=Math.PI
let f=new T.Shape();f.moveTo(0,.12);f.quadraticCurveTo(.2,.0,.22,-.22);f.lineTo(0,-.12);let w=group(j*.14,-.05,0,t);w.scale.x=j;both(shiny(puff(w,0,0,0,f,.03,a,.01)));starry(t,0,.29,-.15,.045,'#fffaf0').rotation.x=.2
strand(body,[[j*.2,1.48,-.42],[j*.24,1.62,-.05],[j*.235,1.58,.12],[j*.22,1.42,.215],[j*.24,1.15,.17],[j*.27,1.03,-.1],[j*.2,1.05,-.42]],.026,'#3b3f52')}
shiny(slab(body,0,1.3,.21,.4,.045,.025,'#3b3f52',.01));starry(body,0,1.3,.23,.045,a)},
fairy({m,a,body}){
for(let j of [-1,1]){let w=group(j*.03,1.3,-.46,body);w.rotation.y=j*.35;let s=group(0,0,0,w);s.scale.x=j
for(let low of [0,1]){let W=low?.68:.98,H=low?.85:.92,o=both(shiny(puff(s,0,0,0,wingShape(W,H,low),.012,low?pale(m,.3):m,.012),.1));o.material.transparent=true;o.material.opacity=.8;o.userData.decal=true
let i=both(puff(s,W*.12,low?-H*.12:H*.12,0,wingShape(W*.72,H*.72,low),.03,pale(low?a:m,.45),.004));i.material.transparent=true;i.material.opacity=.85;i.userData.decal=true
let y=low?-1:1;for(let [x1,y1] of low?[[.72,.45],[.6,.72],[.32,.72]]:[[.45,.75],[.8,.88],[.98,.65],[.75,.3]])strand(s,[[.02,0,0],[W*x1*.5,y*H*y1*.42,.0],[W*x1*.93,y*H*y1*.93,0]],.009,a)
let sh=wingShape(W,H,low);beads(s,Array.from({length:22},(_,k)=>{let p=sh.getPointAt((k+.5)/22);return [p.x,p.y,0]}),Array.from({length:22},(_,k)=>k%3?.013:.024),'#fffaf0')
for(let k of [-1,1])gem(s,W*.78,y*H*(low?.55:.72),k*.03,.045,a)}}
oval(0,1.3,-.46,.04,.2,.04,a,body)},
blade({m,a,body}){
for(let j of [-1,1]){let g=group(0,1.24,-.5-.045*j,body);g.rotation.z=j*.8
let s=horn(g,[[0,-.72,0],[.02,-.35,0],[.02,0,0],[0,.4,0]],()=>1,m,20,14);s.scale.set(1,1,1);s.geometry.dispose();s.geometry=new T.TubeGeometry(new T.CatmullRomCurve3([[0,-.78,0],[.03,-.4,0],[.03,0,0],[0,.4,0]].map(q=>new T.Vector3(...q))),24,.045,12);shiny(s,.15)
for(let y of [-.74,-.3,.33])shiny(turn(hoop(g,y<-.6?.004:.028,y,0,.045,.013,'#ffce4d'),Math.PI/2),.15,.4)
shiny(tube(g,0,.43,0,.115,.028,'#ffce4d'),.15,.4);for(let k=0;k<4;k++)ball(.1*Math.cos(k*1.57),.43,.1*Math.sin(k*1.57),.022,a,g)
tube(g,0,.6,0,.034,.32,'#2a2333');for(let k=0;k<7;k++)for(let d of [-1,1])turn(hoop(g,0,.47+k*.043,0,.036,.0085,a),Math.PI/2+d*.45);shiny(ball(0,.77,0,.045,'#ffce4d',g),.15)
strand(g,[[0,.77,0],[-j*.06,.72,-.05],[-j*.1,.6,-.07]],.007,a);for(let k=0;k<5;k++)strand(g,[[-j*.1,.6,-.07],[-j*(.09+k*.008),.5,-.07],[-j*(.075+k*.014),.4,-.07]],.008,a)
ribbon(g,.03,.12,-.06*1,.08,a,m).rotation.y=Math.PI}},

scarf({m,a,body}){
for(let [y,r,t,z] of [[1.6,.17,.068,0],[1.68,.15,.062,.25]]){let o=knit(turn(hoop(body,0,y,.01,r,t,y>1.62?pale(m,.12):m),Math.PI/2,z*.4));o.scale.set(1.12,1,1.1)}
for(let [x,y,l,q] of [[-.1,1.34,.5,.08],[.06,1.4,.38,-.14]]){let g=group(x,y,.222,body);g.rotation.set(-.05,0,q);knit(slab(g,0,0,0,.15,l,.055,m,.024));for(let k of [0,1])slab(g,0,-l/2+.05+k*.055,0,.155,.026,.062,a,.01);for(let k=0;k<6;k++)strand(g,[[-.06+k*.024,-l/2,0],[-.062+k*.025,-l/2-.05,.005],[-.064+k*.026,-l/2-.1,0]],.0095,k%2?a:m)}
knit(slab(body,-.03,1.585,.2,.14,.11,.09,m,.04))},
tie({m,a,body}){
beads(body,chain(.115,.03,17,.02),.0135,a);let g=ribbon(body,0,1.525,.215,.165,m,a);wear(g.children[0],'rib');wear(g.children[3],'rib');heart(g,0,.02,.34,.13,'#fffaf0')},
pendant({m,a,body}){
shiny(turn(hoop(body,0,1.665,0,.101,.017,'#2a2333'),Math.PI/2));shiny(hoop(body,0,1.645,.115,.022,.006,'#e6e8f2'));heart(body,0,1.612,.122,.024,m)
beads(body,chain(.125,.11,31),.0085,'#ffd25a');beads(body,chain(.15,.22,41),.0085,'#eef0f8');beads(body,chain(.17,.34,51),.0085,'#ffd25a')
starry(body,0,1.5,.215,.03,'#ffd25a');gem(body,0,1.385,.215,.035,a);let g=group(0,1.24,.205,body);heart(g,0,0,0,.075,m);beads(g,Array.from({length:18},(_,i)=>{let p=heartShape(.09).getPointAt(i/18);return [p.x,p.y,0]}),.011,'#ffd25a')},
pearls({m,a,body}){
for(let [w,d,n,r] of [[.115,.02,17,.019],[.14,.1,23,.021],[.165,.19,29,.023]])shiny(beads(body,chain(w,d,n),r,d>.05?pale(m,.5):'#fffaf0'))
ribbon(body,.0,1.43,.23,.055,a,a);gem(body,0,1.375,.225,.028,m)},

neon({m,a,ankles}){for(let {k,j} of ankles){
slab(k,0,-.47,.035,.375,.12,.5,'#fffaf0',.045);glow(slab(k,0,-.468,.035,.383,.03,.508,a,.014),a,.7);slab(k,0,-.522,.035,.37,.02,.49,dark(m,.6),.008)
slab(k,0,-.36,.0,.35,.16,.41,m,.06);let toe=oval(0,-.375,.17,.165,.085,.125,pale(m,.55),k);slab(k,0,-.28,-.02,.36,.08,.4,a,.035)
slab(k,0,-.27,.17,.17,.2,.06,pale(m,.7),.028).rotation.x=-.35
for(let i=0;i<4;i++)for(let d of [-1,1])strand(k,[[-.075,-.37+i*.04,.265-i*.022],[0,-.355+i*.04,.283-i*.022],[.075,-.34+i*.04,.265-i*.022]].map(([x,y,z])=>[x*d,y,z]),.009,'#fffaf0')
starry(k,j*.186,-.36,.02,.06,a).rotation.y=j*Math.PI/2;slab(k,0,-.3,-.215,.09,.12,.03,a,.012)}},
boots({m,a,ankles}){for(let {k,j} of ankles){
slab(k,0,-.475,.03,.39,.11,.47,'#2f2a3a',.035);for(let i=0;i<5;i++)slab(k,0,-.5,-.15+i*.09,.396,.05,.03,'#17131c',.01)
wear(slab(k,0,-.25,0,.372,.4,.415,m,.05),'thigh');slab(k,0,-.38,.06,.372,.12,.4,m,.055)
fluff(k,0,-.05,0,.205,.06,.215,260,.075,pale(m,.75))
for(let i=0;i<3;i++){slab(k,0,-.17-i*.09,0,.384,.034,.427,a,.012);shiny(slab(k,j*.1,-.17-i*.09,.216,.07,.055,.02,'#ffce4d',.01),.2,.3);slab(k,j*.1,-.17-i*.09,.225,.038,.026,.02,a,.006)}
heart(k,-j*.08,-.36,.268,.035,a)}},
rollers({m,a,ankles}){for(let {k,j} of ankles){
slab(k,0,-.25,-.01,.366,.32,.41,m,.06);oval(0,-.355,.16,.17,.075,.12,pale(m,.5),k);slab(k,0,-.4,.02,.378,.05,.47,a,.02);shiny(slab(k,0,-.435,.02,.2,.03,.4,'#cfd3e2',.01),.2,.4)
slab(k,0,-.08,-.01,.38,.05,.43,a,.022)
for(let i=0;i<4;i++)for(let d of [-1,1])strand(k,[[-.08,-.33+i*.055,.205],[0,-.305+i*.055,.225],[.08,-.28+i*.055,.205]].map(([x,y,z])=>[x*d,y,z]),.01,'#fffaf0');ribbon(k,0,-.1,.22,.075,a,m)
for(let z of [-.14,.17])for(let d of [-1,1]){let w=shiny(tube(k,d*.135,-.462,z,.068,.075,a));w.rotation.z=Math.PI/2;let h=tube(k,d*.135,-.462,z,.032,.082,'#fffaf0');h.rotation.z=Math.PI/2}
shiny(tube(k,0,-.46,.25,.04,.06,m));starry(k,j*.19,-.25,0,.07,'#fffaf0').rotation.y=j*Math.PI/2}},
warmers({m,a,ankles}){for(let {k,j} of ankles){
for(let [y,w,d,h] of [[-.1,.36,.43,.12],[-.19,.375,.455,.12],[-.285,.395,.49,.125],[-.385,.42,.53,.14]])knit(slab(k,j*(w-.342)/2,y,0,w,h,d,m,.055))
fluff(k,0,-.045,0,.175,.035,.205,190,.045,a);slab(k,j*.04,-.44,0,.424,.03,.535,a,.013)
ribbon(k,j*.03,-.12,.225,.09,a,m)}},

bag({m,a,body}){
strand(body,[[.3,1.12,-.1],[.1,1.45,-.24],[-.17,1.61,-.1],[-.21,1.61,.06],[-.1,1.45,.2],[.1,1.22,.19],[.27,1.08,.2]],.02,dark(m,.7))
let g=group(.3,.95,.25,body);g.rotation.set(-.06,.32,-.08)
wear(slab(g,0,0,0,.4,.25,.13,m,.05),'leopard');slab(g,0,.055,.012,.405,.13,.135,m,.04);slab(g,0,.005,.075,.12,.09,.02,a,.01);shiny(slab(g,0,.0,.088,.05,.045,.02,'#ffce4d',.008),.15,.4)
for(let x of [-.17,.17]){shiny(hoop(g,x,.14,0,.026,.008,'#ffce4d'),.15,.4);for(let i=0;i<4;i++)ball(x,.09-i*.05,.068,.009,'#ffce4d',g)}
beads(g,Array.from({length:7},(_,i)=>[.17+.005*i,.1-.028*i,.09]),.011,'#fffaf0');heart(g,.205,-.13,.09,.036,a);starry(g,.15,-.12,.095,.028,'#ffd84d')},
armwarmers({m,a,arms}){arms.forEach((arm,i)=>{let e=arm.userData.elbow;for(let [y,w,h] of [[-.06,.186,.11],[-.14,.196,.11],[-.225,.215,.12],[-.29,.245,.06]])knit(slab(e,0,y,0,w,h,w+.018,m,.045));slab(e,0,-.31,0,.25,.02,.268,a,.009);slab(e,0,-.005,0,.192,.024,.21,a,.01);ribbon(e,0,-.04,.115,.055,a,m)})},
bracelets({m,a,arms}){arms.forEach((arm,i)=>{let e=arm.userData.elbow;for(let [y,c,t] of [[-.15,'#ffce4d',.009],[-.172,m,.013],[-.2,'#ffce4d',.009],[-.225,a,.013]]){let o=shiny(turn(hoop(e,0,y,0,.105,t,c),Math.PI/2),.15);o.scale.y=1.08}
beads(e,Array.from({length:16},(_,k)=>[.108*Math.sin(k*.3927),-.25,.115*Math.cos(k*.3927)]),.0165,i?'#fffaf0':pale(m,.5));(i?heart:starry)(e,0,-.285,.125,.025,a)})},
buddy({m,a,body}){
let g=group(.5,1.6,.02,body);g.rotation.set(0,.25,-.06);g.scale.setScalar(1.12)
fluff(g,0,.1,0,.085,.095,.08,170,.02,m);fluff(g,0,.25,.01,.1,.088,.09,190,.02,m);oval(0,.095,.07,.05,.06,.03,pale(m,.7),g)
for(let j of [-1,1]){horn(g,j<0?[[-.045,.31,0],[-.06,.4,0],[-.07,.5,-.01]]:[[.045,.31,0],[.07,.41,.01],[.13,.42,.04]],q=>.012+.03*Math.sin(Math.PI*Math.min(1,q*.9+.1)),m,12,10);oval(j*.038,.262,.095,.012,.017,.007,'#2a2333',g);ball(j*.035,.268,.102,.005,'white',g);oval(j*.062,.238,.088,.017,.009,.006,'#f79aa8',g);oval(j*.05,.03,.065,.036,.028,.05,m,g);oval(j*.085,.13,.045,.025,.045,.028,m,g)}
oval(0,.243,.105,.009,.007,.006,'#f0707f',g);ribbon(g,0,.175,.09,.05,a,a)},
flutter({m,a,body}){[[-.72,2.25,.1,.12],[.75,2.05,.15,.14],[-.78,1.55,.2,.09],[.72,2.5,-.1,.085],[-.45,2.62,.05,.1],[.86,1.5,-.05,.08]].forEach(([x,y,z,s],i)=>{let b=butterfly(body,x,y,z,s,i%2?m:pale(m,.35),a);b.rotation.set(-.2,-x*.6,-x*.5)})
let pts=Array.from({length:26},(_,i)=>{let q=i*.7;return [.78*Math.cos(q)+.06*Math.sin(i*3),1.35+i*.05,.32*Math.sin(q)]});glow(beads(body,pts,pts.map((_,i)=>i%4?.011:.02),a),a,.6)},
belt({m,a,body}){
sculpt(body,0,0,0,[[.985,.336],[1.05,.33]],.665,dark(m,.55),.5);for(let i=-3;i<=3;i++)if(i)starry(body,i*.082,1.018,.222-Math.abs(i)*.004,.024,'#e6e8f2')
let g=group(0,1.018,.235,body);shiny(tube(g,0,0,0,.075,.03,'#e6e8f2'),.2,.3).rotation.x=Math.PI/2;starry(g,0,0,.02,.052,a)
for(let k of [0,1])beads(body,Array.from({length:17},(_,i)=>{let q=i/16*2-1;return [.18+q*.13,1-(.1+.07*k)*(1-q*q),.24]}),.0095,k?'#ffd25a':'#e6e8f2');heart(body,.18,.82,.245,.03,m)}
}
function sculptAccessory(item,body,head,legs,arms){
let make=accessories[item.id];if(!make)return false
make({m:item.main,a:item.accent,body,head,face:head,arms,legs,ankles:legs.map((leg,i)=>({k:leg.userData.knee,j:i?1:-1}))});return true}
