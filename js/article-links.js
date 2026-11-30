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
 var links={slug:function(post){return aliases[post.slug]||post.slug.toLowerCase();},path:function(post){return '/news/'+encodeURIComponent(this.slug(post));}};
 if(typeof module!=='undefined'&&module.exports)module.exports=links;
 else root.LQ_LINKS=links;
})(typeof window!=='undefined'?window:this);
