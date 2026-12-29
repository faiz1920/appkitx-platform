# Translation reviews

This ledger records translation provenance and human review for every served locale. The machine-readable source of truth is `LocaleMeta.translation` in `src/i18n/config.ts`; this file carries the reviewer-facing checklist and the evidence behind that metadata.

Automated tests prove completeness, placeholder parity, and code-span parity. They never prove linguistic quality.

## Status ledger

| Locale         | URL     | Status      | Reviewer | Reviewed at | Scope | Verdict | Notes                                                                                                                                                                                                             |
| -------------- | ------- | ----------- | -------- | ----------- | ----- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English (`en`) | `/`     | Source      | —        | —           | —     | —       | Source language; no translation review applies.                                                                                                                                                                   |
| Spanish (`es`) | `/es/…` | Provisional | —        | —           | —     | —       | Copy was compared against the English source using an online translation service. Native-speaker review has not been recorded; no native-speaker approval is claimed.                                             |
| French (`fr`)  | `/fr/…` | Provisional | —        | —           | —     | —       | Copy was translated from the English source with an online translation service, including the dictionary, guides, and information pages. Native-speaker review has not been recorded.                             |
| Chinese (`zh`) | `/zh/…` | Provisional | —        | —           | —     | —       | Simplified Chinese copy was translated from the English source with an online translation service, including the dictionary, guides, and information pages. Native-speaker review has not been recorded.          |
| Hindi (`hi`)   | `/hi/…` | Provisional | —        | —           | —     | —       | Copy was translated from the English source with an online translation service, including the dictionary, guides, and information pages. Native-speaker review has not been recorded.                             |
| Arabic (`ar`)  | `/ar/…` | Provisional | —        | —           | —     | —       | Copy was translated from the English source with an online translation service, including the dictionary, guides, and information pages. Native-speaker review has not been recorded; pages render right-to-left. |
| Urdu (`ur`)    | `/ur/…` | Provisional | —        | —           | —     | —       | Copy was translated from the English source with an online translation service, including the dictionary, guides, and information pages. Native-speaker review has not been recorded; pages render right-to-left. |

`es`, `fr`, `zh`, `hi`, `ar`, and `ur` are the locales in the explicit `PROVISIONAL_LOCALES` allowlist. They were added on the owner's 2026-12-17 request as provisional machine translations; a new locale must not be added to that allowlist without a documented product decision, and the normal path remains a complete review before registration.

## What a review record contains

Add the record to the locale's `translation` entry:

```ts
translation: {
  status: "reviewed",
  review: {
    reviewer: "Name or verified handle",
    reviewerType: "native-speaker", // or "professional-translator" | "fluent-reviewer"
    reviewedAt: "YYYY-MM-DD",
    scope: "src/i18n/dictionaries/es.ts @ <commit>, category copy, metadata",
    verdict: "approved", // or "approved-with-fixes"
    notes: "Optional: open items or follow-up scope",
  },
}
```

Rules enforced by `tests/translation-reviews.test.ts`:

- The default locale is `source` and never carries a review.
- `reviewed` requires non-empty reviewer, reviewer type, ISO date, scope, and verdict.
- `provisional` must have no review record and must be on the allowlist.
- A reviewed locale must not remain on the allowlist.
- The allowlist and registry cannot drift apart.

Record only what was verified. Only `reviewerType: "native-speaker"` permits the phrase “native-speaker reviewed”; a professional or fluent review is described as such. Never infer native status from a name, locale, or community role.

## Checklist

| Area                  | Check                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------- |
| Completeness          | Every key present; no unintended English; approved brand/technical terms only                           |
| Tokens and markup     | `{tokens}` preserved; backtick code spans preserved; punctuation around them correct                    |
| Navigation and UI     | Nav, footer, buttons, labels, chips, switcher: consistent glossary and tone; fits 320px                 |
| Calculator interface  | Mode labels, input labels/hints, validation errors, reset/copy feedback                                 |
| Formulas and examples | Wording and symbols correct; examples recalculated; arithmetic unchanged; no invented claims            |
| Number formatting     | Decimal separator, grouping, percent spacing, negatives, zero, display rounding; sample values verified |
| Metadata              | Page title, meta description, category title/description: accurate and natural; no keyword stuffing     |
| Category copy         | Category-specific, not template boilerplate; names match nav/footer/search                              |
| Search vocabulary     | Localized keywords; accented and common unaccented forms behave correctly                               |
| Accessibility strings | `aria-label`s, skip link, status messages, plural forms, screen-reader phrasing                         |
| Prose                 | Grammar, typography (quotes, dashes, percent spacing), inline code rendering, tone consistency          |
| Visual and SEO QA     | 320/768/desktop screenshots; keyboard; canonical/hreflang/x-default/sitemap; no English leakage         |

## Current review scope

The Spanish provisional copy covers the complete dictionary (`src/i18n/dictionaries/es.ts`), category pages, homepage placeholders, navigation/footer, validation and error strings, metadata titles/descriptions, and search keywords. The added provisional locales (French, Simplified Chinese, Hindi, Arabic, and Urdu) cover the complete dictionaries (`src/i18n/dictionaries/<code>.ts`), localized guide collection (`src/content/guides/<code>/`), and information-page bodies (`src/i18n/info-content/<code>.ts`); all await native-speaker review.

On 2026-12-23, the Color & Accessibility category copy and the three new tools (Color Contrast Checker, Color Converter, Color Blindness Simulator) were added to all six provisional dictionaries as AI-drafted provisional translations. They were not reviewed by a native speaker, professional translator, or independent online translation service, and they await human review along with the rest of each provisional locale. The Image tools category copy and two tools (Image Compressor, Image Resizer & Converter) were added the same day under the same provisional arrangement. The Health & Fitness category copy and two tools (Calorie Calculator, Sleep Calculator) were also added on 2026-12-23 as AI-drafted provisional translations awaiting human review. On 2026-12-27, the Password Generator tool and the new contextual links on the Hash Generator and Random Number Generator pages were added to all six provisional dictionaries as AI-drafted provisional translations awaiting human review. On 2026-12-29, the Fuel Cost Calculator and Electricity Cost Calculator and their mutual contextual links were added to all six provisional dictionaries as AI-drafted provisional translations awaiting human review.

## Release gate

A locale may be advertised as supported only when:

1. Its dictionary and every published category page are complete.
2. Placeholder and code-span parity tests pass.
3. `translation.status` is `reviewed` with a complete, committed review record, or it is the explicitly approved provisional exception.
4. Every route exists in the locale and alternates/sitemap pairs are verified.
5. Screenshots and keyboard/320px checks are recorded.
6. No open translation defects remain.

Spanish and the five added locales remain provisional until a review record above replaces their rows. Do not mark them reviewed, remove the caveat, or claim native approval without that evidence.
