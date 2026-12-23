// ---- in the obby you fall apart into pieces when you lose, then pop back together at your checkpoint ----
let pieces=[],apart=0
function breakApart(){let rig=hero.userData.rig;if(!rig)return;hero.updateMatrixWorld(true);let p=hero.position,parts=[rig.head,...rig.arms,...rig.legs].filter(Boolean),used=new Set()
let make=(part,whole)=>{let g=new T.Group(),v=new T.Vector3();part.getWorldPosition(v);g.position.copy(v);scene.add(g);g.updateMatrixWorld(true);part.traverse(o=>{if(!o.isMesh||!o.visible||used.has(o)||!whole&&parts.some(q=>q!==part&&q!==rig.body&&isUnder(o,q)))return;used.add(o);let c=o.clone(false);o.updateMatrixWorld(true);c.matrixWorld.copy(o.matrixWorld);c.matrix.copy(o.matrixWorld);c.matrix.decompose(c.position,c.quaternion,c.scale);g.attach(c)});let out=v.clone().sub(p);out.y=0;out.normalize();pieces.push({g,v:new T.Vector3(out.x*rnd(2,4.5)+rnd(-1,1),rnd(4,8),out.z*rnd(2,4.5)+rnd(-1,1)),spin:new T.Vector3(rnd(-7,7),rnd(-7,7),rnd(-7,7)),floor:groundY??p.y})}
for(let q of parts)make(q,true);make(rig.body,false);hero.visible=false;apart=1.25}
const isUnder=(o,q)=>{for(let a=o;a;a=a.parent)if(a===q)return true;return false}
function pieceTick(dt){if(!pieces.length)return;for(let k of pieces){k.v.y-=22*dt;k.g.position.addScaledVector(k.v,dt);k.g.rotation.x+=k.spin.x*dt;k.g.rotation.y+=k.spin.y*dt;k.g.rotation.z+=k.spin.z*dt;if(k.g.position.y<k.floor+.15&&k.v.y<0&&k.floor>-50){k.g.position.y=k.floor+.15;k.v.y*=-.35;k.v.x*=.6;k.v.z*=.6;k.spin.multiplyScalar(.6)}}}
function clearPieces(){for(let k of pieces)k.g.removeFromParent();pieces=[]}
const hit1=hit
hit=function(fall,reason){if(party||apart>0)return;if(shield||fall)return hit1(fall,reason);breakApart();say(fall?'💥 Oof!':'💥 Bonk!',1);let wait=setInterval(()=>{if(apart>0)return;clearInterval(wait)},50);setTimeout(()=>{clearPieces();hero.visible=true;apart=0;if(!party)hit1(fall,reason)},1150)}
const update1=update
update=function(dt){if(apart>0&&!party){apart-=dt;clock+=dt;vy=0;return}update1(dt)}
const drawView2=drawView
drawView=function(){pieceTick(Math.min(.05,(performance.now()-(drawView.t||performance.now()))/1000));drawView.t=performance.now();drawView2()}
