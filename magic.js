// Small pen-and-ink illustrations shared by the arrivals and the journal.
const drawing=body=>`<svg viewBox="0 0 140 120" aria-hidden="true" fill="#e3c696" stroke="#502315" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`
const book=drawing(`<path fill="#752516" d="M6 30H134V102H6Z"/>
<path d="M70 29Q44 12 12 23V92Q42 82 70 98Q98 82 128 92V23Q96 12 70 29V98"/>
<path fill="none" d="M22 40l35 4M22 50l35 4M22 60l35 4M22 70l35 4M82 45l34-5M82 55l34-5M82 65l34-5"/>
<path class="turn" fill="#fff0c4" d="M70 29Q96 12 128 23V92Q98 82 70 98Z"/>`)
// Mirror one hand-drawn wing, keeping each hinge at the shoulder.
const wings=art=>[false,true].map(mirror=>`<g transform="${mirror?'translate(240 0) scale(-1 1)':''}"><g class="feathers">${art}</g></g>`).join('')
const flightArt=(name,art)=>`<svg class="${name}" viewBox="0 0 240 160" aria-hidden="true" stroke="#482616" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="#f9e6bf">${art}</svg>`
const owlWings=wings(`
 <path fill="#845134" d="M101 77Q86 24 48 23Q27 23 3 7Q15 32 38 38Q13 33 4 25Q10 45 41 51Q17 49 8 45Q14 61 46 64Q29 65 20 62Q30 75 53 76Q38 79 33 76Q41 86 65 85Q57 89 49 88Q63 98 94 90Z"/>
 <path fill="#cf9f68" d="M99 68Q89 31 56 25L18 17Q30 34 58 37L26 34Q43 47 61 48L29 49Q43 57 67 60L41 63Q54 70 71 69L55 75Q75 82 87 78Z"/>
 <path fill="#f3d29a" d="M100 63Q86 25 52 26Q60 37 69 38L52 38Q60 47 73 48L57 49Q62 57 80 57L66 61Q74 69 83 67L75 73Q85 80 97 78"/>
 <path fill="none" stroke-width="1.4" d="M76 40l5 5m-9-1 5 5m-3 3 7 3m-1 6 5 2M31 23l8 8m-5 7 9 7m-3 7 11 7m-4 6 10 6"/>
`)
const owlArt=(scroll,carrying=true)=>flightArt('postOwl',`
 ${owlWings}
 <path fill="#805237" d="M92 62Q82 94 104 118L94 134L120 129L146 134L136 118Q158 96 148 62Z"/>
 <path d="M101 75Q88 105 120 125Q152 105 139 75Z"/>
 <path fill="none" stroke="#895738" d="M104 94l4 4 4-4m4 2 4 4 4-4m4-2 4 4 4-4m-25 10 4 4 4-4m2 0 4 4 4-4"/>
 <path fill="#96603a" d="M86 28L104 37Q120 30 136 37L154 28L151 52Q160 83 120 94Q80 83 89 52Z"/>
 <path d="M120 57C90 20 78 75 120 89C162 75 150 20 120 57Z"/>
 <path fill="none" d="M110 40l5 5m15-5-5 5m-5-7v6"/>
 ${[106,134].map(x=>`<circle cx="${x}" cy="62" r="10" fill="#e7a535"/><circle cx="${x}" cy="62" r="6" fill="#311e1b"/><circle cx="${x-2}" cy="59" r="2.4" stroke="none" fill="white"/>`).join('')}
 <path d="M116 72L120 69L124 72L120 81Z" fill="#b87620"/>
 ${!carrying?'':scroll?'<rect x="75" y="118" width="90" height="21" rx="5"/><ellipse cx="164" cy="128" rx="6" ry="11"/><path d="M118 118V139M123 118V139" stroke="#8b221b" stroke-width="4"/>':'<path d="M87 114H153V155H87Z M87 155L120 128L153 155M87 114L120 139L153 114Z"/><circle cx="120" cy="137" r="7" fill="#861f19"/><path d="M117 134l3 4 3-4m-3 4v3" stroke="#f6ce7c" fill="none" stroke-width="1.3"/>'}
 <path d="M101 110v9m6-9v9m26-9v9m6-9v9" stroke="#bd751a" stroke-width="4"/>
`)
const goldWings=wings(`
 <path fill="#fff2c8" d="M98 87C70 86 22 60 4 10Q58 17 98 87Z"/>
 <path fill="#e6b45d" d="M97 88Q53 98 28 60Q68 65 97 88Z"/>
 <path fill="none" stroke-width="1.25" d="M9 15Q53 47 98 87M22 27L21 42M33 35L55 33M42 44L41 59M52 51L73 53M62 57L62 73M35 64L92 87M44 68L61 83M58 73L76 85"/>
`)
const goldenOrb=flightArt('goldenOrb',`<g class="wingBall">${goldWings}
 <circle cx="120" cy="90" r="34" fill="#8d4b19"/>
 <circle cx="118" cy="87" r="31" fill="#d69725"/>
 <circle cx="114" cy="82" r="25" fill="#f3be48" stroke="none"/>
 <ellipse cx="108" cy="72" rx="11" ry="6" transform="rotate(-25 108 72)" fill="#fff1a1" stroke="none"/>
 <path d="M88 79Q120 99 152 79L154 90Q120 111 86 90Z" fill="#ffe497"/>
 <path d="M93 69Q120 82 147 69M93 107Q120 121 147 107M120 57L132 70L120 90L108 70Z" fill="none" stroke-width="1.5"/>
 <path d="M120 80L133 94L120 109L107 94Z" fill="#ac6221"/>
 <path d="M120 86L127 94L120 101L113 94Z" fill="#ffed85"/>
 <path class="glint" d="M102 47L105 65L118 68L105 71L102 85L99 71L84 68L99 65Z" stroke="none" fill="#fffbd8"/>
</g>`)
const trophy=drawing('<path d="M45 30H20Q20 64 56 66M95 30H120Q120 64 84 66M64 64H76V91H64Z"/><path fill="#d39a39" d="M37 19H103Q99 76 70 76T37 19ZM48 91H92L99 104H41Z"/><path d="M70 30L74 41L85 43L76 50L79 61L70 55L61 61L64 50L55 43L66 41Z"/>')
const wand=drawing('<path d="M21 103L88 36L94 42L27 109Z" fill="#673321"/><path d="M99 9L103 26L122 30L103 34L99 51L95 34L78 30L95 26Z"/>')
Object.assign(scenes,{
 0:drawing(`<ellipse cx="70" cy="60" rx="43" ry="55" fill="#ae7432"/><ellipse cx="70" cy="60" rx="37" ry="49"/><g class="portrait" fill="#492417"><path d="M43 94Q49 80 62 78V68Q44 50 58 34Q79 18 87 46L93 55L87 57Q91 72 77 71L78 79Q92 82 97 94Q71 119 43 94Z"/><circle cx="50" cy="48" r="12"/><path d="M78 46h4" stroke="#e3c696"/></g>`),
 1:book,
 2:`<div class="brew">${pot}${['Java','AWS','React'].map((word,n)=>`<b style="--n:${n}">${word}</b>`).join('')}</div>`,
 3:drawing(`<g class="build"><path d="M70 10L116 35L70 60L24 35Z"/><path d="M24 35L70 60V111L24 85Z" fill="#ac7649"/><path d="M116 35L70 60V111L116 85Z" fill="#853424"/></g><path d="M39 58L33 63L39 73M54 65L60 75L54 80M50 62L44 79" fill="none"/><path class="wandTip" d="M88 75L131 32" stroke-width="6"/>`),
 4:drawing(`<path class="stars" fill="none" d="M14 35L33 13L50 27L80 8L107 20"/>${[[14,35],[33,13],[50,27],[80,8],[107,20]].map(([x,y],n)=>`<circle class="starPoint" style="--order:${n}" fill="#fff2b9" cx="${x}" cy="${y}" r="4"/>`).join('')}<path d="M68 70L40 110M68 70L96 110M68 70V113"/><g class="scope" transform="rotate(-23 70 60)"><path d="M15 55H74V66H15Z M38 50H98V71H38Z M73 45H120V76H73Z"/><ellipse cx="120" cy="60" rx="7" ry="16" fill="#542b21"/></g>`),
 5:goldenOrb,
 7:'<div class="delivery">'+owlArt(false)+'</div>'
})

