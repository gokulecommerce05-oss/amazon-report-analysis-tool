# 2G Vibe – Redesign preview (P7)

A local, clickable preview of the proposed 2gvibe.com redesign. **Nothing on the live site has been changed.**

Products, prices, categories, reviews and policies come from the live store (WooCommerce Store API + policy pages, 19 Dec 2026). Nothing is invented. Images are copied from 2gvibe.com into `img/`.

## How to view

**Quickest:** download this folder and double-click `index.html`. It opens in Chrome.

**As a localhost site (closest to real):**

```bash
cd design/2gvibe-preview
```

```bash
python -m http.server 8765
```

Then open http://localhost:8765 in Chrome.

Pages: Home `#home` · Shop `#shop` · Category `#shop-wind-chimes` · Product `#product-5528`

All images are copied into `img/` from the live site, so the preview works offline.

## 1. Audit of the current site – key problems

| # | Problem | Evidence | Impact |
|---|---------|----------|--------|
| 1 | Product photos are Amazon-style infographics (text, icons, collages) | About 50 of the 69 gallery images | Looks marketplace, not premium; hurts trust on a brand site |
| 2 | Scrolling ticker with vague hype ("Limited time offer – grab now", "Exclusive deals") | Under the hero | Feels discount-store; no real deadline behind it |
| 3 | No trust strip near the top | Shipping, returns and COD details are buried in policy pages | Visitors don't see delivery and returns info before they buy |
| 4 | Missing specs on 9 of 13 products | All 8 idol products and the Golden Love chime have no specs table | Size, material and weight questions block purchase |
| 5 | Only 2 reviews in the store, and 1 is from the owner's own name ("Gokul – good", Yin Yang chime) | WooCommerce reviews | A self-review can read as fake – recommend removing it |
| 6 | Category images include items 2G Vibe doesn't sell (brass diya plate, generic living room) | "God Idols & Pooja Décor", "Home Decor" category images | Breaks the "real products only" rule |
| 7 | About page claims "thousands of happy customers" | About Us, founded 2025 | Unverifiable – soften or back with order count |
| 8 | "Home Decor" category has 1 product; "Garden & Outdoor", "Balcony", "Vastu" all hold the same 4–5 chimes | Category counts | Thin, overlapping categories dilute navigation and SEO |
| 9 | Nav mixes Guides/Contact with shopping links | Header | Less focus on shopping |

## 2. Colour palette

Keeps the brand's existing **forest green + gold**, refined for a calmer, premium look.

| Role | Name | Hex | Use | Contrast |
|------|------|-----|-----|----------|
| Background | Ivory | `#FAF7F1` | Page | – |
| Section | Linen | `#F3ECE1` | Alternate sections, offer boxes | – |
| Border | Sand | `#E6DACA` | Dividers, card borders | – |
| Text | Charcoal | `#24231F` | Headings, body | 14.7:1 on ivory ✅ |
| Text 2 | Stone | `#5C574F` | Secondary text | 6.7:1 ✅ |
| Primary | Evergreen | `#1F3D30` | Main buttons, footer | White text 11.9:1 ✅ |
| Primary dark | Evergreen 700 | `#173026` | Announcement bar, hover | 12:1 ✅ |
| Accent | Muted gold | `#B38E4C` | Rules, icons, gold button (dark text 5.7:1) | Decorative only – 2.9:1, never for text |
| Accent text | Deep gold | `#83652E` | Eyebrows, small gold text | 5.1:1 ✅ |
| Soft gold | Champagne | `#EADBC0` | Text on green | 8.7:1 ✅ |
| WhatsApp | Green | `#1F7A4D` | WhatsApp button only | 5.3:1 ✅ |

## 3. Typography

- **Headings:** Cormorant Garamond 500/600 (elegant serif; the current site already uses a similar serif).
- **Body / UI:** Jost 400/500 (clean geometric sans).
- **Scale:** H1 40–68px fluid · H2 30–44px · H3 24px · body 16px (15px on mobile) · eyebrow 12px uppercase, 0.18em tracking.
- **Buttons:** 14px uppercase, 0.1em tracking, 48px min height (touch target), 6px radius.
- **Radius:** 6px buttons · 12px cards · 18px banners. **Spacing:** 4-8-12-16-24-32-48-72-104.
- **SEO:** one H1 per page (hero / product name / category name), H2 per section.

## 4. Improvements ranked by conversion impact

| Priority | Change | Impact | Effort |
|----------|--------|--------|--------|
| 1 | Trust strip + delivery and returns box on every product page (real policy text) | High | Low |
| 2 | Sticky Add to Cart / Buy Now on mobile product pages | High | Low (Woostify Pro module) |
| 3 | Add a specs table to the 9 products without one (size, material, weight) | High | Medium – needs your data |
| 4 | Swap infographic first images for clean product or lifestyle shots (keep infographics later in the gallery) | High | Medium – reshoot or crop existing |
| 5 | Remove the hype ticker; keep one honest announcement bar (FIRST100, free shipping ₹999+, 5% prepaid) | Medium | Low |
| 6 | Collect reviews: WhatsApp request 5 days after delivery; remove the owner's self-review | High (long term) | Low |
| 7 | New colour and type system site-wide | Medium | Low (Customizer + CSS) |
| 8 | Shop filters (category, price), sorting, quick view, wishlist | Medium | Low (Woostify Pro) |
| 9 | Merge thin categories; fix category images to real products | Medium (SEO) | Low |
| 10 | International: currency switcher + PayPal/Stripe for USA, UAE, UK, Australia | Later | Medium – needs shipping rates first |

## 5. Implementation guide (Woostify Pro + WooCommerce)

Do this on a **staging copy** first, not on the live site.

1. **Customizer → Global → Colors:** Primary `#1F3D30`, Text `#24231F`, Heading `#24231F`, Link `#83652E`, Background `#FAF7F1`.
2. **Customizer → Typography:** Headings Cormorant Garamond 500, Body Jost 400 16px. Host the fonts locally (Woostify option, or OMGF) for speed.
3. **Header Builder:** 3-column layout – nav left, logo centre, search/wishlist/cart right; sticky header on; announcement Topbar in `#173026`.
4. **Woostify Pro modules to switch on:** Sticky Single Add To Cart (mobile), Quick View, Wishlist (or the existing one – don't add a second plugin), Ajax Product Filter, Sale Notification **off**.
5. **Product page:** gallery thumbnails vertical (desktop), horizontal (mobile). Add a "Delivery & returns" block with a Woostify hook or a reusable block, using the shipping/returns text exactly as written in the policies.
6. **Schema:** Rank Math → WooCommerce Product schema on; Breadcrumbs on. Keep current permalinks (`/product/…`, `/product-category/…`) – **no URL changes**.
7. **WhatsApp:** keep the current floating button; change its colour to `#1F7A4D` and pre-fill the product name on product pages.
8. **Speed:** convert images to WebP, serve 600px images in grids, lazy-load below the fold, set `fetchpriority="high"` on the hero image only.
9. **Extra CSS:** copy the `:root` tokens and button/card rules from `styles.css` into Customizer → Additional CSS.

## 6. Data gaps to fill before going live

- Specs for products 5751, 5745, 5739, 5733, 5727, 5721, 5715, 5709 and 5015.
- More genuine reviews (only 1 customer review today).
- Clean hero and lifestyle photos – the preview uses the few gallery shots without text overlays.
- Best-seller picks copy the current site's "Our Best Sellers" row; confirm them against order data.
- International shipping rates, duties and currencies – not on the site yet, so not shown in the preview.
