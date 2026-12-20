import json,re,shutil,os,html,urllib.parse
import bs4
SC='/tmp/claude-0/s/670197950026/scratchpad'
OUT='/home/user/amazon-report-analysis-tool/design/2gvibe-original-plus'
SRCIMG='/home/user/amazon-report-analysis-tool/design/2gvibe-preview/img'
shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT+'/img')
shutil.copytree(SC+'/live/a',OUT+'/a');shutil.copy(SC+'/live/site.css',OUT+'/site.css')
for f in os.listdir(SC+'/fonts'):
    if f.endswith('.woff2'): shutil.copy(SC+'/fonts/'+f,OUT+'/a/'+f)
y=open(SC+'/fonts/fonts.css').read()+open(SC+'/extra.css').read()
open(OUT+'/extra.css','w').write(y)
s=open('/home/user/amazon-report-analysis-tool/design/2gvibe-yellow/data.js').read()
P={x['id']:x for x in json.loads(re.search(r'GV_PRODUCTS=(\[.*?\]);\s*\nwindow',s,re.S).group(1))}
WA='https://wa.me/919445511485'
def wa(t):return WA+'?text='+urllib.parse.quote(t)
CC=f'''<div class="y-cc" role="region" aria-label="Contact 2G Vibe"><a class="y-wa" href="{wa('Hi 2G Vibe, I have a question')}" target="_blank" rel="noopener">💬 WhatsApp 94455 11485</a><a href="tel:+919445511485">📞 Call Mon–Sat 10 AM–6 PM</a><a href="mailto:care.2gvibe@gmail.com">✉ care.2gvibe@gmail.com</a><span class="y-note">Free shipping on orders ₹999+</span></div>'''
SLIDER='''<script>(function(){var g=document.getElementById('gvs');if(!g)return;var t=g.querySelector('.gvs-track'),sl=g.querySelectorAll('.gvs-slide'),d=g.querySelectorAll('.gvs-dots button'),i=0,n=sl.length;
function go(k){i=(k+n)%n;t.style.transform='translateX(-'+(i*100)+'%)';sl.forEach(function(s,j){s.classList.toggle('on',j===i)});d.forEach(function(b,j){b.classList.toggle('on',j===i)})}
d.forEach(function(b,j){b.addEventListener('click',function(e){e.preventDefault();go(j);clearInterval(tm)})});var tm=setInterval(function(){go(i+1)},5000);go(0)})();</script>'''
BAND=f'''<section class="x-band" aria-labelledby="xb-h"><div class="x-band-in"><div class="x-band-copy"><span class="x-eyebrow">New · Return Gifts</span><h2 id="xb-h">Return gifts your guests will keep</h2><p>Murugan vels, idols and wind chimes for housewarmings, weddings, festivals and poojas. Vel pack of 10 at <b>₹59.90 per piece</b>.</p><div class="x-band-cta"><a class="x-btn" href="return-gifts.html">Shop Return Gifts</a><a class="x-btn x-wa" href="{wa('Hi 2G Vibe, I need return gifts in bulk. Occasion: ___ , quantity: ___ , date: ___')}" target="_blank" rel="noopener">💬 Bulk order on WhatsApp</a></div></div><div class="x-band-img"><img src="img/71NVDg9rd1L._SL1500_-600x600.jpg" alt="Lord Murugan Vel – Pack of 10 Return Gifts"><img src="img/71YGbWaCCNL._SL1500_-600x600.jpg" alt="Kudai Murugan Idol with Golden Vel Combo"></div></div></section>'''
def page(kind):
    soup=bs4.BeautifulSoup(open(SC+'/live/index.html').read(),'lxml')
    for a in soup.find_all('a',href=True):
        h=a['href']
        if h.startswith('/') : h='https://2gvibe.com'+h
        if 'gift-collections' in h or a.get_text(strip=True).lower().startswith('gifts & return'): h='return-gifts.html'
        if h=='https://2gvibe.com/': h='index.html'
        a['href']=h
        if h.startswith('http'): a['target']='_blank';a['rel']='noopener'
    for l in soup.select('link[rel=stylesheet]'):
        if l['href']=='site.css': l.insert_after(bs4.BeautifulSoup('<link rel="stylesheet" href="extra.css">','html.parser'))
    hdr=soup.select_one('header.site-header');hdr.insert_after(bs4.BeautifulSoup(CC,'html.parser'))
    body=soup.body
    for e in soup.select('.elementor-invisible'): e['class'].remove('elementor-invisible')
    for e in soup.select('img'):
        if e.get('src','').startswith('data:'): e['src']='a/c885ee672f7b.png'
    body.append(bs4.BeautifulSoup('<div class="y-sample">SAMPLE · not live</div>','html.parser'))
    if kind=='home':
        soup.title.string='2G Vibe – Sample with Return Gifts (Home)'
        anchor=soup.select_one('.elementor-element-0c8bae2');anchor.insert_after(bs4.BeautifulSoup(BAND,'html.parser'))
        body.append(bs4.BeautifulSoup(SLIDER,'html.parser'))
    else:
        soup.title.string='Return Gifts – 2G Vibe (Sample)'
        m=soup.select_one('[data-elementor-type=wp-post]');m.clear()
        m.append(bs4.BeautifulSoup(rg_html(),'html.parser'))
        body.append(bs4.BeautifulSoup(rg_js(),'html.parser'))
        for c in ['home','page-id-13','elementor-page-13']: 
            if c in body['class']: body['class'].remove(c)
    return '<!DOCTYPE html>\n'+str(soup.html)