// Keep the collected stamps separate from the larger arrival scenes.
const arrivals={
 1:`<div class="libraryBook">
 <div class="volume">
  <div class="leafRight"><svg viewBox="0 0 70 88"><path pathLength="1" d="M10 29q8-13 10-2t8-1l7 2 14-3M10 41l42-3M10 52l35-3"/></svg></div>
  <div class="binding"><span>✧</span></div>
  <div class="folioLeaf"></div><div class="folioLeaf"></div>
 </div>
 <svg class="quill" viewBox="0 0 80 90" aria-hidden="true" fill="#f4dfac" stroke="#522818" stroke-width="2">
  <path d="M13 70Q10 26 72 4L62 26L50 34L59 32Q47 56 13 70Z"/>
  <path fill="none" d="M2 88Q26 45 63 14M19 62L23 42M30 49L48 44M37 41L43 25"/>
  <path fill="#512416" d="M2 88L10 69L16 73Z"/>
 </svg></div>`,
 3:`<div class="workshopBuild">${drawing(`
  <path class="draft" pathLength="1" fill="none" d="M9 27L130 93M10 93L131 27M70 1V118M24 13V102M116 13V102"/>
  <path class="panelLeft" fill="#bd844a" d="M24 35L70 60V111L24 85Z"/>
  <path class="panelRight" fill="#823921" d="M116 35L70 60V111L116 85Z"/>
  <path class="panelTop" fill="#ffe6a8" d="M70 10L116 35L70 60L24 35Z"/>
  <path class="codeMark" pathLength="1" stroke="#fff1bd" stroke-width="4" fill="none" d="M39 58L33 63L39 73M50 62L44 79M54 65L60 75L54 80M81 79l8 4 16-26"/>
  <path class="spark" fill="#fff5bf" d="M110 3l4 13 12 4-12 4-4 13-4-13-12-4 12-4Z"/>`)}
 </div>`,
 4:'<div class="observatory">'+scenes[4]+'</div>',
 6:'<div class="grimoire">'+book+'<span>✧</span></div>',
 7:`<div class="owlPost">
   <div class="delivery">${owlArt(false,false)}</div>
   <div class="letter"><div class="stationery"><i>YA</i></div><div class="pocket"></div><div class="flapTop"></div><div class="wax">✦</div></div>
 </div>`
}
const visits=new Set()
const stamps=[scenes[0],book,pot,scenes[3],scenes[4],trophy,scenes[6],owlArt(false)]
const thanks='Every stamp collected! Thank you for following my footsteps.'
function showFolio(title,html){
 $('folioTitle').textContent=title
 $('folioBody').innerHTML=html
 $('folio').showModal()
 $('folio').scrollTop=0
}
function updateCount(){
 $('count').textContent=visits.size+'/8'
}
updateCount()
$('passport').onclick=()=>{
 showFolio('My map passport',`<p>${visits.size===8?thanks:'Visit each landmark to collect its stamp.'}</p><div class="stamps">${places.map(([label],i)=>`<button data-stop="${i}" aria-label="${label}, ${visits.has(i)?'collected':'unvisited'}" class="${visits.has(i)?'collected':''}">${visits.has(i)?stamps[i]:'<b>?</b>'}${label}</button>`).join('')}</div>`)
}
willow.onclick=()=>showFolio('Behind the willow',`<p>Three clues from my journey</p>
<details><summary>Which machine runs without a single circuit board?</summary><p>A computer system simulator in Java. You can watch the CPU execute a program one instruction at a time.</p><button data-stop="3">Visit the workshop →</button></details>
<details><summary>What did 12,000+ projects have in common?</summary><p>They supplied the data for DelaySense, a model that classifies delay risk across 130+ countries.</p><button data-stop="3">Find DelaySense →</button></details>
<details><summary>What fits inside an 8 × 8 square?</summary><p>A block of pixels from my image compression research. On those blocks, DCT was nearly optimal.</p><button data-stop="4">Visit the observatory →</button></details>
<button class="seal" data-stop="random">Take a secret passage</button>`)
$('folioBody').onclick=e=>{
 const button=e.target.closest('[data-stop]')
 if(!button)return
 $('folio').close()
 const choices=pins.map((_,i)=>i).filter(i=>i!==current)
 walk(button.dataset.stop==='random'?choices[Math.floor(Math.random()*choices.length)]:Number(button.dataset.stop))
}
function prepareEntry(i){
 const page=$('page')
 page.dataset.stop=i
 const fresh=!visits.has(i)
 visits.add(i)
 pins[i].classList.add('visited')
 updateCount()
 const header=document.createElement('div')
 header.className='stampNote'
 header.innerHTML=stamps[i]+'<span>'+(visits.size===8?thanks:(fresh?'Stamp collected':'Passport')+' · '+visits.size+' of 8')+'</span>'
 page.prepend(header)
 if(i===6){
  page.querySelectorAll('.skill-groups article').forEach((card,n)=>{
   card.style.setProperty('--order',n)
   card.insertAdjacentHTML('afterbegin',[wand,scenes[3],scenes[0],scenes[4],book,scenes[6]][n])
  })
 }
}

