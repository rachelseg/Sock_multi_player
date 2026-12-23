// The neighborhood around the party meadow: streets, houses, shops and parks.
// Buildings are only drawn when you come near. Doors face the street (+z) so the camera can see in.
const TOWN={x:206,z0:-172,z1:164},STREETS=[-78,-122,104,146],AVENUES=[-160,-78,78,160]
let buildings=[],solids=[],doings=[],townRoot=null,townQueue=0
const inMeadow=p=>Math.abs(p.x)<61&&Math.abs(p.z)<61
// one mesh out of many: static things stay cheap to draw
function fuse(g){
g.updateMatrixWorld(true);let pos=[],nor=[],col=[],idx=[],keep=[],inv=g.matrixWorld.clone().invert(),v=new T.Vector3(),c=new T.Color(),N=new T.Matrix3()
let put=(o,m)=>{let p=o.geometry.attributes.position,n=o.geometry.attributes.normal,k=o.geometry.attributes.color,s=pos.length/3,tone=o.userData.tone?new T.Color(o.userData.tone):o.material.color,shade=o.material.map?.88:1;N.getNormalMatrix(m)
for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(N).normalize();nor.push(v.x,v.y,v.z);c.copy(tone).multiplyScalar(shade);if(k&&o.material.vertexColors){c.r*=k.getX(i);c.g*=k.getY(i);c.b*=k.getZ(i)}col.push(c.r,c.g,c.b)}
if(o.geometry.index)for(let i=0;i<o.geometry.index.count;i++)idx.push(s+o.geometry.index.getX(i));else for(let i=0;i<p.count;i++)idx.push(s+i)}
let go=o=>{for(let q of o.children){let m=inv.clone().multiply(q.matrixWorld);if(q.isSprite||q.isMesh&&(q.userData.decal||q.userData.keep))keep.push([q,m]);else if(q.isInstancedMesh){let one=new T.Matrix4();for(let i=0;i<q.count;i++){q.getMatrixAt(i,one);put(q,m.clone().multiply(one))}q.geometry.dispose();q.material.dispose()}else if(q.isMesh){put(q,m);q.geometry.dispose();q.material.dispose()}go(q)}}
go(g);g.clear();if(pos.length){let b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(pos,3));b.setAttribute('normal',new T.Float32BufferAttribute(nor,3));b.setAttribute('color',new T.Float32BufferAttribute(col,3));b.setIndex(idx);g.add(new T.Mesh(b,new T.MeshStandardMaterial({vertexColors:true,roughness:.78,side:T.DoubleSide})))}
for(let [q,m] of keep){m.decompose(q.position,q.quaternion,q.scale);g.add(q)}return g}
const solid=(x0,x1,z0,z1,h=9)=>solids.push({x0,x1,z0,z1,h})
// keep a round body of radius r out of every wall
function keepOut(p,r){for(let s of solids){if(p.y>s.h)continue;let x=Math.max(s.x0,Math.min(s.x1,p.x)),z=Math.max(s.z0,Math.min(s.z1,p.z)),dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz);if(d>=r)continue
if(d>.001){p.x=x+dx/d*r;p.z=z+dz/d*r}else{let l=p.x-s.x0,R=s.x1-p.x,t=p.z-s.z0,b=s.z1-p.z,m=Math.min(l,R,t,b);if(m===l)p.x=s.x0-r;else if(m===R)p.x=s.x1+r;else if(m===t)p.z=s.z0-r;else p.z=s.z1+r}}}

