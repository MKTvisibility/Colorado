
/* Identify business and author photos without labeling generic category art. */
(()=>{for(const a of document.querySelectorAll('.dc-picture,.category-photo,.dc-tile')){if(a.tagName!=='A')continue;const img=a.querySelector('img');if(!img||img.closest('.directory-image-frame'))continue;let label=a.dataset.clientName;const alt=a.getAttribute('aria-label')||'';if(!label&&a.matches('.dc-picture,.category-photo'))label=a.title||alt.replace(/^View\s+/i,'').replace(/\s+profile$/i,'')||img.alt;if(!label&&a.matches('.dc-tile')){const path=img.getAttribute('src')||'';label=({'77.webp':'Ollin Farms','102.webp':'The Flower Bin','50.webp':'Longmont Bicycle Company'})[path.split('/').pop()]}if(!label)continue;const wrap=document.createElement('span');wrap.className='directory-image-frame';img.before(wrap);wrap.append(img);const badge=document.createElement('span');badge.className='directory-image-label';badge.textContent=label;wrap.append(badge);const hide=()=>{badge.hidden=true};img.addEventListener('error',hide,{once:true});if(img.complete&&!img.naturalWidth)hide();}})();
(()=>{
 const main=document.querySelector('main'),field=main.querySelector('.dc-filter input,[data-filter]')||(main.hasAttribute('data-unfiltered-directory')?document.createElement('input'):null),status=main.querySelector('.dc-count')
 if(!field||!status)return
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim()
 const sets=[...main.querySelectorAll('.dc-set,.category-section,.co-letter')].map(box=>{
  const label=box.querySelector('h3,h2').textContent,btn=box.querySelector('button'),rows=[...box.querySelectorAll('li,.event-card,.co-list a')].map(el=>({el,words:norm(el.textContent+' '+(el.querySelector('small')?.textContent||'')+' '+label+' '+(el.dataset.terms||'')),href:el.querySelector('a')?.href||el.href||el}))
  const group={box,label,btn,rows,expanded:false}
  if(btn)btn.onclick=()=>{group.expanded=!group.expanded;update();if(!group.expanded&&box.getBoundingClientRect().top<0)box.scrollIntoView()}
  return group
 })
 const letters=field.hasAttribute('data-filter'),events=!!main.querySelector('.category-section')
 function update(){
  const query=norm(field.value),words=query.split(' '),found=new Set()
  for(const g of sets){
   let n=0
   for(const row of g.rows){
    const ok=letters?!row.el.hidden:words.every(w=>row.words.includes(w))
    if(ok){n++;found.add(row.href)}
    if(!letters)row.el.hidden=!ok||!!(g.btn&&!query&&!g.expanded&&n>5)
   }
   g.box.hidden=n===0
   if(g.btn){g.btn.hidden=!!query||n<=5;g.btn.textContent=g.expanded?'Show fewer':'Show all '+n;g.btn.setAttribute('aria-expanded',String(g.expanded));g.btn.setAttribute('aria-label',g.btn.textContent+' in '+g.label)}
   const link=main.querySelector('.dc-links a[href="#'+g.box.id+'"],.jump a[href="#'+g.box.id+'"]')
   if(link)link.hidden=!n
  }
  const noun=letters?'community':events?'event':'listing'
  status.textContent=found.size?found.size+' '+(found.size===1?noun:letters?'communities':noun+'s'):'No matches. Try another name or clear the search.'
  const topics=main.querySelector('.dc-topics')
  if(topics)topics.hidden=!!query
 }
 field.addEventListener('input',update)
 function reveal(){
 const target=document.getElementById(location.hash.slice(1))
 const group=target&&sets.find(g=>g.btn&&g.box.contains(target))
 if(group){group.expanded=true;field.value='';update();target.scrollIntoView({block:'start'})}
 }
 window.addEventListener('hashchange',reveal)
 const clear=()=>{field.value='';sets.forEach(g=>g.expanded=false);field.dispatchEvent(new Event('input'));field.focus()}
 main.querySelector('.dc-filter')?.addEventListener('submit',e=>e.preventDefault())
 main.querySelector('.dc-filter')?.addEventListener('reset',e=>{e.preventDefault();clear()})
 main.querySelector('.dc-reset')?.addEventListener('click',clear)
 update();reveal()
})()
