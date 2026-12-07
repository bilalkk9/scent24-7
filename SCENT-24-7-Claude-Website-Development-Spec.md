# SCENT 24/7 --- Website Build Specification

> **Purpose:** This is the implementation brief for Claude Code. Build a
> complete, production-ready, static perfume catalogue and
> WhatsApp-ordering website for SCENT 24/7.
>
> **Primary domain:** `https://scent24-7.com`\
> **Currency:** PKR\
> **Market:** Pakistan (initial launch)\
> **WhatsApp order number:** `+92 318 7661533`\
> **Product sizes:** 30ml, 50ml, 100ml\
> **Hosting budget:** Prefer \$0 recurring hosting cost using
> Cloudflare's free offering. The already-purchased domain renewal is a
> separate cost.

------------------------------------------------------------------------

## 1. Instructions to Claude Code

Act as a senior frontend engineer, technical SEO specialist,
accessibility-minded UI engineer, and product designer.

Build the actual working website in the current project directory. Do
not stop after producing a plan, wireframe, screenshot, or code
snippets. Inspect the existing repository first. If it is empty,
scaffold the project. If it already contains work, preserve useful
existing code and explain any significant changes.

### Non-negotiable requirements

1.  Deliver a complete, responsive, static website for SCENT 24/7.
2.  Use Astro with TypeScript and standard CSS. Keep JavaScript limited
    to interactive features that need it.
3.  Generate real, crawlable static HTML pages for every product and
    important content page.
4.  Use local placeholder product images for now. Do not fetch random
    product images from the internet or invent brand assets. The owner
    will supply final product photography, logo, fonts (if licensed),
    and other assets later.
5.  Make all products, variants, prices, categories, featured flags,
    descriptions, fragrance notes, and related-product references
    editable from structured data files.
6.  Make the Buy/Order buttons open WhatsApp with a correctly encoded
    prefilled order message.
7.  Implement working search, category filters, sorting, featured
    products, product variants, customer reviews, and related perfumes.
8.  Prioritise technical SEO, semantic HTML, accessibility, mobile
    performance, and Core Web Vitals.
9.  Do not add a database, paid CMS, paid plugin, paid font, paid icon
    pack, payment gateway, cart backend, or server-side dependency.
10. Do not fabricate customer reviews, product claims, prices, stock
    status, certifications, awards, ratings, ingredients, or fragrance
    performance.
11. Do not use an AI-generated visual style or generic template
    aesthetic. The visual direction must feel deliberately art-directed
    and premium.
12. Before finishing, run the production build, fix errors and warnings
    where practical, and provide exact local preview and deployment
    instructions.

If a requirement is unclear, make a conservative, documented choice and
keep it easy to change. Do not invent business information.

------------------------------------------------------------------------

## 2. Brand and design direction

### Brand

-   Brand name: **SCENT 24/7**
-   Domain: `scent24-7.com`
-   Business: Perfumes and fragrances
-   Initial market: Pakistan
-   Currency: PKR
-   Primary conversion: WhatsApp order enquiry

The hyphen belongs only in the domain. Display the brand as **SCENT
24/7** everywhere in the website UI, page titles where appropriate,
metadata, and social previews.

### Creative direction: restrained fragrance editorial

Design a refined, editorial fragrance storefront. It should feel like a
small independent fragrance house with careful product curation---not a
generic dropshipping store, AI-generated landing page, or copied Shopify
theme.

Use these principles:

-   Strong typography and considered spacing.
-   A clear editorial hierarchy: confident headings, quiet supporting
    copy, precise product information.
-   Product photography should be the visual focus once real assets are
    supplied.
-   Use a restrained palette, for example warm ivory/paper, deep
    charcoal, muted stone, and one subtle brand accent. Define colours
    as CSS variables so the owner can adjust them.
-   Use borders, whitespace, grid structure, and typography rather than
    decorative effects.
-   Use restrained motion only where it improves feedback or navigation.
-   Make mobile layouts feel intentionally designed, not merely
    compressed desktop layouts.
-   Ensure the interface remains attractive with placeholder images.

### Avoid these visual clichés

-   Purple/blue/pink AI gradients.
-   Glowing blobs, random abstract 3D shapes, and decorative floating
    spheres.