// ---- houses for sale: price in coins ----
const homes=[
{id:'cottage',name:'Cozy Cottage',price:20,x:-22,z:-98,wall:'#ffe3b3',roof:'#d9605a'},
{id:'pink',name:'Pink Townhouse',price:35,x:22,z:-98,wall:'#ffb9d2',roof:'#8b5cf6'},
{id:'mint',name:'Minty Bungalow',price:30,x:-50,z:-98,wall:'#b9f0d8',roof:'#2f8f83'},
{id:'sunny',name:'Sunny Corner House',price:40,x:50,z:-98,wall:'#fff0a6',roof:'#ff8a3d'},
{id:'lake',name:'Blue Lake House',price:60,x:104,z:-98,wall:'#bfe3ff',roof:'#2563eb',w:17},
{id:'brick',name:'Big Brick House',price:70,x:-104,z:-98,wall:'#d98a6a',roof:'#5b4a4a',w:18},
{id:'modern',name:'Modern Villa',price:90,x:134,z:-98,wall:'#f5f6fb',roof:'#2f3140',style:'flat',w:18},
{id:'candy',name:'Candy House',price:80,x:-134,z:-98,wall:'#fff0f7',roof:'#ff5fa2',style:'candy',w:16},
{id:'shroom',name:'Mushroom House',price:110,x:-30,z:-144,wall:'#fff6e0',roof:'#ef4444',style:'dome'},
{id:'sock',name:'Sock Mansion',price:150,x:30,z:-144,wall:'#ffd9e6',roof:'#fd557f',style:'sock',w:22},
{id:'castle',name:'Royal Castle',price:250,x:-108,z:-144,wall:'#d9dcee',roof:'#7c3aed',style:'castle',w:22},
{id:'space',name:'Rocket House',price:200,x:108,z:-144,wall:'#e9ecf7',roof:'#0ea5e9',style:'rocket',w:18}]
const botHomes=[['Mochi',-22],['Zippy',22],['Pixel',-52],['Waffles',52],['Comet',-106],['Noodle',106]].map(([who,x],i)=>({id:'bot'+who,name:who+"'s house",owner:who,x,z:126,wall:['#ffd1e6','#fff1a8','#c9efff','#ffdcb8','#e2d4ff','#c9f7d6'][i],roof:botCast[i].tint}))
const shops=[
{id:'nursery',name:'LITTLE SPROUTS',x:-101,z:-34,w:20,d:13,wall:'#ffe1ef',roof:'#7dd3fc',style:'flat',motif:'bear'},
{id:'school',name:'SCHOOL',x:-137,z:-34,w:24,d:14,wall:'#ffcf8a',roof:'#c2410c',motif:'sun'},
{id:'bakery',name:'BAKERY',x:137,z:-34,w:18,d:12,wall:'#ffe9c9',roof:'#f472b6',style:'flat',motif:'cake'},
{id:'arcade',name:'ARCADE',x:102,z:-34,w:18,d:12,wall:'#4338ca',roof:'#22d3ee',style:'flat',motif:'bolt'},
{id:'pets',name:'PET SHOP',x:-52,z:88,w:17,d:12,wall:'#c7f9cc',roof:'#16a34a',style:'flat',motif:'paw'},
{id:'office',name:'JOB CENTER',x:-22,z:88,w:17,d:12,wall:'#e0e7ff',roof:'#3b82f6',style:'flat',motif:'star'},
{id:'icecream',name:'ICE CREAM',x:108,z:88,w:16,d:12,wall:'#fff1f5',roof:'#fb7185',style:'flat',motif:'cherry'},
{id:'library',name:'STORY CORNER',x:-108,z:88,w:18,d:12,wall:'#ddd6fe',roof:'#6d28d9',motif:'moon'}]
shops.push({id:'rides',name:'RIDES & GEAR',x:137,z:88,w:20,d:13,wall:'#e3e8f4',roof:'#e5383b',style:'flat',motif:'star'})
shops.push({id:'diner',name:'RESTAURANT',x:-137,z:126,w:19,d:13,wall:'#fff1dc',roof:'#e5383b',style:'flat',motif:'cherry'},{id:'market',name:'GROCERY STORE',x:137,z:126,w:21,d:14,wall:'#e6f7e1',roof:'#2f9e44',style:'flat',motif:'leaf'})
shops.push({id:'adoption',name:'ADOPTION CENTER',x:-138,z:88,w:20,d:13,wall:'#ffe9d6',roof:'#ff8a5c',style:'flat',motif:'heart'})
// which side of the house has room for a pool
const poolX=b=>(['sock','cottage','mint'].includes(b.id)?-1:1)*((b.w||14)/2+6)
const WALL=4.6,LOW=1.15
// walls with a door gap; the part above LOW lives in "top" and disappears when you go inside
function shell(b,g,top){
let w=b.w||14,d=b.d||12,t=.35,door=3,half=(w-door)/2,wall=b.paint?.wall||b.wall,roof=b.paint?.roof||b.roof,trim=pale(wall,.75),hi=WALL-LOW,floorC=b.paint?.floor||b.floor||'#e8c79a'
block(0,.03,0,w,.14,d,floorC,g);for(let i=0;i<Math.floor(d/1.2);i++)block(0,.102,-d/2+.6+i*1.2,w-.4,.012,.04,dark(floorC,.86),g)
let W=(x,z,ww,dd)=>{block(x,LOW/2,z,ww,LOW,dd,wall,g);block(x,.16,z,ww+.06,.3,dd+.06,trim,g);block(x,LOW+hi/2,z,ww,hi,dd,wall,top)}
W(0,-d/2,w,t);W(-w/2,0,t,d);W(w/2,0,t,d);for(let j of [-1,1])W(j*(door/2+half/2),d/2,half,t)
block(0,WALL-.55,d/2,door,1.1,t,wall,top);for(let j of [-1,1])block(j*(door/2+.08),1.8,d/2+.05,.18,3.6,.45,trim,top);block(0,3.58,d/2+.05,door+.3,.18,.45,trim,top)
let leaf0=group(-door/2+.1,0,d/2+.2,top);leaf0.rotation.y=-1.9;block(.65,1.75,0,1.3,3.45,.1,dark(roof,.9),leaf0);ball(1.15,1.7,.08,.08,GOLD,leaf0)
let window0=(x,y,z,ry,ww=1.7)=>{let q=group(x,y,z,top);q.rotation.y=ry;block(0,0,0,ww+.24,1.6,.14,trim,q);block(0,0,.05,ww,1.36,.1,'#aee3ff',q);block(0,0,.1,.07,1.36,.06,trim,q);block(0,0,.1,ww,.07,.06,trim,q);block(0,-.86,.14,ww+.4,.13,.34,trim,q);if(!b.shop)for(let k=-2;k<3;k++)egg(q,k*.32,-.7,.24,.16,.15,.13,['#ff6f9f','#ffd34d','#7ddc6c'][Math.abs(k)%3])}
let n=Math.max(1,Math.floor(half/2.8));for(let j of [-1,1])for(let k=0;k<n;k++)window0(j*(door/2+half*(k+.5)/n),2.5,d/2+t/2,0,b.shop?2.1:1.6);for(let j of [-1,1])for(let k of [-1,1])window0(j*(w/2+t/2),2.5,k*d*.23,j*Math.PI/2)
let gable=(y,W0,D0,h,c)=>{let s=outline([[-D0/2,0],[0,h],[D0/2,0]]),x=new T.ExtrudeGeometry(s,{depth:W0,bevelEnabled:false});x.translate(0,0,-W0/2);x.rotateY(Math.PI/2);mesh(x,wall,0,y,0,top);let L=Math.hypot(D0/2+.6,h+.3*h/(D0/2));for(let j of [-1,1]){let r=group(0,y+h/2+.12,j*D0/4+j*.12,top);r.rotation.x=j*Math.atan2(h,D0/2);block(0,0,0,W0+1.1,.26,L,c,r);for(let i=0;i<5;i++)block(0,.15,(-.4+i*.2)*L,W0+1.1,.06,.08,dark(c,.84),r)}block(0,y+h+.18,0,W0+1.1,.24,.4,dark(c,.8),top)}
let s=b.style||'gable'
if(s==='gable'||s==='candy'||s==='sock'){gable(WALL,w,d,3.6,roof);if(s!=='candy'){block(w*.3,WALL+3,-d*.2,1,2.6,1,'#b56b52',top);block(w*.3,WALL+4.35,-d*.2,1.25,.25,1.25,trim,top)}}
if(s==='flat'){block(0,WALL+.12,0,w+.8,.3,d+.8,roof,top);for(let j of [-1,1]){block(0,WALL+.5,j*(d/2+.25),w+.8,.55,.25,roof,top);block(j*(w/2+.25),WALL+.5,0,.25,.55,d+.8,roof,top)}if(!b.shop){block(-w*.2,WALL+1.6,-d*.12,w*.5,2.6,d*.55,trim,top);block(-w*.2,WALL+3,-d*.12,w*.5+.6,.22,d*.55+.6,roof,top);block(-w*.2,WALL+1.7,-d*.12+d*.28,w*.4,1.5,.1,'#aee3ff',top)}}
if(s==='candy'){for(let k=0;k<14;k++){let a=-w/2+(k+.5)*w/14;egg(top,a,WALL+.1,d/2+.35,.42,.3,.32,k%2?'#ffffff':'#ff8fc8')}for(let j of [-1,1]){strand(g,[[j*2.1,0,d/2+.7],[j*2.1,3,d/2+.7],[j*2.3,3.7,d/2+.7],[j*2.8,3.6,d/2+.7],[j*2.9,3,d/2+.7]],.16,'#ffffff');for(let k=0;k<6;k++)turn(hoop(g,j*2.1,.35+k*.5,d/2+.7,.16,.06,'#ff4f6d'),Math.PI/2,.4)}for(let k=0;k<9;k++)motif(top,-w/2+1.2+k*(w-2.4)/8,WALL+1.2+(k%2)*1.1,d/2*.72+.3-(k%2)*1.55,.32,['candy','donut','cherry'][k%3],['#ff5fa2','#7dd3fc','#ff4f6d'][k%3],'#ffffff').rotation.x=-.55}
if(s==='dome'){let o=mesh(new T.SphereGeometry(1,28,14,0,7,0,1.6),roof,0,WALL-.4,0,top);o.scale.set(w*.72,5.6,d*.78);both(o);for(let k=0;k<13;k++){let a=k*2.4,q=.25+.095*k,y=Math.cos(q),r=Math.sin(q);let dot=egg(top,Math.sin(a)*r*w*.71,WALL-.4+y*5.5,Math.cos(a)*r*d*.77,.7+.2*(k%3),.35,.7+.2*(k%3),'#ffffff')}}
if(s==='castle'){block(0,WALL+.2,0,w,.4,d,roof,top);for(let k=0;k<Math.floor(w/1.6);k++)for(let j of [-1,1])block(-w/2+.8+k*1.6,WALL+.8,j*d/2,.9,.9,.5,wall,top);for(let i of [-1,1])for(let j of [-1,1]){let x=i*w/2,z=j*d/2;tube(g,x,LOW/2,z,1.7,LOW,dark(wall,.93));tube(top,x,LOW+3.6,z,1.7,7.2,dark(wall,.93));mesh(new T.ConeGeometry(2.3,4.4,20),roof,x,LOW+9.4,z,top);strand(top,[[x,LOW+11.4,z],[x,LOW+13.2,z]],.06,GOLD);block(x+.6,LOW+12.8,z,1.2,.7,.05,'#ff5fa2',top);block(x,LOW+5,z+1.68,.6,1.2,.15,'#aee3ff',top)}}
if(s==='rocket'){let o=lathe(top,0,WALL,0,[[w*.36,0],[w*.38,2],[w*.34,5],[w*.22,8],[0,10.5]],wall);o.scale.z=d/w*1.1;let c=lathe(top,0,WALL,0,[[w*.255,7.2],[w*.17,9],[0,10.7]],roof);c.scale.z=d/w*1.1;for(let a of [0,1,2,3]){let f=group(0,WALL,0,top);f.rotation.y=a*Math.PI/2+.78;puff(f,0,0,0,outline([[w*.3,.2],[w*.62,-1.5],[w*.62,1],[w*.34,4]]),.3,roof,.08)}let e=glow(tube(top,0,WALL+4,d*.36,1.3,.3,'#aee3ff'),'#7dd3fc',.3);e.rotation.x=Math.PI/2;hoop(top,0,WALL+4,d*.38,1.35,.2,GOLD)}
if(s==='sock'){let k=group(w*.32,WALL+3,-1,top);k.scale.setScalar(1.25);horn(k,[[0,-1,0],[0,1,0],[0,3.2,0]],()=>.85,'#ffffff');for(let y of [0,1.1,2.2])tube(k,0,y,0,.88,.45,roof);tube(k,0,3.5,0,1.05,.7,roof);for(let j of [-1,1])for(let y of [1.7,2.6])block(j*(w/2-1.6),y,d/2+.3,1.1,.16,.2,roof,top);motif(top,0,WALL+1.7,d/2*.45+1.2,.8,'heart',roof).rotation.x=-.5}
if(b.shop){let y=WALL+1.2;block(0,y,d/2+.25,w*.72,1.7,.35,roof,top);let q=sign(b.name,y,group(0,0,d/2+.8,top));motif(top,-w*.42,y,d/2+.55,.75,b.motif,GOLD,'#ffffff');motif(top,w*.42,y,d/2+.55,.75,b.motif,GOLD,'#ffffff');for(let k=0;k<8;k++){let a=block(-w*.4+(k+.5)*w*.1,3.75,d/2+.95,w*.1,.1,1.5,k%2?'#ffffff':roof,top);a.rotation.x=.42}}
// yard
if(!b.shop){block(0,.02,d/2+3.7,2.2,.08,7.2,'#e9dcc6',g);for(let j of [-1,1]){for(let k=0;k<5;k++)egg(g,j*(2.2+k*1.05),.35,d/2+1,.55,.5,.5,k%2?'#3f9f5b':'#58bd6e');for(let k=0;k<4;k++)flowerHead(g,j*(2.4+k*1.2),.72,d/2+1.5,.22,['#ff6f9f','#ffd34d','#a78bfa','#ff8a3d'][k],'#fff6c9');block(j*(w/4+2),.45,d/2+7.2,w/2-1.4,.12,.1,'#ffffff',g);block(j*(w/4+2),.75,d/2+7.2,w/2-1.4,.12,.1,'#ffffff',g);for(let k=0;k<=Math.floor(w/2.4);k++)block(j*(2.7+k*(w/2-1.4)/Math.floor(w/2.4)),.5,d/2+7.2,.16,1,.14,'#ffffff',g)}
let m=group(1.9,0,d/2+7.6,g);block(0,.55,0,.12,1.1,.12,'#8a5a3b',m);slab(m,0,1.2,0,.42,.36,.6,roof,.1);block(.26,1.4,0,.04,.3,.12,'#ff3d5e',m)
for(let j of [-1,1]){block(j*(w/2+2.3),1.1,-1,.4,2.2,.4,'#a0613b',g);egg(g,j*(w/2+2.3),3.1,-1,1.5,1.6,1.5,j>0?'#46b46e':'#7ccf6b')}}}
function placeSolids(b){let w=b.w||14,d=b.d||12,x=b.x,z=b.z,t=.3;solid(x-w/2-t,x+w/2+t,z-d/2-t,z-d/2+t);solid(x-w/2-t,x-w/2+t,z-d/2,z+d/2);solid(x+w/2-t,x+w/2+t,z-d/2,z+d/2);for(let j of [-1,1])solid(j<0?x-w/2:x+1.55,j<0?x-1.55:x+w/2,z+d/2-t,z+d/2+t)}

