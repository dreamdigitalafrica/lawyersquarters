(() => {
  const sections = [
    'Legal News','Latest judgments','Find a law','Know your rights','Young Bar',
    'Scholarships & jobs','Welfare','News','Politics','Entertainment','Celebrity',
    'Crime','Relationships','Sports','Lifestyle','World','Topics','Culture','Technology'
  ];
  const choices = document.querySelector('#categories');
  if (choices) {
    choices.replaceChildren(...[...sections,'Magazine'].map(label=>new Option(label,label)));
    return;
  }
  const banner = document.querySelector('.advert-placement');
  const footer = document.querySelector('footer.press-foot');
  if (banner && footer) {
    const toggle = banner.querySelector('button');
    toggle.hidden = false;
    toggle.onclick = () => {
      const paused = banner.classList.toggle('paused');
      toggle.textContent = paused ? '▶' : 'Ⅱ';
      toggle.setAttribute('aria-label', paused ? 'Resume banner' : 'Pause banner');
    };
    new ResizeObserver(() => {
      const {width, height} = footer.getBoundingClientRect();
      banner.style.width = width + 'px';
      banner.style.height = height * .75 + 'px';
    }).observe(footer);
  }
  const menu = document.querySelector('.press-head nav .press-wrap');
  const latest = menu.firstElementChild;
  const magazine = menu.querySelector('a[href="magazine.html"]');
  const gallery = menu.querySelector('a[href="gallery.html"]');
  const normalize = s => s.trim().toLowerCase();
  function inactive(label) {
    const item = document.createElement('span');
    item.textContent = label;
    item.className = 'empty-topic';
    item.setAttribute('aria-disabled','true');
    item.title = 'No published stories yet';
    return item;
  }
  const placeholders = sections.map(inactive);
  menu.append(...placeholders);
  function populate(posts) {
    const news = posts.filter(p => p.slug !== 'prada-uzodimma-30-and-rising' && p.title && p.slug);
    if (news.length) latest.hidden = false;
    else latest.replaceWith(inactive('Latest'));
    if (news.some(p => p.image)) gallery.hidden = false;
    else gallery.replaceWith(inactive('Gallery'));
    const categories = [...new Set(news.map(p => p.category).filter(c =>
      typeof c === 'string' && c.trim() && !/^(all|latest|magazine|gallery|about|uncategorized)$/i.test(c.trim())
    ))].sort((a,b) => a.localeCompare(b));
    const slug = new URLSearchParams(location.search).get('slug') || location.pathname.split('/').pop();
    const article = document.querySelector('#lq-single-post') &&
      posts.find(p => p.slug === slug || LQ_LINKS.slug(p) === slug);
    const published = new Set(categories.map(normalize));
    for (const item of placeholders) {
      if (published.has(normalize(item.textContent))) item.remove();
    }
    for (const category of categories) {
      const link = document.createElement('a');
      link.href = 'posts.html?category=' + encodeURIComponent(category);
      link.textContent = category;
      link.dataset.topic = category;
      magazine.before(link);
    }
    function markCurrent() {
      const active = article?.category || new URLSearchParams(location.search).get('category');
      for (const a of menu.querySelectorAll('[data-topic]')) {
        if (a.dataset.topic === active) a.setAttribute('aria-current','page');
        else a.removeAttribute('aria-current');
      }
    }
    markCurrent();
    document.addEventListener('lq:category',markCurrent);
  }
  if (document.querySelector('script[src="js/lq-posts.js"]')) {
    document.addEventListener('lq:posts-ready',()=>populate(window.LQ_POSTS),{once:true});
  } else {
    fetch(LQ_CMS.url+'/rest/v1/blog_posts?select=slug,content->title,content->category,content->image&status=eq.published',
      {headers:{apikey:LQ_CMS.key}})
      .then(r=>r.ok?r.json():[]).then(rows=>populate(LQ_LINKS.publicFeed(rows)))
      .catch(()=>populate([]));
  }
})();
