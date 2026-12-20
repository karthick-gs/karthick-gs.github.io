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
].map(([id,name,group,bg,text,path,shots])=>({id,name,group,bg,text,path,shots:shots||[id]}))
const arrow='<svg class="up" aria-hidden="true"><use href="#arr"/></svg>'
const src=(id,thumb=false)=>'assets/'+(thumb?'t':'')+id+'.webp'
const groupLabel={Isometric:'Isometric illustration',Culture:'Cultural illustration','UI/UX':'UI/UX design',Print:'Print design'}
let filtered=projects, limit=9, current, browsing
const filters=[...document.querySelectorAll('.filters button')]
function draw(){
  $('gallery').replaceChildren()
  filtered.slice(0,limit).forEach((p,i)=>{
    const b=document.createElement('button')
    b.className='card'
    b.style.setProperty('--bg',p.bg)
    b.style.animationDelay=(i%3)*45+'ms'
    const shape=[13,18,19,25].includes(p.id)?' flat'+(p.id===13?' tall':''):''
    b.innerHTML='<span class="tile'+shape+'"><img loading="lazy" alt="" src="'+src(p.id,true)+'"></span><strong>'+p.name+arrow+'</strong><small>'+groupLabel[p.group]+'</small>'
    b.onclick=()=>openProject(p,filtered)
    $('gallery').append(b)
  })
  $('more').parentElement.hidden=filtered.length<=limit
}
filters.forEach((b,i)=>b.onclick=()=>{
  filters.forEach(f=>f.setAttribute('aria-pressed',f===b))
  filtered=i?projects.filter(p=>p.group===b.textContent):projects
  limit=i?Infinity:9
  draw()
})
$('more').onclick=()=>{const first=limit;limit=Infinity;draw();$('gallery').children[first]?.focus({preventScroll:true})}
draw()
function openProject(p,list){
  browsing=list
  current=list.indexOf(p)
  $('title').textContent=p.name
  $('type').textContent=groupLabel[p.group]
  $('description').textContent=p.text
  $('imageArea').style.background=p.bg
  $('case').href=behance+(p.path||'karthickgs')
  $('case').innerHTML=(p.path?'View project on Behance':'More work on Behance')+' '+arrow
  $('shots').replaceChildren()
  const setImage=id=>{
    $('large').src=src(id)
    $('large').alt=p.name+(p.id===13?' — '+['Home','Vehicle listings','Vehicle details','Booking','Dashboard'][id-13]:'')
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
  setImage(p.id)
  $('counter').textContent=(current+1)+' / '+list.length
  if(!$('viewer').open)$('viewer').showModal()
  $('viewer').scrollTop=0
}
const step=d=>openProject(browsing[(current+d+browsing.length)%browsing.length],browsing)
$('previousProject').onclick=()=>step(-1)
$('nextProject').onclick=()=>step(1)
$('close').onclick=()=>$('viewer').close()
$('viewer').onclick=e=>{if(e.target===$('viewer'))$('viewer').close()}
const featured=[8,1,20,6,11,22].map(id=>projects.find(p=>p.id===id))
let active=0,dragStart=null,swiped=false
const stage=document.querySelector('.stage'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
function slide(d){
  active=(active+d+featured.length)%featured.length
  const p=featured[active],img=$('heroImage')
  img.src=src(p.id);img.alt=p.name
  $('heroArt').setAttribute('aria-label','Open '+p.name)
  $('caption').textContent=p.name
  if(!reduce.matches)img.animate([{opacity:.12,transform:'translateX('+(d*23)+'px) scale(.96)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'})
}
$('prev').onclick=()=>slide(-1)
$('next').onclick=()=>slide(1)
$('heroArt').onclick=()=>{if(!swiped)openProject(featured[active],featured);swiped=false}
$('heroArt').onpointerdown=e=>{dragStart=e.clientX;swiped=false}
$('heroArt').onpointerup=e=>{if(dragStart!==null&&Math.abs(dragStart-e.clientX)>50){swiped=true;slide(Math.sign(dragStart-e.clientX))}dragStart=null}
stage.onpointermove=e=>{
 if(reduce.matches||e.pointerType!=='mouse')return
 const r=stage.getBoundingClientRect()
 stage.style.setProperty('--dx',((e.clientX-r.left)/r.width-.5)*19+'px')
 stage.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5)*13+'px')
}
stage.onpointerleave=()=>stage.removeAttribute('style')
const menu=open=>{$('nav').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open)}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false)
 const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(d){if($('viewer').open)step(d);else if(stage.contains(document.activeElement))slide(d)}
})
$('year').textContent=new Date().getFullYear()
$('copy').onclick=async()=>{
 const a=document.querySelector('.email a')
 try{await navigator.clipboard.writeText(a.textContent.trim());$('notice').textContent='Email copied'}
 catch{const s=window.getSelection();s.selectAllChildren(a);$('notice').textContent='Email selected. Copy to clipboard.'}
 setTimeout(()=>$('notice').textContent='',2800)
}
