# 2G Vibe – Light yellow theme + Return Gifts category (preview, P7)

This preview follows the **current 2gvibe.com layout and section order**, re-coloured in a bright, light yellow theme, and adds a new **Return Gifts** category page. **Nothing on the live site has been changed.**

All products, prices, reviews, offers and policies come from the live store (19 Dec 2026). Images are shared with `../2gvibe-preview/img/`.

## How to view

Open `index.html` in Chrome, or run a local server in this folder:

```bash
python -m http.server 8766
```

Then go to http://localhost:8766. Pages: `#home` · `#return-gifts` · `#shop` · `#product-5733`

## Light yellow palette

| Role | Hex | Contrast |
|------|-----|----------|
| Page background | `#FFFDF6` | – |
| Butter sections | `#FFF6D6` | – |
| Border | `#F1E4B8` | – |
| Main yellow (buttons, offer band, active filters) | `#FFC727` | Dark text on it 11:1 ✅ |
| Yellow hover | `#F2B300` | – |
| Text | `#1E1B16` | 16.9:1 ✅ |
| Secondary text | `#5B5446` | 6.9:1 ✅ |
| Mustard text (labels) | `#7A5600` | 6.5:1 ✅ |
| Footer | `#FCEFC2` | Text 14.9:1 ✅ |
| WhatsApp | `#1E7A4C` | White 5.3:1 ✅ |

Yellow is never used for text on a light background (it fails contrast). Text on yellow is always dark.

## What's new for easy customer contact

- A dark "talk to us" bar directly under the hero: WhatsApp, call, email and free shipping.
- A Contact Us section with four large cards, with WhatsApp highlighted as "Fastest reply".
- A floating WhatsApp button on every page.
- On Return Gifts, every product has "Bulk quantity? Ask on WhatsApp", plus a quote form that builds a ready-to-send WhatsApp message (occasion, gift, quantity, date, pin code).

## Return Gifts category – how it's built

- **Products (13):** all real 2G Vibe items. Occasion tags come only from words in each product's own description (housewarming, wedding, festival/Golu, pooja/temple, birthday).
- **Price per piece:** shown on every card. The Vel pack of 10 shows ₹599 = ₹59.90 per piece.
- **Filters:** by occasion, by budget per piece, and sort by price per piece.
- **Bulk-order steps:** "We reply with price, stock and delivery date before you pay". No bulk discount or MOQ is promised.
- **Suggested WooCommerce setup:** new category `return-gifts` (URL `/product-category/return-gifts/`). Add the 13 products to it as an extra category, so existing product URLs don't change. Keep or redirect `gift-collections` – don't delete it without a 301 redirect.

## Competitor analysis (return gifts, India)

The competitor sites could not be opened from this session (network block), so these notes come from web search results and seller pages in those results. Re-check them before acting.

| Competitor | What they do | Lesson for 2G Vibe |
|---|---|---|
| Wedtree | About 63 housewarming return gifts, ₹25–₹325; 29 under ₹100; no bulk price listed – quote on request | Budget bands and "under ₹100" are what buyers search for |
| TPC Gifts | Wedding return gifts from ₹499/piece, 25-piece minimum, each piece personalised with a name | Personalisation + clear MOQ build confidence for big orders |
| AA Gifts | Wholesale ₹15–₹2,500/piece, 50-piece minimum, name tags and thank-you tags on request | Thank-you tags are a cheap upsell |
| Ankx Bulk / My Unique Creativity | Per-piece pricing at 100 units; minimums from 10 to 200 by product | Always show the per-piece price |
| Boontoon (Jaipur) | Artisan story, occasion pages (housewarming), premium range under ₹1000 | Occasion landing pages help SEO |
| Thugil (Chennai) | Brass vels sold as pooja décor, not as return-gift packs | Gap: few sellers package a Murugan Vel as a return-gift pack. 2G Vibe's pack of 10 is a clear differentiator for Tamil Nadu functions |

**Takeaways used in this design:**
1. Group by occasion **and** by budget per piece.
2. Show the per-piece price, not just the pack price.
3. Offer a one-tap bulk enquiry (WhatsApp) instead of hiding the bulk route.
4. Lead with the Murugan Vel pack – it's the clearest local differentiator.

**Not used, decision needed:** name tags, thank-you cards and gift boxes. Competitors offer them, but 2G Vibe doesn't today, so the page only carries a design note.

Sources: wedtree data via instacuppastore.com and knowledge.digirake.com; tpcgifts.com/pages/wedding-return-gifts; aagifts.in; ankxbulk.com/blogs/news/return-gifts-under-200; myuniquecreativity.com/return-gift-ideas-india; boontoon.com; thugil.com.
