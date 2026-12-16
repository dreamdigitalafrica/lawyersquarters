document.addEventListener('lq:posts-ready',()=>{
 const posts=window.LQ_POSTS, news=posts.filter(p=>p.slug!=='prada-uzodimma-30-and-rising');
 const node=(tag,txt)=>Object.assign(document.createElement(tag),{textContent:txt||''});
 const display={
 'niss-eimc-19-graduation-joseph-obule-odama':'Agwai calls for intelligence-led security at NISS',
 'prada-uzodimma-unesco-inclusion':'Prada Uzodimma calls for disability inclusion at UNESCO',
 'nba-nec-aspirants-ban':'NBA NEC bars aspirants from branch programmes and donations',
 'prada-uzodimma-law-school-scholarship-2026':'Prada Uzodimma’s law school scholarship returns',
 'past-nba-assistant-general-secretary-ehi-barnabas-henry-fsi-mica-graduates-from-niss-at-37-emerges-as-one-of-the-youngest-fellows-of-the-security-institute':'Ehi Barnabas Henry graduates from NISS at 37'};
 function short(s,n){let words=(s||'').split(/\s+/);return words.slice(0,n).join(' ')+(words.length>n?'…':'');}
 function tile(p,key){const a=node('a');a.className='news-tile';a.href=LQ_LINKS.path(p);const img=node('img');img.src=p.placements?.[key]?.image||p.image;img.alt=p.alt||'';img.loading=key==='hero'?'eager':'lazy';const copy=node('div');copy.append(node('small',p.category),node('h3',display[p.slug]||short(p.bannerTitle||p.title,16)));
 if(key!=='hero'&&key!=='highlights'){
   copy.append(node('span',LQ_LINKS.timestamps(p)));
 };a.append(img,copy);return a;}
 const gallery=document.querySelector('#gallery-feed');if(gallery)gallery.replaceChildren(...news.map(p=>tile(p)));
 const grid=document.querySelector('#feed-grid');if(!grid)return;
 grid.replaceChildren(...news.slice(0,8).map(p=>tile(p)));if(!news.length){grid.textContent='No stories published yet.';return;}
 const selected=k=>news.filter(p=>p.placements?.[k]).sort((a,b)=>(a.displayOrder??100)-(b.displayOrder??100));
 const slides=[...new Set([news[0],...selected('hero'),...news])].slice(0,4).sort((a,b)=>news.indexOf(a)-news.indexOf(b)),lead=document.querySelector('#lead');let i=0;
 const slot=node('div'),controls=node('div'),pos=node('span');controls.className='lead-controls';pos.setAttribute('aria-live','polite');
 const side=node('aside');side.className='side-news col-lg-4 ps-0';side.setAttribute('aria-label','More headlines');
 const picks=[...new Set([...selected('highlights'),...news])].slice(0,3).sort((a,b)=>news.indexOf(a)-news.indexOf(b));
 function draw(){
   side.replaceChildren(...picks.filter(p=>p!==slides[i]).slice(0,2).map(p=>tile(p,'highlights')));
   slot.querySelector('a')?.remove();slot.prepend(tile(slides[i],'hero'));pos.textContent=(i+1)+' / '+slides.length;}
 function button(label,step){const b=node('button',step<0?'←':'→');b.type='button';b.setAttribute('aria-label',label);b.onclick=()=>{i=(i+slides.length+step)%slides.length;draw();};return b;}
 controls.append(button('Previous story',-1),pos,button('Next story',1));slot.className=news.length>=3?'main-slide col-lg-8':'main-slide col-12';lead.append(slot);if(news.length>=3)lead.append(side);if(slides.length>1)slot.append(controls);draw();lead.hidden=false;
 if(slides.length>1){
   const toggle=node('button'),motion=matchMedia('(prefers-reduced-motion: reduce)');
   toggle.type='button';toggle.className='slide-toggle';
   let autoplay=!motion.matches;
   function update(){
     toggle.textContent=autoplay?'Ⅱ':'▶';
     toggle.setAttribute('aria-label',autoplay?'Pause slideshow':'Play slideshow');
   }
   toggle.onclick=()=>{autoplay=!autoplay;update();};
   motion.addEventListener('change',()=>{autoplay=!motion.matches;update();});
   slot.append(toggle);update();
   setInterval(()=>{
     if(!autoplay||document.hidden||!lead.offsetWidth||lead.matches(':hover')||
        (lead.matches(':focus-within')&&document.activeElement!==toggle))return;
     i=(i+1)%slides.length;draw();
   },6000);
 }
 const trend=news.filter(p=>p.placements?.trending);
 const ticker=document.querySelector('#ticker'),link=ticker.querySelector('a'),pause=ticker.querySelector('button');
 const headlines=news.slice(0,8);
 let current=0, timer;
 function headline(){
   const p=headlines[current];
   link.href=LQ_LINKS.path(p);
   link.textContent=display[p.slug]||short(p.bannerTitle||p.title,12);
 }
 function rotate(){
   if(ticker.matches(':hover,:focus-within')||document.hidden)return;
   current=(current+1)%headlines.length;
   headline();
 }
 function play(active){
   clearInterval(timer);
   timer=active?setInterval(rotate,6500):null;
   pause.textContent=active?'Ⅱ':'▶';
   pause.setAttribute('aria-label',active?'Pause headlines':'Play headlines');
 }
 headline();ticker.hidden=false;pause.hidden=headlines.length<2;
 pause.onclick=()=>play(!timer);
 play(!pause.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(trend.length){const section=document.querySelector('#trending');section.querySelector('div').replaceChildren(...trend.map(p=>tile(p,'trending')));section.hidden=false;}
});