-   Glassmorphism cards everywhere.
-   Excessive rounded cards and pill-shaped controls.
-   Huge generic hero slogans with no brand meaning.
-   Fake luxury gold-on-black styling used indiscriminately.
-   Random Unsplash perfume photos or mismatched stock imagery.
-   Fake badges such as "Best Seller", "100% authentic", "Luxury", or
    "Premium" unless the business owner verifies the claim.
-   Fake testimonials, fabricated star ratings, countdown timers, fake
    scarcity, or fake sale prices.
-   Overanimated scroll effects, cursor effects, and unnecessary
    parallax.
-   Emoji used as product icons or visual substitutes for real assets.

Do not force every section into a card. Use a mixture of open editorial
layouts, product grids, typography, dividers, and occasional contained
panels.

### Responsive design

Support at least:

-   Small mobile: 320px and above.
-   Common mobile: 375px--430px.
-   Tablet: 768px.
-   Laptop: 1024px--1440px.
-   Large desktop: 1600px and above.

Avoid horizontal overflow. Product cards, navigation, filters, variant
selectors, and WhatsApp actions must be usable by touch.

------------------------------------------------------------------------

## 3. Technology stack

Use a deliberately small stack.

  -----------------------------------------------------------------------
  Concern                 Technology              Reason
  ----------------------- ----------------------- -----------------------
  Framework               Astro (current stable   Static-first output and
                          release)                low client-side
                                                  JavaScript

  Language                TypeScript              Safer product data and
                                                  component contracts

  Styling                 CSS / CSS variables     No need for a heavy
                                                  styling framework

  Product data            Local TypeScript or     No database or external
                          JSON data               service

  Search and filters      Small client-side       Works against the
                          JavaScript              statically rendered
                                                  catalogue

  Icons                   Inline SVG or           No paid icon dependency
                          accessible text labels  

  Hosting                 Cloudflare Workers      Free-tier static
                          static assets           hosting option
                          (preferred current      
                          Cloudflare path)        

  Deployment              Wrangler CLI and GitHub Repeatable deployment
                          repository              

  Domain / DNS            Existing                Custom domain and HTTPS
                          `scent24-7.com` managed 
                          through Cloudflare DNS  

  Sitemap                 `@astrojs/sitemap`      Automatically generated
                                                  sitemap

  Images                  Local files in          Owner controls product
                          `public/images/`        photography
  -----------------------------------------------------------------------

### Important architecture decision

This is a static catalogue and WhatsApp enquiry website, not a full
transactional e-commerce platform.

-   Product and page HTML is generated at build time.
-   Search and filters run in the browser.
-   Variant selection updates the displayed price and selected order
    details.
-   WhatsApp receives the order details through a `wa.me` link.
-   No customer account, online payment, order database, inventory
    synchronisation, or server-side checkout is included.
-   Clicking Buy does not place or confirm an order. It opens WhatsApp;
    the customer must send the message and the business must confirm the
    order.

Do not add an Astro server adapter for this static-only project unless a
genuinely required server feature is introduced later. A static Astro
build does not need the Cloudflare adapter.

------------------------------------------------------------------------

## 4. Free hosting and services

### Preferred: Cloudflare Workers static assets

Cloudflare's current Astro documentation recommends Workers for new
projects. Deploy the built static `dist/` assets using Wrangler.

Official documentation: - Astro deployment guide:
https://docs.astro.build/en/guides/deploy/cloudflare/ - Cloudflare
Workers static assets:
https://developers.cloudflare.com/workers/static-assets/ - Cloudflare
Workers Builds:
https://developers.cloudflare.com/workers/ci-cd/builds/ - Cloudflare
pricing: https://www.cloudflare.com/plans/developer-platform/

Use the free plan where it meets the project's needs. Confirm current
quotas and terms in the official Cloudflare documentation before launch
because limits and plan details can change.

Expected setup: 1. Create a free Cloudflare account. 2. Put the domain's
DNS on Cloudflare if it is not already there. Follow Cloudflare's domain
onboarding instructions and update nameservers at the domain registrar
only when ready. 3. Create a GitHub repository for the website. 4. Build
the Astro site locally. 5. Add a Wrangler configuration for static
assets. 6. Connect the GitHub repository to Cloudflare Workers Builds,
or deploy manually using Wrangler. 7. Add `scent24-7.com` as the custom
domain and follow the DNS/verification steps shown by Cloudflare. 8. Set
the canonical host to `https://scent24-7.com` and redirect the `www`
host to the canonical host if both are configured. 9. Confirm HTTPS
works before announcing the site.

