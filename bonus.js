// ---- little socks hidden along the obby, vanishing stairs, the rainbow glass bridge ----
// 24 kinds of little socks. Common ones are easy to find, rare ones less often, golden ones hardly ever.
const sockKinds=[['Pink Polka','#ff6fa5','dots','common'],['Sky Stripe','#5ec2ff','stripes','common'],['Lemon Drop','#ffd84a','plain','common'],['Minty','#5ed6a4','dots','common'],['Grape Jelly','#8b5cf6','stripes','common'],['Tangerine','#ff9130','plain','common'],['Bubblegum','#ff9bee','stripes','common'],['Ocean','#2f8cff','dots','common'],['Cherry','#f2415a','plain','common'],['Lime Fizz','#a3e635','stripes','common'],['Cocoa','#8a5a3b','dots','common'],['Cloud','#ffffff','plain','common'],['Peach Fuzz','#ffb38a','dots','common'],['Lavender','#c4a3ff','plain','common'],['Teal Wave','#14b8a6','stripes','common'],['Midnight','#312e81','dots','common'],
['Rainbow','rainbow','stripes','rare'],['Galaxy','#1e1b4b','stars','rare'],['Candy Cane','#ffffff','candy','rare'],['Dino','#22c07a','spikes','rare'],['Unicorn','#ffd1f0','horn','rare'],['Fuzzy Monster','#38bdf8','fur','rare'],['Golden Sock','#ffc531','shine','golden'],['Diamond Sock','#a5f3fc','shine','golden']]
const sockReward={common:5,rare:12,golden:30}
let finds={found:[],kinds:{}}
try{let v=JSON.parse(localStorage.sockFinds||'null');if(v)finds={found:v.found||[],kinds:v.kinds||{}}}catch{}
const keepFinds=()=>{try{localStorage.sockFinds=JSON.stringify(finds)}catch{}}
const hashN=n=>{n=Math.imul(n^n>>>16,0x45d9f3b);n=Math.imul(n^n>>>16,0x45d9f3b);return ((n^n>>>16)>>>0)/4294967296}
// one hidden sock in each section of 10, always at the same spot, so you and a friend hunt the same ones
function hideSocks(list){let plain=r=>!r.save&&!r.fade&&!r.blink&&!r.bounce&&!r.spin&&!r.halves&&!r.lava&&!r.timed&&!r.link&&!r.moving&&!r.lift&&r.type==='safe'&&r.shape!=='zig'
for(let s=1;s*10<LAST;s++){let opts=[];for(let i=s*10;i<s*10+10;i++)if(list[i]&&plain(list[i]))opts.push(i);if(!opts.length)continue;let i=opts[Math.floor(hashN(i0(s))*opts.length)],r=list[i],q=hashN(i*7+1),k=hashN(i*13+5)
let kind=k<.04?22+Math.floor(hashN(i)*2):k<.22?16+Math.floor(hashN(i+3)*6):Math.floor(hashN(i+9)*16),edge=r.shape==='ball'?1.75*r.size:r.disc||(r.shape==='pencil'?1.3:r.w/2),side=hashN(i*3)<.5?-1:1
r.lilSock=q<.5?{x:side*(edge+1.15),y:.55,z:0,kind}:q<.8?{x:0,y:2.05,z:0,kind}:{x:side*(edge+.8),y:1.6,z:-.4,kind}}}
const i0=s=>s*7919+17
const makeCourse2=makeCourse
makeCourse=function(){let l=makeCourse2();hideSocks(l);return l}
// a little sock you can see spinning in the air
function lilSockModel(kind,parent){let [,c,pat,rar]=sockKinds[kind],g=group(0,0,0,parent),col=c==='rainbow'?'#ff5e9c':c
let leg=tube(g,0,.22,0,.13,.42,col);tube(g,0,.46,0,.15,.1,pat==='candy'?'#f2415a':'#ffffff');let foot=tube(g,.12,.02,0,.13,.32,col);foot.rotation.z=Math.PI/2;ball(.28,.02,0,.13,col,g)
if(pat==='stripes'||c==='rainbow')for(let k=0;k<3;k++)tube(g,0,.1+k*.11,0,.135,.04,c==='rainbow'?['#ffd84a','#5ec2ff','#7ddc6c'][k]:'#ffffff')
if(pat==='dots'||pat==='stars')for(let k=0;k<4;k++)ball(Math.cos(k*1.6)*.13,.12+k*.08,Math.sin(k*1.6)*.13,.035,pat==='stars'?'#fff3a8':'#ffffff',g)
if(pat==='spikes')for(let k=0;k<3;k++){let o=mesh(new T.ConeGeometry(.05,.12,4),'#fff3a8',-.13,.15+k*.1,0,g);o.rotation.z=Math.PI/2}
if(pat==='horn'){mesh(new T.ConeGeometry(.05,.22,8),'#ffd84a',0,.62,0,g)}
if(pat==='fur')for(let k=0;k<6;k++)ball(Math.cos(k)*.14,.1+k*.06,Math.sin(k)*.14,.06,'#7dd3fc',g)
if(pat==='candy')for(let k=0;k<3;k++)tube(g,0,.08+k*.12,0,.135,.04,'#f2415a')
if(rar!=='common')g.traverse(o=>{if(o.isMesh){o.material.emissive=new T.Color(rar==='golden'?'#ffb300':'#ff7ad9');o.material.emissiveIntensity=.45}})
let glow=ball(0,.25,0,.48,rar==='golden'?'#fff3a8':'#ffffff',g);glow.material.transparent=true;glow.material.opacity=.18;g.scale.setScalar(1.25);return g}
const drawRow2=drawRow
drawRow=function(r){drawRow2(r);let s=r.lilSock;if(s&&!finds.found.includes(r.i)&&r.p){let g=r.sockObj=lilSockModel(s.kind,r.p);g.position.set(s.x,s.y,s.z)}else r.sockObj=null}
// new kinds of platforms
const drawShape2=drawShape
drawShape=function(r,p){let {shape,pal}=r
if(shape==='vstep'){let b=block(0,-.3,0,r.w,.6,r.l,pal[r.i%3],p);r.glow=b.material;block(0,.02,0,r.w*.8,.04,r.l*.15,'#ffffff',p);return}
if(shape==='glass'){r.panes=[];let cols=['#ff5e9c','#ffb347','#ffe178','#7ddc6c','#5ec2ff','#a78bfa'];for(let k=0;k<4;k++){let b=block(0,-.08,-r.l/2+r.l/8+k*r.l/4,r.w,.16,r.l/4-.06,cols[(r.i+k)%6],p);b.material.transparent=true;b.material.opacity=.55;b.material.emissive=new T.Color(cols[(r.i+k)%6]);b.material.emissiveIntensity=.35;r.panes.push(b)}for(let j of [-1,1]){let rail=block(j*(r.w/2+.05),.45,0,.06,.06,r.l,'#ffffff',p);rail.material.transparent=true;rail.material.opacity=.7;for(let z of [-r.l/2+.2,r.l/2-.2])block(j*(r.w/2+.05),.22,z,.07,.5,.07,'#e0f7ff',p)}return}
drawShape2(r,p)}
// ---- each moment in the obby ----
let fast=0,shards=[]
const update2=update
update=function(dt){update2(dt);if(party||!run&&!rows.length)return;fast=Math.max(0,fast-dt);let pos=hero.position
for(let i=Math.max(0,step-2);i<=Math.min(rows.length-1,step+3);i++){let r=rows[i]
// a hidden sock: get close and it's yours
if(r.sockObj&&r.p){let g=r.sockObj;g.rotation.y+=dt*2.4;g.position.y=r.lilSock.y+Math.sin(clock*3+i)*.12;let w=g.getWorldPosition(new T.Vector3());if(w.distanceTo(new T.Vector3(pos.x,pos.y+.9,pos.z))<1.25)grabSock(r)}
// vanishing stairs: stand still 2 seconds and the step drops
if(r.timed){if(r.gone){r.back=(r.back||0)+dt;if(r.back>3){r.gone=false;r.back=0;r.stood=0;if(r.p){r.p.visible=true;r.p.position.y=r.h}}}
else if(floor===i){r.stood=(r.stood||0)+dt;if(r.glow){let warn=r.stood>1.1;r.glow.emissive?.set(warn&&Math.sin(clock*28)>0?'#ff2d55':'#000000')}if(r.stood>=2){r.gone=true;r.back=0;if(r.p)r.p.visible=false;floor=-1;say('Too slow! The stair dropped',1.2)}}
else if(r.stood){r.stood=Math.max(0,r.stood-dt*2);if(!r.stood&&r.glow)r.glow.emissive?.set('#000000')}}
// glass bridge: shatter as soon as you step off
if(r.glass&&r.touched&&floor!==i&&step>i&&!r.shattered){r.shattered=true;r.gone=true;if(r.p){r.p.visible=false;shatter(r)}}}
for(let s of shards){s.v.y-=20*dt;s.m.position.addScaledVector(s.v,dt);s.m.rotation.x+=dt*6;s.m.rotation.z+=dt*4;s.t-=dt;s.m.material.opacity=Math.max(0,s.t*.6)}shards=shards.filter(s=>{if(s.t>0)return true;s.m.removeFromParent();s.m.geometry.dispose();s.m.material.dispose();return false})}
function shatter(r){for(let b of r.panes||[]){let w=b.getWorldPosition(new T.Vector3());for(let k=0;k<5;k++){let m=mesh(new T.TetrahedronGeometry(rnd(.15,.32)),b.material.color.getStyle(),w.x+rnd(-1,1),w.y,w.z+rnd(-.5,.5),scene);m.material.transparent=true;m.material.opacity=.7;m.material.emissive=b.material.color.clone();m.material.emissiveIntensity=.5;shards.push({m,v:new T.Vector3(rnd(-2,2),rnd(1,4),rnd(-2,2)),t:1.2})}}}
// glass panes and stairs come back when you try again
const spawn2=spawn
spawn=function(){for(let q of rows){if(q.glass&&q.shattered){q.shattered=false}if(q.timed&&(q.gone||q.stood)){q.gone=false;q.stood=0;q.back=0;if(q.p)q.p.visible=true}}fast=0;spawn2()}
// ---- finding a sock ----
const powerUps=[['🦘 Super jump!','jet',8],['⚡ Super speed!','fast',8],['🛡️ Free shield!','shield',1]]
function grabSock(r){let s=r.lilSock,[name,,,rar]=sockKinds[s.kind];r.sockObj.removeFromParent();r.sockObj=null;finds.found.push(r.i);let first=!finds.kinds[s.kind];finds.kinds[s.kind]=(finds.kinds[s.kind]||0)+1;keepFinds();coins(sockReward[rar])
let [pw,key,t]=powerUps[(r.i+finds.found.length)%3];if(key==='jet')jet=Math.max(jet,t);else if(key==='fast')fast=t;else shield=true;burst(hero.position.clone().setY(hero.position.y+1.2))
let have=Object.keys(finds.kinds).length;say((rar==='golden'?'🌟 ':rar==='rare'?'✨ ':'🧦 ')+(first?'NEW! ':'')+name+' sock! +'+sockReward[rar]+' 🪙 • '+pw+' • '+have+'/'+sockKinds.length+' collected',3.2);socksButton()}
// ---- the sock collection ----
function socksButton(){let b=$('socksbook');if(b)b.textContent='🧦 '+Object.keys(finds.kinds).length+'/'+sockKinds.length}
function sockBook(){let have=Object.keys(finds.kinds).length,stars={common:'',rare:' ✨ rare',golden:' 🌟 golden'};menu('🧦 My little socks: '+have+' of '+sockKinds.length,'Little socks hide off the edges and up high all over the obby. Each one gives coins and a power-up. Rare ✨ and golden 🌟 ones are harder to find!',sockKinds.map(([n,,,rar],k)=>[finds.kinds[k]?'🧦 '+n+stars[rar]+(finds.kinds[k]>1?' ×'+finds.kinds[k]:''):'❔ ??? '+stars[rar],()=>{}]));for(let b of $('items').children)b.classList.add('booksock')}
{let b=document.createElement('button');b.id='socksbook';b.onclick=()=>{if(run&&!party)sockBook()};document.querySelector('.controls').prepend(b);socksButton()}
