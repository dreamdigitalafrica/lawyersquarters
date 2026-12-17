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
      #launch{background:var(--wine);color:white;padding:4px 17px 4px 4px;border:2px solid white;border-radius:40px;font-weight:650;box-shadow:0 4px 18px #30101d38}
      #launch:hover,form button:hover{background:#551329}
      svg{width:46px;height:46px;flex:none}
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
      @media(max-width:540px){#launch{padding:3px 11px 3px 3px;font-size:13px;gap:5px}#launch svg{width:38px;height:38px}}
      @media print{:host{display:none}}
    </style>
    <button id="launch" aria-label="Open AskHerny chat" aria-expanded="false" aria-controls="chat"><span>AskHerny</span></button>
    <section id="chat" role="dialog" aria-label="AskHerny chat" hidden>
      <header><div><strong>AskHerny</strong><small>Lawyers Quarters · Automated help</small></div><button aria-label="Close chat">×</button></header>
      <div id="history"><div role="log" aria-label="Messages" aria-live="polite"></div><div id="topics"></div></div>
      <form><input aria-label="Ask a question" placeholder="Type a question…" maxlength="500" autocomplete="off" required><button aria-label="Send question">↑</button></form>
    </section>`;
  const find = selector => root.querySelector(selector);
  const launch = find('#launch'), panel = find('section'), input = find('input');
  const avatar = `<svg aria-hidden="true" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="32" fill="#f7daa3"/>
    <path fill="#122431" d="M9 54Q11 42 32 42T55 54Q32 74 9 54"/>
    <path fill="white" d="M22 44H42L35 50 38 61H26L29 50Z"/>
    <rect x="13" y="10" width="38" height="37" rx="16" fill="#894a30"/>
    <path fill="#fffafa" stroke="#e4d4c5" stroke-width="1.5" d="M13 33Q4 31 10 24Q5 19 13 15Q11 7 22 8Q26 2 32 6Q41 2 44 9Q54 9 52 17Q60 21 54 26Q58 33 50 35L46 21Q33 22 32 15Q29 22 18 21Z"/>
    <path stroke="#f4b56c" stroke-width="2" d="M17 27H47"/>
    <g fill="#fff" stroke="#172431" stroke-width="2"><circle cx="24" cy="28" r="7"/><circle cx="40" cy="28" r="7"/></g>
    <circle cx="25" cy="28" r="3"/><circle cx="39" cy="28" r="3"/>
    <path stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" d="M27 38Q32 43 37 38"/>
  </svg>`;
  for (const el of [launch,find('header')]) el.insertAdjacentHTML('afterbegin',avatar);
  document.body.append(host);

  function toggle(open) {
    panel.hidden = !open;
    launch.hidden = open;
    launch.setAttribute('aria-expanded',String(open));
    (open ? input : launch).focus({preventScroll:true});
  }
  launch.onclick = () => toggle(true);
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
  message('Hi, I’m AskHerny. Ask me about Nigerian law or Lawyers Quarters. I provide general information, not personal legal advice. Please leave out private details.');
  for (const label of topics) {
    const button = document.createElement('button');
    button.textContent = label;
    button.onclick = () => ask(label);
    find('#topics').append(button);
  }
  find('form').onsubmit = e => {e.preventDefault(); ask(input.value); input.focus();};
})();