const hints=['Meet the engineer behind the ink','Turn the pages of my education','Stir a little Java into the cauldron','Explore the workshop','Look closer at image compression','Explore awards and recognition','Open my technical spellbook','Send a letter my way']
pins.forEach((pin,i)=>{
 pin.removeAttribute('title')
 pin.insertAdjacentHTML('beforeend','<small>'+hints[i]+'</small>')
})
$('moon').onclick=()=>{
 const night=$('atlas').classList.toggle('night')
 $('moon').setAttribute('aria-pressed',String(night))
 $('moon').firstElementChild.textContent=night?'☀':'☾'
}
const lights=document.createElement('div')
lights.id='lights'
lights.setAttribute('aria-hidden','true')
world.append(lights)
for(const [x,y] of [[116,266],[148,259],[214,246],[575,173],[646,171],[935,183],[1004,180],[1240,279],[1289,277],[1297,616],[529,655],[170,562]]){
 lights.insertAdjacentHTML('beforeend',`<i style="left:${x}px;top:${y}px"></i>`)
}
for(let i=0;i<9;i++){
 lights.insertAdjacentHTML('beforeend',`<b style="left:${420+i*90}px;top:${425+95*Math.sin(i*2)}px;animation-delay:-${i*.7}s"></b>`)
}

