/* Homepage preview: use the statewide dated calendar rather than a separate weekly list. */
(() => {
  const section = document.querySelector('#statewide-upcoming');
  if (!section) return;
  const empty = section.querySelector('[data-upcoming-empty]');
  const heading = section.querySelector('[data-upcoming-month]');
  const clock = new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'2-digit',day:'2-digit'});
  const monthClock = new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',month:'long',year:'numeric'});
  const iso = /^\d{4}-\d{2}-\d{2}$/;
  const today = () => { const p=Object.fromEntries(clock.formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day; };
  let entries = [...section.querySelectorAll('a.event[data-event-until]')].map(a=>({
    until:a.dataset.eventUntil, title:a.querySelector('div strong').textContent, place:a.querySelector('span').textContent,
    date:a.querySelector('.month').textContent, href:a.href
  }));
  const select = (list, day) => list.filter(x=>iso.test(x.until)&&x.until>=day).sort((a,b)=>a.until.localeCompare(b.until)).slice(0,4);
  const dateLabel = card => {
    const raw = card.querySelector('.meta')?.textContent.trim().split(' • ')[0] || '';
    const until = card.dataset.eventUntil;
    const shortDate = Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'short',day:'numeric'}).format(new Date(until+'T12:00:00Z'));
    if (/^selected dates through/i.test(raw)) return 'Through '+shortDate;
    if (/\s[–—]\s|\d[–—]/.test(raw)) return raw.replace(/, \d{4}/g,'');
    return shortDate;
  };
  function render(){
    const day=today(), upcoming=select(entries,day);
    const months=[...new Set(upcoming.map(e=>monthClock.format(new Date(e.until+'T12:00:00Z'))))];
    heading.textContent=months.length>1?months[0]+' / '+months.at(-1):months[0]||monthClock.format(new Date());
    section.querySelectorAll('a.event[data-event-until]').forEach(a=>a.remove());
    for(const event of upcoming){
      const a=document.createElement('a');a.className='event';a.dataset.eventUntil=event.until;
      a.href=event.href;a.target='_blank';a.rel='noopener noreferrer';
      const date=document.createElement('strong');date.className='month';date.textContent=event.date;
      const detail=document.createElement('div'), title=document.createElement('strong'), place=document.createElement('span');
      title.textContent=event.title;place.textContent=event.place;detail.append(title,place);a.append(date,detail);section.insertBefore(a,empty);
    }
    empty.hidden=upcoming.length>0;
  }
  async function refresh(){
    render();
    try{
      const res=await fetch('/events.html',{cache:'no-cache'});if(!res.ok)throw Error('Calendar unavailable');
      const doc=new DOMParser().parseFromString(await res.text(),'text/html');
      const next=[...doc.querySelectorAll('#upcoming-business-events article[data-event-until]')].flatMap(card=>{
        const until=card.dataset.eventUntil,title=card.querySelector('h3')?.textContent.trim(),description=card.querySelector('p')?.textContent.trim();
        const link=[...card.querySelectorAll('a[href]')].find(a=>a.textContent.trim()==='Event details');
        if(!iso.test(until)||!title||!link||!description)return [];
        const href=link.getAttribute('href');if(!/^https:\/\//i.test(href))return [];
        const place=description.split(' — ')[0].split(' · ').pop().trim();
        return [{until,title,place,date:dateLabel(card),href}];
      });
      if(next.length){entries=next;render();}
    }catch{/* Keep the date-filtered inline fallback; never display expired items. */}
  }
  refresh();
  window.addEventListener('pageshow',render);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
  setInterval(render,60000);
})();