### Example static Wrangler configuration

Use the current Wrangler configuration format and verify it against the
installed Wrangler version. For a static Astro build, the configuration
should be equivalent to:

``` jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "scent247",
  "compatibility_date": "2026-12-07",
  "assets": {
    "directory": "./dist"
  }
}
```

Do not add a Worker entry point, Astro Cloudflare adapter, database, KV
namespace, or server functions for this static project unless needed
later.

### Build and deployment commands

Use npm unless the repository already uses another package manager.

``` bash
npm install
npm run dev
npm run build
npm run preview
```

If a preview script is not included by Astro's scaffold, configure an
appropriate local preview command and document it.

Install Wrangler as a development dependency:

``` bash
npm install -D wrangler
```

Manual deployment:

``` bash
npx wrangler deploy
```

For Git-connected Cloudflare Workers Builds, use the deployment
configuration supported by the current dashboard: - Build command:
`npm run build` - Deploy command: `npx wrangler deploy`

Do not assume a Pages dashboard workflow if using Workers. Cloudflare's
product interface and deployment recommendations can change; follow the
current official guide.

### Other free tools

Use only if useful; none should be required to run the site:

-   **GitHub Free:** private or public source repository and version
    history. Keep the repository private unless there is a reason to
    publish it.
-   **Google Search Console:** free search indexing and SEO performance
    monitoring.
-   **Bing Webmaster Tools:** free indexing and search performance
    monitoring.
-   **Google Analytics 4:** optional; only add if the owner wants
    analytics and has configured the required privacy
    disclosures/consent for their audience.
-   **Cloudflare Web Analytics:** optional privacy-conscious traffic
    measurement; check current availability and terms.
-   **Google PageSpeed Insights:** free performance testing.
-   **Schema Markup Validator / Rich Results Test:** free
    structured-data validation.

Do not add analytics by default. The website should work without
tracking scripts.

### Costs that may still exist

-   Domain registration and renewal: already purchased; future renewal
    is not free.
-   Optional paid email hosting: not included. A `mailto:` contact link
    or a free email forwarding option may be used if available, but do
    not promise a free mailbox.
-   Optional paid business email, premium fonts, paid stock photos, paid
    email services, or third-party apps: not required.

------------------------------------------------------------------------

## 5. Business configuration

Create one central configuration file, for example `src/config/site.ts`.

Suggested values:

``` ts
export const siteConfig = {
  name: "SCENT 24/7",
  domain: "https://scent24-7.com",
  currency: "PKR",
  locale: "en-PK",
  country: "PK",
  whatsappNumber: "923187661533",
  whatsappDisplayNumber: "+92 318 7661533",
  defaultLanguage: "en",
};
```

Important phone-number handling:

-   The supplied local number is `03187661533`.
-   For WhatsApp Click to Chat, use the international number
    `923187661533`.
-   Do not include `+`, spaces, brackets, or hyphens in the `wa.me` URL
    number.
-   Do not expose the number in multiple hardcoded places. Read it from
    the central configuration.
-   Make it easy to update if the business changes its WhatsApp number.

Use
`Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 })`
or a tested equivalent for consistent price formatting. If the
environment formats PKR inconsistently, use a small explicit formatting
helper such as `PKR 1,500` and document it.

------------------------------------------------------------------------

## 6. Website information architecture

Create these routes:

  -----------------------------------------------------------------------
  Route                               Purpose
  ----------------------------------- -----------------------------------
  `/`                                 Homepage

  `/perfumes/`                        All perfumes, search, category
                                      filters and sorting

  `/categories/[slug]/`               Category listing pages

  `/perfumes/[slug]/`                 Individual perfume detail pages

  `/about/`                           Brand story; use editable draft
                                      copy and mark business facts for
                                      owner approval

  `/contact/`                         Contact information and WhatsApp
                                      CTA

  `/shipping-returns/`                Shipping and returns policy
                                      placeholder requiring owner
                                      approval

  `/privacy-policy/`                  Privacy policy draft requiring
                                      owner/legal review

  `/404.html` or Astro 404 route      Helpful not-found page
  -----------------------------------------------------------------------

