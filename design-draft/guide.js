(()=>{
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const local=document.querySelector('#find-local')
if(local)local.addEventListener('input',()=>{
 let count=0
 for(const row of document.querySelectorAll('#local-list li')){
 row.hidden=!norm(row.textContent).includes(norm(local.value))
 if(!row.hidden)count++
 }
 document.getElementById('no-local').hidden=!!count
})
const badges={"Colorado Reptile Humane Society": "<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "Good Life Refuge": "<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "Sunflower Farm": "<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "The Bee Hugger Farm": "<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "Boulder County Photography": "<span aria-label=\"Submitted a story\" class=\"badge-story\" role=\"img\" title=\"Submitted a story\">★</span>&nbsp;<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "The Canvas Local Art Bar": "<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "Wolf & Wren": "<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "Wren’s Nest Art Studio": "<span aria-label=\"Submitted a story\" class=\"badge-story\" role=\"img\" title=\"Submitted a story\">★</span>&nbsp;<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "Wells Athletics": "<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "Scoops on the Corner": "<span aria-label=\"Submitted a story\" class=\"badge-story\" role=\"img\" title=\"Submitted a story\">★</span>&nbsp;<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "DirtLabs Suspension": "<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "MKT Visibility": "<span aria-label=\"Submitted a story\" class=\"badge-story\" role=\"img\" title=\"Submitted a story\">★</span>&nbsp;<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;", "Open Theory Cove": "<span aria-label=\"Submitted a story\" class=\"badge-story\" role=\"img\" title=\"Submitted a story\">★</span>&nbsp;<span aria-label=\"Verified listing information\" class=\"badge-verified\" role=\"img\" title=\"Verified listing information\">★</span>&nbsp;"}
const filter=document.querySelector('[data-filter]')
if(filter){
 const sections=[...document.querySelectorAll('.co-letter')]
 const update=()=>{
 let count=0
 for(const s of sections){
 let found=false
 for(const a of s.querySelectorAll('a')){
 a.hidden=!norm(a.textContent).includes(norm(filter.value))
 if(!a.hidden){found=true;count++}
 }
 s.hidden=!found
 document.querySelector('.co-filter a[href="#'+s.id+'"]').hidden=!found
 }
 document.getElementById('empty').hidden=count>0
 }
 filter.addEventListener('input',update)
 update()
}
const field=document.getElementById('query')
if(!field)return
field.value=new URLSearchParams(location.search).get('q')||''
const results=document.getElementById('matches'),status=document.getElementById('status')
status.textContent='Loading guides…'
fetch('directory.json').then(r=>r.json()).then(data=>{
const render=()=>{
 const q=norm(field.value),words=q.split(/\s+/)
 results.previousElementSibling?.matches('.star-key')&&results.previousElementSibling.remove()
 results.replaceChildren()
 if(!q){status.textContent='Try a search such as “Estes Park” or “pottery”.';return}
 const browse=new URLSearchParams(location.search).has('browse')&&field.value===new URLSearchParams(location.search).get('q')
 const match=x=>{const hay=norm(x.slice(1).join(' '));return browse?(x[2]==='Businesses and attractions'&&words.some(w=>hay.includes(w==='shopping'?'shop':w))):words.every(w=>hay.includes(w))}
 const score=x=>norm(x[1]).startsWith(q)?0:norm(x[1]).includes(q)?1:2
 const found=data.filter(match).sort((a,b)=>score(a)-score(b)||a[1].localeCompare(b[1]))
 status.textContent=found.length?found.length+' result'+(found.length===1?'':'s'):'No matches. Try fewer words.'
 if(found.some(x=>Object.hasOwn(badges,x[1])))results.insertAdjacentHTML('beforebegin','<div class="star-key"><span><span class="badge-story" aria-hidden="true">★</span> Story submitted</span><span><span class="badge-verified" aria-hidden="true">★</span> Information verified by the business</span></div>')
 for(const [url,title,group] of found){
 const a=document.createElement('a'),b=document.createElement('small')
 a.href=url;a.textContent=title;if(Object.hasOwn(badges,title))a.insertAdjacentHTML("afterbegin",badges[title]);b.textContent=group;a.append(b);results.append(a)
 }
}
 field.addEventListener('input',render);render()
}).catch(()=>{status.innerHTML='Search is unavailable. <a href="site-map.html">Browse the site map</a>.'})
})()
