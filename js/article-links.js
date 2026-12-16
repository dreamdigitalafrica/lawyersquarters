(function(root){
 'use strict';
 var aliases={
  'niss-eimc-19-graduation-joseph-obule-odama':'niss-eimc-19',
  'prada-uzodimma-law-school-scholarship-2026':'pusg-2026',
  'from-the-editors-desk':'editors-desk',
  'prada-uzodimma-30-and-rising':'prada-uzodimma',
  'proactive-bar-afam-osigwe':'afam-osigwe',
  'nba-sbl-business-law-conference':'nba-sbl',
  'nba-agc-2025-enugu-destinations':'agc-enugu-2025',
  'nba-agc-2026-port-harcourt':'agc-2026',
  'beyond-limits-legal-practice':'beyond-limits',
  'legal-tech-exhibition-marketplace':'legal-tech',
  'culture-community-moments':'culture',
  'welfare-watch-access-support':'welfare',
  'politics-public-accountability':'accountability',
  'yoruba-culture-language-watch':'yoruba-culture',
  'security-abia-raids':'abia-security'
 };
 var links={slug:function(post){return aliases[post.slug]||post.slug.toLowerCase();},path:function(post){return (root.location?.protocol==='file:'?'post.html?slug=':'/news/')+encodeURIComponent(this.slug(post));}};
 const retired=new Set(['from-the-editors-desk','proactive-bar-afam-osigwe','nba-sbl-business-law-conference','nba-agc-2025-enugu-destinations','nba-agc-2026-port-harcourt','beyond-limits-legal-practice','legal-tech-exhibition-marketplace','culture-community-moments','welfare-watch-access-support','politics-public-accountability','yoruba-culture-language-watch','security-abia-raids']);
 const zone={timeZone:'Africa/Lagos'};
 const day=new Intl.DateTimeFormat('en-CA',{...zone,year:'numeric',month:'2-digit',day:'2-digit'});
 const stamp=new Intl.DateTimeFormat('en-GB',{...zone,day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 links.today=(date=new Date())=>day.format(date);
 links.fromRow=row=>({...row.content,updatedAt:row.updated_at});
 links.timestamps=(post,full=false)=>{
   const time=post.publishedAt||post.updatedAt;
   if(!time||!Number.isFinite(Date.parse(time)))return post.date;
   const formatted=value=>stamp.format(new Date(value))+' WAT';
   const label=(post.publishedAt?'Published ':'Updated ')+formatted(time);
   if(!full)return label;
   if(!post.publishedAt)return post.date+' · '+label;
   return Date.parse(post.updatedAt)>Date.parse(time)?label+' · Updated '+formatted(post.updatedAt):label;
 };
 links.publicFeed=posts=>posts.filter(p=>!retired.has(p.slug)).sort((a,b)=>
   (Date.parse(b.date)||0)-(Date.parse(a.date)||0)||
   (Date.parse(b.publishedAt)||0)-(Date.parse(a.publishedAt)||0));
 if(typeof module!=='undefined'&&module.exports)module.exports=links;
 else root.LQ_LINKS=links;
})(typeof window!=='undefined'?window:this);