Do not publish invented shipping fees, delivery times, return
conditions, legal promises, physical addresses, or social links. Use
clearly marked editable placeholders for information the owner has not
provided. If a policy is not approved, label it as a draft in the
code/content and do not imply it is final.

### Header

-   Brand logo placeholder, with a text fallback showing `SCENT 24/7`.
-   Navigation: Home, Perfumes, Categories, About.
-   Search access.
-   Mobile navigation with keyboard support and clear open/close state.
-   Do not show empty social links or non-working icons.

### Homepage sections

Build a considered homepage with:

1.  Header and navigation.
2.  Hero section with brand-led copy, one clear CTA to browse perfumes,
    and a replaceable hero image placeholder.
3.  Featured perfumes sourced from product data.
4.  Shop by category section.
5.  A short brand introduction.
6.  A customer review section that only renders approved, genuine
    reviews. If there are no real reviews yet, use a tasteful "Customer
    feedback coming soon" state or omit the section.
7.  A final WhatsApp/contact CTA.
8.  Footer with navigation, contact details, policy links, and only
    confirmed social links.

Avoid filling the homepage with every available component. The product
catalogue should remain the main focus.

### Perfume collection page

Include: - Search input. - Category filter. - Optional scent family
filter if product data contains scent families. - Sort options:
Featured, Name A--Z, Price low to high, Price high to low. - Product
count. - Clear filters action. - Empty search/filter state. - Responsive
product grid. - Accessible labels and keyboard interaction.

Filters and search should update the visible product grid without
requiring a page reload. Ensure the catalogue is still rendered as
crawlable HTML before JavaScript enhancement. Do not make the entire
product listing dependent on a client-side API request.

### Category pages

Generate a static page for each category in the data. Each page needs: -
Unique title and description. - Category introduction. - Products in
that category. - Breadcrumbs. - Canonical URL. - Relevant internal
links.

Do not create thin category pages with no products or useful content.
Hide categories that have no published products.

### Product detail page

Every published product needs its own static URL and page.

Display: - Breadcrumbs. - Product name. - Brand/product image gallery
area (placeholder images initially). - Short summary and detailed
description. - Fragrance family and notes only when supplied. - Variant
selector for 30ml, 50ml, and 100ml where available. - Selected variant's
price. - Quantity selector, minimum 1. - Availability text only if the
owner supplies accurate stock data. Otherwise omit stock status. -
WhatsApp order button. - Product details and any owner-approved usage
information. - Related perfumes. - Genuine customer reviews for that
product, if supplied. - Clear return to catalogue link.

Variant selection must update price and selected size immediately. Do
not show a variant that is unavailable for a product.

### Related perfumes

Use explicit related product slugs in product data when supplied. If
none are set, use a simple deterministic fallback based on shared
categories or scent family. Never recommend the current product as
related. Do not randomly change related products on every render.

------------------------------------------------------------------------

## 7. Product data model

Keep catalogue data in a single maintainable location, for example:

``` text
src/data/products.ts
src/data/categories.ts
src/data/reviews.ts
```

Use TypeScript types. Suggested product shape:

``` ts
export type ProductVariant = {
  size: "30ml" | "50ml" | "100ml";
  price: number; // PKR, integer
  available: boolean;
};

export type PerfumeProduct = {
  id: string;
  slug: string;
  name: string;
  brand?: string;
  shortDescription: string;
  description: string;
  categorySlugs: string[];
  fragranceFamily?: string;
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
  variants: ProductVariant[];
  images: {
    src: string;
    alt: string;
  }[];
  featured: boolean;
  published: boolean;
  relatedProductSlugs?: string[];
  seo: {
    title?: string;
    description?: string;
  };
};
```

Use real, owner-provided product information only. Do not assume the
perfumes are original designer products, inspired impressions, decants,
oils, or official brand stock unless the owner confirms the exact
product type and wording. Avoid trademark misuse and misleading product
descriptions.

### Initial demo products

The owner has previously mentioned fragrance names including: - J.
Spark - Bleu de Chanel - Creed Aventus - Victoria's Secret Bombshell -
Dirham - Dunhill Desire

These may be used as draft/demo catalogue entries only if the owner
confirms they are the products being sold and approves how each is
described. Do not assert that products are authentic, official,
licensed, or affiliated with the named brands without evidence. Do not
invent prices. For initial development, use clearly marked placeholder
product names such as "Sample Fragrance 01" and placeholder prices in a
development-only dataset, or leave prices as `null` and disable ordering
until real prices are entered. Never publish fake prices.