// A second traveller follows a short stretch of the drawn roads when idle.
let lastLane=-1,ghostTimer
function wander(){
 clearTimeout(ghostTimer)
 const ghost=$('ghost')
 ghost.replaceChildren()
 if(document.hidden||reduced.matches||travelling||$('atlas').hidden||$('atlas').inert||$('estate').hidden||document.querySelector('dialog[open]'))return
 // Find continuous stretches of road actually visible between the map controls.
 const bounds=viewport.getBoundingClientRect()
 const matrix=$('roads').getScreenCTM()
 if(!matrix)return
 const runs=[]
 lanes.forEach(({line,length},index)=>{
  let run=[]
  for(let d=0;d<length;d+=5){
   const p=line.getPointAtLength(d).matrixTransform(matrix)
   if(p.x>bounds.left+18&&p.x<bounds.right-18&&p.y>Math.max(bounds.top+18,82)&&p.y<bounds.bottom-74){
    if(!run.length)runs.push({index,run})
    run.push(d)
   }else run=[]
  }
 })
 const choices=runs.sort((a,b)=>b.run.length-a.run.length)
 const choice=choices.find(r=>r.index!==lastLane&&r.run.length>=45)||choices[0]
 if(!choice)return
 const {index,run}=choice
 lastLane=index
 const {line}=lanes[index]
 const spacing=23/Math.min(1,sx,sy)
 const steps=Math.min(18,Math.max(2,Math.floor((run.at(-1)-run[0])/spacing)+1))
 const distance=Math.min(run.at(-1)-run[0],spacing*(steps-1))
 const start=(run[0]+run.at(-1)-distance)/2
 for(let n=0;n<steps;n++){
  const d=start+distance*n/(steps-1)
  const p=line.getPointAtLength(d),q=line.getPointAtLength(d+2)
  const angle=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI+90
  const scale=1.08/Math.min(1,sx,sy)
  imprint(ghost,p,angle,n,scale,n*240)
 }
 ghostTimer=setTimeout(wander,steps*240+1650)
}
function resumeWandering(){
 clearTimeout(ghostTimer)
 ghostTimer=setTimeout(wander,150)
}
viewport.addEventListener('scroll',resumeWandering)
window.addEventListener('resize',resumeWandering)
document.addEventListener('visibilitychange',resumeWandering)
reduced.addEventListener('change',resumeWandering)
for(const id of ['entry','folio'])$(id).addEventListener('close',resumeWandering)
let lastSpark=0
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduced.matches||$('estate').hidden||e.timeStamp-lastSpark<46||document.querySelector('dialog[open]'))return
 lastSpark=e.timeStamp
 const spark=document.createElement('i')
 spark.className='dust'
 spark.textContent='✦'
 spark.style.left=e.clientX+5+'px'
 spark.style.top=e.clientY+6+'px'
 document.body.append(spark)
 setTimeout(()=>spark.remove(),550)
})
document.addEventListener('click',e=>{
 if(!e.target.closest('a[download]')||reduced.matches)return
 const courier=document.createElement('div')
 courier.className='courier'
 courier.setAttribute('aria-hidden','true')
 courier.innerHTML=owlArt(true)
 ;(document.querySelector('dialog[open]')||document.body).append(courier)
 setTimeout(()=>courier.remove(),2100)
})
function finishJourney(){
 if(!$('opening').hidden)revealMap()
 cancel()
 layout()
 $('ending').showModal()
}
$('finish').onclick=finishJourney
$('done').onclick=()=>$('ending').close()
$('ending').onclose=()=>{
 cover()
 $('enter').focus({preventScroll:true})
}

