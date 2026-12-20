import json,re,shutil,os,html,urllib.parse,bs4
SC='/tmp/claude-0/s/670197950026/scratchpad';F=SC+'/full'
OUT='/home/user/amazon-report-analysis-tool/design/2gvibe-full-sample'
SRCIMG='/home/user/amazon-report-analysis-tool/design/2gvibe-preview/img'
shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT+'/img')
shutil.copytree(F+'/a',OUT+'/a')
for f in os.listdir(F):
    if f.endswith('.css'):shutil.copy(F+'/'+f,OUT+'/'+f)
for f in os.listdir(SC+'/fonts'):
    if f.endswith('.woff2'):shutil.copy(SC+'/fonts/'+f,OUT+'/a/'+f)
open(OUT+'/extra.css','w').write(open(SC+'/fonts/fonts.css').read()+open(SC+'/extra.css').read())
pages=json.load(open(F+'/pages.json'))
def fname(u):
    p=urllib.parse.urlparse(u).path.strip('/')
    return 'index.html' if not p else p.replace('/','-')+'.html'
MAP={u:fname(u) for u in pages}
def norm(h):
    try:
        x=urllib.parse.urlparse(urllib.parse.urljoin('https://2gvibe.com/',h))
        if x.netloc.replace('www.','')!='2gvibe.com':return None
        p=x.path if x.path.endswith('/') else x.path+'/'
        return 'https://2gvibe.com'+p,x.query,x.fragment
    except Exception:return None
s=open('/home/user/amazon-report-analysis-tool/design/2gvibe-yellow/data.js').read()
P={x['id']:x for x in json.loads(re.search(r'GV_PRODUCTS=(\[.*?\]);\s*\nwindow',s,re.S).group(1))}
for x in P.values(): x['url']=MAP.get(x['url'],x['url'])
WA='https://wa.me/919445511485'
def wa(t):return WA+'?text='+urllib.parse.quote(t)
CC=f'''<div class="y-cc" role="region" aria-label="Contact 2G Vibe"><a class="y-wa" href="{wa('Hi 2G Vibe, I have a question')}" target="_blank" rel="noopener">💬 WhatsApp 94455 11485</a><a href="tel:+919445511485">📞 Call Mon–Sat 10 AM–6 PM</a><a href="mailto:care.2gvibe@gmail.com">✉ care.2gvibe@gmail.com</a><span class="y-note">Free shipping on orders ₹999+</span></div>'''
# reuse RG builders from build_orig
ns={}
src=open(SC+'/build/build_orig.py').read()
src=src[src.index('OCC=['):src.index("open(OUT+'/index.html'")]
ns.update(dict(P=P,wa=wa,WA=WA,html=html,shutil=shutil,OUT=OUT,SRCIMG=SRCIMG,json=json,re=re))
exec(src,ns)
BAND=f'''<section class="x-band" aria-labelledby="xb-h"><div class="x-band-in"><div class="x-band-copy"><span class="x-eyebrow">New · Return Gifts</span><h2 id="xb-h">Return gifts your guests will keep</h2><p>Murugan vels, idols and wind chimes for housewarmings, weddings, festivals and poojas. Vel pack of 10 at <b>₹59.90 per piece</b>.</p><div class="x-band-cta"><a class="x-btn" href="return-gifts.html">Shop Return Gifts</a><a class="x-btn x-wa" href="{wa('Hi 2G Vibe, I need return gifts in bulk. Occasion: ___ , quantity: ___ , date: ___')}" target="_blank" rel="noopener">💬 Bulk order on WhatsApp</a></div></div><div class="x-band-img"><img src="img/71NVDg9rd1L._SL1500_-600x600.jpg" alt="Lord Murugan Vel – Pack of 10 Return Gifts"><img src="img/71YGbWaCCNL._SL1500_-600x600.jpg" alt="Kudai Murugan Idol with Golden Vel Combo"></div></div></section>'''
for i in (5733,5715): ns['img'](P[i])
SLIDER=open(SC+'/build/build_orig.py').read().split("SLIDER='''")[1].split("'''")[0]
logo=None
PDP='''<script>(function(){var g=document.querySelector('.main-product-image');if(!g)return;var t=g.querySelector('.gv-track'),s=g.querySelectorAll('.gv-slide'),d=g.querySelectorAll('.gv-dots button'),th=document.querySelectorAll('.product-thumbnails .thumb'),c=g.querySelector('.gv-counter'),pv=g.querySelector('.gv-prev'),nx=g.querySelector('.gv-next'),i=0,n=s.length;
function go(k){i=Math.max(0,Math.min(n-1,k));t.style.transform='translateX(-'+(i*100)+'%)';d.forEach(function(b,j){b.classList.toggle('active',j===i)});th.forEach(function(b,j){b.classList.toggle('active',j===i)});if(c)c.textContent=(i+1)+' / '+n;if(pv)pv.disabled=i===0;if(nx)nx.disabled=i===n-1}
if(pv)pv.onclick=function(){go(i-1)};if(nx)nx.onclick=function(){go(i+1)};d.forEach(function(b,j){b.onclick=function(){go(j)}});th.forEach(function(b,j){b.style.cursor='pointer';b.onclick=function(){go(j)}});
document.querySelectorAll('.tg-qty-btn, .qty-btn').forEach(function(b){b.addEventListener('click',function(){var q=b.parentElement.querySelector('input');if(!q)return;var v=+q.value||1;q.value=Math.max(1,/[+]|plus|inc/i.test(b.textContent+b.className)?v+1:v-1)})})})();</script>'''
def fix(soup,me):
    global logo
    for a in soup.find_all('a',href=True):
        h=a['href'];n=norm(h)
        if h.startswith(('mailto:','tel:','javascript:')):continue
        if n is None:
            if h.startswith('#'):continue
            a['target']='_blank';a['rel']='noopener';continue
        u,q,fr=n
        txt=a.get_text(' ',strip=True).lower()
        if 'gift-collections' in u or txt.startswith('gifts & return'):a['href']='return-gifts.html';a.attrs.pop('target',None);continue
        if u in MAP and not q:a['href']=MAP[u]+('#'+fr if fr else '');a.attrs.pop('target',None);continue
        if u+'' in MAP and q and 'add-to-cart' not in q:a['href']=MAP[u];continue
        a['href']=u+('?'+q if q else '')+('#'+fr if fr else '');a['target']='_blank';a['rel']='noopener'
    for f in soup.find_all('form'):
        f['onsubmit']='return false'
    for e in soup.select('img'):
        if e.get('src','').startswith('data:') or not e.get('src'):
            if logo:e['src']=logo
    for l in soup.select('link[rel=stylesheet]'):
        if l['href'].startswith('css-'):l.insert_after(bs4.BeautifulSoup('<link rel="stylesheet" href="extra.css">','html.parser'));break
    h=soup.select_one('header.site-header')
    if h:h.insert_after(bs4.BeautifulSoup(CC,'html.parser'))
    soup.body.append(bs4.BeautifulSoup('<div class="y-sample">SAMPLE · not live</div>','html.parser'))