### Product image placeholders

Create local placeholders such as:

``` text
public/images/placeholders/perfume-placeholder-01.svg
public/images/placeholders/perfume-placeholder-02.svg
public/images/placeholders/hero-placeholder.svg
```

Make placeholders visually consistent and intentionally designed. Use a
neutral bottle silhouette or typographic placeholder, not generated fake
product photography.

All product image references must be easy to replace from the product
data. Use meaningful alt text. Do not use a product name as image alt
text if the image is just a generic placeholder; label it as a
placeholder or use empty alt text if purely decorative.

### Data validation

Add a validation script or build-time checks to catch: - Duplicate
product slugs. - Duplicate product IDs. - Invalid/missing category
references. - Invalid related product references. - Negative prices. -
Empty variant lists on published products. - Duplicate variant sizes per
product. - Missing image paths. - Product pages with missing required
SEO descriptions. - Published products with no usable WhatsApp order
price.

A product with no valid price must not show an enabled Buy button.

------------------------------------------------------------------------

## 8. WhatsApp order flow

### WhatsApp URL

Use:

``` text
https://wa.me/923187661533?text=ENCODED_MESSAGE
```

Build the message using `encodeURIComponent`. Do not concatenate raw
user input into the URL.

### Suggested order message

Generate a message similar to:

``` text
Hello SCENT 24/7,

I would like to enquire about placing an order:

Product: [Product name]
Size: [Selected size]
Quantity: [Quantity]
Unit price: PKR [Price]
Estimated total: PKR [Price x Quantity]
Product link: [Canonical product URL]

Please confirm availability and delivery details.

Thank you.
```

Requirements: - Selected product, variant, quantity, unit price, total,
and product URL must be accurate. - Use the currently selected variant,
not the default variant, when the customer clicks Buy. - Quantity must
be a positive integer with a sensible maximum. - Recalculate the total
when variant or quantity changes. - Open WhatsApp in a new tab/window
using a normal anchor link where possible. Add `target="_blank"` and
`rel="noopener noreferrer"` if appropriate. - Provide a visible fallback
such as "WhatsApp not opening? Copy order details" only if implemented
correctly. - Do not claim that an order has been placed. It is an
enquiry until the customer sends the message and the business
confirms. - Do not collect customer name, address, or phone number on
the static website unless there is a deliberate, privacy-reviewed
reason. The business can collect delivery details in WhatsApp after
confirming the order.

Use a clear CTA such as "Order on WhatsApp" or "Enquire on WhatsApp",
not "Checkout" or "Pay now".

------------------------------------------------------------------------

## 9. Reviews

Reviews are manually managed static content.

Suggested review shape:

``` ts
export type CustomerReview = {
  id: string;
  productSlug?: string;
  customerDisplayName: string;
  reviewText: string;
  rating: 1 | 2 | 3 | 4 | 5;
  datePublished: string;
  approved: boolean;
};
```

Rules: - Only show reviews with `approved: true`. - Use real customer
feedback and obtain permission to publish the review/name. - Allow an
anonymous or first-name display option if the customer has not consented
to public attribution. - Never generate sample testimonials or
fabricated ratings. - Do not show an aggregate rating if there are no
genuine approved reviews. - Do not add `AggregateRating` or `Review`
structured data until the displayed reviews are genuine, visible, and
compliant with Google's structured-data guidelines. - Keep review
content editable in `src/data/reviews.ts`.

------------------------------------------------------------------------

## 10. SEO requirements --- high priority

SEO must be implemented as part of the page templates, not added at the
end.

### Technical SEO

-   Use static prerendered HTML for every product and category page.
-   Set `site: "https://scent24-7.com"` in Astro configuration.
-   Use clean, lowercase, descriptive URLs.
-   Use one canonical URL per indexable page.
-   Use unique `<title>` and meta description per page.
-   Use one clear `<h1>` per page and a logical heading hierarchy.
-   Use semantic landmarks: `header`, `nav`, `main`, `section`,
    `footer`.
-   Generate `sitemap-index.xml` or `sitemap.xml` using the official
    Astro sitemap integration, as appropriate for the installed version.
-   Create a useful `robots.txt` that permits public pages and points to
    the sitemap.
