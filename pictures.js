// Shop pictures: each item is drawn once on a small avatar when it scrolls into view, then kept.
const pictures={};let pictureLine=[],pictureEye,pictureShop,pictureBusy=false
const pictureViews={head:[2.28,.82,.5],face:[1.93,.36,.35],back:[1.45,1.05,Math.PI+.45],fit:[1.22,.62,.4],bottom:[.62,.66,.4],feet:[.2,.4,.75],neck:[1.42,.4,.2],extra:[1.35,1.2,.4]}
const pictureZoom={belty:[.95,.4,.2],handbag:[.98,.42,.45],legwraps:[.35,.42,.6],sleevelets:[1.15,.6,.4],charms:[1,.55,.4],earrings:[1.85,.42,.75],tail:[1,.75,Math.PI+.6],bag:[1,.45,.45],armwarmers:[1.15,.6,.4],bracelets:[1,.55,.4],warmers:[.35,.42,.6],belt:[.95,.4,.2],buddy:[1.8,.55,.4]}
function watchPictures(){
if(!photo||!('IntersectionObserver' in window))return
pictureEye?.disconnect();pictureLine=[];pictureEye=new IntersectionObserver(list=>{for(let e of list){let id=e.target.dataset.id;if(e.isIntersecting){if(!pictures[id]&&!pictureLine.includes(id))pictureLine.push(id)}else pictureLine=pictureLine.filter(q=>q!==id)}nextPicture()},{root:$('rack'),rootMargin:'60px'})
for(let b of $('rack').children)if(!pictures[b.dataset.id])pictureEye.observe(b)}
function nextPicture(){if(pictureBusy||!pictureLine.length||$('boutique').hidden)return;pictureBusy=true
setTimeout(()=>{pictureBusy=false;let id=pictureLine.shift();if(id&&!run){try{pictures[id]=takePicture(catalog.find(o=>o.id===id))}catch{pictures[id]=''}
for(let b of $('rack').children)if(b.dataset.id===id&&pictures[id]){let i=new Image();i.alt='';i.src=pictures[id];b.querySelector('span')?.replaceWith(i)}}nextPicture()},16)}
function takePicture(o){
if(!pictureShop){let c=document.createElement('canvas');pictureShop=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true,preserveDrawingBuffer:true});pictureShop.setSize(144,144,false)}
let s=new T.Scene(),mine=[outfit,trial,look],root=new T.Group();s.add(root,new T.HemisphereLight(0xffffff,0xffe6f2,2));let sun=new T.DirectionalLight(0xfff3ce,2);sun.position.set(-4,7,4);s.add(sun)
// a different color for each item so the rack is easy to scan
let n=catalog.indexOf(o),m=[11,6,9,2,7,10,0,5,14,1,13,4][n%12],a=[0,1,2,0,4,0,3][n%7]
try{lite=true;outfit={[slotFor(o)]:o.id+':'+m+':'+a};trial=null;look=[...look];if(o.slot==='back'||(accessories[o.id]&&o.id.startsWith('e_tail')))look[1]=3;look[6]=0;look[7]=0;buildPerson(root);root.userData.rig.body.rotation.y=0}finally{lite=false;[outfit,trial,look]=mine}
let fam0=o.id.match(/^e_([a-z]+)_/)?.[1],[y,z,turnBy]=pictureZoom[fam0]||pictureZoom[o.id]||pictureViews[o.slot]
if(o.id.startsWith('e_pal')){let f=o.name;[y,z]=f.includes('charm')?[1,.5]:f.includes('cuddle')?[1.35,.55]:f.includes('flying')?[1.75,1.1]:f.includes('head')?[2.3,.75]:[1.95,.75]}
if(o.id.startsWith('b_balloons'))[y,z]=[2.05,1.35]
let cam=new T.OrthographicCamera(-z,z,z,-z,.1,40);cam.position.set(8*Math.sin(turnBy),y+(o.slot==='neck'?-.2:.9),8*Math.cos(turnBy));cam.lookAt(0,y,0);pictureShop.render(s,cam);let url=pictureShop.domElement.toDataURL('image/webp',.8);clearModel(s);return url}
