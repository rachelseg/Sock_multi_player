const swatches={
 'Skin tone':['#ffdebc','#f7bd8d','#d99160','#ad633f','#84462d','#562e28'],
 'Hairstyle':['Bob','Curls','Buns','Crop','Waves','Pony','Messy','Spiky','Fade','Side part'],
 'Hair color':['#312338','#753c2b','#ffd36a','#cf5435','#8254e3','#f268a2'],
 'Hoodie':['#674bf0','#fd557f','#34c5af','#fda41c','#267ee3','#24233c'],
 'Pants':['#30305e','#4688c7','#548977','#a6497a','#d59c62','#171421'],Expression:['Lashes','Smile','Joy','Wink','Smirk','Freckles','Chill','Grin'],Head:['Normal','Headless']}
let look=[2,4,0,0,0,0,0,0],studio,previewCam,photo,mannequin
const namesOf=['Light','Peach','Tan','Bronze','Brown','Deep','Midnight','Chestnut','Honey','Copper','Violet','Rose','Purple','Pink','Mint','Orange','Blue','Black','Navy','Denim','Forest','Plum','Caramel','Black']
function dress(){
try{let data=JSON.parse(localStorage.sockStyle);if(data){look=data.look;while(look.length<8)look.push(0);look.length=8;color=data.color;pattern=data.pattern;face=data.face;$('names').value=data.name}}catch{}
Object.entries(swatches).forEach(([name,list],i)=>{
let title=document.createElement('h3'),row=document.createElement('div');title.textContent=name;row.className='row';$('wardrobe').append(title,row)
list.forEach((v,j)=>{let b=document.createElement('button');b.className=(i===1||i>=5)?'pattern':'color';if(i===1)b.textContent=v;else b.style.background=v;b.title=(i===1||i>=5)?v:name+' · '+namesOf[(i>1?i-1:i)*6+j];b.setAttribute('aria-label',b.title);b.onclick=()=>{look[i]=j;render()};row.append(b)})})
let shopClothes=document.createElement('button');shopClothes.textContent='Clothing shop →';shopClothes.style.cssText='margin-top:12px;font-size:14px;padding:7px 12px';shopClothes.onclick=()=>{$('search').value='';$('category').value='Clothing';$('fashion').click();selectLook(catalog.find(o=>o.id==='mask'),8,1)};$('wardrobe').append(shopClothes)
function tab(person){trial=null;orbit=0;turned=false;refreshModel();$("boutique").hidden=true;$("fashion").setAttribute("aria-pressed",false);$('socktools').hidden=person;$('wardrobe').hidden=!person;$('person').setAttribute('aria-pressed',person);$('socks').setAttribute('aria-pressed',!person);$('person').style.outline=person?'':'none';requestAnimationFrame(paint)}
$('person').onclick=()=>tab(true);$('socks').onclick=()=>tab(false)
$('dice').onclick=()=>{let rnd=n=>Math.floor(Math.random()*n);if(!$('boutique').hidden)return selectLook(catalog[rnd(catalog.length)],rnd(16),rnd(5));if($('socktools').hidden)look=look.map((v,i)=>rnd(Object.values(swatches)[i].length));else{color=rnd(7);pattern=rnd(5);face=rnd(4)}render()}
$('names').oninput=saveStyle
let oldRender=render
render=()=>{oldRender();saveStyle();document.querySelectorAll('#wardrobe .row').forEach((r,i)=>[...r.children].forEach((b,j)=>b.setAttribute('aria-pressed',look[i]===j)));refreshModel()}
try{photo=new T.WebGLRenderer({canvas:$('model'),alpha:true,antialias:true});photo.setPixelRatio(Math.min(devicePixelRatio,2))}catch{$('model').hidden=true;$('pair').hidden=false}
initShop();render();new ResizeObserver(paint).observe($('model'))
}
function saveStyle(){try{localStorage.sockStyle=JSON.stringify({look,color,pattern,face,name:$('names').value})}catch{}}
function clearModel(s){s?.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})}
let orbit=0;function paint(){let a=$('model');if(!photo||!a.clientWidth||!studio)return
let aspect=a.clientWidth/a.clientHeight,b=Math.max(1.95,1.36/aspect)
photo.setSize(a.clientWidth,a.clientHeight,false);previewCam=new T.OrthographicCamera(-aspect*b,aspect*b,b,-b,.1,40);let theta=orbit+(turned?Math.PI:0);previewCam.position.set(8*Math.sin(theta),1.97,8*Math.cos(theta));previewCam.lookAt(0,1.36,0);photo.render(studio,previewCam)}
function refreshModel(){if(!photo)return;clearModel(studio);studio=new T.Scene();studio.add(new T.HemisphereLight(0xffffff,0xffe6f2,2));let light=new T.DirectionalLight(0xfff3ce,2);light.position.set(-4,7,4);studio.add(light)
let base=mesh(new T.CylinderGeometry(1.24,1.15,.14,50),'#51c2b6',0,-.07,0,studio)
mannequin=group(0,0,0,studio);buildPerson(mannequin,true);paint()}
function oval(x,y,z,w,h,d,color,parent){
let obj=mesh(new T.SphereGeometry(1,lite?12:24,lite?8:16),color,x,y,z,parent);obj.scale.set(w,h,d);return obj}
function taper(parent,x,y,z,profile,depth,col){
let o=mesh(new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),lite?18:28),col,x,y,z,parent);o.scale.z=depth;return o}
function strand(parent,points,thick,col){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),12,thick,7,false),col,0,0,0,parent)}
function sculpt(parent,x,y,z,profile,d,col,power=.39){
let o=taper(parent,x,y,z,profile,d,col),g=o.geometry,v=g.attributes.position
for(let i=0;i<v.count;i++){let r=profile[i%profile.length][1],f=n=>r?Math.sign(n)*r*Math.pow(Math.abs(n/r),power):0;v.setXYZ(i,f(v.getX(i)),v.getY(i),f(v.getZ(i)))}
g.computeVertexNormals();return o}
// Slim top, thin jointed arms, wide block legs, big layered hair.
// Neck base y 1.6, hips y .95, knees y .53. runner.js in original/ has the first version.
// lower-detail shapes for bots and shop pictures
let lite=false
function slab(parent,x,y,z,w,h,d,col,r=.045){
let g=new T.BoxGeometry(2,2,2,lite?4:8,lite?4:8,lite?4:8),p=g.attributes.position,n=g.attributes.normal,half=[w/2,h/2,d/2];r=Math.min(r,...half)
let map=(u,s)=>{let a=Math.abs(u);return a<.1?0:Math.sign(u)*(s-r+r*Math.tan((a-.25)/.75*Math.PI/4))}
for(let i=0;i<p.count;i++){
let v=[p.getX(i),p.getY(i),p.getZ(i)].map((u,k)=>map(u,half[k])),core=v.map((q,k)=>Math.max(r-half[k],Math.min(half[k]-r,q))),e=v.map((q,k)=>q-core[k]),len=Math.hypot(...e)
p.setXYZ(i,...core.map((q,k)=>q+e[k]/len*r));n.setXYZ(i,...e.map(q=>q/len))}
return mesh(g,col,x,y,z,parent)}
// The face is one flat picture wrapped onto the head, like a decal.
let boyBody=false,faceHair=''
function faceDecal(head,mood,hair){
let W=1024,H=832,k=1664,a=document.createElement('canvas');a.width=W;a.height=H
let g=a.getContext('2d'),black='#17131c',brow='#'+new T.Color(hair).multiplyScalar(.6).getHexString()
g.translate(W/2,H/2);g.scale(k,-k);g.lineCap=g.lineJoin='round'
let line=(pts,w,c=black)=>{g.beginPath();g.moveTo(...pts[0]);g.bezierCurveTo(...pts[1],...pts[2],...pts[3]);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
let dot=(x,y,w,h,c)=>{g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fillStyle=c;g.fill()}
// beards and mustaches are painted under the mouth and eyes
if(faceHair){let c='#'+new T.Color(hair).multiplyScalar(.72).getHexString();g.fillStyle=c;if(faceHair==='beard'){g.beginPath();g.moveTo(-.3,.03);g.lineTo(-.255,.03);g.bezierCurveTo(-.24,-.06,-.2,-.075,-.11,-.066);g.bezierCurveTo(-.05,-.05,.05,-.05,.11,-.066);g.bezierCurveTo(.2,-.075,.24,-.06,.255,.03);g.lineTo(.3,.03);g.lineTo(.3,-.27);g.lineTo(-.3,-.27);g.closePath();g.fill();g.beginPath();g.ellipse(0,-.128,.085,.034,0,0,7);g.fillStyle=faceSkin;g.fill()}
if(faceHair==='stache'){g.beginPath();g.moveTo(0,-.062);g.bezierCurveTo(-.05,-.04,-.1,-.06,-.125,-.1);g.bezierCurveTo(-.08,-.095,-.04,-.105,0,-.093);g.bezierCurveTo(.04,-.105,.08,-.095,.125,-.1);g.bezierCurveTo(.1,-.06,.05,-.04,0,-.062);g.fill()}
if(faceHair==='goatee'){g.beginPath();g.ellipse(0,-.205,.055,.04,0,0,7);g.fill()}}
let guy=mood===6||mood===7
for(let j of [-1,1]){
let x=j*.115,shut=mood===2||mood===3&&j===1,lift=mood===4&&j===1?.03:0
guy?line([[j*.062,.1],[j*.09,.118],[j*.135,.122],[j*.18,.104]],.032,brow):line([[j*.07,.108+lift],[j*.095,.13+lift],[j*.135,.132+lift],[j*.165,.108+lift]],.015,brow)
if(shut)line([[x-.042,-.005],[x-.028,.04],[x+.028,.04],[x+.042,-.005]],.018)
else if(guy){dot(x,.006,.036,.05,black);dot(x,-.006,.027,.036,'#5b4030');dot(x,.002,.018,.026,black);dot(x-.012,.026,.012,.015,'#fff')}
else if(mood===1||mood===4){dot(x,.012,.027,.05,black);dot(x-.008,.032,.009,.012,'#fff')}
else{
dot(x,.008,.043,.057,black);dot(x,-.006,.034,.041,mood===5?'#4f9684':'#7c4a2c');dot(x,.004,.022,.029,black)
dot(x-.014,.029,.014,.017,'#fff');dot(x+.016,-.02,.007,.009,'#fff')
line([[j*.066,.036],[j*.085,.074],[j*.14,.076],[j*.176,.044]],.015)
line([[j*.155,.052],[j*.165,.058],[j*.176,.068],[j*.183,.078]],.01)
line([[j*.166,.034],[j*.178,.038],[j*.188,.046],[j*.197,.055]],.01)}
if(mood!==1&&mood!==4&&!guy)dot(j*.18,-.078,.034,.017,'#f2757a88')
if(mood===5)for(let i=0;i<3;i++)dot(j*(.125+i*.032),-.062-.016*(i%2),.0065,.0065,'#8d4a37')}
if(mood===2||mood===3||mood===7){
g.save();g.beginPath();g.moveTo(-.08,-.09);g.lineTo(.08,-.09);g.bezierCurveTo(.075,-.2,-.075,-.2,-.08,-.09);g.closePath();g.fillStyle=black;g.fill();g.clip();g.fillStyle='#fff';g.fillRect(-.1,-.113,.2,.03);dot(0,-.182,.045,.024,'#f0707f');g.restore()
}else if(mood===4)line([[-.06,-.13],[-.01,-.142],[.05,-.132],[.08,-.095]],.016)
else{let w=mood===1?.095:.06;line([[-w,-.108],[-w*.55,-.155],[w*.55,-.155],[w,-.108]],.016)}
let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
let o=new T.Mesh(new T.CylinderGeometry(.323,.323,H/k,32,1,true,-.95,1.9),new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:.72}))
o.userData.decal=true;head.add(o)}