-   Add a custom 404 page.
-   Add Open Graph and Twitter/X card metadata.
-   Use descriptive internal links between homepage, categories, and
    product pages.
-   Add breadcrumbs to category and product pages.
-   Do not block CSS, JavaScript, or images needed to render the page.
-   Ensure all important content is present in initial HTML and not
    dependent on client-side rendering.
-   Use redirects only when a real old URL needs redirecting. Do not
    redirect all 404 pages to the homepage.

### Metadata templates

Homepage: - Title example: `SCENT 24/7 | Explore Fragrances` -
Description: Write natural copy describing the actual store and product
offering. Avoid keyword stuffing.

Collection: - Title example: `Shop Perfumes | SCENT 24/7` - Description:
Describe the available collection accurately.

Product: - Title example:
`[Product Name] – [Size/Collection Context] | SCENT 24/7` - Description:
Unique, accurate summary including relevant product details. Do not
stuff variants or repeated keywords.

Category: - Title example: `[Category Name] Perfumes | SCENT 24/7` -
Description: Unique category introduction.

Use sensible title lengths as editorial guidance, not rigid
character-count rules.

### Structured data

Implement valid JSON-LD where appropriate: - `Organization` or
`OnlineStore` for the business, using only verified details. - `WebSite`
for the website. - `BreadcrumbList` on relevant pages. - `Product` on
product detail pages only when the product information is accurate and
complete.

Important: - Do not invent a postal address, contact email, logo URL,
social profiles, return policy, shipping policy, inventory, or
availability. - Do not mark a WhatsApp enquiry as an online purchase or
claim checkout/payment is available. - Do not add fake `offers`,
ratings, review counts, or price validity dates. - Validate JSON-LD
using Google's Rich Results Test and Schema.org Validator. - Structured
data does not guarantee rich results or rankings.

### Search engine setup after launch

Document the owner's post-launch steps: 1. Verify
`https://scent24-7.com` in Google Search Console. 2. Submit the
generated sitemap. 3. Verify the site in Bing Webmaster Tools if
desired. 4. Check indexing and crawl errors. 5. Inspect important
product URLs. 6. Monitor impressions, clicks, queries, and page
indexing. 7. Update metadata and product copy based on real search data.

Do not promise first-page rankings, instant indexing, or a specific SEO
result.

### Content SEO

-   Write useful original product descriptions, not copied manufacturer
    descriptions.
-   Add genuine fragrance notes, concentration, format, size, and usage
    details only when verified by the owner.
-   Use natural language and explain what the product is.
-   Avoid repeating the same generic paragraph across all products.
-   Add descriptive image alt text when real images are supplied.
-   Create useful category descriptions.
-   Consider adding a fragrance guide or FAQ later only if it answers
    real customer questions. Do not generate dozens of thin SEO pages.

------------------------------------------------------------------------

## 11. Performance and image handling

-   Keep the site static and avoid unnecessary client-side frameworks.
-   Avoid large animation libraries.
-   Use responsive image sizes and modern formats (AVIF/WebP where
    supported).
-   Set image width and height or aspect ratio to prevent layout shift.
-   Lazy-load below-the-fold images.
-   Do not lazy-load the main hero/LCP image if it is the likely Largest
    Contentful Paint element.
-   Use `fetchpriority="high"` only for the actual LCP image when
    appropriate.
-   Use `srcset`/`sizes` or Astro's image tooling when beneficial.
-   Keep product thumbnails consistently cropped with
    `object-fit: contain` or another deliberate treatment appropriate to
    the supplied photography.
-   Do not crop bottle labels or distort product images.
-   Avoid loading remote font files from multiple providers. Prefer
    system font stacks initially or locally hosted, properly licensed
    fonts supplied by the owner.
-   Avoid third-party scripts unless approved.
-   Test with Lighthouse and PageSpeed Insights on mobile and desktop.

Targets: - Aim for strong Core Web Vitals and Lighthouse scores, but do
not hardcode or promise a perfect 100. - LCP: aim for 2.5 seconds or
less. - INP: aim for 200 milliseconds or less. - CLS: aim for 0.1 or
less. - Test on a real mid-range mobile device or throttled mobile
profile, not only a fast desktop.

------------------------------------------------------------------------

## 12. Accessibility requirements

