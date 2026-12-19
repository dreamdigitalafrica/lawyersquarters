// The homepage is the single source for the public masthead, assets and footer.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name + '.html'), 'utf8');
const home = read('index');
const extract = (html, pattern) => {
  const match = html.match(pattern);
  if (!match) throw new Error('Missing public layout section: ' + pattern);
  return match[0];
};
const footer = extract(home, /<aside class="advert-placement"[\s\S]*?<\/footer>/);
const header = extract(home, /<header class="press-head">[\s\S]*?<\/header>/)
  .replace('href="#latest" aria-current="page"', 'href="index.html#latest"');
const assets = extract(home, /<link rel="shortcut icon"[\s\S]*?<\/head>/);
for (const page of ['posts','post','magazine','gallery','about','editor','resources','policies','enquiries']) {
  const source = read(page);
  const active = ({post:'posts',editor:'about'})[page] || page;
  const menu = header.replace('href="'+active+'.html"', 'href="'+active+'.html" aria-current="page"');
  const content = source.split('</header>').pop().split(/<aside class="advert-placement"|<footer/)[0].trim()
    .replace(/^<div class="page-panel">\s*|\s*<\/div>$/g,'')
    .replace('<a href="index.html">← Lawyers’ Quarters</a>', '');
  const tail = source.slice(source.lastIndexOf('</footer>')+9)
    .replace(/<script src="js\/(cms-config|article-links)\.js"><\/script>/g,'');
  const pageFooter = page==='editor' ? footer.replace('href="editor.html">Read his full profile', 'href="magazine.html">Explore the magazine') : footer;
  const html = source.slice(0, source.indexOf('</title>')+8)
    .replace(/<meta name="theme-color"[^>]*>/,'')
    .replace(/<style>[\s\S]*?<\/style>/g,'').replace(/[ \t]+$/gm,'').trimEnd()
    + '\n<meta name="theme-color" content="#781c38">\n'+assets
    + '\n<body class="lq-template">\n'+menu+'\n<div class="page-panel">\n'
    + content+'\n</div>\n'+pageFooter+tail;
  if (!content.includes('<main') || !content.includes('</main>')) throw Error(page);
  if (source !== html) fs.writeFileSync(path.join(root, page+'.html'), html);
}
