// Run "node prerender.cjs" after changes to data.js or professional.js.
// Use the same view as the interactive page for the static HTML snapshot.
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8')
const {html,profile} = vm.runInNewContext(read('data.js')+'\n'+read('professional.js')+`
 const {name:fullName,role,degree,stops,links}=profile
 const contact=contactPanel(links)
 ;({html:professional(),profile})
`)
const person = {
 '@type':'Person',name:profile.name,givenName:'Yashika',familyName:'Ahlawat',
 jobTitle:'Software Engineer',
 sameAs:[profile.links.LinkedIn,profile.links.GitHub,profile.links.LeetCode],
 alumniOf:profile.stops[1][2].map(([name])=>({'@type':'CollegeOrUniversity',name})),
 knowsAbout:['Full-stack development','Distributed systems','AWS','Generative AI','Java','Python','C++']
}
const schema = {'@context':'https://schema.org','@type':'ProfilePage',mainEntity:person}
const page = read('index.html')
 .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,()=>'<script type="application/ld+json">\n'+JSON.stringify(schema,null,2)+'\n</script>')
 .replace(/<main id="quick" hidden>[\s\S]*?<\/main>/,()=>'<main id="quick" hidden>\n'+html+'\n</main>')
fs.writeFileSync(path.join(__dirname,'index.html'),page)
