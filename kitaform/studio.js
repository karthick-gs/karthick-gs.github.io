'use strict';
const $ = selector => document.querySelector(selector);
const arrow = '<svg class="ne" aria-hidden="true"><use href="#arrow"/></svg>';
const k = 'Karthick GS', a = 'Ankita Pattajoshi';
const services = {
  audit: ['UX audit', '4,000', 'A review of one task across up to three screens. You get annotated screenshots and a list of fixes in priority order.'],
  flow: ['User flows & wireframes', '5,000', 'One user journey, a step-by-step flow diagram and up to five low-fidelity wireframes in Figma.'],
  landing: ['Landing page design', '7,500', 'One page with up to five sections, designed for desktop and mobile in Figma. You supply the copy and brand assets.'],
  app: ['Mobile app UI/UX', '12,000', 'One core journey with up to five mobile screens, a clickable Figma prototype and reusable buttons and inputs.'],
  web: ['Web apps & dashboards', '10,000', 'Up to three connected desktop screens, including navigation, a dashboard and a detail view, with a Figma handoff.'],
  system: ['UI design system', '8,000', 'A starter Figma library with colour and type styles, up to eight reusable components and examples of their states.'],
  logo: ['Logo design', '3,500', 'One original logo direction with a primary mark, a single-colour version and SVG and PNG exports.'],
  identity: ['Brand identity', '8,000', 'A logo, colour palette, typography pairing, two social templates and a short usage guide.'],
  art: ['Custom illustration', '2,500', 'A simple spot illustration of one object, delivered as a high-resolution PNG. We quote detailed isometric scenes, architecture and character sets individually.'],
  social: ['Social media graphics', '3,000', 'Five static posts for one campaign in one size, based on your copy and brand guidelines.'],
  print: ['Posters, flyers & print', '2,000', 'One single-sided poster or flyer in one size, with a print-ready PDF and a digital preview. Ask about brochures, stationery and standees.'],
  deck: ['Pitch deck design', '5,000', 'Up to eight slides using your finished content. Includes a cover, consistent layouts and a presentation PDF.'],
  monthly: ['Monthly design support', '15,000/month', 'Reserve 20 design hours per month for website design updates, graphics or presentation work. We plan priorities together each week and tackle one request at a time. Revisions count towards your hours.']
};
const projects = [
  ['catcha','Cat-Cha',a,'Branding','Café logo concept','logo','wordmark','#fbf9ec',
   'A sleeping cat curls into the foam of a coffee cup. The curve of its tail repeats in the lettering, tying the café name and illustration together in a single mark.','256318085/Logo-Concepts-10'],
  ['roamer','Roamer',k,'UI/UX','Car rental platform','web','site roamer','#ffab82',
   'A car rental interface built around comparing options. Consistent vehicle cards keep the price, features and booking action in the same place as customers browse.','219634295/Roamer-Car-Rental'],
  ['puri hampi shore','India in Miniature',k,'Illustration','Isometric landmarks','art','group','#e3e2fc',
   'For Heritage Prints, Karthick illustrated over 40 Indian landmarks for posters and a map of India. See how the towers of Puri, Hampi’s stone chariot and the Shore Temple each keep their distinctive silhouette at miniature scale.','237693885/Reimagining-Indias-UNESCO-Landmarks'],
  ['leaora','Leaora',a,'UI/UX','Skincare storefront','landing','site','#d3d9bb',
   'A skincare landing page that leads with one product and a clear shopping action. Restrained colours and large product images carry through to the bestsellers section.','255134993/Leaora-landing-page-design'],
  ['coffee easy','Coffee Club & Keep It Easy',a,'Print & decks','Poster series','print','double','#ffdda2',
   'Two approaches to typography. Coffee Club pairs loose lettering with a character perched in a cup. Keep It Easy scatters the words across individual letter tiles.','256516265/Typography-poster-11'],
  ['climbers','Little Climbers',k,'UI/UX','Education website','landing','site climbers','#b6e5f2',
   'A learning platform for primary school children, parents and teachers. A bright homepage introduces the programme while separate dashboards give each audience a view of its own tasks.','219638429/Little-Climbers'],
  ['toyhouse','Toy House',a,'UI/UX','Android shopping app','app','','#c6ab95',
   'A mobile catalogue for toy shopping. Product photography and short labels let shoppers scan the grid, with a contrasting header to anchor the navigation.','236423723/Android'],
  ['dance parai theatre','Tamil Performing Arts',k,'Illustration','Character series','art','group','#ffdebb',
   'Posture, costume and instruments tell the story in three scenes featuring Bharatanatyam, Parai Attam and Therukoothu. Matching bases and a common viewpoint make the figures feel like a collection.'],
  ['coco','Hello Coco',a,'Branding','Illustrated wordmark','identity','wordmark','#dfe5d6',
   'A rabbit peeks out from the letters of Coco. The leafy shapes, dark green ink and small flower turn the wordmark into a little garden.','256336865/Logo-concepts-18'],
  ['qubit','Qubit',k+' & '+a,'Print & decks','Pitch deck','deck','frame','#bdcff4',
   'A pitch deck connecting renewable energy with freight transport. The circular diagram on the opening slide introduces the moving parts of the idea before the deck turns to the problems in the industry.','256555935/Qubit-Movement-of-Aspirations-A-pitch-deck'],
  ['scope','Scope Guard',a,'UI/UX','Product case study','flow','frame','#d3cdf3',
   'How can freelancers recognise when a request goes beyond the original agreement? This case study explores how to flag extra work and make the change clear to both sides.','255947393/Scope-Guard-UX-Case-Study'],
  ['rail','By Rail',k,'Illustration','Isometric scene','art','art','#fae8c7',
   'A green locomotive and carriage fit on a narrow strip of track. A soft plume of steam carries the eye across the scene, while a few trees give the train a sense of scale.'],
  ['courtbook','Courtbook',a,'UI/UX','Sports booking app','app','frame','#c2e5ce',
   'A mobile booking concept for sports facilities. The case study follows the decisions players make when choosing a court and finding an available time.','255150575/Courtbook-Case-study'],
  ['timeout','Silent Session Timeout',a,'UI/UX','UX case study','audit','frame','#edb7aa',
   'What happens when a session expires while someone is filling out a long form? This study looks at how the interface can give people enough warning to protect their work.','255909327/Timeout-on-Long-Forms-Case-Study']
].map(([files,title,author,category,type,service,style,color,story,link]) =>
  ({art:files.split(' '),title,author,category,type,service,style,color,story,link}));
