/* Loving Colorado: shared town event layout, using the statewide event card design. */
(() => {
  const main=document.querySelector('main');
  if(!main || main.classList.contains('lc-events-layout')) return;
  const townPage=/-events\.html$/.test(location.pathname)||/^\/(denver|estes-park)\/events\.html$/.test(location.pathname);
  if(!townPage) return;
  main.classList.add('lc-events-layout');
  const css=document.createElement('link');css.rel='stylesheet';css.href='/assets/town-events-layout.css?v=20261229-v3';document.head.append(css);
  const rules={"madamloubunchday":{"src":"https://images.squarespace-cdn.com/content/v1/5ee12c56440eae0dd6c3852d/1603813615303-BWVHLECPWV0VHSKYDQ10/MadameLouBunchDay_VisitCentralCity.jpg","alt":"Costumed teams take part in the famous bed race down Main Street in Central City","credit":"Photo: Visit Central City (past event)"},"nationalwesternstockshow":{"src":"/assets/events/national-western-stock-show.webp","alt":"AI illustration: A Western livestock show with cattle and spectators","official":false},"greeleystampede":{"src":"/assets/events/greeley-stampede.webp","alt":"AI illustration: A cowboy riding in a rodeo arena","official":false},"coloradostatefairandrodeo":{"src":"/assets/events/colorado-state-fair-and-rodeo.webp","alt":"AI illustration: A colorful fair midway with carnival rides","official":false},"telluridebluegrassfestival":{"src":"/assets/events/telluride-bluegrass-festival.webp","alt":"AI illustration: Bluegrass musicians playing against a mountain backdrop","official":false},"meadowgrassmusicfestival":{"src":"/assets/events/meadowgrass-music-festival.webp","alt":"AI illustration: An outdoor folk music performance","official":false},"crestedbutteartsfestival":{"src":"/assets/events/crested-butte-arts-festival.webp","alt":"AI illustration: Art booths in a mountain town","official":false},"sundancefilmfestival":{"src":"/assets/events/sundance-film-festival.webp","alt":"AI illustration: An illuminated cinema marquee","official":false},"pueblochileandfrijolesfestival":{"src":"/assets/events/pueblo-chile-and-frijoles-festival.webp","alt":"AI illustration: Fresh green chiles roasting in a drum","official":false},"greatamericanbeerfestival":{"src":"/assets/events/great-american-beer-festival.webp","alt":"AI illustration: Craft beer tasting glasses","official":false},"tasteofpikespeak":{"src":"/assets/events/taste-of-pikes-peak.webp","alt":"AI illustration: A chef preparing a plate of food","official":false},"longmontrestaurantweek":{"src":"/assets/events/longmont-restaurant-week.webp","alt":"AI illustration: A restaurant table with a plated meal","official":false},"steamboatwintercarnival":{"src":"/assets/events/steamboat-winter-carnival.webp","alt":"AI illustration: Skiers at a winter carnival","official":false},"cripplecreekicefestival":{"src":"/assets/events/cripple-creek-ice-festival.webp","alt":"AI illustration: An intricate ice sculpture","official":false},"emmacrawfordcoffinracesandfestival":{"src":"/assets/events/emma-crawford-coffin-races-and-festival.webp","alt":"AI illustration: Costumed participants carrying a mock coffin","official":false},"frozendeadguydays":{"src":"/assets/events/frozen-dead-guy-days.webp","alt":"AI illustration: Colorful costumed festivalgoers","official":false},"elkfest":{"src":"/assets/events/elk-fest.webp","alt":"AI illustration: A bull elk in a mountain meadow","official":false},"labordayliftoff":{"src":"/assets/events/labor-day-lift-off.webp","alt":"AI illustration: Hot air balloons over a Colorado landscape","official":false},"territorydays":{"src":"/assets/events/territory-days.webp","alt":"AI illustration: A historic street market","official":false},"firstpeoplesfestival":{"src":"/assets/events/first-peoples-festival.webp","alt":"AI illustration: A display of beadwork and pottery","official":false},"elitchholidays":{"src":"/assets/events/elitch-holidays.webp","alt":"AI illustration: Festive amusement park lights","official":false},"winterwondairytours":{"src":"/assets/events/winter-wondairy-tours.webp","alt":"AI illustration: Cows in a snowy dairy farm barn","official":false},"thecrystalball":{"src":"/assets/events/the-crystal-ball.webp","alt":"AI illustration: A ballroom decorated for New Year’s Eve","official":false},"firstfridayartgroove":{"src":"/assets/events/first-friday-art-groove.webp","alt":"AI illustration: A saxophone at an art gallery reception","official":false},"paintersofearthwoodgalleriesofcolorado":{"src":"/assets/events/painters-of-earthwood-galleries-of-colorado.webp","alt":"AI illustration: Colorado landscape paintings on a gallery wall","official":false},"thetemptations":{"src":"/assets/events/the-temptations.webp","alt":"AI illustration: Vintage microphones on a concert stage","official":false},"allensparkbookclub":{"src":"/assets/events/allenspark-book-club.webp","alt":"AI illustration: Books and coffee mugs at a cozy table","official":false},"acotar7midnightreleaseparty":{"src":"/assets/events/acotar-7-midnight-release-party.webp","alt":"AI illustration: A festive bookstore with fantasy books","official":false},"cocktailsandcrochet":{"src":"/assets/events/cocktails-and-crochet.webp","alt":"AI illustration: Crochet yarn and cocktails","official":false},"sourdough201freshmilledgrains":{"src":"/assets/events/sourdough-201-fresh-milled-grains.webp","alt":"AI illustration: Fresh sourdough bread and wheat","official":false},"winterexhibitionsopeningreception":{"src":"/assets/events/winter-exhibitions-opening-reception.webp","alt":"AI illustration: A contemporary art exhibition","official":false},"poenight":{"src":"/assets/events/poe-night.webp","alt":"AI illustration: A candlelit book in a historic stone room","official":false},"saturdaytrainrides":{"src":"/assets/events/saturday-train-rides.webp","alt":"AI illustration: A steam locomotive","official":false},"chatfieldcleanupday":{"src":"/assets/events/chatfield-clean-up-day.webp","alt":"AI illustration: Volunteers cleaning a lakeshore","official":false},"bigbandroyaltyquincyjones":{"src":"/assets/events/big-band-royalty-quincy-jones.webp","alt":"AI illustration: Brass musicians performing onstage","official":false},"squirrelnutzippers":{"src":"/assets/events/squirrel-nut-zippers.webp","alt":"AI illustration: A vintage swing band onstage","official":false},"banffmountainfilmfestivalworldtour":{"src":"/assets/events/banff-mountain-film-festival-world-tour.webp","alt":"AI illustration: A cinema screen displaying mountain scenery","official":false},"americasuphill":{"src":"/assets/events/america-s-uphill.webp","alt":"AI illustration: A skier ascending a snowy mountain","official":false},"makeyourownbarefootshoes":{"src":"/assets/events/make-your-own-barefoot-shoes.webp","alt":"AI illustration: Hands stitching a leather shoe","official":false},"memorialdayroundup":{"src":"/assets/events/memorial-day-roundup.webp","alt":"AI illustration: A horse and rider in a Western arena","official":false},"sunsetlive":{"src":"/assets/events/sunsetlive.webp","alt":"AI illustration: An outdoor mountain concert at sunset","official":false},"summerclassic":{"src":"/assets/events/summer-classic.webp","alt":"AI illustration: A ranch horse competition","official":false},"laboheme":{"src":"https://centralcityopera.org/wp-content/uploads/2026/08/La-Boheme-Header.png","alt":"Official Central City Opera artwork for La Bohème","official":true},"hmspinafore":{"src":"https://centralcityopera.org/wp-content/uploads/2026/08/HMS-Pinafore-Header.png","alt":"Official Central City Opera artwork for H.M.S. Pinafore","official":true},"endoftherainbow":{"src":"https://centralcityopera.org/wp-content/uploads/2026/08/End-of-the-Rainbow-Header.png","alt":"Official Central City Opera artwork for End of the Rainbow","official":true},"centralcityoperafestival":{"src":"/assets/businesses/central-city-opera-opera-house.webp","alt":"Historic Central City Opera House exterior","credit":"Photo: Amanda Tipton Photography"}};
  const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&amp;|&/g,'and').replace(/[^a-z0-9]/g,'');
  const make=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
  const dateRE=/\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?\s+\d{1,2}\b/i;
  const suffixRE=/\s*[·•]\s*((?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?\s+\d[\s\S]*)$/i;
  const fmt=d=>{try{return new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));}catch{return d;}};
  const today=()=>{const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Denver',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return parts.year+'-'+parts.month+'-'+parts.day;};
  const themeRules=[
    [/\b(book club|book discussion|storytime|story time|reading|literary|bookshop)\b/i,'allensparkbookclub'],
    [/\b(concert|live music|acoustic|band|musical performance|music festival|recital)\b/i,'thetemptations'],
    [/\b(film festival|film screening|movie screening|cinema)\b/i,'sundancefilmfestival'],
    [/\b(art exhibit(?:ion)?|gallery|visual art|art reception|art show|painting)\b/i,'winterexhibitionsopeningreception'],
    [/\b(train ride|railroad)\b/i,'saturdaytrainrides'],
    [/\b(balloon festival|hot air balloons?)\b/i,'labordayliftoff'],
    [/\b(ski race|skiing|ski tour|ski marathon|nordic marathon)\b/i,'steamboatwintercarnival'],
    [/\b(rodeo|horse show|equestrian|horse competition)\b/i,'memorialdayroundup'],
    [/\b(craft beer|beer tasting|brew festival)\b/i,'greatamericanbeerfestival'],
    [/\b(sourdough|bread making|bread workshop)\b/i,'sourdough201freshmilledgrains'],
    [/\b(crochet)\b/i,'cocktailsandcrochet'],
    [/\b(new year.s eve|new year.s celebration)\b/i,'thecrystalball']
  ];

  const atlas='/assets/events/lc-event-theme-atlas.webp';
  const themeNames=['Indoor basketball court','Local public meeting','Public library','Community arts and crafts workshop','Board games','Food pantry volunteers','Colorado hiking trail','Colorado winter sports','Ice fishing','Colorado cycling trail','Outdoor wellness activity','Wildlife watching','Local farmers market','Coffee and community gathering','Small-town street festival','Community event venue'];
  const themedTile=idx=>({src:atlas,atlas:idx,alt:'AI theme illustration: '+themeNames[idx],theme:true});
  const tileRules=[
    [/\b(basketball|basketball tournament|bobcats vs|vikings basketball|varsity basketball|high school basketball|lady thunder invitational)\b/i,0],
    [/\b(board meeting|town board|city council|board of trustees|commission meeting|planning and zoning|school board|membership meeting|annual members meeting|public board|legal clinic|district board|advisory board|commission|public meeting)\b/i,1],
    [/\b(library|bookmobile|book club|book group|book swap|bookmarks?|reading|literacy|read & connect|author talk|storytime|story time|story art|coding lab|device help|genealogy|writing workshop)\b/i,2],
    [/\b(craft|crafts|crochet|knitting|yarn|sewing|needle felting|fiber arts|fiber circle|embroidery|woodcarv|pottery|clay|art workshop|art class|watercolor|drawing|canvas|making|maker|vision boards|postcards|snow globes|beaded|sneakers|belt workshop|gear repair|hobby hour)\b/i,3],
    [/\b(chess|scrabble|bingo|trivia|game night|board game|mahjong|bridge club|lotería|loteria|dungeons & dragons|card games|senior citizens cards|lego)\b/i,4],
    [/\b(food pantry|pet pantry|food equity|volunteer|blood drive|recycling|community service|clean.up day|service extension|fundraiser)\b/i,5],
    [/\b(hike|hiking|nature walk|trail run|marathon|5k|10k|50k|resolution.{0,15}run|muddy dash|snowshoe|stargazing|outdoor adventure|wildflower|nature tykes|ranch visiting)\b/i,6],
    [/\b(ski|skiing|snowboard|ski joring|skijor|nordic|rando|uphill race|lift takeover|moguls|slopestyle|winter games|ice skating|pond hockey|snow sports)\b/i,7],
    [/\b(ice fishing|fishing tournament|ice fish)\b/i,8],
    [/\b(bmx|gravel ride|gravel rides|bike|biking|cycling|bicycle)\b/i,9],
    [/\b(yoga|wellness|self care|zazenkai|sesshin|meditation|pickleball|fitness|health clinic|health and wellness|exercise|pilates)\b/i,10],
    [/\b(wildlife|animal|zoo|wolf|crane days|feeding tour|paws & plants|pet care|earthkeepers|ranger|birdwatch|animal abc)\b/i,11],
    [/\b(farmers market|makers market|market|farm market|plant sale|winter sale|craft fair|bloom bar|garden|food festival)\b/i,12],
    [/\b(coffee|tea at|lunch|chocolate|pizza|cafe|café|coffee klatch|community dinner|soup night|food tasting|fondue|breakfast|banquet|bbq|barbecue|ag appreciation dinner)\b/i,13],
    [/\b(festival|founders.day|pioneer days|parade|street fair|first friday|second friday|downtown|celebration|anniversary|derby days|carousel|gold rush kickoff)\b/i,14],
    [/\b(dance|open house|family fun|family friday|winter break|noon year|party|valentine|magic|magician|dude talk|community gathering|permit party)\b/i,15]
  ];
  const extraArtRules=[
    [/\b(fireworks|holiday lights|blossoms of light|winter wonderland|hudson holidays|light display)\b/i,{src:'/assets/events/garden-of-lights.webp',alt:'AI theme illustration: Festive winter light displays',theme:true}],
    [/\b(ice sculpture|snow sculpture|ice fest|ice festival)\b/i,'cripplecreekicefestival'],
    [/\b(musical theatre|musical theater|theatre performance|theater performance|opera|matinee|dreamcoat|a midsummer night.s dream|one more time)\b/i,'thetemptations'],
    [/\b(choir|elvis|tribute|open mic|guitar|musician|concert|live music|acoustic|band|recital|music festival)\b/i,'thetemptations'],
    [/\b(mountainfilm|documentary|movie|film screening|film series|cinema)\b/i,'sundancefilmfestival'],
    [/\b(art exhibit|art reception|art walk|art show|gallery|fashion show|exhibition|visual art|painting)\b/i,'winterexhibitionsopeningreception']
  ];
  const atlasFor=(title,description)=>{
    const combined=title+' '+description;
    for(const [re,idx] of tileRules)if(re.test(title))return themedTile(idx);
    for(const [re,idx] of tileRules)if(re.test(combined))return themedTile(idx);
    return themedTile(15);
  };
  const artFor=(title,description)=>{
    const n=normalize(title);
    let a=rules[n];if(!a&&n.startsWith('labohemetrainingartistmatinee'))a=rules.laboheme;
    if(a&&(!a.official||location.pathname.includes('central-city')))return a;
    for(const [re,key] of extraArtRules)if(re.test(title))return typeof key==='string'?{...rules[key],theme:true}:key;
    for(const [re,idx] of tileRules)if(re.test(title))return themedTile(idx);
    for(const [re,key] of extraArtRules)if(re.test(title+' '+description))return typeof key==='string'?{...rules[key],theme:true}:key;
    for(const [re,key] of themeRules)if(re.test(title+' '+description)&&rules[key])return {...rules[key],theme:true};
    return atlasFor(title,description);
  };
  const pictureFor=(info,title,link,description)=>{
    const photo=make(link?'a':'div','lc-event-picture');
    if(link){photo.href=link;if(/^https?:\/\//i.test(link)){photo.target='_blank';photo.rel='noopener noreferrer';}photo.setAttribute('aria-label','Event details: '+title);}
    const apply=(asset,allowFallback)=>{
      photo.replaceChildren();photo.classList.toggle('lc-event-atlas',Number.isInteger(asset.atlas));
      const im=make('img','lc-event-image');im.alt=asset.alt||title;im.loading='lazy';im.decoding='async';
      if(asset.official)im.classList.add('lc-event-official');
      if(Number.isInteger(asset.atlas)){im.style.setProperty('--lc-atlas-x',-(asset.atlas%4)*100+'%');im.style.setProperty('--lc-atlas-y',-Math.floor(asset.atlas/4)*100+'%');}
      if(allowFallback)im.addEventListener('error',()=>{const fallback=atlasFor(title,description);const credit=photo.nextElementSibling;if(credit?.classList.contains('lc-event-credit'))credit.remove();apply(asset.src===atlas?{src:'/assets/events/territory-days.webp',alt:'AI theme illustration: Historic street market',theme:true}:fallback,asset.src!==atlas);},{once:true});
      im.src=asset.src;photo.append(im);
      if(asset.theme||/^AI illustration/i.test(asset.alt||''))photo.append(make('span','lc-event-image-note',asset.theme?'Theme illustration':'Illustration'));
    };
    apply(info||atlasFor(title,description),true);return photo;
  };

  const source=[...main.querySelectorAll('article[data-town-until],a[data-town-until],article[data-event-until],a.te-event:not([data-town-until]):has(time[datetime])')];
  const groups=new Map();
  for(const node of source){
    const container=node.closest('section')||node.parentElement;
    if(!groups.has(container))groups.set(container,[]);
    groups.get(container).push(node);
  }
  const cards=[];
  for(const [container,nodes] of groups) {
    const grid=make('div','lc-event-grid');
    const first=nodes[0];const oldWrapper=first.closest('.town-added-events,.te-events,.grid');
    (oldWrapper&&container.contains(oldWrapper)?oldWrapper:first).before(grid);
    const wrappers=new Set();
    for(const node of nodes){
      const wrapper=node.closest('.town-added-events,.te-events,.grid');if(wrapper&&wrapper!==grid)wrappers.add(wrapper);
      const until=node.dataset.townUntil||node.dataset.eventUntil||node.querySelector('time[datetime]')?.getAttribute('datetime')||'';
      const outerLink=node.matches('a')?node:node.querySelector('a.event-card-link')||node.querySelector('h3 a')||node.querySelector('a[href]');
      const link=outerLink?.getAttribute('href');
      const heading=node.querySelector('h3,h4,div>b,div>strong')||node.querySelector('b');
      if(!heading||!link){const title=heading?.textContent.trim()||node.textContent.trim()||'Community event';if(!node.querySelector('img'))node.prepend(pictureFor(artFor(title,node.textContent),title,link,node.textContent));grid.append(node);node.classList.add('lc-event-card');if(until)node.dataset.townUntil=until;cards.push(node);continue;}
      let title=heading.textContent.trim(),date='',body=[];
      const suffix=title.match(suffixRE);if(suffix){date=suffix[1];title=title.slice(0,suffix.index).trim();}
      const t=node.querySelector('time[datetime]');if(t)date=date||fmt(t.getAttribute('datetime'));
      const paragraphs=[...node.querySelectorAll('p')];
      for(const p of paragraphs){
        if(/^event details\s*$/i.test(p.textContent.trim()))continue;
        const cp=p.cloneNode(true);const strong=cp.querySelector('strong');
        if(strong&&dateRE.test(strong.textContent)&&strong.textContent.length<110){
          if(!date)date=strong.textContent.trim().replace(/\.$/,'');
          strong.remove();
        }
        if(cp.textContent.trim()||cp.querySelector('img,a'))body.push(cp);
      }
      if(!paragraphs.length){
        const holder=heading.parentElement;
        for(const s of holder.querySelectorAll('span,small'))if(s.textContent.trim())body.push(make('p','',s.textContent.trim()));
        if(!body.length){const clone=holder.cloneNode(true);clone.querySelectorAll('h3,h4,b,strong,time').forEach(x=>x.remove());if(clone.textContent.trim())body.push(make('p','',clone.textContent.trim()));}
      }
      if(!date&&until)date='Scheduled through '+fmt(until);
      const card=make('article','lc-event-card');if(node.dataset.townUntil)card.dataset.townUntil=until;else card.dataset.eventUntil=until;
      const dest=(label,cls)=>{const a=make('a',cls,label);a.href=link;if(/^https?:\/\//i.test(link)){a.target='_blank';a.rel='noopener noreferrer';}return a;};
      const original=node.querySelector('img');
      const description=body.map(n=>n.textContent).join(' ');
      const info=original?.getAttribute('src')?{src:original.getAttribute('src'),alt:original.alt,official:original.classList.contains('official-art')||/official/i.test(original.alt)}:artFor(title,description);
      card.append(pictureFor(info,title,link,description));if(info.credit)card.append(make('p','lc-event-credit',info.credit));
      if(date)card.append(make('div','lc-event-meta',date));
      const h=make('h3','');h.append(dest(title,''));card.append(h);
      for(const p of body){p.removeAttribute('style');card.append(p);}
      card.append(dest('Event details','lc-event-details'));card.hidden=!!until&&until<today();
      node.remove();grid.append(card);cards.push(card);
    }
    for(const w of wrappers)if(!w.children.length&&!w.textContent.trim())w.remove();
  }

  // Present official calendars as a responsive row of resource cards, preserving original destination links.
  const resourceLinks=n=>[...(n.matches?.('a[href]')?[n]:n.querySelectorAll?.('a[href]')||[])].filter(a=>/^https?:\/\//i.test(a.getAttribute('href')||'')&&!a.closest('.lc-event-card,.lc-history-grid,.town-edition-links,.te-event')&&!/share a local event|claim|buy us a coffee/i.test(a.textContent));
  const buildResources=(groups,where,addHeading=false)=>{
    const pairs=groups.flatMap(n=>resourceLinks(n).map(a=>({a,n})));
    const unique=new Map();for(const p of pairs)if(!unique.has(p.a.href))unique.set(p.a.href,p);
    if(!unique.size)return;
    const grid=make('div','lc-history-grid lc-event-resource-grid');
    for(const {a,n} of unique.values()){
      const card=make('article','lc-history-card');const title=a.textContent.trim().replace(/\s*[↗→]\s*$/,'')||'Official calendar';
      const heading=make('h3','',title);card.append(heading);
      // Preserve contextual prose where a single link was provided in a descriptive calendar box.
      if(n.matches('.te-calendar-link')&&n.querySelector('p'))card.append(n.querySelector('p').cloneNode(true));
      const link=a.cloneNode(false);link.textContent='Official information';link.target='_blank';link.rel='noopener noreferrer';card.append(link);grid.append(card);
    }
    if(addHeading)where.before(make('h2','','Find local calendars'));
    where.before(grid);
    for(const n of groups){
      if(n.matches('a[href],.te-calendar-link')){n.remove();continue;}
      // Link-only lists can be replaced entirely. Keep other explanatory prose intact.
      const clone=n.cloneNode(true);clone.querySelectorAll('a').forEach(x=>x.remove());
      if(!clone.textContent.replace(/[\s·•|;,.:↗→–—-]/g,'').trim()&&!clone.querySelector('img'))n.remove();
    }
  };
  const calendarHeading=/\b(calendars?|resources)\b/i;
  for(const h of [...main.querySelectorAll('.town-local-content h2')]){
    if(!calendarHeading.test(h.textContent))continue;
    let siblings=[];for(let n=h.nextElementSibling;n&&!n.matches('h2,h3');n=n.nextElementSibling)siblings.push(n);
    if(siblings.some(n=>n.matches('.lc-history-grid')||n.querySelector('.lc-history-grid')))continue;
    const candidates=siblings.filter(n=>!n.matches('.lc-event-grid,.town-edition-links')&&resourceLinks(n).length);
    if(candidates.length)buildResources(candidates,candidates[0]);
  }
  // Older town pages may provide only a calendar paragraph within the upcoming-events section.
  const localContent=main.querySelector('.town-local-content');
  if(localContent&&!localContent.querySelector('.lc-history-grid')){
    const candidates=[...localContent.querySelectorAll('p,.te-calendar-link')].filter(n=>!n.closest('.lc-event-grid,.lc-history-grid')&&/\b(calendar|official|event updates|upcoming events|local events|organizer websites)\b/i.test(n.textContent)&&resourceLinks(n).length);
    if(candidates.length)buildResources(candidates,candidates[0],true);
  }
  for(const g of main.querySelectorAll('.lc-history-grid')){
    const count=g.querySelectorAll(':scope > .lc-history-card').length;if(count)g.style.setProperty('--lc-resource-cols',Math.min(count,4));
  }
  // Consistent, searchable dated cards without changing any organizer information.
  const intro=main.querySelector('.town-local-content')||main.querySelector('#upcoming-events');
  if(intro&&cards.length){
    const note=make('div','lc-event-notice','Check the organizer’s website for registration, tickets and schedule changes. Images are organizer artwork, credited photography or labeled theme illustrations.');
    const filter=make('form','lc-event-filter');filter.setAttribute('role','search');
    const input=make('input','');input.type='search';input.placeholder='Event, month or place';input.setAttribute('aria-label','Search local events');
    const reset=make('button','','Clear');reset.type='reset';filter.append(input,reset);
    const count=make('p','lc-event-count');count.setAttribute('role','status');
    const empty=make('p','lc-event-no-results','No upcoming events match your search.');empty.hidden=true;
    intro.before(note,filter,count,empty);
    const update=()=>{let n=0;const q=normalize(input.value);for(const card of cards){const d=card.dataset.townUntil||card.dataset.eventUntil||'';card.hidden=(!!d&&d<today())||(!normalize(card.textContent).includes(q));if(!card.hidden)n++;}count.textContent=n+' '+(n===1?'event':'events');empty.hidden=n>0;};
    filter.addEventListener('submit',e=>e.preventDefault());filter.addEventListener('reset',e=>{e.preventDefault();input.value='';update();input.focus();});input.addEventListener('input',update);window.addEventListener('pageshow',update);document.addEventListener('visibilitychange',()=>{if(!document.hidden)update();});setInterval(update,60000);update();
  }
})();