// Baggy tops, jeans and skirts. Loaded after accessories.js and before obby.js.
// Tops use the 'fit' slot, bottoms the 'bottom' slot, so any top goes with any bottom.
catalog.push(...[
['sweater','fit','Baggy sweater','🧶',5],['offshoulder','fit','Off-shoulder knit','🍒',5],['bighoodie','fit','Oversized hoodie','⚡',5],['cardigan','fit','Slouchy cardigan','🧸',5],
['corset','fit','Corset top','🎀',4],['cami','fit','Ruffle tank','🌼',3],['striped','fit','Striped sleeves','🎸',4],
['jeans','bottom','Baggy ripped jeans','👖',6],['oneleg','bottom','One-leg jeans','✂️',6],['cargos','bottom','Cargo pants','🔗',6],['flares','bottom','Fur-hem flares','⭐',6],
['jorts','bottom','Jorts and socks','🩳',4],['sweats','bottom','Baggy sweatpants','☁️',4],['pleated','bottom','Pleated skirt','🏫',4],['rara','bottom','Ruffle skirt','🩰',5]
].map(([id,slot,name,icon,price])=>({id,slot,name,icon,price})))
categories.bottom='Bottoms'
swatches.Legs=['Two legs','One leg','Peg leg','Two peg legs']
const cuts={bare:['corset','cami','offshoulder'],slim:[],loose:['sweater','bighoodie','cardigan','striped'],
// which legs show skin: [left, right]
skinLegs:{jorts:[1,1],pleated:[1,1],rara:[1,1],oneleg:[0,1]}}
const skinTone=()=>swatches['Skin tone'][look[0]]
const denim=(o,part='thigh')=>wear(o,part)
// block that widens from top to bottom
function flare(p,x,y,z,h,[w0,d0],[w1,d1],c,r=.045){if(boyBody){w1=w0+(w1-w0)*.2;d1=d0+(d1-d0)*.3;x*=.4}let o=slab(p,x,y,z,w1,h,d1,c,r),v=o.geometry.attributes.position;for(let i=0;i<v.count;i++){let q=v.getY(i)/h+.5;v.setX(i,v.getX(i)*(1+(w0/w1-1)*q));v.setZ(i,v.getZ(i)*(1+(d0/d1-1)*q))}o.geometry.computeVertexNormals();return o}
// gathered cloth ring: skirts, peplums, frills
function ruffle(p,y0,r0,y1,r1,d,c,waves=16,amp=.025,power=.7,sharp=false){
let U=waves*8,V=8,pos=[],uv=[],idx=[],f=n=>Math.sign(n)*Math.abs(n)**power
for(let v=0;v<=V;v++)for(let u=0;u<=U;u++){let q=v/V,a=u/U*2*Math.PI,s=Math.sin(a*waves);if(sharp)s=2*Math.abs(((u%8)/8)*2-1)-1;let r=r0+(r1-r0)*q**.85+amp*q*s;pos.push(f(Math.sin(a))*r,y0+(y1-y0)*q,f(Math.cos(a))*r*d);uv.push(u/U*3,1-q)}
for(let v=0;v<V;v++)for(let u=0;u<U;u++){let n=v*(U+1)+u;idx.push(n,n+U+1,n+1,n+1,n+U+1,n+U+2)}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return both(mesh(g,c,0,0,0,p))}
// loose threads around a cut edge
function fray(p,x,y,w,d,len,c,n=70){let pos=[];for(let i=0;i<n;i++){let q=i/n*4,k=Math.floor(q),t=(q-k)*2-1,[a,b]=[[t,1],[1,-t],[-t,-1],[-1,t]][k],l=len*(.5+((i*37)%10)/11),e=.007,X=x+a*w/2,Z=b*d/2,s=k%2?[0,e]:[e,0];pos.push(X-s[0],y,Z-s[1],X+s[0],y,Z+s[1],X+a*.012+s[0]*(i%3-1),y-l,Z+b*.012)}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return both(mesh(g,c,0,0,0,p))}
// torn hole: skin patch with threads across
function rip(p,x,y,z,w,h,skin){slab(p,x,y,z,w,h,.014,skin,.006);for(let i=0;i<5;i++){let Y=y-h*.4+h*.2*i;strand(p,[[x-w*.53,Y+.006*(i%2),z+.009],[x,Y-.008,z+.014],[x+w*.53,Y+.007*((i+1)%2),z+.009]],.0045,'#f4f1ea')}
for(let k of [-1,1])strand(p,[[x-w*.52,y+k*h*.52,z+.004],[x-w*.1,y+k*h*.6,z+.008],[x+w*.52,y+k*h*.5,z+.004]],.009,'#f4f1ea')}
const waist=(body,c,a)=>{denim(sculpt(body,0,0,0,[[.93,0],[.93,.332],[.99,.332],[.99,0]],.645,c,.42),'shin');for(let x of [-.22,-.1,.1,.22])for(let k of [-1,1])slab(body,x,.962,k*.212,.022,.075,.018,dark(c,.8),.006);shiny(ball(0,.962,.216,.018,a,body))}
// roomy sleeves; paw covers most of the hand
function sleeves(arms,c,kind,cuff,size=1,only){arms.forEach((arm,i)=>{let e=arm.userData.elbow,dress=o=>kind?wear(o,kind):o
if(only===undefined||only===i)dress(slab(arm,0,-.1,0,.225*size,.38,.245*size,c,.1))
dress(slab(e,0,-.06,0,.25*size,.25,.265*size,c,.1));dress(slab(e,0,-.19,0,.275*size,.2,.29*size,c,.09));wear(slab(e,0,-.3,0,.2*size,.1,.22*size,cuff,.035),'rib')})}
const loose=(body,c,kind,y=.95)=>{let o=sculpt(body,0,0,0,[[y,0],[y,.335],[y+.05,.375],[1.12,.372],[1.3,.345],[1.45,.35],[1.545,.335],[1.6,.24],[1.635,.13],[1.635,0]],.62,c,.58);if(kind)wear(o,kind);return o}
const hem=(body,c,y=.915)=>wear(sculpt(body,0,0,0,[[y,0],[y,.337],[y+.075,.347],[y+.075,0]],.63,c,.55),'rib')