const descriptions = {
  puri:'Golden miniature of Jagannath Temple, Puri', hampi:'The stone chariot at Hampi', shore:'Shore Temple in Mamallapuram',
  dance:'Bharatanatyam dancer', parai:'Parai Attam drummers', theatre:'Therukoothu performer',
  coffee:'Coffee Club illustrated poster', easy:'Keep It Easy typography poster', rail:'Miniature green locomotive with a plume of smoke'
};
function picture(file,project,lazy=false) {
  const img = new Image();
  if(lazy) img.loading='lazy';
  img.src='art/'+file+'.webp';
  img.alt=descriptions[file] || project.title+' — '+project.type;
  if(file==='roamer') img.className='long';
  return img;
}
const viewer = $('#viewer'), brief = $('#brief'), grid = $('#grid');
function showProject(project,first) {
  const {art,title,author,type,color,story,link,service}=project;
  $('#projectLabel').textContent=type;
  $('#projectTitle').textContent=title;
  $('#byline').textContent='Design by '+author;
  $('#story').textContent=story;
  $('#visual').style.background=color;
  const order=first?[first,...art.filter(file=>file!==first)]:art;
  $('#visual').replaceChildren(...order.map(file=>picture(file,project)));
  $('#case').hidden=!link;
  if(link) $('#case').href='https://www.behance.net/gallery/'+link;
  $('#similar').onclick=()=>{
    viewer.close();
    openBrief(service,title);
  };
  viewer.showModal();
  viewer.scrollTop=0;
}
function projectCard(project) {
  const card=document.createElement('button');
  card.className='card';
  card.innerHTML='<span class="cover"></span><span class="desc"><span><b></b><small></small></span>'+arrow+'</span>';
  const cover=card.firstElementChild;
  cover.className+=' '+project.style;
  cover.style.setProperty('--bg',project.color);
  cover.append(...project.art.map(file=>picture(file,project,true)));
  card.querySelector('b').textContent=project.title;
  card.querySelector('small').textContent=project.category+' · '+project.type;
  card.onclick=()=>showProject(project);
  return card;
}
const more=$('#more'), filters=$('#filters');
const categories=['All','UI/UX','Branding','Illustration','Print & decks'];
function render(filter='All',expanded=false) {
  const byPerson=!categories.includes(filter);
  for(const button of filters.children) {
    button.setAttribute('aria-pressed',button.textContent===filter);
  }
  $('#person').hidden=!byPerson;
  $('#person').textContent=byPerson?filter+' · Show everyone ×':'';
  const matches=projects.filter(p=>filter==='All'||p.category===filter||p.author.includes(filter));
  const compact=filter==='All'&&!expanded;
  $('#count').textContent=matches.length;
  grid.replaceChildren(...matches.slice(0,compact?6:matches.length).map(projectCard));
  more.hidden=filter!=='All';
  more.textContent=expanded?'Show fewer projects':'Show all '+projects.length+' projects';
  more.onclick=()=>{
    render('All',!expanded);
    if(expanded) $('#work').scrollIntoView();
    else grid.children[6].focus({preventScroll:true});
  };
}
categories.forEach(name=>{
  const button=document.createElement('button');
  button.textContent=name;
  button.onclick=()=>render(name);
  filters.append(button);
});
document.querySelectorAll('[data-author]').forEach(button=>button.onclick=()=>{
  render(button.dataset.author);
  $('#work').scrollIntoView();
  $('#person').focus({preventScroll:true});
});
$('#person').onclick=()=>{render();filters.firstElementChild.focus({preventScroll:true})};
render();
const slides=[
  ['puri','Jagannath Temple','#dfdeff'],
  ['rail','By Rail','#ffe9b7'],
  ['hampi','Hampi Chariot','#d0efe0'],
  ['dance','Bharatanatyam','#ffdad2']
];
let slide=0;
function rotate(direction) {
  slide=(slide+direction+slides.length)%slides.length;
  const [file,title,color]=slides[slide];
  const img=$('#heroArt');
  img.classList.remove('pop');
  img.alt=descriptions[file];
  img.onload=()=>img.classList.add('pop');
  img.src='art/'+file+'.webp';
  $('.sun').style.background=color;
  $('#heroOpen').setAttribute('aria-label','View '+title+' illustration');
  $('#caption').textContent=title;
  $('#counter').textContent='0'+(slide+1)+' / 0'+slides.length;
}
$('.prev').onclick=()=>rotate(-1);
$('.next').onclick=()=>rotate(1);
$('.feature').onkeydown=e=>{
  if(e.key==='ArrowRight') rotate(1);
  if(e.key==='ArrowLeft') rotate(-1);
};
$('#heroOpen').onclick=()=>{
  const file=slides[slide][0];
  showProject(projects.find(p=>p.art.includes(file)),file);
};
function toggleMenu(open) {
  $('#nav').classList.toggle('open',open);
  $('.menu').setAttribute('aria-expanded',open);
}
document.addEventListener('click',e=>{
  toggleMenu(!!e.target.closest('.menu')&&!$('#nav').classList.contains('open'));
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('#nav').classList.contains('open')){
    toggleMenu(false);
    $('.menu').focus();
  }
});
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
  });
});

