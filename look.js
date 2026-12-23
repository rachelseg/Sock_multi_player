// ---- look around: drag to turn the camera, scroll or pinch to zoom, all the way in to see through your own eyes ----
const freshView=()=>({yaw:0,tilt:0,zoom:1,eyes:false})
let view=freshView(),sceneView=freshView(),viewAct=null,aimAt=null,lookHint=false
try{lookHint=!!localStorage.sockLook}catch{}
// scenes have their own camera, so turning one never changes how you walk afterwards
const nowView=()=>act?.cam?sceneView:view
const byEyes=()=>view.eyes&&!act&&!arr
const viewMoved=v=>v.eyes||v.yaw||v.tilt||v.zoom!==1
function rawDir(){return [+held.has('d')-held.has('a'),+held.has('s')-held.has('w')]}
// forward is always the way you are looking
function walkDir(){let [x,z]=rawDir();if(!view.yaw||!(x||z))return [x,z];let c=Math.cos(view.yaw),s=Math.sin(view.yaw);return [x*c+z*s,z*c-x*s]}
function watchCamera(){if(cam.watched)return;cam.watched=true;aimAt=new T.Vector3(0,0,-1);let look=cam.lookAt.bind(cam);cam.lookAt=(x,y,z)=>{x.isVector3?aimAt.copy(x):aimAt.set(x,y,z);look(aimAt.x,aimAt.y,aimAt.z)}}
// signs always face you, so tuck away the ones that would stand right in front of you
let tucked=[]
function tuckSigns(p){let reach=cam.position.distanceTo(p),v=new T.Vector3(),ray=p.clone().setY(p.y+1).sub(cam.position).normalize();for(let b of buildings)if(b.g?.visible&&Math.hypot(b.x-p.x,b.z-p.z)<40)b.base.traverse(o=>{if(!o.isSprite||!o.visible)return;o.getWorldPosition(v).sub(cam.position);let d=v.dot(ray);if(d>-1&&d<reach-.5&&v.addScaledVector(ray,-d).length()<3.2){o.visible=false;tucked.push(o)}})}
function lookFrame(){watchCamera();for(let o of tucked)o.visible=true;tucked=[]
if(act!==viewAct){viewAct=act;sceneView=freshView()}
let v=nowView(),p=hero.position,on=viewMoved(v)&&!arr;$('recam').hidden=!on;$('eyes').setAttribute('aria-pressed',view.eyes);$('eyes').hidden=!!act||!!arr
if(!lookHint&&!act&&!arr&&notice<-1.5){lookHint=true;say('🖱️ Drag to look around • Scroll to zoom',4);try{localStorage.sockLook='1'}catch{}}
if(!on)return
if(byEyes()){let s=party?bodySize():1,riding=party&&gear==='car',y=p.y+(riding?2.15:2.02*s),a=v.yaw,c=Math.cos(v.tilt);if(party&&life.started&&life.age<3&&!riding)y=p.y+1.05*s;else if(rolls()&&!riding)y-=.33*s
cam.position.set(p.x-Math.sin(a)*.12,y,p.z-Math.cos(a)*.12);cam.rotation.set(0,0,0);cam.lookAt(p.x-Math.sin(a)*(c+.12),y-Math.sin(v.tilt),p.z-Math.cos(a)*(c+.12));if(!climb&&gear!=='car'&&!(party?inRide():false)&&!rawDir().some(Boolean))angle=a;return}
let scene0=!!act?.cam,dir=cam.getWorldDirection(new T.Vector3()),far=Math.max(2,cam.position.distanceTo(aimAt)),aim=cam.position.clone().addScaledVector(dir,far),mid=scene0?aim.clone():new T.Vector3(p.x,aim.y,p.z)
let turnBy=q=>{let x=q.x-mid.x,z=q.z-mid.z,c=Math.cos(v.yaw),s=Math.sin(v.yaw);return new T.Vector3(mid.x+x*c+z*s,q.y,mid.z+z*c-x*s)}
let to=turnBy(aim),at=turnBy(cam.position),flat=Math.hypot(at.x-to.x,at.z-to.z)||.001,el0=Math.atan2(at.y-to.y,flat),el=T.MathUtils.clamp(el0+v.tilt,.05,1.45),R=far*(v.eyes?1:v.zoom);v.tilt=el-el0
let ux=(at.x-to.x)/flat,uz=(at.z-to.z)/flat;cam.position.set(to.x+ux*Math.cos(el)*R,Math.max(to.y+Math.sin(el)*R,scene0?.35:p.y+.35),to.z+uz*Math.cos(el)*R);cam.lookAt(to.x,to.y,to.z);if(!scene0&&party)tuckSigns(p)}
// what gets drawn: your own body is hidden while you look out of its eyes
function clearFace(){let hid=[],put=o=>{if(o?.visible){o.visible=false;hid.push(o)}},e=cam.position,v=new T.Vector3();for(let f of [...folk,...bots]){if(!f.root?.visible)continue;let r=f.root.getWorldPosition(v),d=Math.hypot(r.x-e.x,r.z-e.z);if(d<.75){put(f.root);continue}if(d<3.2)f.root.traverse(o=>{if(o.isSprite&&o.visible&&!o.userData.decal&&o.scale.x>.6)put(o)});for(let o of [f.tag,f.bubble])if(o?.visible&&o.getWorldPosition(v).distanceTo(e)<2.2)put(o)}return hid}
function drawView(){bodyFrame();lookFrame();if(!party)for(let k of ['carry','carry2','roll','rollout'])$(k).hidden=true;let hide=byEyes(),face=hide?clearFace():[],was=hero.visible,rideWas=vehicle?.visible;let aids=hide?[myChair?.g,...(sticks?.list||[])].filter(o=>o?.visible):[];for(let o of aids)o.visible=false;if(hide){hero.visible=false;if(vehicle&&gear==='sword')vehicle.visible=false}renderer.render(scene,cam);for(let o of [...face,...aids])o.visible=true;if(hide){hero.visible=was;if(vehicle)vehicle.visible=rideWas}}
// is a building standing between you and the camera?
function between(b,p){let q=cam.position,w=(b.w||14)/2+.8,D=(b.d||12)/2+.8;for(let i=0;i<=16;i++){let k=i/16;if(p.y+(q.y-p.y)*k<9&&Math.abs(p.x+(q.x-p.x)*k-b.x)<w&&Math.abs(p.z+(q.z-p.z)*k-b.z)<D)return true}return false}
function setEyes(on){if(act||arr||on===view.eyes)return;view.eyes=on;view.tilt=0;view.zoom=1;if(on){if(gear!=='car'||party)view.yaw=angle;say('👀 You see through your own eyes!',1.8)}}
function zoomBy(k){let v=nowView();if(v.eyes){if(k>1.02)setEyes(false);return}v.zoom=Math.min(2.2,Math.max(.32,v.zoom*k));if(v===view&&v.zoom<=.33&&k<1)setEyes(true)}
const fingers=new Map();let pinch=0
const board0=$('board')
board0.addEventListener('pointerdown',e=>{if(!run||arr)return;fingers.set(e.pointerId,[e.clientX,e.clientY]);try{board0.setPointerCapture(e.pointerId)}catch{}pinch=0;document.body.classList.add('looking')})
board0.addEventListener('pointermove',e=>{let f=fingers.get(e.pointerId);if(!f||!run||arr)return;let dx=e.clientX-f[0],dy=e.clientY-f[1];f[0]=e.clientX;f[1]=e.clientY
if(fingers.size>1){let [a,b]=[...fingers.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch&&d)zoomBy(pinch/d);pinch=d;return}
let v=nowView();v.yaw=Math.atan2(Math.sin(v.yaw-dx*.006),Math.cos(v.yaw-dx*.006));v.tilt=T.MathUtils.clamp(v.tilt+dy*.005,-1.3,1.3)})
const lift=e=>{fingers.delete(e.pointerId);pinch=0;if(!fingers.size)document.body.classList.remove('looking')}
for(let k of ['pointerup','pointercancel','lostpointercapture'])board0.addEventListener(k,lift)
board0.addEventListener('contextmenu',e=>e.preventDefault())
board0.addEventListener('wheel',e=>{if(!run||arr)return;e.preventDefault();zoomBy(Math.exp(Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?30:1)))*.0014))},{passive:false})
addEventListener('keydown',e=>{if(!run||e.repeat||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;if(e.key.toLowerCase()==='v')setEyes(!view.eyes)})
$('eyes').onclick=()=>setEyes(!view.eyes)
$('recam').onclick=()=>{Object.assign(nowView(),freshView())}
