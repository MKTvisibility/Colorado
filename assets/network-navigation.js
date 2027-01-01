
// Standard business profile layout — 5280 Staffing Solutions (2026-12-28).
(function networkBusinessProfileLayout(){
  'use strict';
  function init(){
    const main=document.querySelector('main[data-ll-profile],main.co.profile,main.wrap.profile');
    if(!main||main.dataset.profileLayout==='5280'||main.matches('[data-custom-profile]')||main.querySelector('.motp-flow,.custom-profile,.branded-profile,.author-book,.book-mockup'))return;
    const direct=(node,selector)=>node&&Array.from(node.children).find(el=>el.matches(selector));
    const make=(cls)=>{const el=document.createElement('div');el.className=cls;return el;};
    const isLogo=(el)=>{const im=el.matches('img')?el:el.querySelector('img');return !!im&&(im.matches('.logo,.tsw-logo,.community-logo')||/\blogo\b/i.test(im.alt)||/[-_]logo\./i.test(im.getAttribute('src')||''));};
    function logoTo(el,target){
      if(!el)return;
      const next=el.nextElementSibling;
      el.classList.add('network-profile-logo');target.prepend(el);
      if(next&&next.matches('.credit,.image-credit')&&/^\s*logo\b/i.test(next.textContent)){el.after(next);next.classList.add('network-logo-credit');}
    }
    function photoTo(el,target){
      if(!el)return;
      const next=el.nextElementSibling;
      el.classList.add('network-profile-photo');target.append(el);
      if(next&&next.matches('.credit,.image-credit')&&/^\s*(photo|image)\b/i.test(next.textContent))target.append(next);
      const img=el.matches('img')?el:el.querySelector('img');
      if(img){
        const hide=()=>{el.hidden=true;};
        img.addEventListener('error',hide,{once:true});
        if(img.complete&&!img.naturalWidth&&img.getAttribute('src'))hide();
      }
    }
    const removeJump=(intro,story)=>{if(story&&intro)intro.querySelectorAll('a[href="#story"]').forEach(a=>{if(/^\s*read (their |the )?story/i.test(a.textContent))a.remove();});};
    const frame=make('network-profile-v2'),left=make('network-profile-copy'),right=make('network-profile-rail');
    frame.append(left,right);
    if(main.hasAttribute('data-ll-profile')){
      const old=direct(main,'.business-profile'),identity=direct(main,'.identity'),intro=direct(main,'.intro');
      if(!old||!identity||old.classList.contains('profile-story-first'))return;
      const details=direct(old,'.profile-details'),story=direct(old,'.story');
      if(!details||!identity.querySelector('h1'))return;
      // Keep the original wrapper, related cards, galleries, events, and dialog handlers.
      old.classList.add('network-profile-v2');
      left.classList.add('profile-content');details.classList.add('network-profile-rail');
      old.prepend(left);left.append(identity);
      if(intro)left.append(intro);
      if(story)story.classList.add('network-profile-full-story');
      removeJump(intro,story);
      Array.from(old.children).filter(el=>el!==left&&el!==details&&el!==story).forEach(el=>{
        if(el.matches('figure')&&isLogo(el)){
          if(!identity.querySelector('img'))logoTo(el,identity);
          else left.append(el);
        }else if(el.matches('figure')){el.classList.add('network-profile-photo');details.prepend(el);}
        else left.append(el);
      });
      if(story)old.append(story);
    }else if(main.matches('.co.profile')){
      const intro=direct(main,'.tsw-intro'),copy=intro&&direct(intro,'.profile-copy'),details=direct(main,'.tsw-details');
      if(!intro||!copy||!copy.querySelector('h1')||!details||intro.querySelector('video,iframe'))return;
      const stories=Array.from(main.children).filter(el=>el.matches('.tsw-story'));
      intro.before(frame);left.append(intro);
      const introMedia=Array.from(intro.children).filter(el=>el!==copy&&el.matches('img,figure,.profile-media'));
      const detailMedia=Array.from(details.children).filter(el=>el.matches('.profile-feature,.profile-media'));
      const logos=[...introMedia,...detailMedia,...details.querySelectorAll('img.community-logo,img.tsw-logo,img.logo')].filter(isLogo);
      // A real logo belongs above the title, never as a substitute for a photograph.
      if(logos.length)logoTo(logos[0],copy);
      [...introMedia,...detailMedia].filter(el=>el!==logos[0]).forEach(el=>{if(isLogo(el)){logoTo(el,copy);}else photoTo(el,right);});
      // A story-only hero photograph is moved to the rail only when it is clearly a standalone figure.
      if(!right.querySelector('.network-profile-photo')){
        const fig=stories.flatMap(story=>Array.from(story.children)).find(el=>el.matches('figure')&&el.querySelector('img')&&!isLogo(el));
        if(fig)photoTo(fig,right);
      }
      stories.forEach(story=>story.classList.add('network-profile-full-story'));
      if(stories.length)frame.after(...stories);
      removeJump(copy,stories[0]);
      // Keep descriptive business information below the introduction, not inside the contact rail.
      const contact=direct(details,'.tsw-contact,.profile-contact,.contact');
      if(contact){
        Array.from(details.children).filter(el=>{
          if(el===contact||!el.matches('div,section,article')||el.matches('.profile-media,.profile-feature,.tsw-actions,.profile-info'))return false;
          if(el.querySelector('img,video,iframe,form,address,a[href^="tel:"],a[href^="mailto:"]'))return false;
          const heading=direct(el,'h2,h3');
          return heading&&/^(what (to expect|you(?:’|')ll find|they offer|we offer)|services(?: offered)?|products(?: and services)?|specialties|amenities|about(?: the business)?)$/i.test(heading.textContent.trim().replace(/\s+/g,' '));
        }).forEach(el=>{el.classList.add('network-profile-description');copy.append(el);});
      }
      right.append(details);details.classList.add('network-profile-contact');
      const actions=direct(copy,'.tsw-actions');
      if(actions)details.append(actions);
    }else{
      const top=direct(main,'.profile-top'),story=direct(main,'article.article');
      const info=top&&direct(top,'aside.info'),copy=top&&Array.from(top.children).find(el=>el!==info&&el.querySelector('h1'));
      if(!top||!info||!copy||top.querySelector('video,iframe'))return;
      top.before(frame);left.append(top);top.classList.add('network-profile-top');
      const logo=Array.from(info.children).find(el=>el.matches('img,figure')&&isLogo(el));
      if(logo)logoTo(logo,copy);
      Array.from(copy.children).filter(el=>el!==logo&&el.matches('.profile-image,figure')).forEach(el=>{if(isLogo(el))logoTo(el,copy);else photoTo(el,right);});
      if(story){story.classList.add('network-profile-full-story');frame.after(story);}
      removeJump(copy,story);
      right.append(info);info.classList.add('network-profile-contact');
      const visit=direct(info,'a.button');if(visit)info.append(visit);
    }
    // Start the narrative beside the contact rail; allow later sections and galleries to span the page.
    // Keep the original nodes and links, including story attribution and anchors.
    if(main.matches('.co.profile')){
      const first=Array.from(main.children).find(el=>el.classList.contains('network-profile-full-story'));
      if(first&&first.firstElementChild?.matches('h2,h3')){
        const elements=Array.from(first.children);
        let count=1;
        while(count<elements.length){
          const el=elements[count];
          if(el.matches('h1,h2,h3,figure,video,iframe,form,.tsw-gallery-grid,.ranch-gallery')||(!el.matches('p,small,.community-sweep,.ranch-photo-block,.tsw-source,.basic-source,.wild-credit,.credit,.image-credit,ul,ol,blockquote')&&el.querySelector('img,video,iframe,form')))break;
          count++;
        }
        if(count>1){
          let lead=first;
          if(count===elements.length){first.classList.remove('network-profile-full-story');}
          else{
            lead=first.cloneNode(false);
            lead.classList.remove('network-profile-full-story');
            if(first.id){lead.id=first.id;first.removeAttribute('id');}
            for(const el of elements.slice(0,count))lead.append(el);
          }
          lead.classList.add('network-profile-story-lead');
          left.append(lead);
        }
      }
      const railLogo=left.querySelector('[data-profile-rail-logo]');
      if(railLogo){railLogo.classList.add('network-profile-rail-logo');right.prepend(railLogo);}
    }
    // Keep the first prose section immediately beneath the introduction, beside the rail.
    // Later sections, full-width media and galleries keep their original position.
    if(main.hasAttribute('data-ll-profile')||main.matches('.wrap.profile')){
      const container=main.querySelector('.network-profile-v2');
      const first=container&&Array.from(container.children).find(el=>el.classList.contains('network-profile-full-story'))||
        Array.from(main.children).find(el=>el.classList.contains('network-profile-full-story'));
      if(first&&first.firstElementChild?.matches('h2,h3')){
        const elements=Array.from(first.children);
        let count=1, paragraphs=0;
        while(count<elements.length){
          const el=elements[count];
          if(!el.matches('p,small,ul,ol,blockquote,.credit,.image-credit,.community-sweep')||el.querySelector('img,video,iframe,form'))break;
          if(el.matches('p,ul,ol,blockquote')&&++paragraphs>2)break;
          count++;
        }
        if(count>1){
          let section=first;
          if(count<elements.length){
            section=first.cloneNode(false);
            if(first.id){section.id=first.id;first.removeAttribute('id');}
            elements.slice(0,count).forEach(el=>section.append(el));
          }
          section.classList.remove('network-profile-full-story');
          section.classList.add('network-profile-story-lead');
          left.append(section);
        }
      }
    }
    main.dataset.profileLayout='5280';
    const style=document.createElement('style');style.id='network-profile-layout-5280';
    style.textContent=`
      main[data-profile-layout="5280"] .network-profile-v2{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,4fr);gap:clamp(18px,3vw,42px);align-items:start;margin:0 0 32px;overflow-wrap:anywhere}
      main[data-profile-layout="5280"] .network-profile-full-story{grid-column:1/-1;max-width:none!important;width:auto;margin:24px 0 30px;min-width:0}
      main[data-profile-layout="5280"] .network-profile-full-story :is(p,small,.credit,.tsw-source,.basic-source){max-width:none!important}
      main[data-profile-layout="5280"] .network-profile-v2>.network-profile-copy,main[data-profile-layout="5280"] .network-profile-v2>.network-profile-rail{min-width:0;width:auto;max-width:none;float:none;margin:0}
      main[data-profile-layout="5280"] .network-profile-v2 .identity{display:flex;flex-direction:column;align-items:flex-start;gap:10px}
      main[data-profile-layout="5280"] .network-profile-v2 .identity>img,main[data-profile-layout="5280"] .network-profile-logo,main[data-profile-layout="5280"] .network-profile-logo img{display:block;width:min(190px,100%);height:auto;max-height:72px;object-fit:contain;object-position:left center;margin:0 0 10px!important;padding:0!important;aspect-ratio:auto}
      main[data-profile-layout="5280"] .network-profile-logo[hidden],main[data-profile-layout="5280"] .network-profile-photo[hidden],main[data-profile-layout="5280"] .network-profile-photo:not(img):not(:has(img,video,iframe)),main[data-profile-layout="5280"] .network-profile-rail figure:not(:has(img,video,iframe)){display:none!important}
      main[data-profile-layout="5280"] .network-profile-logo figcaption,main[data-profile-layout="5280"] .network-logo-credit{font-size:.8rem;text-align:left;margin:0 0 10px}
      main[data-profile-layout="5280"] .network-profile-v2 .identity>div{width:100%;min-width:0}
      main[data-profile-layout="5280"] .network-profile-v2 .identity h1{margin-left:0}
      main[data-profile-layout="5280"] .network-profile-v2 .intro{padding:14px 0 10px}
      main[data-profile-layout="5280"] .network-profile-copy :is(.tsw-intro,.profile-top){display:block;padding:0;border:0;margin:0;max-width:none}
      main[data-profile-layout="5280"] .network-profile-copy :is(.tsw-intro,.profile-top) h1{font-size:clamp(2rem,4.15vw,3.65rem);margin:10px 0 16px;line-height:1.06}
      main[data-profile-layout="5280"] .network-profile-copy :is(.tsw-intro,.profile-top) :is(p,.summary,.profile-summary),main[data-profile-layout="5280"] .network-profile-copy :is(.story,.tsw-story,.article),main[data-profile-layout="5280"] .network-profile-copy :is(.story,.tsw-story,.article)>p{max-width:none;width:auto}
      main[data-profile-layout="5280"] .network-profile-copy :is(.story,.tsw-story,.article){margin:14px 0 0;padding:0;border:0}
      main[data-profile-layout="5280"] .network-profile-copy .tsw-story>figure{float:none;width:100%;margin:12px 0 18px}
      main[data-profile-layout="5280"] .network-profile-rail :is(.network-profile-photo,figure,.profile-image){display:block;width:100%;max-width:none;margin:0 0 18px;padding:0;border:0;background:none;aspect-ratio:auto}
      main[data-profile-layout="5280"] .network-profile-rail :is(figure,.profile-image,.network-profile-photo) img,main[data-profile-layout="5280"] .network-profile-rail img.network-profile-photo{display:block;width:100%;height:auto;max-width:100%;max-height:420px;margin:0;object-fit:contain;object-position:center;aspect-ratio:auto;border-radius:0}
      main[data-profile-layout="5280"] .network-profile-rail .credit{margin:-8px 0 18px}
      main[data-profile-layout="5280"] .network-profile-contact{display:block;box-sizing:border-box;background:#eaf7f8;border:0;border-top:4px solid #00a9bc;border-radius:0;margin:0;padding:clamp(18px,2vw,26px);width:100%;max-width:none}
      main[data-profile-layout="5280"] .network-profile-contact .tsw-contact{padding:16px 0 0;margin-top:16px;border:0;border-top:1px solid #c4dce0}
      main[data-profile-layout="5280"] .network-profile-contact.tsw-details{display:block!important}
      main[data-profile-layout="5280"] .network-profile-contact > :is(.tsw-contact,.profile-contact,.contact):first-child{padding:0;margin:0;border:0}
      main[data-profile-layout="5280"] .network-profile-copy .network-profile-description{margin:22px 0 0;padding:0;max-width:none;width:auto;min-width:0}
      main[data-profile-layout="5280"] .network-profile-copy .network-profile-description :is(h2,h3){margin:0 0 12px}
      main[data-profile-layout="5280"] .network-profile-copy .network-profile-description p{margin:0 0 12px;max-width:none!important}
      main[data-profile-layout="5280"] .network-profile-contact :is(h2,h3){font-size:clamp(1.25rem,2vw,1.65rem);margin:0 0 12px}
      main[data-profile-layout="5280"] .network-profile-contact .tsw-actions{display:flex;flex-direction:column;margin-top:18px;gap:8px}
      main[data-profile-layout="5280"] .network-profile-contact :is(.tsw-actions a,a.button){display:block;width:100%;box-sizing:border-box;text-align:center;background:#0b2233;color:white;border:1px solid #0b2233;border-radius:3px;padding:12px 14px;margin:8px 0 0;font-weight:bold;text-decoration:none}
      main[data-profile-layout="5280"] .network-profile-contact :is(.tsw-actions a,a.button):hover{background:#006975;border-color:#006975;color:white}
      main[data-profile-layout="5280"] .network-profile-copy>.network-profile-story-lead{margin:20px 0 0;max-width:none!important;width:auto;min-width:0;overflow-wrap:anywhere}
      main[data-profile-layout="5280"] .network-profile-story-lead :is(p,small,.tsw-source,.basic-source){max-width:none!important;width:auto}
      main[data-profile-layout="5280"] .network-profile-story-lead h2{font-size:clamp(1.5rem,2.4vw,2.2rem);line-height:1.2;margin:0 0 14px}
      main[data-profile-layout="5280"] .network-profile-story-lead .ranch-photo-block{margin:14px 0 18px}
      main[data-profile-layout="5280"] .network-profile-story-lead .ranch-photo-block img{aspect-ratio:1.75;object-fit:cover}
      main[data-profile-layout="5280"] .network-profile-rail-logo{width:100%;max-width:none!important;box-sizing:border-box;display:flex;justify-content:center!important;padding:8px 10px 6px!important;margin:0 0 12px!important}
      main[data-profile-layout="5280"] .network-profile-rail-logo img{width:min(100%,280px)!important;max-height:110px!important;object-fit:contain;margin:auto}
      main.co.profile[data-profile-layout="5280"] :is(.network-profile-copy,.network-profile-full-story,.network-profile-contact) :is(h1,h2)::after{content:""!important;display:block!important;width:clamp(76px,12vw,150px)!important;height:11px!important;background:#009bb4!important;border:0!important;border-radius:0!important;transform:none!important;clip-path:polygon(0 89%,15% 52%,30% 26%,45% 10%,55% 9%,70% 22%,85% 52%,100% 89%,100% 100%,85% 73%,70% 57%,55% 49%,45% 49%,30% 58%,15% 73%,0 100%)!important;margin:5px 0 10px!important}
      main.co.profile[data-profile-layout="5280"] :is(.network-profile-copy,.network-profile-full-story,.network-profile-contact) :is(h1,h2)+.community-sweep{display:none!important}
      @media(max-width:780px){
        main[data-profile-layout="5280"] .network-profile-v2{grid-template-columns:minmax(0,1fr);gap:22px}
        main[data-profile-layout="5280"] .network-profile-v2 .identity>img,main[data-profile-layout="5280"] .network-profile-logo,main[data-profile-layout="5280"] .network-profile-logo img{width:min(160px,100%);max-height:64px}
        main[data-profile-layout="5280"] .network-profile-copy :is(.tsw-intro,.profile-top) h1{font-size:clamp(1.8rem,7.8vw,2.6rem)}
      }
    `;
    document.head.append(style);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Shared community-network navigation. Keep this module identical across the four sites. */
(() => {
  if(window.__mktNetworkNavigationLoaded) return;
  window.__mktNetworkNavigationLoaded = true;
  const script = document.currentScript;
  if(!script?.src) return;
  const assetURL = new URL('network-navigation.css?v=20261226-all-towns',script.src);
  if(!document.querySelector('link[data-mkt-network-css]')){
    const link = document.createElement('link');
    link.rel='stylesheet'; link.href=assetURL.href; link.dataset.mktNetworkCss='true'; document.head.append(link);
  }
  const sites=[{"id":"colorado","label":"Loving Colorado · statewide hub","url":"https://lovingcolorado.org/"},{"id":"agate","label":"Loving Agate","url":"https://lovingcolorado.org/agate.html"},{"id":"aguilar","label":"Loving Aguilar","url":"https://lovingcolorado.org/aguilar.html"},{"id":"akron","label":"Loving Akron","url":"https://lovingcolorado.org/akron.html"},{"id":"alamosa","label":"Loving Alamosa","url":"https://lovingcolorado.org/alamosa.html"},{"id":"allenspark","label":"Loving Allenspark","url":"https://lovingcolorado.org/allenspark.html"},{"id":"alma","label":"Loving Alma","url":"https://lovingcolorado.org/alma.html"},{"id":"almont","label":"Loving Almont","url":"https://lovingcolorado.org/almont.html"},{"id":"antonito","label":"Loving Antonito","url":"https://lovingcolorado.org/antonito.html"},{"id":"arapahoe-basin","label":"Loving Arapahoe Basin","url":"https://lovingcolorado.org/arapahoe-basin.html"},{"id":"arriba","label":"Loving Arriba","url":"https://lovingcolorado.org/arriba.html"},{"id":"arvada","label":"Loving Arvada","url":"https://lovingcolorado.org/arvada.html"},{"id":"aspen","label":"Loving Aspen","url":"https://lovingcolorado.org/aspen.html"},{"id":"atwood","label":"Loving Atwood","url":"https://lovingcolorado.org/atwood.html"},{"id":"ault","label":"Loving Ault","url":"https://lovingcolorado.org/ault.html"},{"id":"aurora","label":"Loving Aurora","url":"https://lovingcolorado.org/aurora.html"},{"id":"avon","label":"Loving Avon","url":"https://lovingcolorado.org/avon.html"},{"id":"bailey","label":"Loving Bailey","url":"https://lovingcolorado.org/bailey.html"},{"id":"basalt","label":"Loving Basalt","url":"https://lovingcolorado.org/basalt.html"},{"id":"battlement-mesa","label":"Loving Battlement Mesa","url":"https://lovingcolorado.org/battlement-mesa.html"},{"id":"bayfield","label":"Loving Bayfield","url":"https://lovingcolorado.org/bayfield.html"},{"id":"beaver-creek","label":"Loving Beaver Creek","url":"https://lovingcolorado.org/beaver-creek.html"},{"id":"bellvue","label":"Loving Bellvue","url":"https://lovingcolorado.org/bellvue.html"},{"id":"bennett","label":"Loving Bennett","url":"https://lovingcolorado.org/bennett.html"},{"id":"berthoud","label":"Loving Berthoud","url":"https://lovingcolorado.org/berthoud.html"},{"id":"bethune","label":"Loving Bethune","url":"https://lovingcolorado.org/bethune.html"},{"id":"beulah","label":"Loving Beulah","url":"https://lovingcolorado.org/beulah.html"},{"id":"black-hawk","label":"Loving Black Hawk","url":"https://lovingcolorado.org/black-hawk.html"},{"id":"blanca","label":"Loving Blanca","url":"https://lovingcolorado.org/blanca.html"},{"id":"blue-river","label":"Loving Blue River","url":"https://lovingcolorado.org/blue-river.html"},{"id":"bonanza","label":"Loving Bonanza","url":"https://lovingcolorado.org/bonanza.html"},{"id":"bond","label":"Loving Bond","url":"https://lovingcolorado.org/bond.html"},{"id":"boone","label":"Loving Boone","url":"https://lovingcolorado.org/boone.html"},{"id":"boulder","label":"Loving Boulder","url":"https://lovingcolorado.org/boulder.html"},{"id":"bow-mar","label":"Loving Bow Mar","url":"https://lovingcolorado.org/bow-mar.html"},{"id":"branson","label":"Loving Branson","url":"https://lovingcolorado.org/branson.html"},{"id":"breckenridge","label":"Loving Breckenridge","url":"https://lovingcolorado.org/breckenridge.html"},{"id":"brighton","label":"Loving Brighton","url":"https://lovingcolorado.org/brighton.html"},{"id":"brookside","label":"Loving Brookside","url":"https://lovingcolorado.org/brookside.html"},{"id":"broomfield","label":"Loving Broomfield","url":"https://lovingcolorado.org/broomfield.html"},{"id":"brush","label":"Loving Brush","url":"https://lovingcolorado.org/brush.html"},{"id":"buena-vista","label":"Loving Buena Vista","url":"https://lovingcolorado.org/buena-vista.html"},{"id":"buford","label":"Loving Buford","url":"https://lovingcolorado.org/buford.html"},{"id":"burlington","label":"Loving Burlington","url":"https://lovingcolorado.org/burlington.html"},{"id":"byers","label":"Loving Byers","url":"https://lovingcolorado.org/byers.html"},{"id":"calhan","label":"Loving Calhan","url":"https://lovingcolorado.org/calhan.html"},{"id":"campo","label":"Loving Campo","url":"https://lovingcolorado.org/campo.html"},{"id":"canon-city","label":"Loving Cañon City","url":"https://lovingcolorado.org/canon-city.html"},{"id":"carbonate","label":"Loving Carbonate","url":"https://lovingcolorado.org/carbonate.html"},{"id":"carbondale","label":"Loving Carbondale","url":"https://lovingcolorado.org/carbondale.html"},{"id":"cascade","label":"Loving Cascade","url":"https://lovingcolorado.org/cascade.html"},{"id":"castle-pines","label":"Loving Castle Pines","url":"https://lovingcolorado.org/castle-pines.html"},{"id":"castle-rock","label":"Loving Castle Rock","url":"https://lovingcolorado.org/castle-rock.html"},{"id":"cedaredge","label":"Loving Cedaredge","url":"https://lovingcolorado.org/cedaredge.html"},{"id":"centennial","label":"Loving Centennial","url":"https://lovingcolorado.org/centennial.html"},{"id":"center","label":"Loving Center","url":"https://lovingcolorado.org/center.html"},{"id":"central-city","label":"Loving Central City","url":"https://lovingcolorado.org/central-city.html"},{"id":"cheraw","label":"Loving Cheraw","url":"https://lovingcolorado.org/cheraw.html"},{"id":"cherry-hills-village","label":"Loving Cherry Hills Village","url":"https://lovingcolorado.org/cherry-hills-village.html"},{"id":"cheyenne-wells","label":"Loving Cheyenne Wells","url":"https://lovingcolorado.org/cheyenne-wells.html"},{"id":"chimney-rock","label":"Loving Chimney Rock","url":"https://lovingcolorado.org/chimney-rock.html"},{"id":"chipita-park","label":"Loving Chipita Park","url":"https://lovingcolorado.org/chipita-park.html"},{"id":"chivington","label":"Loving Chivington","url":"https://lovingcolorado.org/chivington.html"},{"id":"clark","label":"Loving Clark","url":"https://lovingcolorado.org/clark.html"},{"id":"clifton","label":"Loving Clifton","url":"https://lovingcolorado.org/clifton.html"},{"id":"climax","label":"Loving Climax","url":"https://lovingcolorado.org/climax.html"},{"id":"coal-creek","label":"Loving Coal Creek","url":"https://lovingcolorado.org/coal-creek.html"},{"id":"coalmont","label":"Loving Coalmont","url":"https://lovingcolorado.org/coalmont.html"},{"id":"cokedale","label":"Loving Cokedale","url":"https://lovingcolorado.org/cokedale.html"},{"id":"collbran","label":"Loving Collbran","url":"https://lovingcolorado.org/collbran.html"},{"id":"colorado-city","label":"Loving Colorado City","url":"https://lovingcolorado.org/colorado-city.html"},{"id":"colorado-springs","label":"Loving Colorado Springs","url":"https://lovingcolorado.org/colorado-springs.html"},{"id":"columbine-valley","label":"Loving Columbine Valley","url":"https://lovingcolorado.org/columbine-valley.html"},{"id":"commerce-city","label":"Loving Commerce City","url":"https://lovingcolorado.org/commerce-city.html"},{"id":"conejos","label":"Loving Conejos","url":"https://lovingcolorado.org/conejos.html"},{"id":"conifer","label":"Loving Conifer","url":"https://lovingcolorado.org/conifer.html"},{"id":"copper-mountain","label":"Loving Copper Mountain","url":"https://lovingcolorado.org/copper-mountain.html"},{"id":"cortez","label":"Loving Cortez","url":"https://lovingcolorado.org/cortez.html"},{"id":"cotopaxi","label":"Loving Cotopaxi","url":"https://lovingcolorado.org/cotopaxi.html"},{"id":"cowdrey","label":"Loving Cowdrey","url":"https://lovingcolorado.org/cowdrey.html"},{"id":"craig","label":"Loving Craig","url":"https://lovingcolorado.org/craig.html"},{"id":"crawford","label":"Loving Crawford","url":"https://lovingcolorado.org/crawford.html"},{"id":"creede","label":"Loving Creede","url":"https://lovingcolorado.org/creede.html"},{"id":"crested-butte","label":"Loving Crested Butte","url":"https://lovingcolorado.org/crested-butte.html"},{"id":"crestone","label":"Loving Crestone","url":"https://lovingcolorado.org/crestone.html"},{"id":"cripple-creek","label":"Loving Cripple Creek","url":"https://lovingcolorado.org/cripple-creek.html"},{"id":"crook","label":"Loving Crook","url":"https://lovingcolorado.org/crook.html"},{"id":"crowley","label":"Loving Crowley","url":"https://lovingcolorado.org/crowley.html"},{"id":"cuchara","label":"Loving Cuchara","url":"https://lovingcolorado.org/cuchara.html"},{"id":"dacono","label":"Loving Dacono","url":"https://lovingcolorado.org/dacono.html"},{"id":"de-beque","label":"Loving DeBeque","url":"https://lovingcolorado.org/de-beque.html"},{"id":"deckers","label":"Loving Deckers","url":"https://lovingcolorado.org/deckers.html"},{"id":"deer-trail","label":"Loving Deer Trail","url":"https://lovingcolorado.org/deer-trail.html"},{"id":"del-norte","label":"Loving Del Norte","url":"https://lovingcolorado.org/del-norte.html"},{"id":"delta","label":"Loving Delta","url":"https://lovingcolorado.org/delta.html"},{"id":"denver","label":"Loving Denver","url":"https://lovingcolorado.org/denver/"},{"id":"dillon","label":"Loving Dillon","url":"https://lovingcolorado.org/dillon.html"},{"id":"dinosaur","label":"Loving Dinosaur","url":"https://lovingcolorado.org/dinosaur.html"},{"id":"divide","label":"Loving Divide","url":"https://lovingcolorado.org/divide.html"},{"id":"dolores","label":"Loving Dolores","url":"https://lovingcolorado.org/dolores.html"},{"id":"dove-creek","label":"Loving Dove Creek","url":"https://lovingcolorado.org/dove-creek.html"},{"id":"drake","label":"Loving Drake","url":"https://lovingcolorado.org/drake.html"},{"id":"dumont","label":"Loving Dumont","url":"https://lovingcolorado.org/dumont.html"},{"id":"durango","label":"Loving Durango","url":"https://lovingcolorado.org/durango.html"},{"id":"eads","label":"Loving Eads","url":"https://lovingcolorado.org/eads.html"},{"id":"eagle","label":"Loving Eagle","url":"https://lovingcolorado.org/eagle.html"},{"id":"eaton","label":"Loving Eaton","url":"https://lovingcolorado.org/eaton.html"},{"id":"eckert","label":"Loving Eckert","url":"https://lovingcolorado.org/eckert.html"},{"id":"eckley","label":"Loving Eckley","url":"https://lovingcolorado.org/eckley.html"},{"id":"edgewater","label":"Loving Edgewater","url":"https://lovingcolorado.org/edgewater.html"},{"id":"edwards","label":"Loving Edwards","url":"https://lovingcolorado.org/edwards.html"},{"id":"el-jebel","label":"Loving El Jebel","url":"https://lovingcolorado.org/el-jebel.html"},{"id":"elbert","label":"Loving Elbert","url":"https://lovingcolorado.org/elbert.html"},{"id":"eldorado-springs","label":"Loving Eldorado Springs","url":"https://lovingcolorado.org/eldorado-springs.html"},{"id":"elizabeth","label":"Loving Elizabeth","url":"https://lovingcolorado.org/elizabeth.html"},{"id":"empire","label":"Loving Empire","url":"https://lovingcolorado.org/empire.html"},{"id":"englewood","label":"Loving Englewood","url":"https://lovingcolorado.org/englewood.html"},{"id":"erie","label":"Loving Erie","url":"https://lovingcolorado.org/erie.html"},{"id":"estes","label":"Loving Estes Park","url":"https://lovingcolorado.org/estes-park/"},{"id":"evans","label":"Loving Evans","url":"https://lovingcolorado.org/evans.html"},{"id":"evergreen","label":"Loving Evergreen","url":"https://lovingcolorado.org/evergreen.html"},{"id":"fairplay","label":"Loving Fairplay","url":"https://lovingcolorado.org/fairplay.html"},{"id":"falcon","label":"Loving Falcon","url":"https://lovingcolorado.org/falcon.html"},{"id":"federal-heights","label":"Loving Federal Heights","url":"https://lovingcolorado.org/federal-heights.html"},{"id":"firestone","label":"Loving Firestone","url":"https://lovingcolorado.org/firestone.html"},{"id":"flagler","label":"Loving Flagler","url":"https://lovingcolorado.org/flagler.html"},{"id":"fleming","label":"Loving Fleming","url":"https://lovingcolorado.org/fleming.html"},{"id":"florence","label":"Loving Florence","url":"https://lovingcolorado.org/florence.html"},{"id":"florissant","label":"Loving Florissant","url":"https://lovingcolorado.org/florissant.html"},{"id":"fort-carson","label":"Loving Fort Carson","url":"https://lovingcolorado.org/fort-carson.html"},{"id":"fort-collins","label":"Loving Fort Collins","url":"https://lovingcolorado.org/fort-collins.html"},{"id":"fort-garland","label":"Loving Fort Garland","url":"https://lovingcolorado.org/fort-garland.html"},{"id":"fort-lupton","label":"Loving Fort Lupton","url":"https://lovingcolorado.org/fort-lupton.html"},{"id":"fort-morgan","label":"Loving Fort Morgan","url":"https://lovingcolorado.org/fort-morgan.html"},{"id":"fountain","label":"Loving Fountain","url":"https://lovingcolorado.org/fountain.html"},{"id":"fowler","label":"Loving Fowler","url":"https://lovingcolorado.org/fowler.html"},{"id":"foxfield","label":"Loving Foxfield","url":"https://lovingcolorado.org/foxfield.html"},{"id":"franktown","label":"Loving Franktown","url":"https://lovingcolorado.org/franktown.html"},{"id":"fraser","label":"Loving Fraser","url":"https://lovingcolorado.org/fraser.html"},{"id":"frederick","label":"Loving Frederick","url":"https://lovingcolorado.org/frederick.html"},{"id":"frisco","label":"Loving Frisco","url":"https://lovingcolorado.org/frisco.html"},{"id":"fruita","label":"Loving Fruita","url":"https://lovingcolorado.org/fruita.html"},{"id":"garden-city","label":"Loving Garden City","url":"https://lovingcolorado.org/garden-city.html"},{"id":"gateway","label":"Loving Gateway","url":"https://lovingcolorado.org/gateway.html"},{"id":"genoa","label":"Loving Genoa","url":"https://lovingcolorado.org/genoa.html"},{"id":"georgetown","label":"Loving Georgetown","url":"https://lovingcolorado.org/georgetown.html"},{"id":"gilcrest","label":"Loving Gilcrest","url":"https://lovingcolorado.org/gilcrest.html"},{"id":"glendale","label":"Loving Glendale","url":"https://lovingcolorado.org/glendale.html"},{"id":"glendevey","label":"Loving Glendevey","url":"https://lovingcolorado.org/glendevey.html"},{"id":"glenwood-springs","label":"Loving Glenwood Springs","url":"https://lovingcolorado.org/glenwood-springs.html"},{"id":"golden","label":"Loving Golden","url":"https://lovingcolorado.org/golden.html"},{"id":"gould","label":"Loving Gould","url":"https://lovingcolorado.org/gould.html"},{"id":"granada","label":"Loving Granada","url":"https://lovingcolorado.org/granada.html"},{"id":"granby","label":"Loving Granby","url":"https://lovingcolorado.org/granby.html"},{"id":"grand-junction","label":"Loving Grand Junction","url":"https://lovingcolorado.org/grand-junction.html"},{"id":"grand-lake","label":"Loving Grand Lake","url":"https://lovingcolorado.org/grand-lake.html"},{"id":"grant","label":"Loving Grant","url":"https://lovingcolorado.org/grant.html"},{"id":"greeley","label":"Loving Greeley","url":"https://lovingcolorado.org/greeley.html"},{"id":"green-mountain-falls","label":"Loving Green Mountain Falls","url":"https://lovingcolorado.org/green-mountain-falls.html"},{"id":"greenwood-village","label":"Loving Greenwood Village","url":"https://lovingcolorado.org/greenwood-village.html"},{"id":"grover","label":"Loving Grover","url":"https://lovingcolorado.org/grover.html"},{"id":"gunnison","label":"Loving Gunnison","url":"https://lovingcolorado.org/gunnison.html"},{"id":"gypsum","label":"Loving Gypsum","url":"https://lovingcolorado.org/gypsum.html"},{"id":"hartman","label":"Loving Hartman","url":"https://lovingcolorado.org/hartman.html"},{"id":"hasty","label":"Loving Hasty","url":"https://lovingcolorado.org/hasty.html"},{"id":"haswell","label":"Loving Haswell","url":"https://lovingcolorado.org/haswell.html"},{"id":"haxtun","label":"Loving Haxtun","url":"https://lovingcolorado.org/haxtun.html"},{"id":"hayden","label":"Loving Hayden","url":"https://lovingcolorado.org/hayden.html"},{"id":"heeney","label":"Loving Heeney","url":"https://lovingcolorado.org/heeney.html"},{"id":"hesperus","label":"Loving Hesperus","url":"https://lovingcolorado.org/hesperus.html"},{"id":"highlands-ranch","label":"Loving Highlands Ranch","url":"https://lovingcolorado.org/highlands-ranch.html"},{"id":"hillrose","label":"Loving Hillrose","url":"https://lovingcolorado.org/hillrose.html"},{"id":"holly","label":"Loving Holly","url":"https://lovingcolorado.org/holly.html"},{"id":"holyoke","label":"Loving Holyoke","url":"https://lovingcolorado.org/holyoke.html"},{"id":"hooper","label":"Loving Hooper","url":"https://lovingcolorado.org/hooper.html"},{"id":"hot-sulphur-springs","label":"Loving Hot Sulphur Springs","url":"https://lovingcolorado.org/hot-sulphur-springs.html"},{"id":"hotchkiss","label":"Loving Hotchkiss","url":"https://lovingcolorado.org/hotchkiss.html"},{"id":"howard","label":"Loving Howard","url":"https://lovingcolorado.org/howard.html"},{"id":"hudson","label":"Loving Hudson","url":"https://lovingcolorado.org/hudson.html"},{"id":"hugo","label":"Loving Hugo","url":"https://lovingcolorado.org/hugo.html"},{"id":"hygiene","label":"Loving Hygiene","url":"https://lovingcolorado.org/hygiene.html"},{"id":"idaho-springs","label":"Loving Idaho Springs","url":"https://lovingcolorado.org/idaho-springs.html"},{"id":"idalia","label":"Loving Idalia","url":"https://lovingcolorado.org/idalia.html"},{"id":"idledale","label":"Loving Idledale","url":"https://lovingcolorado.org/idledale.html"},{"id":"ignacio","label":"Loving Ignacio","url":"https://lovingcolorado.org/ignacio.html"},{"id":"iliff","label":"Loving Iliff","url":"https://lovingcolorado.org/iliff.html"},{"id":"jamestown","label":"Loving Jamestown","url":"https://lovingcolorado.org/jamestown.html"},{"id":"johnstown","label":"Loving Johnstown","url":"https://lovingcolorado.org/johnstown.html"},{"id":"julesburg","label":"Loving Julesburg","url":"https://lovingcolorado.org/julesburg.html"},{"id":"keenesburg","label":"Loving Keenesburg","url":"https://lovingcolorado.org/keenesburg.html"},{"id":"kersey","label":"Loving Kersey","url":"https://lovingcolorado.org/kersey.html"},{"id":"keystone","label":"Loving Keystone","url":"https://lovingcolorado.org/keystone.html"},{"id":"kim","label":"Loving Kim","url":"https://lovingcolorado.org/kim.html"},{"id":"kiowa","label":"Loving Kiowa","url":"https://lovingcolorado.org/kiowa.html"},{"id":"kit-carson","label":"Loving Kit Carson","url":"https://lovingcolorado.org/kit-carson.html"},{"id":"kittredge","label":"Loving Kittredge","url":"https://lovingcolorado.org/kittredge.html"},{"id":"kremmling","label":"Loving Kremmling","url":"https://lovingcolorado.org/kremmling.html"},{"id":"la-jara","label":"Loving La Jara","url":"https://lovingcolorado.org/la-jara.html"},{"id":"la-junta","label":"Loving La Junta","url":"https://lovingcolorado.org/la-junta.html"},{"id":"la-salle","label":"Loving La Salle","url":"https://lovingcolorado.org/la-salle.html"},{"id":"la-veta","label":"Loving La Veta","url":"https://lovingcolorado.org/la-veta.html"},{"id":"lafayette","label":"Loving Lafayette","url":"https://lovingcolorado.org/lafayette.html"},{"id":"lake-city","label":"Loving Lake City","url":"https://lovingcolorado.org/lake-city.html"},{"id":"lake-george","label":"Loving Lake George","url":"https://lovingcolorado.org/lake-george.html"},{"id":"lakeside","label":"Loving Lakeside","url":"https://lovingcolorado.org/lakeside.html"},{"id":"lakewood","label":"Loving Lakewood","url":"https://lovingcolorado.org/lakewood.html"},{"id":"lamar","label":"Loving Lamar","url":"https://lovingcolorado.org/lamar.html"},{"id":"laporte","label":"Loving Laporte","url":"https://lovingcolorado.org/laporte.html"},{"id":"larkspur","label":"Loving Larkspur","url":"https://lovingcolorado.org/larkspur.html"},{"id":"las-animas","label":"Loving Las Animas","url":"https://lovingcolorado.org/las-animas.html"},{"id":"leadville","label":"Loving Leadville","url":"https://lovingcolorado.org/leadville.html"},{"id":"limon","label":"Loving Limon","url":"https://lovingcolorado.org/limon.html"},{"id":"littleton","label":"Loving Littleton","url":"https://lovingcolorado.org/littleton.html"},{"id":"livermore","label":"Loving Livermore","url":"https://lovingcolorado.org/livermore.html"},{"id":"lochbuie","label":"Loving Lochbuie","url":"https://lovingcolorado.org/lochbuie.html"},{"id":"log-lane-village","label":"Loving Log Lane Village","url":"https://lovingcolorado.org/log-lane-village.html"},{"id":"lone-tree","label":"Loving Lone Tree","url":"https://lovingcolorado.org/lone-tree.html"},{"id":"longmont","label":"Loving Longmont","url":"https://lovinglongmont.com/"},{"id":"louisville","label":"Loving Louisville","url":"https://lovingcolorado.org/louisville.html"},{"id":"loveland","label":"Loving Loveland","url":"https://lovingcolorado.org/loveland.html"},{"id":"lyons","label":"Loving Lyons","url":"https://lovingcolorado.org/lyons.html"},{"id":"manassa","label":"Loving Manassa","url":"https://lovingcolorado.org/manassa.html"},{"id":"mancos","label":"Loving Mancos","url":"https://lovingcolorado.org/mancos.html"},{"id":"manitou-springs","label":"Loving Manitou Springs","url":"https://lovingcolorado.org/manitou-springs.html"},{"id":"manzanola","label":"Loving Manzanola","url":"https://lovingcolorado.org/manzanola.html"},{"id":"marble","label":"Loving Marble","url":"https://lovingcolorado.org/marble.html"},{"id":"matheson","label":"Loving Matheson","url":"https://lovingcolorado.org/matheson.html"},{"id":"maybell","label":"Loving Maybell","url":"https://lovingcolorado.org/maybell.html"},{"id":"mccoy","label":"Loving McCoy","url":"https://lovingcolorado.org/mccoy.html"},{"id":"mead","label":"Loving Mead","url":"https://lovingcolorado.org/mead.html"},{"id":"meeker","label":"Loving Meeker","url":"https://lovingcolorado.org/meeker.html"},{"id":"merino","label":"Loving Merino","url":"https://lovingcolorado.org/merino.html"},{"id":"mesa","label":"Loving Mesa","url":"https://lovingcolorado.org/mesa.html"},{"id":"milliken","label":"Loving Milliken","url":"https://lovingcolorado.org/milliken.html"},{"id":"minturn","label":"Loving Minturn","url":"https://lovingcolorado.org/minturn.html"},{"id":"moffat","label":"Loving Moffat","url":"https://lovingcolorado.org/moffat.html"},{"id":"monarch","label":"Loving Monarch","url":"https://lovingcolorado.org/monarch.html"},{"id":"monte-vista","label":"Loving Monte Vista","url":"https://lovingcolorado.org/monte-vista.html"},{"id":"montezuma","label":"Loving Montezuma","url":"https://lovingcolorado.org/montezuma.html"},{"id":"montrose","label":"Loving Montrose","url":"https://lovingcolorado.org/montrose.html"},{"id":"monument","label":"Loving Monument","url":"https://lovingcolorado.org/monument.html"},{"id":"morrison","label":"Loving Morrison","url":"https://lovingcolorado.org/morrison.html"},{"id":"mosca","label":"Loving Mosca","url":"https://lovingcolorado.org/mosca.html"},{"id":"mount-crested-butte","label":"Loving Mount Crested Butte","url":"https://lovingcolorado.org/mount-crested-butte.html"},{"id":"mountain-view","label":"Loving Mountain View","url":"https://lovingcolorado.org/mountain-view.html"},{"id":"mountain-village","label":"Loving Mountain Village","url":"https://lovingcolorado.org/mountain-village.html"},{"id":"nathrop","label":"Loving Nathrop","url":"https://lovingcolorado.org/nathrop.html"},{"id":"naturita","label":"Loving Naturita","url":"https://lovingcolorado.org/naturita.html"},{"id":"nederland","label":"Loving Nederland","url":"https://lovingcolorado.org/nederland.html"},{"id":"new-castle","label":"Loving New Castle","url":"https://lovingcolorado.org/new-castle.html"},{"id":"niwot","label":"Loving Niwot","url":"https://lovingcolorado.org/niwot.html"},{"id":"northglenn","label":"Loving Northglenn","url":"https://lovingcolorado.org/northglenn.html"},{"id":"norwood","label":"Loving Norwood","url":"https://lovingcolorado.org/norwood.html"},{"id":"nucla","label":"Loving Nucla","url":"https://lovingcolorado.org/nucla.html"},{"id":"nunn","label":"Loving Nunn","url":"https://lovingcolorado.org/nunn.html"},{"id":"oak-creek","label":"Loving Oak Creek","url":"https://lovingcolorado.org/oak-creek.html"},{"id":"olathe","label":"Loving Olathe","url":"https://lovingcolorado.org/olathe.html"},{"id":"olney-springs","label":"Loving Olney Springs","url":"https://lovingcolorado.org/olney-springs.html"},{"id":"ophir","label":"Loving Ophir","url":"https://lovingcolorado.org/ophir.html"},{"id":"orchard-city","label":"Loving Orchard City","url":"https://lovingcolorado.org/orchard-city.html"},{"id":"ordway","label":"Loving Ordway","url":"https://lovingcolorado.org/ordway.html"},{"id":"otis","label":"Loving Otis","url":"https://lovingcolorado.org/otis.html"},{"id":"ouray","label":"Loving Ouray","url":"https://lovingcolorado.org/ouray.html"},{"id":"ovid","label":"Loving Ovid","url":"https://lovingcolorado.org/ovid.html"},{"id":"pagosa-springs","label":"Loving Pagosa Springs","url":"https://lovingcolorado.org/pagosa-springs.html"},{"id":"palisade","label":"Loving Palisade","url":"https://lovingcolorado.org/palisade.html"},{"id":"palmer-lake","label":"Loving Palmer Lake","url":"https://lovingcolorado.org/palmer-lake.html"},{"id":"paoli","label":"Loving Paoli","url":"https://lovingcolorado.org/paoli.html"},{"id":"paonia","label":"Loving Paonia","url":"https://lovingcolorado.org/paonia.html"},{"id":"parachute","label":"Loving Parachute","url":"https://lovingcolorado.org/parachute.html"},{"id":"parker","label":"Loving Parker","url":"https://lovingcolorado.org/parker.html"},{"id":"parshall","label":"Loving Parshall","url":"https://lovingcolorado.org/parshall.html"},{"id":"peetz","label":"Loving Peetz","url":"https://lovingcolorado.org/peetz.html"},{"id":"penrose","label":"Loving Penrose","url":"https://lovingcolorado.org/penrose.html"},{"id":"peyton","label":"Loving Peyton","url":"https://lovingcolorado.org/peyton.html"},{"id":"pierce","label":"Loving Pierce","url":"https://lovingcolorado.org/pierce.html"},{"id":"pine","label":"Loving Pine","url":"https://lovingcolorado.org/pine.html"},{"id":"pitkin","label":"Loving Pitkin","url":"https://lovingcolorado.org/pitkin.html"},{"id":"placerville","label":"Loving Placerville","url":"https://lovingcolorado.org/placerville.html"},{"id":"platteville","label":"Loving Platteville","url":"https://lovingcolorado.org/platteville.html"},{"id":"poncha-springs","label":"Loving Poncha Springs","url":"https://lovingcolorado.org/poncha-springs.html"},{"id":"powderhorn","label":"Loving Powderhorn","url":"https://lovingcolorado.org/powderhorn.html"},{"id":"pritchett","label":"Loving Pritchett","url":"https://lovingcolorado.org/pritchett.html"},{"id":"pueblo","label":"Loving Pueblo","url":"https://lovingcolorado.org/pueblo.html"},{"id":"pueblo-west","label":"Loving Pueblo West","url":"https://lovingcolorado.org/pueblo-west.html"},{"id":"ramah","label":"Loving Ramah","url":"https://lovingcolorado.org/ramah.html"},{"id":"rand","label":"Loving Rand","url":"https://lovingcolorado.org/rand.html"},{"id":"rangely","label":"Loving Rangely","url":"https://lovingcolorado.org/rangely.html"},{"id":"raymer","label":"Loving Raymer","url":"https://lovingcolorado.org/raymer.html"},{"id":"red-cliff","label":"Loving Red Cliff","url":"https://lovingcolorado.org/red-cliff.html"},{"id":"red-feather-lakes","label":"Loving Red Feather Lakes","url":"https://lovingcolorado.org/red-feather-lakes.html"},{"id":"redstone","label":"Loving Redstone","url":"https://lovingcolorado.org/redstone.html"},{"id":"rico","label":"Loving Rico","url":"https://lovingcolorado.org/rico.html"},{"id":"ridgway","label":"Loving Ridgway","url":"https://lovingcolorado.org/ridgway.html"},{"id":"rifle","label":"Loving Rifle","url":"https://lovingcolorado.org/rifle.html"},{"id":"rio-blanco","label":"Loving Rio Blanco","url":"https://lovingcolorado.org/rio-blanco.html"},{"id":"rockvale","label":"Loving Rockvale","url":"https://lovingcolorado.org/rockvale.html"},{"id":"rocky-ford","label":"Loving Rocky Ford","url":"https://lovingcolorado.org/rocky-ford.html"},{"id":"romeo","label":"Loving Romeo","url":"https://lovingcolorado.org/romeo.html"},{"id":"rustic","label":"Loving Rustic","url":"https://lovingcolorado.org/rustic.html"},{"id":"rye","label":"Loving Rye","url":"https://lovingcolorado.org/rye.html"},{"id":"saguache","label":"Loving Saguache","url":"https://lovingcolorado.org/saguache.html"},{"id":"salida","label":"Loving Salida","url":"https://lovingcolorado.org/salida.html"},{"id":"san-luis","label":"Loving San Luis","url":"https://lovingcolorado.org/san-luis.html"},{"id":"sanford","label":"Loving Sanford","url":"https://lovingcolorado.org/sanford.html"},{"id":"sawpit","label":"Loving Sawpit","url":"https://lovingcolorado.org/sawpit.html"},{"id":"sedalia","label":"Loving Sedalia","url":"https://lovingcolorado.org/sedalia.html"},{"id":"sedgwick","label":"Loving Sedgwick","url":"https://lovingcolorado.org/sedgwick.html"},{"id":"seibert","label":"Loving Seibert","url":"https://lovingcolorado.org/seibert.html"},{"id":"severance","label":"Loving Severance","url":"https://lovingcolorado.org/severance.html"},{"id":"shawnee","label":"Loving Shawnee","url":"https://lovingcolorado.org/shawnee.html"},{"id":"sheridan","label":"Loving Sheridan","url":"https://lovingcolorado.org/sheridan.html"},{"id":"sheridan-lake","label":"Loving Sheridan Lake","url":"https://lovingcolorado.org/sheridan-lake.html"},{"id":"silt","label":"Loving Silt","url":"https://lovingcolorado.org/silt.html"},{"id":"silver-cliff","label":"Loving Silver Cliff","url":"https://lovingcolorado.org/silver-cliff.html"},{"id":"silver-plume","label":"Loving Silver Plume","url":"https://lovingcolorado.org/silver-plume.html"},{"id":"silverthorne","label":"Loving Silverthorne","url":"https://lovingcolorado.org/silverthorne.html"},{"id":"silverton","label":"Loving Silverton","url":"https://lovingcolorado.org/silverton.html"},{"id":"simla","label":"Loving Simla","url":"https://lovingcolorado.org/simla.html"},{"id":"slater","label":"Loving Slater","url":"https://lovingcolorado.org/slater.html"},{"id":"snowmass","label":"Loving Snowmass","url":"https://lovingcolorado.org/snowmass.html"},{"id":"snowmass-village","label":"Loving Snowmass Village","url":"https://lovingcolorado.org/snowmass-village.html"},{"id":"somerset","label":"Loving Somerset","url":"https://lovingcolorado.org/somerset.html"},{"id":"south-fork","label":"Loving South Fork","url":"https://lovingcolorado.org/south-fork.html"},{"id":"springfield","label":"Loving Springfield","url":"https://lovingcolorado.org/springfield.html"},{"id":"starkville","label":"Loving Starkville","url":"https://lovingcolorado.org/starkville.html"},{"id":"state-bridge","label":"Loving State Bridge","url":"https://lovingcolorado.org/state-bridge.html"},{"id":"steamboat-springs","label":"Loving Steamboat Springs","url":"https://lovingcolorado.org/steamboat-springs.html"},{"id":"sterling","label":"Loving Sterling","url":"https://lovingcolorado.org/sterling.html"},{"id":"strasburg","label":"Loving Strasburg","url":"https://lovingcolorado.org/strasburg.html"},{"id":"stratton","label":"Loving Stratton","url":"https://lovingcolorado.org/stratton.html"},{"id":"sugar-city","label":"Loving Sugar City","url":"https://lovingcolorado.org/sugar-city.html"},{"id":"superior","label":"Loving Superior","url":"https://lovingcolorado.org/superior.html"},{"id":"swink","label":"Loving Swink","url":"https://lovingcolorado.org/swink.html"},{"id":"tabernash","label":"Loving Tabernash","url":"https://lovingcolorado.org/tabernash.html"},{"id":"telluride","label":"Loving Telluride","url":"https://lovingcolorado.org/telluride.html"},{"id":"thornton","label":"Loving Thornton","url":"https://lovingcolorado.org/thornton.html"},{"id":"timnath","label":"Loving Timnath","url":"https://lovingcolorado.org/timnath.html"},{"id":"towaoc","label":"Loving Towaoc","url":"https://lovingcolorado.org/towaoc.html"},{"id":"towner","label":"Loving Towner","url":"https://lovingcolorado.org/towner.html"},{"id":"trinidad","label":"Loving Trinidad","url":"https://lovingcolorado.org/trinidad.html"},{"id":"twin-lakes","label":"Loving Twin Lakes","url":"https://lovingcolorado.org/twin-lakes.html"},{"id":"two-buttes","label":"Loving Two Buttes","url":"https://lovingcolorado.org/two-buttes.html"},{"id":"uravan","label":"Loving Uravan","url":"https://lovingcolorado.org/uravan.html"},{"id":"vail","label":"Loving Vail","url":"https://lovingcolorado.org/vail.html"},{"id":"vallecito-lake","label":"Loving Vallecito Lake","url":"https://lovingcolorado.org/vallecito-lake.html"},{"id":"victor","label":"Loving Victor","url":"https://lovingcolorado.org/victor.html"},{"id":"vilas","label":"Loving Vilas","url":"https://lovingcolorado.org/vilas.html"},{"id":"villa-grove","label":"Loving Villa Grove","url":"https://lovingcolorado.org/villa-grove.html"},{"id":"vona","label":"Loving Vona","url":"https://lovingcolorado.org/vona.html"},{"id":"walden","label":"Loving Walden","url":"https://lovingcolorado.org/walden.html"},{"id":"walsenburg","label":"Loving Walsenburg","url":"https://lovingcolorado.org/walsenburg.html"},{"id":"walsh","label":"Loving Walsh","url":"https://lovingcolorado.org/walsh.html"},{"id":"ward","label":"Loving Ward","url":"https://lovingcolorado.org/ward.html"},{"id":"watkins","label":"Loving Watkins","url":"https://lovingcolorado.org/watkins.html"},{"id":"wellington","label":"Loving Wellington","url":"https://lovingcolorado.org/wellington.html"},{"id":"westcliffe","label":"Loving Westcliffe","url":"https://lovingcolorado.org/westcliffe.html"},{"id":"westminster","label":"Loving Westminster","url":"https://lovingcolorado.org/westminster.html"},{"id":"weston","label":"Loving Weston","url":"https://lovingcolorado.org/weston.html"},{"id":"wheat-ridge","label":"Loving Wheat Ridge","url":"https://lovingcolorado.org/wheat-ridge.html"},{"id":"wiggins","label":"Loving Wiggins","url":"https://lovingcolorado.org/wiggins.html"},{"id":"wiley","label":"Loving Wiley","url":"https://lovingcolorado.org/wiley.html"},{"id":"williamsburg","label":"Loving Williamsburg","url":"https://lovingcolorado.org/williamsburg.html"},{"id":"windsor","label":"Loving Windsor","url":"https://lovingcolorado.org/windsor.html"},{"id":"winter-park","label":"Loving Winter Park","url":"https://lovingcolorado.org/winter-park.html"},{"id":"wolcott","label":"Loving Wolcott","url":"https://lovingcolorado.org/wolcott.html"},{"id":"woodland-park","label":"Loving Woodland Park","url":"https://lovingcolorado.org/woodland-park.html"},{"id":"wray","label":"Loving Wray","url":"https://lovingcolorado.org/wray.html"},{"id":"yampa","label":"Loving Yampa","url":"https://lovingcolorado.org/yampa.html"},{"id":"yuma","label":"Loving Yuma","url":"https://lovingcolorado.org/yuma.html"}];
  function addLink(parent,label,url,offsite,current){
    const a=document.createElement('a');a.href=url;a.textContent=label;
    if(offsite){a.target='_blank';a.rel='noopener noreferrer'}
    if(current)a.setAttribute('aria-current','true');
    parent.append(a);return a;
  }
  function init(){
    if(/\/(?:archive|archives|design-draft|backup)(?:\/|$)/i.test(location.pathname))return;
    const header=document.querySelector('header.lln-header');
    if(!header)return;
    const text=header.querySelector('.lln-wordmark,.wordmark')?.textContent?.toLowerCase()||'';
    const current=header.dataset.communityTown|| (text.includes('loving longmont')?'longmont':text.includes('loving estes park')?'estes':text.includes('loving denver')?'denver':(text.includes('mkt colorado')||text.includes('loving colorado'))?'colorado':null);
    if(!current)return;
    const root=new URL('../',script.src).href;
    let bar=header.querySelector('.mkt-network-bar');
    if(!bar){
      bar=document.createElement('div');bar.className='mkt-network-bar';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Colorado community network');
      const inner=document.createElement('div');inner.className='mkt-network-inner';bar.append(inner);
      const brand=addLink(inner,'MKT Visibility','https://mktvisibility.com/',true,false);brand.className='mkt-network-brand';
      const links=document.createElement('div');links.className='mkt-network-links';inner.append(links);
      addLink(links,'Explore Colorado',current==='colorado'?new URL('towns.html',root).href:'https://lovingcolorado.org/',current!=='colorado'&&!header.dataset.communityTown,false);
      const picker=document.createElement('details');picker.className='mkt-network-picker';
      const summary=document.createElement('summary');summary.textContent='Switch Town ▾';picker.append(summary);
      const panel=document.createElement('div');panel.className='mkt-network-menu';picker.append(panel);links.append(picker);
      
      header.prepend(bar);
    }
    // Compact MKT Visibility wordmark for the shared Loving Colorado top bar.
    const networkBrand=bar.querySelector('.mkt-network-brand');
    if(networkBrand){
      const wordmark=document.createElement('span');wordmark.className='mkt-network-brand-wordmark';
      wordmark.append(document.createTextNode('MKT '));
      const green=document.createElement('span');green.className='mkt-network-brand-visibility';green.textContent='VISIBILITY';wordmark.append(green);
      const tagline=document.createElement('span');tagline.className='mkt-network-brand-tagline';tagline.textContent='We Keep Your Business Visible.';
      networkBrand.replaceChildren(wordmark,tagline);
      networkBrand.href='https://mktvisibility.com/';
      networkBrand.target='_blank';networkBrand.rel='noopener noreferrer';
      networkBrand.setAttribute('aria-label','MKT Visibility — We Keep Your Business Visible. Opens in a new tab.');
      if(!document.getElementById('mkt-network-wordmark-style')){
        const brandStyle=document.createElement('style');brandStyle.id='mkt-network-wordmark-style';
        brandStyle.textContent=`
          .lln-header .mkt-network-bar .mkt-network-brand{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;line-height:1.1;min-width:0;letter-spacing:0;white-space:normal;padding:2px 0}
          .lln-header .mkt-network-bar .mkt-network-brand-wordmark{display:block;color:#fff;font:800 clamp(16px,1.5vw,22px)/1.05 Arial,Helvetica,sans-serif;letter-spacing:-.025em;white-space:nowrap}
          .lln-header .mkt-network-bar .mkt-network-brand-visibility{color:#7ec34b}
          .lln-header .mkt-network-bar .mkt-network-brand-tagline{color:#fff;font:400 12px/1.3 Arial,Helvetica,sans-serif;letter-spacing:0;white-space:normal}
          .lln-header .mkt-network-bar .mkt-network-brand:hover{text-decoration:none}
          .lln-header .mkt-network-bar .mkt-network-brand:hover .mkt-network-brand-wordmark{text-decoration:underline;text-underline-offset:3px}
          .mkt-network-bar .mkt-network-links{flex-shrink:0}
          @media(max-width:540px){.lln-header .mkt-network-bar .mkt-network-brand-wordmark{font-size:clamp(11px,3.2vw,16px)}.lln-header .mkt-network-bar .mkt-network-brand-tagline{font-size:10px;max-width:155px;line-height:1.2}}
          @media(max-width:370px){.lln-header .mkt-network-bar .mkt-network-brand-wordmark{font-size:11px}.lln-header .mkt-network-bar .mkt-network-brand-tagline{font-size:9px;max-width:106px}}
        `;
        document.head.append(brandStyle);
      }
    }
    // Repeat the approved wordmark in the Creative Partners footer.
    const footerPartner=document.querySelector('.ll-bottom .co-partners a[href="https://mktvisibility.com/"],.ll-bottom .co-partners a[href="https://mktvisibility.com"],.ll-bottom .partners.partners-text a[href="https://mktvisibility.com/"],.ll-bottom .partners.partners-text a[href="https://mktvisibility.com"]');
    if(footerPartner){
      footerPartner.classList.add('mkt-footer-brand');
      const mark=document.createElement('strong');mark.className='mkt-footer-wordmark';mark.append(document.createTextNode('MKT '));
      const visibility=document.createElement('span');visibility.className='mkt-footer-visibility';visibility.textContent='VISIBILITY';mark.append(visibility);
      const tagline=document.createElement('span');tagline.className='mkt-footer-tagline';tagline.textContent='We Keep Your Business Visible.';
      footerPartner.replaceChildren(mark,tagline);
      footerPartner.href='https://mktvisibility.com/';footerPartner.target='_blank';footerPartner.rel='noopener noreferrer';
      if(!document.getElementById('mkt-footer-wordmark-style')){
        const style=document.createElement('style');style.id='mkt-footer-wordmark-style';
        style.textContent=`
          .ll-bottom .co-partners a.mkt-footer-brand,.ll-bottom .partners.partners-text a.mkt-footer-brand{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px}
          .ll-bottom a.mkt-footer-brand .mkt-footer-wordmark{display:block;color:#fff;font:800 clamp(13px,1.3vw,19px)/1.1 Arial,Helvetica,sans-serif;letter-spacing:-.025em;white-space:nowrap}
          .ll-bottom a.mkt-footer-brand .mkt-footer-visibility{display:inline;color:#7ec34b;font:inherit;letter-spacing:inherit}
          .ll-bottom a.mkt-footer-brand .mkt-footer-tagline{display:block;color:#fff;font:400 12px/1.25 Arial,Helvetica,sans-serif;white-space:normal}
          @media(max-width:550px){.ll-bottom a.mkt-footer-brand .mkt-footer-wordmark{font-size:13px}.ll-bottom a.mkt-footer-brand .mkt-footer-tagline{font-size:11px}}
        `;
        document.head.append(style);
      }
    }
    // Upgrade older pre-rendered statewide links without altering intentional portfolio links.
    bar.querySelectorAll('a[href]').forEach(a => {
      const label=a.textContent.trim();
      if(label==='Explore Colorado'||/^(?:MKT|Loving) Colorado · statewide hub$/.test(label)){
        if(current!=='colorado'||label!=='Explore Colorado'){
          if(current==='colorado'&&label!=='Explore Colorado'){a.href=root}
          else {a.href='https://lovingcolorado.org/';if(new URL(a.href).origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}else{a.removeAttribute('target');a.removeAttribute('rel')}}
        }
        if(label==='MKT Colorado · statewide hub')a.textContent='Loving Colorado · statewide hub';
      }
    });
    // Main navigation of internal community guides is local. Statewide destinations remain in the network bar.
    if(header.dataset.communityTown){
      const mainNav=header.querySelector('.lln-main');
      if(mainNav){
        for(const a of mainNav.querySelectorAll(':scope > a[href]')){
          const href=a.getAttribute('href');
          if((href==='towns.html'&&a.textContent.trim()==='Colorado A–Z')||(href==='events.html'&&a.textContent.trim()==='Colorado Events'))a.remove();
          else if(a.textContent.trim()==='Businesses'&&href===header.dataset.communityTown+'-directory.html')a.textContent='Local Directory';
        }
      }
    }
    const picker=bar.querySelector('details');
    if(picker){
      const panel=picker.querySelector('.mkt-network-menu');
      if(panel){
        panel.replaceChildren();
        const search=document.createElement('input');search.type='search';search.placeholder='Find a town…';search.setAttribute('aria-label','Find a town');search.className='mkt-town-search';
        const list=document.createElement('div');list.className='mkt-town-list';
        panel.append(search,list);
        const entries=sites.map(site=>{const url=site.url;const a=addLink(list,site.label,url,new URL(url).origin!==location.origin,site.id===current);return {a,site}});
        const no=document.createElement('p');no.className='mkt-town-empty';no.textContent='No matching towns';no.hidden=true;list.append(no);
        const filter=()=>{const q=search.value.trim().toLowerCase();let matches=0;entries.forEach(({a,site})=>{const visible=!q||site.label.toLowerCase().includes(q);a.hidden=!visible;if(visible)matches++});no.hidden=matches>0;list.scrollTop=0};
        search.addEventListener('input',filter);
        picker.addEventListener('toggle',()=>{if(picker.open){search.value='';filter();search.focus()}});
      }
      document.addEventListener('click',e=>{if(picker.open&&!picker.contains(e.target))picker.open=false});
      document.addEventListener('keydown',e=>{if(e.key==='Escape'&&picker.open){picker.open=false;picker.querySelector('summary').focus()}});
    }
    if(current==='longmont'){
      const partners=document.querySelector('.ll-bottom .partners.partners-text');
      if(partners&&!partners.querySelector('a[href*="mtn.customs.co"]')){
        const partner=document.createElement('a');partner.className='mkt-network-mtn';partner.href='https://www.facebook.com/mtn.customs.co';partner.target='_blank';partner.rel='noopener noreferrer';partner.innerHTML='<span class="partner-name">MTN Customs</span><span class="partner-description">Auto Detailing &amp; Customization</span>';partners.append(partner);
      }
      const banner=document.querySelector('.ll-live-banner'),img=banner?.querySelector('img');
      if(banner&&img){
        const copy=document.createElement('div');copy.className='mkt-mast-copy';
        copy.innerHTML='<a class="mkt-mast-brand" href="https://mktvisibility.com/" target="_blank" rel="noopener noreferrer" aria-label="MKT Visibility (opens in a new tab)">MKT<span>Visibility</span></a><div class="mkt-mast-tagline"><span>Discover the People</span><span>Behind the Places</span></div>';
        const visual=document.createElement('div');visual.className='mkt-mast-visual';img.sizes='(max-width:800px) 100vw, 61vw';visual.append(img);
        banner.className='mkt-network-community-mast';banner.setAttribute('aria-label','Discover the people behind the places — Longmont community parade');banner.replaceChildren(copy,visual);
      }
    }
    if(current==='colorado'){
      const banner=document.querySelector('.mkt-makers-header');
      const photos=banner?.querySelector('svg.mkt-makers-photos');
      if(banner&&photos){
        const copy=document.createElement('div');copy.className='mkt-mast-copy';
        copy.innerHTML='<a class="mkt-mast-brand" href="index.html" aria-label="Loving Colorado"></a><div class="mkt-mast-tagline"><span>Discover the People</span><span>Behind the Places</span></div>';
        const visual=document.createElement('div');visual.className='mkt-mast-visual';
        const strip=photos.cloneNode(true);strip.removeAttribute('class');strip.setAttribute('preserveAspectRatio','xMidYMid slice');visual.append(strip);
        banner.className='mkt-network-community-mast';banner.removeAttribute('role');banner.setAttribute('aria-label','Loving Colorado — Discover the People Behind the Places');banner.replaceChildren(copy,visual);
      }
    }
    // Use the approved Colorado Communities wordmark on each network masthead.
    document.querySelectorAll('.mkt-mast-brand,.community-mast-brand').forEach(brand=>{
      brand.classList.add('colorado-communities-brand');
      brand.href=(current==='colorado'||header.dataset.communityTown)?root:'https://lovingcolorado.org/';
      if(new URL(brand.href).origin===location.origin){brand.removeAttribute('target');brand.removeAttribute('rel')}
      else{brand.target='_blank';brand.rel='noopener noreferrer'}
      brand.setAttribute('aria-label',current==='colorado'||header.dataset.communityTown?'LovingColorado.org home':'Visit LovingColorado.org (opens in a new tab)');
      const logo=document.createElement('img');logo.src=new URL('loving-colorado-logo.webp?v=20261228',script.src).href;logo.alt='LovingColorado.org';logo.width=820;logo.height=344;brand.replaceChildren(logo);
    });

  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Loving Colorado / Loving Longmont: four illustrative industry photographs. */
/* Approved banner loader — no banner sections are synthesized. */
;(function lcSupportLocalLoader(){
 const source=document.currentScript?.src;if(!source)return;
 function init(){
  if(window.__lcSupportLocalLoader||document.body?.dataset.lcCustomMasthead==='true'||document.querySelector('.skunk-concert-hero,.motp-showcase,.book-hero,.ms-book-hero'))return;
  if(/\/(?:archive|archives|design-draft|backup|backups|upgrade|upgrade-previews|preview|previews)(?:\/|$)/i.test(location.pathname))return;
  const mast=document.querySelector('.mkt-network-community-mast,.community-mast,.ll-live-banner,.mkt-makers-header');
  if(!mast||mast.hidden||mast.getAttribute('aria-hidden')==='true'||!Array.from(mast.querySelectorAll('img,svg image')).some(node=>!node.closest('.mkt-mast-brand,.community-mast-brand,.colorado-communities-brand')))return;
  window.__lcSupportLocalLoader=true;
  const script=document.createElement('script');script.src=new URL('headers/lc-support-local.js?v=20261231-bold-editorial-sweep',source).href;document.head.append(script);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Editorial community navigation — approved 2026-12-30.
 * Reuses the existing links, search form, picker, and menu handlers.
 * Scope is community headers only; mastheads, profile scenes and footer are untouched.
 */
(() => {
  function initEditorialNavigation(){
    if(/\/(?:archive|archives|design-draft|backup)(?:\/|$)/i.test(location.pathname))return;
    const header=document.querySelector('header.lln-header');
    if(!header||header.hasAttribute('data-lc-editorial'))return;
    const row=header.querySelector('.lln-brandrow,.brandrow');
    const town=row?.querySelector('.lln-brand,.wordmark');
    const search=row?.querySelector('form.lln-search,form.search');
    const utility=row?.querySelector('.lln-utility,.utility');
    const bar=header.querySelector('.mkt-network-bar');
    const brand=bar?.querySelector('.mkt-network-brand');
    const nav=header.querySelector('.lln-main,.nav-band .nav');
    const toggle=header.querySelector('.lln-toggle,.nav-band button.menu');
    if(!row||!town||!bar||!brand||!nav)return;
    const brandGroup=document.createElement('div');brandGroup.className='lc-editorial-brand';
    const tools=document.createElement('div');tools.className='lc-editorial-tools';
    row.insertBefore(brandGroup,town);brandGroup.append(brand,town);
    // Community wordmark only — leave business profile status stars unchanged.
    town.querySelectorAll('.lln-heart,.heart').forEach(mark=>{mark.textContent='♥';mark.setAttribute('aria-hidden','true');});
    brandGroup.querySelector('.mkt-network-brand-tagline')?.setAttribute('hidden','');
    if(search){
      search.classList.add('lc-editorial-search');
      const input=search.querySelector('input[name="q"]');
      if(input){input.placeholder='Search All Towns';input.setAttribute('aria-label','Search All Towns');}
      const label=search.querySelector('label');if(label)label.textContent='Search All Towns';
    }
    if(utility){utility.classList.add('lc-editorial-utility');tools.append(utility);}
    tools.append(bar);row.append(tools);
    if(toggle){
      toggle.classList.add('lc-editorial-toggle');row.append(toggle);
      toggle.textContent='☰ Menu';
    }
    row.classList.add('lc-editorial-row');nav.classList.add('lc-editorial-primary');
    header.setAttribute('data-lc-editorial','');
    const css=document.createElement('style');css.id='lc-editorial-nav-style';
    css.textContent=`
    header.lln-header[data-lc-editorial]{--editorial-ink:#132f41;--editorial-paper:#fffdf8;--editorial-line:#dfe1dd;--editorial-nav:#f1f6f6;--editorial-accent:#1e4b57;--lln-mobile-header-space:182px;background:var(--editorial-paper)!important;color:var(--editorial-ink)!important;border-bottom:1px solid var(--editorial-line)!important;box-shadow:0 3px 12px #132f4114!important;padding:0!important;overflow:visible!important;z-index:1000}
    header.lln-header[data-lc-editorial] .lc-editorial-row{display:grid!important;grid-template-columns:minmax(0,auto) minmax(140px,300px) minmax(0,auto);align-items:center;justify-content:space-between;gap:clamp(10px,1.4vw,22px)!important;width:min(1328px,calc(100% - 40px))!important;max-width:none!important;margin:0 auto!important;padding:9px 0!important;min-height:69px;background:transparent!important;overflow:visible!important}
    header.lln-header[data-lc-editorial] .lc-editorial-brand{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;min-width:0}
    header.lln-header[data-lc-editorial] .lc-editorial-brand .mkt-network-brand{display:block!important;color:var(--editorial-ink)!important;text-decoration:none!important;font:800 10px/1.2 Arial,Helvetica,sans-serif!important;letter-spacing:.12em!important;padding:0!important;margin:0!important;white-space:nowrap}
    header.lln-header[data-lc-editorial] .mkt-network-brand-wordmark{font:inherit!important;letter-spacing:inherit!important;color:inherit!important}
    header.lln-header[data-lc-editorial] .mkt-network-brand-visibility{color:#507a37!important;font:inherit!important}
    header.lln-header[data-lc-editorial] .mkt-network-brand-tagline{display:none!important}
    header.lln-header[data-lc-editorial] .lc-editorial-brand :is(.lln-brand,.lln-wordmark,.wordmark){font:700 clamp(25px,2.65vw,38px)/1.06 Georgia,'Times New Roman',serif!important;letter-spacing:-.025em!important;color:var(--editorial-ink)!important;white-space:normal!important;text-decoration:none!important;max-width:100%;margin:0!important;padding:0!important}
    header.lln-header[data-lc-editorial] .lc-editorial-brand :is(.lln-heart,.heart){color:#c8101e!important;margin-left:5px;font-size:.78em}
    header.lln-header[data-lc-editorial] .lc-editorial-search{display:flex!important;position:relative!important;width:100%!important;min-width:0!important;max-width:300px!important;border:1px solid #bcc8cc!important;border-radius:22px!important;background:#fff!important;box-shadow:none!important;margin:0!important;padding:0!important;overflow:visible!important;align-items:stretch;order:0!important}
    header.lln-header[data-lc-editorial] .lc-editorial-search input{flex:1;width:0!important;min-width:0!important;max-width:none!important;border:0!important;background:transparent!important;border-radius:22px 0 0 22px!important;padding:9px 13px!important;margin:0!important;font:14px/1.3 Arial,Helvetica,sans-serif!important;color:var(--editorial-ink)!important;box-shadow:none!important}
    header.lln-header[data-lc-editorial] .lc-editorial-search button{flex-shrink:0;min-height:38px!important;min-width:0!important;padding:8px 13px!important;border:0!important;border-left:1px solid var(--editorial-line)!important;border-radius:0 22px 22px 0!important;background:#edf3f3!important;color:var(--editorial-ink)!important;font:700 13px/1.25 Arial,Helvetica,sans-serif!important;margin:0!important;cursor:pointer}
    header.lln-header[data-lc-editorial] .lc-editorial-tools{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px 14px;min-width:0}
    header.lln-header[data-lc-editorial] .lc-editorial-utility{display:flex!important;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:10px!important;padding:0!important;margin:0!important;background:transparent!important;font:13px/1.3 Arial,Helvetica,sans-serif!important;white-space:nowrap}
    header.lln-header[data-lc-editorial] .lc-editorial-utility a{color:var(--editorial-ink)!important;text-decoration:none!important;font:inherit!important}
    header.lln-header[data-lc-editorial] .mkt-network-bar{width:auto!important;min-width:0;flex:0 0 auto;background:transparent!important;color:var(--editorial-ink)!important;padding:0!important;margin:0!important;z-index:30}
    header.lln-header[data-lc-editorial] .mkt-network-inner{width:auto!important;min-height:0!important;margin:0!important;padding:0!important;gap:0!important}
    header.lln-header[data-lc-editorial] .mkt-network-links{gap:8px!important;flex-wrap:wrap;justify-content:flex-end}
    header.lln-header[data-lc-editorial] .mkt-network-links>a,header.lln-header[data-lc-editorial] .mkt-network-picker summary{color:var(--editorial-ink)!important;background:transparent!important;border:1px solid #becbcb!important;border-radius:5px!important;padding:7px 10px!important;min-height:33px!important;font:700 12px/1.2 Arial,Helvetica,sans-serif!important;white-space:nowrap;cursor:pointer}
    header.lln-header[data-lc-editorial] .mkt-network-links>a:hover,header.lln-header[data-lc-editorial] .mkt-network-picker summary:hover{background:#e5eeee!important}
    header.lln-header[data-lc-editorial] .mkt-network-menu{right:0;left:auto;z-index:2000;background:#fff!important}
    header.lln-header[data-lc-editorial] :is(.nav-band,.lc-editorial-primary){background:var(--editorial-nav)!important;color:var(--editorial-ink)!important;border-color:var(--editorial-line)!important;box-shadow:none!important}
    header.lln-header[data-lc-editorial] .lc-editorial-primary{min-height:44px!important;padding:0 12px!important;margin:0 auto!important;align-items:center;justify-content:center!important;gap:0!important;border-top:1px solid var(--editorial-line)!important}
    header.lln-header[data-lc-editorial] .lc-editorial-primary>a,header.lln-header[data-lc-editorial] .lc-editorial-primary>details>summary{color:var(--editorial-ink)!important;background:transparent!important;padding:11px clamp(8px,1.05vw,16px)!important;font:700 clamp(13px,1.02vw,15px)/1.25 Arial,Helvetica,sans-serif!important;letter-spacing:0!important;text-transform:none!important;text-decoration:none!important;white-space:nowrap;min-height:0!important}
    header.lln-header[data-lc-editorial] .lc-editorial-primary>a:hover,header.lln-header[data-lc-editorial] .lc-editorial-primary>details>summary:hover,header.lln-header[data-lc-editorial] .lc-editorial-primary>a[aria-current=page]{background:#e0eaea!important;color:var(--editorial-accent)!important}
    header.lln-header[data-lc-editorial] .lc-editorial-primary>a:is(.lln-business-nav-link,.claim,.mkt-link){background:var(--editorial-accent)!important;color:white!important;border:1px solid var(--editorial-accent)!important;border-radius:5px!important;padding:9px 13px!important;margin:4px 6px!important}
    header.lln-header[data-lc-editorial] .lc-editorial-primary>a:is(.lln-business-nav-link,.claim,.mkt-link):hover{background:#153844!important}
    header.lln-header[data-lc-editorial] .lc-editorial-primary :is(.lln-panel,.te-folder-panel){background:white!important;color:var(--editorial-ink)!important;border-color:#d7e0df!important}
    header.lln-header[data-lc-editorial] .lc-editorial-primary :is(.lln-panel,.te-folder-panel) a{color:var(--editorial-ink)!important}
    header.lln-header[data-lc-editorial] .lc-editorial-toggle{display:none!important}
    @media(min-width:1181px){
      header.lln-header[data-lc-editorial] .lc-editorial-primary{display:flex!important;flex-wrap:nowrap!important;width:100%!important;max-width:none!important}
    }
    @media(max-width:1180px){
      header.lln-header[data-lc-editorial] .lc-editorial-row{grid-template-columns:minmax(0,1fr) auto!important;gap:9px 12px!important;width:calc(100% - 32px)!important;padding:10px 0!important;min-height:0!important}
      header.lln-header[data-lc-editorial] .lc-editorial-brand{grid-column:1;grid-row:1;gap:3px}
      header.lln-header[data-lc-editorial] .lc-editorial-brand :is(.lln-brand,.lln-wordmark,.wordmark){font-size:clamp(23px,4.1vw,30px)!important}
      header.lln-header[data-lc-editorial] .lc-editorial-search{grid-column:1/-1;grid-row:2;max-width:none!important}
      header.lln-header[data-lc-editorial] .lc-editorial-tools{grid-column:1/-1;grid-row:3;justify-content:space-between;gap:8px}
      header.lln-header[data-lc-editorial] .lc-editorial-toggle:not([hidden]){display:block!important;grid-column:2;grid-row:1;width:auto!important;min-height:44px!important;background:var(--editorial-nav)!important;color:var(--editorial-ink)!important;border:1px solid #c3d0d0!important;border-radius:5px!important;padding:8px 12px!important;margin:0!important;font:700 13px/1.2 Arial,Helvetica,sans-serif!important;cursor:pointer;white-space:nowrap}
      header.lln-header[data-lc-editorial] .lc-editorial-primary{display:none!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;min-height:0!important;width:100%!important;max-height:calc(100dvh - 208px)!important;overflow-y:auto!important;padding:0 16px 12px!important;overscroll-behavior:contain}
      header.lln-header[data-lc-editorial] .lc-editorial-primary:is(.lln-open,.open){display:flex!important}
      header.lln-header[data-lc-editorial] .lc-editorial-primary>a,header.lln-header[data-lc-editorial] .lc-editorial-primary>details>summary{display:block!important;padding:12px 8px!important;font-size:15px!important;white-space:normal!important}
      header.lln-header[data-lc-editorial] .lc-editorial-primary>a:is(.lln-business-nav-link,.claim,.mkt-link){margin:6px 0!important;text-align:center}
      header.lln-header[data-lc-editorial] .lc-editorial-primary :is(.lln-panel,.te-folder-panel){position:static!important;width:auto!important;min-width:0!important;max-width:100%!important;box-shadow:none!important}
      header.lln-header[data-lc-editorial] .nav-band{max-height:none!important;overflow:visible!important}
    }
    @media(max-width:560px){
      header.lln-header[data-lc-editorial] .lc-editorial-tools{justify-content:flex-end}
      header.lln-header[data-lc-editorial] .lc-editorial-utility{display:none!important}
      header.lln-header[data-lc-editorial]:has(.lc-editorial-primary:is(.lln-open,.open)) .lc-editorial-utility{display:flex!important;flex:1 0 100%;justify-content:flex-start;padding:3px 0!important;white-space:normal}
      header.lln-header[data-lc-editorial] .lc-editorial-row{width:calc(100% - 28px)!important}
      header.lln-header[data-lc-editorial] .lc-editorial-brand :is(.lln-brand,.lln-wordmark,.wordmark){font-size:clamp(21px,5.7vw,25px)!important}
      header.lln-header[data-lc-editorial] .lc-editorial-toggle:not([hidden]){padding:8px 9px!important}
      header.lln-header[data-lc-editorial] .lc-editorial-search input{font-size:16px!important}
      header.lln-header[data-lc-editorial] .lc-editorial-search button{min-height:44px!important}
      header.lln-header[data-lc-editorial] .lc-editorial-tools{width:100%;justify-content:stretch;gap:6px!important}
      header.lln-header[data-lc-editorial] .mkt-network-bar{width:100%!important}
      header.lln-header[data-lc-editorial] .mkt-network-links{width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px!important}
      header.lln-header[data-lc-editorial] .mkt-network-links>a,header.lln-header[data-lc-editorial] .mkt-network-picker summary{display:flex!important;align-items:center;justify-content:center;min-height:44px!important;width:100%;font-size:13px!important}
      header.lln-header[data-lc-editorial] .mkt-network-picker{min-width:0}
      header.lln-header[data-lc-editorial] .mkt-network-picker .mkt-network-menu{width:min(340px,calc(100vw - 28px));max-width:calc(100vw - 28px);right:0}
      header.lln-header[data-lc-editorial] .lc-editorial-primary>a,header.lln-header[data-lc-editorial] .lc-editorial-primary>details>summary{min-height:44px!important}
      header.lln-header[data-lc-editorial]:has(.lc-editorial-primary:is(.lln-open,.open)) .lc-editorial-utility a{display:inline-flex;min-height:38px;align-items:center;padding:2px 4px!important}

    }
    `;
    document.head.append(css);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initEditorialNavigation,{once:true});else initEditorialNavigation();
})();

/* Loving Colorado footer mission line — shared across the statewide website. */
(function lovingColoradoFooterMission(){
  'use strict';
  function init(){
    if(/\/(?:archive|archives|design-draft|backup)(?:\/|$)/i.test(location.pathname))return;
    const footer=document.querySelector('footer.ll-bottom');
    if(!footer)return;
    const copyright=Array.from(footer.children).find(el=>/^(?:©|Copyright\b)/i.test(el.textContent.trim()));
    if(copyright){
      copyright.classList.add('lc-footer-copyright');
      copyright.style.cssText+=';text-align:center!important;font-size:13px!important;line-height:1.5;margin:12px auto 0!important;width:100%;';
    }
    let mission=footer.querySelector('.lc-footer-mission');
    if(!mission){mission=document.createElement('p');mission.className='lc-footer-mission';}
    mission.textContent='When local businesses thrive, Colorado thrives.';
    mission.style.cssText='text-align:center!important;font-family:Georgia,serif!important;font-size:clamp(19px,2.3vw,27px)!important;font-weight:700!important;line-height:1.3!important;margin:12px auto 0!important;padding:0 12px 8px!important;width:100%;box-sizing:border-box;color:inherit;';
    footer.append(mission);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Unified Loving Colorado shop: keep product-specific Printify URLs intact. */
(function unifiedLovingColoradoShop(){
  'use strict';
  const url="https://loving-colorado-shop-preview.mskolyak.chatgpt.site/";
  function init(){
    if(/\/(?:archive|archives|design-draft|backup|backups|upgrade-previews|upgrade|preview|previews)(?:\/|$)/i.test(location.pathname))return;
    const rootShop=a=>{try{const u=new URL(a.href);return /^(mkt-colorado|loving-colorado|lovinglongmont)\.printify\.me$/i.test(u.hostname)&&u.pathname==='/'&&!u.search&&!u.hash;}catch{return false;}};
    const isShop=a=>a.href===url;
    const footer=document.querySelector('footer.ll-bottom,footer.footer');
    const header=document.querySelector('header.lln-header,header.ll-live-header,header');
    [header,footer].filter(Boolean).forEach(section=>{
      section.querySelectorAll('a[href]').forEach(a=>{if(rootShop(a)||isShop(a)){a.href=url;a.target='_blank';a.rel='noopener noreferrer';if(section===footer)a.textContent='Loving Colorado Shop';}});
    });
    if(footer && header && Array.from(header.querySelectorAll('a[href]')).some(isShop)&&!Array.from(footer.querySelectorAll('a[href]')).some(isShop)){
      const groups=Array.from(footer.querySelectorAll('.co-links>div,.footer-links>div,.foot-links>details'));
      const group=groups.find(g=>/^(shop|discover)/i.test((g.querySelector('strong,summary')?.textContent||'').trim()))||groups[0];
      if(group){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Loving Colorado Shop';group.append(a);}
    }
    if(/\/(?:site-map|sitemap)\.html$/i.test(location.pathname)){
      const main=document.querySelector('main');
      if(main){
        main.querySelectorAll('a[href]').forEach(a=>{if(rootShop(a)){a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Loving Colorado Shop';}});
        if(!Array.from(main.querySelectorAll('a[href]')).some(isShop)){
          const container=main.querySelector('.co-list,.ll-launch-links,ul');
          if(container){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Loving Colorado Shop';if(/^(UL|OL)$/.test(container.tagName)){const li=document.createElement('li');li.append(a);container.prepend(li);}else container.prepend(a);}
        }
      }
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Shared LovingColorado.org compact footer — reference-matched December 30, 2026. */
(function lovingColoradoSponsorFooter(){
  'use strict';
  function init(){
    if(/\/(?:archive|archives|design-draft|backup|backups|upgrade-previews|upgrade|preview|previews)(?:\/|$)/i.test(location.pathname))return;
    const old=document.querySelector('footer.ll-bottom,footer.footer');
    if(!old||old.hasAttribute('data-lc-sponsor-footer'))return;
    const nav=old.querySelector('.co-links,.foot-links,.footer-links');
    if(!nav)return;
    const items=Array.from(nav.querySelectorAll('a[href]'));
    const norm=s=>s.trim().replace(/\s+/g,' ');
    const get=(re)=>items.find(a=>re.test(norm(a.textContent)));
    const pageTitle=norm(nav.querySelector('summary,strong')?.textContent||'');
    const edition=/^Loving\s+.+/i.test(pageTitle)?pageTitle:'Loving Colorado';
    const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
    const link=(label,url,cls)=>{const a=el('a',cls,label);a.href=url;const u=new URL(a.href);if(u.protocol==='https:'&&!/^(?:www\.)?loving(?:colorado\.org|longmont\.com)$/i.test(u.hostname)){a.target='_blank';a.rel='noopener noreferrer';}return a;};
    const from=(label,re,fallback)=>link(label,get(re)?.href||fallback);
    const root='https://lovingcolorado.org/';
    const footer=el('footer','lc-sponsor-footer');footer.setAttribute('data-lc-sponsor-footer','');if(old.id)footer.id=old.id;
    const ribbon=el('div','lc-sf-ribbon'),ribbonInner=el('div','lc-sf-ribbon-inner'),intro=el('div','lc-sf-intro');
    intro.append(el('strong','','Support Colorado communities'),el('span','lc-sf-desc','Statewide & local sponsorship opportunities'));
    ribbonInner.append(intro,link('Become a sponsor',root+'contact.html','lc-sf-sponsor-btn'));ribbon.append(ribbonInner);
    const inner=el('div','lc-sf-inner'),split=el('div','lc-sf-split'),left=el('div','lc-sf-left'),right=el('div','lc-sf-right');
    const brand=link('LovingColorado.org',root,'lc-sf-brand');
    // The same approved flag-heart artwork is used in the statewide banner.
    const heart=el('img','lc-sf-heart');heart.src='/assets/colorado-flag-heart.svg?v=20261231';heart.alt='';heart.setAttribute('aria-hidden','true');heart.width=84;heart.height=80;
    brand.append(heart);
    const townLink=from(edition,/^Home$/,root);townLink.className='lc-sf-town';
    if(edition!=='Loving Colorado')townLink.append(document.createTextNode(' · A Loving Colorado community'));else townLink.textContent='Your statewide community network';
    const primary=el('nav','lc-sf-nav');primary.setAttribute('aria-label','Footer navigation');
    primary.append(link('Explore Colorado',root),from('Local Directory',/^(?:Browse All Businesses|All Categories|View All Categories|Businesses)$/,root+'businesses.html'),from('Events',/^Events$/,root+'events.html'),from('About',/^About$/,root+'about.html'),from('Contact',/^Contact$/,root+'contact.html'),from('Claim Your Listing',/^Claim (?:or Add )?Your Business$/,'https://mktvisibility.com/claim-your-business.html'),from('Site Map',/^Site Map$/,root+'site-map.html'));
    left.append(brand,townLink);right.append(primary);
    const more=el('details','lc-sf-more');const summary=el('summary','','More local links');more.append(summary);
    const moreGrid=el('div','lc-sf-more-grid');
    Array.from(nav.children).forEach(group=>{
      const groupLinks=Array.from(group.querySelectorAll('a[href]'));if(!groupLinks.length)return;
      const col=el('div','lc-sf-group'),heading=group.querySelector('summary,strong');
      if(heading)col.append(el('strong','',norm(heading.textContent)));
      groupLinks.forEach(a=>col.append(link(norm(a.textContent),a.href)));
      moreGrid.append(col);
    });
    more.append(moreGrid);
    const partnerStrip=el('div','lc-sf-partner-strip');partnerStrip.append(el('div','lc-sf-heading','Creative partners'));
    const partners=el('div','lc-sf-partners');
    [
      ['MKT VISIBILITY','https://mktvisibility.com/','#a2cd77'],
      ['Open Theory Cove','https://opentheorycove.com/','#89d5d4'],
      ['Boulder County Photography','https://bouldercountyphotography.com/','#f3d99e'],
      ['Grimm Fairytales','https://linktr.ee/art.ificially_intelligent','#d2c0fa'],
      ['MTN Customs','https://www.facebook.com/mtn.customs.co','#f5bba9']
    ].forEach(([name,url,color],i)=>{
      const a=link(name,url);a.style.color=color;if(i===0){a.replaceChildren(el('b','','MKT '),document.createTextNode('VISIBILITY'));}partners.append(a);
    });
    partnerStrip.append(partners);
    const coffee=old.querySelector('a[aria-label*="Buy Us a Coffee"],a.coffee,a.mkt-coffee-support,.mkt-coffee-support a');
    right.append(link('☕ Buy Us a Coffee',coffee?.href||'https://square.link/u/XkYtV3yn','lc-sf-coffee'));
    split.append(left,right);
    const bottom=el('div','lc-sf-bottom');
    const copyright=el('span','lc-sf-copy','© '+new Date().getFullYear()+' LovingColorado.org · Powered by ');copyright.append(link('MKT Visibility','https://mktvisibility.com/'),document.createTextNode(' · When local businesses thrive, Colorado thrives.'));bottom.append(copyright,link('Become a sponsor',root+'contact.html','lc-sf-sponsor-link'));
    inner.append(split,partnerStrip,bottom);
    // Preserve existing photograph/asset attribution and other legal credit paragraphs.
    old.querySelectorAll('p').forEach(n=>{if(!/^(?:©|Copyright\b|When local businesses thrive)/i.test(norm(n.textContent))&&(/credit|attribution/i.test(n.className)||/photograph|photo credit|CC BY|image credit/i.test(n.textContent))){const copy=n.cloneNode(true);copy.removeAttribute('style');copy.className='lc-sf-credit';inner.append(copy);}});
    footer.append(inner);
    const style=el('style');style.id='lc-sponsor-footer-style';
    style.textContent=`
      footer[data-lc-sponsor-footer]{display:block!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-top:4px solid #20a8b8!important;background:#0b2030!important;color:#f8fcfd!important;font:14px/1.45 Arial,Helvetica,sans-serif!important;box-sizing:border-box!important;text-align:left!important}
      footer[data-lc-sponsor-footer] *{box-sizing:border-box}
      footer[data-lc-sponsor-footer] a{color:inherit;text-decoration:none!important;overflow-wrap:anywhere}
      footer[data-lc-sponsor-footer] a:hover{text-decoration:underline!important}
      footer[data-lc-sponsor-footer] a:focus-visible,footer[data-lc-sponsor-footer] summary:focus-visible{outline:2px solid #f6cc8c;outline-offset:3px}
      .lc-sf-ribbon{background:#edf4f2;color:#133344;border-bottom:1px solid #d0dbd9}
      .lc-sf-ribbon-inner,.lc-sf-inner{width:min(1160px,100%);margin:0 auto;padding-left:24px;padding-right:24px}
      .lc-sf-ribbon-inner{display:flex;align-items:center;justify-content:space-between;gap:14px;padding-top:10px;padding-bottom:10px}
      .lc-sf-intro{display:flex;align-items:center;flex-wrap:wrap;column-gap:12px;row-gap:2px;min-width:0}
      .lc-sf-intro strong{font-size:12px;text-transform:uppercase;letter-spacing:.08em}
      .lc-sf-desc{font-size:12px;color:#49636b}
      footer[data-lc-sponsor-footer] .lc-sf-sponsor-btn{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;background:#173c4a;color:#fff!important;border-radius:5px;font-weight:700;font-size:13px;padding:9px 14px;min-height:36px}
      .lc-sf-inner{padding-top:20px;padding-bottom:14px}
      .lc-sf-split{display:grid;grid-template-columns:1fr .9fr;align-items:start;gap:28px}
      .lc-sf-left,.lc-sf-right{min-width:0}
      footer[data-lc-sponsor-footer] .lc-sf-brand{display:inline-block;color:#fff!important;font:700 clamp(24px,3vw,35px)/1.1 Georgia,serif;letter-spacing:-.035em}
      footer[data-lc-sponsor-footer] .lc-sf-town{display:block;color:#89d5d4!important;font-size:12px;font-weight:600;margin-top:5px;line-height:1.5}
      footer[data-lc-sponsor-footer] .lc-sf-nav{display:flex;flex-wrap:wrap;gap:4px 17px;position:static!important;background:none!important;border:0!important;padding:0!important;margin:12px 0 0!important;width:auto!important;max-width:none!important;min-height:0!important;box-shadow:none!important;font-size:13px;justify-content:flex-start}
      footer[data-lc-sponsor-footer] .lc-sf-nav a{display:inline-flex;align-items:center;padding:4px 0;color:#f8fcfd!important;line-height:1.4}
      .lc-sf-more{margin-top:3px;color:#b9d4d8;font-size:12px}
      .lc-sf-more summary{cursor:pointer;font-weight:600;padding:5px 0;width:max-content;max-width:100%;color:#89d5d4}
      .lc-sf-more-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr));gap:13px;padding:10px 0 5px}
      .lc-sf-group{display:grid;gap:4px;align-content:start}
      .lc-sf-group strong{color:#89d5d4;font-size:12px}
      footer[data-lc-sponsor-footer] .lc-sf-group a{color:#e1ebee;font-size:12px;line-height:1.4}
      .lc-sf-right{border-left:1px solid #ffffff25;padding-left:24px}
      .lc-sf-heading{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#89d5d4}
      .lc-sf-partners{display:flex;align-items:center;flex-wrap:wrap;gap:8px 17px;margin-top:9px}
      .lc-sf-partners a{font-size:13px;font-weight:700;line-height:1.4}
      .lc-sf-partners b{color:#fff}
      footer[data-lc-sponsor-footer] .lc-sf-coffee{display:inline-flex;align-items:center;margin-top:12px;background:#ffffff0c;color:#f2d4a2!important;border:1px solid #d5ad756f;border-radius:5px;padding:7px 11px;font-size:13px;font-weight:700}
      .lc-sf-bottom{border-top:1px solid #ffffff25;padding-top:10px;margin-top:15px;display:flex;justify-content:space-between;gap:8px 18px;align-items:center;flex-wrap:wrap}
      .lc-sf-copy{font-size:12px;color:#bdd0d7}
      .lc-sf-tag{font:700 16px/1.4 Georgia,serif;color:#f3f7f8}
      footer[data-lc-sponsor-footer] .lc-sf-credit{margin:8px 0 0!important;font-size:11px!important;color:#bdd0d7;text-align:left!important}
      @media(max-width:640px){
        .lc-sf-ribbon-inner,.lc-sf-inner{padding-left:18px;padding-right:18px}
        .lc-sf-ribbon-inner{align-items:center;gap:8px;padding-top:9px;padding-bottom:9px}
        .lc-sf-intro{display:block}.lc-sf-intro strong{display:block;font-size:11px;letter-spacing:.04em}
        .lc-sf-desc{display:none}
        footer[data-lc-sponsor-footer] .lc-sf-sponsor-btn{font-size:12px;padding:8px 10px;min-height:44px;text-align:center;max-width:48%}
        .lc-sf-inner{padding-top:17px;padding-bottom:15px}
        .lc-sf-split{grid-template-columns:minmax(0,1fr);gap:12px}
        footer[data-lc-sponsor-footer] .lc-sf-brand{font-size:clamp(24px,7.5vw,31px)}
        footer[data-lc-sponsor-footer] .lc-sf-nav{gap:0 14px;margin-top:6px!important}
        footer[data-lc-sponsor-footer] .lc-sf-nav a{min-height:36px;padding:6px 0}
        .lc-sf-more summary{min-height:34px;padding:8px 0}
        .lc-sf-right{border-left:0;border-top:1px solid #ffffff25;padding:13px 0 0}
        .lc-sf-partners{gap:3px 14px;margin-top:6px}
        .lc-sf-partners a{display:inline-flex;align-items:center;min-height:30px;font-size:12px}
        footer[data-lc-sponsor-footer] .lc-sf-coffee{min-height:40px;margin-top:7px}
        .lc-sf-bottom{margin-top:13px;gap:5px}.lc-sf-tag{font-size:15px}
        footer[data-lc-sponsor-footer] .lc-sf-group a{display:block;min-height:32px;padding:5px 0}
      }

      /* Match the compact reference with one navy canvas and no separate ribbon. */
      footer[data-lc-sponsor-footer] .lc-sf-inner{width:min(1160px,100%)!important;max-width:1160px!important;padding:18px 24px 12px!important;margin:0 auto!important}
      footer[data-lc-sponsor-footer] .lc-sf-split{display:grid!important;grid-template-columns:1.1fr .9fr!important;gap:18px!important;align-items:start!important;margin:0!important;padding:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-left,footer[data-lc-sponsor-footer] .lc-sf-right{display:block!important;border:0!important;margin:0!important;padding:0!important;min-width:0}
      footer[data-lc-sponsor-footer] .lc-sf-brand{font:700 clamp(25px,3vw,35px)/1.08 Georgia,serif!important;letter-spacing:-.035em!important;margin:0!important;padding:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-brand{display:inline-flex!important;align-items:center;gap:.30em;max-width:100%;white-space:nowrap}
      footer[data-lc-sponsor-footer] .lc-sf-heart{display:block;flex:0 0 auto;width:1.55em!important;height:1.48em!important;max-width:none!important;border:0!important;border-radius:0!important;object-fit:contain;margin:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-town{font-size:13px!important;line-height:1.4!important;margin:6px 0 0!important;padding:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-tag{display:block!important;font:700 17px/1.4 Georgia,serif!important;margin:10px 0 0!important;padding:0!important;color:#f3f7f8}
      footer[data-lc-sponsor-footer] .lc-sf-right{text-align:right!important}
      footer[data-lc-sponsor-footer] .lc-sf-nav{margin:0!important;display:flex!important;justify-content:flex-end!important;gap:4px 16px!important;flex-wrap:wrap!important;align-items:center!important}
      footer[data-lc-sponsor-footer] .lc-sf-nav a{font-size:13px!important;font-weight:500!important;margin:0!important;padding:3px 0!important;line-height:1.35!important;min-height:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-coffee{margin:10px 0 0!important;padding:6px 11px!important;font-size:13px!important;min-height:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-partner-strip{border-top:1px solid #ffffff25;margin:16px 0 0!important;padding:11px 0 0!important;display:block!important;text-align:left!important}
      footer[data-lc-sponsor-footer] .lc-sf-heading{font-size:12px!important;letter-spacing:.1em!important;margin:0!important;padding:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-partners{display:flex!important;justify-content:flex-start!important;align-items:center!important;flex-wrap:wrap!important;gap:8px 18px!important;margin:10px 0 0!important;padding:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-partners a{display:inline-block!important;min-height:0!important;font-size:13px!important;line-height:1.35!important;margin:0!important;padding:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-bottom{display:flex!important;justify-content:space-between!important;align-items:center!important;border-top:1px solid #ffffff25;margin:15px 0 0!important;padding:10px 0 0!important}
      footer[data-lc-sponsor-footer] .lc-sf-copy{font-size:12px!important;font-weight:400!important}
      footer[data-lc-sponsor-footer] .lc-sf-sponsor-link{color:#89d5d4!important;font-size:13px!important;font-weight:700!important;margin:0!important;padding:0!important}
      @media(max-width:640px){
        footer[data-lc-sponsor-footer] .lc-sf-inner{padding:16px 17px 13px!important}
        footer[data-lc-sponsor-footer] .lc-sf-split{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}
        footer[data-lc-sponsor-footer] .lc-sf-brand{font-size:clamp(24px,7.1vw,31px)!important}
        footer[data-lc-sponsor-footer] .lc-sf-town{font-size:12px!important}
        footer[data-lc-sponsor-footer] .lc-sf-tag{font-size:16px!important;margin-top:8px!important}
        footer[data-lc-sponsor-footer] .lc-sf-right{text-align:left!important}
        footer[data-lc-sponsor-footer] .lc-sf-nav{justify-content:flex-start!important;gap:0 14px!important}
        footer[data-lc-sponsor-footer] .lc-sf-nav a{min-height:34px!important;padding:7px 0!important}
        footer[data-lc-sponsor-footer] .lc-sf-coffee{min-height:40px!important;margin-top:5px!important}
        footer[data-lc-sponsor-footer] .lc-sf-partner-strip{margin-top:13px!important;padding-top:10px!important}
        footer[data-lc-sponsor-footer] .lc-sf-partners{gap:8px 15px!important}
        footer[data-lc-sponsor-footer] .lc-sf-partners a{font-size:12px!important;min-height:24px!important;display:inline-flex!important;align-items:center!important}
        footer[data-lc-sponsor-footer] .lc-sf-bottom{gap:8px!important;margin-top:10px!important;align-items:flex-start!important}
        footer[data-lc-sponsor-footer] .lc-sf-sponsor-link{min-height:28px!important}
      }

      /* Compact footer refinements: one-row desktop navigation and mission above partners. */
      @media(min-width:1000px){
        footer[data-lc-sponsor-footer] .lc-sf-split{grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr)!important;gap:14px!important}
        footer[data-lc-sponsor-footer] .lc-sf-nav{gap:4px 13px!important}
        footer[data-lc-sponsor-footer] .lc-sf-nav a{white-space:nowrap!important}
      }
      footer[data-lc-sponsor-footer] .lc-sf-partner-strip{margin-top:12px!important;padding-top:10px!important}
      footer[data-lc-sponsor-footer] .lc-sf-partner-strip .lc-sf-tag{margin:0!important}
      footer[data-lc-sponsor-footer] .lc-sf-partners{margin-top:8px!important}
      @media(max-width:640px){
        footer[data-lc-sponsor-footer] .lc-sf-partner-strip{margin-top:11px!important;padding-top:10px!important}
      }
      footer[data-lc-sponsor-footer] .lc-sf-copy{font:400 12px/1.45 Arial,Helvetica,sans-serif!important;min-width:0;max-width:100%;overflow-wrap:anywhere}
      footer[data-lc-sponsor-footer] .lc-sf-copy a{font:inherit!important;color:inherit!important}
      @media(max-width:640px){footer[data-lc-sponsor-footer] .lc-sf-copy{flex:1 1 100%}}
    `;
    if(!document.getElementById(style.id))document.head.append(style);
    old.replaceWith(footer);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Loving Colorado network: approved Colorado flag-heart browser favicon. */
(function lovingColoradoFlagHeartFavicon(){
  if(!document.head)return;
  const href='/favicon.svg?v=20270101-flag-heart';
  document.querySelectorAll('link[rel~="icon" i]').forEach(node=>node.remove());
  const fallback=document.createElement('link');fallback.rel='icon';fallback.type='image/x-icon';fallback.href='/favicon.ico?v=20270101-flag-heart';fallback.setAttribute('sizes','16x16 32x32 48x48 64x64');document.head.append(fallback);
  const icon=document.createElement('link');
  icon.rel='icon';icon.type='image/svg+xml';icon.href=href;icon.setAttribute('sizes','any');document.head.append(icon);
})();

/* Town mug catalog — exact products verified against the Printify pop-up shop, 2026-12-30. */
(function lovingColoradoTownMugDisplay(){
  'use strict';
  const catalog={"estes park":"https://loving-colorado.printify.me/product/35046431","longmont":"https://loving-colorado.printify.me/product/35019048","breckenridge":"https://loving-colorado.printify.me/product/34670191","morrison":"https://loving-colorado.printify.me/product/35019450","akron":"https://loving-colorado.printify.me/product/32740779","alamosa":"https://loving-colorado.printify.me/product/32741537","allenspark":"https://loving-colorado.printify.me/product/32755237","alma":"https://loving-colorado.printify.me/product/32776309","almont":"https://loving-colorado.printify.me/product/32783024","antonito":"https://loving-colorado.printify.me/product/32799411","arapahoe basin":"https://loving-colorado.printify.me/product/32806764","arvada":"https://loving-colorado.printify.me/product/32811787","aspen":"https://loving-colorado.printify.me/product/34600719","atwood":"https://loving-colorado.printify.me/product/34601055","ault":"https://loving-colorado.printify.me/product/34602568","aurora":"https://loving-colorado.printify.me/product/34603382","avon":"https://loving-colorado.printify.me/product/34603882","bailey":"https://loving-colorado.printify.me/product/34605605","basalt":"https://loving-colorado.printify.me/product/34608381","battlement mesa":"https://loving-colorado.printify.me/product/34609030","bayfield":"https://loving-colorado.printify.me/product/34609506","beaver creek":"https://loving-colorado.printify.me/product/34609795","bellvue":"https://loving-colorado.printify.me/product/34610010","bennett":"https://loving-colorado.printify.me/product/34612141","berthoud":"https://loving-colorado.printify.me/product/34612457","beulah":"https://loving-colorado.printify.me/product/34612918","black hawk":"https://loving-colorado.printify.me/product/34613520","blanca":"https://loving-colorado.printify.me/product/34617845","bond":"https://loving-colorado.printify.me/product/34618110","boulder":"https://loving-colorado.printify.me/product/34620462","bow mar":"https://loving-colorado.printify.me/product/34620776","brighton":"https://loving-colorado.printify.me/product/34670488","castle rock":"https://loving-colorado.printify.me/product/35018592","elizabeth":"https://loving-colorado.printify.me/product/35018717","kiowa":"https://loving-colorado.printify.me/product/35018970","agate":"https://loving-colorado.printify.me/product/36162837"};
  const storeUrl='https://loving-colorado-shop-preview.mskolyak.chatgpt.site/';
  function setLink(a,href){if(!a)return;a.href=href;a.target='_blank';a.rel='noopener noreferrer';}
  function init(){
    document.querySelectorAll('main.te-home .te-shop, main .lc-town-mug').forEach(section=>{
      const headline=section.querySelector('h2');if(!headline)return;
      const town=headline.textContent.trim().replace(/^Give a little\s+/i,'').trim();if(!town)return;
      const key=town.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
      const product=catalog[key],photo=section.querySelector(':scope > a'),actions=section.querySelector('.te-buttons');
      if(!photo||!actions)return;
      const primary=actions.querySelector('a:not(.te-outline)'),secondary=actions.querySelector('a.te-outline');
      const hasImage=!!photo.querySelector('img');
      if(product){
        setLink(photo,product);setLink(primary,product);
        const label='Buy this '+town+' mug';
        if(photo.hasAttribute('aria-label'))photo.setAttribute('aria-label',label);
        if(primary)primary.textContent=label;
        const note=section.querySelector(':scope > div > small');if(note&&!note.querySelector('a'))note.textContent='Secure checkout through Printify.';
        const ey=section.querySelector('.te-ey');if(ey)ey.textContent=town+' collection · 15 oz ceramic mug';
        const desc=section.querySelector(':scope > div > p');
        if(desc&&desc.textContent.trim().length<65&&!desc.classList.contains('denver-art-credit'))desc.textContent='Bring a little '+town+' home with a colorful, town-inspired ceramic coffee mug. A cheerful way to start the day, a keepsake from a Colorado adventure, or a thoughtful gift for someone who loves this community.';
      }else{
        const request=[photo,primary].find(a=>a&&a.href.includes('tally.so/r/Eq0Vpl'));
        if(request){const url=request.href;setLink(photo,url);setLink(primary,url);const label=hasImage?'Request this '+town+' mug':'Request a custom '+town+' mug';if(primary)primary.textContent=label;if(photo.hasAttribute('aria-label'))photo.setAttribute('aria-label',label);}
      }
      setLink(secondary,storeUrl);if(secondary)secondary.textContent='Explore Loving Colorado Shop';
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Link identifiable company photos to the pictured listing, never to an unrelated category. */
(function lovingColoradoDirectoryPhotoStandard(){
  const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const labelOf=a=>{const explicit=a.dataset.clientName||a.querySelector('.community-business-label')?.textContent;if(explicit)return explicit.replace(/^[★♥\s]+/,'').trim();const copy=a.cloneNode(true);copy.querySelectorAll('small,[aria-hidden],.community-business-summary,.fc-video-heart').forEach(el=>el.remove());return copy.textContent.replace(/^[★♥\s]+/,'').trim()};
  function init(){
    for(const a of document.querySelectorAll('#town-groups .ll-photo')){
      const img=a.querySelector('img');if(!img||a.dataset.clientName)continue;
      const group=a.closest('.pet-group');if(!group)continue;
      const src=img.getAttribute('src')||'';if(/(?:\/assets\/dir\/|\/town-content\/)/i.test(src))continue;
      const key=norm(src+' '+img.alt);const matches=[...group.querySelectorAll('li a[href]')].map(link=>({link,name:labelOf(link)})).filter(({name})=>{const n=norm(name);return n.length>=5&&('-'+key+'-').includes('-'+n+'-')});
      if(matches.length!==1)continue;
      const {link,name}=matches[0];a.href=link.href;a.removeAttribute('target');a.dataset.clientName=name;a.setAttribute('aria-label','View '+name+' profile');
      const badge=document.createElement('span');badge.className='directory-image-label';badge.textContent=name;a.append(badge);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Shared standard for new or dynamically populated local-business photo cards. */
(function lovingColoradoLocalBusinessPhoto(){
 function init(){
  for(const section of document.querySelectorAll('section.te-makers')){
   const heading=section.querySelector('h2');if(!heading||!/^Meet the (?:local businesses|makers|businesses)\b/i.test(heading.textContent.trim()))continue;
   for(const card of section.querySelectorAll('a.te-maker[href]')){
    const img=card.querySelector(':scope > img'),title=card.querySelector('h3');if(!img||!title)continue;
    const url=new URL(card.href,location.href);if(!/\.html$/i.test(url.pathname)||url.hash)continue;
    const name=title.textContent.replace(/^[★♥\s]+/,'').trim();if(!name)continue;
    const wrap=document.createElement('span');wrap.className='te-business-photo';const picture=document.createElement('span');picture.className='te-business-picture';const badge=document.createElement('span');badge.className='directory-image-label';badge.setAttribute('aria-hidden','true');badge.textContent=name;img.before(wrap);wrap.append(picture,badge);picture.append(img);
   }
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Route legacy Colorado storefront URLs to the renamed, verified Printify store. */
(function lovingColoradoStoreDomain(){
  'use strict';
  function fix(a){
    if(!a||!a.matches||!a.matches('a[href]'))return;
    try{const u=new URL(a.getAttribute('href'),location.href);if(u.hostname==='mkt-colorado.printify.me'){u.hostname='loving-colorado.printify.me';a.href=u.href;}}catch{}
  }
  function scan(root){if(root.nodeType===1)fix(root);if(root.querySelectorAll)root.querySelectorAll('a[href*="mkt-colorado.printify.me"]').forEach(fix);}
  function init(){scan(document);new MutationObserver(records=>{for(const r of records){if(r.type==='attributes')fix(r.target);else for(const n of r.addedNodes)scan(n);}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Shared town wordmark emblem: same Colorado flag-heart as the statewide banner and footer.
   Cap-height sizing preserves the existing town name line box on desktop and mobile. */
(function lovingColoradoTownWordmarkHeart(){
  function init(){
    if(/\/(?:archive|archives|design-draft|backup|backups)(?:\/|$)/i.test(location.pathname))return;
    const marks=document.querySelectorAll('header.lln-header :is(.lln-brand,.lln-wordmark,.wordmark) :is(.lln-heart,.heart)');
    if(!marks.length)return;
    const style=document.createElement('style');style.id='lc-town-wordmark-heart-style';
    style.textContent=`header.lln-header :is(.lln-brand,.lln-wordmark,.wordmark) .lc-town-flag-heart{display:inline-block!important;box-sizing:content-box!important;font-size:inherit!important;line-height:0!important;width:.858em!important;height:.70em!important;width:1.225cap!important;height:1cap!important;vertical-align:baseline!important;margin:0 .05em!important;padding:0!important;border:0!important;background:transparent url('/assets/colorado-flag-heart.svg?v=20261231') center 74%/100% auto no-repeat!important;flex:none;overflow:hidden!important}`;
    if(!document.getElementById(style.id))document.head.append(style);
    marks.forEach(mark=>{
      mark.classList.add('lc-town-flag-heart');mark.textContent='';mark.setAttribute('aria-hidden','true');
      const wordmark=mark.closest('.lln-wordmark,.wordmark,.lln-brand');
      if(!wordmark||wordmark.dataset.lcHeartBetween)return;
      const walker=document.createTreeWalker(wordmark,NodeFilter.SHOW_TEXT);
      for(let node=walker.nextNode();node;node=walker.nextNode()){
        const prefix=node.textContent.match(/^\s*Loving(?=\s+\S)/i);
        if(!prefix)continue;
        const town=node.splitText(prefix[0].length);
        // The same word space and margin on either side keeps the heart optically centered.
        node.textContent=node.textContent.trimEnd()+' ';
        town.textContent=' '+town.textContent.trimStart();
        node.parentNode.insertBefore(mark,town);
        wordmark.dataset.lcHeartBetween='true';
        break;
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
