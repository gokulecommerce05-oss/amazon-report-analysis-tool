// Snapshot many pages of 2gvibe.com into one folder with shared assets. Read-only GET requests.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const crypto=require('crypto');
const OUT=process.argv[2];const START=['https://2gvibe.com/','https://2gvibe.com/shop/'];const MAX=+process.argv[3]||80;
const SKIP=/\/(cart|checkout|my-account|wishlist|wp-admin|wp-json|feed|wp-login|comments)\b|add-to-cart|\?|#|\.(jpg|png|pdf|xml|webp)$/i;
fs.mkdirSync(OUT+'/a',{recursive:true});fs.mkdirSync(OUT+'/raw',{recursive:true});
const norm=u=>{try{const x=new URL(u);if(!/^(www\.)?2gvibe\.com$/.test(x.hostname))return null;x.hash='';x.search='';x.hostname='2gvibe.com';x.protocol='https:';let s=x.href;if(!s.endsWith('/'))s+='/';return s}catch(e){return null}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:900}});
const assets=new Map();const loc=(u,base)=>{try{const abs=new URL(u.replace(/&amp;/g,'&'),base).href;if(abs.startsWith('data:'))return null;if(!assets.has(abs)){const ext=(path.extname(new URL(abs).pathname)||'.bin').slice(0,6);assets.set(abs,'a/'+crypto.createHash('md5').update(abs).digest('hex').slice(0,12)+ext)}return assets.get(abs)}catch(e){return null}};
const queue=[...START],seen=new Set(START),pages={};const cssSeen=new Map();let allcss='';
while(queue.length&&Object.keys(pages).length<MAX){const url=queue.shift();const p=await ctx.newPage();
 try{const r=await p.goto(url,{waitUntil:'networkidle',timeout:60000}).catch(()=>null);
 if(!r||r.status()>=400){console.log('SKIP',r&&r.status(),url);await p.close();continue}
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,100))}window.scrollTo(0,0)});await p.waitForTimeout(1500);
 const d=await p.evaluate(()=>{const css=[];for(const s of document.styleSheets){try{css.push({href:s.href,text:[...s.cssRules].map(r=>r.cssText).join('\n')})}catch(e){}}
  const links=[...document.querySelectorAll('a[href]')].map(a=>a.href);
  document.querySelectorAll('img').forEach(i=>{const u=i.currentSrc||i.src;if(u&&!u.startsWith('data:')){i.setAttribute('src',u)}else if(i.dataset.src){i.setAttribute('src',i.dataset.src)}i.removeAttribute('srcset');i.removeAttribute('sizes');i.removeAttribute('loading');i.removeAttribute('data-srcset')});
  document.querySelectorAll('source').forEach(s=>s.remove());
  document.querySelectorAll('script,link[rel=stylesheet],style,link[rel=preload],link[rel=modulepreload],noscript,iframe').forEach(e=>e.remove());
  document.querySelectorAll('.elementor-invisible').forEach(e=>e.classList.remove('elementor-invisible'));
  return {css,links,html:document.documentElement.outerHTML}});
 const key=crypto.createHash('md5').update(d.css.map(c=>c.href||c.text.slice(0,200)).join('|')).digest('hex').slice(0,8);
 let css='';for(const s of d.css){css+=s.text.replace(/url\((['"]?)([^'")]+)\1\)/g,(m,q,u)=>{if(u.startsWith('data:'))return m;const l=loc(u,s.href||url);return l?`url(${l})`:m})+'\n'}
 const cf='css-'+crypto.createHash('md5').update(css).digest('hex').slice(0,10)+'.css';if(!fs.existsSync(OUT+'/'+cf))fs.writeFileSync(OUT+'/'+cf,css);
 let html=d.html.replace(/(<img[^>]*?\ssrc=")([^"]+)"/g,(m,a,u)=>{const l=loc(u,url);return l?a+l+'"':m}).replace(/url\((&quot;|['"]?)([^'")&]+)\1\)/g,(m,q,u)=>{const l=loc(u,url);return l?`url(${l})`:m});
 html=html.replace('</head>',`<link rel="stylesheet" href="${cf}"></head>`);
 const f=crypto.createHash('md5').update(url).digest('hex').slice(0,10)+'.html';fs.writeFileSync(OUT+'/raw/'+f,'<!DOCTYPE html>\n'+html);pages[url]=f;console.log('OK',Object.keys(pages).length,url);
 for(const l of d.links){const n=norm(l);if(n&&!seen.has(n)&&!SKIP.test(new URL(l).pathname+(new URL(l).search?'?':''))&&!SKIP.test(l)){seen.add(n);queue.push(n)}}
 }catch(e){console.log('ERR',url,e.message)}await p.close()}
fs.writeFileSync(OUT+'/pages.json',JSON.stringify(pages,null,1));
let ok=0,bad=0;for(const [u,f] of assets){if(fs.existsSync(OUT+'/'+f)){ok++;continue}try{const r=await ctx.request.get(u,{timeout:30000});if(r.ok()){fs.writeFileSync(OUT+'/'+f,await r.body());ok++}else bad++}catch(e){bad++}}
console.log('pages',Object.keys(pages).length,'assets',ok,'bad',bad,'left in queue',queue.length);await b.close()})();
