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
const results=document.getElementById('matches'),status=document.getElementById('status')
const params=new URLSearchParams(location.search)
field.value=params.get('q')||''
status.textContent='Loading the network-wide search…'
const get=(path,type='json')=>fetch(path,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(path);return r[type]()})
const canon=(value)=>{try{const u=new URL(value,'https://lovingcolorado.org/');u.hash='';u.search='';if(u.pathname.endsWith('/index.html'))u.pathname=u.pathname.slice(0,-10);return u.protocol==='https:'?u.href:null}catch{return null}}
const safe=u=>u&&!/\/(?:archive|archives|draft|drafts|preview|previews|upgrade|upgrades|upgrade-previews|private|admin|downloads)\//i.test(u)&&!/(?:\/search|\/thank-you|\/form-confirmation|\/analytics-preferences|\/404)\.html$/i.test(u)
const siteFor=u=>u.startsWith('https://lovingcolorado.org/denver/')?'Loving Denver':u.startsWith('https://lovingcolorado.org/estes-park/')?'Loving Estes Park':'Loving Colorado'
const clean=s=>String(s||'').replace(/\s+/g,' ').trim()
const normalized=s=>clean(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const guess=u=>decodeURIComponent(new URL(u).pathname.split('/').filter(Boolean).pop()||'Loving Colorado').replace(/\.html$/,'').replace(/^profile-/,'').replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase())
Promise.allSettled([get('/assets/network-search-index.json'),get('/directory.json'),get('/sitemap.xml','text')]).then(([extra,dir,map])=>{
  const index=new Map()
  const sitemap=new Set(map.status==='fulfilled'?[...new DOMParser().parseFromString(map.value,'text/xml').querySelectorAll('loc')].map(el=>canon(el.textContent)).filter(safe):[])
  const add=(r)=>{if(safe(r.url)&&r.title)index.set(r.url,r)}
  if(extra.status==='fulfilled')for(const [url,title,description,site,group,keywords] of extra.value){
    const key=canon(url);add({url:key,title,description,site,group,keywords})
  }
  if(dir.status==='fulfilled')for(const [url,title,group,description] of dir.value){
    const key=canon(url);if(!safe(key)||(!sitemap.has(key)&&!index.has(key)))continue
    const existing=index.get(key)
    if(existing){existing.group=existing.group||group;existing.keywords=[existing.keywords,description].filter(Boolean).join(' ');continue}
    const desc=clean(description)
    add({url:key,title,site:siteFor(key),group,description:desc.length>270?desc.slice(0,267)+'…':desc,keywords:desc})
  }
  for(const url of sitemap)if(!index.has(url)&&url!=='https://lovingcolorado.org/longmont.html')add({url,title:guess(url),site:siteFor(url),description:'',group:'Public page',keywords:''})
  const partial=extra.status!=='fulfilled'||dir.status!=='fulfilled'||map.status!=='fulfilled'
  const data=[...index.values()].map(row=>({...row,t:normalized(row.title),hay:normalized([row.title,row.description,row.site,row.group,row.keywords].join(' '))}))
  function render(){
    const q=normalized(field.value),words=q.split(/\s+/).filter(Boolean)
    results.replaceChildren()
    if(!q){status.textContent='Search by business name, town, product, topic or activity.';return}
    const browse=params.has('browse')&&field.value===params.get('q')
    const found=data.filter(r=>browse?r.group==='Businesses and attractions'&&words.some(w=>r.hay.includes(w==='shopping'?'shop':w)):words.every(w=>r.hay.includes(w)))
    const rank=r=>r.t===q?0:r.t.startsWith(q)?1:r.t.includes(q)?2:words.every(w=>r.t.includes(w))?3:4
    found.sort((a,b)=>rank(a)-rank(b)||a.title.localeCompare(b.title)||a.site.localeCompare(b.site))
    status.textContent=(found.length?found.length+' result'+(found.length===1?'':'s'):'No matches. Try fewer words.')+(partial?' Some index sources could not load; results may be incomplete.':'')
    const fragment=document.createDocumentFragment()
    for(const row of found){
      const a=document.createElement('a'),site=document.createElement('small')
      a.href=row.url
      if(new URL(row.url).origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}
      a.textContent=row.title
      if(Object.hasOwn(badges,row.title))a.insertAdjacentHTML('afterbegin',badges[row.title])
      site.textContent=[row.site,row.group].filter(Boolean).join(' · ')
      a.append(site)
      if(row.description){const summary=document.createElement('small');summary.textContent=row.description;a.append(summary)}
      fragment.append(a)
    }
    results.append(fragment)
  }
  field.addEventListener('input',render);render()
}).catch(()=>{status.textContent='Search is temporarily unavailable. Please try again or browse the site map.'})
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
if(/-events\.html$/.test(location.pathname)&&document.querySelector('main.town-edition-detail')){const s=document.createElement('script');s.src='/assets/town-events-layout.js?v=20261231-expiry';document.head.append(s);}

/* Expiry safety net for dated town event cards and homepage rows. Keep local limits and filters intact. */
(()=>{const dated=[...document.querySelectorAll('[data-town-until],[data-event-until]')];if(!dated.length)return;
const clock=new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'2-digit',day:'2-digit'});
const expire=()=>{const p=Object.fromEntries(clock.formatToParts(new Date()).map(x=>[x.type,x.value])),day=p.year+'-'+p.month+'-'+p.day;
for(const row of document.querySelectorAll('[data-town-until],[data-event-until]')){const until=row.dataset.townUntil||row.dataset.eventUntil;if(/^\d{4}-\d{2}-\d{2}$/.test(until)&&until<day)row.hidden=true;}
document.querySelectorAll('[data-town-events-empty]').forEach(n=>{const scope=n.closest('.te-events,.local-event-empty,.town-local-content')||document;const rows=[...scope.querySelectorAll('[data-town-until],[data-event-until]')];if(rows.length)n.hidden=rows.some(r=>!r.hidden);});
};expire();window.addEventListener('pageshow',expire);document.addEventListener('visibilitychange',()=>{if(!document.hidden)expire();});})();