-   All navigation and controls work with keyboard only.
-   Visible focus styles.
-   Correct labels for search, filters, quantity, and variant controls.
-   Buttons and links have clear accessible names.
-   Use buttons for actions and anchors for navigation.
-   Maintain sufficient colour contrast.
-   Do not communicate selected state through colour alone.
-   Provide meaningful alt text for real product images.
-   Decorative images use empty alt text.
-   Respect `prefers-reduced-motion`.
-   Mobile navigation must expose correct expanded/collapsed state.
-   Do not trap keyboard focus.
-   Product variant selection must be announced accessibly when
    practical.
-   Errors and empty states must be understandable.

------------------------------------------------------------------------

## 13. Suggested project structure

Use a clean structure similar to:

``` text
scent247/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── images/
│   │   ├── placeholders/
│   │   ├── products/
│   │   └── brand/
│   └── _headers
├── src/
│   ├── components/
│   │   ├── SiteHeader.astro
│   │   ├── SiteFooter.astro
│   │   ├── ProductCard.astro
│   │   ├── ProductGrid.astro
│   │   ├── ProductGallery.astro
│   │   ├── VariantSelector.astro
│   │   ├── QuantitySelector.astro
│   │   ├── WhatsAppOrderButton.astro
│   │   ├── SearchAndFilters.astro
│   │   ├── Breadcrumbs.astro
│   │   ├── ReviewList.astro
│   │   ├── RelatedProducts.astro
│   │   └── SEOHead.astro
│   ├── config/
│   │   └── site.ts
│   ├── data/
│   │   ├── products.ts
│   │   ├── categories.ts
│   │   └── reviews.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── perfumes/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── categories/
│   │   │   └── [slug].astro
│   │   ├── shipping-returns.astro
│   │   └── privacy-policy.astro
│   ├── scripts/
│   │   └── catalogue.ts
│   └── styles/
│       ├── tokens.css
│       ├── global.css
│       └── components.css
├── scripts/
│   └── validate-catalogue.ts
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── wrangler.jsonc
├── .gitignore
└── README.md
```

Adjust the structure if the current Astro version or project needs a
better arrangement. Do not create empty components that are never used.

------------------------------------------------------------------------

## 14. Security and privacy

-   No secrets or private API keys belong in frontend code.
-   Do not add a backend or collect customer data unnecessarily.
-   Encode WhatsApp message text safely.
-   Validate and sanitise any user-controlled values used in URLs or
    rendered output.
-   Do not store personal information in local storage.
-   Add only necessary security headers, and test them so they do not
    break Astro assets or required functionality.
-   Use HTTPS.
-   Do not add a cookie banner unless cookies or tracking technologies
    requiring consent are actually introduced.
-   If analytics are added later, document what is collected and update
    the privacy policy accordingly.

------------------------------------------------------------------------

## 15. Content and assets the owner will supply later

Create a clear asset replacement guide in `README.md`.

Expected owner-supplied assets:

-   Primary logo (prefer SVG, with PNG fallback if necessary).
-   Favicon.
-   Product images for each perfume.
-   Optional product detail/gallery images.
-   Hero or campaign image.
-   Brand typography files, if licensed for web use.
-   Final product names and descriptions.
-   Final variant prices for 30ml, 50ml, and 100ml.
-   Actual categories and fragrance families.
-   Verified fragrance notes and product specifications.
-   Genuine customer reviews and permission to publish them.
-   Confirmed social media URLs.
-   Approved shipping, return, privacy, and contact information.

Keep image paths and content references centralised so replacing
placeholders does not require editing multiple components.

------------------------------------------------------------------------

## 16. Acceptance criteria / definition of done

The website is not complete until all of the following work:

### Functionality

-   [ ] Homepage loads and navigation works.
-   [ ] Perfume listing displays published products.
-   [ ] Search filters products correctly.
-   [ ] Category filters work and can be cleared.
-   [ ] Sorting works.
-   [ ] Featured products are controlled by product data.
-   [ ] Every published product has a static detail page.
-   [ ] Variant selection updates the displayed price.
-   [ ] Quantity updates the order total.
-   [ ] WhatsApp button opens the correct number and prefilled message.
-   [ ] Message includes correct product, selected size, quantity,
    price, total, and product URL.
-   [ ] Products without a valid price cannot be ordered.
-   [ ] Related perfumes work.
-   [ ] Only approved real customer reviews display.
-   [ ] Empty states and 404 page are useful.
-   [ ] Mobile navigation and controls work.

