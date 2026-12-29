# AppKitX

Global platform for free online calculators, developer utilities, and everyday tools.

## Design

The visual system and UI requirements are defined in [AppKitX-Design.md](./doc/AppKitX-Design.md). All UI work follows that specification.

## Status

Homepage, navigation, and footer implemented to the AppKitX Design System v1.0 (teal "Precision" theme). Forty tools are shipped across eight categories, each built on the reusable `ToolLayout` template with cross-linked related tools. `src/lib/tools.ts` is the authoritative registry; the original eighteen tools are listed below:

| Tool                         | Category        | English route                   | Spanish route                      |
| ---------------------------- | --------------- | ------------------------------- | ---------------------------------- |
| Percentage Calculator        | Calculators     | `/percentage-calculator`        | `/es/percentage-calculator`        |
| Discount Calculator          | Calculators     | `/discount-calculator`          | `/es/discount-calculator`          |
| Loan Calculator              | Calculators     | `/loan-calculator`              | `/es/loan-calculator`              |
| EMI Calculator               | Calculators     | `/emi-calculator`               | `/es/emi-calculator`               |
| Compound Interest Calculator | Calculators     | `/compound-interest-calculator` | `/es/compound-interest-calculator` |
| Savings Goal Calculator      | Calculators     | `/savings-goal-calculator`      | `/es/savings-goal-calculator`      |
| Retirement Calculator        | Calculators     | `/retirement-calculator`        | `/es/retirement-calculator`        |
| Scientific Calculator        | Calculators     | `/scientific-calculator`        | `/es/scientific-calculator`        |
| Unit Converter               | Converters      | `/unit-converter`               | `/es/unit-converter`               |
| Speed Converter              | Converters      | `/speed-converter`              | `/es/speed-converter`              |
| Base64 Encoder               | Developer tools | `/base64-encoder`               | `/es/base64-encoder`               |
| JSON Formatter               | Developer tools | `/json-formatter`               | `/es/json-formatter`               |
| QR Code Generator            | Developer tools | `/qr-code-generator`            | `/es/qr-code-generator`            |
| Date Calculator              | Date & time     | `/date-calculator`              | `/es/date-calculator`              |
| Time Zone Converter          | Date & time     | `/time-zone-converter`          | `/es/time-zone-converter`          |
| Age Calculator               | Date & time     | `/age-calculator`               | `/es/age-calculator`               |
| Word Counter                 | Text tools      | `/word-counter`                 | `/es/word-counter`                 |
| Case Converter               | Text tools      | `/case-converter`               | `/es/case-converter`               |

Category landing pages are live in every registered locale for [Calculators](/calculators), [Converters](/converters), [Developer tools](/developer-tools), [Date & time](/date-time), [Text tools](/text-tools), [Color & Accessibility](/color-accessibility), [Image tools](/image-tools), and [Health & Fitness](/health-fitness).

The M10.15 / M10.15.1 public-site editorial library is available in every registered locale: ten source-based PC-hardware guides per locale (starting at `/guides/` and `/es/guides/`), plus About, Contact, Privacy Policy, Terms of Use, and Affiliate Disclosure pages. The legal pages are deployed as visible drafts with review notices and must not be presented as final or compliant until the owner inputs in [PC-BUILDER-M10-15-OWNER-INPUTS.md](./doc/PC-BUILDER-M10-15-OWNER-INPUTS.md) are resolved. The guides are research-based and do not claim hands-on testing, benchmarks, or product ownership. The public contact address is `appkitx@gmail.com`. The PC Builder remains development-only and has no public route, navigation entry, or sitemap entry.