// ---- open-air places ----
const parks={
playground(g){block(0,.0,0,34,.08,26,'#f0d9a8',g)
// slide
let s=group(-9,0,-5,g);for(let j of [-1,1])for(let k of [-1,1])block(j*.9,1.7,k*.9,.18,3.4,.18,'#3b82f6',s);block(0,3.3,0,2.1,.16,2.1,'#ffd34d',s);for(let j of [-1,1])block(j*1,3.9,0,.1,1,2.1,'#ff5e7e',s);for(let k=0;k<7;k++)block(0,.45+k*.45,-1.4-(6-k)*.12,1.2,.1,.16,'#ff5e7e',s);let sl=group(0,1.72,3,s);sl.rotation.x=.66;block(0,0,0,1.4,.12,5,'#38bdf8',sl);for(let j of [-1,1])block(j*.7,.22,0,.12,.45,5,'#0ea5e9',sl);mesh(new T.ConeGeometry(1.9,1.4,4),'#ff5e7e',0,5.6,0,s).rotation.y=Math.PI/4;for(let j of [-1,1])for(let k of [-1,1])block(j*.95,4.3,k*.95,.1,1.8,.1,'#3b82f6',s)
// swings
let w=group(6,0,-6,g);for(let j of [-1,1])for(let k of [-1,1])strand(w,[[j*3,0,k*1.2],[j*2.9,3.8,0]],.09,'#a855f7');block(0,3.8,0,6.2,.16,.16,'#a855f7',w);for(let j of [-1,1]){for(let q of [-.35,.35])strand(w,[[j*1.4+q,3.8,0],[j*1.4+q,.8,0]],.025,'#8d92a3');slab(w,j*1.4,.78,0,.9,.08,.4,'#ffd34d',.03)}
// sandbox and spring riders
block(5,.12,5,8,.2,6,'#ffe9b0',g);for(let [x,z,a,b] of [[5,2,8.4,.35],[5,8,8.4,.35],[.9,5,.35,6.4],[9.1,5,.35,6.4]])block(x,.25,z,a,.5,b,'#ff8a3d',g);mesh(new T.ConeGeometry(.9,1.1,12),'#f5d58b',4,.75,4.6,g);for(let k of [-1,1])mesh(new T.CylinderGeometry(.4,.45,.8,12),'#f5d58b',4+k*1.1,.6,4.6,g)
for(let [x,a] of [[-10,'duck'],[-6.5,'pig'],[-3,'frog']]){let q=group(x,0,7,g);for(let k=0;k<5;k++)turn(hoop(q,0,.12+k*.12,0,.22,.04,'#8d92a3'),Math.PI/2);egg(q,0,1,0,.45,.4,.75,coats[a][0]);critterHead(q,0,1.5,.6,.42,a)}},
lake(g){let sand=tube(g,0,-.02,0,29,.1,'#ffe7b0');let water=mesh(new T.CylinderGeometry(23,23,.12,48),'#3bb6ef',0,.02,0,g);water.material.roughness=.1;for(let k=0;k<3;k++)turn(hoop(g,[-6,7,2][k],.1,[-5,3,11][k],2+k,.05,'#c9f0ff'),Math.PI/2)
for(let [x,z,c] of [[-20,17,'#ff5e7e'],[-14,22,'#ffd34d'],[15,21.5,'#8b5cf6']]){block(x,1.4,z,.12,2.8,.12,'#ffffff',g);let u=mesh(new T.ConeGeometry(2,.9,10),c,x,2.9,z,g);slab(g,x+1.4,.16,z+.4,1.1,.06,2.3,pale(c,.5),.02)}
block(0,.3,18,2.6,.16,14,'#c08a52',g);for(let k=0;k<5;k++)for(let j of [-1,1])block(j*1.2,.1,12+k*3,.2,1,.2,'#8a5a3b',g)
for(let k=0;k<6;k++){let a=k*1.1+.4;egg(g,Math.cos(a)*19,.1,Math.sin(a)*19,.9,.07,.9,'#46b46e');flowerHead(g,Math.cos(a)*19,.25,Math.sin(a)*19,.3,'#ff9bcf','#ffe178').rotation.x=-1.4}},
skate(g){block(0,.02,0,30,.08,16,'#b9bdcc',g);for(let j of [-1,1]){let r=group(j*11,0,0,g),s=new T.Shape();s.moveTo(-3.4,0);s.quadraticCurveTo(1.8,.1,2.4,3.4);s.lineTo(3.6,3.4);s.lineTo(3.6,0);s.closePath();let e=new T.ExtrudeGeometry(s,{depth:12,bevelEnabled:false,curveSegments:14});e.translate(0,0,-6);let o=mesh(e,'#7c83f7',0,0,0,r);if(j<0)o.rotation.y=Math.PI;motif(r,j*3.65,1.7,0,1,'bolt','#ffe14d').rotation.y=j*Math.PI/2}
block(0,.55,-4.5,6,.12,.14,'#ff5e7e',g);for(let j of [-1,1])block(j*2.8,.28,-4.5,.12,.55,.12,'#ff5e7e',g);let w=group(0,.5,4,g);block(0,0,0,3.2,1,2.6,'#4338ca',w)},
stage(g){block(0,.45,-2,16,.9,9,'#a8623a',g);block(0,.93,-2,16.2,.08,9.2,'#e3a567',g);for(let j of [-1,1]){block(j*7.6,3.6,-4,.7,5.6,.7,'#ffffff',g);for(let k=0;k<5;k++)egg(g,j*(6.7-k*.12),1.6+k*1.05,-5.2,.55,.75,.3,'#ff3d6e')}block(0,6.6,-4,17,.8,1.2,'#7c3aed',g);for(let k=0;k<9;k++)motif(g,-7+k*1.75,6.6,-3.3,.34,k%2?'star':'heart',GOLD,'#ffffff');for(let r=0;r<2;r++)for(let k=0;k<6;k++){slab(g,-6+k*2.4,.5,5.5+r*2.6,1.5,.16,1,['#38bdf8','#ffd34d','#ff8fc8'][k%3],.05);slab(g,-6+k*2.4,1,6+r*2.6,1.5,1,.14,['#38bdf8','#ffd34d','#ff8fc8'][k%3],.05)}for(let j of [-1,1])block(j*4,.4,3,3,.8,.0,'#fff',g)},
garden(g){block(0,.0,0,24,.06,18,'#cfe8a9',g);for(let i=0;i<3;i++)for(let k=0;k<2;k++){let x=-7+i*7,z=-4+k*7;block(x,.22,z,5,.44,2.6,'#8a5a3b',g);block(x,.45,z,4.6,.08,2.2,'#5b3a26',g);for(let q=0;q<4;q++){let X=x-1.7+q*1.1;strand(g,[[X,.45,z],[X,1+.2*(q%2),z]],.035,'#3f9f5b');if((i+k)%3===0)egg(g,X,1.1,z,.24,.24,.24,'#ff5a4d');else if((i+k)%3===1)flowerHead(g,X,1.25,z+.02,.34,['#ff6f9f','#ffd34d','#a78bfa','#ff8a3d'][q],'#fff6c9');else egg(g,X,.75,z,.42,.35,.42,'#58bd6e')}}slab(g,9.6,.7,6,1,.14,3,'#c08a52',.04);slab(g,10,1.2,6,.14,1,3,'#c08a52',.04);tube(g,-10,1,7,.5,1.6,'#38bdf8')}}
const openPlaces=[
{id:'soccer',name:'SOCCER FIELD',x:-103,z:52,w:34,d:23,park:'soccer'},
{id:'playground',name:'PLAYGROUND',x:-120,z:14,w:34,d:26,park:'playground'},{id:'pond',name:'SOCK LAKE',x:119,z:22,w:58,d:58,park:'lake'},
{id:'stage',name:'TOWN STAGE',x:22,z:86,w:17,d:16,park:'stage'},{id:'garden',name:'GARDEN',x:54,z:86,w:24,d:18,park:'garden'},{id:'skate',name:'SKATE PARK',x:-140,z:48,w:30,d:16,park:'skate'}]

