(()=>{
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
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
 results.replaceChildren()
 if(!q){status.textContent='Try a search such as “Estes Park” or “pottery”.';return}
 const browse=new URLSearchParams(location.search).has('browse')&&field.value===new URLSearchParams(location.search).get('q')
 const match=x=>{const hay=norm(x.slice(1).join(' '));return browse?(x[2]==='Businesses and attractions'&&words.some(w=>hay.includes(w==='shopping'?'shop':w))):words.every(w=>hay.includes(w))}
 const score=x=>norm(x[1]).startsWith(q)?0:norm(x[1]).includes(q)?1:2
 const found=data.filter(match).sort((a,b)=>score(a)-score(b)||a[1].localeCompare(b[1]))
 status.textContent=found.length?found.length+' result'+(found.length===1?'':'s'):'No matches. Try fewer words.'
 for(const [url,title,group] of found){
 const a=document.createElement('a'),b=document.createElement('small')
 a.href=url;a.textContent=title;b.textContent=group;a.append(b);results.append(a)
 }
}
 field.addEventListener('input',render);render()
}).catch(()=>{status.innerHTML='Search is unavailable. <a href="site-map.html">Browse the site map</a>.'})
})()
