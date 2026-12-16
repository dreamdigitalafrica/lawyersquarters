(()=>{
 const endpoint=LQ_CMS.url+'/rest/v1/reader_messages',headers={apikey:LQ_CMS.key,'Content-Type':'application/json'};
 const advert=document.querySelector('#advert-form');
 if(advert){
   const chat=document.querySelector('#enquiries a[href^="https://wa.me/"]').href;
   advert.onsubmit=event=>{
     event.preventDefault();
     const lines=['Advert enquiry — Lawyers Quarters'];
     for(const [field,label] of [['name','Name'],['reply_email','Email'],['message','Message']]){
       const input=advert.elements.namedItem(field);
       const value=input.value.trim();
       if(input.required&&!value){
         input.setCustomValidity('Please enter your '+label.toLowerCase()+'.');
         input.oninput=()=>input.setCustomValidity('');
         input.reportValidity();
         return;
       }
       if(value)lines.push(label+': '+value);
     }
     window.location.assign(chat+'?text='+encodeURIComponent(lines.join('\n')));
   };
   advert.hidden=false;
   return;
 }
 function mount(host,slug){
 host.innerHTML='<h2>Comments</h2><p>Join the conversation. Comments are reviewed before publication.</p><div class="messages"></div><form><label>Your name<input name="name" maxlength="80" required></label><label>Your message<textarea name="message" maxlength="1500" required></textarea></label><button>Submit comment</button><p role="status"></p></form>';
 const form=host.querySelector('form'),status=form.querySelector('[role=status]');
 fetch(endpoint+'?select=name,message&approved=eq.true&slug=eq.'+encodeURIComponent(slug)+'&order=created_at.desc&limit=100',{headers}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(rows=>rows.forEach(row=>{const p=document.createElement('p'),b=document.createElement('strong');b.textContent=row.name;p.append(b,document.createElement('br'),row.message);host.querySelector('.messages').append(p);})).catch(()=>{host.querySelector('.messages').textContent='Comments are temporarily unavailable.';});
 form.onsubmit=async e=>{e.preventDefault();const button=form.querySelector('button');button.disabled=true;try{const data=Object.fromEntries(new FormData(form));data.slug=slug;const r=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify(data)});if(!r.ok)throw Error();form.reset();status.textContent='Thank you. Your comment is awaiting review.';}catch{status.textContent='Your message was not sent. Please try again later.';}finally{button.disabled=false;}};
 }
 document.addEventListener('lq:posts-ready',()=>{const slug=new URLSearchParams(location.search).get('slug')||location.pathname.split('/').pop().replace(/\.html$/,''),post=LQ_POSTS.find(p=>p.slug===slug||LQ_LINKS.slug(p)===slug);if(post&&document.querySelector('#comments'))mount(document.querySelector('#comments'),post.slug);});
})();
