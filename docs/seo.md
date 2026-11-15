# Search and social metadata

`lib/site.ts` defines the canonical origin, title, and description. The origin is `https://www.epicliem.com`; the live apex domain redirects there with HTTP 308. `lib/portfolio.ts` remains the source for all biography, career, and project facts.

## Public pages

The desktop homepage links to `/projects` and `/about`. `/projects` links to `/projects/flowcast`, `/projects/notebrew`, `/projects/micropantry`, and `/projects/emp`. These reading pages are prerendered HTML with ordinary anchor links, so content and navigation work without JavaScript. The homepage also offers these destinations in a `noscript` notice. Unknown project slugs return HTTP 404. `/desktop` retains its permanent redirect to `/`.

Each public page has a unique title and description, a self-referencing canonical, and matching Open Graph/Twitter titles and descriptions. `lib/seo.ts` explicitly includes the shared social image on child pages because Next.js replaces nested metadata objects rather than merging their fields. `app/opengraph-image.tsx` generates the existing 1200×630 PNG with the local Terminess font.

JSON-LD describes the WebSite and Person on the homepage, a ProfilePage on `/about`, a CollectionPage/ItemList on `/projects`, and CreativeWork/BreadcrumbList entities on project detail pages. The person's `alternateName` connects EpicLiem with Liem Luttrell. Descriptions and profile links come from the same data shown to readers. `app/structured-data.tsx` escapes `<` before embedding JSON. No ratings, invented dates, or review counts are included. Structured data does not guarantee a rich search result.

`/sitemap.xml` lists exactly the seven public canonical URLs, excluding administration, redirects, and missing pages. No artificial update timestamps or priority values are emitted. `/robots.txt` allows production crawling and disallows `/admin`; administration independently declares noindex/nofollow. `VERCEL_ENV=preview` builds set noindex/nofollow for all public pages, disallow crawling, and produce an empty sitemap. Googlebot may use large image previews in production.

## Ownership and indexing after deployment

1. Add `epicliem.com` as a Domain property in [Google Search Console](https://search.google.com/search-console). Verify the provided DNS TXT record through the DNS provider. A Domain property covers the apex and `www`, HTTP and HTTPS.
2. Alternatively, verify the URL-prefix property `https://www.epicliem.com/` with the HTML-tag method: put only the supplied token in `GOOGLE_SITE_VERIFICATION` in the production environment and redeploy. The root layout emits the verification meta tag. DNS verification does not need this environment variable.
3. Submit `https://www.epicliem.com/sitemap.xml` in Search Console. Use URL Inspection on the public URLs after deployment to inspect the fetched/rendered page and request indexing where appropriate.
4. In [Bing Webmaster Tools](https://www.bing.com/webmasters/), import the verified Search Console property, or verify with the HTML token in `BING_SITE_VERIFICATION` and redeploy. Submit the same sitemap.
5. Check indexing/canonical reports and Core Web Vitals as real traffic accumulates. Use the [Rich Results Test](https://search.google.com/test/rich-results) for supported markup; valid schema alone does not establish eligibility or indexing. Local checks do not establish field performance or rankings.

The verification tokens are optional and documented in `.env.example`. Use the values issued by Google/Bing. The SEO pages were published to production after approval. Search Console account verification and sitemap submission require authenticated access; DNS was not changed.

For Bing URL notifications, the site's public IndexNow ownership file is `/42283285095afc5a163e926344ec5b21.txt`. Keep this file deployed while the key is in use. Submit only changed public URLs from the canonical host to `https://www.bing.com/indexnow` using the [IndexNow protocol](https://www.indexnow.org/documentation). A 200 response confirms receipt; 202 means key validation is still pending. Neither response establishes that a URL is indexed. IndexNow URL notifications are separate from sitemap submission inside Bing Webmaster Tools and do not submit to Google.

Bing Webmaster Tools also uses `/BingSiteAuth.xml` to verify the canonical site's ownership. Retain this file after verification. Its public verification code is distinct from the private Bing API key; API keys must never be committed.

## Verification

Run the production server, then the repeatable HTTP assertions:

```sh
npm run build
npm run start -- --hostname 127.0.0.1 --port 3127
npm run test:seo -- http://127.0.0.1:3127
```

To verify preview protection, stop the server, rebuild with `VERCEL_ENV=preview npm run build`, start it again, and run `npm run test:seo -- http://127.0.0.1:3127 --preview`. Restore a normal production build afterward. Assertions cover all seven routes' metadata and JSON-LD, server-rendered content, internal links, sitemap coverage, robots policy, admin noindex, unknown-URL 404s, the legacy redirect, and actual social PNG responses and dimensions.

Validated for this pass:

- Production build and `npm run typecheck` passed. `npx eslint app lib scripts` passed. Full `npm run lint` also scans pre-existing untracked `output/` design-study scripts containing errors; those files were preserved.
- Production and preview HTTP assertions passed for all seven public URLs.
- `npx tsx --test lib/forms.test.ts lib/admin.test.ts app/desktop/window-state.test.ts app/desktop/handheld-viewport.test.ts`: 36 tests passed.
- Headless Chrome exercised all six reading pages at 320, 390, 768, and 1440 pixels with JavaScript enabled and disabled. It checked overflow, project/about navigation, desktop/mobile homepage entry links, return navigation, keyboard focus, and 200% text resize. No page errors. Project index, biography, and Flowcast screenshots were visually inspected. This was local Chromium QA, not a native-device or search-engine indexing test.

## Copy and design gate

Scope: reading pages and added homepage navigation. Design read: a portfolio reading view for visitors and recruiters, continuing the existing Slate & Amber desktop identity; ENERGY 1 / RHYTHM 2 / MOTION 1. Existing Terminess type and palette preserve identity; the heading is the focal point, amber identifies links, and document spacing separates projects and career entries. No decorative assets or animation were added.

- Hard gate PASS: build and HTTP/browser checks passed; narrow layouts and 200% text reflow passed; existing facts were reused; new navigation has real destinations.
- Purpose gate PASS: colors and type reuse the existing system; sections follow actual biography, career, and project content. No decorative pattern, invented social proof, or generic feature grid was added.
- Liveliness PASS: the stated dials match the static view; portfolio type and palette supply the identity motif; heading scale, whitespace, and amber links provide hierarchy.
- Craftsmanship PASS: screenshot review found readable layouts; links and keyboard focus were exercised; foreground/muted/link contrast against the document background measured 8.11:1, 5.91:1, and 5.36:1. Link contrast against the desktop surface measured 4.65:1. No unsupported claims or dead controls were added.

NoteBrew's existing plain-text policy remains at `/notebrew/privacy-policy.txt`, linked from its project page, retaining its May 10, 2025 date and policy statements.