OCC=[('housewarming','Housewarming / Griha Pravesh',[5733,5751,5739,5715,5709,5609,5598,5528,5015,5004]),
('wedding','Wedding',[5733,5751,5715,5004]),('festival','Festivals & Golu',[5733,5739,5715,5709,5609,5598,5528,5004]),
('pooja','Pooja & Temple',[5733,5751,5745,5739,5727,5721,5715,5709]),('birthday','Birthday',[5004])]
RG=[5733,5715,5739,5745,5721,5709,5727,5751,5004,5528,5598,5015,5609]
def inr(n):
    return '₹'+(f'{n:,.2f}' if n%1 else f'{int(n):,}')
def img(p):
    f=p['images'][0]['src'].split('/',1)[1];shutil.copy(SRCIMG+'/'+f,OUT+'/img/'+f);return 'img/'+f
def card(p):
    pack=10 if p['id']==5733 else 1;pp=p['price']/pack
    occ=' '.join(k for k,_,ids in OCC if p['id'] in ids)
    stars=f'<div class="rg-stars" aria-label="Rated 5 out of 5">★★★★★ <small>(1 review)</small></div>' if p['id']==5528 else ''
    ppl=f'<div class="rg-pp"><b>{inr(pp)}</b> per piece · pack of {pack}</div>' if pack>1 else ''
    e=html.escape
    return f'''<li class="rg-card" data-id="{p['id']}" data-pp="{pp}" data-occ="{occ}">
<a class="rg-img" href="{p['url']}" target="_blank" rel="noopener"><img src="{img(p)}" alt="{e(p['name'])}" loading="lazy"></a>
<div class="rg-body"><h3><a href="{p['url']}" target="_blank" rel="noopener">{e(p['name'])}</a></h3>{stars}
<div class="rg-price">{inr(p['price'])}</div>{ppl}
<div class="rg-acts"><a class="rg-btn" href="{p['url']}" target="_blank" rel="noopener">View product</a><a class="rg-btn rg-wa" href="{wa('Hi 2G Vibe, I need '+p['name']+' as return gifts. Quantity: ___ , function date: ___')}" target="_blank" rel="noopener">Bulk? WhatsApp</a></div></div></li>'''
def rg_html():
    cards=''.join(card(P[i]) for i in RG)
    occb=''.join(f'<button class="rg-chip" data-occ="{k}" aria-pressed="false">{html.escape(n)} <small>{len(ids)}</small></button>' for k,n,ids in OCC)
    opts=''.join(f'<option>{html.escape(n)}</option>' for _,n,_ in OCC)
    gopts=''.join(f'<option>{html.escape(P[i]["name"])}</option>' for i in RG)
    v=P[5733]
    return f'''<style>
.rg{{--ink:#1E1B16;--ink2:#5B5446;--mus:#7A5600;--sun:#FFC727;--sun2:#F2B300;--butter:#FFF6D6;--line:#F1E4B8;color:var(--ink);font-family:inherit}}
.rg *{{box-sizing:border-box}} .rg-wrap{{max-width:1200px;margin:0 auto;padding:0 20px}}
.rg-hero{{background:linear-gradient(120deg,#FFF6D6,#FFE9A3);border-bottom:1px solid var(--line)}}
.rg-hero .rg-wrap{{display:grid;grid-template-columns:1.1fr 1fr;gap:32px;align-items:center;padding:48px 20px}}
.rg-crumb{{font-size:13px;color:var(--ink2);margin-bottom:14px}} .rg-crumb a{{color:var(--ink2)}}
.rg-eyebrow{{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--mus);font-weight:700}}
.rg h1{{color:var(--ink)!important;font-family:'Cormorant Garamond',Georgia,serif!important;font-weight:600;font-size:clamp(34px,4.4vw,56px);line-height:1.05;margin:10px 0 14px;color:var(--ink)}}
.rg-lead{{font-size:17px;color:var(--ink2);max-width:520px;margin:0 0 22px}}
.rg-cta{{display:flex;flex-wrap:wrap;gap:12px}}
.rg-btn{{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:11px 18px;border-radius:999px;background:var(--sun);color:var(--ink)!important;font-weight:700;font-size:14px;text-decoration:none;border:0;cursor:pointer;white-space:nowrap}}
.rg-btn:hover{{background:var(--sun2)}} .rg-btn.rg-wa{{background:#1E7A4C;color:#fff!important}} .rg-btn.rg-ghost{{background:#fff;border:1px solid var(--ink)}}
.rg-col{{display:grid;grid-template-columns:1fr 1fr;gap:12px}} .rg-col img{{width:100%;aspect-ratio:1;object-fit:cover;border-radius:18px;background:#fff;box-shadow:0 10px 30px rgba(122,86,0,.15)}} .rg-col img:first-child{{grid-row:span 2;height:100%}}
.rg-trust{{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:22px;font-size:14px;color:var(--ink2)}} .rg-trust b{{color:var(--ink)}}
.rg-sec{{padding:44px 0}} .rg h2{{font-family:'Cormorant Garamond',Georgia,serif!important;font-weight:600;font-size:clamp(26px,3vw,36px);margin:0 0 6px;color:var(--ink);text-align:center}} .rg-rule{{width:56px;height:3px;background:var(--sun);margin:10px auto 26px;border-radius:3px}}
.rg-chips{{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}}
.rg-chip{{border:1px solid var(--line);background:#fff;color:var(--ink);padding:10px 16px;border-radius:999px;font:600 14px/1 inherit;cursor:pointer}} .rg-chip small{{color:var(--mus);margin-left:4px}}
.rg-chip[aria-pressed=true]{{background:var(--ink);color:#FFE48A;border-color:var(--ink)}} .rg-chip[aria-pressed=true] small{{color:#FFE48A}}
.rg-bar{{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:30px 0 18px;flex-wrap:wrap}} .rg-bar select{{padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;font:inherit}}
.rg-grid{{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:20px}}
.rg-card{{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;transition:transform .2s,box-shadow .2s}} .rg-card:hover{{transform:translateY(-3px);box-shadow:0 12px 28px rgba(122,86,0,.14)}}
.rg-img img{{width:100%;aspect-ratio:1;object-fit:cover;display:block;background:#fff}}
.rg-body{{padding:14px;display:flex;flex-direction:column;gap:6px;flex:1}} .rg-body h3{{font-size:15px;line-height:1.35;margin:0;font-family:inherit}} .rg-body h3 a{{color:var(--ink);text-decoration:none}}
.rg-price{{font-size:18px;font-weight:800}} .rg-pp{{font-size:13px;color:var(--mus)}} .rg-pp b{{font-size:15px}} .rg-stars{{color:#B98500;font-size:14px}} .rg-stars small{{color:var(--ink2)}}
.rg-acts{{display:grid;gap:8px;margin-top:auto;padding-top:8px}} .rg-acts .rg-btn{{padding:9px 12px;font-size:13px}}
.rg-soft{{background:var(--butter);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}}
.rg-steps{{list-style:none;counter-reset:s;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:0;padding:0}}
.rg-steps li{{background:#fff;border-radius:16px;padding:20px;border:1px solid var(--line);counter-increment:s}} .rg-steps li::before{{content:counter(s);display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--sun);font-weight:800;margin-bottom:10px}} .rg-steps b{{display:block;margin-bottom:4px}} .rg-steps span{{color:var(--ink2);font-size:14px}}
.rg-quote{{margin-top:24px;background:#fff;border-radius:18px;border:1px solid var(--line);padding:20px;display:grid;grid-template-columns:repeat(5,1fr) auto;gap:12px;align-items:end}}
.rg-quote label{{display:grid;gap:6px;font-size:13px;font-weight:600}} .rg-quote input,.rg-quote select{{width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#FFFDF6}}
.rg-faq{{max-width:860px;margin:0 auto}} .rg-faq details{{background:#fff;border:1px solid var(--line);border-radius:14px;margin-bottom:10px;padding:14px 18px}} .rg-faq summary{{font-weight:700;cursor:pointer}} .rg-faq p{{margin:10px 0 0;color:var(--ink2)}}
.rg-empty{{text-align:center;padding:30px;color:var(--ink2);display:none}}
@media(max-width:1024px){{.rg-grid{{grid-template-columns:repeat(3,1fr)}}.rg-quote{{grid-template-columns:repeat(3,1fr)}}.rg-steps{{grid-template-columns:repeat(2,1fr)}}}}
@media(max-width:700px){{.rg-hero .rg-wrap{{grid-template-columns:1fr;padding:30px 16px}}.rg-grid{{grid-template-columns:repeat(2,1fr);gap:12px}}.rg-quote{{grid-template-columns:1fr 1fr}}.rg-quote .rg-btn{{grid-column:1/-1}}.rg-steps{{grid-template-columns:1fr}}.rg-body{{padding:10px}}.rg-body h3{{font-size:13px}}.rg-chips{{justify-content:flex-start;flex-wrap:nowrap;overflow-x:auto;padding-bottom:6px}}.rg-chip{{flex:none}}}}
</style>
<div class="rg">
<section class="rg-hero"><div class="rg-wrap"><div>
<nav class="rg-crumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / Return Gifts</nav>
<span class="rg-eyebrow">New · Return Gifts</span>
<h1>Return gifts your guests will keep</h1>
<p class="rg-lead">Murugan vels, idols and wind chimes for housewarmings, weddings, festivals and poojas – handpicked in Chennai.</p>
<div class="rg-cta"><a class="rg-btn" href="#rg-list">Shop return gifts</a><a class="rg-btn rg-wa" href="{wa('Hi 2G Vibe, I need return gifts in bulk. Occasion: ___ , quantity: ___ , date: ___')}" target="_blank" rel="noopener">💬 Bulk order on WhatsApp</a></div>
<div class="rg-trust"><span><b>{inr(v['price']/10)}</b> per piece – Vel pack of 10</span><span><b>Free shipping</b> on ₹999+</span><span><b>5% off</b> when you pay online</span></div>
</div><div class="rg-col"><img src="{img(v)}" alt="{html.escape(v['name'])}"><img src="{img(P[5715])}" alt="{html.escape(P[5715]['name'])}"><img src="{img(P[5004])}" alt="{html.escape(P[5004]['name'])}"></div></div></section>
<section class="rg-sec"><div class="rg-wrap">
<h2>Shop by occasion</h2><div class="rg-rule"></div>
<div class="rg-chips" id="rgOcc"><button class="rg-chip" data-occ="all" aria-pressed="true">All occasions <small>{len(RG)}</small></button>{occb}</div>
<div class="rg-chips" id="rgBud" style="margin-top:14px"><button class="rg-chip" data-b="all" aria-pressed="true">Any budget</button><button class="rg-chip" data-b="0-100" aria-pressed="false">Under ₹100 / piece</button><button class="rg-chip" data-b="250-350" aria-pressed="false">₹250–₹350</button><button class="rg-chip" data-b="400-700" aria-pressed="false">₹400–₹700</button><button class="rg-chip" data-b="700-99999" aria-pressed="false">Above ₹700</button></div>
<div class="rg-bar" id="rg-list"><span id="rgCount"></span><label>Sort <select id="rgSort"><option value="lo">Price per piece: low to high</option><option value="hi">Price per piece: high to low</option></select></label></div>
<ul class="rg-grid" id="rgGrid">{cards}</ul><p class="rg-empty" id="rgEmpty">No gifts match – try another budget, or WhatsApp us.</p>
</div></section>
<section class="rg-sec rg-soft"><div class="rg-wrap">
<h2>Ordering for a big function?</h2><div class="rg-rule"></div>
<ol class="rg-steps"><li><b>Pick your gift</b><span>Choose from the return gifts above.</span></li><li><b>Send quantity &amp; date</b><span>WhatsApp us the number of pieces, function date and pin code.</span></li><li><b>We confirm</b><span>We reply with price, stock and delivery date before you pay.</span></li><li><b>Delivered to you</b><span>Dispatched in 1–2 business days once confirmed.</span></li></ol>
<form class="rg-quote" id="rgQ" onsubmit="return false"><label>Occasion<select id="qO">{opts}</select></label><label>Gift<select id="qG">{gopts}</select></label><label>Quantity<input id="qQ" type="number" min="1" placeholder="e.g. 50"></label><label>Function date<input id="qD" type="date"></label><label>Pin code<input id="qP" inputmode="numeric" maxlength="6" placeholder="600042"></label><a class="rg-btn rg-wa" id="qS" href="{WA}" target="_blank" rel="noopener">💬 Send on WhatsApp</a></form>
</div></section>
<section class="rg-sec"><div class="rg-wrap"><h2>Return gift questions</h2><div class="rg-rule"></div><div class="rg-faq">
<details open><summary>What is in the Murugan Vel pack?</summary><p>{html.escape(v['name'])} – {inr(v['price'])} for the pack, which works out to {inr(v['price']/10)} per piece.</p></details>
<details><summary>How fast can you deliver?</summary><p>Orders are dispatched within 1–2 business days and usually delivered 3–7 business days after dispatch. For a function date, WhatsApp us first so we can confirm stock and timing.</p></details>
<details><summary>Is Cash on Delivery available?</summary><p>Yes, on eligible pin codes, with a ₹40 COD fee. Paying online avoids the fee and gives you 5% off.</p></details>
<details><summary>What if some pieces arrive damaged?</summary><p>Contact us within 48 hours of delivery with your unboxing video and photos. You can choose a free replacement (if in stock) or a refund.</p></details>
</div></div></section></div>'''
def rg_js():
    return '''<script>(function(){var occ='all',bud='all',g=document.getElementById('rgGrid'),cards=[].slice.call(g.children);
function run(){var lo=0,hi=1e9;if(bud!=='all'){var b=bud.split('-');lo=+b[0];hi=+b[1]}var n=0,s=document.getElementById('rgSort').value;
cards.sort(function(a,b){return (s==='lo'?1:-1)*(a.dataset.pp-b.dataset.pp)}).forEach(function(c){g.appendChild(c);var pp=+c.dataset.pp,ok=(occ==='all'||c.dataset.occ.split(' ').indexOf(occ)>-1)&&pp>=lo&&pp<hi;c.style.display=ok?'':'none';if(ok)n++});
document.getElementById('rgCount').textContent=n+' return gift'+(n===1?'':'s');document.getElementById('rgEmpty').style.display=n?'none':'block'}
function chips(id,attr,set){[].forEach.call(document.querySelectorAll('#'+id+' .rg-chip'),function(b){b.addEventListener('click',function(){[].forEach.call(document.querySelectorAll('#'+id+' .rg-chip'),function(x){x.setAttribute('aria-pressed',x===b)});set(b.dataset[attr]);run()})})}
chips('rgOcc','occ',function(v){occ=v});chips('rgBud','b',function(v){bud=v});document.getElementById('rgSort').addEventListener('change',run);
function q(){var t='Hi 2G Vibe, bulk return gift enquiry:\\nOccasion: '+qO.value+'\\nGift: '+qG.value+'\\nQuantity: '+(qQ.value||'___')+'\\nFunction date: '+(qD.value||'___')+'\\nPin code: '+(qP.value||'___');qS.href='https://wa.me/919445511485?text='+encodeURIComponent(t)}
['qO','qG','qQ','qD','qP'].forEach(function(i){document.getElementById(i).addEventListener('input',q);document.getElementById(i).addEventListener('change',q)});q();run()})();</script>'''
open(OUT+'/index.html','w').write(page('home'))
open(OUT+'/return-gifts.html','w').write(page('rg'))
print('built')