### SEO

-   [ ] Every indexable page has a unique title and meta description.
-   [ ] Canonical URLs use `https://scent24-7.com`.
-   [ ] Sitemap builds successfully.
-   [ ] `robots.txt` references the sitemap.
-   [ ] Open Graph metadata is present.
-   [ ] Structured data is valid and contains no fabricated claims.
-   [ ] Product and category pages are crawlable without JavaScript.
-   [ ] No accidental `noindex` on public pages.
-   [ ] No broken internal links or missing image assets.

### Quality

-   [ ] No horizontal overflow at mobile widths.
-   [ ] Keyboard navigation works.
-   [ ] Visible focus states and sufficient contrast.
-   [ ] Images do not cause layout shifts.
-   [ ] No console errors in normal use.
-   [ ] No dead buttons or fake links.
-   [ ] No lorem ipsum or unapproved business claims on production
    pages.
-   [ ] Production build completes successfully.
-   [ ] README explains how to run, edit products, replace images,
    build, preview, and deploy.

### Deployment

-   [ ] Cloudflare account and project configured.
-   [ ] Domain DNS configured correctly.
-   [ ] HTTPS active.
-   [ ] Canonical domain works.
-   [ ] `www` redirect works if configured.
-   [ ] Search Console verification and sitemap submission instructions
    supplied.

------------------------------------------------------------------------

## 17. Implementation sequence for Claude

Work in these phases and verify each phase before moving on.

### Phase 1 --- Inspect and scaffold

-   Inspect repository and installed Node/npm versions.
-   Scaffold Astro with TypeScript if needed.
-   Configure static output and site URL.
-   Add the minimum required dependencies.
-   Add Wrangler static-assets configuration.
-   Confirm a clean initial build.

### Phase 2 --- Design system and shell

-   Establish design tokens, typography, spacing, colour, responsive
    breakpoints.
-   Build header, footer, navigation, and base layout.
-   Create the visual direction described above.
-   Check mobile and desktop layouts before adding all page content.

### Phase 3 --- Product data and catalogue

-   Add typed product, category, and review data.
-   Add placeholder image assets.
-   Add validation for product data.
-   Build product cards, collection, category pages, and product detail
    routes.
-   Confirm each product has its own static HTML output.

### Phase 4 --- Interactions

-   Implement search, category filters, sorting, variant selection,
    quantity, related products, and WhatsApp message generation.
-   Test the exact encoded WhatsApp URL.
-   Make sure no interaction requires a backend.

### Phase 5 --- SEO and accessibility

-   Add metadata, canonical links, sitemap, robots, Open Graph,
    breadcrumbs, and appropriate structured data.
-   Audit keyboard use, labels, contrast, and reduced motion.
-   Check page HTML and structured data.

### Phase 6 --- QA and performance

-   Run `npm run build`.
-   Fix TypeScript errors and build warnings.
-   Test all routes at mobile, tablet, and desktop widths.
-   Test search/filter combinations and WhatsApp messages.
-   Check missing assets, console errors, broken links, and 404.
-   Run Lighthouse/PageSpeed tests and address avoidable issues.

### Phase 7 --- Handover

-   Complete `README.md`.
-   Explain exactly how to add a perfume, add/edit variants and prices,
    add categories, approve reviews, and replace images.
-   Explain how to run locally and deploy to Cloudflare.
-   List any business content still awaiting owner approval.
-   Do not claim the website is live unless deployment has actually been
    completed and verified.

------------------------------------------------------------------------

## 18. Final instruction

Build a real, polished, fast, accessible, SEO-conscious static
website---not a concept mockup.

The most important priorities, in order:

1.  Brand quality and deliberate visual design.
2.  Correct product catalogue and product detail pages.
3.  Reliable variant and WhatsApp order flow.
4.  Excellent mobile experience.
5.  Technical SEO and crawlable static pages.
6.  Easy owner maintenance without a database or paid CMS.
7.  Free or zero-recurring-cost hosting within current provider limits.

Do not overengineer. Do not add features that require a paid service. Do
not use fake content to make the website look populated. Use clearly
identifiable placeholders until the owner supplies final assets and
product information.

At the end, report: - What was implemented. - Main files and routes. -
Commands to run locally. - How to edit product data and replace
images. - How to deploy to Cloudflare. - What the owner must still
provide or approve. - Any known limitations.
