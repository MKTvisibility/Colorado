// Keep MTN Customs partner links current on all guide pages.
for(const a of document.querySelectorAll('a[href]')){if(/^https?:\/\/(?:www\.)?facebook\.com\/mtn\.custom\/?$/.test(a.href)||/^https?:\/\/(?:www\.)?mtn-customs\.com(?:\/|$)/.test(a.href))a.href="https://www.facebook.com/mtn.customs.co";}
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
const badges={"K. M. Leffler":"<span aria-hidden=\"true\" class=\"badge-orange\">★</span><span aria-hidden=\"true\" class=\"badge-teal\">★</span>&nbsp;","J. W. Belmont":"<span aria-hidden=\"true\" class=\"badge-orange\">★</span><span aria-hidden=\"true\" class=\"badge-teal\">★</span>&nbsp;","A Good Moving Company":"<span class=\"badge-orange\" aria-hidden=\"true\">★</span>&nbsp;<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;","MTN Customs":"<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;","Adorn Home & Gift Gallery":"<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;","Colorado Reptile Humane Society": "<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "Good Life Refuge": "<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "Sunflower Farm": "<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "The Bee Hugger Farm": "<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "Boulder County Photography": "<span class=\"badge-orange\" aria-hidden=\"true\">★</span>&nbsp;<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "The Canvas Local Art Bar": "<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "Wolf & Wren": "<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "Wren’s Nest Art Studio": "<span class=\"badge-orange\" aria-hidden=\"true\">★</span>&nbsp;<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "Wells Athletics": "<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "Scoops on the Corner": "<span class=\"badge-orange\" aria-hidden=\"true\">★</span>&nbsp;<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "DirtLabs Suspension": "<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "MKT Visibility": "<span class=\"badge-orange\" aria-hidden=\"true\">★</span>&nbsp;<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;", "Open Theory Cove": "<span class=\"badge-orange\" aria-hidden=\"true\">★</span>&nbsp;<span class=\"badge-teal\" aria-hidden=\"true\">★</span>&nbsp;"}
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
fetch('directory.json?v=20261226-longmont-direct').then(r=>r.json()).then(data=>{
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
 const community=url.startsWith('https://lovinglongmont.com/')?'Loving Longmont':url.startsWith('https://lovingcolorado.org/estes-park/')?'Loving Estes Park':url.startsWith('https://lovingcolorado.org/denver/')?'Loving Denver':'';a.href=url;if(new URL(url,location.href).origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}a.textContent=title;if(Object.hasOwn(badges,title))a.insertAdjacentHTML("afterbegin",badges[title]);b.textContent=group+(community?' · '+community:'');a.append(b);results.append(a)
 }
}
 field.addEventListener('input',render);render()
}).catch(()=>{status.innerHTML='Search is unavailable. <a href="site-map.html">Browse the site map</a>.'})
})()

/* History guides: full-bleed town map directly before the footer; no paid API. */
;(()=>{
 const path=location.pathname;
 if(!/\/[^/]+-history\.html$/.test(path)||/\/profile-/.test(path))return;
 const main=document.querySelector('main'),footer=document.querySelector('footer');
 if(!main||!footer||document.querySelector('.town-history-map'))return;
 const title=main.querySelector('h1')?.textContent.trim();
 if(!title||!title.endsWith(' History'))return;
 const town=title.slice(0,-8).trim();
 const q=encodeURIComponent(town+', Colorado');
 const section=document.createElement('section');
 section.className='town-history-map';
 section.setAttribute('aria-label','Map of '+town+', Colorado');
 section.style.cssText='box-sizing:border-box;display:block;width:100%;max-width:none;margin:0;padding:0;background:#eef8f8;clear:both';
 const header=document.createElement('div');
 header.style.cssText='box-sizing:border-box;width:min(1160px,calc(100% - 40px));margin:0 auto;padding:24px 0 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px';
 const h=document.createElement('h2');h.textContent='Explore '+town+' on the map';h.style.cssText='font:700 clamp(1.65rem,3vw,2.25rem)/1.2 Georgia,serif;color:#06243a;margin:0';
 const a=document.createElement('a');a.href='https://www.google.com/maps/search/?api=1&query='+q;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Open Google Maps ↗';a.style.cssText='font-weight:700;color:#006975';
 const frame=document.createElement('iframe');frame.title='Google Maps — '+town+', Colorado';frame.src='https://maps.google.com/maps?q='+q+'&z=12&output=embed';frame.loading='lazy';frame.referrerPolicy='no-referrer-when-downgrade';frame.allowFullscreen=true;frame.style.cssText='display:block;width:100%;max-width:none;height:clamp(300px,36vw,480px);border:0;margin:0';
 header.append(h,a);section.append(header,frame);footer.before(section);
})();

;document.querySelectorAll('.lc-history-timeline').forEach(t=>{
 const years=t.querySelector('.lc-history-years');if(!years||t.querySelector('.lc-history-controls'))return;
 const buttons=[...years.querySelectorAll('button')],milestones=[...t.querySelectorAll('.lc-history-milestone')];if(!buttons.length||buttons.length!==milestones.length)return;
 let selected=0;const controls=document.createElement('div');controls.className='lc-history-controls';
 const prev=document.createElement('button'),next=document.createElement('button'),slider=document.createElement('input');
 prev.type=next.type='button';prev.textContent='← Earlier';next.textContent='Later →';slider.type='range';slider.min='0';slider.max=String(buttons.length-1);slider.step='1';slider.setAttribute('aria-label','Choose a history milestone');
 const select=i=>{selected=Math.max(0,Math.min(buttons.length-1,i));buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(selected===j)));milestones.forEach((m,j)=>m.hidden=selected!==j);slider.value=String(selected);slider.setAttribute('aria-valuetext',buttons[selected].textContent.trim());prev.disabled=selected===0;next.disabled=selected===buttons.length-1;};
 controls.append(prev,slider,next);years.before(controls);years.hidden=false;buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));prev.addEventListener('click',()=>select(selected-1));next.addEventListener('click',()=>select(selected+1));slider.addEventListener('input',()=>select(Number(slider.value)));select(0);
});

/* Load the shared event layout only on town event pages. */
if(/-events\.html$/.test(location.pathname)&&document.querySelector('main.town-edition-detail')){const s=document.createElement('script');s.src='/assets/town-events-layout.js?v=20261229-v2';document.head.append(s);}