Object.assign(accessories,{
sweater({m,a,body,arms}){
loose(body,m,'knit');hem(body,dark(m,.86));sleeves(arms,m,'knit',dark(m,.86))
wear(turn(hoop(body,0,1.635,.005,.118,.04,dark(m,.9)),Math.PI/2),'rib')
for(let y of [1.16,1.42])wear(sculpt(body,0,0,0,[[y,y<1.3?.374:.353],[y+.03,y<1.3?.371:.352]],.632,a,.58),'knit')
let g=group(0,1.285,.218,body);(boyBody?starry:heart)(g,0,0,0,boyBody?.11:.085,a,.014);for(let j of [-1,1])for(let k of [0,1])strand(g,[[j*(.13+k*.05),-.03,-.004],[j*(.15+k*.05),0,0],[j*(.13+k*.05),.03,-.004]],.008,a)
arms.forEach((arm,i)=>{let e=arm.userData.elbow;wear(slab(e,0,-.12,0,.274,.03,.29,a,.012),'knit')})},
offshoulder({m,a,body,arms}){
let g=group(0,0,0,body);wear(sculpt(g,0,0,0,[[.95,0],[.95,.335],[1.02,.34],[1.15,.285],[1.27,.275],[1.4,.33],[1.46,.345],[1.46,0]],.64,m,.55),'rib')
let c=group(0,1.445,0,g);c.rotation.z=-.13;let fold=ruffle(c,.075,.352,-.045,.385,.68,m,20,.006,.68);wear(fold,'rib');wear(ruffle(c,.075,.352,.05,.33,.66,dark(m,.8),20,.004,.68),'rib')
hem(body,dark(m,.86),.925);sleeves(arms,m,'rib',dark(m,.86),.92,0)
slab(arms[1],0,-.2,0,.225,.17,.245,m,.075);wear(arms[1].children.at(-1),'rib')
for(let z of [-1,1])strand(body,[[.2,1.46,z*.19],[.215,1.55,z*.16],[.215,1.605,z*.03]],.012,a)
beads(body,Array.from({length:7},(_,i)=>[0,1.36-i*.052,.187-.012*Math.sin(i*.5)]),.013,a);ribbon(body,.0,1.4,.235,.05,a,m)},
bighoodie({m,a,body,arms}){
loose(body,m,null,.93);hem(body,dark(m,.78),.895);sleeves(arms,m,null,dark(m,.78),1.04)
let hood=lathe(body,0,1.56,-.1,[[.13,-.03],[.235,-.01],[.27,.06],[.24,.13],[.19,.115],[.16,.05]],m,Math.PI*.58,Math.PI*.84);hood.scale.z=1.05
for(let j of [-1,1]){horn(body,[[j*.2,1.63,-.06],[j*.19,1.64,.06],[j*.1,1.6,.17],[j*.012,1.52,.215]],q=>.05*(1-q*.4),dark(m,.88));strand(body,[[j*.05,1.56,.215],[j*.06,1.46,.232],[j*.055,1.33,.226]],.0115,a);shiny(ball(j*.055,1.32,.226,.017,'#e6e8f2',body))
slab(body,j*.135,1.06,.222,.19,.17,.03,dark(m,.9),.02).rotation.z=j*.14}
shiny(slab(body,0,1.25,.216,.024,.62,.02,'#d7dae6',.006),.25,.3);shiny(slab(body,0,1.44,.235,.026,.055,.016,a,.006))
let back=group(0,1.26,-.226,body);back.rotation.y=Math.PI;starry(back,0,0,0,.17,a,.012);starry(back,0,0,.014,.105,m,.01);for(let [x,y,r] of [[-.19,.12,.04],[.2,-.1,.045]])starry(back,x,y,-.005,r,a,.01)
starry(body,-.17,1.36,.222,.045,a,.01);arms.forEach((arm,i)=>{for(let k=0;k<3;k++){let s=starry(arm.userData.elbow,(i?1:-1)*.147,-.03-k*.075,0,.03,a,.008);s.rotation.y=Math.PI/2}})},
cardigan({m,a,body,arms}){
loose(body,m,'knit',.93);hem(body,dark(m,.84),.895);sleeves(arms,m,'knit',dark(m,.84))
let v=new T.Shape();v.moveTo(-.115,.27);v.quadraticCurveTo(0,.2,.115,.27);v.lineTo(.075,-.3);v.lineTo(-.075,-.3);v.closePath();puff(body,0,1.235,.216,v,.012,'#fffaf0',.006)
for(let j of [-1,1]){wear(strand(body,[[j*.1,1.63,.06],[j*.135,1.55,.19],[j*.118,1.4,.226],[j*.09,1.15,.234],[j*.085,.92,.222]],.026,dark(m,.84)),'rib');wear(slab(body,j*.215,1.07,.21,.13,.13,.03,dark(m,.93),.02),'knit');heart(body,j*.215,1.075,.232,.026,a,.008)}
for(let i=0;i<4;i++)shiny(ball(.093-.003*i,1.33-i*.115,.262-.002*i,.021,a,body));ribbon(body,0,1.47,.232,.06,a,m)},
corset({m,a,body,arms}){
wear(sculpt(body,0,0,0,[[.985,0],[.985,.332],[1.04,.322],[1.13,.257],[1.23,.23],[1.34,.262],[1.42,.302],[1.42,0]],.645,m,.5),'thigh')
for(let j of [-1,1]){oval(j*.115,1.42,.125,.125,.075,.082,m,body);strand(body,[[j*.2,1.44,.17],[j*.215,1.56,.15],[j*.21,1.605,0],[j*.2,1.45,-.17]],.014,a)
for(let x of [.09,.17])strand(body,[[j*x*1.12,1.41,.19],[j*x*.92,1.23,.152],[j*x*1.25,1,.208]],.0075,a)
strand(body,[[j*.04,1.4,.205],[j*.035,1.23,.158],[j*.045,1.0,.216]],.009,dark(m,.7))}
for(let i=0;i<6;i++){let y=1.035+i*.066,z=i===0?.214:i<3?.178-.012*i:.15+.014*(i-1);for(let k of [-1,1])strand(body,[[-.036*k,y-.026,z],[0,y,z+.01],[.036*k,y+.026,z]],.0065,a)}
ribbon(body,0,1.425,.225,.062,a,m)
ruffle(body,1.47,.305,1.425,.325,.67,'#fffaf0',30,.008,.52);ruffle(body,1.01,.328,.945,.352,.66,'#fffaf0',30,.01,.5)
arms.forEach(arm=>{oval(0,-.17,0,.15,.105,.158,m,arm);for(let y of [-.085,-.262])turn(hoop(arm,0,y,0,.097,.012,a),Math.PI/2);ruffle(arm,-.262,.1,-.31,.135,1.05,'#fffaf0',14,.01,1)})},
cami({m,a,body}){
wear(sculpt(body,0,0,0,[[1.06,0],[1.06,.302],[1.13,.26],[1.23,.234],[1.34,.265],[1.45,.313],[1.45,0]],.645,m,.5),'thigh')
for(let j of [-1,1]){strand(body,[[j*.2,1.44,.185],[j*.205,1.55,.16],[j*.2,1.605,.02],[j*.19,1.55,-.14],[j*.19,1.44,-.185]],.012,m);ribbon(body,j*.205,1.605,.05,.035,a,m,false)}
ruffle(body,1.475,.31,1.4,.345,.67,pale(m,.3),18,.013,.55);ruffle(body,1.13,.262,.96,.43,.68,m,15,.028,.66);ruffle(body,1.135,.265,1.05,.36,.69,pale(m,.3),15,.022,.64)
for(let r=0;r<4;r++)for(let k=-2;k<=2;k++)ball((k+(r%2)*.5)*.065,1.18+r*.058,.158+.014*r-Math.abs(k)*.004,.0085,a,body);ribbon(body,0,1.41,.245,.07,a,m)},
striped({m,a,body,arms}){
loose(body,m,null,1.03);wear(turn(hoop(body,0,1.625,.005,.122,.026,dark(m,.8)),Math.PI/2),'rib')
let g=group(0,1.32,.222,body);starry(g,0,0,0,.13,a,.012);let i=starry(g,0,0,.013,.07,m,.01);for(let k of [-1,1])strand(g,[[k*.15,.07,-.004],[k*.21,.02,-.012],[k*.17,-.06,-.004]],.01,a)
arms.forEach(arm=>{let e=arm.userData.elbow;slab(arm,0,-.07,0,.235,.26,.255,m,.085);for(let k=0;k<3;k++)slab(arm,0,-.165-k*.042,0,.192,.044,.21,k%2?m:a,.018);for(let k=0;k<8;k++)slab(e,0,-.0-k*.042,0,.19+.007*k,.044,.206+.007*k,k%2?a:m,.018)})},

jeans({m,a,body,legs,ankles}){let skin=skinTone();waist(body,m,'#d8a24a')
legs.forEach((leg,i)=>{let j=i?1:-1,k=ankles[i].k;denim(flare(leg,j*.012,-.19,0,.46,[.345,.41],[.36,.44],m));denim(flare(k,j*.03,-.22,0,.49,[.362,.44],[.42,.56],m),'shin')
for(let n=0;n<2;n++)denim(slab(k,j*(boyBody?.012:.035),-.44-n*.05,.0,(boyBody?.375:.42)+.012*n,.075,(boyBody?.478:.565)+.012*n,dark(m,.93),.035),'shin')
if(!boyBody)rip(leg,j*.02,-.27,.215,.2,.075,skin);if(i&&!boyBody)rip(leg,-.03,-.13,.208,.12,.045,skin);if(boyBody){if(i)rip(k,.01,-.06,.224,.2,.09,skin)}else{rip(k,j*.03,-.1,.238,.24,.11,skin);if(!i)rip(k,-.06,-.27,.257,.13,.05,skin)}
strand(leg,[[j*.15,.0,.19],[j*.08,-.045,.213],[j*-.02,-.02,.212]],.006,'#e8b45c');slab(leg,0,-.09,-.214,.2,.19,.016,dark(m,.88),.012);strand(leg,[[-.07,-.06,-.226],[0,-.1,-.226],[.07,-.06,-.226]],.005,'#e8b45c')
if(!boyBody)fray(k,j*.035,-.515,.43,.57,.02,'#f4f1ea',80)})
if(boyBody)return;shiny(beads(body,Array.from({length:22},(_,i)=>{let q=i/21*2-1;return [-.2+q*.12,.95-.16*(1-q*q),.24]}),.0105,'#dfe2ee'),.15);starry(body,-.2,.775,.245,.035,a)},
oneleg({m,a,body,legs,ankles}){let skin=skinTone();waist(body,m,'#d8a24a')
let [long,short]=legs,k=ankles[0].k,s=ankles[1].k
denim(flare(long,-.012,-.19,0,.46,[.345,.41],[.36,.44],m));denim(flare(k,-.035,-.22,0,.5,[.365,.44],[.45,.58],m),'shin');denim(slab(k,-.035,-.47,0,.455,.08,.59,dark(m,.93),.035),'shin')
rip(long,-.02,-.25,.217,.2,.08,skin);rip(k,-.03,-.12,.24,.24,.1,skin);fray(k,-.035,-.505,.455,.59,.025,'#f4f1ea',80)
denim(flare(short,.012,-.07,0,.23,[.345,.41],[.375,.45],m));fray(short,.012,-.18,.37,.445,.055,'#f4f1ea',110)
slab(short,.17,-.1,.0,.02,.15,.2,dark(m,.9),.008)
for(let n=0;n<7;n++)knit(slab(s,.008*(n>3),-.07-n*.052,0,.352+.004*n,.056,.405+.005*n,n%2?a:'#fffaf0',.022));ribbon(s,0,-.04,.215,.075,a,m)
for(let q of [0,1])shiny(slab(short,0,-.29-q*.035,0,.342,.018,.394,q?a:'#2a2333',.007))},
cargos({m,a,body,legs,ankles}){waist(body,m,'#dfe2ee')
legs.forEach((leg,i)=>{let j=i?1:-1,k=ankles[i].k;wear(flare(leg,j*.012,-.19,0,.46,[.345,.41],[.37,.45],m),'thigh');wear(flare(k,j*.03,-.2,0,.44,[.372,.45],[.42,.52],m),'shin');wear(slab(k,j*.02,-.43,0,.375,.07,.45,dark(m,.8),.03),'rib')
let p=group(j*.205,-.24,.02,leg);slab(p,0,0,0,.075,.24,.27,dark(m,.92),.022);slab(p,j*.01,.085,0,.08,.08,.285,dark(m,.78),.018);for(let z of [-.08,.08])shiny(ball(j*.052,.07,z,.014,'#dfe2ee',p))
slab(k,j*.012,-.1,0,.385,.035,.47,dark(m,.7),.012);shiny(slab(k,j*.03,-.1,.24,.06,.05,.02,'#dfe2ee',.006),.2,.3);strand(k,[[j*.1,-.1,.236],[j*.12,-.2,boyBody?.244:.27],[j*.1,-.33,boyBody?.246:.27]],.014,a);strand(k,[[j*.07,-.1,.236],[j*.075,-.18,boyBody?.244:.268],[j*.05,-.27,boyBody?.246:.27]],.014,a)
slab(k,j*.03,-.25,.253,.2,.13,.03,dark(m,.9),.014)})
if(!boyBody)for(let n of [0,1])shiny(beads(body,Array.from({length:24},(_,i)=>{let q=i/23*2-1;return [.2+q*.13,.95-(.15+.09*n)*(1-q*q),.235]}),.011,'#dfe2ee'),.15);starry(body,.2,.7,.245,.035,a)},
flares({m,a,body,legs,ankles}){waist(body,m,'#ffce4d');shiny(turn(tube(body,0,.962,.222,.045,.02,'#ffce4d'),Math.PI/2),.15,.3);heart(body,0,.962,.236,.022,a)
legs.forEach((leg,i)=>{let j=i?1:-1,k=ankles[i].k;denim(flare(leg,j*.006,-.19,0,.46,[.342,.4],[.342,.4],m));denim(flare(k,j*.05,-.19,0,.42,[.345,.4],[.46,.6],m),'shin')
fluff(k,j*.055,-.43,0,.215,.085,.29,420,.075,pale(a,.35))
for(let [x,y,r] of [[.05,-.08,.05],[-.08,-.2,.035],[.07,-.29,.06]]){let s=starry(k,x+j*.02,y,.206+(-y)*.21,r,a,.01);s.rotation.x=-.2}starry(leg,-j*.05,-.2,.206,.05,a,.01);strand(leg,[[j*.15,.0,.19],[j*.08,-.045,.205],[j*-.02,-.02,.204]],.006,'#e8b45c')})},
jorts({m,a,body,legs,ankles}){waist(body,m,'#d8a24a')
legs.forEach((leg,i)=>{let j=i?1:-1,k=ankles[i].k;denim(flare(leg,j*.024,-.185,0,.45,[.345,.41],[.41,.52],m));fray(leg,j*.024,-.4,.4,.51,.05,'#f4f1ea',110);rip(leg,j*.04,-.25,.24,.17,.06,skinTone())
strand(leg,[[j*.15,.0,.19],[j*.08,-.045,.213],[j*-.02,-.02,.212]],.006,'#e8b45c');slab(leg,0,-.1,-.228,.2,.17,.02,dark(m,.88),.012)
wear(slab(k,0,-.27,0,.352,.27,.405,'#fffaf0',.05),'rib');for(let y of [-.17,-.205])slab(k,0,y,0,.357,.018,.411,a,.007)})},
sweats({m,a,body,legs,ankles}){sculpt(body,0,0,0,[[.92,0],[.92,.335],[1.0,.335],[1.0,0]],.645,dark(m,.85),.42);for(let j of [-1,1])strand(body,[[j*.02,.965,.214],[j*.04,.9,.235],[j*.05,.8,.235]],.011,a)
legs.forEach((leg,i)=>{let j=i?1:-1,k=ankles[i].k;flare(leg,j*.02,-.19,0,.47,[.35,.42],[.395,.48],m,.09);slab(k,j*.03,-.14,0,.41,.33,.5,m,.12);slab(k,j*.03,-.315,0,.425,.19,.52,m,.09);wear(slab(k,j*.01,-.415,0,.365,.075,.43,dark(m,.85),.028),'rib')
for(let q of [0,1]){slab(leg,j*(.186+.006),-.19,(q-.5)*.07,.02,.44,.026,a,.006).rotation.z=j*.05;slab(k,j*.238,-.19,(q-.5)*.07,.016,.27,.026,a,.006)}
if(i)starry(leg,.03,-.22,.232,.055,a,.01)})},
pleated({m,a,body,legs,ankles}){
let s=ruffle(body,1.0,.328,.73,.475,.72,m,26,.02,.68,true);ruffle(body,.765,.462,.745,.474,.725,a,26,.02,.68,true);sculpt(body,0,0,0,[[.96,.338],[1.015,.335]],.655,dark(m,.7),.45)
for(let x of [-.2,-.1,.1,.2])shiny(ball(x,.988,.222,.012,'#dfe2ee',body));shiny(slab(body,0,.988,.226,.09,.065,.018,'#dfe2ee',.012),.2,.3);slab(body,0,.988,.232,.055,.034,.016,dark(m,.7),.006)
shiny(beads(body,Array.from({length:20},(_,i)=>{let q=i/19*2-1;return [.2+q*.11,.97-.12*(1-q*q),.27+.035*(1-q*q)]}),.0095,'#dfe2ee'),.15)
legs.forEach((leg,i)=>{let k=ankles[i].k;slab(leg,0,-.06,0,.345,.17,.397,dark(m,.55),.03);wear(slab(k,0,-.2,0,.351,.42,.404,'#2a2333',.04),'rib');slab(k,0,-.0,0,.358,.035,.411,a,.012);ribbon(k,0,-.005,.215,.06,a,m)})},
rara({m,a,body,legs,ankles}){
sculpt(body,0,0,0,[[.95,.335],[1.01,.332]],.655,a,.45)
ruffle(body,.86,.36,.7,.53,.76,m,15,.035,.75);ruffle(body,.93,.34,.78,.49,.75,pale(m,.35),15,.032,.72);ruffle(body,1.0,.33,.87,.445,.73,m,15,.028,.7)
for(let q=0;q<14;q++){let t=q*Math.PI/7+.2,f=n=>Math.sign(n)*Math.abs(n)**.75;ball(f(Math.sin(t))*.535,.705,f(Math.cos(t))*.535*.76,.017,a,body)}
ribbon(body,.17,.97,.24,.085,a,m)
legs.forEach((leg,i)=>{let j=i?1:-1,k=ankles[i].k;slab(leg,0,-.06,0,.345,.17,.397,pale(m,.4),.03)
wear(slab(k,0,-.2,0,.351,.42,.404,'#fffaf0',.04),'rib');ruffle(k,.03,.175,-.03,.215,1.14,'#fffaf0',14,.012,.5);for(let [x,y] of [[-.08,-.12],[.07,-.2],[-.05,-.3]])heart(k,x,y,.208,.026,m,.006);ribbon(k,0,-.03,.24,.05,a,m,false)})}
})
