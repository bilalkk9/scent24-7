# SCENT 24/7: website

Static perfume catalogue and WhatsApp ordering site for **SCENT 24/7** (`https://scent24-7.com`).
Built with Astro + TypeScript + plain CSS. No database, no backend, no paid services.

---

## Quick start

Requires **Node.js 22.18+** (Node 24 recommended).

```bash
npm install        # install dependencies
npm run dev        # local dev server → http://localhost:4321
npm run build      # validate catalogue + type-check + build to dist/
npm run preview    # serve the production build → http://localhost:4321
npm run validate   # check product data only
```

`npm run build` fails if the product data has errors (duplicate slugs, missing images, bad category references and so on). Warnings, such as placeholder prices, are printed but do not stop the build.

---

## Where things live

| What | File |
| --- | --- |
| Business details (WhatsApp number, email, socials, logo, disclaimers) | `src/config/site.ts` |
| Perfumes, sizes, prices | `src/data/products.ts` |
| Categories | `src/data/categories.ts` |
| Customer reviews | `src/data/reviews.ts` |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| Images | `public/images/` |
| Pages | `src/pages/` |
| Data validation | `scripts/validate-catalogue.ts` |

### Routes

`/` · `/perfumes/` · `/perfumes/[slug]/` · `/categories/` · `/categories/[slug]/` · `/about/` · `/contact/` · `/shipping-returns/` · `/privacy-policy/` · `404`

---

## Editing the catalogue

### Add a perfume

Copy an existing entry in `src/data/products.ts` and change it:

```ts
{
  id: "p007",                              // unique
  slug: "inspired-by-example",             // URL: /perfumes/inspired-by-example/ (lowercase, hyphens)
  name: "Inspired by Example",
  brand: "SCENT 24/7",
  inspiredBy: "Example",                   // omit if not an inspired-by product
  shortDescription: "One sentence for cards and search results.",
  description: `First paragraph.

Second paragraph.`,
  categorySlugs: ["men"],                  // must exist in categories.ts
  fragranceFamily: "Woody Aromatic",       // optional; powers the family filter
  topNotes: ["Bergamot"],                  // optional; notes section hides when empty
  heartNotes: ["Lavender"],
  baseNotes: ["Cedar"],
  notesSource: "verified",                 // "verified" = your own blend's notes; "reference" = original's notes
  variants: [
    { size: "30ml",  price: 2500, available: true },
    { size: "50ml",  price: 3500, available: true },
    { size: "100ml", price: 5500, available: true },
  ],
  images: [{ src: "/images/products/example-01.webp", alt: "Describe the photo", width: 1200, height: 1500 }],
  featured: false,
  featuredOrder: 5,                        // lower = earlier in "Featured"
  published: true,
  pricesArePlaceholders: false,
  relatedProductSlugs: ["inspired-by-bleu-de-chanel"],
  seo: { title: "…", description: "…" },
}
```

### Sizes and prices

* Prices are whole PKR numbers. Use `price: null` if a price isn't known yet: the order button is then disabled for that product.
* Set `available: false` to hide a size completely.
* **Before launch:** replace the sample prices and set `pricesArePlaceholders: false` on every product. While any product still has `true`, a "Preview: prices are placeholders" bar shows on every page, and Product structured data stays off.

### Hide a perfume

Set `published: false`. Its page, card and sitemap entry disappear on the next build. Categories with no published perfumes are hidden automatically.

### Add a category

Add an entry to `src/data/categories.ts` with a unique `slug`, then reference that slug in products' `categorySlugs`.

### Approve a review

Add **genuine** reviews only, with the customer's permission, to `src/data/reviews.ts` and set `approved: true`. Reviews with a `productSlug` appear on that product page; the latest three also appear on the homepage. The review sections stay hidden while there are none. Review/rating structured data is intentionally not generated.

---

## Replacing images and brand assets

| Asset | How |
| --- | --- |
| Product photos | Put files in `public/images/products/` (WebP or AVIF, about 1200×1500, 4:5 portrait, on a plain background). Update `images` in `products.ts` with the path, real `width`/`height`, and descriptive alt text. The first image is the main one; additional images appear as thumbnails. |
| Hero image | Replace `public/images/placeholders/hero-placeholder.svg` (or point `src/pages/index.astro` at a new file). If the photo is meaningful, give it alt text. |
| Logo | Add e.g. `public/images/brand/logo.svg`, then set `logo: { src: "/images/brand/logo.svg", width: 160, height: 32 }` in `site.ts`. |
| Favicon | Replace `public/favicon.svg`. |
| Social share image | Replace `public/images/brand/og-default.png` (1200×630 PNG/JPG). |
| Fonts | Fraunces (headings) and Inter (body) are open-licence fonts bundled locally via `@fontsource-variable`. To use licensed brand fonts, add `@font-face` rules and change `--font-display` / `--font-body` in `tokens.css`. |
| Colours | Edit the variables at the top of `src/styles/tokens.css` (`--color-accent` is the oxblood accent). |