for u,f in pages.items():
    soup=bs4.BeautifulSoup(open(F+'/raw/'+f).read(),'lxml')
    if logo is None:
        l=soup.select_one('img.custom-logo');logo=l['src'] if l else None
    fix(soup,u)
    if '/product/' in u:
        soup.body.append(bs4.BeautifulSoup(PDP+'<script>(function(){var L=%s;document.querySelectorAll(".single_add_to_cart_button,.tg-add,.tg-buynow,button[name=add-to-cart],.gv-sc-btn").forEach(function(b){b.addEventListener("click",function(e){e.preventDefault();window.open(L,"_blank","noopener")})})})();</script>' % json.dumps(u),'html.parser'))
    for v in soup.select('.w-view-more-button'):
        nxt={'shop.html':'shop-page-2.html','shop-page-2.html':'shop-page-3.html','product-category-spiritual-religious.html':'product-category-spiritual-religious-page-2.html'}.get(MAP[u])
        v.replace_with(bs4.BeautifulSoup(f'<a class="w-view-more-button products-archive button" style="display:inline-flex" href="{nxt}">View more</a>' if nxt else '','html.parser'))
    if MAP[u]=='index.html':
        a=soup.select_one('.elementor-element-0c8bae2');a.insert_after(bs4.BeautifulSoup(BAND,'html.parser'))
        soup.body.append(bs4.BeautifulSoup(SLIDER,'html.parser'))
        home=str(soup)
    open(OUT+'/'+MAP[u],'w').write('<!DOCTYPE html>\n'+str(soup.html))
# return gifts page from home raw
soup=bs4.BeautifulSoup(open(F+'/raw/'+pages['https://2gvibe.com/']).read(),'lxml');fix(soup,'rg')
soup.title.string='Return Gifts – 2G Vibe (Sample)'
m=soup.select_one('[data-elementor-type=wp-post]');m.clear();m.append(bs4.BeautifulSoup(ns['rg_html'](),'html.parser'))
soup.body.append(bs4.BeautifulSoup(ns['rg_js'](),'html.parser'))
for c in ['home','page-id-13','elementor-page-13']:
    if c in soup.body['class']:soup.body['class'].remove(c)
# rg links: make product links local (already via P url), remove target on local
for a in soup.select('.rg a[href$=".html"]'):a.attrs.pop('target',None)
open(OUT+'/return-gifts.html','w').write('<!DOCTYPE html>\n'+str(soup.html))
json.dump(MAP,open(OUT+'/../2gvibe-full-sample-pages.json','w'),indent=1)
print(len(MAP)+1,'pages')
