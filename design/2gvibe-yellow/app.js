/* 2G Vibe redesign preview – static, hash-routed. All product data comes from data.js (live store snapshot). */
(function(){
const P = window.GV_PRODUCTS, CATS = window.GV_CATS;
const byId = id => P.find(p => p.id === id);
const mainCat = p => ['wind-chimes','murugan-idols-vel','car-dashboard-god-idols','spiritual-religious'].find(c => p.cats.includes(c)) || p.cats[0];
const catName = s => (CATS.find(c => c.slug === s) || {}).name || s;
const inr = n => '₹' + n.toLocaleString('en-IN', {minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2});
const $ = (s, el = document) => el.querySelector(s);
const main = $('#main');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Image picks: clean lifestyle shots from the store's own product galleries */
const IMG = {
  hero: byId(5015).images[0].src,
  story: byId(5727).images[3].src,
  giftA: byId(5733).images[1].src,
  giftB: byId(5004).images[0].src,
};
const BEST = [5004, 5609, 5528, 5015];               /* the current site's own "Our Best Sellers" picks */
const FEATURE = 5528;                                /* Butterfly chime: full specs + a genuine review */
const REVIEWS = [ /* genuine reviews from the WooCommerce store */
  {product: 5528, rating: 5, name: 'Vivek', date: '11 Nov 2026', text: "Last week I was buy this product. This vinch sound is feel good and it's create the positive vibe ...when I enter in my room....i fixed this vinch on my room entrence so if anyone enter in my room, I can know easily with this sound"},
];
let wish; try { wish = new Set(JSON.parse(localStorage.getItem('gv-wish') || '[]')); } catch(e) { wish = new Set(); }
const saveWish = () => { try { localStorage.setItem('gv-wish', JSON.stringify([...wish])); } catch(e) {} };
let cart = 0;

const ic = {
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
  ret:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5h16v11H8l-4 4z"/></svg>',
  card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
};

function stars(p){
  if (!p.reviews) return '';
  return `<span class="stars" aria-label="Rated ${p.rating.toFixed(1)} out of 5 from ${p.reviews} review${p.reviews>1?'s':''}"><i aria-hidden="true">★★★★★</i>${p.rating.toFixed(1)} (${p.reviews})</span>`;
}
function price(p){
  return `<span class="price">${inr(p.price)}${p.regular > p.price ? `<s>${inr(p.regular)}</s>` : ''}</span>`;
}
function card(p){
  const alt = p.images[1];
  return `<article class="card">
    <a class="card-media" href="#product-${p.id}" aria-label="${esc(p.name)}">
      <img src="${p.images[0].src}" alt="${esc(p.images[0].alt)}" loading="lazy" width="600" height="600">
      ${alt ? `<img class="alt" src="${alt.src}" alt="" loading="lazy">` : ''}
    </a>
    <button class="wish" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${wish.has(p.id)}" data-wish="${p.id}">${ic.heart}</button>
    <button class="qv" data-qv="${p.id}">Quick view</button>
    <div class="card-body">
      <span class="card-cat">${esc(catName(mainCat(p)))}</span>
      <a href="#product-${p.id}" class="card-title">${esc(p.name)}</a>
      ${stars(p) || '<span class="no-rev"></span>'}
      <div class="card-foot">${price(p)}<button class="btn btn-ghost" data-add="${p.id}">Add to cart</button></div>
    </div>
  </article>`;
}

/* ---------- HOME (follows the current 2gvibe.com section order, light yellow theme) ---------- */
const SLIDES = [ /* the live site's own hero slide titles */
  {t:'Sounds of <em>Peace</em>', s:'Wind chimes from ₹699', img: byId(5015).images[0].src, alt:'Golden Love wind chimes in a garden', href:'#shop-wind-chimes', cta:'Shop wind chimes'},
  {t:'Gifts of <em>Blessings</em>', s:'Return gifts – Murugan Vel pack of 10 for ₹599', img: byId(5733).images[1].src, alt:'Lord Murugan Vel return gifts', href:'#return-gifts', cta:'Shop return gifts'},
  {t:'Chimes for <em>Positive Energy</em>', s:'Vastu & feng shui wind chimes', img: byId(5004).images[0].src, alt:'Elephant wind chime with golden pipes and bells', href:'#shop-vastu-feng-shui', cta:'Shop vastu chimes'},
];
function home(){
  const idols = [5751, 5745, 5739, 5733];
  const tiles = [
    ['#return-gifts','Return Gifts', byId(5733).images[1].src, 'New'],
    ['#shop-wind-chimes','Wind Chimes', byId(5528).images[0].src],
    ['#shop-spiritual-religious','God Idols & Pooja Décor', byId(5751).images[0].src],
    ['#shop-car-dashboard-god-idols','Car Dashboard Idols', byId(5739).images[0].src],
  ];
  return `
  <section class="y-hero" aria-labelledby="h1">
    <div class="wrap y-hero-in">
      <div class="y-slides" id="slides" aria-roledescription="carousel">
        ${SLIDES.map((s,i)=>`<div class="y-slide" role="group" aria-label="Slide ${i+1} of ${SLIDES.length}">
          <div class="y-slide-copy"><span class="eyebrow">2G Vibe · Chennai</span>
            ${i===0?`<h1 id="h1">${s.t}</h1>`:`<h2 class="h1like">${s.t}</h2>`}
            <p class="lead">${s.s}</p>
            <div class="hero-ctas"><a class="btn btn-primary" href="${s.href}">${s.cta}</a><a class="btn btn-ghost" href="https://wa.me/919445511485">WhatsApp us</a></div></div>
          <div class="y-slide-img"><img src="${s.img}" alt="${esc(s.alt)}" ${i?'loading="lazy"':'fetchpriority="high"'}></div></div>`).join('')}
      </div>
      <div class="y-dots"><button aria-label="Previous slide" data-slide="-1">‹</button>${SLIDES.map((_,i)=>`<span data-dot="${i}"></span>`).join('')}<button aria-label="Next slide" data-slide="1">›</button></div>
    </div>
  </section>

  <section class="y-connect" aria-label="Talk to us">
    <div class="wrap y-connect-in">
      <a href="https://wa.me/919445511485">${ic.chat}<span><b>WhatsApp</b>+91 94455 11485</span></a>
      <a href="tel:+919445511485">${ic.phone}<span><b>Call us</b>Mon–Sat, 10 AM – 6 PM</span></a>
      <a href="mailto:care.2gvibe@gmail.com">${ic.mail}<span><b>Email</b>care.2gvibe@gmail.com</span></a>
      <span>${ic.truck}<span><b>Free shipping ₹999+</b>Dispatched in 1–2 days</span></span>
    </div>
  </section>

  <section class="sec" aria-labelledby="h-cat">
    <div class="wrap">
      <div class="sec-head center"><div><h2 id="h-cat">Shop by Category</h2><div class="rule"></div></div></div>
      <div class="cats">${tiles.map(([h,n,img,tag]) => `
        <a class="cat y-cat" href="${h}"><img src="${img}" alt="" loading="lazy">${tag?`<span class="y-tag">${tag}</span>`:''}<div class="cat-label"><h3>${esc(n)}</h3><small>Shop now →</small></div></a>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec" style="padding-top:0" aria-labelledby="h-best">
    <div class="wrap">
      <div class="sec-head center"><div><h2 id="h-best">Our Best Sellers</h2><div class="rule"></div></div></div>
      <div class="grid">${BEST.map(id => card(byId(id))).join('')}</div>
    </div>
  </section>

  <section class="wrap" aria-labelledby="h-offer">
    <div class="y-offer">
      <div><span class="eyebrow">New here?</span><h2 id="h-offer">₹100 off your first order</h2><p style="margin:6px 0 0">Use code <b class="y-code">FIRST100</b> on orders of ₹699 and above.</p></div>
      <a class="btn btn-dark" href="#shop">Shop now</a>
    </div>
  </section>

  <section class="sec" aria-labelledby="h-rg">
    <div class="wrap y-rg-band">
      <div class="y-rg-img"><img src="${byId(5733).images[0].src}" alt="Murugan Vel return gift pack of 10" loading="lazy"></div>
      <div style="display:grid;gap:18px;align-content:center">
        <span class="eyebrow">New category</span>
        <h2 id="h-rg">Return Gifts for every function</h2>
        <p class="lead">Housewarming, weddings, Golu and pooja – blessings your guests take home. Ordering for many guests? Tell us the quantity on WhatsApp.</p>
        <div class="occasions">${OCC.map(o=>`<a class="chip" href="#return-gifts" data-occ-go="${o.k}">${o.n}</a>`).join('')}</div>
        <div class="hero-ctas"><a class="btn btn-primary" href="#return-gifts">Shop Return Gifts</a><a class="btn btn-ghost" href="${bulkWA()}">Bulk order on WhatsApp</a></div>
      </div>
    </div>
  </section>

  <section class="sec" style="padding-top:0" aria-labelledby="h-idol">
    <div class="wrap">
      <div class="sec-head center"><div><h2 id="h-idol">Pooja &amp; Car Idols</h2><div class="rule"></div></div></div>
      <div class="grid">${idols.map(id => card(byId(id))).join('')}</div>
    </div>
  </section>

  <section class="sec y-soft" aria-labelledby="h-story">
    <div class="wrap story">
      <img src="${IMG.story}" alt="Lord Murugan idol with kudai on a home altar" loading="lazy">
      <div style="display:grid;gap:20px">
        <span class="eyebrow">Our Story</span>
        <h2 id="h-story">Started in Chennai in 2025</h2>
        <p class="lead">2G Vibe began with a simple aim: quality pieces that bring calm and blessings into everyday life, with honest descriptions, clear pricing and straightforward policies. Every item is inspected before it is listed.</p>
        ${REVIEWS.map(r=>`<figure class="review" style="margin:0"><span class="stars"><i aria-hidden="true">★★★★★</i>${r.rating}.0 · verified buyer</span><p>“${esc(r.text)}”</p><footer><b style="font-weight:500;color:var(--charcoal)">${esc(r.name)}</b> · ${esc(byId(r.product).name)}</footer></figure>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec" aria-labelledby="h-contact">
    <div class="wrap">
      <div class="sec-head center"><div><h2 id="h-contact">Contact Us</h2><div class="rule"></div><p class="muted" style="margin:12px 0 0">Real people, Monday to Saturday, 10 AM – 6 PM</p></div></div>
      <div class="y-contact">
        <a class="y-cc y-cc-wa" href="https://wa.me/919445511485">${ic.chat}<b>WhatsApp</b><span>+91 94455 11485</span><em>Fastest reply</em></a>
        <a class="y-cc" href="tel:+919445511485">${ic.phone}<b>Call</b><span>94455 11485</span></a>
        <a class="y-cc" href="mailto:care.2gvibe@gmail.com">${ic.mail}<b>Email</b><span>care.2gvibe@gmail.com</span></a>
        <div class="y-cc">${ic.pin}<b>Visit / write</b><span>14/4A, Orandi Amman Kovil Street, Velachery, Chennai 600042</span></div>
      </div>
    </div>
  </section>`;
}

/* ---------- RETURN GIFTS (new category) ---------- */
/* Occasion tags come only from words in each product's own live description. */
const OCC = [
  {k:'housewarming', n:'Housewarming / Griha Pravesh', ids:[5733,5751,5739,5715,5709,5609,5598,5528,5015,5004]},
  {k:'wedding', n:'Wedding', ids:[5733,5751,5715,5004]},
  {k:'festival', n:'Festivals & Golu', ids:[5733,5739,5715,5709,5609,5598,5528,5004]},
  {k:'pooja', n:'Pooja & Temple', ids:[5733,5751,5745,5739,5727,5721,5715,5709]},
  {k:'birthday', n:'Birthday', ids:[5004]},
];
const RG_IDS = [5733,5715,5739,5745,5721,5709,5727,5751,5004,5528,5598,5015,5609];
const perPiece = p => p.id===5733 ? {pp: p.price/10, pack: 10} : {pp: p.price, pack: 1};
const BUDGET = {all:['Any budget',()=>true], u100:['Under ₹100 / piece',p=>perPiece(p).pp<100], b350:['₹250 – ₹350 / piece',p=>perPiece(p).pp>=250&&perPiece(p).pp<=350], b600:['₹400 – ₹700 / piece',p=>perPiece(p).pp>=400&&perPiece(p).pp<=700], o700:['Above ₹700',p=>perPiece(p).pp>700]};
const rg = {occ:'all', budget:'all', sort:'pp'};
function bulkWA(p){ return 'https://wa.me/919445511485?text='+encodeURIComponent(p?`Hi 2G Vibe, I need ${p.name} as return gifts. Quantity: __ pieces. Function date: __. City/pin code: __.`:'Hi 2G Vibe, I need return gifts. Occasion: __. Quantity: __ pieces. Function date: __. City/pin code: __.'); }
function rgCard(p){
  const {pp,pack} = perPiece(p);
  const occ = OCC.filter(o=>o.ids.includes(p.id)).map(o=>o.n.split(' /')[0]).slice(0,2);
  return `<article class="card">
    <a class="card-media" href="#product-${p.id}" aria-label="${esc(p.name)}"><img src="${p.images[0].src}" alt="${esc(p.images[0].alt)}" loading="lazy" width="600" height="600">${pack>1?`<span class="y-tag">Pack of ${pack}</span>`:''}</a>
    <button class="wish" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${wish.has(p.id)}" data-wish="${p.id}">${ic.heart}</button>
    <div class="card-body">
      <span class="card-cat">${occ.map(esc).join(' · ')}</span>
      <a href="#product-${p.id}" class="card-title">${esc(p.name)}</a>
      ${stars(p) || '<span class="no-rev"></span>'}
      <div class="y-pp"><span class="price">${inr(p.price)}</span>${pack>1?`<small>= ${inr(pp)} per piece</small>`:'<small>per piece</small>'}</div>
      <div class="card-foot"><button class="btn btn-primary" data-add="${p.id}">Add to cart</button><a class="y-bulk" href="${bulkWA(p)}">${ic.chat} Bulk quantity? Ask on WhatsApp</a></div>
    </div></article>`;
}
function rgResults(){
  let r = RG_IDS.map(byId).filter(p => (rg.occ==='all' || OCC.find(o=>o.k===rg.occ).ids.includes(p.id)) && BUDGET[rg.budget][1](p));
  if (rg.sort==='pp') r.sort((a,b)=>perPiece(a).pp-perPiece(b).pp);
  if (rg.sort==='high') r.sort((a,b)=>perPiece(b).pp-perPiece(a).pp);
  if (rg.sort==='new') r.sort((a,b)=>b.id-a.id);
  return r;
}
function renderRG(){
  const r = rgResults();
  $('#rgGrid').innerHTML = r.length ? r.map(rgCard).join('') : '<p class="empty">No return gifts match. Try another budget, or ask us on WhatsApp.</p>';
  $('#rgCount').textContent = `${r.length} gift${r.length===1?'':'s'}`;
  document.querySelectorAll('[data-occ]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.occ===rg.occ));
  document.querySelectorAll('[data-budget]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.budget===rg.budget));
}
function returnGifts(){
  return `
  <section class="y-rg-hero">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span>Return Gifts</nav>
      <div class="y-rg-hero-in">
        <div style="display:grid;gap:18px;align-content:center">
          <span class="eyebrow">Return Gifts</span>
          <h1>Return gifts your guests will treasure</h1>
          <p class="lead">Murugan Vel packs, pooja idols and wind chimes for housewarmings, weddings, Golu and every function. Buying for many guests? Message us the quantity and date.</p>
          <div class="hero-ctas"><a class="btn btn-primary" href="#rg-list">Shop return gifts</a><a class="btn btn-wa" href="${bulkWA()}">${ic.chat} Get a bulk quote</a></div>
        </div>
        <div class="y-rg-collage"><img src="${byId(5733).images[1].src}" alt="Murugan Vel return gift" ><img src="${byId(5715).images[0].src}" alt="Kudai Murugan idol with golden vel" loading="lazy"><img src="${byId(5004).images[0].src}" alt="Elephant wind chime" loading="lazy"></div>
      </div>
    </div>
  </section>

  <section class="wrap" aria-labelledby="h-occ" style="padding-top:48px">
    <h2 id="h-occ" class="y-h3">Shop by occasion</h2>
    <div class="y-occ">${[{k:'all',n:'All occasions'},...OCC].map(o=>`<button class="y-occ-btn" data-occ="${o.k}" aria-pressed="false">${esc(o.n)}<small>${o.ids?o.ids.length:RG_IDS.length} gifts</small></button>`).join('')}</div>
    <h2 class="y-h3" style="margin-top:28px">Shop by budget per piece</h2>
    <div class="y-budget">${Object.entries(BUDGET).map(([k,[l]])=>`<button class="chip" data-budget="${k}" aria-pressed="false">${l}</button>`).join('')}</div>
  </section>

  <section class="sec" id="rg-list" style="padding-top:40px" aria-label="Return gift products">
    <div class="wrap">
      <div class="toolbar"><span class="muted" id="rgCount"></span>
        <label><span class="sr">Sort by</span><select class="select" id="rgSort"><option value="pp">Price per piece: low to high</option><option value="high">Price per piece: high to low</option><option value="new">Newest</option></select></label></div>
      <div class="grid grid-plp" id="rgGrid"></div>
    </div>
  </section>

  <section class="y-soft sec" aria-labelledby="h-how">
    <div class="wrap">
      <div class="sec-head center"><div><span class="eyebrow">Bulk orders</span><h2 id="h-how">Ordering for a big function?</h2><div class="rule"></div></div></div>
      <ol class="y-steps">
        <li><b>Pick your gift</b><span>Choose from the return gifts above.</span></li>
        <li><b>Send quantity &amp; date</b><span>WhatsApp us the number of pieces, function date and pin code.</span></li>
        <li><b>We confirm</b><span>We reply with price, stock and delivery date before you pay.</span></li>
        <li><b>Delivered to you</b><span>Dispatched in 1–2 business days once confirmed. Prepaid orders get 5% off.</span></li>
      </ol>
      <form class="y-quote" id="quote">
        <label>Occasion<select class="select" id="qOcc">${OCC.map(o=>`<option>${esc(o.n)}</option>`).join('')}</select></label>
        <label>Gift<select class="select" id="qGift">${RG_IDS.map(id=>`<option value="${id}">${esc(byId(id).name)}</option>`).join('')}</select></label>
        <label>Quantity (pieces)<input class="input" id="qQty" type="number" min="1" inputmode="numeric" placeholder="e.g. 50"></label>
        <label>Function date<input class="input" id="qDate" type="date"></label>
        <label>Pin code<input class="input" id="qPin" inputmode="numeric" maxlength="6" placeholder="600042"></label>
        <a class="btn btn-wa" id="qSend" href="${bulkWA()}">${ic.chat} Send on WhatsApp</a>
      </form>
      <p class="note" style="margin-top:20px">Design note: competitors offer name tags, thank-you cards and gift boxes for return gifts. Add this block only if 2G Vibe decides to offer them – nothing here promises it today.</p>
    </div>
  </section>

  <section class="sec" aria-labelledby="h-rgfaq">
    <div class="wrap" style="max-width:860px">
      <div class="sec-head"><div><span class="eyebrow">FAQ</span><h2 id="h-rgfaq">Return gift questions</h2><div class="rule"></div></div></div>
      <details class="acc" open><summary>What is in the Murugan Vel pack?</summary><div class="acc-body">${esc(byId(5733).name)} – ${inr(byId(5733).price)} for the pack, which works out to ${inr(byId(5733).price/10)} per piece.</div></details>
      <details class="acc"><summary>How fast can you deliver?</summary><div class="acc-body">Orders are dispatched within 1–2 business days and usually delivered 3–7 business days after dispatch. For a function date, WhatsApp us first so we can confirm stock and timing.</div></details>
      <details class="acc"><summary>Is Cash on Delivery available?</summary><div class="acc-body">Yes, on eligible pin codes, with a ₹40 COD fee. Paying online avoids the fee and gives you 5% off.</div></details>
      <details class="acc"><summary>What if some pieces arrive damaged?</summary><div class="acc-body">Contact us within 48 hours of delivery with your unboxing video and photos. You can choose a free replacement (if in stock) or a refund.</div></details>
    </div>
  </section>`;
}

/* ---------- SHOP ---------- */
const state = {cats: new Set(), price: 'all', sort: 'featured'};
const PRICE = {all:['All prices',()=>true], u400:['Under ₹400',p=>p.price<400], m:['₹400 – ₹699',p=>p.price>=400&&p.price<=699], o700:['₹700 and above',p=>p.price>=700]};
function filtersHTML(sfx){
  const cs = CATS.filter(c => c.count).sort((a,b)=>b.count-a.count);
  return `<div class="fgroup"><h3>Category</h3>${cs.map(c=>`<label><input type="checkbox" data-fcat="${c.slug}" ${state.cats.has(c.slug)?'checked':''}> ${esc(c.name)} <small>${c.count}</small></label>`).join('')}</div>
  <div class="fgroup"><h3>Price</h3>${Object.entries(PRICE).map(([k,[l]])=>`<label><input type="radio" name="price${sfx}" data-fprice="${k}" ${state.price===k?'checked':''}> ${l}</label>`).join('')}</div>`;
}
function results(){
  let r = P.filter(p => (!state.cats.size || p.cats.some(c => state.cats.has(c))) && PRICE[state.price][1](p));
  const s = state.sort;
  if (s==='low') r.sort((a,b)=>a.price-b.price);
  if (s==='high') r.sort((a,b)=>b.price-a.price);
  if (s==='new') r.sort((a,b)=>b.id-a.id);
  if (s==='rating') r.sort((a,b)=>b.rating-a.rating||b.reviews-a.reviews);
  return r;
}
function shop(slug){
  state.cats = new Set(slug ? [slug] : []);
  const title = slug ? catName(slug) : 'Shop all';
  return `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span>${slug?`<a href="#shop">Shop</a><span>/</span>${esc(title)}`:'Shop'}</nav>
    <div class="plp-head"><h1 style="font-size:clamp(34px,4vw,52px)">${esc(title)}</h1></div>
    <div class="plp">
      <aside class="filters" aria-label="Filters" id="filtersDesk">${filtersHTML('d')}</aside>
      <div>
        <div class="toolbar">
          <button class="btn btn-ghost filter-btn" data-open="filters" style="min-height:44px">Filter</button>
          <span class="muted" id="count"></span>
          <label><span class="sr">Sort by</span><select class="select" id="sort">
            <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="new">Newest</option><option value="rating">Top rated</option></select></label>
        </div>
        <div class="active-filters" id="chips"></div>
        <div class="grid grid-plp" id="results"></div>
      </div>
    </div></div>`;
}
function renderResults(){
  const r = results();
  $('#results').innerHTML = r.length ? r.map(card).join('') : '<p class="empty">No products match these filters.</p>';
  $('#count').textContent = `${r.length} product${r.length===1?'':'s'}`;
  const chips = [...state.cats].map(c=>`<button data-unc="${c}">${esc(catName(c))} ✕</button>`);
  if (state.price!=='all') chips.push(`<button data-unp>${PRICE[state.price][0]} ✕</button>`);
  $('#chips').innerHTML = chips.join('');
  $('#filtersMobile').innerHTML = filtersHTML('m');
  const d = $('#filtersDesk'); if (d) d.innerHTML = filtersHTML('d');
}

/* ---------- PRODUCT ---------- */
function product(id){
  const p = byId(id) || byId(FEATURE);
  const cat = mainCat(p);
  const related = P.filter(x => x.id!==p.id && x.cats.some(c=>p.cats.includes(c))).slice(0,4);
  const revs = REVIEWS.filter(r => r.product===p.id);
  const ship = p.price >= 999 ? 'Free shipping on this item' : `Free shipping on orders ₹999+ (₹49 below)`;
  return `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><a href="#shop-${cat}">${esc(catName(cat))}</a><span>/</span>${esc(p.name)}</nav>
    <div class="pdp">
      <div class="gallery">
        <div class="thumbs" role="tablist" aria-label="Product images">${p.images.map((im,i)=>`<button data-img="${i}" aria-current="${i===0}" aria-label="Image ${i+1}"><img src="${im.thumb}" alt=""></button>`).join('')}</div>
        <div class="main-img"><img id="mainImg" src="${p.images[0].src}" alt="${esc(p.images[0].alt)}"></div>
      </div>
      <div class="buy">
        <span class="eyebrow">${esc(catName(cat))}</span>
        <h1>${esc(p.name)}</h1>
        <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${price(p)}${p.reviews?`<a href="#reviews">${stars(p)}</a>`:'<span class="muted" style="font-size:14px">No reviews yet</span>'}</div>
        <div class="tax">Inclusive of all taxes</div>
        ${p.short?`<p class="muted" style="margin:18px 0 0">${esc(p.short)}</p>`:''}
        <div class="offer">
          <div>${ic.card}<span><b style="font-weight:500">5% off</b> when you pay online (UPI, cards, net banking)</span></div>
          <div>${ic.gift}<span>New here? <b style="font-weight:500">₹100 off</b> your first order with code FIRST100 (min ₹699)</span></div>
        </div>
        ${Object.keys(p.attrs).length?`<div class="attrs">${Object.entries(p.attrs).map(([k,v])=>`<div class="attr"><small>${esc(k)}</small>${esc(v.join(', '))}</div>`).join('')}</div>`:''}
        <div class="qty-row">
          <div class="qty" aria-label="Quantity"><button aria-label="Decrease" data-q="-1">−</button><input id="qty" value="1" inputmode="numeric" aria-label="Quantity"><button aria-label="Increase" data-q="1">+</button></div>
          <button class="btn btn-ghost" data-add="${p.id}">Add to cart</button>
        </div>
        <button class="btn btn-primary btn-block" data-buy="${p.id}">Buy now</button>
        <div class="delivery">
          <div>${ic.truck}<span><b>${ship}</b>Dispatched in 1–2 business days · delivered 3–7 business days after dispatch</span></div>
          <div>${ic.card}<span><b>Cash on Delivery available</b>On eligible pin codes · ₹40 COD fee</span></div>
          <div>${ic.ret}<span><b>30-day returns on unused items</b>Damaged in transit? Report within 48 hrs with unboxing video</span></div>
          <div>${ic.chat}<span><b>Questions? <a href="https://wa.me/919445511485?text=${encodeURIComponent('Hi, I have a question about: '+p.name)}" style="text-decoration:underline">WhatsApp us</a></b>Mon–Sat, 10 AM – 6 PM</span></div>
        </div>
        <div style="margin-top:24px">
          <details class="acc" open><summary>Description</summary><div class="acc-body">${esc(p.short || 'Full description is on the live product page.')}</div></details>
          <details class="acc"><summary>Material, size &amp; specifications</summary><div class="acc-body">${p.specs.length?`<table class="specs">${p.specs.map(s=>`<tr><th scope="row">${esc(s[0])}</th><td>${esc(s[1])}</td></tr>`).join('')}</table>`:'<p class="note" style="margin:0">Missing data: this product has no specifications table on the live site yet. Add size, material and weight before launch.</p>'}</div></details>
          <details class="acc"><summary>Shipping &amp; delivery</summary><div class="acc-body">Free shipping on orders of ₹999 and above within India; ₹49 flat below ₹999. Orders are dispatched within 1–2 business days (Mon–Sat) and usually delivered 3–7 business days after dispatch. Tracking is sent by SMS, email or WhatsApp. <a href="https://2gvibe.com/shipping-policy/" style="text-decoration:underline">Shipping policy</a></div></details>
          <details class="acc"><summary>Returns &amp; refunds</summary><div class="acc-body">Cancel free within 2 hours of ordering if not dispatched. Report damage or a wrong item within 48 hours with your unboxing video for a free replacement or full refund. Return unused items within 30 days. Refunds within 5–7 business days of approval. <a href="https://2gvibe.com/refund_returns/" style="text-decoration:underline">Refund &amp; returns policy</a></div></details>
        </div>
      </div>
    </div>

    <section class="sec" id="reviews" aria-labelledby="h-r">
      <div class="sec-head"><div><span class="eyebrow">Reviews</span><h2 id="h-r">${p.reviews?`${p.rating.toFixed(1)} out of 5 · ${p.reviews} review${p.reviews>1?'s':''}`:'No reviews yet'}</h2><div class="rule"></div></div><a class="link-arrow" href="${p.url}#reviews">Write a review</a></div>
      ${revs.length?revs.map(r=>`<figure class="review" style="margin:0;max-width:760px"><span class="stars"><i aria-hidden="true">★★★★★</i>${r.rating}.0</span><p>“${esc(r.text)}”</p><footer><b style="font-weight:500;color:var(--charcoal)">${esc(r.name)}</b> · ${r.date}</footer></figure>`).join(''):`<p class="muted">${p.reviews?'Review text is on the live product page.':'Be the first to review this product.'}</p>`}
    </section>

    <section aria-labelledby="h-faq" style="max-width:860px">
      <div class="sec-head"><div><span class="eyebrow">FAQ</span><h2 id="h-faq">Frequently asked questions</h2><div class="rule"></div></div></div>
      <details class="acc"><summary>How long does delivery take?</summary><div class="acc-body">Orders are dispatched within 1–2 business days and usually delivered 3–7 business days after dispatch. Remote areas may take longer.</div></details>
      <details class="acc"><summary>Is Cash on Delivery available?</summary><div class="acc-body">Yes, on eligible pin codes, with a ₹40 COD fee. Paying online avoids the fee and gives you 5% off.</div></details>
      <details class="acc"><summary>What if my order arrives damaged?</summary><div class="acc-body">Contact us within 48 hours of delivery with your unboxing video and photos. You can choose a free replacement (if in stock) or a full refund.</div></details>
      <details class="acc"><summary>Can I cancel my order?</summary><div class="acc-body">Yes, free of charge within 2 hours of placing it, as long as it has not been dispatched. WhatsApp or call +91 94455 11485.</div></details>
    </section>

    <section class="sec" aria-labelledby="h-rel">
      <div class="sec-head"><div><span class="eyebrow">You may also like</span><h2 id="h-rel">Related products</h2><div class="rule"></div></div></div>
      <div class="grid">${related.map(card).join('')}</div>
    </section>
  </div>
  <div class="sticky-atc" aria-label="Quick buy">${price(p)}<button class="btn btn-ghost" data-add="${p.id}">Add</button><button class="btn btn-primary" data-buy="${p.id}">Buy now</button></div>`;
}

/* ---------- schema (as it should be output by WooCommerce/Rank Math) ---------- */
function schema(p, crumbs){
  document.querySelectorAll('script[data-ld]').forEach(s=>s.remove());
  const add = o => { const s=document.createElement('script'); s.type='application/ld+json'; s.dataset.ld=1; s.textContent=JSON.stringify(o); document.head.appendChild(s); };
  add({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c[0],item:c[1]}))});
  if (p) add({'@context':'https://schema.org','@type':'Product',name:p.name,image:p.images.map(i=>i.src),description:p.short,brand:{'@type':'Brand',name:'2G Vibe'},
    offers:{'@type':'Offer',price:p.price,priceCurrency:'INR',availability:'https://schema.org/InStock',url:p.url},
    ...(p.reviews?{aggregateRating:{'@type':'AggregateRating',ratingValue:p.rating,reviewCount:p.reviews}}:{})});
}

/* ---------- router ---------- */
function route(){
  /* Plain #name routes: #home, #shop, #shop-<category>, #product-<id> */
  const h = location.hash.replace(/^#\/?/,'');
  document.body.classList.remove('on-pdp');
  const m = h.match(/^product-(\d+)$/);
  if (h==='shop' || h.startsWith('shop-')){ const slug = h.slice(5) || undefined; main.innerHTML = shop(slug); $('#sort').value = state.sort; renderResults(); schema(null,[['Home','https://2gvibe.com/'],['Shop','https://2gvibe.com/shop/']]); }
  else if (m){ const p = byId(+m[1]) || byId(FEATURE); main.innerHTML = product(p.id); document.body.classList.add('on-pdp'); schema(p,[['Home','https://2gvibe.com/'],[catName(p.cats[0]),'https://2gvibe.com/product-category/'+p.cats[0]+'/'],[p.name,p.url]]); }
  else if (h==='return-gifts'){ main.innerHTML = returnGifts(); $('#rgSort').value = rg.sort; renderRG(); schema(null,[['Home','https://2gvibe.com/'],['Return Gifts','https://2gvibe.com/product-category/return-gifts/']]); }
  else { main.innerHTML = home(); schema(null,[['Home','https://2gvibe.com/']]); initSlides(); }
  window.scrollTo(0,0);
  syncBadges();
}

/* ---------- interactions ---------- */
function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove('show'),1800); }
window.toast = toast;
function syncBadges(){ const w=$('#wishCount'),c=$('#cartCount'); w.hidden=!wish.size; w.textContent=wish.size; c.hidden=!cart; c.textContent=cart; }
function quickView(p){
  const m=$('#qv');
  m.innerHTML=`<div class="modal-box"><button class="icon-btn modal-close" data-close aria-label="Close">✕</button><img src="${p.images[0].src}" alt="${esc(p.images[0].alt)}">
   <div class="mb"><span class="eyebrow">${esc(catName(mainCat(p)))}</span><h2 style="font-size:30px">${esc(p.name)}</h2>${stars(p)}${price(p)}<p class="muted" style="margin:0">${esc(p.short||'')}</p>
   <button class="btn btn-primary" data-add="${p.id}">Add to cart</button><a class="link-arrow" href="#product-${p.id}" data-close style="align-self:flex-start">View full details</a></div></div>`;
  m.setAttribute('open',''); $('.modal-close',m).focus();
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-occ],[data-budget],[data-slide],[data-occ-go],[data-wish],[data-qv],[data-add],[data-buy],[data-open],[data-close],[data-img],[data-q],[data-unc],[data-unp],#clearM');
  if (!t) { if (e.target.id==='qv') $('#qv').removeAttribute('open'); return; }
  const d = t.dataset;
  if (d.occ){ rg.occ=d.occ; renderRG(); }
  if (d.budget){ rg.budget=d.budget; renderRG(); }
  if (d.occGo){ rg.occ=d.occGo; rg.budget='all'; }
  if (d.slide){ const s=$('#slides'); s.scrollBy({left:s.clientWidth*(+d.slide),behavior:'smooth'}); }
  if (d.wish){ const id=+d.wish; wish.has(id)?wish.delete(id):wish.add(id); saveWish(); t.setAttribute('aria-pressed',wish.has(id)); syncBadges(); toast(wish.has(id)?'Saved to wishlist':'Removed from wishlist'); }
  if (d.qv) quickView(byId(+d.qv));
  if (d.add){ cart += +( $('#qty')?.value || 1 ); syncBadges(); toast('Added to cart (preview)'); }
  if (d.buy) toast('Buy now → goes straight to checkout (preview)');
  if (d.open) $('#'+d.open).setAttribute('open','');
  if ('close' in d) { t.closest('.drawer,.modal')?.removeAttribute('open'); }
  if (d.img){ const p=byId(+(location.hash.match(/product-(\d+)/)||[])[1])||byId(FEATURE); const im=p.images[+d.img]; $('#mainImg').src=im.src; document.querySelectorAll('.thumbs button').forEach(b=>b.setAttribute('aria-current',b===t)); }
  if (d.q){ const q=$('#qty'); q.value=Math.max(1,(+q.value||1)+ +d.q); }
  if (d.unc){ state.cats.delete(d.unc); renderResults(); }
  if ('unp' in d){ state.price='all'; renderResults(); }
  if (t.id==='clearM'){ state.cats.clear(); state.price='all'; renderResults(); }
});
document.addEventListener('change', e => {
  const t=e.target;
  if (t.dataset.fcat){ t.checked?state.cats.add(t.dataset.fcat):state.cats.delete(t.dataset.fcat); renderResults(); }
  if (t.dataset.fprice){ state.price=t.dataset.fprice; renderResults(); }
  if (t.id==='sort'){ state.sort=t.value; renderResults(); }
  if (t.id==='rgSort'){ rg.sort=t.value; renderRG(); }
});
function quoteLink(){ const q=$('#qSend'); if(!q) return; const g=byId(+$('#qGift').value); q.href='https://wa.me/919445511485?text='+encodeURIComponent(`Hi 2G Vibe, I need return gifts.\nOccasion: ${$('#qOcc').value}\nGift: ${g.name}\nQuantity: ${$('#qQty').value||'__'} pieces\nFunction date: ${$('#qDate').value||'__'}\nPin code: ${$('#qPin').value||'__'}`); }
document.addEventListener('input', e => { if (e.target.closest('#quote')) quoteLink(); });
document.addEventListener('submit', e => { if (e.target.id==='quote'){ e.preventDefault(); quoteLink(); } });
function initSlides(){ const s=$('#slides'); if(!s) return; const dots=[...document.querySelectorAll('[data-dot]')]; const upd=()=>{const i=Math.round(s.scrollLeft/s.clientWidth); dots.forEach((d,k)=>d.classList.toggle('on',k===i));}; s.addEventListener('scroll',upd,{passive:true}); upd(); s.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ s.scrollBy({left:s.clientWidth*(e.key==='ArrowRight'?1:-1),behavior:'smooth'}); }}); s.tabIndex=0; }
document.addEventListener('keydown', e => { if (e.key==='Escape') document.querySelectorAll('.modal[open],.drawer[open]').forEach(m=>m.removeAttribute('open')); });
window.addEventListener('hashchange', () => { if (['main','reviews','rg-list'].includes(location.hash.slice(1))) { document.getElementById(location.hash.slice(1))?.scrollIntoView(); return; } route(); });
route();
})();