// Keep the daylight effects behind the traveller and clickable landmarks.
const sun=$('daylight')||document.createElement('div')
sun.id='daylight'
sun.setAttribute('aria-hidden','true')
world.prepend(sun)
for(let n=0;n<27;n++){
 const x=400+(n*127)%750,y=340+(n*73)%260
 sun.insertAdjacentHTML('beforeend',`<i style="left:${x}px;top:${y}px;animation-delay:-${n*.71}s">✦</i>`)
}
// Coordinates follow the engraved rooflines in the 1536 × 1024 illustration.
const pennants=[[450,555,0],[640,586,-1.3],[570,635,-2.2]]
sun.insertAdjacentHTML('afterbegin',`
 <svg id="weather" viewBox="0 0 1536 1024" fill="none" stroke-linecap="round">
  <defs>
   <radialGradient id="cloudShade">
    <stop stop-color="#361e11" stop-opacity=".09"/>
    <stop offset="1" stop-color="#361e11" stop-opacity="0"/>
   </radialGradient>
  </defs>
  <g class="shade" fill="url(#cloudShade)">
   <ellipse cx="345" cy="385" rx="340" ry="160"/>
   <ellipse cx="585" cy="300" rx="270" ry="175"/>
   <ellipse cx="1185" cy="730" rx="430" ry="205"/>
  </g>
  <g transform="translate(989 109)" stroke="#fff4dc">
   ${[0,1,2].map(n=>`<path class="wisp" style="animation-delay:-${n*3}s" stroke-width="7" d="M0 0 Q-4 -10 12 -14 T19 -26 Q16 -31 31 -35"/>`).join('')}
  </g>
  ${pennants.map(([x,y,delay])=>`<g transform="translate(${x} ${y})" stroke="#482416" stroke-width="1.4">
   <path d="M0 2V-24"/>
   <path class="pennant" style="animation-delay:${delay}s" fill="#803527" d="M0 -22q7 -4 15 0t15 0l-7 6 7 4q-8 4-15 0T0 -12Z"/>
  </g>`).join('')}
  <g id="flightWindow">
   <g class="broom" stroke="#43200f" stroke-linejoin="round">
    <path d="M-13 3Q8 3 36 -8Q41 -10 43 -7" stroke-width="4"/>
    <path d="M-9 0Q-23 -9-45 1l8 3-8 6 8 1-4 6Q-20 16-9 6Z" fill="#986032" stroke-width="2"/>
    <path d="M-35 1l18 1m-22 6 22-4m-17 9 17-7" stroke-width="1.5"/>
    <path d="M-16 -2l3 11m-7-11 3 12" stroke="#e5b659" stroke-width="2.5"/>
   </g>
  </g>
 </svg>`)

// Keep the flight inside the visible part of the scrolled illustration.
function positionFlight(){
 if(!viewport.clientWidth||!sx||travelling)return
 const width=viewport.clientWidth/sx
 const height=viewport.clientHeight/sy
 const size=Math.min(.5,viewport.clientWidth/1050)
 $('flightWindow').setAttribute('transform',`translate(${viewport.scrollLeft/sx} ${viewport.scrollTop/sy})`)
 const broom=document.querySelector('.broom')
 broom.style.setProperty('--flight',width+'px')
 broom.style.setProperty('--altitude',height+'px')
 broom.style.setProperty('--sizeX',size/sx)
 broom.style.setProperty('--sizeY',size/sy)
}
viewport.addEventListener('scroll',positionFlight)
new ResizeObserver(positionFlight).observe(viewport)
