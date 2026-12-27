function awards(){return `<div class="promotion"><strong>athenahealth</strong><p>${profile.promotion}</p></div><award-carousel></award-carousel>`}
function timeline(i){
 const records=stops[i][2]
 return '<div class="timeline">'+records.map(([title,label,copy,logo,points,courses])=>`<article data-index="${i}">
 <div class="org"><img src="${logo}" alt=""></div><div class="date">${label}</div><h3>${title}</h3><p><b>${points?copy:copy.split(' · ')[0]}</b>${points?'':' · '+copy.split(' · ')[1]}</p>
 ${courses?`<div class="courses"><h4>Selected coursework</h4>${courses.map(course=>`<span>${course}</span>`).join('')}</div>`:''}
 ${points?'<ul>'+points.map(text=>'<li>'+text+'</li>').join('')+'</ul>':''}</article>`).join('')+'</div>'
}
function professional(){
 const items=[
 ['About',0],['Education',1],['Projects',3],['Skills',5],['Experience',2],['Achievements',4],['Contact',6],['Research',3]
 ]
 const section=(i,body)=>`<section id="q${i}" data-index="${items[i][1]}"><h2>${i===5?'Achievements & recognition':i===4?'Work experience':items[i][0]}</h2>${body}</section>`
 return `<div id="qnav">${[0,3,1,4,2,7,5,6].map(i=>`<a href="#q${i}">${items[i][0]}</a>`).join('')}</div>
 <section id="q0" data-index="0"><small>${degree}</small><h1>${fullName.split(' ')[0]} <em>${fullName.split(' ')[1]}</em></h1>
 <h3>${role}</h3><p>${profile.summary}</p>
 <div class="actions"><a download href="${profile.resume}">Download résumé</a><a href="#q2">View projects</a></div>
 </section>
 ${section(3,skillGroups())}
 ${section(1,timeline(1))}
 ${section(4,timeline(2))}
 ${section(2,projects())}
 ${section(7,researchCard())}
 ${section(5,awards())}
 ${section(6,contact)}`
}
function observeExperience(root){
 if(!window.IntersectionObserver)return
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   observer.unobserve(target)
   target.classList.add('revealed')
  }
 },{root:root.id==='card'?root:null,rootMargin:'0px 0px -6% 0px'})
 root.querySelectorAll('.timeline article,.timeline li').forEach(node=>observer.observe(node))
 return observer
}
function contactPanel({Email,GitHub,LinkedIn,LeetCode}){
 const profiles=[
  [GitHub,'GitHub','M8 18c-5 1-5-3-7-3m14 6v-3a4 4 0 0 0-1-3c4-.4 7-2 7-7a5 5 0 0 0-1.5-3.5A5 5 0 0 0 19 1l-4 2a14 14 0 0 0-6 0L5 1a5 5 0 0 0-.5 3.5A5 5 0 0 0 3 8c0 5 3 6.6 7 7a4 4 0 0 0-1 3v3'],
  [LinkedIn,'LinkedIn','M4 9v11M4 4v.3M10 9v11m0-6c0-7 10-7 10 0v6'],
  [LeetCode,'LeetCode','M16 2 4 14q-2 2 0 4l3 3q2 2 5 0l3-3M9 9q4-4 8 0l2 2m-9 4h12']
 ]
 return `<div class="reach"><div class="reach-copy"><small>Get in touch</small><h3>Let’s talk.</h3>
 <a class="mail" href="${Email}">${Email.slice(7)}</a>
 <div class="profiles">${profiles.map(([href,label,d])=>`<a href="${href}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${label}</a>`).join('')}</div></div>
 <svg class="peaks" viewBox="0 0 500 320" aria-hidden="true"><circle cx="350" cy="105" r="64" fill="#ffbb77"/>
 <path fill="#66978c" d="M0 320 173 173 192 183 274 89 391 213 455 141 500 190V320Z"/>
 <path fill="#e5efe0" d="m216 156 58-67 76 81-50-32 8 21-34-32-17 24 3-16Z"/>
 <path fill="#306960" d="M0 320 210 200 242 225 395 121 500 202V320Z"/>
 <path fill="#0d3234" d="M0 320 187 269 242 275 349 222 380 232 500 171V320Z"/></svg></div>`
}
function projects(){
 return '<div class="grid projects">'+stops[3][2].map(([title,tech,copy,url,label,info],index)=>`<article>
 ${info?`<a class="project-shot" href="${info.pdf || url}" target="_blank" rel="noopener" aria-label="Open ${title} ${info.pdf ? "PDF" : url.startsWith("https://github.com/") ? "repository" : "app"}">
 ${index===1?'<img class="toolbar" src="previews/toolbar.png" alt="">':''}
 <img loading="lazy" src="previews/${info.image[0]}" alt="${info.image[1]}"></a>`:''}
 <h3>${title}</h3><div class="date">${tech}</div><p>${copy}</p>
 <div class="project-actions">${info?.pdf?`<a class="pdf-link" href="${info.pdf}" target="_blank" rel="noopener">Preview & details (PDF)</a>`:''}${info?.design?`<a class="pdf-link" href="${info.design}" target="_blank" rel="noopener">Software design (PDF)</a>`:''}<a href="${url}"${url.startsWith('https://github.com/')?' target="_blank" rel="noopener"':''}>${label}</a></div>
 </article>`).join('')+'</div>'
}

function researchCard(){
 const paper=profile.research
 return `<article class="paper">
 <small>arXiv preprint · Image processing</small>
 <h3>${paper.title}</h3>
 <div class="date">${profile.name} · ${paper.date}</div>
 <p>${paper.summary}</p>
 <div class="project-actions"><a class="pdf-link" href="${paper.pdf}" target="_blank" rel="noopener">Read paper (PDF)</a><a href="${paper.abstract}" target="_blank" rel="noopener">Abstract on arXiv</a></div>
 </article>`
}

function skillGroups(){
 return '<div class="grid skill-groups">'+stops[5][2].map(([title,,copy])=>`<article><h3>${title}</h3>${copy.split(', ').map(word=>`<span>${word}</span>`).join('')}</article>`).join('')+'</div>'
}