const choice=$('#choice'), form=$('#brief form'), reply=$('#reply'), email=$('#email').textContent;
for(const [key,[label,price,scope]] of Object.entries(services)) {
  const row=document.createElement('details');
  row.innerHTML='<summary>'+label+'<span>From ₹'+price+'</span></summary><p>'+scope+'</p><button class="textlink" data-brief="'+key+'">Request a quote '+arrow+'</button>';
  $('#rates').append(row);
  choice.add(new Option(label,key));
}
const reference=$('#reference');
function openBrief(key,title='') {
  choice.value=key;
  reference.textContent=title?'Inspired by '+title:'';
  reference.hidden=!title;
  reply.textContent='';
  brief.showModal();
  brief.scrollTop=0;
}
document.querySelectorAll('[data-brief]').forEach(el=>el.onclick=e=>{
  e.preventDefault();
  openBrief(el.dataset.brief);
});
choice.onchange=()=>{reference.hidden=true;reference.textContent=''};
function messageBody() {
  const values=new FormData(form);
  return ['Hello Kitaform Studio,','I’m interested in '+(services[choice.value]?.[0]||'discussing a design project')+'.',
    reference.textContent,values.get('message').trim(),values.get('budget').trim()&&'Budget — '+values.get('budget').trim(),
    values.get('time').trim()&&'Timeline — '+values.get('time').trim(),'Could you share your availability and a quote?'].filter(Boolean).join('\r\n\r\n');
}
form.onsubmit=e=>{
  e.preventDefault();
  const subject='Kitaform enquiry — '+(services[choice.value]?.[0]||'New project');
  reply.textContent='Send the draft in your email app. If it doesn’t open, copy the brief and email it to us directly.';
  location.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(messageBody());
};
async function copy(value) {
  try {await navigator.clipboard.writeText(value);return true}
  catch {
    const field=document.createElement('textarea');
    field.value=value;
    field.style.cssText='position:fixed;top:0;opacity:0';
    const active=document.activeElement;
    (brief.open?brief:document.body).append(field);
    field.select();
    let copied=false;
    try {copied=document.execCommand('copy')} catch {}
    field.remove();
    active.focus({preventScroll:true});
    return copied;
  }
}
$('#copybrief').onclick=async()=>{
  if(!form.reportValidity()) return;
  const body=messageBody();
  reply.textContent=await copy(body)?'Brief copied. Paste it into an email to '+email+'.':'Select and copy your brief below.\n\n'+body;
};
let timeout;
$('.copy').onclick=async()=>{
  clearTimeout(timeout);
  $('#toast').textContent=await copy(email)?'Email address copied':'Please select the email address to copy it.';
  timeout=setTimeout(()=>$('#toast').textContent='',3000);
};
$('#year').textContent=new Date().getFullYear();
