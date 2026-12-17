(() => {
  'use strict';
  if (document.getElementById('askherny')) return;
  const host = document.createElement('div');
  host.id = 'askherny';
  const root = host.attachShadow({mode:'open'});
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
      #launch span{position:relative;margin-top:-6px;padding:5px 14px;background:var(--wine);color:white;border:2px solid white;border-radius:40px;font:650 14px/1.2 system-ui;box-shadow:0 4px 14px #30101d38}
      #launch:hover span,form button:hover{background:#551329}
      .henry{display:block;position:relative;width:100%;aspect-ratio:1;filter:drop-shadow(0 3px 3px #23131a44);transform-origin:50% 94%}
      .henry::before,.henry::after{content:"";position:absolute;inset:0;background:url("images/lawyers-quarters/henry.png") center/contain no-repeat}
      /* Split the original transparent artwork at the grip. */
      .henry::before{clip-path:polygon(0 0,80% 0,80% 38%,75.6% 40.6%,74.5% 44.5%,73% 55%,82% 60%,85% 58%,91% 56%,100% 56%,100% 100%,0 100%)}
      .henry::after{clip-path:polygon(80% 34%,100% 34%,100% 56.3%,91% 56.3%,85% 58.4%,82% 60.4%,73% 55.4%,74.5% 44.5%,75.6% 40.6%,80% 38%);transform-origin:87% 59%}
      header .henry{width:48px;flex:none}
      @media(prefers-reduced-motion:no-preference){
        #launch .henry{animation:bob 4.8s ease-in-out infinite;rotate:var(--lean,0deg);transition:rotate .25s ease-out}
        #launch .henry::after{animation:tap 9s ease-in-out infinite}
        #launch:is(:hover,:focus-visible) .henry::after,header .henry::after{animation:gavel .72s ease-out}
        #chat{animation:appear .2s ease-out}
        @keyframes bob{50%{transform:translateY(-4px) rotate(-1.5deg) scaleY(1.015)}}
        @keyframes tap{0%,80%,91%,100%{transform:rotate(0)}84%{transform:rotate(-8deg)}87%{transform:rotate(23deg)}89%{transform:rotate(9deg)}}
        @keyframes gavel{0%,100%{transform:rotate(0)}32%{transform:rotate(-9deg)}58%{transform:rotate(29deg)}77%{transform:rotate(6deg)}}
        @keyframes appear{from{opacity:0;transform:translateY(8px)}}
      }
      section{background:white;width:min(370px,calc(100vw - 32px));height:min(540px,calc(100vh - 40px));height:min(540px,calc(100dvh - 40px - env(safe-area-inset-bottom)));border-radius:20px;box-shadow:0 10px 48px #10233236;display:flex;flex-direction:column;overflow:hidden;border:1px solid #e0d8dc}
      header{background:var(--wine);color:white;padding:12px 14px}
      strong{display:block;font-size:18px}
      small{font-size:12px;display:block}
      header button{margin-left:auto;font-size:26px;width:40px;height:40px;border-radius:50%}
      header button:hover{background:#ffffff25}
      #history{flex:1;overflow:auto;overscroll-behavior:contain;padding:16px;background:#faf7f8}
      p{margin:0 0 12px;padding:12px 14px;border-radius:16px 16px 16px 3px;background:white;box-shadow:0 1px 4px #10233211;max-width:94%;overflow-wrap:anywhere}
      .mine{color:white;background:#192e3d;margin-left:auto;width:fit-content;border-radius:16px 16px 3px}
      a{display:block;color:var(--wine);font-weight:600;margin-top:8px;text-underline-offset:3px}
      #topics{display:flex;flex-wrap:wrap;gap:7px}
      #topics button{background:white;border:1px solid #cba5b2;color:var(--wine);border-radius:22px;padding:8px 12px;font-size:14px;font-weight:550}
      #topics button:hover{background:#f5e6eb}
      form{padding:12px;border-top:1px solid #e9dde0}
      input{min-width:0;flex:1;border:1px solid #b6b3b5;border-radius:24px;padding:10px 14px;font-size:16px;background:white}
      form button{background:var(--wine);color:white;border-radius:50%;width:44px;height:44px;font-size:23px}
      @media(max-width:540px){#launch{width:73px}#launch span{font-size:12px;padding:4px 10px}}
      @media print{:host{display:none}}
    </style>
    <button id="launch" aria-label="Open Henry chat" aria-expanded="false" aria-controls="chat"><span>Henry</span></button>
    <section id="chat" role="dialog" aria-label="Henry chat" hidden>
      <header><div><strong>Henry</strong><small>Lawyers Quarters · Automated help</small></div><button aria-label="Close chat">×</button></header>
      <div id="history"><div role="log" aria-label="Messages" aria-live="polite"></div><div id="topics"></div></div>
      <form><input aria-label="Ask a question" placeholder="Type a question…" maxlength="500" autocomplete="off" required><button aria-label="Send question">↑</button></form>
    </section>`;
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
    (open ? input : launch).focus({preventScroll:true});
  }
  launch.onclick = e => { if (!moved || e.detail===0) toggle(true); };
  find('header button').onclick = () => toggle(false);
  root.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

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
    message(text.trim(),[],true);
    const [reply,...links] = answer(text);
    previousSources = links.filter(([,url])=>url.startsWith('https:') && url!==contact[1]);
    const bubble = message(reply,links);
    input.value='';
    const history = find('#history');
    history.scrollTop += bubble.getBoundingClientRect().top-history.getBoundingClientRect().top-12;
  }
  message('Hi, I’m Henry. Ask me about Nigerian law or Lawyers Quarters. I provide general information, not personal legal advice. Please leave out private details.');
  for (const label of topics) {
    const button = document.createElement('button');
    button.textContent = label;
    button.onclick = () => ask(label);
    find('#topics').append(button);
  }
  find('form').onsubmit = e => {e.preventDefault(); ask(input.value); input.focus();};
})();
