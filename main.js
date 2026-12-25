const $ = id => document.getElementById(id)
const behance = 'https://www.behance.net/'
const heritage = 'gallery/237693885/Reimagining-Indias-UNESCO-Landmarks'
const projects = [
  [1,'Jagannath Temple','Isometric','#f4e5ca','A miniature temple complex in Puri. A saffron flag draws the eye up from the entrance to the tallest tower.'],
  [20,'Bharatanatyam','Culture','#f6dfd4','A dancer holds a single pose. The pleats in her costume, the tilt of her head and the position of her hands all suggest the next movement.'],
  [6,'Indian Railways','Isometric','#dae9e5','A small steam engine pulls two coaches through a sparse landscape. The trail of smoke gives the still image a sense of direction.'],
  [13,'Roamer Car Rental','UI/UX','#f5ddd3','I designed the journey from comparing cars to confirming a booking, along with the dashboard for the team managing the fleet. Explore the five screens below.','gallery/219634295/Roamer-Car-Rental',[13,14,15,16,17]],
  [8,'Hampi Stone Chariot','Isometric','#e9e5d7','At the Vitthala Temple in Hampi, the chariot’s wheels and the pair of elephants at its base are as distinctive as the pillars above them. I kept those details visible at miniature scale.',heritage],
  [22,'Therukoothu','Culture','#f7e5bf','A portrait of Tamil street theatre. I built the silhouette around the performer’s elaborate crown, painted face and flared costume.'],
  [11,'Shore Temple','Isometric','#e1e8ee','The two towers of the Shore Temple at Mamallapuram share a small base, with stepped roofs and slender finials.',heritage],
  [21,'Parai Attam','Culture','#f2e0ce','Two young drummers in mid-performance. Their contrasting poses capture the call and response of the drums.'],
  [18,'Little Climbers','UI/UX','#d6ebe8','For this K–5 learning platform, I designed separate journeys for young learners, parents and teachers, then documented the components and responsive layouts in Figma.','gallery/219638429/Little-Climbers'],
  [9,'Nalanda','Isometric','#f2dfd3','An isometric study of the red brick ruins at Nalanda. Repeated steps and smaller shrines give the central mass a sense of scale.',heritage],
  [23,'Tanjore Dancing Dolls','Culture','#ede6d0','A pair of Thanjavur dolls, drawn with warm colours and bold outlines. Their tilted heads and curved bases hint at their characteristic sway.'],
  [7,'India in Miniature','Isometric','#dfeee1','A group of Indian landmarks shares one small green island. I used a common perspective to bring their different shapes together.',heritage],
  [25,'Tamil Poets’ Calendar','Print','#dce1ec','A 2026 calendar pairing Tamil verse with illustration. The artwork, poem and dates share a single landscape layout.'],
  [0,'Rock-Cut Temple','Isometric','#e4e6da','An architectural miniature framed by dark stone. The contrast between the rough cliff and the carved façade brings the shrine forward.'],
  [24,'Navratri Golu','Culture','#f3dfcd','A stepped display of festival dolls, with a different group of figures on each level.'],
  [2,'Temple Gopuram','Isometric','#eae0d8','A tall pink gateway seen from above. The repeated tiers narrow towards the roof, with small trees anchoring the base.'],
  [19,'Vanish','UI/UX','#d9d9d6','A visual essay on disappearance in digital design. The black-and-white interface uses a single red triangle as a point of focus.'],
  [5,'The Red Pavilion','Isometric','#f8e3ce','A study of circular architecture. A red roof and repeating arches frame the small green window openings.'],
  [10,'Sun Temple','Isometric','#f1e6d1','A study of the stepped profiles of the Sun Temple at Konark. Light and shadow separate the closely spaced stone courses.',heritage],
  [3,'Golden Gateway','Isometric','#ede5cb','Two studies of a temple entrance with a tiered golden roof. Compare the proportions of the gateway and its base.',null,[3,12]],
  [4,'Temple Tower','Isometric','#e1ebe8','A sandstone-coloured temple reduced to its tower, pillared hall and entry steps. The long base keeps the silhouette legible from a distance.']
,
  [27,'Hampi in graphite','Sketches','#faf0df','An AI-generated pencil-style study based on my isometric Hampi Stone Chariot. The fine lines pick out the carved pillars and stone wheels. Compare the study with the original illustration below.',null,[27,8]],
  [28,'India by rail','Motion','#152f35','An eight-second, AI-assisted animated concept inspired by my Indian Railways illustration. The train crosses a viaduct at sunset as palms, hills and clouds pass at different speeds. Silent video.']
].map(([id,name,group,bg,text,path,shots])=>({id,name,group,bg,text,path,shots:shots||[id]}))
const arrow='<svg class="up" aria-hidden="true"><use href="#arr"/></svg>'
const src=(id,thumb=false)=>id===27?'showcase/hampi-study.webp':id===28?'showcase/rail-poster.webp':'assets/'+(thumb?'t':'')+id+'.webp'
const groupLabel={Isometric:'Isometric illustration',Culture:'Cultural illustration','UI/UX':'UI/UX design',Print:'Print design',Sketches:'Pencil sketching · AI-generated study',Motion:'Animated video · AI-assisted concept'}
const label=p=>p.id===13?'Product design · Booking & dashboard':p.id===18?'UI/UX design · Education website':groupLabel[p.group]
const byId=id=>projects.find(p=>p.id===id)
const order=[13,18,8,28,27,25,19,1,20]
projects.sort((a,b)=>(order.includes(a.id)?order.indexOf(a.id):99)-(order.includes(b.id)?order.indexOf(b.id):99))
let filtered=projects, limit=6, current, browsing
const filters=[...document.querySelectorAll('.filters button')]
function preview(p){
 const image=(id)=>'<img loading="lazy" alt="" src="'+src(id,true)+'">'
 const extra=p.id===28?'<span class="play" aria-hidden="true">▶</span>':''
 const badge=p.id===28?'AI-assisted · 0:08':p.id===27?'AI-generated':''
 return '<span class="tile item'+p.id+'" style="--bg:'+p.bg+'">'+(p.id===13?image(17)+image(13):image(p.id))+extra+(badge?'<span class="tag">'+badge+'</span>':'')+'</span><strong>'+p.name+arrow+'</strong><small>'+label(p)+'</small>'
}
function draw(){
  $('gallery').replaceChildren()
  filtered.slice(0,limit).forEach((p,i)=>{
    const b=document.createElement('button')
    b.className='card'
    b.style.animationDelay=(i%3)*45+'ms'
    b.innerHTML=preview(p)
    b.onclick=()=>openProject(p,filtered)
    $('gallery').append(b)
  })
  $('more').parentElement.hidden=filtered.length<=6
  $('more').firstChild.textContent=limit===6?'View all '+filtered.length+' projects ':'Show fewer projects '
  $('more').classList.toggle('less',limit!==6)
}
filters.forEach((b,i)=>b.onclick=()=>{
  filters.forEach(f=>f.setAttribute('aria-pressed',f===b))
  const group=b.dataset.group||b.textContent
  filtered=i?projects.filter(p=>group==='Illustration'?['Culture','Isometric'].includes(p.group):p.group===group):projects
  limit=6
  draw()
})
$('more').onclick=()=>{
  limit=limit===6?Infinity:6
  draw()
  if(limit===6)$('work').scrollIntoView()
  else $('gallery').children[6].focus()
}
draw()
function openProject(p,list){
  browsing=list
  current=list.indexOf(p)
  $('title').textContent=p.name
  $('type').textContent=label(p)
  $('film').pause()
  $('film').hidden=p.id!==28
  $('large').hidden=p.id===28
  $('case').hidden=p.id>=27
  $('related').href='mailto:gskarthick4597@gmail.com?subject='+encodeURIComponent('Project enquiry — '+p.name)
  if(p.id===28){$('film').currentTime=0;$('film').play().catch(()=>{})}
  $('description').textContent=p.text
  $('imageArea').style.background=p.bg
  $('case').href=behance+(p.path||'karthickgs')
  $('case').innerHTML=(p.path?'View project on Behance':'More work on Behance')+' '+arrow
  $('shots').replaceChildren()
  const setImage=id=>{
    $('large').src=src(id)
    $('large').alt=(id===8?'Hampi Stone Chariot, original isometric illustration':p.name)+(p.id===13?' — '+['Home','Vehicle listings','Vehicle details','Booking','Dashboard'][id-13]:'')
    $('large').classList.toggle('long',id>=13&&id<17)
    $('imageArea').scrollTop=0
    ;[...$('shots').children].forEach((item,i)=>item.setAttribute('aria-pressed',p.shots[i]===id))
  }
  if(p.shots.length>1)p.shots.forEach((id,i)=>{
    const b=document.createElement('button')
    b.innerHTML='<img src="'+src(id,true)+'" alt="View image '+(i+1)+'">'
    b.onclick=()=>setImage(id)
    $('shots').append(b)
  })
  if(p.id!==28)setImage(p.id)
  $('counter').textContent=(current+1)+' / '+list.length
  document.querySelector('.page').hidden=list.length<2
  if(!$('viewer').open)$('viewer').showModal()
  $('viewer').scrollTop=0
}
const step=d=>openProject(browsing[(current+d+browsing.length)%browsing.length],browsing)
$('previousProject').onclick=()=>step(-1)
$('nextProject').onclick=()=>step(1)
$('close').onclick=()=>$('viewer').close()
$('viewer').onclick=e=>{if(e.target===$('viewer'))$('viewer').close()}
$('viewer').onclose=()=>$('film').pause()
const menu=open=>{$('nav').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open)}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('menu').focus()}
 const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(d&&$('viewer').open&&browsing.length>1&&e.target!==$('film'))step(d)
})
$('year').textContent=new Date().getFullYear()
const skills=[
 ['Product design','I map the steps people take to complete a task, then turn those flows into wireframes, clickable prototypes and dashboard designs.',13,'Explore Roamer'],
 ['UI/UX design','I design responsive websites and mobile interfaces, with reusable Figma components and layouts ready for development.',18,'Explore Little Climbers'],
 ['Isometric illustration','I turn buildings, cultural scenes and characters into detailed miniatures for maps, publications and digital campaigns.',1,'View Jagannath Temple'],
 ['Pencil sketching','I offer architectural sketches and concept studies. The digital preview shows how a Hampi landmark could look in graphite.',27,'View the AI-generated study'],
 ['Animated videos','I create short motion graphics, product explainers and illustrated stories for websites and social media.',28,'Play the AI-assisted concept'],
 ['Graphic & print design','I combine type, original artwork and page layouts for posters, calendars, brochures and campaign graphics.',25,'View the Tamil Poets’ Calendar']
]
const examples=skills.map(s=>byId(s[2]))
const compact=matchMedia('(max-width:760px)')
let selection=0
function displaySkill(i){
 selection=i
 const project=examples[i]
 const art=document.createElement('button')
 art.className='card'
 art.innerHTML=preview(project)
 art.setAttribute('aria-label','Open '+project.name+' — '+label(project))
 art.onclick=()=>openProject(project,examples)
 $('sample').replaceChildren(art)
 ;[...$('skills').children].forEach((row,j)=>{
   row.firstElementChild.setAttribute('aria-expanded',j===i)
   row.lastElementChild.hidden=j!==i
 })
 const row=$('skills').children[i]
 if(compact.matches)row.lastElementChild.append($('sample'))
 else document.querySelector('.disciplines').append($('sample'))
}
skills.forEach(([title,desc,id,action],i)=>{
 const row=document.createElement('div')
 row.innerHTML='<button class="discipline" aria-controls="scope'+i+'"><small>0'+(i+1)+'</small>'+title+'<span aria-hidden="true"></span></button><div class="scope" id="scope'+i+'"><p>'+desc+'</p><button class="textlink">'+action+arrow+'</button></div>'
 row.firstElementChild.onclick=()=>{
   if(selection===i&&!row.lastElementChild.hidden){
     row.firstElementChild.setAttribute('aria-expanded','false')
     row.lastElementChild.hidden=true
   }else{
     displaySkill(i)
     if(compact.matches)row.scrollIntoView({block:'start'})
   }
 }
 row.querySelector('.textlink').onclick=()=>openProject(byId(id),examples)
 $('skills').append(row)
})
displaySkill(0)
compact.addEventListener('change',()=>displaySkill(selection))
const hireButtons=[...document.querySelectorAll('.hire')]
const hiring=$('hiring')
;[...hireButtons,document.querySelector('.talk')].forEach(b=>b.onclick=()=>{
  hiring.showModal()
  hiring.scrollTop=0
  if(b.classList.contains('hire')) b.setAttribute('aria-expanded',true)
})
hiring.onclose=()=>hireButtons.forEach(b=>b.setAttribute('aria-expanded',false))
document.querySelector('.closeHire').onclick=()=>hiring.close()
hiring.onclick=e=>{
 const r=hiring.getBoundingClientRect()
 if(e.target===hiring&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) hiring.close()
}
function bindCopy(id,status,selector){
 $(id).onclick=async()=>{
   const a=document.querySelector(selector)
   try{await navigator.clipboard.writeText(a.textContent.trim());$(status).textContent='Email copied'}
   catch{
     window.getSelection().selectAllChildren(a)
     let copied=false
     try{copied=document.execCommand('copy')}catch{}
     if(copied)window.getSelection().removeAllRanges()
     $(status).textContent=copied?'Email copied':'Email selected. Copy to clipboard.'
   }
   setTimeout(()=>$(status).textContent='',2800)
 }
}
bindCopy('copy','notice','.email a')
bindCopy('copyHire','copyStatus','.altcontact a')
