require('./public-layout.cjs');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const hero = require('../lib/article-hero.cjs');
const links = require('../js/article-links.js');
const root = path.resolve(__dirname, '..');
const context = { window: {LQ_LINKS:links}, document: { addEventListener() {} } };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'js/pusg-story.js'), 'utf8'), context);
vm.runInContext(fs.readFileSync(path.join(root, 'js/niss-story.js'), 'utf8'), context);
const source = fs.readFileSync(path.join(root, 'js/lq-posts.js'), 'utf8').replace('    document.addEventListener("DOMContentLoaded", function () {', '    window.sharingPosts = posts;\n    document.addEventListener("DOMContentLoaded", function () {');
vm.runInContext(source, context);
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const template = fs.readFileSync(path.join(root,'post.html'),'utf8');
fs.mkdirSync(path.join(root,'stories'),{recursive:true});
const redirects=["/admin","/admin/","/dashboard","/dashboard/","/admin/login","/admin/login/","/admin/dashboard","/admin/dashboard/","/admin-dashboard","/admin-dashboard/","/admin-dashboard.html","/admin-dashboard.html/","/dashboard.html","/dashboard.html/","/Admin","/Admin/","/Admin.html","/Admin.html/","/ADMIN","/ADMIN/","/login","/login/","/login.html","/login.html/"].map(source=>({source,destination:'/admin.html',permanent:false}));
for(const post of context.window.sharingPosts){
 const url = 'https://lawyersquarters.com'+links.path(post);
 const image = new URL(post.image,'https://lawyersquarters.com/').href;
 const metadata = `<base href="/">\n<link rel="canonical" href="${url}">\n<meta property="og:type" content="article">\n<meta property="og:site_name" content="Lawyers Quarters">\n<meta property="og:title" content="${escape(post.title)}">\n<meta property="og:description" content="${escape(post.excerpt)}">\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${image}">\n<meta property="og:image:alt" content="${escape(post.alt)}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${escape(post.title)}">\n<meta name="twitter:description" content="${escape(post.excerpt)}">\n<meta name="twitter:image" content="${image}">`;
 const html=template.replace('<head>','<head>\n'+metadata).replace(/<title>.*?<\/title>/,`<title>${escape(post.title)} | Lawyers Quarters</title>`).replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${escape(post.excerpt)}">`);
 const output = path.join(root,'stories',post.slug+'.html');
 // Static files outrank rewrites on Vercel. Keep local previews, but let the
 // live article endpoint own every published URL in production.
 if (process.env.VERCEL === '1') { if (fs.existsSync(output)) fs.unlinkSync(output); }
 else fs.writeFileSync(output,html.replace(/<section id="lq-article-cover"[\s\S]*?<\/section>/,()=>hero(post)));
 redirects.push({source:'/post.html',has:[{type:'query',key:'slug',value:post.slug}],destination:links.path(post),permanent:true});
 redirects.push({source:'/stories/'+post.slug+'.html',destination:links.path(post),permanent:true});
}
redirects.push({source:'/stories/:slug.html',destination:'/news/:slug',permanent:true});
fs.writeFileSync(path.join(root,'vercel.json'),JSON.stringify({buildCommand:'node scripts/build-sharing.cjs',outputDirectory:'.',functions:{'api/article.js':{includeFiles:'post.html'}},rewrites:[{source:'/news/:slug',destination:'/api/article?slug=:slug'}],headers:[{source:'/admin.html',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'},{key:'Cache-Control',value:'no-store'}]}],redirects},null,2)+'\n');
console.log(`Built ${context.window.sharingPosts.length} article previews and ${redirects.length} redirects.`);