// ---- streets, trees, lamps ----
function buildStreets(root){
let g=group(0,0,0,root),road='#565a72',walk='#d9d4e3',W=TOWN.x-6
block(0,-.33,-20,TOWN.x*2+80,.5,TOWN.z1-TOWN.z0+80,'#9bdc80',g)
let ew=(z,x0,x1)=>{block((x0+x1)/2,-.06,z,x1-x0,.1,14,walk,g);block((x0+x1)/2,-.035,z,x1-x0,.1,9,road,g);for(let x=x0+3;x<x1;x+=6)block(x,.02,z,2.4,.02,.2,'#ffffff',g)}
let ns=(x,z0,z1)=>{block(x,-.055,(z0+z1)/2,14,.1,z1-z0,walk,g);block(x,-.03,(z0+z1)/2,9,.1,z1-z0,road,g);for(let z=z0+3;z<z1;z+=6)block(x,.022,z,.2,.02,2.4,'#ffffff',g)}
for(let z of STREETS)ew(z,-W,W);for(let x of AVENUES)ns(x,-122,146);ns(0,-122,-60);ns(0,60,146)
for(let j of [-1,1])ew(0,j<0?-78:60,j<0?-60:78)
fuse(g);let t=group(0,0,0,root),lit=[]
for(let z of STREETS)for(let x=-W+8;x<W;x+=24){if([...AVENUES,0].some(a=>Math.abs(a-x)<9))continue;for(let j of [-1,1]){let X=x+(j>0?10:0),Z=z+j*8.2;if(j<0&&[...homes,...botHomes,...famHomes,...shops,...openPlaces].some(b=>Math.abs(b.x-X)<(b.w||14)/2+2&&b.z<z&&b.z>z-36))continue;if((x/24|0)%2){block(X,1.9,Z,.16,3.8,.16,'#4b4f66',t);egg(t,X,3.95,Z,.34,.38,.34,'#fff3c0')}else{block(X,1,Z,.42,2,.42,'#a0613b',t);egg(t,X,3.1,Z,1.5,1.7,1.5,((x+z)|0)%3?'#46b46e':'#f7a8c9')}solid(X-.25,X+.25,Z-.25,Z+.25,3)}}
// loose trees and flowers on every free lawn
for(let i=0,k=7;i<330;i++){k=(k*16807)%2147483647;let x=(k%4000)/10-200;k=(k*16807)%2147483647;let z=(k%3300)/10-168;if(Math.abs(x)<64&&Math.abs(z)<64||STREETS.some(s=>Math.abs(s-z)<11)||AVENUES.some(a=>Math.abs(a-x)<11)||Math.abs(x)<11||[...homes,...botHomes,...famHomes,...shops,...openPlaces].some(b=>Math.abs(b.x-x)<(b.w||14)/2+(b.park?3:12)&&z>b.z-(b.d||12)/2-4&&z<b.z+(b.d||12)/2+18))continue
if(i%3){for(let q=0;q<4;q++)egg(t,x+Math.sin(q*2.4)*.8,.16,z+Math.cos(q*2.4)*.8,.2,.18,.2,['#ff8fc8','#ffd34d','#ffffff','#a78bfa'][(i+q)%4])}else{block(x,1,z,.5,2,.5,'#a0613b',t);egg(t,x,3.4,z,1.8,2.1,1.8,['#46b46e','#5cc47a','#f7a8c9'][i%5>3?2:i%2]);solid(x-.3,x+.3,z-.3,z+.3,3)}}
fuse(t)
for(let [x,z,text] of [[-7.6,-70,'HOUSES ↑'],[-7.6,70,'SHOPS ↓'],[-70,7.6,'← SCHOOL'],[70,7.6,'LAKE →']]){let s=group(x,0,z,root);block(0,1,0,.16,2,.16,'#8a5a3b',s);sign(text,2.6,s)}}
function buildTown(field){
townRoot=group(0,0,0,field);solids=[];doings=[];buildings=[];lite=true;try{buildStreets(townRoot)}finally{lite=false}
// the meadow fence, open in the middle of each side
for(let j of [-1,1])for(let k of [-1,1]){solid(k<0?-60:8,k<0?-8:60,j*60-.3,j*60+.3,1);solid(j*60-.3,j*60+.3,k<0?-60:8,k<0?-8:60,1)}
for(let b of [...homes.map(h=>({...h,sale:true})),...botHomes,...famHomes,...shops.map(s=>({...s,shop:true})),...openPlaces]){b.paint=b.sale&&life.paint[b.id]||null;buildings.push(b);if(!b.park)placeSolids(b);setDoings(b)}}
function drawBuilding(b){
let kids=()=>{for(let c of [...(b.g?.children||[])])c.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})};if(b.g){kids();townRoot.remove(b.g)}
b.g=group(b.x,0,b.z,townRoot);b.base=group(0,0,0,b.g);b.top=group(0,0,0,b.g);b.inside=group(0,0,0,b.g)
lite=true;try{if(b.park){parks[b.park](b.base);sign(b.name,b.park==='sockland'?26:b.park==='fashion'?19:b.park==='stage'?8.2:b.park==='soccer'?6.4:4.4,group(b.park==='lake'?-20:0,0,b.park==='lake'?b.d/2-1:-b.d/2+.5,b.base))}else{shell(b,b.base,b.top);furnish(b,b.inside);if(b.sale&&!b.shop){let mine=life.owned.includes(b.id),s=group(-3.4,0,(b.d||12)/2+6.2,b.base);block(0,.8,0,.14,1.6,.14,'#8a5a3b',s);sign(mine?(life.home===b.id?'MY HOME':'MINE'):b.price+' COINS',2.2,s)}if(b.family)sign((life.family===b.family?'MY FAMILY':b.name.split(' ')[0].toUpperCase()),2.2,group(-3.4,0,8,b.base));if(b.owner)sign(b.owner.toUpperCase(),2.2,group(-3.4,0,8,b.base))}
if(!b.park){if(b.sale)settlePieces(b);measureFurniture(b);placeDoings(b)}fuse(b.base);fuse(b.top);if(!b.loose)fuse(b.inside)}finally{lite=false}}
// draw what is near, lift off the roof when you or the camera are inside
function townTick(p){
let made=false;for(let b of buildings){let dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz);if(d<125&&!b.g&&!made){drawBuilding(b);made=true}if(!b.g)continue;b.g.visible=d<150;if(b.park)continue
let w=(b.w||14)/2,D=(b.d||12)/2,inn=(q,e)=>Math.abs(q.x-b.x)<w+e&&Math.abs(q.z-b.z)<D+e;b.here=inn(p,.1)&&p.y<4.4
let block0=!act&&viewMoved(view)?!byEyes()&&between(b,p):Math.abs(p.x-b.x)<w+2.5&&b.z+D>p.z-1&&b.z-D<cam.position.z+1.5&&b.z<cam.position.z+D&&p.y<9
b.top.visible=byEyes()||!(b.here||block0||inn(cam.position,1));b.inside.visible=b.here||d<26}}
