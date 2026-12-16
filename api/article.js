const fs = require('node:fs');
const path = require('node:path');
const hero = require('../lib/article-hero.cjs');
const links = require('../js/article-links.js');
const escape = value => String(value || '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
module.exports = async function(req,res) {
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 if (!['GET','HEAD'].includes(req.method)) return res.status(405).send('Method not allowed');
 const slug = req.query.slug;
 if(typeof slug!=='string'||!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))return res.status(404).send('Story not found');
 try {
  const response=await fetch('https://itqkcgzvnzuilgadhyob.supabase.co/rest/v1/blog_posts?select=content,updated_at&status=eq.published&order=updated_at.desc',{headers:{apikey:'sb_publishable_iLglcUZZQWoAXd8Up1tZ-Q_R7o6N7kK'},signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw Error('Content service returned '+response.status);
  const posts=links.publicFeed((await response.json()).map(links.fromRow)),post=posts.find(p=>p.slug===slug||links.slug(p)===slug);
  if(!post)return res.status(404).send('This story is not available.');
  const url='https://lawyersquarters.com'+links.path(post);
  if(slug!==links.slug(post)){res.setHeader('Location',url);return res.status(308).send('Redirecting to the article.');}
  const img=new URL(post.image,'https://lawyersquarters.com/');
  if(img.protocol!=='https:')throw Error('Unsupported image');
  const metadata=`<base href="/"><link rel="canonical" href="${url}"><meta property="og:type" content="article"><meta property="og:title" content="${escape(post.title)}"><meta property="og:description" content="${escape(post.excerpt)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${escape(img.href)}"><meta property="og:image:alt" content="${escape(post.alt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(post.title)}"><meta name="twitter:image" content="${escape(img.href)}"><script>window.LQ_SERVER_POSTS=${JSON.stringify(posts).replace(/</g,'\\u003c')};</script>`;
  const html=fs.readFileSync(path.join(process.cwd(),'post.html'),'utf8').replace('<head>','<head>'+metadata).replace(/<title>.*?<\/title>/,()=>'<title>'+escape(post.title)+' | Lawyers Quarters</title>').replace(/<meta name="description"[^>]*>/,()=>'<meta name="description" content="'+escape(post.excerpt)+'">');
  res.setHeader('Content-Type','text/html; charset=utf-8');return res.status(200).send(html.replace(/<section id="lq-article-cover"[\s\S]*?<\/section>/,()=>hero(post)));
 }catch(error){console.error('Article load failed',error.message);return res.status(503).send('Stories are temporarily unavailable. Please try again.');}
};
