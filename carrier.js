// The baby carrier: one little one on your chest, one on your back, and your hands are free.
const packed={}
const packSlot=id=>packed[id]||'front'
function givePack(id){let other=heldIds().find(q=>q!==id);packed[id]=other&&packSlot(other)==='front'?'back':'front'}
function buildHarness(body){let h=group(0,0,0,body),c='#5b6ee1',d='#3d4cb8',pad='#ffd34d',made=lite;lite=true;try{
// shoulder straps, waist belt and buckle
for(let j of [-1,1]){strand(h,[[j*.2,1.08,.235],[j*.23,1.4,.245],[j*.24,1.63,.13],[j*.24,1.65,0],[j*.24,1.63,-.13],[j*.23,1.4,-.245],[j*.2,1.08,-.235]],.045,d);slab(h,j*.24,1.655,0,.13,.05,.24,pad,.02)}
slab(h,0,1.03,0,.71,.12,.47,c,.05);slab(h,.3,1.03,.23,.12,.09,.04,pad,.02)
for(let k of ['front','back']){let q=h.userData[k]=group(0,0,0,h),z=k==='front'?1:-1;slab(q,0,1.0,z*.36,.36,.07,.34,c,.03);let w=slab(q,0,1.17,z*(k==='front'?.52:.63),.4,.34,.06,c,.05);motif(q,0,1.18,z*(k==='front'?.56:.67),.09,'star',pad);for(let j of [-1,1]){strand(q,[[j*.2,1.32,z*(k==='front'?.52:.62)],[j*.27,1.36,z*.38],[j*.26,1.42,z*.24]],.028,d);slab(q,j*.2,1.13,z*.4,.05,.24,.28,c,.02)}if(k==='back')q.children.at(-1),slab(q,0,1.1,-.29,.34,.3,.04,c,.03)}}finally{lite=made}return h}
function harnessFor(on){let rig=hero.userData.rig,h=rig.harness;if(!on){if(h)h.visible=false;return}if(!h||h.parent!==rig.body){h=rig.harness=buildHarness(rig.body)}h.visible=true;let used=heldIds().map(packSlot);h.userData.front.visible=used.includes('front');h.userData.back.visible=used.includes('back')}
// where a little one hangs, in the world
function packAt(f){let rig=hero.userData.rig,b=rig.body,s=sizeAt(ageOf(f.p)),front=packSlot(f.id)==='front';b.updateWorldMatrix(true,false);let v=new T.Vector3(0,1.02,front?.38:-.46).applyMatrix4(b.matrixWorld);v.y-=.93*s;return [v,s,b.rotation.y,front]}
function wearKid(f){let [v,s,ry,front]=packAt(f),t=f.clock,rig=hero.userData.rig,walk=[...'wasd'].some(k=>held.has(k))&&!act,r=pt(f,v.x,v.y,v.z,ry,'stand',t),sw=walk?Math.sin(timer*12)*.14:Math.sin(t*2)*.06;r.body.rotation.x=rig.body.rotation.x;r.legs.forEach((l,i)=>{l.rotation.set(-.75+sw*(i?1:-1),0,(i?1:-1)*.42);l.userData.knee.rotation.x=.65});r.arms.forEach((m,i)=>{let up=f.p.need?-2.2+Math.sin(t*11+i)*.3:front?-.7+Math.max(0,Math.sin(t*1.7+i*2))*-.9:-1.15;m.rotation.set(up,0,(i?1:-1)*(front?.45:.2));m.userData.elbow.rotation.set(front?-.3:-.5,0,0)});if(!front)r.head.rotation.y=Math.sin(t*.7)*.5;for(let a of rig.arms)if(a.userData.sock)a.userData.sock.visible=false;f.dot.visible=false;f.tag.visible=false}
