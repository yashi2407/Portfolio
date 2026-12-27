// Render the transcribed awards without shipping the original named certificates.
function certificate(title,date,message){
 const lines=['']
 for(const word of message.split(' ')){
  const i=lines.length-1
  if(lines[i].length+word.length>77)lines.push(word)
  else lines[i]+=(lines[i]?' ':'')+word
 }
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 610" width="800" height="610" font-family="Arial, sans-serif" fill="#15131c">
 <rect width="800" height="610" fill="white"/>
 <path fill="#ecebf0" d="M800 0V610H410Z"/>
 <path fill="#d9d6e0" d="M600 240H800V520Z"/>
 <path fill="#49317c" d="M440 0H800V245H606Z"/>
 <path fill="#c29a44" d="M800 370V610H644Z"/>
 <text x="38" y="78" font-size="32" font-weight="700">${title.toUpperCase()}</text>
 <text x="38" y="193" font-size="37" font-weight="700">Yashika</text>
 <path stroke="#cecbd2" d="M38 213H485"/>
 <text x="38" y="251" font-size="17">${lines.map(line=>`<tspan x="38" dy="24">${line}</tspan>`).join('')}</text>
 <circle cx="91" cy="530" r="52" fill="white" stroke="#c79a40" stroke-width="7"/>
 <circle cx="91" cy="530" r="46" fill="none" stroke="#e7c067" stroke-width="2"/>
 <text x="91" y="535" text-anchor="middle" font-size="14" fill="#49317c" font-weight="bold">athenaStar</text>
 <text x="168" y="536" font-size="17">${date}</text></svg>`
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
}
class AwardCarousel extends HTMLElement{
 connectedCallback(){
  const awards=profile.recognition,n=awards.length
  this.setAttribute('role','region')
  this.setAttribute('aria-label','Achievements and recognition')
  this.innerHTML=`<div class="stage"><button class="prev" aria-label="Previous award">‹</button><button class="next" aria-label="Next award">›</button>${awards.map(([id,title,name,date,text])=>`<button class="prize ${id==='gw'?'gw':''}" aria-label="${title} · ${name} · ${date}"><img loading="lazy" src="${id==='gw'?'previews/gwu-award.png':certificate(title,date,text)}" alt="${text}"></button>`).join('')}</div>
  <div class="caption"></div><div class="pager">${awards.map(([,title],i)=>`<button aria-label="${i+1}. ${title}"></button>`).join('')}<button class="pause"></button></div>
  <dialog aria-label="Achievement"><button>Close ×</button><img alt=""><p></p></dialog>`
  const q=s=>this.querySelector(s),cards=[...this.querySelectorAll('.prize')],dots=[...this.querySelectorAll('.pager button:not(.pause)')]
  const modal=q('dialog'),motion=matchMedia('(prefers-reduced-motion: reduce)')
  let index=0,paused=motion.matches,visible=false,start
  const schedule=()=>{
   clearInterval(this.timer)
   q('.pause').textContent=paused?'Play':'Pause'
   if(visible&&!paused&&!modal.open)this.timer=setInterval(()=>{if(!document.hidden)show(index+1)},6000)
  }
  function show(i){
   index=(i+n)%n
   cards.forEach((card,j)=>{
    const offset=(j-index+n+2)%n-2
    card.dataset.pos=offset
    card.tabIndex=offset===0?0:-1
    dots[j].setAttribute('aria-current',offset===0)
   })
   const [id,title,name,date]=awards[index]
   q('.caption').innerHTML=`<span>${id==='gw'?'Academic scholarship':'athenaStar'}</span><h3>${title}</h3><div>${name} · ${date}</div>`
  }
  function select(i){paused=true;show(i);schedule()}
  cards.forEach((card,i)=>{
   dots[i].onclick=()=>select(i)
   card.onclick=()=>{
    if(i!==index)return select(i)
    const img=card.querySelector('img')
    q('dialog img').src=img.src
    q('dialog img').alt=img.alt
    q('dialog p').textContent=awards[i].slice(1,4).join(' · ')
    modal.showModal();schedule()
   }
  })
  q('.prev').onclick=()=>select(index-1)
  q('.next').onclick=()=>select(index+1)
  q('.pause').onclick=()=>{paused=!paused;schedule()}
  this.onkeydown=e=>{
   if(modal.open||!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault();select(index+(e.key==='ArrowLeft'?-1:1));dots[index].focus()
  }
  q('.stage').ontouchstart=e=>start=e.touches[0].clientX
  q('.stage').ontouchend=e=>{
   const dx=e.changedTouches[0].clientX-start
   if(Math.abs(dx)>40)select(index+(dx<0?1:-1))
  }
  modal.onclick=e=>{if(e.target!==q('dialog img'))modal.close()}
  modal.onclose=schedule
  this.watch=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   if(visible)cards.forEach(card=>card.querySelector('img').loading='eager')
   schedule()
  })
  this.watch.observe(this)
  show(0);schedule()
 }
 disconnectedCallback(){clearInterval(this.timer);this.watch.disconnect()}
}
customElements.define('award-carousel',AwardCarousel)
