const $=id=>document.getElementById(id)
const {name:fullName,role,degree,stops,links}=profile
const contact=contactPanel(links)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const places=[
 ['About','The Great Hall',0,'✧'],
 ['Education','The Library',1,'⚜'],
 ['Work Experience','The Brewing Room',4,''],
 ['Projects','The Workshop',2,'⚙'],
 ['Research','The Observatory',7,'☽'],
 ['Achievements','Quidditch Pitch',5,'⚯'],
 ['Skills','The Duelling Chamber',3,'✴'],
 ['Contact','The Owlery',6,'✉']
]
const titles=[
 'Meet the Mapmaker',
 'A Spell in School',
 'Brewing Work Experience',
 'Conjuring Projects',
 'Research Under the Lens',
 'Catching the Wins',
 'Defence Against the Dark Bugs',
 'Send an Owl'
]
$('profession').textContent=role
$('quick').innerHTML=professional()
document.querySelector('header').append($('qnav'))
observeExperience($('quick'))
const pot=`<svg viewBox="0 0 120 110" width="108" aria-hidden="true">
<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round">
<path d="M32 86l-6 12m61-12 6 12M24 51Q0 41 14 67M96 51q24-10 10 16"/>
<path fill="currentColor" d="M26 43Q-6 99 60 94Q126 99 94 43Z"/>
<ellipse cx="60" cy="43" rx="40" ry="8" fill="#bd7833"/>
<ellipse class="swirl" cx="60" cy="43" rx="26" ry="4" stroke="#ffe097" stroke-width="1.8" stroke-dasharray="24 11 16 8"/>
<path class="spoon" d="M60 43V7"/>
<path stroke="#ffd596" stroke-width="2" d="M28 60q-6 17 11 23"/>
</g>${[35,55,77,67,45].map((x,i)=>`<circle class="bubble" cx="${x}" cy="42" r="${3+i%3}" style="--drift:${(i%2?1:-1)*(4+i)}px;animation-delay:-${i*.17}s;animation-duration:${.72+i*.105}s"/>`).join('')}</svg>`
const scenes={
  2:pot,
  5:`<svg viewBox="0 0 140 110" width="128" aria-hidden="true">
   <g stroke="currentColor" stroke-width="4" fill="none">
    <path d="M26 98V57M70 98V35M114 98V57M8 98H132"/>
    <circle cx="26" cy="42" r="15"/><circle cx="70" cy="19" r="16"/><circle cx="114" cy="42" r="15"/>
   </g><circle class="ball" cx="70" cy="19" r="8" fill="#aa571b" stroke="currentColor"/></svg>`,
  6:`<svg viewBox="0 0 100 110" width="90" aria-hidden="true">
   <path d="M50 6Q68 20 91 19Q94 80 50 104Q6 80 9 19Q32 20 50 6Z" fill="none" stroke="currentColor" stroke-width="5"/>
   <path class="spark" fill="currentColor" d="M50 20L56 47L77 53L56 59L50 85L44 59L23 53L44 47Z"/></svg>`
}
const pins=places.map(([label,room],i)=>{
 const pin=document.createElement('button')
 pin.className='pin'
 pin.innerHTML=`<em class="placeFlag">${room}</em>${label}<span>${titles[i]}</span>`
 pin.title=room
 pin.setAttribute('aria-label',label+' — '+titles[i]+' · '+room)
 pin.onclick=()=>walk(i)
 $('places').append(pin)
 return pin
})
let current=-1,animation,arrival
const willow=$('willow')
for(let i=0;i<18;i++){
 const light=document.createElement('i')
 const angle=i*2.4
 light.style.left=50+Math.cos(angle)*(43+i%4*8)+'%'
 light.style.top=42+Math.sin(angle)*(28+i%5*6)+'%'
 light.style.animationDelay=-i*.73+'s'
 willow.append(light)
}
function cancel(){
 resetMap()
 cancelAnimationFrame(animation)
 clearTimeout(arrival)
 $('tracks').replaceChildren()
}
// Roll from the heel to the ball of the foot. The outer group holds
// the road tangent so the landing animation never slides along the map.
function imprint(layer,p,angle,index,scale=1,delay=0){
 const side=index%2?1:-1
 const tilt=side*(6+2*Math.sin(index*1.7))
 const width=5+.55*Math.cos(index*2.3)
 layer.insertAdjacentHTML('beforeend',`<g class="footfall" style="--delay:${delay}ms"
  transform="translate(${p.x} ${p.y}) rotate(${angle}) scale(${side*scale} ${scale}) translate(${width} 0) rotate(${tilt*side})">
  <path class="heel" d="M-3 4Q0 3 3 4L3 7Q2.9 10 0 10T-3 7Z"/>
  <path class="sole" d="M-2.5 2C-2 -1 -5 -3 -4 -7C-3 -11 1 -11 3 -8C5 -5 4 -1 3 2Z"/>
 </g>`)
}
function ease(t){
 t=Math.max(0,Math.min(1,t))
 return t*t*(3-2*t)
}
// Brief acceleration and braking with an even cadence in between.
function pace(t){
 const ramp=.16
 if(t<ramp)return t*t/(2*ramp*(1-ramp))
 if(t>1-ramp)return 1-pace(1-t)
 return (t-ramp/2)/(1-ramp)
}
function trail(start,end,duration,done){
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 const [x,y]=start,[u,v]=end
 const vertical=Math.abs(u-x)<90
 const turn=vertical?(x<innerWidth/2?1:-1)*Math.min(innerWidth*.35,210):0
 const bend=vertical?-45:(u-x)*.22
 path.setAttribute('d',`M${x} ${y} C${x+turn+(u-x)*.42} ${y+bend+45} ${u+turn-(u-x)*.42} ${v-bend-45} ${u} ${v}`)
 const length=path.getTotalLength(),count=Math.max(4,Math.round(length/26))
 let step=0
 const begin=performance.now()
 function frame(now){
  const progress=pace(Math.max(0,Math.min(1,(now-begin)/duration)))
  while(step<count && step<count*progress){
   const d=length*step/count,p=path.getPointAtLength(d),q=path.getPointAtLength(d+1)
   const angle=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI+90
   imprint($('tracks'),p,angle,step++)
  }
  if(progress<1)animation=requestAnimationFrame(frame)
  else done?.()
 }
 if(reduced.matches)done?.()
 else animation=requestAnimationFrame(frame)
}
function cover(){
 cancel()
 current=-1
 $('atlas').hidden=true
 $('cover').hidden=false
 trail([innerWidth*.24,innerHeight],[innerWidth*.48,$('enter').getBoundingClientRect().bottom+16],1800)
}
// Coordinates are measured in the original illustration. Each lane leads
// clockwise from one doorway to the next, with a ninth node at the west gate.
const nodes=[[200,376],[589,258],[916,260],[1172,392],[1205,737],[1028,847],[575,823],[221,842],[184,449]]
const bends=[
 'C270 416 370 348 413 335 S418 264 495 280 Q574 297 589 258',
 'C698 218 741 243 795 251 S875 289 916 260',
 'C948 275 975 282 1028 296 Q1075 281 1091 325 Q1058 371 1172 392',
 'C1165 429 1332 431 1244 473 S1294 550 1188 584 C1110 617 1139 637 1078 654 S1064 670 1136 675 Q1096 736 1205 737',
 'C1147 751 1280 764 1232 816 S1113 817 1028 847',
 'C934 963 819 791 676 837 Q610 851 575 823',
 'C519 897 355 833 221 842',
 'C261 835 401 883 395 815 C392 780 249 794 324 713 S204 664 314 596 C435 519 175 506 184 449',
 'Q179 416 232 392 L200 376'
]
const lanes=nodes.map(([x,y],i)=>{
 const line=document.createElementNS('http://www.w3.org/2000/svg','path')
 line.setAttribute('d','M'+x+' '+y+' '+bends[i])
 $('lanes').append(line)
 return {line,length:line.getTotalLength()}
})
pins.forEach((pin,i)=>{
 pin.style.left=nodes[i][0]+'px'
 pin.style.top=nodes[i][1]+'px'
})
const viewport=$('viewport'),world=$('world')
let sx,sy,travelling=false
function layout(){
 if($('atlas').hidden||$('estate').hidden)return
 const width=Math.max(viewport.clientWidth,Math.min(1120,viewport.clientHeight*1.48),880)
 const height=Math.max(viewport.clientHeight,560)
 sx=width/1536
 sy=height/1024
 $('sheet').style.width=width+'px'
 $('sheet').style.height=height+'px'
 world.style.transform='scale('+sx+','+sy+')'
 world.style.setProperty('--size',Math.max(19,14/sx)+'px')
 viewport.scrollLeft=Math.max(0,nodes[current<0?0:current][0]*sx-viewport.clientWidth/2)
 viewport.scrollTop=Math.max(0,nodes[current<0?0:current][1]*sy-viewport.clientHeight/2)
}
function resetMap(){
 travelling=false
 $('atlas').classList.remove('moving')
 world.inert=false
 $('prints').replaceChildren()
 $('event').replaceChildren()
 $('skipWalk').hidden=true
 lanes.forEach(({line})=>line.classList.remove('chosen'))
}
function promptNext(){
 const target=nextStop()
 const label=target<0?'Close map':'Walk to '+places[target][0]+' →'
 $('next').hidden=target<0
 $('next').textContent=$('continue').textContent=label
 $('caption').textContent=current<0?(innerWidth<880?'Swipe to explore the map':'Choose a landmark'):titles[current]
 layout()
}
function route(from,to,dir){
 const parts=[]
 let length=0
 while(from!==to){
  const index=dir===1?from:(from+8)%9
  const lane=lanes[index]
  parts.push({...lane,offset:length})
  length+=lane.length
  from=(from+dir+9)%9
 }
 function at(distance){
  const part=parts.findLast(p=>p.offset<=distance)
  const local=distance-part.offset
  return part.line.getPointAtLength(dir===1?local:part.length-local)
 }
 return {parts,length,at}
}
function walk(i){
 cancel()
 const [,room,id,symbol]=places[i]
 const start=current<0?8:current
 const a=route(start,i,1),b=route(start,i,-1)
 const {parts,length,at}=a.length<=b.length?a:b
 const [x,y]=nodes[i]
 function openEntry(){
  $('page').innerHTML=$('q'+id).outerHTML.replace('id="q'+id+'"','')
  $('page').querySelectorAll('.timeline *').forEach(el=>el.classList.add('revealed'))
  prepareEntry(i)
  const target=nextStop()
  $('continue').textContent=target<0?'Close map':'Walk to '+places[target][0]+' →'
  $('location').textContent=titles[i]
  const entry=$('entry')
  entry.dataset.stop=i
  if(!reduced.matches){
   const bounds=$('event').getBoundingClientRect()
   entry.style.setProperty('--from-x',bounds.left+bounds.width/2-innerWidth/2+'px')
   entry.style.setProperty('--from-y',bounds.top+bounds.height/2-innerHeight/2+'px')
  }
  entry.showModal()
  $('entry').scrollTop=0
 }
 function arrive(){
  cancelAnimationFrame(animation)
  current=i
  pins.forEach((pin,j)=>pin.setAttribute('aria-current',String(i===j)))
  $('skipWalk').hidden=true
  $('caption').textContent=titles[i]
  if(reduced.matches){openEntry();return}
  camera(x,y,1)
  $('event').style.left=x+'px'
  $('event').style.top=y+'px'
  $('event').innerHTML='<div class="spell">'+(arrivals[i]||scenes[i]||symbol)+'</div>'
  arrival=setTimeout(openEntry,({1:1450,2:1650,4:1450,6:1350,7:1750})[i]||1250)
 }
 if(reduced.matches){arrive();return}
 travelling=true
 $('atlas').classList.add('moving')
 world.inert=true
 $('caption').textContent='Walking to '+room.replace(/^The /,'the ')
 $('skipWalk').hidden=false
 $('skipWalk').onclick=arrive
 parts.forEach(({line})=>line.classList.add('chosen'))
 const left=viewport.scrollLeft,top=viewport.scrollTop
 const closeZoom=1+Math.max(.85,1.65/sx-1)
 const cruiseZoom=1+(closeZoom-1)*Math.min(1,440/Math.max(1,length))
 function camera(px,py,t,zoom=closeZoom){
  // Interpolate between two valid transforms to keep the map edges in frame.
  const dx=Math.min(0,Math.max(viewport.clientWidth-1536*sx*zoom,viewport.clientWidth/2-px*sx*zoom))
  const dy=Math.min(0,Math.max(viewport.clientHeight-1024*sy*zoom,viewport.clientHeight*.59-py*sy*zoom))
  const scale=1+t*(zoom-1)
  world.style.transform='translate('+((left+dx)*t)+'px,'+((top+dy)*t)+'px) scale('+sx*scale+','+sy*scale+')'
 }
 const begin=performance.now()
 const stride=24+12*ease((length-350)/950)
 const steps=Math.ceil(length/stride)
 const duration=steps?Math.min(4250,Math.max(1300,steps*188)):0
 const stepSize=steps?length/steps:0
 // Smooth only the camera path. Each sole still follows the actual road.
 function follow(distance,progress){
  if(!length)return {x,y}
  const radius=Math.min(75,length*.17,distance,length-distance)
  let px=0,py=0
  for(let k=-3;k<=3;k++){
   const d=distance+radius*(k/3+.23*Math.sin(Math.PI*progress))
   const point=at(Math.min(length,Math.max(0,d)))
   const weight=(4-Math.abs(k))/16
   px+=point.x*weight
   py+=point.y*weight
  }
  return {x:px,y:py}
 }
 let foot=0
 function frame(now){
  const elapsed=Math.max(0,now-begin)
  const t=duration?Math.max(0,Math.min(1,(elapsed-240)/duration)):1
  const progress=pace(t),distance=length*progress
  const p=follow(distance,progress)
  const zoom=cruiseZoom+(closeZoom-cruiseZoom)*ease((t-.72)/.28)
  camera(p.x,p.y,ease(elapsed/620),zoom)
  while(foot<steps && (foot+.36)*stepSize<=distance){
   const d=(foot+.36)*stepSize
   const before=at(Math.max(0,d-7)),after=at(Math.min(length,d+7))
   const angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI+90
   imprint($('prints'),at(d),angle,foot++,Math.min(1.3,stride/24))
  }
  if(elapsed<duration+(steps?480:620))animation=requestAnimationFrame(frame)
  else arrive()
 }
 animation=requestAnimationFrame(frame)
}
window.addEventListener('resize',()=>{if(!travelling)layout()})
function nextStop(){
 if(current<7)return current+1
 return pins.findIndex(pin=>!pin.classList.contains('visited'))
}
function advance(){
 $('entry').close()
 layout()
 const target=nextStop()
 if(target<0)finishJourney()
 else walk(target)
}
$('next').onclick=$('continue').onclick=advance
$('closeEntry').onclick=()=>$('entry').close()
$('entry').onclose=()=>{
 if($('entry').open)return
 $('page').replaceChildren()
 if(!$('atlas').hidden&&$('skipWalk').hidden){
  cancel()
  promptNext()
 }
}
$('page').onclick=e=>{
 if(e.target.closest('a[href="#q2"]')){
  e.preventDefault()
  $('entry').close()
  layout()
  walk(3)
 }
}
function revealMap(){
 clearTimeout(openingTimer)
 $('opening').hidden=true
 $('atlas').inert=false
 resumeWandering()
 pins[0].focus({preventScroll:true})
}
// Reserve the full line widths so the centered lettering stays still as it types.
const oath=$('oath')
oath.setAttribute('aria-label',oath.innerText.replace(/\s+/g,' '))
let letterIndex=0
for(const line of oath.children){
 line.setAttribute('aria-hidden','true')
 const letters=Array.from(line.textContent,character=>{
  const glyph=document.createElement('span')
  glyph.textContent=character
  glyph.style.animationDelay=letterIndex++*34+'ms'
  return glyph
 })
 line.replaceChildren(...letters)
}
let openingTimer
$('reveal').onclick=revealMap
$('enter').onclick=()=>{
 cancel()
 $('cover').hidden=true
 $('atlas').hidden=false
 pins.forEach(pin=>pin.removeAttribute('aria-current'))
 promptNext()
 $('opening').hidden=false
 $('atlas').inert=true
 $('reveal').focus({preventScroll:true})
 if(reduced.matches)$('reveal').textContent='Open map ›'
 else openingTimer=setTimeout(revealMap,3400)

}
function toggle(simple){
 if(!$('opening').hidden)revealMap()
 cancel()
 document.body.classList.toggle('simple',simple)
 $('estate').hidden=simple
 $('quick').hidden=!simple
 $('mode').textContent=simple?'Back to map':'Quick view'
 window.scrollTo(0,0)
 if(!simple){
  if(/^#q[0-7]$/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)
  if($('atlas').hidden)cover()
  else {promptNext();resumeWandering()}
 }
}
$('mode').onclick=()=>toggle($('quick').hidden)
$('crest').onclick=()=>{if(!$('atlas').hidden&&$('quick').hidden)finishJourney();else{toggle(false);cover()}}
document.fonts.ready.then(()=>{if(!$('cover').hidden&&$('quick').hidden)cover()})
$('coverQuick').onclick=event=>{
 event.preventDefault()
 toggle(true)
}
// Direct links to portfolio sections should open Quick view.
function openLinkedSection(){
 if(!/^#q[0-7]$/.test(location.hash))return
 if($('quick').hidden)toggle(true)
 $(location.hash.slice(1)).scrollIntoView()
}
window.addEventListener('hashchange',openLinkedSection)
openLinkedSection()
