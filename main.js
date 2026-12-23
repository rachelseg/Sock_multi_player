// RECONSTRUCTED: the original of this file was not recovered.
// runner.js and obby.js need these names: $, ink, color, pattern, face,
// record, score(), sock(), render(). The value ranges (7 colors, 5 patterns,
// 4 faces) and the storage key come from the original code; the sock artwork,
// the sock colors and the value of ink are stand-ins.
const $=id=>document.getElementById(id)
const ink='#24233c'
let color=0,pattern=0,face=0,record=0
try{record=Math.max(0,parseInt(localStorage.sockcoins)||0)}catch{}

const sockColors=[['Pink','#fd557f'],['Purple','#674bf0'],['Mint','#34c5af'],['Orange','#fda41c'],['Blue','#267ee3'],['Yellow','#ffd36a'],['Violet','#8254e3']]
const sockPatterns=['Plain','Stripes','Dots','Zigzag','Stars']
const sockFaces=['Happy','Joy','Wink','Surprised']

function score(){document.querySelectorAll('[data-coins]').forEach(el=>el.textContent=record)}

function sock(){
  const main=sockColors[color][1],pale='#fffaf0'
  const shape='M88 58H190V196C190 214 184 226 172 238L122 288C100 310 62 312 42 292C24 274 28 246 48 232L78 210C85 205 88 198 88 190Z'
  const star=(x,y)=>`<path transform="translate(${x} ${y})" d="M0-13 4-4 13-4 6 3 8 12 0 7-8 12-6 3-13-4-4-4Z"/>`
  const art=[
    '',
    [178,214,250,286].map(y=>`<rect x="0" y="${y}" width="240" height="15"/>`).join(''),
    [[104,182],[140,190],[174,178],[98,222],[134,228],[166,218],[62,250],[100,262],[136,262],[74,288]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8"/>`).join(''),
    [184,216,248,280].map(y=>`<path d="M20 ${y}${'l12-12 12 12'.repeat(9)}" fill="none" stroke="${pale}" stroke-width="8"/>`).join(''),
    [[106,186],[150,192],[116,232],[158,226],[68,254],[104,274],[62,286]].map(([x,y])=>star(x,y)).join('')
  ][pattern]
  const eye=x=>`<ellipse cx="${x}" cy="112" rx="8" ry="11" fill="${ink}"/><circle cx="${x-3}" cy="107" r="3" fill="white"/>`
  const line=p=>`<path d="${p}" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>`
  const looks=[
    eye(118)+eye(160)+line('M124 134Q139 150 154 134'),
    line('M108 114Q118 100 128 114')+line('M150 114Q160 100 170 114')+`<path d="M121 131H157Q155 155 139 155T121 131Z" fill="${ink}"/>`,
    eye(118)+line('M150 113H171')+line('M124 134Q139 150 154 134'),
    eye(118)+eye(160)+`<ellipse cx="139" cy="142" rx="8" ry="10" fill="${ink}"/>`
  ][face]
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 340"><defs><clipPath id="sockcut"><path d="${shape}"/></clipPath></defs><path d="${shape}" fill="${main}"/><g clip-path="url(#sockcut)" fill="${pale}">${art}<circle cx="38" cy="284" r="34"/></g><path d="${shape}" fill="none" stroke="${ink}" stroke-width="7" stroke-linejoin="round"/><rect x="78" y="22" width="122" height="44" rx="14" fill="${pale}" stroke="${ink}" stroke-width="7"/>${looks}</svg>`
}

let render=()=>{
  $('pair').innerHTML=sock()+sock()
  document.querySelectorAll('#socktools .row').forEach((row,i)=>[...row.children].forEach((b,j)=>b.setAttribute('aria-pressed',[color,pattern,face][i]===j)))
}

for(const [title,list,pick] of [
  ['Sock color',sockColors,n=>color=n],
  ['Pattern',sockPatterns,n=>pattern=n],
  ['Face',sockFaces,n=>face=n]
]){
  const h=document.createElement('h3'),row=document.createElement('div')
  h.textContent=title;row.className='row'
  list.forEach((item,n)=>{
    const b=document.createElement('button')
    if(Array.isArray(item)){b.className='color';b.style.background=item[1];b.title=item[0];b.setAttribute('aria-label',item[0])}
    else{b.className='pattern';b.textContent=item}
    b.onclick=()=>{pick(n);render()}
    row.append(b)
  })
  $('socktools').append(h,row)
}
score()
