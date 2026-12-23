// ---- the only sound in the game: crying, made by code while somebody really cries ----
let soundOn=true,ctxA=null,cryOut=null,hiss=null,criers=new Map(),lastHeard=0
try{soundOn=localStorage.sockSound!=='0'}catch{}
function wakeSound(){if(ctxA){if(ctxA.state==='suspended'&&!document.hidden)ctxA.resume?.()?.catch?.(()=>{});return}let A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{setupSound(new A())}catch{ctxA=null}}
function setupSound(c){ctxA=c;criers.clear();let soft=c.createDynamicsCompressor();soft.threshold.value=-14;soft.ratio.value=4;cryOut=c.createGain();cryOut.gain.value=soundOn?.9:0;cryOut.connect(soft);soft.connect(c.destination);hiss=c.createBuffer(1,c.sampleRate,c.sampleRate);let q=hiss.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=Math.random()*2-1}
// one "waaah": the voice climbs, shakes and falls, then a little gasp for air. Returns how long it takes
function wail(to,pitch,t){let c=ctxA,d=rnd(.55,1.05),top=pitch*rnd(1.25,1.5),o=c.createOscillator(),g=c.createGain(),shake0=c.createOscillator(),sg=c.createGain(),beat=c.createOscillator(),bg=c.createGain(),amp=c.createGain()
o.type='sawtooth';o.frequency.setValueAtTime(pitch*.86,t);o.frequency.linearRampToValueAtTime(top,t+d*.28);o.frequency.linearRampToValueAtTime(top*.93,t+d*.62);o.frequency.linearRampToValueAtTime(pitch*.72,t+d)
shake0.frequency.value=rnd(5.5,7.5);sg.gain.value=pitch*.035;shake0.connect(sg);sg.connect(o.frequency);beat.frequency.value=rnd(9,13);bg.gain.value=.16;amp.gain.value=.84;beat.connect(bg);bg.connect(amp.gain)
g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.5,t+.07);g.gain.setValueAtTime(.5,t+d*.6);g.gain.exponentialRampToValueAtTime(.001,t+d)
// an open mouth: "w" slides into "aah"
for(let [f0,f1,q,v] of [[480,1150,2.2,1],[1300,1750,3,.55],[2900,3300,4,.28]]){let l=c.createBiquadFilter(),k=c.createGain();l.type='bandpass';l.Q.value=q;l.frequency.setValueAtTime(f0,t);l.frequency.linearRampToValueAtTime(f1,t+.16);l.frequency.linearRampToValueAtTime(f1*.8,t+d);k.gain.value=v;o.connect(l);l.connect(k);k.connect(g)}
g.connect(amp);amp.connect(to);for(let n of [o,shake0,beat]){n.start(t);n.stop(t+d+.03)}o.onended=()=>amp.disconnect()
let gasps=Math.random()<.3?2:1;for(let i=0;i<gasps;i++){let at=t+d+.07+i*.17,s=c.createBufferSource(),l=c.createBiquadFilter(),k=c.createGain();s.buffer=hiss;l.type='bandpass';l.Q.value=1.4;l.frequency.setValueAtTime(900,at);l.frequency.linearRampToValueAtTime(2100,at+.13);k.gain.setValueAtTime(.0001,at);k.gain.linearRampToValueAtTime(.13,at+.08);k.gain.linearRampToValueAtTime(.0001,at+.15);s.connect(l);l.connect(k);k.connect(to);s.start(at,Math.random()*.7);s.stop(at+.17);s.onended=()=>k.disconnect()}
return d+.12+gasps*.17+rnd(.04,.25)}
const cryPitch=age=>age<1?470:age<3?430:age<6?380:330
// who is crying right now, how loud and how high
function cryingNow(){let l=[],p=hero.position;if(act?.crying&&!act.yes&&act.on)l.push(['me',.8,cryPitch(life.age)]);if(isLiving())for(let f of folk)if(f.p.mykid&&f.p.need&&f.root.visible&&(!act||act.cast?.includes(f))){let v=1-f.pos.distanceTo(p)/24;if(v>.05)l.push([f.id,v*v*.85+.08,cryPitch(kidAge(f.p.k))*(.95+(f.name.length%5)*.03)])}return l}
function calmDown(all){for(let [id,c] of criers)if(all||!c.now){c.g.gain.cancelScheduledValues(ctxA.currentTime);c.g.gain.setTargetAtTime(0,ctxA.currentTime,.06);criers.delete(id);setTimeout(()=>c.g.disconnect(),700)}}
function cryFrame(){if(!ctxA||!soundOn||ctxA.state!=='running')return;lastHeard=performance.now();for(let c of criers.values())c.now=false
for(let [id,v,pitch] of cryingNow()){let c=criers.get(id),t=ctxA.currentTime;if(!c){let g=ctxA.createGain();g.gain.value=v;g.connect(cryOut);c={g,next:t+.05,n:0};criers.set(id,c)}c.now=true;c.g.gain.setTargetAtTime(v,t,.12);if(c.next<t)c.next=t+.03;if(c.next<t+.12){c.next+=wail(c.g,pitch,c.next);c.n++}}calmDown(false)}
// menus and pauses stop the crying too
setInterval(()=>{if(ctxA&&criers.size&&performance.now()-lastHeard>260)calmDown(true)},120)
const drawView1=drawView
drawView=function(){drawView1();cryFrame()}
const cryNow0=cryNow
cryNow=function(){let was=act;cryNow0();if(act&&act!==was)act.crying=true}
// ---- on, off and sleeping ----
for(let k of ['pointerdown','touchend','keydown','click'])addEventListener(k,wakeSound,{capture:true,passive:true})
const hushAll=()=>{try{ctxA?.suspend?.()?.catch?.(()=>{})}catch{}}
addEventListener('blur',hushAll);document.addEventListener('visibilitychange',()=>{if(document.hidden)hushAll()})
function showSound(){let b=$('sound');b.textContent=soundOn?'🔊':'🔇';b.setAttribute('aria-label',soundOn?'Crying sound is on':'Crying sound is off');b.title=b.getAttribute('aria-label')+' (M)'}
function nextSound(){soundOn=!soundOn;try{localStorage.sockSound=soundOn?'2':'0'}catch{}wakeSound();if(ctxA)cryOut.gain.setTargetAtTime(soundOn?.9:0,ctxA.currentTime,.05);showSound();if(run)say(soundOn?'🔊 You can hear crying':'🔇 No crying sound',1.6)}
$('sound').onclick=nextSound
addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;if(e.key.toLowerCase()==='m'&&run)nextSound()})
showSound()
