/* 2G Vibe redesign preview – static, hash-routed. All product data comes from data.js (live store snapshot). */
(function(){
const P = window.GV_PRODUCTS, CATS = window.GV_CATS;
const byId = id => P.find(p => p.id === id);
const mainCat = p => ['wind-chimes','murugan-idols-vel','car-dashboard-god-idols','spiritual-religious'].find(c => p.cats.includes(c)) || p.cats[0];
const catName = s => (CATS.find(c => c.slug === s) || {}).name || s;
const inr = n => '₹' + n.toLocaleString('en-IN');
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

/* ---------- HOME ---------- */
function home(){
  const f = byId(FEATURE);
  const catTiles = [
    ['wind-chimes', byId(5528).images[0].src],
    ['vastu-feng-shui', byId(5598).images[0].src],
    ['spiritual-religious', byId(5751).images[0].src],
    ['car-dashboard-god-idols', byId(5739).images[0].src],
  ];
  const chimes = P.filter(p => p.cats.includes('wind-chimes'));
  const insta = [[5015,0],[5739,0],[5751,0],[5733,1],[5709,0],[5721,1]];
  return `
  <section class="hero" aria-labelledby="h1">
    <div class="wrap hero-in">
      <div class="hero-copy">
        <span class="eyebrow">Handpicked in Chennai</span>
        <h1 id="h1">Wind chimes for a <em>calmer</em> home</h1>
        <p class="lead">Golden pipes, soft bells and wooden tops – made for balconies, gardens and doorways. Wind chimes from ${inr(Math.min(...chimes.map(p=>p.price)))}.</p>
        <div class="hero-ctas"><a class="btn btn-primary" href="#shop-wind-chimes">Shop wind chimes</a><a class="btn btn-ghost" href="#shop-gift-collections">Gifts &amp; return gifts</a></div>
        <div class="hero-trust"><span>${ic.truck}Free shipping on ₹999+</span><span>${ic.ret}30-day returns</span><span>${ic.chat}WhatsApp support</span></div>
      </div>
      <div class="hero-media">
        <img src="${IMG.hero}" alt="Golden Love wind chimes hanging in a garden" fetchpriority="high">
        <a class="hero-chip" href="#product-5015"><strong>Golden Love Wind Chime</strong>${inr(byId(5015).price)} · Shop now →</a>
      </div>
    </div>
  </section>

  <section class="strip" aria-label="Why shop with us">
    <div class="wrap strip-in">
      <div class="strip-item">${ic.truck}<div><b>Dispatched in 1–2 days</b><small>Free shipping on ₹999+</small></div></div>
      <div class="strip-item">${ic.card}<div><b>5% off online payment</b><small>UPI, cards, net banking</small></div></div>
      <div class="strip-item">${ic.shield}<div><b>Transit damage covered</b><small>Report within 48 hrs</small></div></div>
      <div class="strip-item">${ic.ret}<div><b>30-day returns</b><small>On unused items</small></div></div>
    </div>
  </section>

  <section class="sec" aria-labelledby="h-cat">
    <div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Collections</span><h2 id="h-cat">Shop by category</h2><div class="rule"></div></div><a class="link-arrow" href="#shop">View all</a></div>
      <div class="cats">${catTiles.map(([s,img]) => { const c = CATS.find(x=>x.slug===s); return `
        <a class="cat" href="#shop-${s}"><img src="${img}" alt="" loading="lazy"><div class="cat-label"><h3>${esc(c.name)}</h3><small>${c.count} products</small></div></a>`; }).join('')}
      </div>
    </div>
  </section>

  <section class="sec" style="padding-top:0" aria-labelledby="h-best">
    <div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Most loved</span><h2 id="h-best">Best sellers</h2><div class="rule"></div></div><a class="link-arrow" href="#shop">Shop all</a></div>
      <div class="grid">${BEST.map(id => card(byId(id))).join('')}</div>
    </div>
  </section>

  <section class="sec" style="padding-top:0" aria-labelledby="h-feat">
    <div class="wrap">
      <div class="feature">
        <div class="feature-media"><img src="${f.images[0].src}" alt="${esc(f.images[0].alt)}" loading="lazy"></div>
        <div class="feature-copy">
          <span class="eyebrow">The wind chime collection</span>
          <h2 id="h-feat">${esc(f.name)}</h2>
          <p style="margin:0;opacity:.9">${esc(f.short)}</p>
          <ul>${f.specs.filter(s=>['Size','Includes','Material'].includes(s[0])).map(s=>`<li><span><b style="font-weight:500">${esc(s[0])}:</b> ${esc(s[1])}</span></li>`).join('')}</ul>
          <div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap">${price(f)}${f.reviews?`<span style="opacity:.85;font-size:14px">★ ${f.rating.toFixed(1)} · ${f.reviews} review</span>`:''}</div>
          <div class="hero-ctas"><a class="btn btn-gold" href="#product-${f.id}">View product</a><a class="btn btn-light" href="#shop-wind-chimes">All ${chimes.length} wind chimes</a></div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec" style="background:var(--linen)" aria-labelledby="h-gift">
    <div class="wrap gift">
      <div class="gift-media"><img src="${IMG.giftA}" alt="Lord Murugan Vel return gifts, pack of 10" loading="lazy"><img src="${IMG.giftB}" alt="Elephant wind chime with golden pipes and bells" loading="lazy"></div>
      <div style="display:grid;gap:24px">
        <span class="eyebrow">Gifting</span>
        <h2 id="h-gift">Thoughtful gifts &amp; return gifts</h2>
        <p class="lead">Wind chimes for a housewarming, and Murugan Vel packs of 10 for return gifts – ready to give.</p>
        <div class="occasions"><span class="chip">Housewarming</span><span class="chip">Griha pravesh</span><span class="chip">Festivals</span><span class="chip">Return gifts</span><span class="chip">New beginnings</span></div>
        <div class="hero-ctas"><a class="btn btn-primary" href="#shop-gift-collections">Shop gifts</a><a class="btn btn-ghost" href="#product-5733">Pack of 10 · ${inr(byId(5733).price)}</a></div>
      </div>
    </div>
  </section>

  <section class="sec" aria-labelledby="h-why">
    <div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Our promise</span><h2 id="h-why">Why shop with 2G Vibe</h2><div class="rule"></div></div></div>
      <div class="why">
        <div class="why-item">${ic.pin}<h3>Shipped from Chennai</h3><p>Orders leave within 1–2 business days and usually arrive 3–7 business days after dispatch.</p></div>
        <div class="why-item">${ic.shield}<h3>Packed for safe arrival</h3><p>Damaged or wrong item? Share your unboxing video within 48 hours for a free replacement or full refund.</p></div>
        <div class="why-item">${ic.ret}<h3>Easy 30-day returns</h3><p>Return unused items within 30 days. Refunds within 5–7 business days of approval.</p></div>
        <div class="why-item">${ic.chat}<h3>Real people on WhatsApp</h3><p>Talk to us on +91 94455 11485, Monday to Saturday, 10 AM – 6 PM.</p></div>
      </div>
    </div>
  </section>

  <section class="sec" style="padding-top:0" aria-labelledby="h-story">
    <div class="wrap story">
      <img src="${IMG.story}" alt="Lord Murugan idol with kudai on a home altar" loading="lazy">
      <div style="display:grid;gap:24px">
        <span class="eyebrow">Our story</span>
        <h2 id="h-story">Started in Chennai in 2025</h2>
        <blockquote>“Shopping should be an experience, not just a transaction.”</blockquote>
        <p class="lead">2G Vibe began with a simple aim: quality pieces that bring calm and blessings into everyday life, backed by honest descriptions, clear pricing and straightforward policies. Every item is inspected before it is listed.</p>
        <a class="link-arrow" href="https://2gvibe.com/about-us/" style="justify-self:start">Read more about us</a>
      </div>
    </div>
  </section>

  <section class="sec" style="background:var(--linen)" aria-labelledby="h-rev">
    <div class="wrap reviews">
      <div style="display:grid;gap:16px"><span class="eyebrow">Reviews</span><h2 id="h-rev">From our customers</h2>
        <p class="muted" style="margin:0">Real reviews from verified buyers on 2gvibe.com.</p></div>
      <div style="display:grid;gap:16px">${REVIEWS.map(r => { const p = byId(r.product); return `
        <figure class="review" style="margin:0"><span class="stars"><i aria-hidden="true">★★★★★</i>${r.rating}.0</span>
          <p>“${esc(r.text)}”</p>
          <footer><img src="${p.images[0].thumb}" alt="" width="44" height="44" style="border-radius:6px"><div><b style="font-weight:500;color:var(--charcoal)">${esc(r.name)}</b> · ${r.date}<br><a href="#product-${p.id}" style="text-decoration:underline">${esc(p.name)}</a></div></footer></figure>`; }).join('')}
        <p class="note">Design note: only one customer review is live today. This block is built to show 3 reviews in a slider once more come in – ask buyers for reviews via WhatsApp after delivery.</p>
      </div>
    </div>
  </section>

  <section class="sec" aria-labelledby="h-ig">
    <div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">@2g_vibe</span><h2 id="h-ig">Follow us on Instagram</h2><div class="rule"></div></div><a class="link-arrow" href="https://www.instagram.com/2g_vibe/">Follow</a></div>
      <div class="insta">${insta.map(([id,i]) => `<a href="https://www.instagram.com/2g_vibe/" aria-label="2G Vibe on Instagram"><img src="${byId(id).images[i].thumb}" alt="" loading="lazy" width="300" height="300"></a>`).join('')}</div>
    </div>
  </section>

  <section class="wrap" aria-labelledby="h-news">
    <div class="news">
      <div style="display:grid;gap:12px"><span class="eyebrow">Newsletter</span><h2 id="h-news">New arrivals &amp; festive offers</h2><p class="muted" style="margin:0">Hear about new chimes and gift sets first. No spam.</p></div>
      <form onsubmit="event.preventDefault();toast('Preview only – not subscribed')"><label class="sr" for="em">Email address</label><input class="input" id="em" type="email" placeholder="Your email address" required><button class="btn btn-primary">Subscribe</button></form>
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
  else { main.innerHTML = home(); schema(null,[['Home','https://2gvibe.com/']]); }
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
  const t = e.target.closest('[data-wish],[data-qv],[data-add],[data-buy],[data-open],[data-close],[data-img],[data-q],[data-unc],[data-unp],#clearM');
  if (!t) { if (e.target.id==='qv') $('#qv').removeAttribute('open'); return; }
  const d = t.dataset;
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
});
document.addEventListener('keydown', e => { if (e.key==='Escape') document.querySelectorAll('.modal[open],.drawer[open]').forEach(m=>m.removeAttribute('open')); });
window.addEventListener('hashchange', () => { if (['main','reviews'].includes(location.hash.slice(1))) { document.getElementById(location.hash.slice(1))?.scrollIntoView(); return; } route(); });
route();
})();