const cloths={}
function fabric(kind){
if(cloths[kind])return cloths[kind]
let a=document.createElement('canvas');a.width=a.height=256;let g=a.getContext('2d'),seed=7,rnd=()=>(seed=seed*16807%2147483647)/2147483647
g.fillStyle='#e4e4e4';g.fillRect(0,0,256,256)
if(kind==='rib'){for(let x=0;x<256;x+=16){let q=g.createLinearGradient(x,0,x+16,0);q.addColorStop(0,'#bcbcbc');q.addColorStop(.5,'#fff');q.addColorStop(1,'#bcbcbc');g.fillStyle=q;g.fillRect(x,0,16,256)}}
else if(kind==='knit'){for(let y=0;y<256;y+=16)for(let x=0;x<256;x+=16){for(let k of [-1,1]){g.save();g.translate(x+8+k*3.6,y+8);g.rotate(k*-.5);g.beginPath();g.ellipse(0,0,3.6,9,0,0,7);g.fillStyle=k>0?'#fff':'#f1f1f1';g.fill();g.restore()}g.fillStyle='#00000022';g.fillRect(x-1,y,2,16)}}
else if(kind==='leopard'){g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let n=0;n<46;n++){let x=(n%7)*38+rnd()*18,y=Math.floor(n/7)*38+rnd()*18,w=7+rnd()*5;g.fillStyle='#b98f62';g.beginPath();g.ellipse(x,y,w,w*.8,rnd()*3,0,7);g.fill();g.strokeStyle='#2b1c17';g.lineWidth=5;for(let k=0;k<3;k++){let q=k*2.1+rnd();g.beginPath();g.arc(x,y,w+1,q,q+1.2);g.stroke()}}}
else{
let q=g.createRadialGradient(128,kind==='thigh'?140:70,8,128,128,150);q.addColorStop(0,'#fff');q.addColorStop(1,'#a9a9a9');g.fillStyle=q;g.fillRect(0,0,256,256)
for(let n=0;n<2600;n++){g.fillStyle=n%2?'#ffffff1c':'#0000001c';g.fillRect(rnd()*256,rnd()*256,1.5,3+rnd()*9)}
for(let n=0;n<7;n++){let y=(kind==='thigh'?170:20)+rnd()*70,x=rnd()*120;g.strokeStyle=n%2?'#ffffff50':'#0000002c';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+60,y+16,x+120,y-4);g.stroke()}
g.strokeStyle='#ffffff90';g.lineWidth=2;g.setLineDash([7,5])
g.strokeRect(9,-20,238,kind==='thigh'?310:258)
if(kind==='thigh'){g.beginPath();g.moveTo(20,62);g.quadraticCurveTo(100,70,120,0);g.stroke()}}
let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;if(kind==='rib')map.repeat.set(2.5,1);if(kind==='knit')map.repeat.set(1.5,1.5)
return cloths[kind]=map}
function wear(o,kind){o.material.map=fabric(kind);o.material.needsUpdate=true;return o}
// All hair is one mesh made of tapered locks that follow a curve and end in a point.
let faceSkin='#d99160'
function buildHair(head,hair,style){
let pos=[],col=[],idx=[],base=new T.Color(hair),up=new T.Vector3
function lock(points,w,t=.03,shade=1,N=16){
if(lite)N=Math.ceil(N*.6)
let curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),M=6,start=pos.length/3
for(let i=0;i<=N;i++){
let q=i/N,p=curve.getPoint(q),tan=curve.getTangent(q)
up.set(p.x,p.y-Math.min(p.y,.05),p.z).normalize().addScaledVector(tan,-up.dot(tan)).normalize()
let side=new T.Vector3().crossVectors(tan,up),f=Math.min(1,.5+q*2)*Math.sqrt(Math.max(0,1-q**2.6))
let shine=shade*(.86+.34*Math.exp(-(((q-.27)/.12)**2))+.16*q)
for(let j=0;j<M;j++){let a=j*2*Math.PI/M,v=p.clone().addScaledVector(side,Math.cos(a)*w*f).addScaledVector(up,Math.sin(a)*t*f)
pos.push(v.x,v.y,v.z);let c=base.clone().multiplyScalar(shine*(Math.sin(a)<-.1?.75:1)).addScalar(.05*Math.exp(-(((q-.27)/.1)**2)));col.push(c.r,c.g,c.b)
if(i<N){let n=start+i*M+j,m=start+i*M+(j+1)%M;idx.push(n,m,n+M,m,m+M,n+M)}}}}
let long={Waves:-1.12,Bob:-.36,Crop:-.24,Buns:-.12,Pony:-.1,Curls:-.42}[style]??-1
let frame={Waves:-.86,Bob:-.4,Crop:-.3,Buns:-.62,Pony:-.66,Curls:-.36}[style]??-.8
let wavy=style==='Waves'?.045:style==='Pony'?.035:.012,flick=style==='Bob'?-.07:style==='Crop'?.12:.13
let short=['Messy','Spiky','Fade','Side part'].includes(style)
if(short){
// boys' cuts: everything stays above the ears and the nape
let N=lite?20:30
if(style==='Messy')for(let layer=0;layer<3;layer++)for(let n=0;n<N;n++){let a=(n+layer*.37)/N*2*Math.PI,s=Math.sin(a),c=Math.cos(a),w=Math.sin(n*7.3+layer*2.1),R=.41+.03*layer,tip=(c>.55?.15:c>-.2?.07:.0)+layer*.1+w*.04;lock([[s*.04,.5+.03*layer,c*.04-.03],[s*.24,.47+.035*layer,c*.24],[s*(R-.02),.31+.03*layer,c*(R-.02)],[s*(R-.01)+w*.05,tip,c*(R-.01)+(c>.55?.03:0)]],.07,.032,.88+.1*((n+layer)%4),10)}
if(style==='Spiky'){for(let n=0;n<N;n++){let a=n/N*2*Math.PI,s=Math.sin(a),c=Math.cos(a);lock([[s*.1,.47,c*.1],[s*.33,.4,c*.33],[s*.4,.2,c*.4],[s*.4,c>.5?.19:c>-.2?.08:.02,c*.385]],.065,.026,.8+.08*(n%3),8)}for(let r=0;r<3;r++)for(let n=0;n<5+r*4;n++){let a=n/(5+r*4)*2*Math.PI+r*.5,q=.05+r*.13,s=Math.sin(a)*q,c=Math.cos(a)*q+.02,h=.46-r*.05,o=.09+r*.07;lock([[s,h-.05,c],[s*1.1,h+.09,c+.03],[s+Math.sin(a)*o*.7,h+.17,c+Math.cos(a)*o*.6+.06],[s+Math.sin(a)*o*1.2,h+.27-.03*r,c+Math.cos(a)*o+.1]],.075,.05,.95+.12*(n%3),8)}}
if(style==='Fade')for(let r=0;r<4;r++)for(let n=0;n<4+r*5;n++){let a=n/(4+r*5)*2*Math.PI+r,q=.04+r*.095,x=Math.sin(a)*q,z=Math.cos(a)*q,y=.5-r*r*.022,t=n*2.1+r;lock([[x,y-.05,z],[x+.05*Math.sin(t),y+.05,z+.05*Math.cos(t)],[x+.07*Math.sin(t+1.6),y+.09,z+.07*Math.cos(t+1.6)],[x+.06*Math.sin(t+3.2),y+.05,z+.06*Math.cos(t+3.2)]],.06,.045,.9+.13*(n%3),7)}
if(style==='Side part'){for(let n=0;n<N;n++){let a=n/N*2*Math.PI,s=Math.sin(a),c=Math.cos(a);if(c>.6)continue;lock([[s*.12,.48,c*.12],[s*.33,.41,c*.33],[s*.4,.2,c*.4],[s*.385,c>-.2?.06:.01,c*.385]],.068,.024,.82+.08*(n%3),8)}for(let r=-1;r<2;r++)for(let n=0;n<11;n++){let z=.355-n*.055-r*.02;lock([[-.2,.4+.05*r,z*.95],[-.08,.53+.05*r,z],[.16,.52+.05*r,z+.02],[.35,.36+.03*r,z*.93],[.395,.2-.02*(n%3),z*.85]],.052,.036,.92+.1*((n+r)%3),12)}}
}else for(let j of [-1,1]){
// back and sides, two overlapping layers
for(let layer=0;layer<2;layer++)for(let n=0;n<9;n++){
let a=1.22+n*.235+layer*.1,s=Math.sin(a)*j,c=Math.cos(a),R=.4+layer*.035,end=layer?long*.72-.05*(n%3):long-.07*(n%2)
let pts=[[s*.03,.515+layer*.012,c*.03-.02],[s*.25,.435+layer*.02,c*.25],[s*R,.2,c*R],[s*(R+.015),-.08,c*(R+.015)]]
let drop=-.08-end
for(let k=1;k<=4;k++){let y=-.08-drop*k/4,z=c*(R-.02),x=s*(R+.03)+j*wavy*Math.sin(k*2.1+n)
if(y<-.24)z=Math.min(z,-.27-.03*layer)
if(k===4){x+=j*flick*(.35+Math.abs(s));z-=Math.abs(flick)*.3;y+=.03}
pts.push([x,y,z])}
lock(pts,.098-.018*layer,.034,.88+.09*((n+layer*2)%4),20)}
// long pieces that frame the face
for(let n=0;n<4;n++){let a=.86+n*.13,s=Math.sin(a)*j,c=Math.cos(a),R=.405+.012*(n%2),end=frame*(1-n*.13),pts=[[j*.025,.522,.04],[s*.26,.435,c*.24],[s*R,.19,c*R],[s*R,-.06,c*R]]
for(let k=1;k<=4;k++){let y=-.06-(-.06-end)*k/4;pts.push([s*(R-.02)+j*(wavy*Math.sin(k*1.9+n)+(k===4?flick*.55:0)),y,y<-.22?Math.max(.27+.012*n,c*R):c*R])}
lock(pts,.056-.005*n,.026,1.02+.08*(n%3),20)}
// loose strands
for(let n=0;n<3;n++){let a=1+n*.55,s=Math.sin(a)*j,c=Math.cos(a);lock([[j*.02,.525,0],[s*.33,.43,c*.3],[s*.49,.2,c*.45],[s*.47,-.1,c*.45],[s*(.5+.04*n),-.26-.05*n,c*.47]],.011,.009,1.15)}
// bangs, parted near the middle
for(let n=0;n<6;n++){let x=j*(.022+n*.05),z=.392*Math.cos(x*2.4),tip=.115-n*.026+.02*(n%2)
lock([[j*.015,.52,.03],[x*.75+j*.02,.44,.21],[x+j*.012,.29,z*.97],[x+j*.02,.2,z],[x+j*(.045+.006*n),tip,z*.985]],.044,.02,.98+.09*(n%3),12)}
if(style==='Buns'){for(let n=0;n<13;n++){let a=n*2.4,r=.13;lock([[j*.27,.42,-.06],[j*.27+r*Math.cos(a),.47+r*.6*Math.sin(a),-.06+r*Math.sin(a*1.7)],[j*.29+r*1.1*Math.cos(a+1.3),.55+.05*Math.sin(a),-.06+r*Math.sin(a+1)],[j*.28+r*.7*Math.cos(a+2.6),.5+.09*Math.cos(a),-.05+r*Math.cos(a)]],.06,.045,.9+.1*(n%4),12)}
for(let n=0;n<4;n++)lock([[j*.27,.5,-.06],[j*(.31+n*.03),.64-n*.02,-.1+n*.03],[j*(.4+n*.035),.68-n*.09,-.14+n*.04]],.024,.014,1.1,8)}
if(style==='Curls')for(let n=0;n<2;n++){let pts=[[j*.3,.15,.2-n*.4],[j*.38,-.08,.2-n*.4]],turns=4
for(let k=0;k<=turns*6;k++){let q=k/(turns*6),a=k*Math.PI/3,r=.078*(1-q*.45);pts.push([j*.33+r*Math.cos(a)*j,-.18-q*(.72-n*.1),(n?-.35:.33)+r*Math.sin(a)])}
lock(pts,.052,.02,1.05,90)}
}
if(style==='Pony')for(let n=0;n<15;n++){let a=(n/14-.5)*2.7,s=Math.sin(a),e=-.72-.3*Math.cos(a)-.07*(n%3)
lock([[s*.03,.38,-.3],[s*.14,.6,-.42],[s*.27,.5,-.56],[s*.31+.03*(n%2),.15,-.58],[s*.27-.05*(n%2),-.2,-.52],[s*.31+.05*(n%2),(e-.2)/2,-.48],[s*.4,e,-.52]],.064,.034,.86+.09*(n%4),22)}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals()
let o=mesh(g,'white',0,0,0,head);o.material.vertexColors=true;o.material.side=T.DoubleSide;o.material.roughness=.5
// a cap under the locks so no scalp shows
let cap=mesh(new T.SphereGeometry(.375,28,12,0,2*Math.PI,0,1.32),new T.Color(hair).multiplyScalar(.72),0,.08,-.012,head);cap.material.side=T.DoubleSide
let back=short?mesh(new T.CylinderGeometry(.366,.338,.3,28,1,true,1.3,2*Math.PI-2.6),new T.Color(hair).multiplyScalar(.62).lerp(new T.Color(faceSkin),.32),0,.02,-.012,head):mesh(new T.CylinderGeometry(.378,.36,.42,28,1,true,1.08,2*Math.PI-2.16),new T.Color(hair).multiplyScalar(.66),0,-.03,-.012,head);if(short){for(let j of [-1,1])oval(j*.335,-.01,-.02,.045,.075,.05,faceSkin,head);let neck=mesh(new T.CylinderGeometry(.34,.332,.06,28,1,true,1.75,2*Math.PI-3.5),new T.Color(hair).multiplyScalar(.6).lerp(new T.Color(faceSkin),.62),0,-.155,-.012,head);neck.material.side=T.DoubleSide}back.material.side=T.DoubleSide
if(style==='Pony')mesh(new T.TorusGeometry(.075,.03,8,18),'#fffaf0',0,.42,-.33,head).rotation.x=.7
}
// A skinny splinter of broken blue coral from hip to floor: thin shaft, knobby joints, snapped twigs, needle tip.
function coralLeg(leg,j){
let g=group(0,0,0,leg);g.userData.coral=true
let ink0=new T.Color('#0a1f4d'),blue=new T.Color('#1273d6'),bright=new T.Color('#4cc4ff')
let finish=(o,glowy)=>{let p=o.geometry.attributes.position,c=[];for(let i=0;i<p.count;i++){let q=Math.max(0,Math.min(1,-p.getY(i)/.95)),k=q<.5?ink0.clone().lerp(blue,q*2):blue.clone().lerp(bright,(q-.5)*2);c.push(k.r,k.g,k.b)}
o.geometry.setAttribute('color',new T.Float32BufferAttribute(c,3));o.material.color.set('#fff');o.material.vertexColors=true;o.material.flatShading=true;o.material.roughness=.35;o.material.emissive.set('#0b62d8');o.material.emissiveIntensity=glowy;return o}
let bump=(q,at,w,h)=>h*Math.exp(-(((q-at)/w)**2))
// main shaft
finish(horn(g,[[0,.05,0],[j*.012,-.16,.012],[-j*.014,-.42,.018],[j*.01,-.66,-.01],[0,-.94,.012]],q=>.03*(1-q)**.7+.004+bump(q,.03,.07,.045)+bump(q,.46,.045,.024)+bump(q,.27,.03,.008)+bump(q,.68,.03,.008),'#fff',34,7),.14)
// a second strand that splits off at the hip and is snapped before the knee
finish(horn(g,[[j*.02,0,-.01],[j*.062,-.13,.02],[j*.056,-.25,.034],[j*.082,-.335,.04]],q=>.021-.008*q,'#fff',12,6),.14)
finish(horn(g,[[-j*.01,-.47,.01],[-j*.045,-.56,.0],[-j*.036,-.7,.01]],q=>.015*(1-q)+.002,'#fff',10,6),.45)
// snapped twigs, like broken branch coral
for(let [y,a,l,cut] of [[-.1,2.2,.075,1],[-.2,-1.9,.06,1],[-.36,.6,.085,0],[-.43,-1.3,.1,1],[-.52,1.6,.07,0],[-.62,-.4,.06,1],[-.72,2.0,.05,0]]){
let x=Math.sin(a),z=Math.cos(a),end=[x*(.02+l),y+l*.8,z*(.02+l)]
finish(horn(g,[[x*.005,y-.01,z*.005],[x*(.02+l*.55),y+l*.25,z*(.02+l*.55)],end],q=>cut?.0145-.004*q:.0145*(1-q)+.0015,'#fff',6,6),.22)
if(cut){let o=mesh(new T.ConeGeometry(.0125,.012,6),'#bfeaff',...end,g);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(x,1,z).normalize())}}
{let o=mesh(new T.ConeGeometry(.014,.014,6),'#bfeaff',j*.082,-.34,.04,g);o.rotation.x=Math.PI}}
function buildPerson(root,preview=false){
let [skin,style,hair,top,pants]=Object.values(swatches).map((v,i)=>v[look[i]])
let body=group(0,0,0,root),legs=[],arms=[];root.userData.rig={body,legs,arms,spread:.2}
if(root.userData.silver)hair='#dfe3ee'
let cloth=0,hiddenHead=look[6]===1;let worn={...outfit};if(preview&&trial)worn[trial.slot]=trial.id
let kit=decodeItem(worn.fit);if(kit){top=kit.main;cloth=({mask:6,rose:6,frost:6,tee:1,jacket:3,sport:4,polo:5,team:3,gala:3,stripe:1,heart:1,vest:1})[kit.id]||(cuts.bare.includes(kit.id)?7:cuts.loose.includes(kit.id)?8:cuts.slim.includes(kit.id)?9:0)}
let lower=decodeItem(worn.bottom),skinLegs=[0,0];if(lower){pants=lower.main;skinLegs=cuts.skinLegs[lower.id]||skinLegs}
let bare=cloth===7,oneLeg=look[7]===1,peg=j=>look[7]===3||look[7]===2&&j<0;root.userData.rig.oneLeg=oneLeg;if(cloth===8)root.userData.rig.spread=.3
if(cloth===6)root.userData.rig.spread=.42
let trim=new T.Color(top).multiplyScalar(.6),shade=new T.Color(pants).multiplyScalar(.7)
// hips, then a fitted top with a narrow waist
sculpt(body,0,0,0,[[.9,0],[.9,.315],[1,.312],[1.07,.28],[1.07,0]],.6,pants,.4);faceSkin=skin;let boy=boyBody||look[1]>5
let shirt=sculpt(body,0,0,0,[[1,0],[1,.318],[1.03,.313],[1.13,boy?.312:.243],[1.23,boy?.318:.216],[1.34,boy?.335:.245],[1.46,boy?.36:.3],[1.545,boy?.368:.315],[1.585,boy?.33:.29],[1.61,.2],[1.62,0]],.62,bare?skin:top,.5);if(!cloth)wear(shirt,'rib')
if(boyBody){let long0=cloth===8?.392:.374;sculpt(body,0,0,0,[[.845,long0-.02],[.875,long0],[1.06,long0-.006],[1.12,.325]],.67,bare?skin:top,.42);sculpt(body,0,0,0,[[.84,long0-.012],[.885,long0+.006],[.89,long0-.01]],.67,new T.Color(top).multiplyScalar(.72),.42)}
taper(body,0,0,0,[[1.58,0],[1.58,.15],[1.612,.135],[1.632,boy?.122:.098],[1.735,boy?.116:.092],[1.745,.08],[1.745,0]],1,skin)
if(!cloth){
sculpt(body,0,0,0,[[.985,.325],[1.045,.317]],.64,trim,.5)
oval(0,1.545,-.17,.25,.13,.1,trim,body)
for(let j of [-1,1]){strand(body,[[j*.07,1.6,.13],[j*.075,1.52,.2],[j*.08,1.38,.187]],.01,'#fffaf0');ball(j*.08,1.37,.187,.016,'#fffaf0',body)}}
let head=group(0,1.95,0,body);head.scale.setScalar(.9);root.userData.rig.head=head
if(!hiddenHead){
taper(head,0,0,0,[[-.31,.001],[-.31,.19],[-.298,.232],[-.27,.27],[-.22,.302],[-.15,.32],[.255,.32],[.29,.309],[.314,.285],[.325,.25],[.325,.001]],1,skin)
faceDecal(head,look[5]||0,hair)}
buildHair(head,hair,style)
for(let j of [-1,1]){
let leg=group(j*.171,.95,0,body);legs.push(leg)
let bareLeg=skinLegs[j<0?0:1],thigh=slab(leg,0,-.2,0,.334,.44,.385,bareLeg?skin:pants,.035);if(!bareLeg)wear(thigh,'thigh');if(oneLeg&&j>0)leg.visible=false
let knee=group(0,-.42,0,leg);leg.userData.knee=knee
let shin=slab(knee,0,-.195,0,bareLeg?.334:.342,.4,bareLeg?.385:.394,bareLeg?skin:pants,.035);if(!bareLeg){wear(shin,'shin');if(!worn.feet)slab(knee,0,-.385,0,.354,.05,.406,shade,.018)}
if(!worn.feet){
slab(knee,0,-.455,.022,.33,.12,.42,top,.045)
slab(knee,0,-.51,.022,.342,.04,.434,'#fffcf1',.018)
for(let i=0;i<2;i++)slab(knee,0,-.425-i*.034,.23,.14,.014,.024,'white',.007)}
if(peg(j))coralLeg(leg,j)
let sleeve=[1,2,4,5,7].includes(cloth)?skin:top,arm=group(j*(boy?.405:.372),1.512,0,body);arms.push(arm)
let upper=slab(arm,0,-.105,0,.172,.36,.19,bare?skin:top,.075),elbow=group(0,-.27,0,arm);arm.userData.elbow=elbow
let forearm=slab(elbow,0,-.125,0,.156,.32,.172,sleeve,.07);if(!cloth){wear(upper,'rib');wear(forearm,'rib')}
if(bare){}else if(sleeve===skin)slab(arm,0,-.245,0,.186,.03,.204,trim,.014);else slab(elbow,0,-.262,0,.18,.045,.196,trim,.02)
// clip hand: an open ring on a short wrist
slab(elbow,0,-.297,0,.1,.07,.11,skin,.03)
let hand=mesh(new T.TorusGeometry(.064,.034,10,20,4.7),skin,0,-.395,0,elbow);hand.scale.z=1.75;hand.rotation.order='YXZ';hand.rotation.set(0,j*.55,-.78)
}
if(cloth===3){block(0,1.33,.18,.028,.52,.025,'#e1e6fa',body);for(let j of [-1,1])block(j*.11,1.47,.19,.085,.23,.027,trim,body).rotation.z=-j*.5}
if(cloth===4)for(let n=0;n<3;n++)sculpt(body,0,0,0,[[1.4+n*.054,.285+n*.013],[1.426+n*.054,.292+n*.013]],.64,'white',.5)
if(cloth===5){for(let j of [-1,1])block(j*.09,1.56,.175,.11,.12,.022,'white',body).rotation.z=-j*.48;for(let i=0;i<3;i++)ball(0,1.49-i*.064,.193-i*.007,.014,'white',body)}
// necklaces, bags and belts sit in front of roomy tops
let front=group(0,0,cloth===8?.045:0,body)
for(let key of Object.values(worn)){let item=decodeItem(key);if(item)decorate(item,catalog.find(o=>o.id===item.id)?.slot==='neck'||['bag','belt'].includes(item.id)?front:body,head,legs,arms)}
// a coral leg replaces the whole leg, so nothing else shows on it
legs.forEach((leg,i)=>{if(peg(i?1:-1))for(let q of leg.children)q.visible=!!q.userData.coral})
let image=new Image()
image.onload=()=>{if(preview?root!==mannequin:root!==hero&&!root.userData.bot)return
if(!root.userData.noSocks)arms.forEach((arm,i)=>{let spriteMap=new T.Texture(image);spriteMap.colorSpace=T.SRGBColorSpace;spriteMap.needsUpdate=true;let s=new T.Sprite(new T.SpriteMaterial({map:spriteMap}));s.scale.set(.65,.9,1);body.add(s);arm.userData.sock=s})
pose(root,0,false,false,0);if(preview)paint()}
image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sock().replace('viewBox','width="240" height="340" viewBox'))
if(!preview)body.rotation.y=Math.PI
}
// your own steps follow how far you really moved, so your feet match your speed
let stride=0,lastStep=null,facing=0
function strideTime(dt,moving){let p=hero.position,d=lastStep?Math.hypot(p.x-lastStep[0],p.z-lastStep[1]):0;lastStep=[p.x,p.z];return stride+=moving&&d<3?Math.min(15*dt,Math.max(5*dt,d*1.55/bodySize()))/12:dt}
function pose(root,t,moving,climbing,dir,jump=false){
let {body,arms,legs}=root.userData.rig
body.rotation.y=Math.PI+dir
legs.forEach((leg,i)=>{let a=arms[i],k=i?1:-1,v=moving?Math.sin(t*12)*k:0;leg.rotation.x=jump?k*.3:v*.75;leg.userData.knee.rotation.x=jump?.5:climbing?Math.max(0,-v)*.8:moving?.1+Math.max(0,-Math.cos(t*12)*k)*1:0;a.rotation.x=climbing?-1.42+v*.88:jump?-2.75:moving?-v*.7:Math.sin(t*2+i)*.05;a.rotation.z=k*(climbing?.1:jump?.18:root.userData.rig.spread);a.userData.elbow.rotation.set(climbing?-.35:jump?-.2:moving?-.75:-.3,0,moving||climbing||jump?0:-k*.12)
if(a.userData.sock){let s=a.userData.sock;s.position.set(0,-.4,0).applyQuaternion(a.userData.elbow.quaternion).add(a.userData.elbow.position).applyQuaternion(a.quaternion).add(a.position);s.position.y-=.37;s.position.z+=.09;s.material.rotation=k*.13}
})
body.position.y=root.userData.rig.oneLeg&&moving?Math.abs(Math.sin(t*9))*.16:moving&&!climbing&&!jump?Math.abs(Math.cos(t*12))*.055:0
if(root===mannequin)body.rotation.y=0
}
const colorways=['#ee3e65','#ff9852','#ffdb27','#9fea43','#20c976','#21dbcb','#31c3ff','#3166e9','#6434cd','#b882ff','#f581dd','#ff49ab','#fff5db','#713923','#455070','#201c39']
const accents=['#fffaf0','#ffcc26','#25213d','#ff4694','#43faff']
const categories={head:'Head',face:'Face',back:'Back',fit:'Clothing',feet:'Shoes',neck:'Neck'}
const catalog=[]
for(let [slot,list] of Object.entries({
head:'cap|Berry cap|🧢|3,ears|Cat ears|🐱|6,halo|Halo|😇|9,tiara|Tiara|👑|6,bunny|Bunny ears|🐰|4,phones|Headphones|🎧|3,wizard|Wizard hat|🧙|6,cowboy|Sun hat|👒|4,flower|Flower band|🌼|2,bow|Big bow|🎀|3,party|Party hat|🎉|2,antenna|Alien|👽|5',
face:'shades|Shades|🕶️|2,round|Round specs|👓|3,visor|Space visor|🥽|4,patch|Eye patch|🏴‍☠️|2,blush|Cheek stars|⭐|1',
back:'pack|Daypack|🎒|6,wings|Sugar wings|🪽|12,cape|Hero cape|🦸|5,rocket|Jet pack|🚀|9,fairy|Fairy wings|🦋|8,blade|Crossed blades|⚔️|7',
fit:'mask|Midnight Masquerade|🎭|7,rose|Rose court|🌹|6,frost|Ice ballet|❄️|8,tee|Star tee|✨|1,jacket|Moto jacket|🏁|4,sport|Track kit|🏅|3,polo|Polo|🎾|2,team|Varsity|🧥|5,gala|Gala suit|🎩|8,stars|Star hoodie|🌟|3,stripe|Striped tee|👕|2,heart|Heart top|💗|2,vest|Scout vest|🏕️|4',
feet:'neon|Neon kicks|👟|4,boots|Tall boots|🥾|4,rollers|Skates|🛼|5',
neck:'scarf|Scarf|🧣|3,tie|Bow tie|🎀|2,pendant|Pendant|💎|3,pearls|Beads|📿|2'
}))for(let entry of list.split(',')){let [id,name,icon,price]=entry.split('|');catalog.push({id,slot,name,icon,price:+price})}
let outfit={},owned=new Set(),trial=null,selected,turned=false,ci=0,ai=0
function slotFor(o){return ["fit","feet","bottom"].includes(o.slot)?o.slot:o.id}
function decodeItem(key){if(!key)return;let [id,m=0,t=1]=key.split(':');return {id,main:colorways[m],accent:accents[t]}}
function decorate(item,body,head,legs,arms){
if(!item||sculptAccessory(item,body,head,legs,arms))return
let {id,main:m,accent:a}=item
const ring=(parent,y,r,t,col)=>{let o=mesh(new T.TorusGeometry(r,t,9,32),col,0,y,0,parent);o.rotation.x=Math.PI/2;return o}
const cone=(parent,x,y,z,w,h,col)=>mesh(new T.ConeGeometry(w,h,18),col,x,y,z,parent)
const star=(parent,x,y,z,r,col)=>{for(let i=0;i<5;i++)block(x+.45*r*Math.sin(i*1.257),y+.45*r*Math.cos(i*1.257),z,.43*r,r,.018,col,parent).rotation.z=-i*1.257}
if(catalog.find(o=>o.id===id)?.slot==="fit"){
let dark=new T.Color(m).multiplyScalar(.43),light=new T.Color(m).lerp(new T.Color('white'),.36)
let royal=['mask','rose','frost'].includes(id),sport=['sport','team'].includes(id)
let band=(parent,y,r,h,c,d=.72)=>sculpt(parent,0,0,0,[[y,r],[y+h,r]],d,c,.6)
if(royal){
let hem=id==='mask'?.49:id==='rose'?.62:.76
for(let layer=0;layer<3;layer++){
let topY=1.17-layer*.135,base=hem+(2-layer)*.1,r=.52+layer*.038
sculpt(body,0,0,0,[[base,0],[base,r],[base+.075,r-.023],[topY,.278],[topY,0]],.8,layer===0?m:layer===1?light:dark,.85)
band(body,base,r+.003,.025,a,.823)
for(let i=0;i<16;i++){
let t=i*Math.PI/8,x=Math.sin(t),z=Math.cos(t)
oval(x*r,base+.047,.81*r*z,.044,.049,.044,a,body)
if(!layer)strand(body,[[.29*x,1.14,.235*z],[.411*x,(base+1.14)/2,.334*z],[.535*x,base+.03,.437*z]],.01,a)
}}
band(body,1.09,.315,.075,a)
for(let j of [-1,1]){
oval(.14*j,1.114,-.27,.18,.106,.067,a,body).rotation.z=j*.34
block(j*.085,.913,-.389,.09,.392,.038,a,body).rotation.z=j*.26
strand(body,[[j*.258,1.598,.186],[j*.125,1.42,.228],[0,1.337,.234]],.022,a)}
for(let n=0;n<3;n++)for(let j of [-1,1])block(0,1.185+n*.059,.235,.178,.014,.014,a,body).rotation.z=.36*j
if(id==='rose')for(let n=0;n<6;n++)oval(.047*Math.sin(n*1.047),1.421+.047*Math.cos(n*1.047),.252,.038,.04,.023,light,body)
else star(body,0,1.47,.265,.091,a)
ball(0,1.437,.279,.033,'#fffceb',body)
}else{
band(body,1.045,.319,.036,a)
if(['gala','jacket','vest','team','sport'].includes(id)){
for(let j of [-1,1]){
block(j*.17,1.214,.185,.128,.027,.055,a,body).rotation.z=j*.35
strand(body,[[.245*j,1.565,-.192],[.189*j,1.389,-.224],[0,1.243,-.211]],.017,a)}
for(let n=0;n<5;n++)ball(0,1.137+n*.078,.244,.021,a,body)
star(body,0,1.408,-.251,.102,a)}
if(id==='tee'||id==='polo'){star(body,.135,1.457,.223,.08,a);band(body,1.124,.302,.019,a)}
}
arms.forEach((arm,i)=>{
if(royal)oval(0,-.05,0,.15,.16,.165,light,arm)
for(let n=0;n<2;n++)slab(arm,0,-.215+n*.045,0,.186,.02,.204,n?dark:a,.009)
if(royal||['team','jacket','gala','stars'].includes(id))slab(arm.userData.elbow,0,-.255,0,.188,.06,.204,a,.025)
if(sport)for(let j of [-1,1])block((i?1:-1)*.086,-.09,j*.032,.014,.26,.022,a,arm)
})
}
switch(id){
case 'gala':for(let j of [-1,1])block(j*.09,1.54,.247,.158,.113,.052,m,body).rotation.z=j*.34;ball(0,1.54,.275,.052,a,body);break
case 'stars':star(body,0,1.34,.266,.144,a);break
case 'stripe':for(let y of [1.15,1.31,1.47]){let q=y>1.4?.303:y>1.2?.252:.25;sculpt(body,0,0,0,[[y,q],[y+.065,q+(y>1.2?.02:-.012)]],.655,a,.5)};break
case 'heart':for(let j of [-1,1])oval(j*.047,1.345,.248,.064,.106,.023,a,body).rotation.z=-j*.64;break
case 'team':block(0,1.33,.236,.038,.602,.04,a,body);star(body,.154,1.475,.212,.088,a);break
}
for(let j of [-1,1]){
let ankle=legs[j<0?0:1].userData.knee
switch(id){
case 'vest':block(j*.193,1.203,.201,.177,.153,.062,a,body);break}
}}
function initShop(){
try{let v=JSON.parse(localStorage.runnerItems);for(let key of Object.values(v.outfit)){let o=catalog.find(c=>c.id===key.split(":")[0]);if(o)outfit[slotFor(o)]=key};owned=new Set(v.owned)}catch{}
$('turn').onclick=()=>{orbit+=Math.PI/2;paint()}
let model=$('model'),dragX=null
model.style.cssText+=';touch-action:none;pointer-events:auto;cursor:grab'
model.onpointerdown=e=>{dragX=e.clientX;model.setPointerCapture(e.pointerId)}
model.onpointermove=e=>{if(dragX!==null){orbit-=(e.clientX-dragX)*.018;dragX=e.clientX;paint()}}
model.onlostpointercapture=()=>dragX=null
$('fashion').onclick=()=>{$('wardrobe').hidden=$('socktools').hidden=true;$('boutique').hidden=false
for(let id of ['person','socks','fashion'])$(id).setAttribute('aria-pressed',id==='fashion')
selectLook(selected||catalog[0])}
$('category').onchange=$('search').oninput=()=>{drawRack();$('rack').scrollTop=0}
$('buyLook').onclick=()=>{
let {id,slot,price}=selected,key=id+':'+ci+':'+ai
if(!owned.has(id)){if(record<price)return;coins(-price);owned.add(id)}
slot=slotFor(selected);let remove=outfit[slot]===key
if(remove)delete outfit[slot];else{delete outfit[slot];outfit[slot]=key
// like Roblox, a few per spot: putting on one more takes off the oldest
let same=Object.keys(outfit).filter(k=>catalog.find(o=>o.id===outfit[k].split(':')[0])?.slot===selected.slot);while(same.length>(selected.slot==='extra'?8:3))delete outfit[same.shift()]}
try{localStorage.runnerItems=JSON.stringify({outfit,owned:[...owned]})}catch{}
selectLook(selected,ci,ai,remove)}
}
function drawRack(){
let search=$('search').value.toLowerCase().trim(),cat=$('category').value
let shown=catalog.filter(o=>(cat==='All'||cat===categories[o.slot]||cat==='Owned'&&owned.has(o.id))&&(o.name+' '+categories[o.slot]).toLowerCase().includes(search))
$('results').textContent=shown.length+' styles · '+shown.length*80+' color variants'
let scroll=$('rack').scrollTop;$('rack').replaceChildren()
for(let o of shown){let b=document.createElement('button');b.innerHTML=(pictures[o.id]?'<img src="'+pictures[o.id]+'" alt="">':'<span>'+o.icon+'</span>')+o.name+'<em>'+(outfit[slotFor(o)]?.split(':')[0]===o.id?'Wearing':owned.has(o.id)?document.body.classList.contains('dressing')?'Free':'Owned':o.price+' 🪙')+'</em>';b.setAttribute('aria-pressed',o===selected);b.onclick=()=>{let v=outfit[slotFor(o)]?.split(':');selectLook(o,v?.[0]===o.id?+(v[1]||0):ci,v?.[0]===o.id?+(v[2]||0):ai)};b.dataset.id=o.id;$('rack').append(b)}
watchPictures()
if(!shown.length)$('rack').textContent='No matches. Try All or clear your search.'
$('rack').scrollTop=scroll
}
function selectLook(item,m=ci,t=ai,remove=false){
ci=m;ai=t;selected=item;orbit=0;turned=item.slot==='back'
let key=item.id+':'+m+':'+t
trial=remove?null:{slot:slotFor(item),id:key}
let worn=outfit[slotFor(item)]===key,have=owned.has(item.id),need=item.price-record
$('tryName').textContent=item.name
$('buyLook').disabled=!have&&need>0
$('buyLook').textContent=worn?'Remove':have?'Wear':need>0?'Need '+need+' more':'Buy · '+item.price+' 🪙'
$('tryHint').textContent=worn?'Equipped • Saved on this device':have?'All colors unlocked • Select Wear':'Buy once to unlock all 80 color options.'
drawRack()
for(let slot of ['dye','accents']){
let primary=slot==='dye';$(slot).textContent=primary?'':'Trim'
;(primary?colorways:accents).forEach((v,i)=>{let b=document.createElement('button');b.style.background=v;b.title=(primary?'Base ':'Trim ')+v;b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',i===(primary?m:t));b.onclick=()=>selectLook(item,primary?i:m,primary?t:i);$(slot).append(b)})
}
refreshModel();requestAnimationFrame(paint)}
