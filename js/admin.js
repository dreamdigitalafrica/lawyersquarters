(function start() {
 'use strict';
 const $=id=>document.getElementById(id), form=$('post-form');
 let passwordSetup = /(?:^#|&)type=(invite|recovery)(?:&|$)/.test(location.hash);
 const signIn=$('login-form').querySelector('[type=submit]');
 const say=text=>{$('notice').textContent=text;};
 const login=$('login-form');
 $('show-password').onclick=()=>{
   const show=login.password.type==='password';
   login.password.type=show?'text':'password';
   $('show-password').textContent=show?'Hide password':'Show password';
 };
 if(!window.supabase&&document.readyState!=='complete'){window.addEventListener('load',start,{once:true});return;}
 if(!window.supabase||!window.LQ_CMS){
   say('The sign-in service could not load. Check your connection and refresh this page.');
   $('recover').disabled=true;
   return;
 }
 const client=supabase.createClient(LQ_CMS.url,LQ_CMS.key);
 const email='dreamdigitalafrica@gmail.com';
 let rows=[],original=null,dirty=false,saving=false,pending=0,authorized=false;
 function updateControls(){
   const busy=saving||pending>0;
   $('close').disabled=$('logout').disabled=$('save').disabled=$('preview').disabled=busy;
   $('save').textContent=saving?'Saving…':pending?'Uploading…':form.elements.status.value==='published'?
     (original?.status==='published'?'Update story':'Publish story'):(original?.status==='published'?'Unpublish':'Save draft');
 }
 async function upload(file){
   const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[file.type];
   if(!ext||!file.size||file.size>5242880)throw Error('Choose a JPEG, PNG or WebP image up to 5 MB.');
   const path=crypto.randomUUID()+'.'+ext;
   pending++;updateControls();
   try{
     const bucket=client.storage.from('blog-images');
     const {error}=await bucket.upload(path,file,{contentType:file.type,upsert:false});
     if(error)throw error;
     return bucket.getPublicUrl(path).data.publicUrl;
   }finally{pending--;updateControls();}
 }
 LQ_INLINE_EDITOR.configure(upload);
 const esc=text=>String(text||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const safeUrl=value=>{if(/^images\//.test(value))return value;const u=new URL(value);if(u.protocol!=='https:')throw Error('Use an HTTPS image or source URL.');return u.href;};
 async function run(fn){
   try{await fn();}catch(e){
     say(e.status===429?'Too many requests. Please wait before trying again.':
       e.code==='23505'?'This web address already exists. Use another slug.':
       /failed to fetch|networkerror|load failed/i.test(e.message)?'Connection failed. Check your internet and try again.':e.message||'Something went wrong. Please try again.');
   }
 }
 function render(){
   const q=$('search').value.trim().toLowerCase(),filter=$('filter').value,box=$('stories');
   const published=rows.filter(r=>r.status==='published').length;
   $('counts').textContent=published+' published · '+(rows.length-published)+' drafts';
   box.replaceChildren();
   for(const r of rows){
     const p=r.content;
     if(filter&&filter!==r.status||![p.title,p.category,p.author,r.slug].join(' ').toLowerCase().includes(q))continue;
     const el=document.createElement('div');el.className='story';
     el.innerHTML='<div><small>'+esc(r.status)+' · '+esc(p.category||'Uncategorised')+'</small><h2>'+esc(p.title||r.slug)+'</h2><small>'+esc(LQ_LINKS.timestamps(LQ_LINKS.fromRow(r)))+'</small></div><div class="story-links"></div>';
     const links=el.lastElementChild;
     if(r.status==='published'){
       const a=document.createElement('a');a.href=LQ_LINKS.path(p);a.target='_blank';a.rel='noopener';a.textContent='View post';links.append(a);
     }
     const b=document.createElement('button');b.textContent='Edit story';b.className='secondary';b.onclick=()=>edit(r);
     links.append(b);box.append(el);
   }
   if(!box.children.length)box.textContent=rows.length?'No matching stories. Change your search or filter.':'No stories yet. Create your first story.';
 }
 $('filter').onchange=render;
 $('refresh').onclick=()=>run(load);
 async function load(){
   $('refresh').disabled=$('new').disabled=true;
   try{
     const {data,error}=await client.from('blog_posts').select('*').order('updated_at',{ascending:false});
     if(error)throw error;
     if(authorized){rows=data;render();}
   }finally{$('refresh').disabled=$('new').disabled=false;}
 }
 $('inbox-load').onclick=()=>run(async function inbox(){const {data,error}=await client.from('reader_messages').select('*').order('created_at',{ascending:false}).limit(100);if(error)throw error;const box=$('inbox-list');box.replaceChildren();for(const row of data){const item=document.createElement('p');item.textContent=(row.slug||'Advert enquiry')+' · '+row.name+(row.reply_email?' · '+row.reply_email:'')+' — '+row.message+' ';if(row.slug&&!row.approved){const b=document.createElement('button');b.textContent='Approve';b.onclick=()=>run(async()=>{const r=await client.from('reader_messages').update({approved:true}).eq('id',row.id);if(r.error)throw r.error;await inbox();});item.append(b);}const remove=document.createElement('button');remove.textContent='Remove';remove.onclick=()=>run(async()=>{if(!confirm('Remove this message?'))return;const r=await client.from('reader_messages').delete().eq('id',row.id);if(r.error)throw r.error;await inbox();});item.append(remove);box.append(item);}if(!data.length)box.textContent='No messages yet.';});
 async function enter(){const {data:{user}}=await client.auth.getUser();if(!user)throw Error('Sign in to continue.');const {data,error}=await client.from('blog_admins').select('user_id').eq('user_id',user.id).maybeSingle();if(error)throw error;if(!data){await client.auth.signOut();throw Error('This account has not been approved for editor access.');}authorized=true;$('login').hidden=true;$('workspace').hidden=false;$('logout').hidden=false;await load();if(dirty){$('workspace').hidden=true;$('editor').hidden=false;}}
 function edit(row){say('');original=row;dirty=false;form.reset();delete form.elements.slug.dataset.manual;const p=row?row.content:{author:'Lawyers Quarters',date:LQ_LINKS.today(),tags:[],body:[]};for(const n of ['title','bannerTitle','slug','category','author','date','excerpt','image','alt','source','sourceUrl'])form.elements[n].value=p[n]||'';if(p.date&&!/^\d{4}-/.test(p.date)){const date=new Date(p.date+' UTC');form.elements.date.value=isNaN(date)?LQ_LINKS.today():date.toISOString().slice(0,10);}form.elements.slug.readOnly=!!row;form.elements.tags.value=(p.tags||[]).join(', ');form.elements.body.value=(p.body||[]).join('\n\n');form.elements.status.value=row?row.status:'draft';LQ_PLACEMENT_EDITOR.load(p);LQ_INLINE_EDITOR.load(p);showCover();updateControls();$('editor-title').textContent=row?'Edit story':'New story';$('workspace').hidden=true;$('editor').hidden=false;$('preview-content').hidden=true;window.scrollTo(0,0);}
 function showCover(){
   const img=$('cover-preview');
   try{img.src=safeUrl(form.elements.image.value.trim());img.hidden=false;}
   catch{img.hidden=true;img.removeAttribute('src');}
 }
 form.elements.image.oninput=showCover;
 function content(publish=false){
   const d={...original?.content,...Object.fromEntries(new FormData(form))};
   for(const key in d)if(typeof d[key]==='string')d[key]=d[key].trim();
   if(!d.title)throw Error('Add a title before saving.');
   if(!form.elements.slug.reportValidity())throw Error('Enter a web address using lowercase letters, numbers and hyphens.');
   if(publish){
     if(!form.reportValidity())throw Error('Complete the highlighted field before publishing.');
     for(const key of ['category','author','body','alt','excerpt','image']){
       if(!d[key]){form.elements[key].focus();throw Error('Complete '+form.elements[key].labels[0].firstChild.textContent+' before publishing.');}
     }
   }
   if(!original&&rows.some(r=>r.slug===d.slug))throw Error('This address already exists. Choose a different slug.');
   if(rows.some(r=>r.slug!==d.slug&&LQ_LINKS.path(r.content)===LQ_LINKS.path(d)))throw Error('This short address is already used. Please choose another slug.');
   if(d.image)d.image=safeUrl(d.image);
   if(d.sourceUrl&&!/^(documents\/|posts\.html$)/.test(d.sourceUrl))d.sourceUrl=safeUrl(d.sourceUrl);
   d.body=d.body.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean);
   d.tags=d.tags.split(',').map(s=>s.trim()).filter(Boolean);
   d.kicker=d.category;
   d.readTime=Math.max(1,Math.ceil(d.body.join(' ').split(/\s+/).length/220))+' min read';
   Object.assign(d,LQ_PLACEMENT_EDITOR.read());d.inlineImages=LQ_INLINE_EDITOR.read();
   delete d.status;return d;
 }
 $('login-form').onsubmit=e=>{e.preventDefault();run(async()=>{if(signIn.disabled)return;signIn.disabled=true;say('Signing in…');try{const f=e.target;if(!['lawyersquarters',email].includes(f.username.value.replace(/\s+/g,'').toLowerCase()))throw Error('Invalid username or password.');const {error}=await client.auth.signInWithPassword({email,password:f.password.value});f.password.value='';if(error)throw error;await enter();say('Signed in.');}finally{signIn.disabled=false;}});};
 signIn.disabled=false;
 $('recover').onclick=()=>run(async()=>{if(!confirm('Send a reset link to the registered editor email?'))return;
 $('recover').disabled=true;
 setTimeout(()=>{$('recover').disabled=false;},60000);
 const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+'/admin.html'});if(error)throw error;say('Password reset requested. Check your email inbox.');});
 client.auth.onAuthStateChange((event,session)=>{if(!session){
   if(event==='SIGNED_OUT'){
     authorized=false;rows=[];$('stories').replaceChildren();$('inbox-list').replaceChildren();
     $('workspace').hidden=$('logout').hidden=$('editor').hidden=$('password-panel').hidden=true;
     $('login').hidden=false;
     say('Session ended. Sign in again to continue.');
   }
   if(passwordSetup){passwordSetup=false;say('This link has expired. Request a new password reset.');}return;}if(event==='PASSWORD_RECOVERY'||(passwordSetup&&(event==='SIGNED_IN'||event==='INITIAL_SESSION'))){passwordSetup=true;$('login').hidden=true;$('workspace').hidden=true;$('password-panel').hidden=false;}});
 $('password-form').onsubmit=e=>{e.preventDefault();run(async()=>{const {error}=await client.auth.updateUser({password:e.target.password.value});if(error)throw error;passwordSetup=false;e.target.reset();$('password-panel').hidden=true;await enter();say('Password saved.');});};
 $('logout').onclick=()=>run(async()=>{if(dirty&&!confirm('Discard unsaved changes and sign out?'))return;const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;dirty=false;location.reload();});
 $('new').onclick=()=>edit(null);$('search').oninput=render;
 $('close').onclick=()=>{if(dirty&&!confirm('Discard unsaved changes?'))return;dirty=false;$('editor').hidden=true;$('workspace').hidden=false;};
 form.oninput=()=>{dirty=true;say('');updateControls();$('preview-content').hidden=true;};
 form.elements.title.addEventListener('input',()=>{if(!original&&!form.elements.slug.dataset.manual)form.elements.slug.value=form.elements.title.value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,160).replace(/-$/,'');});
 form.elements.slug.oninput=()=>{form.elements.slug.dataset.manual=form.elements.slug.value?'yes':'';};
 form.onsubmit=e=>{e.preventDefault();run(async()=>{
   if(saving||pending||!authorized)return;
   const status=form.elements.status.value,p=content(status==='published');
   if(status==='published'&&!confirm('Publish these changes to the live blog?'))return;
   if(status==='draft'&&original?.status==='published'&&!confirm('Remove this story from the public blog and keep it as a private draft?'))return;
   saving=true;updateControls();form.inert=true;
   try{
     const now=new Date();
     if(status==='published'&&!p.publishedAt&&original?.status!=='published'&&!p.legacyPublication){
       p.publishedAt=now.toISOString();
       if(original&&p.date===original.content.date)p.date=LQ_LINKS.today(now);
     }
     if(original?.status==='published'&&!p.publishedAt)p.legacyPublication=true;
     const row={slug:p.slug,status,content:p,updated_at:now.toISOString()};
     const table=client.from('blog_posts');
     const query=original?table.update(row).eq('slug',original.slug).eq('updated_at',original.updated_at):table.insert(row);
     const {data,error}=await query.select();
     if(error)throw error;
     if(!data.length)throw Error('This story changed elsewhere. Copy your changes, then refresh the story list before editing again.');
     if(!authorized)return;
     original=data[0];form.elements.slug.readOnly=true;form.elements.date.value=p.date;
     dirty=false;$('editor-title').textContent='Edit story';
     rows=[original,...rows.filter(r=>r.slug!==original.slug)];render();
     say(status==='published'?'Published. Your story is live on the blog.':'Draft saved privately.');
   }finally{saving=false;form.inert=false;updateControls();}
 });};
 for(const input of document.querySelectorAll('#upload,[data-placement-upload]')){
   input.onchange=()=>run(async()=>{
     const file=input.files[0];if(!file)return;
     const key=input.dataset.placementUpload;
     const target=key?document.querySelector('[data-placement-image="'+key+'"]'):form.elements.image;
     input.disabled=target.disabled=true;
     try{
       const url=await upload(file);
       if(!authorized)return;
       target.value=url;
       if(key)document.querySelector('[data-placement="'+key+'"]').checked=true;
       else showCover();
       dirty=true;say('Image uploaded. Save the story to apply it.');
     }finally{input.value='';input.disabled=target.disabled=false;}
   });
 }
 $('preview').onclick=()=>run(async()=>{const p=content();if(!p.image)throw Error('Add a cover photo to preview.');$('preview-content').innerHTML='<h2>'+esc(p.title)+'</h2><img src="'+esc(p.image)+'" alt="'+esc(p.alt)+'">'+p.body.map((s,i)=>'<p>'+esc(s)+'</p>'+(p.inlineImages||[]).filter(photo=>photo.afterParagraph===i+1).map(photo=>'<figure><img src="'+esc(photo.src)+'" alt="'+esc(photo.caption)+'"><figcaption>'+esc(photo.caption)+'</figcaption></figure>').join('')).join('');$('preview-content').hidden=false;$('preview-content').scrollIntoView({behavior:'smooth'});});
 window.addEventListener('beforeunload',e=>{if(dirty||pending||saving){e.preventDefault();e.returnValue='';}});
 if(location.hash.includes('error='))say('This sign-in link is invalid or expired. Request a new one.');
 if(!passwordSetup)run(async()=>{const {data,error}=await client.auth.getSession();if(error)throw error;if(data.session)await enter();});
})();