Global search (⌘K / Ctrl+K palette, hero search, nav trigger) searches the typed tool registry, localized per page. English is the source locale; Spanish (`/es/…`), French (`/fr/…`), Simplified Chinese (`/zh/…`), Hindi (`/hi/…`), Arabic (`/ar/…`), and Urdu (`/ur/…`) are shipped as provisional translations (see [Translation status](#translation-status)).

### Unit Converter

The Unit Converter (`/unit-converter`, `/es/unit-converter`) converts length, weight, temperature, area, and volume. Length and weight use exact factor-based definitions, temperature is affine and converts through kelvin, area uses square metres as its base, and volume uses cubic metres. Area covers square centimetres, square metres, square kilometres, square feet, square yards, acres, and hectares.

Volume includes millilitres, litres, and cubic metres plus explicitly labelled US customary units: US teaspoon, US tablespoon, US fluid ounce, US cup, US pint, US quart, and US gallon. These are US customary definitions derived from the 231-cubic-inch US gallon; they are not UK imperial units. UK imperial volume units, US dry measures, the 240 mL US legal cup, and the 250 mL metric cup are not included.

Conversions keep full precision internally and display up to 10 significant digits, formatted for the page language. Results can be copied, and changing any input clears the previous result.

### Time Zone Converter

The Time Zone Converter (`/time-zone-converter`, `/es/time-zone-converter`) converts a date and time between a curated list of major IANA time zones plus the device zone. It resolves the entered value as a wall-clock time in the source zone, then shows the converted time, both UTC offsets, the source-to-target difference, the weekday, and any change of calendar date across a fixed comparison table.

The resolver samples the zone offsets around the entered time and verifies every candidate by formatting it back into the zone. A local time inside a spring-forward gap is rejected with an explanation. A local time that occurs twice during fall-back selects the earlier instant and discloses the ambiguity. Supported dates run from 1900 to 2100. Offsets and DST rules come from the browser's IANA data; there is no time zone API, external service, or new dependency. The tool does not plan meetings, create calendar events, or convert recurring schedules.

### Retirement Calculator

The Retirement Calculator (`/retirement-calculator`, `/es/retirement-calculator`) has two modes. **Projected corpus** estimates the retirement corpus from current savings, a constant monthly contribution, and an expected nominal annual return. **Required monthly savings** solves the monthly contribution needed to reach a nominal target corpus. Both modes take whole-year ages (18–99 current, 19–100 retirement, retirement later than current), support the same five compounding frequencies as the Compound Interest Calculator, and default to end-of-month contributions with an optional beginning-of-month toggle.

Returns use the shared monthly-equivalent convention `g = (1 + r/m)^(m/12)`, `i = g − 1`. Inflation is optional and only adds an estimate in today's purchasing power (`nominal ÷ (1 + inflation)^years`); it never changes the nominal projection or the target, and the annual table stays nominal. Required monthly savings are rounded up to the next cent and verified against the target with a rebuilt ledger. The calculator projects accumulation only: it does not model withdrawals, retirement income, annual contribution increases, pensions, government benefits, taxes, fees, insurance, or healthcare, and it is currency-neutral. All projections are estimates based on user-entered assumptions, not guaranteed investment outcomes or personalized financial advice.

### Color & Accessibility

The Color & Accessibility category (`/color-accessibility`, localized under every registered locale) ships three browser-only tools backed by the shared pure module `src/lib/color.ts`:

- **Color Contrast Checker** (`/color-contrast-checker`) computes WCAG 2.2 relative luminance and contrast ratio for one opaque foreground/background pair. It accepts 3- or 6-digit hex values, shows AA/AAA results for normal text and large text plus the 3:1 AA non-text threshold, includes a live normal/large/UI preview, swap and reset controls, and copyable ratio. It does not audit HTML, fonts, images, gradients, or blend transparency.
- **Color Converter** (`/color-converter`) parses hex (`#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`), `rgb()`/`rgba()`, and `hsl()`/`hsla()` input (comma or space syntax) and shows CSS hex, RGB, and HSL outputs with alpha support, a live preview, per-format copy buttons, and a native color picker. HSL display values are rounded to at most two decimals; named colors and other color spaces are not supported.
- **Color Blindness Simulator** (`/color-blindness-simulator`) applies the full-severity Machado et al. (2009) color-vision-deficiency matrices in linear sRGB to a four-color palette, with linear-luminance achromatopsia, simulated hex values, and a sample text preview. It is an approximation for design checks, not a medical test, diagnosis, or accessibility guarantee.

All three tools validate input inline, expose keyboard-operable controls and live status messages, keep entered colors in the browser, and make no external requests.

### Image tools

The Image tools category (`/image-tools`, localized under every registered locale) ships two client-side, zero-upload tools backed by `src/lib/image-tools.ts` (pure rules) and `src/lib/image-browser.ts` (local canvas decode/encode/download helpers):

- **Image Compressor** (`/image-compressor`) accepts JPEG, PNG, and WebP files up to 25 MB, decodes them locally with `createImageBitmap`, re-encodes them on a canvas in WebP, JPEG, or PNG with a 10–100 quality slider for JPEG/WebP, and shows original and compressed previews, file sizes, percentage change, and a larger-output warning. PNG is lossless and ignores quality; JPEG fills transparency with white.
- **Image Resizer & Converter** (`/image-resizer`) accepts the same inputs, keeps width and height between 1 and 12,000 pixels within a 40-megapixel limit, supports a locked aspect ratio (via the labeled ToggleSwitch switch) or independent dimensions, keeps the original format or converts to JPEG/PNG/WebP, and downloads the result with localized size and dimension feedback.

Both tools keep files on the device: no uploads, no storage, and no third-party requests. Re-encoding strips metadata such as EXIF and GPS location. CSP report-only checks confirm no inline-style violations: previews render on canvases rather than inline styles or object URLs.

### Health & Fitness

The Health & Fitness category (`/health-fitness`, localized under every registered locale) ships two browser-only planning tools backed by the pure modules `src/lib/calorie.ts` and `src/lib/sleep.ts`:

- **Calorie Calculator** (`/calorie-calculator`) estimates adult BMR with the Mifflin-St Jeor equation and daily maintenance calories (TDEE) from sex, age, height, weight, and one of five activity factors (1.2–1.9). It accepts metric or imperial measurements (feet/inches and pounds), validates whole-year ages 18–100, heights 100–250 cm, and weights 30–300 kg (66–660 lb), and labels results as estimates, not medical advice.
- **Sleep Calculator** (`/sleep-calculator`) plans from a wake-up time or a bedtime using 4, 5, or 6 complete 90-minute cycles plus a 15-minute fall-asleep allowance. It shows suggested bedtimes or wake times, planned time in bed, and whether each falls on the previous, same, or next calendar day. It is a planning estimate, not medical advice.

Both tools calculate locally with no uploads, accounts, or storage, and localize their results and day labels.

### Fuel and Electricity Cost Calculators

Two currency-neutral everyday cost calculators live under Calculators in every registered locale:

- **Fuel Cost Calculator** (`/fuel-cost-calculator`) estimates trip fuel and cost from distance, efficiency in L/100 km, mpg (US), or mpg (UK), and a fuel price per liter, US gallon, or UK gallon. It converts through liters using exact definitions (`1 mile = 1.609344 km`, `1 US gallon = 3.785411784 L`, `1 UK gallon = 4.54609 L`).
- **Electricity Cost Calculator** (`/electricity-cost-calculator`) estimates appliance energy use in kWh and running cost from power in watts or kilowatts, hours per day (0–24), number of days, and a rate per kWh.

Both validate inputs inline, copy the result, keep all inputs in the browser, and make no regional price, tariff, or exchange-rate assumptions. Inputs and results are localized in every registered locale.

### Password Generator

The Password Generator (`/password-generator`, localized under every registered locale) creates random passwords with `crypto.getRandomValues()` only — there is no `Math.random()` fallback. Length is a whole number from 8 to 64 (default 16), and lowercase, uppercase, numbers, and symbols can be toggled independently with at least one set required. The optional ambiguous-character filter removes `0`, `O`, `1`, `l`, and `I`.

At least one character is drawn from every enabled set, the rest come from the combined pool, and a crypto-random Fisher–Yates shuffle mixes the result. Each character is picked with rejection sampling over one random byte, so the modulo is unbiased. The page reports estimated entropy (`length × log2(poolSize)`) and a coarse strength label, and shows a copy button with success and failure feedback. The interface states the labels are estimates, not a guarantee, and explains password-manager, unique-password, multi-factor authentication, and slow password-hashing guidance.

Passwords stay in the page: nothing is uploaded, stored in local storage or cookies, logged, or included in analytics events. Reloading or closing the page clears the displayed value. If Web Crypto is unavailable, generation stops with an alert instead of falling back to a weaker source.

## Analytics and consent

Production pages load Google Analytics 4 (measurement ID `G-YF9V8GSC89`) with Google Consent Mode v2. Analytics, advertising, and personalization storage all start denied. The consent banner grants analytics storage only when a visitor accepts, and "Cookie settings" in the footer reopens it. The GA tag script is injected only after analytics storage is granted — immediately for a returning granted visitor, or after an Accept click; rejecting keeps storage denied and clears any GA cookies. The loader is host-gated to `appkitx.com` and `www.appkitx.com`, so local previews and the Playwright suite never contact Google. The privacy policy documents the cookies, retention, and processing terms. Tool usage events, their privacy schema, and the manual GA4 internal-traffic verification procedure are documented in [GA4-TOOL-EVENTS.md](./doc/GA4-TOOL-EVENTS.md).

## Languages

Locale support is registry-driven: `src/i18n/config.ts` is the single source of truth, and the Astro i18n routing, the sitemap `i18n` option, the hreflang alternates, and the language switcher all derive from it. English is the default locale and stays unprefixed; every other locale is served under its prefix: Spanish `/es/`, French `/fr/`, Simplified Chinese `/zh/`, Hindi `/hi/`, Arabic `/ar/`, and Urdu `/ur/`. Arabic and Urdu render right-to-left (`dir="rtl"`).

### Translation status

Each locale carries machine-readable provenance in `src/i18n/config.ts`: `source` (the language the copy is written in), `provisional` (served, but no human review recorded), or `reviewed` (a complete review record exists). Automated tests prove structural completeness and token parity; they never prove linguistic quality.

| Locale               | URL     | Status      | Review                                                                                                                                                                                       |
| -------------------- | ------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English              | `/`     | Source      | —                                                                                                                                                                                            |
| Spanish              | `/es/…` | Provisional | Copy compared against the English source using an online translation service. No native-speaker review has been recorded, and no native-speaker approval is claimed.                         |
| French               | `/fr/…` | Provisional | Copy translated from the English source with an online translation service, including guides and information-page bodies. No native-speaker review has been recorded.                        |
| Chinese (Simplified) | `/zh/…` | Provisional | Copy translated from the English source with an online translation service, including guides and information-page bodies. No native-speaker review has been recorded.                        |
| Hindi                | `/hi/…` | Provisional | Copy translated from the English source with an online translation service, including guides and information-page bodies. No native-speaker review has been recorded.                        |
| Arabic               | `/ar/…` | Provisional | Copy translated from the English source with an online translation service, including guides and information-page bodies. No native-speaker review has been recorded; renders right-to-left. |
| Urdu                 | `/ur/…` | Provisional | Copy translated from the English source with an online translation service, including guides and information-page bodies. No native-speaker review has been recorded; renders right-to-left. |

All six non-default locales are entries in the explicit `PROVISIONAL_LOCALES` allowlist. The outstanding review, record template, and review checklist live in [TRANSLATION-REVIEWS.md](./doc/TRANSLATION-REVIEWS.md). While a locale remains provisional, the language switcher shows a localized provisional-translation caption. English remains the reference version for the translated legal pages and guides; each added locale keeps its own translated copy pending native-speaker review.

### Adding a language

1. Add a `LocaleMeta` entry to `locales` in `src/i18n/config.ts` (code, native name, English name, hreflang, `ogLocale`, direction, `intlLocale`) with `translation.status: "reviewed"` and a complete `review` record.
2. Create a complete dictionary at `src/i18n/dictionaries/<code>.ts` and register it in `dictionaries`. The `Record<LocaleCode, Dictionary>` type makes a missing or partial dictionary a compile error, and the `[locale]` pages plus the sitemap pick the locale up automatically.
3. Run `npm run check`, `npm test`, `npm run build`, and `npm run test:e2e`. Dictionary completeness and token parity are enforced generically; the routing and language-switcher end-to-end suites derive their locale sets from the registry, while explicit English/Spanish regression assertions remain.
4. **Merge gate**: a native speaker must review the complete user-facing copy — calculator labels, hints, errors, formulas, homepage, tool prose, metadata titles/descriptions, category copy, and navigation — and the review record (reviewer identity, reviewer type, date, scope, verdict) must be committed with the locale. A review by a fluent or professional reviewer is recorded as exactly that, never as native-speaker approval. Automated tests prove completeness, never translation quality.

Do not register a language or expose it in the switcher until its translations are complete and reviewed. A `provisional` locale is an explicit, allowlisted exception with a documented caveat — not a shortcut for new locales.

### Language behavior

- **Manual switcher**: a `<details>` disclosure in the navigation (and mobile drawer) lists every supported locale and links to the same page in that language. Choosing a language stores it under `appkitx.locale` in `localStorage`; the stored choice is honored on later visits, in both directions.
- **Browser-language detection ships disabled.** `AUTO_DETECT_ENABLED` in `src/i18n/preferences.ts` is the single kill switch. While it is `false` no detection code is emitted at all and a first visit never navigates, regardless of the browser's language. Enabling it (only after an SEO review) makes the pre-paint script match `navigator.languages` against supported locales on first visit.
- **No HTTP redirects, no server-side `Accept-Language` handling.** The only client-side navigation is the pre-paint preference script honoring an explicit choice (or, if enabled, a first-visit language match), and it only ever targets pages that exist in the target locale.
- **SEO trade-off (for review)**: both locale versions are fully rendered static HTML; non-JS crawlers always see exactly the requested URL. The preference script runs in `<head>` before paint, so there is no layout flash, and detection navigation is one-way (English pages may navigate to a matched locale; `/es/` pages never auto-navigate), so the Spanish URLs can never present as redirects to JavaScript-executing crawlers. `hreflang` alternates and `x-default` in the page head remain the primary language signals. If this trade-off is rejected, set `AUTO_DETECT_ENABLED` to `false` (already the default) and the site is free of all client-side navigation for visitors without a stored choice.

### SEO output

- Every indexable page carries a self-referencing canonical and reciprocal `hreflang` alternates for every supported locale, with `x-default` pointing at the unprefixed English URL — in the HTML head only. This includes the guide index, every guide, and the information pages.
- Every indexable page also shares one 1200×630 PNG social preview image at `/images/appkitx-og.png`, with localized alt text, explicit dimensions, and `summary_large_image` Twitter metadata. Guide articles use `og:type=article` with publication and modification timestamps.
- The sitemap pairs each translated page with its alternates for every registered locale (emitted by `@astrojs/sitemap` from the registry via `sitemapI18n()`); it never contains `x-default` — the plugin has no support for it — and never lists `/en` URLs.
- **404 limitation**: static output has a single `404.html`, so unknown paths — including locale-prefixed paths — serve the English noindex 404 page. Localized 404s are a future enhancement.

## Tools

`src/lib/tools.ts` is the single source of truth: only implemented tools are registered, and everything else derives from it — the homepage grid, the search palette, the footer, the 404 quick links, category membership, and the localized catalog (`src/i18n/tool-catalog.ts`). A planned tool is never registered, so it can never appear as a link, a search result, or a category member. Every registered tool resolves to a working page.

Every tool page renders through `ToolLayout` with a tool-specific component and view under `src/components/` and `src/views/`, plus thin route wrappers in `src/pages/` and `src/pages/[locale]/`. Tool logic lives in pure modules under `src/lib/` covered by Vitest; the Astro `<script>` blocks stay thin UI wrappers.

Adding a tool: register it in `src/lib/tools.ts`, add its dictionary strings to every locale, build the component and view, add the route wrappers, update the registry-derived tests, and run the standard validation (`npm run check`, `npm test`, `npm run build`, `npm run test:e2e`).

## Categories

Category landing pages are registry-driven. `src/lib/categories.ts` owns the taxonomy: an explicit `CATEGORY_SLUGS` map (stable English URL slugs, shared by every locale), the `CATEGORY_IDS` order, and membership helpers that read the `category` field on each tool in `src/lib/tools.ts`. There is no second list of tools per category, so a category page can only ever list registered, shipped tools.

- **Publication rule**: a category page ships when the category has at least `CATEGORY_PAGE_MIN_TOOLS` (2) registered tools. One-tool categories stay unpublished — a single-card page adds crawl surface without discovery value — and their URLs 404. `/calculators/` (English) and `/es/calculators/` (Spanish) are live.
- **Adding a category page**: add localized `categories.<Category>.page` copy to every dictionary — title, metaDescription, toolsHeading, and genuinely category-specific intro paragraphs (no repeated SEO templates, no claims the tools do not support) — then add the thin route wrappers `src/pages/<slug>.astro` and `src/pages/[locale]/<slug>.astro` for the shared `CategoryView` and run the standard validation. The dictionary-parity test fails until every locale has the page copy, and `CategoryView` fails the build if the category is under the two-tool threshold or missing copy.
- **Linking**: homepage chips and the footer Categories column activate automatically for published categories; each tool page links its category from the Related tools section ("See all"). Unpublished categories keep their in-page anchor on the homepage and render as plain text in the footer — never as links.
- **SEO**: category pages are indexable and carry a self-canonical, reciprocal `hreflang` alternates plus `x-default`, `BreadcrumbList` and `CollectionPage` JSON-LD, and the standard sitemap pairing across every registered locale. Unpublished categories are never built, listed, or linked.

## Analytics and real user measurements

The Astro application bundle does not include an application-managed analytics SDK. No analytics script is imported in `src/`, and the build does not emit an analytics snippet into `dist/`.

Production does have Cloudflare Web Analytics enabled for `appkitx.com`. The Cloudflare dashboard currently shows:

- Setup method: Automatic setup.
- Real User Measurements (RUM): enabled.
- Visitor data in the EU: excluded.

Cloudflare injects the beacon outside this repository. The production audit observed the Cloudflare beacon script from `static.cloudflareinsights.com` and requests to `/cdn-cgi/rum`. Local builds and previews do not include the production-injected beacon because Cloudflare adds it at the edge; the Playwright e2e suite therefore does not exercise it. The owner has decided to retain this configuration.

Cloudflare RUM is separate from Google Search Console. RUM provides visitor measurement and field performance data; Search Console remains the source for organic search impressions, clicks, CTR, indexing, and URL Inspection results.

### CSP implications

A future Content Security Policy must account for the externally injected Cloudflare RUM script and its required network destinations. The observed hostname `static.cloudflareinsights.com` and endpoint `/cdn-cgi/rum` are evidence of what production currently loads, not a complete CSP specification, and any future policy must be verified against the live response. No CSP is added by this documentation.

### Privacy and consent

The current Cloudflare dashboard setting excludes visitor data in the EU. That setting is not, by itself, a determination that GDPR, ePrivacy, or any other privacy or consent requirement is satisfied. Privacy and consent requirements need a separate, informed assessment if applicable.

The legal pages describe the current code and the documented Cloudflare, Google Analytics, and Search Console configuration. Their draft review notices were removed on 2026-12-17 after owner self-review (no independent legal counsel was engaged); the pages are not legal advice and do not certify compliance with any law. Spanish legal pages remain provisional translations with a reference-to-English caveat. This documentation does not add a cookie banner, consent manager, or legal conclusion.

## Search Console monitoring

Google Search Console is a manual, maintainer-operated surface. Nothing in this repository submits sitemaps, requests indexing, or reads Search Console data. Search Console remains a separate source of organic search performance data from the Cloudflare RUM described above; it is not the only measurement surface, and this repository does not read or record its data.

The confirmed arrangement, read on **2026-10-29**, is:

| Item             | State                                                          |
| ---------------- | -------------------------------------------------------------- |
| Property         | Domain property `appkitx.com`                                  |
| Primary owner    | `appkitx@gmail.com` (verified)                                 |
| Backup owner     | Owner's personal Gmail                                         |
| Verification     | DNS TXT record managed through Cloudflare                      |
| Sitemap          | `https://appkitx.com/sitemap-index.xml` submitted successfully |
| Sitemap index    | Publicly references `https://appkitx.com/sitemap-0.xml`        |
| Discovered pages | 20 as of 2026-10-29; production sitemap now exposes 52 URLs    |
| Page indexing    | Report was still processing; no page is recorded as indexed    |
| `robots.txt`     | Allows crawling                                                |

No Google account or Search Console setting is accessed or modified by this repository. The table is a read-only record supplied by the owner; it does not claim that any page is indexed. The production sitemap now exposes 52 URLs, but this is not a claim that Google has discovered or indexed all of them. A fresh sitemap and indexing review is still required.

### Automated checks (this repository)

- `npm run build` emits `dist/sitemap-index.xml` (referenced from `robots.txt`) and `dist/sitemap-0.xml` via `@astrojs/sitemap`, with alternates for every registered locale derived from the registry, no `/en` URLs, no `x-default`, and no 404.
- `npm run build` also emits `dist/llms.txt`, generated from the tool registry and the English guide collection, so AI crawlers get the same tool and guide index without a second hand-maintained list.
- Every indexable page emits one site-wide `Organization` node with the `https://appkitx.com/#organization` `@id`; `WebSite`, `WebApplication`, and `Article` publisher fields reference that id. `sameAs` lists only the owned, verified `https://dev.to/appkitx` profile.
- `npm test` asserts that the sitemap i18n configuration follows the locale registry (`tests/routing.test.ts`) and that canonical URL forms and the JSON-LD builders are consistent for every shipped page (`tests/seo.test.ts`).
- `npm run test:e2e` serves the production build and checks rendered canonicals, hreflang alternates, Open Graph, Twitter, and structured data per page, the noindex 404, the shared social image dimensions and format, and that `robots.txt` and the sitemap are served with the expected routes (`e2e/seo.spec.ts`, `e2e/social-metadata.spec.ts`, `e2e/deployment.spec.ts`).

These checks prove the repository's output, not Google's behavior or Cloudflare's edge injection. The local preview used by the suite does not include the production RUM beacon. Indexing, ranking, and reporting are only visible in Search Console.

### Manual checklist (maintainer, in Search Console)

**Sitemap submission and processing**

- Submit `https://appkitx.com/sitemap-index.xml` once under Sitemaps; after each deploy that adds or removes routes, re-check the status.
- Confirm the status reads "Success" and that the discovered-URL count matches the built page count for the release. Submitting a sitemap is a hint: it does not guarantee that any URL is crawled or indexed.

**Indexing and URL Inspection**

- Watch the Page indexing report for: "Indexed" growth; "Discovered – currently not indexed" and "Crawled – currently not indexed" on tool or category URLs; "Duplicate without user-selected canonical"; and unexpected 404s. All registered categories are published, so unknown category paths must stay 404 and must not be indexed.
- Use URL Inspection on one representative URL per surface — `/`, one tool page, one category page, and their `/es/` counterparts — and record, with the inspection date: whether the URL is on Google, the Google-selected canonical, the user-declared canonical, and crawl status.
- "Alternate page with proper canonical tag" on `/es/` pages is the expected correct state, not an issue. Requesting indexing only queues a crawl; it never guarantees indexing, and a URL must not be recorded as indexed without a dated URL Inspection result.

**Performance (impressions, clicks, CTR, average position)**

- Record impressions, clicks, CTR, and average position per reporting period from the Performance report, on both the Queries and Pages tabs.
- Compare English vs Spanish (`/es/…`) and tool vs category pages; watch for a tool page and its category page competing for the same query, and for Spanish pages appearing against English queries (hreflang should keep locales apart — the data shows whether it does).
- High impressions with low CTR on a page points at its title/description; record it as a follow-up instead of editing copy ad hoc.

**Canonical, hreflang, crawl, and sitemap issues**

- Canonical: every indexed tool/category URL should be self-canonical; `/es/` pages should report the English URL as the alternate and themselves as canonical.
- Hreflang: verify the en/es alternates and `x-default` resolve to the unprefixed English URLs (as emitted in the page head).
- Crawl: check Crawl stats for unexpected errors or `noindex` discoveries; the single English 404 for unknown paths — including `/es/…` — is expected (static output limitation) and stays noindex.
- Sitemap: investigate any "Couldn't fetch" or parse errors, and re-submit after route changes.

**Cadence and recording**

- Cadence: within a week of every production deploy that changes routes, copy, or locales; then at least monthly while the site is growing, and after any domain or locale change.
- Record findings where the work is tracked (milestone notes, PR descriptions, or dated notes in the repo's docs) — not in this README, which stays result-free. Every recorded claim needs its evidence: a dated URL Inspection result for indexing, the submitted URL and status for sitemaps, and the reporting period plus filters for performance numbers.

## Commands

- `npm run dev` — start the dev server
- `npm run build` — production build to `dist/`; also generates the report-only CSP header in `dist/_headers`
- `npm run check` — Astro and TypeScript checks
- `npm test` — Vitest unit tests
- `npm run test:e2e` — Playwright smoke tests in Chromium, Firefox, and WebKit (run `npm run build` first; the suite starts its own `wrangler dev` local preview on port 4399 and never attaches to a dev server on 4321)
- `npm run csp:hash` — inventory inline executable scripts in `dist` with CSP-compatible SHA-256 hashes (run `npm run build` first; JSON-LD data blocks are counted separately and external scripts are excluded)
- `npm run format` / `npm run format:check` — Prettier

Line endings: the repository stores and checks out LF on every platform (`* text=auto eol=lf` in `.gitattributes`). If `format:check` reports CRLF files after a fresh Windows checkout, run `npx prettier --write .` once — it rewrites the working files to LF without changing any committed content.

## Deployment (Cloudflare Workers Static Assets)

The site is a static Astro build deployed as Cloudflare Workers Static Assets. `wrangler.jsonc` is the deployment contract: it serves the build output, renders the branded 404 page for unknown routes, forces the correct 404 status on direct `/404` and `/404.html` requests, and configures `POST /__csp-report` for CSP report collection. Analytics Engine is bound as `CSP_REPORTS`; there is no public read API or runtime secret in the repository.

| Setting            | Value                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------- |
| Build command      | `npm run build`                                                                        |
| Assets directory   | `dist` (configured in `wrangler.jsonc`)                                                |
| Unknown routes     | `not_found_handling: "404-page"` (branded `404.html`)                                  |
| Direct error paths | `src/worker.ts` serves the branded 404 body with status 404 for `/404` and `/404.html` |
| CSP reports        | `POST /__csp-report`; Analytics Engine binding `CSP_REPORTS` → `appkitx_csp_reports`   |
| Compatibility date | `2026-10-17` (configured in `wrangler.jsonc`)                                          |
| Node.js            | 22.22.0 or newer (the `engines` requirement of the pinned Astro release)               |

Production deployment is currently automatic: Cloudflare Workers Builds builds and deploys the merge commit when a pull request merges to `main`. The production deployment of PR #50 completed on **2026-11-03T19:14:39Z**. `wrangler.jsonc` remains the deployment contract, and Wrangler is a development dependency for the local preview used by Playwright. The exact Workers Builds configuration is maintained in Cloudflare, outside this repository, so this file does not pin the build command or deployment trigger.

Preview deployments remain available for validation; production is currently promoted automatically from `main`. A documentation-only PR can also trigger a production deployment when merged, so merges require explicit approval.

Deployment provenance, private attestation, rollback, and post-deployment verification are covered in [DEPLOYMENT-RUNBOOK.md](./doc/DEPLOYMENT-RUNBOOK.md).

The production domain is `appkitx.com` (canonical), with `www.appkitx.com` redirecting to it. Domain binding and DNS setup are manual Cloudflare steps and are not configured by this repository.

Security headers come from two layers. Repository-managed headers ship via `public/_headers`: content-type sniffing, referrer policy, framing, permissions policy, and immutable caching for hashed assets. HSTS is not defined in `public/_headers`; Cloudflare manages it at the edge for `appkitx.com`. The verified production policy is `Strict-Transport-Security: max-age=2592000` (one month), with `includeSubDomains` off and `preload` off, present on both the apex `200` response and the `www` `301` redirect. This verifies HSTS only and does not make the overall security posture complete.

### Content Security Policy (report-only)

The build generates a `Content-Security-Policy-Report-Only` header and writes it into `dist/_headers` after Astro has generated every HTML page. It is not enforcing CSP. Report-only violations are reported to the browser and, when the collector is deployed, to the same-origin `POST /__csp-report` endpoint. They are not blocked.

The workflow is:

1. `npm run build` renders HTML and copies `public/_headers` to `dist/_headers`.
2. `src/integrations/csp-report-only.ts` runs in `astro:build:done`.
3. It reuses `src/lib/csp-inline-hashes.ts` to compute the executable inline-script hashes from `dist/**/*.html`.
4. It builds the deterministic policy in `src/lib/csp-report-only.ts`.
5. It inserts exactly one `Content-Security-Policy-Report-Only` line into the global `/*` block in `dist/_headers`, preserving every existing header and cache rule. The policy ends with `report-uri /__csp-report`.

Generated hashes are never written into `public/_headers` or any other manually maintained policy. `public/_headers` remains the source for the static security and cache rules. The integration fails the build if no HTML is found, `dist/_headers` is missing, the global block is missing or ambiguous, a report-only header exists outside the global block, an enforcing CSP header is present, or the policy contains `report-to` or an unapproved reporting URL.

The policy is:

```text
default-src 'none';
script-src 'self' https://static.cloudflareinsights.com <six build-generated sha256 hashes>;
style-src 'self';
img-src 'self';
font-src 'self' data:;
connect-src 'self' https://cloudflareinsights.com;
base-uri 'none';
form-action 'none';
frame-ancestors 'none';
object-src 'none';
worker-src 'none';
report-uri /__csp-report
```

`https://static.cloudflareinsights.com` is required for the edge-injected Cloudflare RUM module. `https://cloudflareinsights.com` is a fallback allowance for the RUM bundle’s code-inspected fallback URL; it is not an observed production destination. The observed production RUM request is a same-origin POST to `/cdn-cgi/rum`, which `connect-src 'self'` allows.

`report-uri /__csp-report` points at the Worker collector. The endpoint accepts legacy `application/csp-report` payloads and Reporting API `application/reports+json` arrays, normalizes them, and writes bounded fields to the Analytics Engine dataset `appkitx_csp_reports`. `report-to` is intentionally not emitted: Chromium 156 generated violations but delivered no report when `report-to` was present, while `report-uri` delivered in Chromium, Firefox, and WebKit. The endpoint still accepts the Reporting API envelope for future compatibility. See [CSP-REPORTING-COLLECTOR.md](./doc/CSP-REPORTING-COLLECTOR.md) for the contract, schema, privacy rules, and verification steps.

Local builds and previews use a local Miniflare Analytics Engine binding whose writes are no-ops. Local browser tests therefore prove endpoint behavior and delivery, not durable storage. Production storage is not verified until the collector is deployed and a row is queried. The existing `Report-To: cf-nel` response header is Cloudflare Network Error Logging, not a CSP collector.

The Cloudflare RUM configuration, the EU visitor-data exclusion, and HSTS are unchanged. Local builds and previews do not contain the production RUM injection; `e2e/csp.spec.ts` therefore uses a local simulation for the external script host and same-origin beacon, and real production RUM behavior must be verified separately after a future deployment.

Enforcement is a separate decision. Before switching from report-only to enforcing, require at minimum: zero unexpected violations across the full English/Spanish page and interaction set in Chromium, Firefox, and WebKit; a production or production-like preview with RUM returning `204` from `/cdn-cgi/rum` and no violations; the full Playwright suite green; header/hash consistency against a fresh build; verified header presence on `/404`, `/404.html`, and unknown 404 routes; cache/version alignment during rollout; a deployed CSP collector with a completed report-only soak; and an explicit enforcement decision. HSTS remains unchanged throughout.

`npm run csp:hash` remains the read-only inventory command. `npx playwright test e2e/csp.spec.ts` runs the generated-header, hash-consistency, violation-capture, and local RUM simulation checks. `npx playwright test e2e/csp-reporting.spec.ts` runs the endpoint contract and real browser-delivery checks in Chromium, Firefox, and WebKit. The production-only Cloudflare RUM injection and endpoint are documented under [Analytics and real user measurements](#analytics-and-real-user-measurements); the observed hostname and endpoint are evidence, not a complete directive list.

The collector contract, storage schema, privacy boundaries, deployment checks, aggregate queries, and rollback steps are in [CSP-REPORTING-COLLECTOR.md](./doc/CSP-REPORTING-COLLECTOR.md). The enforcement-readiness assessment, proposed enforcing policy, staged rollout, rollback triggers, and scorecard are in [CSP-ENFORCEMENT-READINESS.md](./doc/CSP-ENFORCEMENT-READINESS.md). Enforcement is not currently authorized.