---

## WhatsApp ordering

* Number is set once in `src/config/site.ts` (`whatsappNumber: "923187661533"`, digits only).
* The product page builds a `https://wa.me/923187661533?text=…` link with the product, size, quantity, unit price, estimated total and product URL, encoded with `encodeURIComponent`.
* It updates live when size or quantity changes (max quantity: `maxOrderQuantity`).
* A "Copy order details" fallback appears in browsers that support the clipboard.
* Nothing is submitted by the website: the customer sends the message, and the order is confirmed in the chat.

---

## Deploying to Cloudflare (free plan)

The site is pure static files in `dist/`, served by **Cloudflare Workers static assets** (`wrangler.jsonc`). No adapter or Worker code is needed.

### One-time setup

1. Create a free Cloudflare account and add `scent24-7.com` (Websites → Add a domain). Follow the steps to change the nameservers at your registrar.
2. Log in from this folder: `npx wrangler login`.
3. Deploy: `npm run deploy` (builds, then runs `wrangler deploy`).
4. In the Cloudflare dashboard → Workers & Pages → **scent247** → Settings → Domains & Routes → **Add custom domain** → `scent24-7.com`. Optionally add `www.scent24-7.com` too.
5. Redirect `www` to the main domain: Rules → Redirect Rules → *Redirect from WWW to root* template (301).
6. Open `https://scent24-7.com` and confirm HTTPS works before announcing the site.

### Automatic deploys from GitHub (optional)

Workers & Pages → Create → Import a repository → pick this repo, then set:

* Build command: `npm run build`
* Deploy command: `npx wrangler deploy`

Every push to `main` then rebuilds and deploys. Check Cloudflare's current free-plan limits before launch, as they can change.

### After launch: search engines

1. Verify `https://scent24-7.com` in [Google Search Console](https://search.google.com/search-console) (DNS TXT record via Cloudflare is easiest).
2. Submit `https://scent24-7.com/sitemap-index.xml`.
3. Optionally do the same in Bing Webmaster Tools (it can import from Search Console).
4. Use URL Inspection on a few product pages, then watch Page indexing, queries and clicks over the following weeks.
5. Validate structured data with the [Rich Results Test](https://search.google.com/test/rich-results) once real prices are live.
6. Test performance with [PageSpeed Insights](https://pagespeed.web.dev/) on mobile.

Indexing and rankings are not guaranteed; improve titles and descriptions based on real Search Console data.

---

## Still needed from the owner

- [ ] **Real prices** for 30ml / 50ml / 100ml for every perfume; then set `pricesArePlaceholders: false`.
- [ ] **Verify fragrance notes.** Bleu de Chanel, Creed Aventus, Bombshell and Dunhill Desire currently show the *original* fragrances' published notes as a reference (`notesSource: "reference"`). Confirm or replace them, and switch to `"verified"` if they describe your blend.
- [ ] **Descriptions and notes for J. Spark and Dirham.** These currently show a short "profile coming soon" description.
- [ ] **Confirm categories.** J. Spark and Dirham are placed in *Unisex* as a best guess.
- [ ] **Approve product naming.** Products are named "Inspired by …" with a non-affiliation disclaimer (`inspiredByDisclaimer` in `site.ts`). Check this wording is right for your business.
- [ ] Product photography, logo, favicon, hero image and share image.
- [ ] About page brand story; shipping, delivery and returns policy; privacy policy review. Then set `policiesApproved: true` in `site.ts` to remove the draft notices.
- [ ] Contact email and social links, if any (`site.ts`).
- [ ] Genuine customer reviews, with permission.

## Known limitations

* No cart, payment or stock tracking by design: ordering is a WhatsApp enquiry.
* Without JavaScript the catalogue, product pages and WhatsApp link still work, but filters and live size/quantity updates need JS (the no-JS order link uses the smallest size × 1, with a note to mention changes in the chat).
* Images in `public/` are served as-is: export photos at sensible sizes (WebP/AVIF, ≤ 300 KB each).
* `npm run preview` shows Astro's own 404 for unknown URLs; on Cloudflare, `dist/404.html` is served with a 404 status.
