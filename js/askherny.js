(() => {
  'use strict';
  if (document.getElementById('askherny')) return;
  const host = document.createElement('div');
  host.id = 'askherny';
  const root = host.attachShadow({mode:'open'});
  const icons = {
    home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
    news:'M4 4h14v15a2 2 0 0 0 4 0V8h-4M4 4v15a2 2 0 0 0 2 2h14M8 9h6M8 13h6M8 17h3',
    book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    menu:'M4 8h16M4 15h10',
    close:'M6 6l12 12M6 18 18 6',
    plus:'M4 12h16M12 4v16',
    arrow:'M12 20V4m-7 7 7-7 7 7',
    search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
    gallery:'M3 4h18v16H3ZM3 16l5-5 5 5 3-3 5 5M15 8h1v1h-1z',
    law:'M12 3v17M7 21h10M3 6h18M6 6l-4 9q4 4 8 0L6 6Zm12 0-4 9q4 4 8 0l-4-9Z',
    user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
    mail:'M2 5h20v14H2ZM2 6l10 8 10-8',
    shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8 12l3 3 5-6',
    link:'M10 14l4-4M9 8l2-2a5 5 0 1 1 7 7l-2 2M15 16l-2 2a5 5 0 1 1-7-7l2-2',
    info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6M12 7v.5'
  };
  const icon = name => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
  root.innerHTML = `
    <style>
      :host{position:fixed;bottom:max(16px,env(safe-area-inset-bottom));right:max(16px,env(safe-area-inset-right));z-index:1040;font:15px/1.5 system-ui,sans-serif;color:#122431;--wine:#781c38}
      *{box-sizing:border-box}
      [hidden]{display:none!important}
      button,input{font:inherit;color:inherit}
      button{cursor:pointer;border:0;background:transparent;padding:0}
      :focus-visible{outline:3px solid #da9227;outline-offset:2px}
      #launch,header,form{display:flex;align-items:center;gap:10px}
      #launch{flex-direction:column;gap:0;width:94px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;outline-offset:5px;border-radius:24px}
      #launch:active{cursor:grabbing}
      #launch>*{pointer-events:none}
      #launch span{position:relative;white-space:nowrap;margin-top:-6px;padding:3px 7px;margin-bottom:8.4px;background:var(--wine);color:white;border:1px solid white;border-radius:40px;font:650 12px/1.2 system-ui;box-shadow:0 2px 8px #30101d38}
      #launch:hover span,form button:hover{background:#551329}
      .henry{display:block;position:relative;width:100%;aspect-ratio:1;filter:drop-shadow(0 3px 3px #23131a44);transform-origin:50% 94%}
      .henry{background:url("images/lawyers-quarters/ehi-henry.png") center/contain no-repeat}
      header .henry{width:48px;flex:none}
      @media(prefers-reduced-motion:no-preference){
        #launch .henry{animation:bob 4.8s ease-in-out infinite;rotate:var(--lean,0deg);transition:rotate .25s ease-out}
        #chat{animation:appear .2s ease-out}
        @keyframes bob{50%{transform:translateY(-4px) rotate(-1.5deg)}}
        @keyframes appear{from{opacity:0;transform:translateY(8px)}}
      }
      section{background:white;width:min(396px,calc(100vw - 32px));height:min(558px,calc(100dvh - 40px - env(safe-area-inset-bottom)));border-radius:15px;box-shadow:0 14px 55px #10233238,0 0 0 1px #14253015;display:flex;flex-direction:column;overflow:hidden}
      header{background:linear-gradient(115deg,#541329,#801e3b);color:white;padding:16px 20px;gap:12px}
      header .henry{background-color:#f6eee8;background-size:116%;background-position:center top;border-radius:50%;filter:none;width:44px}
      strong{display:block;font-size:17px;letter-spacing:-.3px}
      small{font-size:12px;display:block;font-weight:400}
      header small{color:#f2dae1}
      header button{margin-left:auto;width:36px;height:36px;border-radius:8px;display:grid;place-items:center}
      header button:hover{background:#ffffff25}
      #history{flex:1;overflow:auto;overscroll-behavior:contain;padding:20px;scrollbar-width:thin}
      h2{font:normal 27px/1.2 Georgia,serif;letter-spacing:-.6px;margin:0 0 7px}
      #intro{font-size:14px;color:#52616c;padding-bottom:18px;border-bottom:1px solid #e6e7e9}
      p{margin:0 0 14px;padding:12px 14px;border-radius:4px 12px 12px;background:#f4f5f6;max-width:96%;overflow-wrap:anywhere;font-size:14px;line-height:1.6}
      .mine{color:white;background:#642039;margin-left:auto;width:fit-content;border-radius:12px 4px 12px 12px}
      a{display:block;color:var(--wine);font-weight:600;margin-top:10px;text-underline-offset:3px}
      a small{color:#53616b;overflow-wrap:anywhere}
      summary{cursor:pointer;font:650 12px/1.5 system-ui;letter-spacing:.08em;text-transform:uppercase;color:var(--wine);list-style:none;display:flex;justify-content:space-between;align-items:center;padding:12px 2px}
      summary::-webkit-details-marker{display:none}
      summary:after{content:'';width:7px;height:7px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
      details[open] summary:after{transform:rotate(225deg)}
      #topics{display:flex;flex-wrap:wrap;gap:7px}
      #topics button{background:#f0f1f3;color:#293845;border-radius:7px;padding:8px 11px;font:550 13px/1.4 system-ui;min-height:36px}
      #topics button:is(:hover,:focus-visible){background:#f7e9ee;color:var(--wine)}
      form{margin:0 16px 10px;border:1px solid #ccd2d7;border-radius:10px;padding:5px;gap:4px}
      form:focus-within{border-color:var(--wine);box-shadow:0 0 0 2px #781c3812}
      input{min-width:0;flex:1;border:0;outline:none!important;padding:8px;font-size:16px;background:transparent}
      form button{display:grid;place-items:center;background:var(--wine);color:white;border-radius:7px;width:40px;height:40px}
      #note{color:#586570;text-align:center;font-size:11.5px;padding:0 12px 14px}
      @media(max-height:480px){header{padding:6px 12px}#history{padding:12px}#note{padding-bottom:6px}}
      nav,.mobile,#topics svg{display:none}
      dialog{padding:0;border:0;margin:0;max-width:none;max-height:none;width:100%;height:100dvh;color:inherit;background:#fafafa}
      dialog[open]{display:flex;flex-direction:column;padding-top:env(safe-area-inset-top)}
      dialog::backdrop{background:white}
      @media(max-width:767px){
        :host{inset:auto 0 0;z-index:1060}
        #launch{display:none}
        nav{display:grid;grid-template-columns:repeat(5,1fr);flex:none;padding:6px 4px calc(6px + env(safe-area-inset-bottom));background:rgba(255,255,255,.94);backdrop-filter:blur(22px);box-shadow:0 -1px #10233210,0 -5px 24px #10233208}
        nav>*{margin:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:5px;color:#53616b;text-decoration:none;font:550 11px/1.2 system-ui;height:56px;border-radius:16px}
        nav [aria-current],nav>*:active{background:#f8edf1;color:var(--wine)}
        nav .henry{width:32px;margin:-8px 0 -2px;filter:none}
        dialog{background:linear-gradient(#f9f3f5,white 230px)}
        section,#more{width:100%;height:auto;flex:1;min-height:0;background:transparent;border-radius:0;box-shadow:none}
        section:focus{outline:none}
        header,#menu-title{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;background:none;color:inherit;padding:12px 16px}
        header button,.mobile,#menu-title button{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:white;box-shadow:0 2px 14px #30101d0d;border:1px solid #30101d0a}
        header .henry{display:none}
        #browse{grid-column:1;grid-row:1}
        header div{grid-column:2;text-align:center}
        header small{color:#62636b;font-size:11px}
        #history{padding:10px 18px 20px}
        #intro{text-align:center;border:none;padding:8px 0 20px;max-width:330px;margin:auto;text-wrap:balance}
        #intro:before{content:"";display:block;background:url("images/lawyers-quarters/ehi-henry.png") center/contain no-repeat;height:clamp(60px,12dvh,108px);margin-bottom:14px}
        h2{font:650 26px/1.2 system-ui;letter-spacing:-1px;color:#152532}
        summary{min-height:46px}
        #topics,#pages{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
        #topics button,#pages a{display:flex;align-items:center;gap:9px;padding:12px 10px;margin:0;border:1px solid #e6e6eb;background:white;border-radius:15px;text-decoration:none;color:#1d2c37;font:550 14px/1.25 system-ui;letter-spacing:-.2px;text-align:left;min-height:58px;box-shadow:0 3px 9px #15253205}
        #topics svg,#pages svg{display:block;color:var(--wine);flex:none;width:20px}
        #topics button:last-child:nth-child(odd){grid-column:span 2}
        p,.mine{width:fit-content;max-width:90%;font:400 16px/1.45 system-ui;border-radius:20px;padding:12px 16px}
        p{background:#f2f3f5;border-bottom-left-radius:6px}
        .mine{background:var(--wine);border-bottom-right-radius:6px}
        form,#more label{background:white;border:1px solid #e9e6e7;box-shadow:0 4px 24px #3317220e;border-radius:32px;padding:5px;flex:none}
        form{margin:0 14px 8px}
        form button{width:44px;height:44px;border-radius:50%;flex:none}
        #plus{background:none;color:var(--wine);border:0;box-shadow:none}
        #plus[aria-expanded=true]{background:#f8edf1}
        #note{padding-bottom:10px}
        #more{overflow:auto;overscroll-behavior:contain;padding:0 18px 20px}
        #menu-title{grid-template-columns:1fr 44px;padding:14px 0}
        #menu-title h2{margin:0}
        #more label{display:flex;align-items:center;color:#57626d;padding-inline:16px;margin-bottom:20px}
        #pages a{align-items:flex-start;flex-direction:column-reverse;justify-content:space-between;padding:16px;min-height:104px;font-size:16px}
        #pages svg{width:24px;height:24px}
        #pages a:nth-child(3n+2) svg{color:#176b74}
        #pages a:nth-child(3n) svg{color:#976126}
        #sections{margin:18px 0}
        #sections>*{display:flex;align-items:center;min-height:48px;border-bottom:1px solid #eee;margin:0;font-weight:500;text-decoration:none}
        #sections a:after{content:"›";margin-left:auto;font-size:21px}
        #future summary{color:#596471}
        #future div{display:flex;flex-wrap:wrap;gap:8px}
        #future span{color:#586570;font-size:13px;padding:6px 10px;background:#f4f5f6;border-radius:10px}
        @media(max-height:680px){
          #intro:before{display:none}
          #intro{padding-block:0 8px}
          #topics button{min-height:48px;padding:8px;font-size:13px}
        }
        dialog.compact nav,dialog.compact #note,dialog.compact header small{display:none}
        dialog.compact header{padding-block:4px}
      }
      @media print{:host{display:none}}
    </style>
    <button id="launch" aria-label="Open Ehi-Henry chat" aria-expanded="false" aria-controls="chat"><span>Ehi-Henry</span></button>
    <section id="chat" role="dialog" aria-label="Ehi-Henry chat" tabindex="-1" hidden>
      <header><div><strong>Ehi-Henry</strong><small>Lawyers Quarters · Chatbot</small></div>
        <button id="close" aria-label="Close chat">${icon('close')}</button>
        <button class="mobile" id="browse" aria-label="Open menu">${icon('menu')}</button>
      </header>
      <div id="history">
        <div id="intro"><h2>How can I help?</h2>Ask about Nigerian law, find a source or get in touch with the newsroom.</div>
        <div role="log" aria-label="Messages" aria-live="polite"></div>
        <details open><summary>Browse topics</summary><div id="topics"></div></details>
      </div>
      <form><button class="mobile" id="plus" type="button" aria-label="Toggle topics" aria-controls="topics">${icon('plus')}</button>
        <input aria-label="Ask a question" placeholder="Ask Ehi-Henry…" enterkeyhint="send" maxlength="500" autocomplete="off" required>
        <button aria-label="Send question"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M21 3L3 10l8 3 3 8zM11 13L21 3"/></svg></button>
      </form>
      <small id="note">Not legal advice. Please omit private details.</small>
    </section>
    <dialog aria-label="Lawyers Quarters">
      <div id="more" hidden>
        <div id="menu-title"><h2>Explore</h2><button aria-label="Close menu">${icon('close')}</button></div>
        <label>${icon('search')}<input type="search" aria-label="Search menu" placeholder="Search menu"></label>
        <div id="pages"></div>
        <div id="sections"></div>
        <details id="future"><summary>Coming soon</summary><div></div></details>
        <small id="empty" hidden>No matching sections.</small>
      </div>
    </dialog>
    <nav aria-label="Quick navigation">
      <a href="index.html">${icon('home')}Home</a>
      <a href="posts.html">${icon('news')}News</a>
      <button id="assistant"><i class="henry" aria-hidden="true"></i>Ehi-Henry</button>
      <a href="magazine.html">${icon('book')}Magazine</a>
      <button id="menu">${icon('grid')}More</button>
    </nav>`;
  const find = selector => root.querySelector(selector);
  const launch = find('#launch'), panel = find('section'), input = find('input');
  const avatar = '<i class="henry" aria-hidden="true"></i>';
  for (const el of [launch,find('header')]) el.insertAdjacentHTML('afterbegin',avatar);
  document.body.append(host);
  host.style.transition = 'none';

  let position, drag, moved = false, settle, lastY = window.scrollY;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  window.addEventListener('scroll', () => {
    const delta = window.scrollY - lastY;
    lastY = window.scrollY;
    if (reduced.matches || launch.hidden || drag) return;
    launch.style.setProperty('--lean', Math.sign(delta)*5+'deg');
    clearTimeout(settle);
    settle = setTimeout(() => launch.style.removeProperty('--lean'), 180);
  }, {passive:true});

  function place() {
    if (!position || launch.hidden) {
      host.style.removeProperty('transform');
      return;
    }
    const rect = launch.getBoundingClientRect();
    const style = getComputedStyle(host);
    const x = Math.max(8,Math.min(position.x,innerWidth-rect.width-8));
    const y = Math.max(8,Math.min(position.y,innerHeight-rect.height-8));
    host.style.transform = 'translate('+(x+rect.width+parseFloat(style.right)-innerWidth)+'px,'+
      (y+rect.height+parseFloat(style.bottom)-innerHeight)+'px)';
  }
  launch.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    e.preventDefault();
    launch.setPointerCapture(e.pointerId);
    const rect = launch.getBoundingClientRect();
    drag = {id:e.pointerId,x:e.clientX,y:e.clientY,left:rect.left,top:rect.top};
    moved = false;
    window.addEventListener('pointermove',move);
    window.addEventListener('pointerup',endDrag);
    window.addEventListener('pointercancel',endDrag);
    window.addEventListener('blur',endDrag);
  };
  function move(e) {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
    if (!moved && Math.hypot(dx,dy)<6) return;
    moved = true;
    position = {x:drag.left+dx,y:drag.top+dy};
    place();
  }
  function endDrag(e) {
    if (e.type !== 'blur' && e.pointerId !== drag?.id) return;
    drag = null;
    window.removeEventListener('pointermove',move);
    window.removeEventListener('pointerup',endDrag);
    window.removeEventListener('pointercancel',endDrag);
    window.removeEventListener('blur',endDrag);
  }
  window.addEventListener('resize',place);

  function toggle(open) {
    panel.hidden = !open;
    launch.hidden = open;
    place();
    launch.setAttribute('aria-expanded',String(open));
    const initialFocus = matchMedia('(pointer:coarse)').matches ? panel : input;
    (open ? initialFocus : launch).focus({preventScroll:true});
  }
  launch.onclick = e => { if (!moved || e.detail===0) toggle(true); };
  find('#close').onclick = () => mobile.matches ? closeMobile() : toggle(false);
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && !mobile.matches) toggle(false); });

  const mobile = matchMedia('(max-width:767px)');
  const dialog = find('dialog'), nav = find('nav'), more = find('#more');
  const menuSearch = find('#more input');
  const publicMenu = document.querySelector('.press-head nav .press-wrap');
  const pages = [
    ['Latest news','posts','news'],['Magazine','magazine','book'],
    ['Legal resources','resources','law'],['Gallery','gallery','gallery'],
    ['Meet the editor','editor','user'],['Enquiries','enquiries','mail'],
    ['About us','about','info'],['Policies','policies','shield']
  ];
  function filterMenu() {
    const query = menuSearch.value.trim().toLowerCase();
    let count = 0;
    for (const item of root.querySelectorAll('#pages a,#sections a,#future span')) {
      item.hidden = !item.textContent.toLowerCase().includes(query);
      if (!item.hidden) count++;
    }
    find('#future').hidden = !find('#future span:not([hidden])');
    find('#future').open = Boolean(query);
    find('#empty').hidden = count !== 0;
  }
  function buildMenu() {
    find('#pages').innerHTML = pages.filter(([,page]) => page !== 'gallery' ||
      publicMenu?.querySelector('a[href="gallery.html"]:not([hidden])'))
      .map(([label,page,symbol]) => `<a href="${page}.html">${label}${icon(symbol)}</a>`).join('');
    for (const [target,selector] of [['#sections','[data-topic]'],['#future div','.empty-topic']]) {
      const items = publicMenu?.querySelectorAll(selector) || [];
      find(target).replaceChildren(...Array.from(items, el => el.cloneNode(true)));
    }
    filterMenu();
  }
  menuSearch.oninput = filterMenu;
  if (publicMenu) new MutationObserver(buildMenu).observe(publicMenu,{childList:true});
  function highlight(tab) {
    for (const item of nav.children) item.removeAttribute('aria-current');
    tab.setAttribute('aria-current','page');
  }
  const current = document.querySelector('#feed-grid') ? nav.firstElementChild :
    document.querySelector('#lq-single-post,#lq-post-search') ? nav.children[1] :
    location.pathname.includes('magazine') ? nav.children[3] : find('#menu');
  highlight(current);
  function fitScreen() {
    if (!dialog.open) return;
    const viewport = window.visualViewport;
    dialog.style.height = (viewport?.height || innerHeight)+'px';
    dialog.style.top = (viewport?.offsetTop || 0)+'px';
    dialog.classList.toggle('compact',innerHeight-dialog.offsetHeight>120 || dialog.offsetHeight<460);
  }
  window.visualViewport?.addEventListener('resize',fitScreen);
  window.visualViewport?.addEventListener('scroll',fitScreen);
  function showMobile(chat) {
    if (!dialog.open) {
      dialog.prepend(panel);
      dialog.append(nav);
    }
    panel.hidden = !chat;
    more.hidden = chat;
    if (!chat) {
      menuSearch.value = '';
      buildMenu();
      more.scrollTop = 0;
    }
    dialog.setAttribute('aria-label',chat ? 'Ehi-Henry chat' : 'Explore Lawyers Quarters');
    highlight(find(chat ? '#assistant' : '#menu'));
    if (!dialog.open) dialog.showModal();
    host.setAttribute('data-overlay','');
    fitScreen();
    (chat ? panel : find('#menu-title button')).focus({preventScroll:true});
  }
  function closeMobile() {
    if (!dialog.open) return;
    dialog.close();
    host.removeAttribute('data-overlay');
    panel.hidden = true;
    root.append(panel,nav);
    highlight(current);
  }
  dialog.oncancel = e => { e.preventDefault(); closeMobile(); };
  find('#assistant').onclick = () => showMobile(true);
  find('#menu').onclick = find('#browse').onclick = () => showMobile(false);
  find('#menu-title button').onclick = closeMobile;
  const masthead = document.querySelector('.press-head > .press-wrap');
  if (masthead) {
    const advert = masthead.querySelector('.advert-link');
    if (advert) {
      const label = advert.textContent;
      const setLabel = () => { advert.textContent = mobile.matches ? 'Advertise ↗' : label; };
      setLabel();
      mobile.addEventListener('change',setLabel);
    }
    const openMenu = document.createElement('button');
    openMenu.type = 'button';
    openMenu.className = 'lq-mobile-menu';
    openMenu.setAttribute('aria-label','Explore Lawyers Quarters');
    openMenu.setAttribute('aria-haspopup','dialog');
    openMenu.innerHTML = icon('menu');
    openMenu.onclick = () => showMobile(false);
    masthead.append(openMenu);
  }
  mobile.onchange = () => {
    closeMobile();
    if (!panel.hidden) toggle(false);
    place();
  };
  window.addEventListener('pagehide',closeMobile);
  const details = find('#chat details');
  find('#plus').onclick = () => { details.open = !details.open; };
  find('#plus').setAttribute('aria-expanded','true');

  const contact = ['WhatsApp the newsroom','https://wa.me/2349125357390'];
  const resources = ['Legal resources','resources.html'];
  const aid = ['Legal Aid Council of Nigeria','https://legalaidcouncil.gov.ng/'];
  const commission = ['National Human Rights Commission','https://www.nigeriarights.gov.ng/'];
  const court = ['Supreme Court of Nigeria','https://supremecourt.gov.ng/'];
  const assembly = ['National Assembly · Bills and legislation','https://nass.gov.ng/'];
  const complaints = ['FCCPC · File or track a complaint','https://complaints.fccpc.gov.ng/'];
  const registration = ['CAC · Business name registration','https://cac.gov.ng/services/business-name'];
  const grant = ['Principle Legal Consult · Scholarship','https://www.principlelegalconsult.com/scholarship'];
  const directory = [aid,commission,court,assembly,complaints,registration,grant];
  let previousSources = [];
  const rights = ['National Human Rights Commission · pp. 111–112','https://www.nigeriarights.gov.ng/files/publications/Journals/NIGERIAN%20NATIONAL%20HUMAN%20RIGHTS%20COMMISSION%20JOURNAL%20%28VOLUME%2012%29.pdf#page=111'];
  const news = ['Browse news','posts.html'];
  const help = ['Website enquiries','enquiries.html'];
  const topics = ['Source websites','Arrest rights','Fair hearing','Consumer complaints','Business names','Latest news','Read magazine','Advert rates','Contact us'];
  if (document.querySelector('#lq-single-post')) topics.unshift('Article source');
  function answer(text) {
    const q = text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
    if (/(article|story|post|news).*source|source.*(article|story|post|news)/.test(q)) {
      const box = document.querySelector('#lq-single-post .lq-source-box');
      const url = box?.querySelector('a')?.href;
      if (url && /^https:\/\//i.test(url))
        return ['This is the reference provided for this story.',[box.querySelector('a').textContent || 'Open reference',url]];
      const name = box?.textContent.replace(/^Source reference:/i,'').trim();
      return [name ? 'The article cites '+name+' but provides no website link.' : 'Open a story and select Article source to see its reference.',news,help];
    }
    if (/human rights|\bnhrc\b/.test(q)) return ['For human rights information and complaints, visit the Commission. For personal legal assistance, try the Legal Aid Council.',commission,aid];
    if (/legislation|national assembly|\bnass\b|\bbills?\b|find a law\b|acts of parliament/.test(q))
      return ['Start with the National Assembly for federal legislation. Check whether a bill has become law before relying on it.',assembly,resources];
    if (/\b(arrest\w*|police|detain\w*|detention|custody|bail|section 35)\b/.test(q))
      return ['In Nigeria, section 35 protects an arrested person’s right to remain silent until they consult a lawyer or another person of their choice. They must receive written reasons within 24 hours in a language they understand. That is not an automatic release deadline. For detention or bail, contact a lawyer promptly.',rights,aid];
    if (/fair (hearing|trial)|presum\w* (of )?innocen|section 36/.test(q))
      return ['Section 36 of Nigeria’s Constitution protects the right to a fair hearing within a reasonable time before an independent, impartial court or tribunal. Someone charged with a crime is presumed innocent until proved guilty.',rights,aid];
    if (/consumer|refund|faulty|defective|bad product|fccpc/.test(q))
      return ['For a problem with a purchase, keep your receipt and messages with the seller. Use the FCCPC guide or go straight to the complaints portal.',['FCCPC complaint guide','https://fccpc.gov.ng/consumers/complaint-handling/'],complaints];
    if (/business name|register (a |my )?business|business registration|\bcac\b/.test(q))
      return ['To register a business name in Nigeria, check name availability, complete the online registration form, upload your documents and pay the filing fee. The CAC guide lists the steps and links to its portal.',registration];
    if (/legal aid|free lawyer|need a lawyer|find a lawyer|legal advice|evict|tenan|landlord|divorce|\bsue\b|contract|litigation|inheritance/.test(q))
      return ['For advice on your situation, speak to a qualified lawyer. Gather the relevant dates, notices and agreements privately. If cost is a concern, ask the Legal Aid Council about eligibility.',aid];
    if (/judg(e)?ment|supreme court|case law/.test(q))
      return ['Look for the case name, citation and decision date. Check the judgment with the court that issued it.',court,['Judgments and case notes','resources.html#judgments']];
    if (/scholarship|law school|pusg/.test(q))
      return ['For the Prada Uzodimma Law School Scholarship Grant, check the programme portal for current requirements and deadlines.',grant,['Scholarship guide','resources.html#opportunities']];
    if (/source websites|all sources|directory/.test(q))
      return ['Choose a source to open its website in a new tab.',...directory];
    if (!/enquir|contact|advert|magazine|share|email|whatsapp|support|editor|gallery|latest/.test(q) && /\b(sources?|websites?|links?|references?|verify|portals?)\b|where can i read more/.test(q))
      return previousSources.length ? ['Here are the sources for my last answer.',...previousSources] : ['Choose a source to open in a new tab.',...directory];
    if (/advert|sponsor|promot|ad rate|place an ad/.test(q))
      return ['For placement options and current rates, message the newsroom with your preferred dates and advert format. Review your message in WhatsApp before sending.',help,contact];
    if (/magazine|edition|pdf|download/.test(q))
      return ['Choose an issue on the Magazine page. Read opens the PDF in a new tab, or use Download to save it.',['Browse magazines','magazine.html']];
    if (/who are you|your name|who is ehi henry|^ehi henry$/.test(q))
      return ['I’m Ehi-Henry, the automated assistant for Lawyers Quarters. I can help you find news, legal resources and newsroom contacts.',resources,help];
    if (/editor in chief|who is (the )?(editor|henry)|^editor$/.test(q))
      return ['Henry Barnabas Ehi, fsi, MICA, is Editor-in-Chief of Lawyers Quarters.',['Meet the editor','editor.html']];
    if (/contact|whatsapp|email|phone|enquir|inquir|submit|send a story|report an error|correcti|human|support/.test(q))
      return ['Reach Lawyers Quarters on WhatsApp at 09125357390 or email lawyersquarters027@gmail.com. This chat does not send messages to the newsroom.',contact,['Email the newsroom','mailto:lawyersquarters027@gmail.com']];
    if (/comment|share/.test(q))
      return ['Open an article to use its sharing links or leave a comment. Comments appear after editorial approval.',news];
    if (/gallery|photographs/.test(q)) return ['Browse story photos in the gallery.',['Open gallery','gallery.html']];
    if (/latest|news|stories|articles/.test(q)) {
      const posts = (window.LQ_POSTS || []).filter(p=>p.category!=='Magazine').slice(0,2);
      return ['Read the latest stories in our news archive.',...posts.map(p=>[p.title,LQ_LINKS.path(p)]),news];
    }
    if (/^((hi|hello|hey|help|menu)|.*(law|rights|constitution))$/.test(q))
      return ['I can explain arrest rights, fair hearings and consumer complaints in Nigeria, or help you navigate Lawyers Quarters. Try one of the suggestions below.',resources];
    return ['I don’t have a reliable answer for that. Try a topic below, consult a lawyer for a personal legal question, or contact the newsroom for website help.',aid,help];
  }
  const log = find('[role=log]');
  function message(text, links=[], mine=false) {
    const p = document.createElement('p');
    p.textContent = text;
    if (mine) p.className = 'mine';
    for (const [label,url] of links) {
      const a = document.createElement('a');
      a.href = url; a.textContent = label;
      if (url.startsWith('https:')) {
        a.target='_blank'; a.rel='noopener noreferrer';
        a.append(' ↗');
        const domain = document.createElement('small');
        domain.textContent = new URL(url).hostname;
        a.append(domain);
      }
      p.append(a);
    }
    log.append(p);
    if (log.children.length>40) log.firstElementChild.remove();
    return p;
  }
  function ask(text) {
    if (!text.trim()) return;
    find('#intro').hidden = true;
    details.open = false;
    message(text.trim(),[],true);
    const [reply,...links] = answer(text);
    previousSources = links.filter(([,url])=>url.startsWith('https:') && url!==contact[1]);
    const bubble = message(reply,links);
    input.value='';
    const history = find('#history');
    history.scrollTop += bubble.getBoundingClientRect().top-history.getBoundingClientRect().top-12;
  }
  details.ontoggle = e => {
    find('#plus').setAttribute('aria-expanded',String(e.target.open));
    if (e.target.open && log.children.length) find('#history').scrollTop = find('#history').scrollHeight;
  };
  const symbols = ['link','shield','law','mail','book','news','book','grid','user'];
  if (topics[0] === 'Article source') symbols.unshift('link');
  for (const [index,label] of topics.entries()) {
    const button = document.createElement('button');
    button.textContent = label;
    button.insertAdjacentHTML('afterbegin',icon(symbols[index]));
    button.onclick = () => ask(label);
    find('#topics').append(button);
  }
  find('form').onsubmit = e => {e.preventDefault(); ask(input.value); input.focus();};
})();
