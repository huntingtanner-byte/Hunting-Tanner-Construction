# HANDOFF.md

**Purpose:** This file replaces the context of a very long Claude Code conversation. A fresh session should be able to read this and continue work on the Utah County Basement Pros website (formerly branded Hunting Tanner Construction) without any prior conversation history.

**Last updated:** October 5, 2026 (brand renamed to Utah County Basement Pros)
**Repo:** `C:\Users\hunti\HTC Website`
**Remote:** https://github.com/huntingtanner-byte/Hunting-Tanner-Construction.git
**Production:** https://huntingtanner.com (live, indexable)

---

## ⚠️ READ THIS FIRST — THE MOST IMPORTANT RULE

**DO NOT assume that an older version of the website is entirely better or entirely worse.**

The current website **intentionally combines two different things**:

> **NEWER homepage content / layout / organization**
> **+**
> **the preferred LIGHTER visual & color treatment**

These came from two different points in git history. The layout is new. The colors are old. That combination is deliberate and is the desired state.

**Therefore:**

- **Do not revert entire commits when only one aspect needs changing.** Reverting `32bc618` would destroy the good layout. Reverting `c30f2e0` would bring back colors the owner explicitly rejected.
- **Use surgical edits.** Change the specific token, rule, or line — not the whole file, not the whole commit.
- **Use git history as a reference, not as a rollback button.** `git show <commit>:<path>` and `git diff <a> <b> -- <path>` are the right tools. Read the old version, extract the exact value you need, and apply just that.
- **When the owner asks for a targeted change, make a targeted change.** Do not treat a small request as license for a redesign. This has been a repeated frustration.

---

## 🏷️ BRAND: "UTAH COUNTY BASEMENT PROS" (renamed October 2026)

The public brand is **Utah County Basement Pros**. It is a **DBA of Hunting Tanner Construction LLC**, which remains the legal entity that holds the contractor license.

| Where | Name used |
|---|---|
| Logo, page titles, copy, OG/site name, schema `name`, manifest, email sender | **Utah County Basement Pros** (short form: **Basement Pros**) |
| Footer DBA line, copyright, privacy policy, terms, schema `legalName`, About page "trade name" sentence | **Hunting Tanner Construction LLC** |

- All three names live in `src/config/business.ts`: `publicName`, `shortName`, `legalName`. **Never hardcode them.**
- **Footer (small print, every page):** "Utah County Basement Pros is a DBA of Hunting Tanner Construction LLC, a licensed Utah general contractor (License #14298989-5501)." followed by "© {year} Hunting Tanner Construction LLC. All rights reserved." Keep both: the license belongs to the LLC, so the disclosure ties the brand to the licensed entity.
- **Hunting Tanner the person is unchanged:** still the founder and owner, still in the owner story, the About page, and schema `founder`. Only the *company* name changed.
- **Colson** (Hunting's new business partner, handshake agreement, not on the LLC) is **intentionally not on the website.** Do not add him unless Hunting asks.
- Gary remains **Senior Advisor** (see §1). The rename did not change any of those rules.
- **"HTC" is retired** in all visitor-facing copy. Use "we/us/our" or the full brand name. (The internal localStorage key `htc_attribution` was deliberately left alone: renaming it would drop attribution for returning visitors and nobody sees it.)
- **The domain is still `huntingtanner.com`** and email is still `office@huntingtanner.com`. Hunting plans to move to a domain matching the new name later. When that happens, change together: `business.domain`, `business.email`, `astro.config.mjs` `site`, `vercel.json` redirects (old domain → new, 301), Vercel domains, Cloudflare DNS, Resend sender domain, and add the new property in Google Search Console with a Change of Address from the old one.
- Copy rewritten for the rename (not just swapped): the About lede, the About "trade name" licensing sentence, "The name on the truck is a family name" (the brand is no longer the family name), the "Three generations of building, one family name" headings (now "...building experience"), and the Saratoga Springs / Utah County lines that would otherwise read "Utah County Basement Pros is based in Utah County".

---

## 1. PROJECT OVERVIEW

### The company

**Utah County Basement Pros**, a DBA of **Hunting Tanner Construction LLC**: a residential general contractor in Utah, specializing in **basement finishing**. (See the brand section above.)

- **Owner / Founder:** Hunting Tanner. Sole owner and founder. Third-generation contractor, BYU Finance degree. He is the licensed general contractor and is personally involved in every single project.
- **Gary Tanner:** Hunting's father, and the company's **Senior Advisor**. A general contractor with **more than 35 years of experience** (formerly licensed in **California**, owned Amaron Construction, tenant-improvement work). He holds **no equity**, but he **is involved in every project** and reviews scopes of work. His experience is used as *credibility*, never as a claim of ownership.
- **Utah contractor license:** `14298989-5501` — active. Stored in `src/config/business.ts` as `licenseNumber` with `licenseActive: true`.
- **Company age:** New company, deep family experience. The site is honest about this rather than hiding it.

> ### 🚨 CRITICAL FACTUAL RULE ABOUT GARY
>
> **Hunting Tanner is the ONLY founder and the sole owner.** His title is always **"Founder"** or **"Owner"** — never "co-founder."
>
> **Gary Tanner is the "Senior Advisor."** He holds **no equity** and is **NOT** an owner, officer, member, co-founder, partner, principal, or employee of Hunting Tanner Construction LLC, and he is **NOT licensed in Utah**.
>
> **NEVER** use these words for Gary: **co-founder, founder, partner, principal, owner, "our team."**
> **NEVER** state or imply Gary is licensed in Utah. (His past **California** license may be described in past tense, as it is on `/about/`.)
>
> **The goal is to use the family experience as CREDIBILITY without implying ownership.** Gary is genuinely involved in every project — say that. Just never attach an ownership word to it.
>
> **Experience figures (supplied by Hunting, Oct 7 2026):** lead with **"40+ years of combined experience"** between Hunting and Gary, both involved in every project. Do NOT frame the credibility as only "Hunting's father has 35 years." Gary's individual **35+ years** is used only where the sentence is about Gary's own career (his About bio, "how Gary ran projects").
>
> Approved framings currently live on the site:
>
> > "Hunting is a third-generation contractor who grew up on job sites alongside his dad, Gary. Together they bring more than 40 years of combined construction experience, and both are involved in every project: Hunting owns and runs each one start to finish, and Gary serves as senior advisor."
>
> > "**40+ years of combined experience.** Hunting Tanner and his father Gary, our senior advisor, are both involved in every project we build."
>
> > "As senior advisor to Utah County Basement Pros, Gary is involved in every project. He reviews scopes of work before they reach you and stays close to the details once construction begins."
>
> JSON-LD `founder` contains **Hunting Tanner only**. Gary is deliberately absent from the schema entirely, so no structured-data consumer can infer he is a principal.
>
> This was corrected site-wide on Aug 11, 2026. See §5B. Do not let it regress.

### What the company does

Full basement finishing and basement remodeling: bedrooms (with egress), bathrooms, family/entertainment rooms, wet bars and kitchenettes, home offices and gyms, storage planning, built-ins and finish carpentry.

### Target customer

Utah homeowners — largely in newer subdivisions with **unfinished, rough-plumbed basements**, plus owners of established homes with dated 1980s–90s basements that need remodeling. Family-driven buyers who want more living space without moving. The tone assumes an educated, quality-focused buyer who is wary of flaky contractors.

### Geographic / service-area focus

- **Headquarters:** the staffed Lehi office (2701 N Thanksgiving Way). The homepage title/description anchor Lehi; city pages anchor their own city.
- **Primary:** northern **Utah County** — Saratoga Springs, Lehi, Eagle Mountain (Hunting's core SEO targets, with Herriman). Eagle Mountain joined the featured cities (homepage cards, footer, schema) on October 30, 2026.
- **Secondary:** **Salt Lake County** / Salt Lake Valley — Herriman, Riverton, Bluffdale, South Jordan, etc.
- **Boundaries the owner set explicitly:** nothing **south of Spanish Fork**; nothing **north of the Salt Lake City airport**.
- 31 individual city landing pages exist (13 Utah County + 18 Salt Lake County), each with **genuinely distinct copy** — not name-swapped templates.

### Purpose & conversion goals

1. **Primary conversion:** submit the consultation form → lands in `office@huntingtanner.com`.
2. **Secondary conversion:** click-to-call `(801) 901-8349`.
3. **SEO:** rank for basement finishing terms across Utah County and the Salt Lake Valley.
4. **Trust:** overcome "new company" objection with the three-generation story, written scopes, licensing, and owner involvement.

Form friction was deliberately reduced to **Name + Phone required only** (everything else optional) on SEO advice.

---

## 2. TECHNICAL SETUP

### Stack

| Thing | Value |
|---|---|
| Framework | **Astro 5** (`^5.12.0`) |
| Language | TypeScript, strict |
| Output | `output: "static"` — every page is prerendered HTML |
| Adapter | `@astrojs/vercel@^8` |
| Sitemap | `@astrojs/sitemap@^3` |
| Email | `resend@^6` |
| Fonts | `@fontsource-variable/source-serif-4` |
| Node | Vercel runs Node 22. Local Node 24 emits a harmless build warning. |

> **Why the Vercel adapter exists at all:** *solely* so `/api/contact` can run as a serverless function. Every other route stays prerendered static. Do not convert the site to SSR.

> **`@astrojs/vercel@11` will NOT install** — it requires Astro 7. Stay on `^8` unless Astro is upgraded.

### Commands

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run check
```

### Key configuration

**`astro.config.mjs`**
- `site: "https://huntingtanner.com"`
- `trailingSlash: "always"` — ⚠️ this means the API must be called as **`/api/contact/`** with the trailing slash. Omitting it 404s.
- `security.checkOrigin: false` — ⚠️ **required**. Astro's origin check rejects same-origin form POSTs behind Vercel's proxy (the function sees a different internal origin), producing `403 Cross-site POST form submissions are forbidden`. The only server route is the public contact form with no session/auth to protect. **Do not re-enable this** without re-testing the form end to end.
- `build.format: "directory"`
- Sitemap integration is **conditional on `siteStatus === "live"`**, and filters out `/thank-you/`.
- `siteStatus` is duplicated here rather than imported from `business.ts` so the config stays dependency-free at load; both read `PUBLIC_SITE_STATUS`. **If you change the fallback in one, change it in the other.**

**`vercel.json`**
- `301` `/basement-finishing` and `/basement-finishing/` → `/`
- `www.huntingtanner.com` → apex (permanent)
- `huntingtannerconstruction.com` + `www.` → apex (permanent)
- ⚠️ **A `"comment"` key inside a redirect object silently fails Vercel's schema validation and blocks the entire deploy with no obvious error.** Never add comments inside `vercel.json`. This cost hours once.
- ⚠️ In the Vercel dashboard, the domain redirect must be **www → apex**. If it is set apex → www it creates an infinite loop against the `vercel.json` rule above.

**`src/config/business.ts`** — single source of truth for all business facts. Never hardcode business data elsewhere.
```ts
legalName: "Hunting Tanner Construction LLC"   // legal entity: DBA line, legal pages, copyright, schema legalName
publicName: "Utah County Basement Pros"        // the brand, everywhere else
shortName: "Basement Pros"                     // manifest short_name, email sender name
domain: "https://huntingtanner.com"
phoneDisplay: "(801) 901-8349"   phoneHref: "tel:+18019018349"
email: "office@huntingtanner.com"
licenseNumber: "14298989-5501"   licenseActive: true
insuranceClaimApproved: true
siteStatus: "live"
googleBusinessProfileURL: ""     // empty — not yet created
socialMediaURLs: { all empty }
form: { enabled: true, endpoint: "/api/contact/", method: "POST", redirectOnSuccess: "/thank-you/" }
```
Exports helpers: `isLive`, `isStaging`, `canClaimLicensed`, `activeSocialLinks`. Components gate licensing language on `canClaimLicensed` — that architecture exists because for a long time the license was pending. Leave the gating in place.

### Directory map

```
src/
  assets/        brand/ cities/ family/ hero/ owner/ placeholders/ projects/ services/
  components/    20 .astro components (list below)
  config/        business.ts          ← single source of truth
  data/          faqs.ts, process-steps.ts, projects.ts, reviews.ts,
                 service-areas.ts, services.ts, cities/
  data/cities/   types.ts, utah-county.ts (13), salt-lake-county.ts (18), index.ts
  layouts/       BaseLayout.astro
  lib/           schema.ts            ← all JSON-LD
  pages/         see below
  pages/api/     contact.ts           ← the ONLY serverless function
  scripts/
  server/contact/ validate.ts, (email/render helpers)
  styles/        global.css           ← the entire design system
```

**Components:** `Analytics`, `BeforeAfterSlider`, `Breadcrumbs`, `CTASection`, `DevBanner`, `FAQAccordion`, `Footer`, `GoogleReviews`, `Header`, `LeadForm`, `OwnerStory`, `PageIntro`, `ProcessSteps`, `ProjectCard`, `SEOHead`, `ServiceAreaCard`, `ServiceCard`, `StickyMobileCTA`, `StructuredData`, `TrustStrip`.

**Pages:** `index`, `about`, `services`, `process`, `projects`, `contact`, `faq`, `basement-remodeling`, `thank-you`, `404`, `privacy-policy`, `terms`, `robots.txt.ts`, plus area pages `utah-county-basement-finishing`, `salt-lake-county-basement-finishing`, `saratoga-springs-basement-finishing`, `lehi-basement-finishing`, `herriman-basement-finishing`, and the dynamic `[city].astro`. Since November 25, 2026 also two permit guides, `lehi-basement-finishing-permit` and `saratoga-springs-basement-finishing-permit` (see "Permit guides" in §4-0).

### Forms — how the contact form actually works

- `src/components/LeadForm.astro` — the markup. Also rendered on the homepage with `id="home-lead-form"`.
- `src/pages/api/contact.ts` — Vercel serverless function. `export const prerender = false;` (this is what opts it out of static output).
- `src/server/contact/validate.ts` — validation. **Single `name` field** (not first/last — that was changed deliberately). Only `name` and `phone` are required. Email is format-checked *only when supplied*.
- **Honeypot** field → on trip, returns a *fake success* rather than an error, so bots get no signal.
- `replyTo` is set only when the user actually supplied an email.
- On send failure the handler renders a **branded HTML error page** and logs the full lead prefixed `UNDELIVERED LEAD (recover manually)` so nothing is lost.
- Success → `303` redirect → `/thank-you/` (which is `noindex` and excluded from the sitemap).
- Env var: `RESEND_API_KEY` in Vercel. `RESEND_FROM` is **not yet set** — see TODO.
- ⚠️ Regex in `validate.ts` uses `\u0000-\u001f\u007f` escapes, **not literal control characters**. Literal control chars broke the build once.

### CSS / design system

Everything lives in **`src/styles/global.css`**. It defines:
- brand primitives (`--brand-*`)
- semantic tokens (`--color-*`)
- legacy aliases (`--color-bg`, `--color-ink`, etc.) kept so older components keep working — **do not delete them**
- spacing (`--space-*`), type scale (`--text-*`), `--radius`, `--shadow-card`
- section classes, button classes, card styles

**Technique used throughout:** CSS custom properties inherit, so a section can retint a scoped child component by setting a variable on itself instead of fighting scoped-style specificity. Example: `.section--dark` sets `--process-body` / `--process-heading`, which `ProcessSteps.astro` reads via `var(--process-body, var(--color-text-muted))`. **Prefer this pattern over `!important` or deep selectors.**

### Accessibility standard

Every color decision on this project has been verified to **WCAG AA** (4.5:1 body, 3:1 large/UI) by computing luminance/contrast ratios in the browser before shipping. Maintain that bar. But see the hard constraint in §5: **contrast may not be "fixed" by darkening the Sea Glass** — use Charcoal text on the light Sea Glass instead.

---

## 3. CURRENT HOMEPAGE

`src/pages/index.astro` — ~580 lines, **10 sections**, roughly 810 words of body copy. This length and structure are **intentional**. Do not lengthen it back out.

**Sections in current order:**

| # | Section | Background | What it does |
|---|---|---|---|
| 1 | **Hero** | `.hero` — Charcoal backdrop with full-bleed photo | `<h1>Utah Basement<br />Finishing Specialists</h1>`. Overlaid copy + two CTAs (Sea Glass "Request Consultation" + ghost-light "Call"). |
| 2 | **TrustStrip** | light | 3–4 short credibility points: licensed & insured, *40+ years of combined experience* (Hunting + Gary), an owner on every project, organized scopes & planning. |
| 3 | **Start Here / lead form** | `.section--alt` (`#home-lead-form`) | "Tell us about your basement." **The page's only form.** Deliberately placed high for conversion. |
| 4 | **What We Build** | canvas | Service cards — the room types. Links out to `/services/` anchors. |
| 5 | **Our Work** | canvas | Real project photography grid + CTA to `/projects/`. |
| 6 | **Process** | canvas | **Six clear steps from first call to final walkthrough.** This is now the *primary* explanation of the basement-finishing process on the homepage. Compact `ProcessSteps` variant. |
| 7 | **Transformation** | canvas | Before/after slider — "From concrete and studs to the best floor in the house." |
| 8 | **Why HTC + founder story (MERGED)** | `.section--alt` | Merged section. Family photo + "Three generations of building experience" + Gary-as-senior-advisor paragraph + 4 trust bullets + link to `/about/`. |
| 9 | **Service areas** | canvas | Utah County / Salt Lake County cards → county hubs → city pages. |
| — | *Google reviews* | — | `GoogleReviews.astro` renders **nothing** while `src/data/reviews.ts` is empty. Intentional. |
| 10 | **FAQ** | canvas | `FAQAccordion` from `homeFaqs`, feeds FAQPage schema. |
| 11 | **Closing CTA** | `.section--dark` | Charcoal. Heading + buttons **only — deliberately not a second form.** |

### 🔒 Intentional — DO NOT UNDO

- **Only ONE `.section--dark` on the homepage** (the closing CTA). The hero has its own Charcoal treatment via `.hero`.
- **Only ONE form on the homepage** (§3, "Start Here"). The closing CTA is buttons only — there is an explanatory comment in the file saying exactly this. The page already carries a form high up plus the sticky mobile bar.
- **Why HTC and the founder story are MERGED into one section.** Do not split them apart again.
- **The large "What's Included" section is GONE from the homepage.** It lives on `/services/#whats-included`. Do not bring it back.
- **The Process section stayed** and is the stronger, fuller explanation. It was kept *instead of* the redundant What's Included block.
- **Section order above is deliberate** — form high, proof in the middle, story before geography, FAQ before the close.

---

## 4. RECENT HOMEPAGE REFINEMENT (commit `32bc618`)

The owner asked for a homepage that was **shorter, more varied, less content-heavy, and more editorial**. This work is **GOOD and should be preserved.** (Only the *colors* introduced alongside it were rejected — see §5.)

### What changed

**Shortened & de-duplicated**
- Homepage cut to ~810 words across 10 sections.
- Removed repeated restatements of the same value props. The same three ideas (owner involvement, written scopes, family experience) had been appearing in four different places; they now appear once each, in the section where they land hardest.

**Consolidated sections**
- **"Why Utah County Basement Pros" (originally "Why Hunting Tanner Construction") + the founder/company story → merged into a single section** (now homepage section 8). Previously two separate blocks that repeated each other.
- **"What's Included" removed from the homepage entirely.** It was a long, repetitive checklist that duplicated what the Process section already communicated better.
- **Process kept and strengthened** as the single, clearer explanation of the full basement-finishing process, first call → final walkthrough.

**Reduced duplicate forms**
- The homepage previously had a form high on the page **and** another in the closing CTA. The closing CTA is now **buttons only**. One form, plus the sticky mobile bar.

**Reduced long copy**
- Long multi-paragraph blocks compressed to short editorial paragraphs.
- More whitespace, fewer walls of text.

**Improved photography / content rhythm**
- Alternating text-led and image-led sections so the page breathes: hero photo → trust → form → cards → project photography → process → before/after slider → family photo + story → area cards → FAQ → close.

**Improved mobile length / spacing**
- Section padding tightened, the homepage got materially shorter on mobile (current mobile page height ≈ **13,973px** — a useful regression benchmark).

### What moved, and where it went

| Content | From | To |
|---|---|---|
| Full "What's Included" checklist | homepage | **`/services/#whats-included`** |
| Basement bathrooms & bedrooms detail | homepage | **`/services/#bathrooms-bedrooms`** |
| Family & entertainment room detail | homepage | **`/services/#family-rooms`** |
| Wet bars & kitchenettes detail | homepage | **`/services/#wet-bars`** |
| Home offices & gyms detail | homepage | **`/services/#offices-gyms`** |
| Cost & timeline detail | homepage | **`/services/#cost-and-timeline`** |

Nothing was deleted outright — it was **relocated**, and the homepage links to it. That preserved the SEO value. See §8.

---

## 4-0. 🎯 HOMEPAGE CONVERSION UPDATE (October 26, 2026) — supersedes §3's section order

Hunting asked for: the **free consultation and the form as the focus**, the offer made explicit (**free consultation; detailed bid within 48 hours of the walkthrough**), a phone option ("talk to the owner or an experienced project manager"), the **family photo and founder story OFF the homepage** (they stay on /about/), and the page to say clearly that **basements are the niche**.

**Homepage order now:** Hero (eyebrow "Basements are our specialty", H1 unchanged "Utah Basement Finishing Specialists", CTA "Get My Free Consultation", offer list: Free consultation / Detailed bid within 48 hours / Licensed & insured) → **Free consultation section with the form** (`#home-lead-form`, 3 numbered "what happens next" steps, phone card "Rather talk it through?") → **Our Work** ("Basements we've finished": project cards, "More finished basements" gallery, "View the Full Galleries") → TrustStrip (Licensed & insured / Basement specialists / 40+ years combined / An owner on every project) → **Specialty section** "Basements are what we do, and we do them well" (4 points) + service cards → Process → Transformation → Service areas → FAQ → Closing CTA.

- **Our Work moved up on November 12, 2026** (Hunting's request): it now sits right under the consultation section's phone card and above the TrustStrip. Before that it came after the Specialty section. Keep it there unless Hunting asks otherwise.

- The founder/"Why" section was **removed from the homepage** (Hunting's call). Do not put the family photo or founder story back on the homepage; /about/ has them.
- **"The owner" is singular on purpose.** Hunting wrote "one of our owners", but the LLC and the site name Hunting as sole owner (Colson is a handshake partner, not on the LLC or site). Switch to plural only if ownership changes on paper.
- **"Basements are our specialty", not "all we do":** a Google review mentions a kitchen renovation and /about/ says the company will grow into other work, so "only basements" would be untrue.
- Free consultation + 48-hour bid now appear in: hero, form section, form submit area ("Get My Free Consultation" + promise line), header and mobile sticky CTA ("Free Consultation"), shared CTASection (all pages incl. city pages), process steps 1/2/4, contact page, thank-you page, and two new FAQs (top of homeFaqs and the FAQ page's Cost & Payments group). Assumption: the walkthrough is part of the free consultation.
- Homepage now emits **FAQPage** JSON-LD for exactly the 5 FAQs it shows (`visibleFaqs`).
- **Speed:** hero image is responsive (`widths` 640–2000, `sizes=100vw`; phones get 40–89KB instead of 225KB), before/after and project-card images are responsive, and the Source Serif latin woff2 is preloaded in BaseLayout (same hashed file the CSS uses).

### 📱 Mobile form-first pass (November 2, 2026)
Hunting: on phones the site felt "so big" and overwhelming; the form must be found right away, "Get My Free Consultation" must go **straight to the form**, and the form must fit one iPhone screen (he pointed at homeworxco.com's short form). Measured at 390×664 (iPhone visible area), before → after:
- Homepage: hero 702px → 297px; form starts 1,602px → 465px down (Name/Phone visible on the first screen); form 959px → 533px tall. Tapping the hero button puts the whole form, button and consent on one screen.
- Contact page: form starts 1,728px → ~410px down; form 1,559px → ~640px.

What changed (mobile-first, desktop layout kept):
- **LeadForm:** Name+Phone and Email+City paired in 2-column rows (single column under 340px); "Project city" label → "City"; compact inputs (46px tall, 17px text so iOS doesn't zoom); 3-row message box; tighter promise/consent spacing. **Project type left the compact form.** On the contact page's detailed form, project type, square footage, timing, budget, referral and contact method now sit in a collapsed **"Add project details (optional)"** `<details>`. Only name + phone are required (unchanged; the API already accepts the rest blank).
- **Homepage hero (phones only):** shorter, no lede paragraph, no hero Call button (Call is in the sticky bar), 2rem H1, smaller offer bullets. Desktop hero unchanged.
- **Homepage consultation section:** markup is now heading → form → "What happens next" + phone card (grid areas: desktop "head form / more form", phones stacked). Phones hide the eyebrow, rule and intro line above the form.
- **Contact page:** form is first in the source (right column on desktop via grid placement); lede shortened. **PageIntro** is more compact on phones (smaller padding, 2rem H1) on every inner page.
- **"Free Consultation" links** (header, mobile menu, sticky bar, CTASection) carry `data-consult-link`, default to `/contact/#contact-form`, and a BaseLayout script repoints them to the page's own form (`#home-form`, `#lehi-form`, `#about-form`…). The hero button links to `#home-form`.
- **Sticky mobile bar** slides away while a form is ≥40% on screen or a form field has focus (no covering the submit button or the keyboard).

### 📈 Analytics, Text button, GBP link tagging (November 2, 2026)
- **Google Analytics 4 is live.** Account "Utah County Basement Pros" → property "utahcountybasementpros.com" (Denver time, USD) → web stream "Utah County Basement Pros website" (stream ID 16256761018), **measurement ID G-1H7YJBHBFX**, owned by **office@utahcountybasementpros.com** (Hunting accepted the GA terms himself). Data sharing: "Google products & services" and "Modeling contributions" OFF; technical support + recommendations ON. Enhanced measurement ON (default).
- The ID is the default in `business.analytics.gaMeasurementId` (env `PUBLIC_GA_MEASUREMENT_ID` still overrides). `Analytics.astro` only injects gtag when siteStatus is live. No personal data in URLs (/thank-you/ has no query string).
- Events the site sends (`src/scripts/analytics.ts` + `data-event` attributes): `form_start`, `generate_lead`, `form_error`, `cta_click`, `click_to_call`, `click_to_text`, `click_to_email`, `directions_click`, page-type views. A valid lead is `generate_lead`, not `form_submit`: GA4's automatic form tracking (enhanced measurement) sends its own `form_submit` on every submit, so a test lead showed up twice under that name. Key events (conversions) to mark in GA: **generate_lead, click_to_call, click_to_text**. All three were sent once on November 2, 2026 (a call tap, a text tap, one test lead named "TEST - please ignore", and one `generate_lead` hit) and showed in Realtime. GA4 (account a414306071, property p561841210) only lists an event under Admin → Events → Recent events up to 24 hours after it first arrives, and there's no way to add a key event by name, so starring them there is **still to do** (from November 3). First hit verified November 2, 2026 (google-analytics.com/g/collect with tid=G-1H7YJBHBFX). GA marketing emails to office@ were declined.
- **Text option:** `business.smsHref` = `sms:+18019018349?&body=…` (starter message). Sticky mobile bar is **Call | Text | Free Consultation**; Text also on /contact/ and the homepage call card.
- **Text consent wording (November 16, 2026):** the consent line under the form button now also says "Message frequency varies" and "Reply STOP to opt out or HELP for help" and links to `/privacy-policy/`. The Privacy Policy gained a "Text messages" section (what we text about, STOP and HELP, mobile numbers are not shared for marketing, and text message consent is never shared with or sold to anyone, including trade partners). Phone carriers review the site for these before they approve business texting on (801) 901-8349, which is needed for the move from Google Voice to Quo. Carriers reject a policy that reads as sharing customer data, so keep that consent sentence beside the "How information is shared" section. Do not remove them.
- **GBP website link tagging:** the profile is owned by Hunting's **personal Gmail and stays that way** (his decision); office@ should be added as a **Manager** (not owner) to receive notifications. **Done November 2, 2026:** GBP website URL is now `https://utahcountybasementpros.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp` (edited as huntingttanner@gmail.com; the homepage canonical stays the clean URL), so lead emails ("Attribution" block) and GA show which leads came from the profile.

### 📎 Photo / plan uploads on the lead forms (November 7, 2026)
Hunting asked for an optional way for homeowners to send photos or a builder's plan set with the form, and to actually receive them.
- **Every lead form** (homepage, CTA sections, contact page) has an **"Add photos or plans (optional)"** button under the message box. On iPhone it offers Take Photo / Photo Library / Choose File. Photos (JPG, PNG, WebP, HEIC) and PDFs only, **up to 10 files and 25 MB total** (keeps the email under Resend's 40 MB cap, which counts Base64).
- **Flow:** the browser gets a 15-minute token from `/api/upload` (`handleUpload`) and sends each file **straight to the private Vercel Blob store `lead-uploads`** (store_ubhb6u8dm15v3DBa, iad1). That skips Vercel's 4.5 MB function limit. JPEGs over 1.5 MB are re-encoded in the browser at 2560px first. Uploads start as soon as files are picked; if the visitor taps submit early, the button reads "Finishing your upload…" and the form sends itself when they're done (failed files are just left off).
- **Delivery:** `/api/contact` downloads the files and **attaches them to the lead email** (subject ends "(N files attached)", body lists names and sizes), then **deletes them from the store**. Uploads that are never sent are deleted after 7 days (that cleanup runs on the next lead that has files). If Resend rejects the email with attachments, the lead is sent again **without** them and the email says they're "still saved in Vercel → Storage → lead-uploads". The store is private: a stored file's URL returns 403 without the token.
- **Files:** `src/lib/uploads.ts` (limits, shared by browser and server), `src/pages/api/upload.ts`, `src/server/contact/attachments.ts`, `src/scripts/lead-uploads.ts` (browser; the Blob SDK chunk, ~32 KB gzipped, only loads once a file is picked), `LeadForm.astro`, `src/pages/api/contact.ts`. Adapter `maxDuration: 60` in `astro.config.mjs`.
- **Env:** `BLOB_READ_WRITE_TOKEN`, added to all environments by Vercel when the store was created and connected (`vercel blob create-store lead-uploads --access private --yes`).
- **Hobby-plan Blob limits:** 1 GB storage, 2,000 uploads (advanced operations) a month. Past that, Vercel pauses Blob for 30 days: uploads show "Couldn't upload" but the form still sends the lead. Deleting after sending keeps storage near zero.
- **Privacy policy** has a paragraph on uploads; its effective date moved to **November 7, 2026** (still pending attorney review, §14).
- **Local testing:** this folder is now `vercel link`ed (`.vercel/project.json`) and `.env.local` holds `BLOB_READ_WRITE_TOKEN` + `VERCEL_OIDC_TOKEN` (both gitignored). The Vercel CLI appends `.vercel` and `.env*` to `.gitignore` on link / env pull: revert that (`.env*` would hide `.env.example`). To keep GA off on localhost, temporarily add `PUBLIC_SITE_STATUS=staging` to `.env.local` (the form still works) and remove it after. `RESEND_API_KEY` isn't pulled for development, so local leads aren't emailed.
- **Verified live November 7, 2026:** a test lead ("TEST - please ignore") from /contact/ with a 39 KB JPEG and a 1 KB PDF → Vercel log `lead received: city=- type=- variant=detailed files=2` (Resend accepted it with both attachments) and the store was empty afterwards. Also checked: unsupported files (.txt) are refused, submit waits for an unfinished upload, forged pathnames (`leads/../..`, full URLs) are dropped, and a failed send retries without the files. Inbox delivery at office@ not seen by Claude (no access); lead mail may still land in **Spam** until a Resend sending domain is verified (§14 item 2), and attachments from an unverified sender make that likelier.

### 🔎 SEO, Maps and AI-search pass (November 7, 2026)
Hunting's brief: more qualified basement-finishing calls and estimate requests, with Google Business Profile / Maps first, organic SEO, and GEO (ChatGPT, Google's AI features, Copilot). His constraint: **nothing that could get the Business Profile flagged or sent back to verification.** He confirmed the Lehi office takes customers ("keep it posted").

**Update November 8, 2026: no office visits.** Hunting doesn't want customers coming to the office; the address is there mainly to rank on Google. So the site keeps the address only as the business address that matches the GBP (footer, `/contact/`, schema, `/llms.txt`) and **never invites visits**: no "meet us at the office" or "stop by" copy. Removed that day: the Lehi page's "Our Lehi office" section and the "Where is your office?" FAQ. Eagle Mountain and Herriman now say "from Lehi" instead of "our office in Lehi". On `/contact/`, "Office" became "Address" and "Office hours" became "Hours". Hunting asked to keep "Get directions on Google Maps →" there (wants what's best for ranking), so that link and the footer's GBP link stay. **Saturday 9 AM – 4 PM** was added the same day at Hunting's request (`business.hours.schedule`: the footer and `/contact/` show one line per entry, the schema emits two OpeningHoursSpecification entries, and `/llms.txt` uses `hours.display`). **The GBP needs the same Saturday hours** so the two match. `/llms.txt` says "Based in Lehi, Utah. Business address: ..." and "we come to you". **GBP caveat given to Hunting:** Google allows a shown address only if the office is staffed during the posted hours (now Mon–Fri 8 AM – 8 PM and Sat 9 AM – 4 PM) and a customer who comes in would be served. Otherwise the compliant fix is to hide the address and keep the service areas, and then remove the street address from the site the same day (`business.location`). That choice is Hunting's; don't edit the GBP address without him.

**Baseline, November 7, 2026 (before changes):**
- GBP, public Maps view (not signed in): **5.0 from 9 reviews**, primary category General contractor, 9 photos; address, phone, hours and website match the site.
- **Bing Maps, Apple Maps, Houzz: no listing.** Bing Maps shows a competitor ("Utah Basement Finishing") for the brand name. Yelp blocks automated checks (403), so it's unverified.
- A third-party web index that AI search tools use still lists only the **old huntingtanner.com URLs with stale details** (office@huntingtanner.com, "service-area business") and no utahcountybasementpros.com pages. Bing didn't return the site for its own name.
- Search Console, GA4 and the GBP dashboard were NOT captured: Claude couldn't sign in (Google login needed) and the Chrome extension wasn't connected. Capture them first next time.

**Published November 8, 2026** (`main` at 20b201c, fast-forwarded from `seo-geo-nov7` on Hunting's "Publish"). Verified live: all changed pages 200, no office invitations, door-hanger URL + `#home-lead-form`, `/llms.txt`, IndexNow key file, Saturday hours in footer/contact/schema, old-domain 301s with query strings, form honeypot → 303 `/thank-you/` (the form posts to `/api/contact`, which 308s to `/api/contact/`; that's pre-existing and works). `npm run indexnow` → HTTP 202 for 45 URLs.

**Baseline captured November 8, 2026** (Claude in Chrome, signed in as huntingttanner@gmail.com, which can see `sc-domain:utahcountybasementpros.com` and owns the GBP; it has **no** access to GA4 or to `sc-domain:huntingtanner.com`, both owned by office@utahcountybasementpros.com, which isn't signed in to that Chrome):
- **Search Console (Oct 12 – Nov 6):** 10 clicks, 1.3K impressions, CTR 0.8%, average position 51.5, 140 queries. Brand queries rank #1 ("utah county basement pros" 1.1, "... lehi" 1.2); "basement contractor utah county" 2.5; "utah county basement finishing" 12.2; "basement finishing near me" 25.8; "basement finishing utah county" 50.2 (83 impressions, the top query); "basement finishing lehi" 79.6 and "basement remodeling lehi" 80.3. Top pages by clicks: homepage 8, Lehi 1, /services/ 1. Indexing: 38 indexed, 10 not (3 redirects; Discovered: /contact/, Draper, Provo, South Salt Lake, West Valley City; Crawled: Bluffdale and one homepage variant; report dated Oct 22). Sitemap read Nov 3, Success, 45 URLs. GSC flagged a 96% impression drop for the Lehi page.
- **URL Inspection, Nov 8:** Saratoga Springs, homepage, Herriman and FAQ are **indexed** (Saratoga's canonical problem is fixed). **Lehi, /contact/ and Eagle Mountain are NOT indexed: "Duplicate, Google chose different canonical than user", Google-selected canonical = the old `huntingtanner.com` URL** (Eagle Mountain was indexed on Oct 30 and flipped back; last crawl Nov 4). This is why Lehi ranks around position 80. Requested indexing for Lehi, Saratoga Springs, homepage, /contact/, Eagle Mountain, Herriman and /faq/ (7 requests), and resubmitted the sitemap. **Still needed:** in `sc-domain:huntingtanner.com` (office@ account), request indexing for `https://huntingtanner.com/lehi-basement-finishing/`, `/contact/` and `/eagle-mountain-basement-finishing/` so Google recrawls them and sees the 301s; check the Change of address status there.
- **GBP (Jun – Nov 2026):** 50 profile views (Search desktop 14, Maps desktop 13, Search mobile 13, Maps mobile 10), fewer than 50 searches (top term "basement"), 33 interactions: **29 direction requests, 3 website clicks, 0 calls**. 34 people saw the profile in October. The knowledge panel now shows for a plain search of the brand name (it didn't on October 30). Profile Strength's only missing step: **a storefront/exterior photo**. Reviews: 9, all 5 stars; **unreplied: Luis Angel Gonzalez Quintal (Nov 7) and colson anderson (Nov 6)**; the rest have owner replies. No reviews or profile fields were touched.
- **Bing Webmaster Tools (set up November 8):** Hunting signed in and clicked Google's consent screens (the permission check blocks Claude from clicking OAuth consent). Import via office@ found **no sites**, because Bing's GSC import only lists **URL-prefix** properties and office@ has only Domain properties. Hunting re-ran it with **huntingttanner@gmail.com**, which has a URL-prefix property `https://utahcountybasementpros.com/` (Administrator), and **imported utahcountybasementpros.com**. Claude then submitted `sitemap-index.xml` (Processing), requested indexing for the Lehi page (Bing URL Inspection said "Not discovered" before that), and submitted the other 44 sitemap URLs via **URL Submission** (quota 100/day; 45 used). **Bing AI Performance** (citations in Microsoft Copilot and partners): **0 citations over 3 months**, the GEO baseline to beat.
- **Old domain in Bing (November 8):** Claude added a **URL-prefix property `https://huntingtanner.com/`** in Search Console under office@ (auto-verified via the existing DNS TXT); Hunting ran Bing's Import with office@, so **huntingtanner.com is now in Bing Webmaster Tools** too. The current Bing Webmaster Tools has **no Site Move tool** (Configuration lists only Crawl Control and Block URLs; `/webmasters/sitemove` is "No pages found"). Instead, Claude submitted all **45 old huntingtanner.com URLs** through URL Submission on the huntingtanner.com site ("45 URLs submitted successfully") so Bing recrawls them and follows the 301s. Both sites sit in the same Bing account (huntingttanner@gmail.com sign-in).
- **GBP hours:** Hunting confirmed November 8 that the GBP already shows **Sat 9 AM – 4 PM**, so the site and the GBP match.

**Done later on November 8, 2026** (office@utahcountybasementpros.com added to Hunting's Chrome as account `/u/2`, `authuser=2`):
- **Old property `sc-domain:huntingtanner.com`:** still shows "This site is currently moving to utahcountybasementpros.com" (Change of address active). 27 old URLs still indexed, 20 not. The old Lehi URL was **last crawled September 20, 2026**, before the move, so Google never saw its 301; that's why it's still the "Google-selected canonical" for the new Lehi page. Requested indexing (recrawl) for `huntingtanner.com/lehi-basement-finishing/`, `/contact/` and `/eagle-mountain-basement-finishing/`. Re-inspect the new Lehi, contact and Eagle Mountain URLs in about a week.
- **GA4 key events:** `generate_lead`, `click_to_call` and `click_to_text` starred (Admin → Data display → Events). GA4's defaults `close_convert_lead`, `purchase`, `qualify_lead` remain (no data). `directions_click` hasn't fired in the last 28 days.
- **GA4 baseline (28 days to Nov 7):** 52 sessions (Direct 33, Unassigned 10, Organic Search 7 with 71% engagement and 1m 22s, Referral 2), 18 engaged sessions, 234 events, 0 key events (none were marked until now).

**November 9, 2026: Search Console "Duplicate, Google chose different canonical than user" emails.** Hunting got two Search Console emails ("New reasons prevent pages from being indexed", one for the site and one for sitemap pages). The Pages report (data as of Nov 5) showed 34 indexed and 14 not:
- **Page with redirect (3):** `http://`, `http://www.` and `https://www.` versions of the homepage. Expected; nothing to fix.
- **Duplicate, Google chose different canonical than user (7):** Eagle Mountain, `/contact/`, Lehi, Saratoga Springs, Salt Lake County, `/process/`, `/privacy-policy/`. Same migration lag as above: URL Inspection shows the Google-selected canonical is the **old huntingtanner.com URL**, because Google hasn't recrawled those old URLs since before the move (old `/process/` last crawled Sep 21, "No referring sitemaps detected"), so it hasn't seen their 301s. Nothing is wrong on the site.
- **Discovered, currently not indexed (4):** Draper, Provo, South Salt Lake, West Valley City (never crawled). **Crawled, currently not indexed:** 0.
- **Old property:** down to **14 old URLs still indexed** (27 on Nov 8): contact, Kearns, Draper, process, privacy-policy, Lehi, Saratoga Springs, West Valley City, Salt Lake County, Provo, Eagle Mountain, Taylorsville, Salt Lake City, Lindon.

Done that day:
- **Request indexing**, new property: `/process/`, `/salt-lake-county-basement-finishing/`, `/privacy-policy/` (office@) and `/provo-basement-finishing/` (huntingttanner@gmail.com). Old property (office@): `huntingtanner.com` `/process/`, `/salt-lake-county-basement-finishing/`, `/privacy-policy/`, `/provo-basement-finishing/`, `/lindon-basement-finishing/`. Then both accounts hit **"Quota exceeded"**: the limit is about 10 requests per account per rolling 24 hours, and the previous day's requests count. **Not yet requested** in the old property: Draper, West Valley City, Salt Lake City, Taylorsville, Kearns (do them as office@ if they're still indexed). New Draper, South Salt Lake and West Valley City weren't requested either (covered by the validation below).
- **Old-domain sitemap** (commit 2e20865): `public/sitemap-old-domain.xml` lists all 45 old huntingtanner.com URLs with `lastmod` 2026-10-12, as Google's site-move guide recommends (submit a sitemap of the old URLs next to the new one; its indexed count drops to zero as the move completes). huntingtanner.com redirects every path at the Vercel domain level, so the file lives on the new domain as a **cross-site sitemap**, which Google accepts when the submitting account has verified both sites. Submitted in `sc-domain:utahcountybasementpros.com` as **office@** (owner of both domain properties): **Success, 45 discovered**. It is deliberately **not** in robots.txt or `sitemap-index.xml` (robots.txt cross-submission only allows same-site URLs). Search Console may warn that its URLs redirect; that's expected. **Remove it** (delete the file and remove it under Sitemaps) once the old property shows no indexed pages, probably early 2027.
- **Validate fix** started (Nov 9) on "Discovered, currently not indexed" (4 URLs): makes Google recrawl them without using the request quota. Google emails when it finishes; "failed" only means some weren't indexed yet at that check, so restart it then. Validation was **not** started on the duplicate-canonical reason, because all 7 of those pages and their old counterparts are already queued.
- **Next check (around Nov 16):** Pages report; re-inspect Lehi, `/contact/`, Eagle Mountain, `/process/`, Salt Lake County and `/privacy-policy/` for the Google-selected canonical; old property's indexed count; the old-domain sitemap's status.

**Migration check (November 7):** all 45 sitemap URLs: `huntingtanner.com` and `www.` → **301 in one hop** to the same path on utahcountybasementpros.com with the query string intact (http adds Vercel's 308 to https first). Every new URL: 200, self-canonical, `index, follow`, no X-Robots-Tag, one H1. No live page links to huntingtanner.com. `huntingtannerconstruction.com` no longer resolves. **Door-hanger QR** (from `Downloads/Door_Hanger_*.pdf`) goes to `utahcountybasementpros.com/?utm_source=doorhanger&utm_medium=print#home-lead-form`: 200 and the anchor exists. **Never remove or rename `id="home-lead-form"` on the homepage.** OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Bingbot, Googlebot, Applebot and DuckDuckBot all get 200 with the full HTML (no firewall blocking).

**Site changes:**
- **Schema:** a `WebSite` node on the homepage (name, alternateName "Basement Pros", publisher → `#organization`) so Google shows the brand as the site name; `knowsAbout` on the organization; every city page now emits a `Service` node whose `areaServed` is that city (`cityServiceSchema()` in `src/lib/schema.ts`), and Lehi, Saratoga Springs and Herriman also emit FAQPage.
- **Lehi:** ~~new "Our Lehi office" section~~ (removed November 8, see above), links to the Eagle Mountain, American Fork, Highland, Alpine and Cedar Hills pages and /projects/, a meta description with the free consultation and 48-hour bid, and an answer-first permit FAQ ("We do.").
- **Saratoga Springs:** "based next door in Lehi", links to Eagle Mountain, American Fork, Vineyard and /projects/, the broken "Full service details on the Utah basement finishing." sentence fixed, new meta description, answer-first permit FAQ.
- **Eagle Mountain:** "serves Eagle Mountain from Lehi, a short drive away" (was "our base in northwest Utah County... across Cedar Valley"), new meta description. **Herriman** FAQ now says "just across the county line from Lehi, where we're based".
- **All 28 data-driven city pages:** the nearby-cities list no longer renders a space before every comma, and its closing sentence now reads correctly and links /projects/.
- **FAQs:** "Who handles permits?" starts "We do."; the homepage permit answer says "We coordinate the permits and inspections as part of your project"; new "Are you licensed and insured?" (gated on `canClaimLicensed`); "Where is your office?" was added, then removed November 8; "Which areas do you serve?" now names Lehi, Saratoga Springs and Eagle Mountain first. `faqs.ts` imports `business.ts` for these.
- **`/llms.txt`** (`src/pages/llms.txt.ts`): a plain-text summary for AI tools, built from `business.ts` and the city data (staging builds return a stub). It deliberately says "Formerly branded Hunting Tanner Construction; huntingtanner.com redirects to this site" so AI tools connect the old indexed pages to the new brand (same wording idea as the GBP description).
- **IndexNow:** key file `public/cf79b5e9451fd04ca3db770f4780e6ec.txt` and `npm run indexnow` (`scripts/indexnow.mjs`). Run it after a production deploy (whole sitemap, or pass paths). It reaches Bing, Yandex, Seznam, Naver and Yep; Google ignores IndexNow.
- **Local drafts, NOT committed** (`drafts/` is in `.git/info/exclude`): the Lindon basement apartment case study and the Utah County cost guide. Both have `[[...]]` placeholders and throw at build time while any remain. `drafts/README.md` lists what Hunting has to supply and how to publish.

**Deliberately not done (GBP safety):** no edits to the profile's name, address, phone, categories, hours or website. Reviews: Hunting was reminded that reviews from owners, partners, employees or family count as conflicts of interest under Google's policy.

### 🔤 Remodeling and contractor wording on three city pages (November 12, 2026)
Search Console (Oct 12 to Nov 10) showed every city gets three query families: "basement finishing", "basement remodeling" and "basement contractor" plus the city, while the pages mostly said "finishing". With Hunting's approval, the Lehi, Saratoga Springs and Herriman pages now use "Basement Finishing & Remodeling in {City}, UT" in the title, "Basement Finishing and Remodeling in {City}" as the H1, "basement contractor" in the meta description and first section, and a link to `/basement-remodeling/`. Baseline before the change: Lehi position 66.7, Saratoga Springs 55.9, Herriman 71.4 (weekly numbers live in the Operating Hub sheet, SEO Tracker tab). Only these three pages were changed. Roll the same pattern out to other city pages only if these improve, and keep each page's wording distinct.

### 📋 Permit guides for Lehi and Saratoga Springs (published November 25, 2026)
Search Console on November 25, 2026 had the Lehi and Saratoga Springs pages around position 64 to 80 with zero external links. These two guides are meant to be useful enough that other sites link to them, and to make the two city pages less alike.

- **Pages:** `/lehi-basement-finishing-permit/` and `/saratoga-springs-basement-finishing-permit/` (`src/pages/*-basement-finishing-permit.astro`). Each is linked from its city page by one short paragraph, links to the other guide, and is listed in `/llms.txt` under "Permit guides". The sitemap picks them up on its own. Schema: BreadcrumbList (Home, Service Areas, city, Permit Guide) and FAQPage for the six FAQs shown. No Service node and no `pageType`.
- **Sourcing rule:** every fact comes from the city's own pages or documents, the Utah Code (15A-2-103, 15A-3-202), or the 2021 International Residential Code, and is linked where it is used and again under Sources. Where a city publishes nothing, the page says so ("What Lehi does not publish"). Do not add a fee, timeline or rule that is not in one of those sources. Each file has a `lastChecked` constant (November 25, 2026) that shows on the page: update it whenever the sources are re-read.
- **City phone and email links** carry `data-event="city_contact_click"`, so a tap on the city's number is not counted as `click_to_call` (a key event) or `click_to_email` to us.
- **Lehi, not published by the city:** a review time; its basement inspection list (a 2022 Building Official letter says one is sent with every permit); which valuation figure applies to finishing an existing basement (the FY 2027 schedule lists $76.86 per sq ft finished and $38.43 unfinished, so the exact fee is unknown). Hunting may know the answer from a real Lehi permit; if so, add it with the source.
- **Saratoga Springs, not published or unclear:** the "Required Basement Finish Inspections" PDF is gone (DocumentCenter 13496 and 11212 return 404, and it is not on Applications & Forms); no flat fee or per-square-foot value for a basement finish; whether plan review is 65% or 25% of the permit fee; whether the $200 single-family deposit applies to basement permits; and the Consolidated Fee Schedule's footnote about a fee that prepays a future basement permit has no fee line attached to it. The city's IADU FAQ page still says detached units are not allowed, but Chapter 19.20 (Ordinance 26-42, posted November 2026) now allows them, so the guide follows the code and the September 2026 registration packet.
- **Re-check when:** Lehi posts its FY 2028 fee schedule (Finance page, each July); either city changes its building pages; Utah changes the adopted residential code (the version of 15A-2-103 effective January 1, 2027 keeps the 2021 IRC). City PDF links change when a file is replaced (Lehi `/media/<id>/...`, Saratoga Springs `DocumentCenter/View/<id>`), so each Sources list names the city page that links the current copy.
- **Published November 25, 2026** on Hunting's "Publish" (`main` at e92fcee). Only this commit was pushed: it was cherry-picked onto `origin/main` so the lead-email session's held docs commit stayed local. Verified live: both guides and both city pages 200, both guides in `sitemap-0.xml` and `/llms.txt`, `#home-lead-form` still on the homepage. `npm run indexnow` for the two guides and the two city pages returned HTTP 200 for 4 URLs. **Still needed:** request indexing for the two new URLs in Search Console (the built-in browser was not signed in to Google that day).
- The CONTENT-TODO item "City permitting specifics" is now answered for Lehi and Saratoga Springs by these guides. The `EDITORIAL NOTE` comments on the two city pages were left in place, and the city pages' own copy still makes no specific permit claims.

### 📝 Guides: statewide permit page, Guides index, and the content plan (published November 25, 2026)
Hunting asked for blog posts and information pages like the ones PANDEN and other Utah County rivals publish. The full analysis is the Google Doc "Competitor content and link analysis (Nov 25, 2026)" (`11qSeIalv1oa3y6PymiinCqw850Zx836r9SRu2k3L6rY`, UCBP Command Center folder).

- **What the analysis found:** PANDEN has 23 blog posts and 4 city pages; Wasatch Finish has 53 guides, including city permit guides; Lynnwood has 38 posts; Millgate Homes has 12 posts and is on page one for Lehi, Saratoga Springs and Utah County. They all cover the same questions: cost, permit, timeline, value, choosing a contractor, egress, basement apartments, moisture and radon. Their posts run 650 to 1,700 words and almost none link to an official source. PANDEN's cost posts contain no prices and its timeline post no number of weeks. Their links are directory listings and association memberships, not editorial links.
- **Published November 25, 2026 (`main` at c351809):** `/utah-basement-finishing-permit/` ("Do You Need a Permit to Finish a Basement in Utah?", `src/pages/utah-basement-finishing-permit.astro`), the Guides index `/guides/` (`src/pages/guides.astro`), a "Guides" link in the footer company column (`src/config/navigation.ts`), one more line each in `/llms.txt`, and one cross-link sentence under the FAQs of each city permit guide. Same sourcing rule and `lastChecked` constant as the city guides.
- **Rule for every guide:** rivals are used only to learn which questions people ask. Never rewrite or reword their articles. Each page gets its own structure, and its facts come from city, state and code sources (linked on the page) or from Hunting's own jobs and numbers.
- **Cost guide, published November 25, 2026 (`main` at 2d7ffe1) on Hunting's "Publish":** `/basement-finishing-cost-utah-county/` (`src/pages/basement-finishing-cost-utah-county.astro`). The price range is Hunting's own. He first approved $45 to $75 per finished square foot, then changed it the same day to **$35 to $70** ("Actually use 35-70 cost per sqft"). It lives in one constant, `range`, and every dollar total on the page (table, estimator, FAQ answers, meta description) is multiplication from it. Only Hunting changes it. Know that $35 is under the $45 to $50 floor in the Operating Manual's pricing rules. The page has no price for a single item (a bathroom, a window) and no past-job costs, because the Bid Book held only three partial bids that day: add those only from Hunting. Permit fee figures are the ones verified for the two city guides. The small estimator (square feet in, range out) is the `<script>` at the bottom of the file. Also in this change: a "Cost" group on `/guides/`, a line in `/llms.txt` (its section is now called "Guides"), and one added link sentence at the end of the cost section on `/services/`. The services page still says a single per-square-foot number misleads; the guide agrees and offers a range for planning, so the two do not contradict.
- **Cost guide publish record:** pushed without the other session's held docs commit. Verified live: the page returns 200, the range, table and estimator render, and `/guides/`, `/services/`, `/llms.txt` and the sitemap all link to it. IndexNow returned HTTP 200 for 3 URLs (the guide, `/guides/`, `/services/`). **Still needed:** request indexing for it in Search Console.
- **What rivals published for cost on November 25, 2026 (per finished sq ft, their own marketing):** Wasatch Finish $52 to $70; SALT $51 to $74 with a bathroom; Rocky Mtn Remodel $30 to $60; Royal Blue Build $35 to $75; Upterra $35 to $75+; Bryant Construction $40 to $100+; Dansie Design Build $62 to $86. PANDEN and Millgate Homes publish no numbers. Every page ranking for "cost to finish a basement in utah" gives numbers, and three have a calculator.
- **Egress window guide, drafted November 25, 2026 and published November 30, 2026 (`main` at 24b82a8) on Hunting's "Publish":** `/basement-egress-window-requirements-utah/` (`src/pages/basement-egress-window-requirements-utah.astro`). Every number is from Section R310 of the 2021 International Residential Code, Utah Code 15A-3-202 (new section R102.7.2 and the change to R310.1), or the Saratoga Springs and Lehi pages. The width-by-height table is arithmetic from the 5.7 square foot minimum. No prices are on this page: window costs belong to Hunting and the cost guide. Also in this change: a "Building code" group on `/guides/`, a line in `/llms.txt`, and one added link sentence each in the cost guide and the statewide permit guide.
- **Egress guide publish record:** pushed without the other session's held docs commit. Verified live: the page returns 200 with its tables and FAQ schema, and `/guides/`, the cost guide, the statewide permit guide, `/llms.txt` and the sitemap all link to it. IndexNow returned HTTP 200 for 4 URLs (the guide, `/guides/`, the cost guide, the statewide permit guide). Its sources were last read on November 25, 2026, which is the date the page shows. **Still needed:** request indexing for it in Search Console (the built-in browser was still not signed in to Google on November 30, 2026).
- **Timeline guide, published November 30, 2026 (`main` at 213e071) on Hunting's "Publish":** `/basement-finishing-timeline-utah/` (`src/pages/basement-finishing-timeline-utah.astro`, "How Long It Takes to Finish a Basement in Utah"). Two kinds of numbers, kept in separate constants: `weeks` is Hunting's own 6 to 10 weeks of construction (the same range as `src/data/faqs.ts` and `/llms.txt`; only he changes it, in all three places), and `law` is Utah Code 10-20-909: three business days for the city to screen a permit application, then 14 business days to finish the plan review of a one or two family home. The page also covers the three-business-day inspection rule and third-party inspection firms (10-20-909 and 15A-1-105), the inspection order from IRC R109, the 180-day permit clock (R105.5), and what Lehi and Saratoga Springs publish about notice, reinspection fees and basement apartment review times. The small planner (a date in, two dates out) is the `<script>` at the bottom of the file: it counts back 10 weeks, then 17 business days, and does not count holidays. No number of days is given for any construction stage: those belong to Hunting. All sources were re-read on November 30, 2026. Also in this change: a "Planning" group on `/guides/`, a line in `/llms.txt`, one added link sentence each in the cost guide and the statewide permit guide, and one added link paragraph under "How long a basement finish takes" on `/services/`.
- **Timeline guide publish record:** pushed without the other session's held docs commit. Verified live: the page returns 200, the planner returns the expected dates (June 30, 2027 gives a construction start of April 21 and an application date of March 29), no console errors, and `/guides/`, the cost guide, the statewide permit guide, `/services/`, `/llms.txt` and the sitemap all link to it. IndexNow returned HTTP 200 for 5 URLs (the guide, `/guides/`, the cost guide, the statewide permit guide, `/services/`). **Still needed:** request indexing in Search Console for all seven new URLs (the two city permit guides, the statewide permit guide, `/guides/`, the cost guide, the egress guide and this one). The built-in browser was still signed out of Google on November 30, 2026.
- **Utah Code numbering:** the plan review and inspection deadlines are in **10-20-909** for cities and towns and 17-79-810 for counties. Both sections were renumbered in the 2025 First Special Session (Chapter 15 for cities, Chapter 14 for counties) and took effect November 6, 2025, so older articles may cite other numbers. If a link breaks, look on le.utah.gov for the section titled "Fees collected for construction approval -- Approval of plans".
- **Basement apartment guide, published November 30, 2026 (`main` at 68b7de7) on Hunting's "Publish":** `/basement-apartment-rules-utah-county/` (`src/pages/basement-apartment-rules-utah-county.astro`, "Basement Apartment Rules in Lehi, Saratoga Springs, and Eagle Mountain"). It covers the state law (Utah Code 10-21-303 and the definitions in 10-21-101), the three cities side by side, the Utah building code amendments written for these units (15A-3-202, 15A-3-204, 15A-3-206), the steps, and what happens when a unit is not approved. It keeps the site's stance: we can build to apartment standards, but whether a unit may be rented is the city's decision. It has no rent or income figures. Eagle Mountain is new on the site: its rules come from Municipal Code chapters 17.70 (ADUs), 17.25.030 (land use table) and 17.69 (second kitchens), the city's ADU permit page and checklist, and the Planning Department page. All sources were read on November 30, 2026. Also in this change: listed under Permits on `/guides/`, a line in `/llms.txt`, and one added link sentence each in the Lehi permit guide, the Saratoga Springs permit guide and the timeline guide.
- **Basement apartment guide publish record:** pushed without the other session's held docs commit. Verified live: the page returns 200 with its comparison table, anchors and FAQ schema, no console errors, and `/guides/`, the Lehi permit guide, the Saratoga Springs permit guide, the timeline guide, `/llms.txt` and the sitemap all link to it. IndexNow returned HTTP 200 for 5 URLs (the guide, `/guides/`, the two city permit guides, the timeline guide). **Still needed:** request indexing in Search Console for all eight new URLs (the two city permit guides, the statewide permit guide, `/guides/`, the cost guide, the egress guide, the timeline guide and this one). The built-in browser was still signed out of Google on November 30, 2026.
- **City pages that disagree with the city's own code (as of November 30, 2026):** Eagle Mountain's FAQ page still says renting a basement needs a conditional use permit, but Chapter 17.70 now has an ADU permit approved by the planning director. Saratoga Springs' FAQ still says detached units are not allowed, but Chapter 19.20 now allows them. Lehi's ADU FAQ links a Chapter 26 PDF that returns 404 and an older state law number (10-9a-530, now 10-21-303). The guide follows the codes. Eagle Mountain's code site (codepublishing.com) refuses scripted requests with a 403 but opens in a browser.
- **Value and property tax guide, published November 30, 2026 (`main` at f47813b) on Hunting's "Publish":** `/finished-basement-value-property-taxes-utah/` (`src/pages/finished-basement-value-property-taxes-utah.astro`, "What a Finished Basement Does to Your Home's Value and Property Taxes"). Property tax facts come from Utah Code 59-2-103, 59-2-303.1 and 59-2-1004 and from the Utah County Assessor, Auditor and Treasurer. Appraisal facts come from Fannie Mae's Selling Guide (B4-1.3-05, June 4, 2025). The one resale figure, 71% of cost recovered, is from the National Association of Realtors' 2025 Remodeling Impact Report: it is an industry survey, the only source on any guide that is not a government or lender document, and the page labels it a national estimate. The page has no value-added figure of our own and no promise of return. **Yearly upkeep:** the `districts` constant holds the county's approved 2026 total tax rates (Lehi district 10, Saratoga Springs 39, Eagle Mountain 38). Each year, update `taxYear` and the three rates from the Treasurer's tax rates page; the tables, the estimator and the FAQ answers all follow. No official source was found for how the county learns of a newly finished basement, so the page says only what the Assessor and state law say and does not claim permits are sent to the assessor. Also in this change: listed under Cost on `/guides/`, a line in `/llms.txt`, and one added link sentence in the cost guide.
- **Value and property tax guide publish record:** pushed without the other session's held docs commit. Verified live: the page returns 200, the rate and tax tables show the expected figures, the estimator works (a $40,000 increase gives $189, $193 and $217 a year), no console errors, and `/guides/`, the cost guide, `/llms.txt` and the sitemap all link to it. IndexNow returned HTTP 200 for 3 URLs (the guide, `/guides/`, the cost guide). **Still needed:** request indexing in Search Console for all nine new URLs (the two city permit guides, the statewide permit guide, `/guides/`, the cost guide, the egress guide, the timeline guide, the basement apartment guide and this one). The built-in browser was signed out of Google each time it was checked on November 30, 2026.
- **Next pages, in order:** how to choose a basement contractor; finishing a builder roughed-in basement; radon and moisture; then more city permit guides, Eagle Mountain first. Add each new guide to its group array in `src/pages/guides.astro` (`costGuides`, `planningGuides`, `guides` for permits, or `codeGuides`) and to `/llms.txt`.
- **Re-check:** Utah Code 58-55-301 and 58-55-305 are renumbered on January 1, 2027. After that date, confirm the section numbers named on the statewide page (it links to the chapter, so the link itself holds).
- **Publish record:** pushed on Hunting's "Publish" without the other session's held docs commit. Verified live: both new pages 200, the footer Guides link, both city guides linking to the statewide page, `/llms.txt` and the sitemap. IndexNow returned HTTP 200 for 4 URLs (the two new pages and the two city guides). Run IndexNow from PowerShell, because Git Bash rewrites paths that start with a slash. **Still needed:** request indexing in Search Console for `/utah-basement-finishing-permit/`, `/guides/` and the two city permit guides (the built-in browser is not signed in to Google).

### ⚠️ AI-generated images (October 26, 2026)
Hunting supplied five images to add ("Bright walkout basement kitchen and living area", "Spacious empty basement with natural oak flooring", "Bright L-Shaped Basement Recreation Room", "Taller basement windows with white sills", "Sunlit charcoal-carpeted basement", PNGs in the repo root, **not committed**). Their C2PA Content Credentials say **created by OpenAI/ChatGPT** (digitalSourceType trainedAlgorithmicMedia, action c2pa.created, no photo ingredient). On October 27, 2026 Hunting asked again to add them, so they were added **on his instruction**, presented as photos of his own finished basements (most likely touched up in ChatGPT). They live in `src/assets/gallery/`, are defined in `src/data/gallery.ts` (titles describe only what is visible, no locations), and render via `PhotoGallery.astro` on the homepage ("More finished basements" under Our Work) and /projects/ (`#more-basements`). If Hunting says any are fully AI-generated rather than his jobs, relabel or remove them. The /projects/ lede no longer says "real photos". Two **existing** project photos carry the same marker: `src/assets/projects/basement-1-1.png` and `basement-3-1.png`. Check any new image with a C2PA/metadata scan before publishing it as project photography.

## 4A. 🌐 DOMAIN MOVE TO utahcountybasementpros.com (LIVE since October 12, 2026)

Hunting bought **utahcountybasementpros.com** at **Porkbun** (nameservers `*.ns.porkbun.com`, registered 2026-10-13). It becomes the primary domain; huntingtanner.com stays owned and attached in Vercel purely to **301** to the new one (never let it expire, never serve the site on both).

**Done.** Claude did the Vercel and Porkbun steps in the app's built-in browser (Hunting signed in himself). Vercel: `utahcountybasementpros.com` → Production; `www.utahcountybasementpros.com` → **301** to the apex (the dialog's default "Redirect apex to www" checkbox was deliberately UNchecked). Porkbun DNS: the parking ALIAS on @ was edited into **A @ 216.198.79.1**, the wildcard `*` CNAME into **CNAME www → fd93a3f343219c2d.vercel-dns-017.com**; Porkbun MX / SPF / `_acme-challenge` records left as they were. The `domain-switch` commit was then cherry-picked onto main.

**⚠️ Domain redirects live in the Vercel dashboard, NOT vercel.json.** Host-based rules in vercel.json (`has: [{type: host}]` with source `/:path*`) only matched file paths (robots.txt, sitemap, favicon) and silently skipped every trailing-slash page because of `trailingSlash: true`, so huntingtanner.com kept serving pages. They were removed. Vercel → Domains now has: `utahcountybasementpros.com` → Production; `www.utahcountybasementpros.com`, `huntingtanner.com`, `www.huntingtanner.com` → **301** → `utahcountybasementpros.com` (path and query preserved, one hop). Vercel refuses redirect chains, so point every alias straight at the apex. Verified: huntingtanner.com/lehi-basement-finishing/ → 301 → utahcountybasementpros.com/lehi-basement-finishing/. vercel.json now only holds the /basement-finishing/ → / rule. It changes `business.domain`, `astro.config.mjs` `site`, the 404 description, and `vercel.json` (301 via `statusCode`, path preserved) from huntingtanner.com, www.huntingtanner.com, huntingtannerconstruction.com (+www) and www.utahcountybasementpros.com. Email stays `office@huntingtanner.com` (Google Workspace on huntingtanner.com, Cloudflare DNS, untouched).

**Original plan (kept for reference):**
1. Vercel → project → Settings → Domains → add `utahcountybasementpros.com`; apex connected to Production, **www redirects to apex** (NOT apex → www: that loops against vercel.json).
2. Porkbun → DNS: delete the parking records (ALIAS/A on @ and the CNAME on * / www pointing to `uixie.porkbun.com` / `pixie.porkbun.com`), add the A record (@) and CNAME (www) Vercel shows. Leave the Porkbun MX forwarding records alone.
3. Google Search Console → add **Domain** property `utahcountybasementpros.com`, add its TXT record at Porkbun, verify.

**Then (Claude):** confirm `https://utahcountybasementpros.com` and `https://www.utahcountybasementpros.com` serve the site with a valid certificate (curl), merge `domain-switch` into main, push, verify the 301s (huntingtanner.com/any/path → utahcountybasementpros.com/any/path) and canonicals live.

**Google Search Console (done October 13, 2026, account office@huntingtanner.com, which owns sc-domain:huntingtanner.com; huntingttanner@gmail.com has no properties):** added Domain property sc-domain:utahcountybasementpros.com, verified via Porkbun TXT `google-site-verification=7lz7dRNcO7vdDb5HD0Q1cVRLh7F93fl0yP0l6IQn_S4` (keep that record), submitted https://utahcountybasementpros.com/sitemap-index.xml, and filed **Change of address** huntingtanner.com → utahcountybasementpros.com (validation passed; only warning was http and https homepage sharing one target, which is expected). Keep the huntingtanner.com redirects in place for at least 180 days, ideally permanently.

**URL Inspection, October 30, 2026:** homepage, `/eagle-mountain-basement-finishing/`, and `/herriman-basement-finishing/` indexed. `/lehi-basement-finishing/` and `/saratoga-springs-basement-finishing/` NOT indexed: "Duplicate, Google chose different canonical than user" with the Google-selected canonical still the old huntingtanner.com URL (last crawl October 14, mid-migration; the old URLs 301 correctly in one hop). `/contact/` was "Discovered, currently not indexed". Requested indexing for all six. Also requested a recrawl of the OLD URLs (huntingtanner.com/lehi-basement-finishing/ and /saratoga-springs-basement-finishing/, still indexed from before the move) in the sc-domain:huntingtanner.com property, so Google sees their 301s; that is what flips the canonical. Re-inspect the Lehi and Saratoga Springs pages around mid-November; if Google still picks the old domain, check that nothing links to huntingtanner.com URLs.

**Original post-flip plan (completed):** submit `https://utahcountybasementpros.com/sitemap-index.xml` in the new property; in the OLD huntingtanner.com property use **Settings → Change of address** → utahcountybasementpros.com. Create the Google Business Profile with the new domain as the website. Later: add utahcountybasementpros.com as a Google Workspace alias domain if he wants office@utahcountybasementpros.com, and verify the new domain in Resend for lead emails.

## 4A-2. ✉️ EMAIL: office@utahcountybasementpros.com (October 13, 2026)

- Google Workspace (admin = the same user): `utahcountybasementpros.com` added as a **secondary domain** (verified via the GSC TXT record), Gmail activated. The single user was **renamed** office@huntingtanner.com → **office@utahcountybasementpros.com**; Google keeps office@huntingtanner.com as an **alias** of the same inbox. huntingtanner.com stays the Workspace primary domain (Cloudflare DNS, untouched).
- Porkbun DNS for the new domain: **MX 1 smtp.google.com** (Porkbun fwd1/fwd2 forwarding MX removed), **SPF** `v=spf1 include:_spf.google.com ~all`, **DKIM** TXT `google._domainkey` (2048-bit, authentication started in Admin → Gmail → Authenticate email), **DMARC** `_dmarc` `v=DMARC1; p=none;` (monitor only).
- Site shows the new address everywhere (`business.email`). **Lead notifications intentionally still go to office@huntingtanner.com** (`CONTACT_NOTIFICATION_EMAIL` default in `src/pages/api/contact.ts`): Resend is unverified and only delivers to its signup address. That alias lands in the same inbox. Once a Resend sending domain is verified, switch the recipient to the new address.

- **Delivery verified 2026-10-13:** a real test lead landed in the **Inbox** (not spam) of office@utahcountybasementpros.com.
- ⚠️ **Testing the form without sending a real lead:** the honeypot field is **`companyWebsite`** (see `src/server/contact/validate.ts`), NOT `page_url`. POST with `companyWebsite=x` to get a fake 303 success with no email sent.
- **GitHub Pages is enabled on the repo** and its "pages build and deployment" run fails on every push (Jekyll can't build Astro), emailing huntingttanner@gmail.com. Harmless (nothing is published at github.io; 404). Fix: repo Settings → Pages → Source: none. Needs Hunting's GitHub login.

## 4A-3. 📍 GOOGLE BUSINESS PROFILE (as of October 13, 2026)

- Existing **verified** profile "Hunting Tanner Construction" (store code 00435275759364849470), service-area business with hidden address (home office), Lehi, Orem + 13 areas, **7 reviews** (Aug–Sep 2026). Managed at business.google.com under the Workspace user (now office@utahcountybasementpros.com).
- Hunting is getting a real office this month. Recommendation given (see conversation): **keep and edit this profile, don't create a new one**; register the DBA first; change the name as a standalone edit; update the website field now; add the office address later as a separate edit, shown only if it is staffed during listed hours with permanent signage and can receive customers (else keep hidden). Caveat: Google's written rebranding rule only covers "minor" name changes where proper nouns and services stay the same, so this rename may be reviewed as a new business.

### Update, October 30, 2026: new profile + public office

- Hunting created a **new** GBP **"Utah County Basement Pros"** (he chose this over editing the old one; the DBA is registered and on the DOPL license and insurance). Public listing: **2701 N Thanksgiving Way, Lehi, UT 84043**, (801) 901-8349, **Mon–Fri 8 AM – 8 PM**, primary category **Remodeler**, website utahcountybasementpros.com, 2 reviews. Maps CID **7629791764318187044** (`https://maps.google.com/?cid=7629791764318187044`), pin 40.4209358, -111.8816934.
- Hunting confirmed the office is **staffed** and asked for the **full address to be shown** on the site. It now lives in `business.location` / `business.hours` and appears in the footer (every page, linked to the GBP), on `/contact/` (with directions + hours), and in the GeneralContractor schema (address, geo, hours, hasMap, sameAs). Keep these **identical to the GBP**; if the GBP changes, change `business.ts` the same day.
- **The old "Hunting Tanner Construction" profile is still live** with the same phone, website huntingtanner.com (which 301s here), category General contractor, 7 reviews, closes 6 PM. Two profiles for one business sharing a phone number is the likely reason the new profile **does not show a knowledge panel for a plain search of its own name** (checked October 30: the old name shows a panel; the new name shows competitors' local pack). Recommended to Hunting: ask GBP support to **merge the old profile into the new one as a duplicate** (reviews usually come across with a merge, not guaranteed). He said not to touch reviews yet, so this is his call; don't act on it without him.
- **Done October 30, 2026 (Hunting's decision):** the old Hunting Tanner Construction profile was **marked Permanently closed** (Hours → Permanently closed, via office@). It was NOT deleted: Google's "Remove profile content and managers" screen says the listing stays on Search and Maps anyway and only erases photos/posts and access, so closing gets the same de-duplication and stays reversible. Its 7 reviews were saved (names, text, replies) and Hunting is asking those customers to review the new profile. New-profile review link: https://search.google.com/local/writereview?placeid=ChIJXydLI2B_TYcRJO5ibi934mk (place ID ChIJXydLI2B_TYcRJO5ibi934mk). **Short link (October 30, 2026): https://utahcountybasementpros.com/review** (also /reviews), a 302 in `vercel.json` to that Google write-review URL. Kept as 302, not 301, so browsers don't cache it and it can be repointed. It goes straight to Google; no page of ours in between, and never filter happy vs unhappy customers through it (review gating is against Google policy).
- **New profile access:** owned by **huntingttanner@gmail.com** (business ID 6381594464927105702), NOT office@. office@ only manages the old, closed profile. Hunting was asked to invite office@utahcountybasementpros.com as an Owner (People and access); Claude's permission settings block granting account access, so he does that click himself.
- **Edits made October 30, 2026 (via huntingttanner@gmail.com, all went to Google review):**
  - Categories: primary **General contractor** (no basement-specific category exists; "Basement" returns nothing), additional **Remodeler**.
  - Description rewritten (681/750): "(formerly Hunting Tanner Construction)", licensed Utah GC based in Lehi, room types, on-site walkthrough + detailed written bid within 48 hours, owner on every project, core cities. "Free" deliberately left out (GBP descriptions can be rejected for offers/promotions).
  - Services under General contractor: added Bathroom remodeling, Home renovations, Interior finishing (Google's list) + custom Basement finishing, Basement bathrooms & bedrooms, Wet bars & kitchenettes, Basement family & entertainment rooms, Basement home offices & gyms.
  - Attributes: Onsite services available = Yes, English = Yes. "Offers online estimates" left unset (bids follow an in-person walkthrough).
  - Unchanged on purpose: name, address, phone, hours, website (all match the site), and the 17 service areas already set (Lehi, Saratoga Springs, Eagle Mountain, Herriman, Utah County, American Fork, Highland, Alpine, Cedar Hills, Pleasant Grove, Lindon, Orem, Provo, Vineyard, Bluffdale, Riverton, Draper). No appointment-link field is offered for this category.
- Never add keywords to the GBP name.

## 4B. ⭐ CURRENT PALETTE: WALNUT & LINEN (live since October 12, 2026) — SOURCE OF TRUTH

After comparing 8 palettes on the `theme-preview` branch, Hunting chose **Walnut & Linen** with the **classic logo** (Source Serif lockup) and **classic fonts** (Source Serif 4 headings + system sans). Light buttons, standard Linen bands (the preview defaults he reviewed).

| Token | Value | Role |
|---|---|---|
| `--brand-walnut` | #3B302A | text, dark sections, primary button, footer, logo ink |
| `--brand-tobacco` | #78604D | details: nav underline (`--color-accent-secondary`) |
| `--brand-warm-taupe` | #AB9988 | light CTA fill, hairlines, step chips, footer headings |
| `--brand-linen` | #E8DDD1 | warm section bands (`.section--alt`) |
| `--brand-soft-white` | #FAF8F4 | canvas |
| `--color-text-muted` | #6B5D53 | 5.97:1 canvas, 4.73:1 Linen |
| light CTA (`.btn--secondary`) | #AB9988 + #3B302A text | 4.65:1; hover **lightens** to #BCAB9A (5.74:1) |
| primary (`.btn--primary`) | #3B302A + #FAF8F4 | hover #2B231E |

- Old role names (`--brand-sea-glass`, `--brand-pale-taupe`, `--brand-charcoal`) still exist as **aliases** to the Walnut colour that plays the same role, so components didn't need touching. Don't read "sea glass" in a selector as meaning the colour is Sea Glass.
- Hard-coded colours were turned into tokens: `--color-button-primary-hover`, `--color-button-secondary-hover`, `--rgb-dark` / `--rgb-light` / `--rgb-accent` (hero overlay, translucent borders, focus ring, shadows). A palette change is now edits to `:root` in global.css only, plus `theme-color` in BaseLayout, `public/site.webmanifest`, the error page colours in `src/pages/api/contact.ts`, and the constants in `scripts/generate-icons.mjs` (then `npm run icons`).
- All 171 homepage text elements checked: none below 4.5:1 (lowest 4.65:1, the light CTA).
- The lessons in §5 below still apply in spirit: Hunting prefers **light, soft CTAs** over dark ones, and dislikes heavy coloured section blocks. If he ever says the Linen bands feel too tan, the "lighter bands" value tested in the preview is #F1EBE3 (already `--color-background-cool`).
- `theme-preview` branch is **kept** (not merged) so he can compare palettes / the bold logo / fonts again later. Its Vercel preview URLs need a Vercel login.

**§5 below documents the previous Coastal palette and the colour-correction history. It is no longer the live colour system, but its rules about surgical changes still hold.**

## 5. MOST RECENT COLOR CORRECTION (commit `c30f2e0`) — ⭐ MOST IMPORTANT SECTION

### What happened

The refinement commit (`32bc618`) shipped good layout changes **but also changed colors**, which the owner disliked. The correction commit `c30f2e0` **surgically reverted only the colors**, keeping 100% of the layout and content.

### 🚫 The two things the owner explicitly rejected

> ### 1. THE DARKER TEAL / DEEP SEA GLASS CTA BUTTONS
>
> The refinement deepened the primary button to **`#54706B`** (a dark teal) with white lettering, plus a `#44605B` hover and a `.btn--dark` variant.
>
> **The owner's words: "I especially DO NOT LIKE the darker button colors."**
>
> **"Do NOT darken the Sea Glass simply to increase contrast. Do NOT replace it with `#54706B`."**
>
> The owner **prefers the lighter, softer, more coastal Sea Glass** — `#AEBFBC` with **Charcoal** text. That is the signature button.
>
> ⚠️ **The trap:** `#AEBFBC` only reaches **1.8:1** against white, so a well-meaning accessibility pass will "fix" it by darkening the button. **That is the wrong fix and it has happened before.** The correct fix is **Charcoal `#2C3135` text on the light Sea Glass = 6.87:1**, which passes AA comfortably. Never darken the Sea Glass to solve contrast.

> ### 2. THE TAN / PALE TAUPE BACKGROUND BEHIND "WHY HUNTING TANNER CONSTRUCTION"
>
> The refinement put that section on **solid Pale Taupe `#C7B9A9`** via a `.section--taupe` class.
>
> **The owner's words: "I also strongly dislike the TAN / PALE TAUPE background."**
>
> It is now on **`.section--alt`** — the **lighter cream / warm off-white** treatment, which is **the exact same token the Start Here section uses**. Not a new color; the identical existing treatment. This is what the owner asked for.
>
> `.section--taupe` has been **deleted from `global.css`** because nothing uses it. **Do not recreate it.**

### Also rejected earlier in the project (do not resurrect)

- **Eucalyptus green buttons** — *"i dont like that actually, revert it to how it was before."*
- **`#476B57`** deep eucalyptus — a compromise attempt, also gone.
- **`#546A7B`** blue-gray stone accent — superseded by the Coastal Luxury palette.

### ✅ CURRENT COLOR SYSTEM — THIS IS THE SOURCE OF TRUTH

All from `src/styles/global.css` `:root`, verified against the live site.

**Brand primitives (Coastal Luxury Palette 02)**
```css
--brand-soft-white: #faf8f3;   /* Soft White */
--brand-sea-glass:  #aebfbc;   /* Sea Glass — LIGHT. Keep it light. */
--brand-pale-taupe: #c7b9a9;   /* Pale Taupe — accents/rules ONLY, never a section background */
--brand-charcoal:   #2c3135;   /* Charcoal */
```

**Backgrounds**
```css
--color-background:      #faf8f3;  /* Soft White — dominant canvas */
--color-background-soft: #f1ede6;  /* 18% taupe wash — .section--alt warm band */
--color-background-cool: #eff0ec;  /* 15% sea glass wash — used rarely */
--color-surface:         #faf8f3;  /* cards sit ON the canvas, not above it */
--color-surface-raised:  #fffefb;  /* form fields, so inputs read as inputs */
```

**Text**
```css
--color-text:       #2c3135;  /* 12.38:1 on Soft White */
--color-text-muted: #5c6367;  /* 5.76:1 on Soft White, 5.24:1 on the taupe wash */
```

**Accent**
```css
--color-accent:           #aebfbc;  /* Sea Glass — fills and rules */
--color-accent-hover:     #9cb0ac;  /* pressed/hover fill */
--color-accent-ink:       #2c3135;  /* text ON Sea Glass — 6.87:1 */
--color-accent-secondary: #c7b9a9;  /* Pale Taupe — warmth, rules, details */
```

**Borders**
```css
--color-border:        #e8e2d9;
--color-border-strong: #d9cfc3;
--color-input-border:  #cfc4b6;
```

**Dark surfaces**
```css
--color-dark:            #2c3135;
--color-on-dark:         #faf8f3;  /* 12.38:1 */
--color-on-dark-muted:   #b8bcbd;  /* 6.86:1 */
--color-on-dark-accent:  #aebfbc;  /* Sea Glass on Charcoal — 6.87:1 */
```

**🔘 BUTTONS — exact current values**
```css
--color-button-primary:        #2c3135;  /* Charcoal */
--color-button-primary-text:   #faf8f3;  /* Soft White */
--color-button-secondary:      #aebfbc;  /* LIGHT Sea Glass — the signature CTA */
--color-button-secondary-text: #2c3135;  /* Charcoal text */
```

```css
.btn--primary            { background: #2c3135; border-color: #2c3135; color: #faf8f3; }
.btn--primary:hover      { background: #1e2226; border-color: #1e2226; color: #faf8f3; }

/* Light Sea Glass CTA — the signature button */
.btn--secondary          { background: var(--color-button-secondary);
                           border-color: var(--color-button-secondary);
                           color: var(--color-button-secondary-text); }
.btn--secondary:hover    { background: var(--color-accent-hover);   /* #9cb0ac */
                           border-color: var(--color-accent-hover);
                           color: var(--color-button-secondary-text); }

.btn--outline            { transparent bg, Charcoal text, --color-border-strong edge }
.btn--outline:hover      { fills Charcoal, text --color-on-dark }
.btn--light              { Soft White bg → hovers to Sea Glass }
.btn--ghost-light        { transparent, Soft White text, 50% Soft White border — DARK sections only }
```

**Base `.btn`:** `min-height: 50px`, `padding: 0.9rem 2rem`, `--radius` (2px), uppercase, `font-weight: 600`, `--text-xs`, `--tracking-label`, 0.18s color/background/border transition.

**"Request Consultation" button specifically:** the hero CTA and all homepage CTAs use **`.btn--secondary`** — light Sea Glass `#AEBFBC` with Charcoal `#2C3135` text. There are **7 Sea Glass buttons** on the homepage and all render identically at **6.87:1**. The mobile sticky bar's "Request Consultation" is the exception — it uses `--color-button-primary` (Charcoal) so it reads against the bar.

**Focus state**
```css
--color-focus: #2c3135;  /* charcoal ring — reads as brand, not as an OS default */
```

**Status**
```css
--color-error:   #8f3520;
--color-success: #2e6b3f;
```

**Shape**
```css
--radius: 2px;  --radius-lg: 3px;  --shadow-card: none;
```
Cards are defined by a **warm hairline, never a shadow.** Keep it that way.

**Typography**
```css
--font-display: "Source Serif 4 Variable", Georgia, "Times New Roman", serif;
--font-body:    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, ...
```
Serif display for headings, system sans for body. Buttons and eyebrows use the body font, uppercase, letterspaced.

### Section background treatments — current

| Class | Background | Where used on the homepage |
|---|---|---|
| *(none)* | `--color-background` `#FAF8F3` Soft White canvas | What We Build, Our Work, **Process**, Transformation, Service areas, FAQ |
| `.section--alt` | `--color-background-soft` `#F1EDE6` warm off-white | **Start Here (form)** and **Why HTC + founders** — the same token, by design |
| `.section--dark` | `--color-dark` `#2C3135` Charcoal | **Closing CTA only** |
| `.hero` | Charcoal backdrop + full-bleed photo | Hero |
| ~~`.section--taupe`~~ | **DELETED** | nowhere — do not recreate |

- **Why HTC background:** `.section--alt` (warm off-white). **Not taupe.**
- **Start Here background:** `.section--alt` — identical token.
- **Process background:** the **light canvas**. It was Charcoal during the refinement; that was reverted.
- **Closing CTA:** `.section--dark`, Charcoal. This **predates** the refinement (it was already `section--dark` at `bfaf4b9`), so it was correctly left alone.
- **Hero:** Charcoal backdrop also **predates** the refinement. Left alone.

Current homepage tally: `section--dark` ×1, `section--alt` ×2, `section--taupe` ×0.

### A real bug the revert exposed (now fixed — keep it)

Restoring the light buttons surfaced a genuine pre-existing specificity bug: **`.section--dark a` outranked `.btn--secondary`**, so the Sea Glass button inside the dark closing CTA rendered with **white text at 1.8:1** — unreadable. It was invisible before only because that button happened to be dark during the refinement.

Fix now in `global.css` — **do not remove:**
```css
/* Buttons keep their own text colour inside dark sections. Without this,
   the rule above wins on specificity and puts Soft White on the light
   Sea Glass button, which is only 1.8:1. */
.section--dark .btn--primary   { color: var(--color-button-primary-text); }
.section--dark .btn--secondary { color: var(--color-button-secondary-text); }
```

### Verification performed after the correction

- No `54706b`, `44605b`, or `section--taupe` anywhere in the codebase.
- All 7 Sea Glass buttons identical at **6.87:1**; **zero contrast failures** on desktop and mobile.
- Structure untouched: 9 section markers, mobile page height 13,973px, `/services/` anchors intact, removed sections did not return, exactly 1 `<h1>`, canonical + schema intact, no broken links, form POST → 303 → `/thank-you/`.

---

## 6. BRAND / DESIGN DIRECTION

### The feel

| It SHOULD feel | It should NOT feel |
|---|---|
| Luxury residential construction | Generic contractor website |
| Premium, high-end but approachable | Cheap, loud, salesy |
| Clean, refined, architectural | Cluttered, busy |
| **Light** — cream and white dominate | Dark, tech/SaaS |
| Slightly **coastal luxury** | Overly colorful |
| **Photography-forward** | Stock-art / clip-art driven |
| Lots of intentional white / cream space | Wall-to-wall text |

The reference direction came from four supplied images ("Coastal Luxury Palette 02" plus three example layouts): light, airy, editorial, generous margins, restrained color, real photography carrying the emotional weight.

**Core principle: the Soft White canvas dominates.** Color is used sparingly and deliberately. Sea Glass and Pale Taupe are *accents*, not section fills. One dark moment on the page (the close) is enough.

### Logo direction

The wordmark is a two-tier centered lockup in **Source Serif 4**, the same type system as the original Hunting Tanner Construction logo, which Hunting asked to keep:

```
 ──────  U T A H   C O U N T Y  ──────     small, 0.42em tracking, muted, Sea Glass hairlines
      B A S E M E N T   P R O S            large, 0.14em tracking, Charcoal
```

- **The small line sits on top** so the lockup reads in the correct order, "Utah County Basement Pros". The emphasis is on "Basement Pros", the memorable part.
- The **Sea Glass hairlines** flank "UTAH COUNTY" and stretch to the width of "BASEMENT PROS". They are CSS pseudo-elements in `Header.astro` / `Footer.astro`.
- **Header and footer wordmarks are live HTML text**, not images. Both are in `Header.astro` (`.wordmark`) and `Footer.astro` (`.footer-wordmark`).
- The name stays **on one line down to 320px** (`white-space: nowrap` and a font-size `clamp()`), with 16px clearance to the Menu button at 320px. Re-check 320px if you touch the header.
- **Every logo file is generated** by `npm run icons` (`scripts/generate-icons.mjs`). It outlines real Source Serif 4 glyphs from `@fontsource-variable` with `fontkitten`, so the files match the HTML exactly and don't depend on system fonts. Outputs: `public/brand/logo.png` (schema logo), `public/og-default.png` (share image), favicons (`favicon.svg`, 192, 512, apple-touch), and master SVGs `src/assets/brand/wordmark-charcoal.svg` / `wordmark-white.svg`. **To change the logo, edit `SUB_TEXT` / `NAME_TEXT` / `MONOGRAM` in that script and rerun it.** Don't hand-edit the PNGs.
- **Favicon monogram:** Soft White serif "BP" on a Charcoal rounded square, with a Sea Glass hairline beneath.
- Charcoal wordmark on light backgrounds; white on dark.

### Typography

- **Display / headings:** `Source Serif 4 Variable` (self-hosted via `@fontsource-variable`), fallback Georgia → Times New Roman → serif. The serif is what makes it read premium rather than generic-contractor.
- **Body / UI:** system stack — `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, …`.
- **Buttons & eyebrows:** body font, **uppercase**, `font-weight: 600`, letterspaced via `--tracking-label`, small (`--text-xs`).
- **Radius is nearly square** (2–3px). Sharp, architectural. Not rounded/friendly/app-like.
- **No shadows.** Hairline borders only.

### Copywriting rules

- **No em dashes.** The owner asked for this explicitly to make the copy "less AI looking." (Phone numbers keep their hyphens.) Use commas, colons, or periods instead.
- Plain, direct, confident. Short sentences. No hype.
- **Never invent facts** — no fake projects, licenses, reviews, statistics, awards, addresses, or credentials. This is a standing rule.
- Owner involvement is the recurring theme: "When you hire Utah County Basement Pros, you get Hunting Tanner."

---

## 7. THINGS THE OWNER DOES NOT LIKE — DO NOT LET THESE RETURN

A checklist to run before shipping any visual or structural change.

### Color / visual
1. ❌ **Dark teal CTA buttons.** Specifically `#54706B` and its `#44605B` hover. Explicitly rejected.
2. ❌ **Excessively dark Sea Glass.** Sea Glass stays **`#AEBFBC`**. Never darken it — not for contrast, not for "polish," not for hierarchy.
3. ❌ **`.btn--dark`** as a homepage CTA variant. Deleted.
4. ❌ **Tan / Pale Taupe (`#C7B9A9`) background behind Why HTC** — or behind any full section. Taupe is an *accent* color only.
5. ❌ **`.section--taupe`.** Deleted. Do not recreate.
6. ❌ **Too many colored section blocks.** The light canvas must dominate. Current ratio (1 dark, 2 warm off-white, 6 canvas) is right.
7. ❌ **Eucalyptus / sage / green accents** (`#476B57`, earlier sage) — rejected earlier.
8. ❌ **Dark, tech/SaaS-looking design.** Heavy shadows, big radii, gradients, neon.
9. ❌ **Generic construction-company styling** — hard-hat clip art, orange/yellow safety colors, diagonal stripes, stock "guy in a vest" photography.

### Content / structure
10. ❌ **Huge walls of text.**
11. ❌ **Repetitive homepage content** — the same value prop restated in four sections.
12. ❌ **Reintroducing the detailed "What's Included" content to the homepage.** It lives on `/services/`.
13. ❌ **Splitting Why HTC and the founder story back into two sections.** They are merged on purpose.
14. ❌ **Making the homepage extremely long again.** ~810 words / 10 sections is the target.
15. ❌ **A second form on the homepage.** One form + the sticky mobile bar.

### Factual
16. ❌ **Calling Gary a co-founder / founder / partner / principal / owner**, or implying he is licensed in Utah, or that he holds equity. He is the **Senior Advisor**, involved in every project. See §1.
17. ❌ **"4-8 weeks"** for project duration. It is **6-10 weeks**.
18. ❌ **"30 years" / "three decades"** for Gary's experience. It is **35+ years**.
19. ❌ **Any residential address** anywhere — page copy, footer, contact page, structured data, source code, or metadata. Standing rule. (The staffed Lehi office in `business.location` is the one public address, by Hunting's instruction, October 30, 2026.)
20. ❌ **Invented facts** of any kind.

### Process
21. ❌ **Unnecessary redesigns when a targeted change is requested.** This is the most-repeated frustration on the project. If asked to change a button color, change the button color. Nothing else.

---

## 8. SERVICES PAGE (`/services/`)

`src/pages/services.astro`. On SEO advice, the old `/basement-finishing/` page was deleted and 301'd to `/`, making the **homepage** the primary basement-finishing landing page. `/services/` then became the home for the **detailed, long-form service content** that no longer belongs on the homepage.

### Content that was moved here from the homepage

| Anchor | Heading | What it holds |
|---|---|---|
| `#whats-included` | "What a Utah basement finish includes" | The full What's Included checklist removed from the homepage. `.section--alt`. |
| `#bathrooms-bedrooms` | Basement bathrooms & bedrooms | Egress planning, full/three-quarter baths, plumbing rough-in completion, ventilation. |
| `#family-rooms` | Family & entertainment rooms | Media/theater, game space, built-ins, sound & lighting. |
| `#wet-bars` | Wet bars & kitchenettes | Cabinetry, sinks/drink fridges, task lighting, snack centers. |
| `#offices-gyms` | Home offices & gyms | Wired offices, gym flooring/mirrors, storage, comfort. |
| `#cost-and-timeline` | "What basement finishing costs in Utah" | Cost drivers + the **6-10 weeks** timeline. `.section--alt`. |

Also on the page: "The rooms Utah homeowners add most" (h2 over the room h3s), "Also part of the toolkit" (related services), and "Serving Utah County and Herriman."

### 🔒 Rule

**Do NOT move this content back to the homepage unless the owner specifically requests it.** The relocation was deliberate: it shortened the homepage, removed duplication, and preserved the SEO value of the long-form copy on a page built for it. The homepage links into these anchors via `src/data/services.ts` (`coreServices[].href`), so the internal linking is already wired — moving content back would break those links.

`src/data/services.ts` is the shared definition used by both the homepage cards and `/services/`. Edit service copy there, not in two places.

---

## 9. SEO

### Strategy

Local service-area SEO. The **homepage is the primary basement-finishing landing page** (a deliberate consolidation), supported by county hub pages, 31 distinct city pages, and topical pages (`/services/`, `/process/`, `/projects/`, `/faq/`, `/basement-remodeling/`, `/about/`).

Everything is **prerendered static HTML** — verified server-rendered, not client-hydrated. This was an explicit requirement.

### Keywords

- **Primary:** Utah basement finishing · basement finishing Utah · basement finishing company · basement finishing contractor
- **Service:** basement remodeling · basement finish · finished basement · basement bedrooms · basement bathrooms · egress windows · wet bar · basement family room · home office · home gym
- **Geographic:** Utah County · Salt Lake County / Salt Lake Valley · Saratoga Springs · Lehi · Herriman · Eagle Mountain · American Fork · Pleasant Grove · Orem · Provo · Highland · Mapleton · Spanish Fork · Riverton · Bluffdale · South Jordan · and every other city page
- **Trust:** licensed Utah general contractor · licensed and insured · third-generation contractor

### Canonicals

`src/components/SEOHead.astro` builds `canonical = business.domain + path` on every page. `trailingSlash: "always"` means paths always end in `/`. Consistency here matters — don't introduce a page whose `path` prop lacks the trailing slash.

### Robots / indexing

- `robots` meta is status-aware: `!isLive || noindex` → `noindex, nofollow`; otherwise `index, follow`.
- `/thank-you/` is `noindex` and excluded from the sitemap.
- `src/pages/robots.txt.ts` generates robots.txt at build time from `siteStatus`.
- Sitemap is generated **only when live**.
- Site is currently **live and indexable**. Verified in Google Search Console (domain property `huntingtanner.com`, auto-verified, sitemap submitted).

### Schema / JSON-LD

All in `src/lib/schema.ts`, injected via `StructuredData.astro`:
- **GeneralContractor** organization — name, legalName, url, logo, image, telephone, email, description, **`founder: [Hunting Tanner — "Founder"]` only**, `areaServed`, on **every page**. Since October 30, 2026 also the **staffed Lehi office**: full PostalAddress, GeoCoordinates, openingHoursSpecification (Mon–Fri 08:00–20:00, plus Sat 09:00–16:00 since November 8, 2026), `hasMap` + `sameAs` = the GBP CID link, all read from `business.location` / `business.hours` (Hunting's instruction; before that there was no address).
- **Service** — basement finishing / remodeling
- **BreadcrumbList** — on interior pages
- **FAQPage** — homepage + `/faq/`
- **EducationalOccupationalCredential** — the Utah license, gated on `canClaimLicensed`

### Redirects (in `vercel.json`)

- `/basement-finishing` and `/basement-finishing/` → `/` — **explicit `statusCode: 301`**, not `permanent: true`. ⚠️ `permanent: true` emits a **308**; the SEO consultant specifically wanted a **301**. Don't "simplify" this back.
- `www.huntingtanner.com` → apex
- `huntingtannerconstruction.com` and `www.` → apex

### Internal linking decisions

- Homepage service cards link into `/services/` anchors (via `src/data/services.ts`).
- Homepage service-area cards → county hubs → individual city pages.
- City pages cross-link to neighboring cities (`neighbors[]` in the city data).
- `/about/` links out to `/`, `/basement-remodeling/`, `/utah-county-basement-finishing/`, `/process/`, `/projects/`, `/contact/`.
- Why HTC section → `/about/`; Our Work → `/projects/`.

### Do not accidentally remove

- The 301 redirect chain
- `noindex` on `/thank-you/`
- The status-aware robots logic and the license gating
- Exactly **one `<h1>` per page**
- Any of the 31 city pages, or their distinctness (they are **not** name-swapped templates — real per-city copy about housing stock, builders, geography, and local permitting)

---

## 10. MOBILE / RESPONSIVE

### Sticky mobile CTA bar

`src/components/StickyMobileCTA.astro`
- `display: none` above 768px; visible **only** at `max-width: 767px`.
- Fixed to the bottom, `z-index: 40`, two equal columns (`1fr 1fr`) with a 1px gap showing `--color-line` through as a divider.
- **Left — "Call (801) 901-8349":** `--color-background` (Soft White) with `--color-text`. `data-event="click_to_call"`, label `sticky-bar`.
- **Right — "Request Consultation":** `--color-button-primary` (**Charcoal**) with `--color-button-primary-text`. Links to `/contact/`. `data-event="cta_click"`.
- `min-height: 54px` per tap target (comfortably above the 44px minimum).
- `padding-bottom: env(safe-area-inset-bottom, 0)` for iPhone home-indicator devices.
- `:global(body) { padding-bottom: 56px; }` inside the mobile media query so the fixed bar never covers page content. **If you change the bar height, change this too.**

### Section spacing

Section padding was tightened during the refinement specifically to shorten the mobile page. Current mobile homepage height ≈ **13,973px** — use this as a regression benchmark. If a change pushes it substantially higher, that's a regression against the owner's stated goal.

### Image cropping

- The hero image is taken **out of flow**: `.hero-media { position: absolute; inset: 0; }` with the image covering. ⚠️ This was a fix — previously the section height was driven by the **photograph's aspect ratio**, which made the hero absurdly tall on mobile. Height is now controlled by `min-height` and the copy. **Do not put the hero image back in flow.**
- Project and story images use Astro `<Image>` with explicit width/height and `loading="lazy"`.

### Process layout

`ProcessSteps.astro`, `compact` variant (used on the homepage):
- 1 column by default (mobile)
- 2 columns at `min-width: 700px`
- 3 columns at `min-width: 1024px`
- Each step: a `--brand-sea-glass` numbered chip with `--color-accent-ink` (Charcoal) text, then heading + summary.
- The full `/process/` page uses the non-compact variant with `step.detail` and larger body text.

### CTA behavior

- Buttons are `min-height: 50px` everywhere.
- No tap target under 40px anywhere on the homepage (verified).
- The hero stacks its two CTAs on mobile.
- Because the sticky bar always offers Call + Request Consultation, the closing CTA deliberately does **not** repeat a form.

---

## 11. IMAGES / ASSETS

All images live in `src/assets/` and are processed by Astro's `<Image>` (WebP output, hashed filenames, explicit dimensions to prevent CLS).

### Most important images

| File | Used where |
|---|---|
| `src/assets/hero/basement-after.png` | **Homepage hero backdrop** (`heroImage`) **and** the "after" side of the Transformation slider (`afterImg`) |
| `src/assets/hero/basement-before.png` | The "before" side of the Transformation slider (`beforeImg`) |
| `src/assets/family/hunting-tanner-family.jpg` | **Homepage Why HTC section** (720×1013) and the Hunting founder block on `/about/`. Alt: "Hunting Tanner with his wife and son" |
| `src/assets/family/gary-tanner.jpg` | Gary's block on `/about/` (720×1080). Alt: "Gary Tanner with his wife" |
| `src/assets/projects/basement-1-1…1-4.png` | Project 1 — 4 photos |
| `src/assets/projects/basement-2-1…2-5.png` | Project 2 — 5 photos |
| `src/assets/projects/basement-3-1…3-5.png` | Project 3 — 5 photos |
| `src/assets/brand/wordmark-charcoal.svg` | Master lockup, light backgrounds (generated by `npm run icons`) |
| `src/assets/brand/wordmark-white.svg` | Master lockup, dark backgrounds (generated) |
| `public/brand/logo.png` | Schema.org `logo` (generated) |
| `public/og-default.png` | Default social share image (generated) |

**14 real project photos across 3 real projects**, defined in `src/data/projects.ts` with `permissionStatus: "granted"`. These are the owner's actual work. Rendered on `/projects/` and in the homepage "Our Work" section via `ProjectCard.astro`.

Other asset dirs: `src/assets/cities/`, `src/assets/services/`, `src/assets/placeholders/`, `src/assets/owner/` (currently empty).

`public/`: `og-default.png`, `brand/logo.png`, favicons (generated by `npm run icons` → `scripts/generate-icons.mjs`).

### Photography rules

- **Real project photography only.** No stock images of other people's basements presented as HTC work.
- Only photos with owner permission (`permissionStatus` tracks this).

---

## 12. CURRENT GIT STATE

**Branch:** `main` (also the PR base branch)
**Git user:** huntingtanner-byte
**Remote:** `origin` → https://github.com/huntingtanner-byte/Hunting-Tanner-Construction.git

### Recent commits

```
(this)   Rename the brand to Utah County Basement Pros                  ← BRAND RENAME
e32042a  Stop volunteering that the company is new
f27321b  Correct Gary's role, project timeline, and years of experience
c30f2e0  Restore the pre-refinement colour system, keep the new layout   ← COLOR CORRECTION
32bc618  Homepage refinement: shorter, more varied, better paced          ← HOMEPAGE RESTRUCTURING
bfaf4b9  Redesign around the Coastal Luxury palette                       ← palette baseline
91149f5  Fix wordmark alignment when it wraps at narrow widths
c3c6388  Use an explicit 301 for the basement finishing redirect
bcaf7bb  Remove unsupported comment key from vercel.json redirect
7a3bb54  Consolidate basement finishing into the homepage; SEO and form work
15cb0a0  Replace first/last name inputs with a single Name field
16ccba7  Replace sage green accent with blue-gray stone #546A7B
5ab8b7c  Mark go-live verification complete in launch checklist
867356c  Take the site live: allow crawling and publish the sitemap
31c4e4f  Surface licensing in the bio, About copy, contact page, and schema
164e2eb  Activate Utah contractor license #14298989-5501
ad0e4eb  Shift accent from teal to deep eucalyptus green
```

### Which commit is which

| Concern | Commit |
|---|---|
| **Homepage restructuring** (shortening, consolidation, What's Included removal, Why HTC + founders merge, content moved to `/services/`) | **`32bc618`** — layout is GOOD, keep it |
| **Color correction** (light Sea Glass buttons restored, taupe Why HTC removed, Charcoal process reverted) | **`c30f2e0`** — current HEAD, colors are GOOD, keep them |
| **Coastal Luxury palette baseline** — the reference point for what the "correct" colors are | **`bfaf4b9`** |

> `32bc618` contains **both** the good layout **and** the bad colors. `c30f2e0` removed only the bad colors. **This is exactly why you must never revert either commit wholesale.**

### Useful commands for future rollback / reference

```bash
git diff bfaf4b9 32bc618 -- src/styles/global.css
```

```bash
git show bfaf4b9:src/styles/global.css
```

```bash
git diff 32bc618 c30f2e0
```

`git diff 32bc618 c30f2e0` shows exactly what the color correction touched — **only color declarations and class names, no copy or markup.** It is the model for how to do a surgical change on this project.

### Uncommitted changes

None. Per Hunting's standing instruction, every change is committed and pushed to `main` (which auto-deploys) as part of finishing the task.

---

## 13. IMPORTANT RULE FOR FUTURE CLAUDE SESSIONS

*(Repeated from the top because it is the single most important thing in this document.)*

> ### DO NOT assume that an older version of the website is entirely better or entirely worse.
>
> The current website **intentionally combines**:
>
> **NEWER homepage content / layout / organization**
> **+**
> **the preferred LIGHTER visual / color treatment**
>
> **Do not revert entire commits when only one aspect needs changing.**
>
> **Use surgical edits and git history whenever possible.**

**In practice:**

1. Read this file before touching anything visual or structural.
2. When the owner reports disliking something, isolate **that one thing**. Find it in git (`git log -S "<value>"`, `git diff <a> <b> -- <file>`), extract the exact prior value, and change only that.
3. Never bundle an unrequested improvement into a targeted fix.
4. Run the §7 "do not like" checklist before shipping.
5. Verify contrast — but **never** by darkening the Sea Glass.
6. Verify against the **live site or a build**, not assumption. `npm run build` then grep `.vercel/output/static/**/*.html` is a fast, reliable check that the rendered HTML actually contains what you think.

---

## 14. CURRENT STATUS / TODO

### 🔴 Blocking / highest priority

1. **Register the DBA and update the contractor license (owner action, legal).** The site now advertises as Utah County Basement Pros. Hunting needs to confirm the assumed name (DBA) is filed with the **Utah Division of Corporations** and that **DOPL** has the DBA on file for license #14298989-5501. Utah contractor advertising is generally expected to match the licensed name and show the license number. The footer DBA line and the About page "trade name" sentence already tie the brand to the LLC and license.

2. **Resend domain verification for `huntingtanner.com`.** Lead emails currently **deliver but land in SPAM**. Needs the Resend DNS records (SPF/DKIM) added in Cloudflare — while preserving the existing **Google Workspace MX records** — and then `RESEND_FROM` set in Vercel to a verified `@huntingtanner.com` sender. This is the biggest live business risk: leads are arriving but may go unseen.

### 🟡 Open items

3. **Google Business Profile** — created as "Utah County Basement Pros" (see §4A-3 update, October 30, 2026); `business.googleBusinessProfileURL` is the CID link. Open question for Hunting: merge the old Hunting Tanner Construction profile into it. Once created and reviews come in, populate `src/data/reviews.ts`; `GoogleReviews.astro` renders nothing while the array is empty (by design — **never add fake reviews**).
4. **Attorney review of `/privacy-policy/` and `/terms/`.** The effective dates are **placeholders** (privacy policy moved to November 7, 2026 when the photo-upload paragraph was added; terms still July 30, 2026).
5. **Confirm Gary's bio details**, particularly the spelling of **Amaron Construction**, and confirm the California license history is stated accurately.
6. **Confirm insurance wording** against the actual carrier/policy. `insuranceClaimApproved: true` currently gates "licensed & insured" language.
7. **Social media URLs** — all empty in `business.ts`. Footer/schema links appear only when populated.
8. **Analytics** — `PUBLIC_GA_MEASUREMENT_ID`, `PUBLIC_GOOGLE_ADS_ID`, `PUBLIC_META_PIXEL_ID` are all unset, so `Analytics.astro` injects nothing. Standing rules: **no marketing scripts during staging, no invasive tracking, never log sensitive data in production.**
9. **Turnstile** spam protection was planned for the contact form (referenced in the `checkOrigin` comment) but is **not implemented**. Only the honeypot is active.

### 🟢 QA worth re-running after any change

- `npm run build` — must pass clean.
- Contrast sweep on desktop **and** mobile — expect **zero** failures.
- Homepage section tally: `section--dark` ×1, `section--alt` ×2, `section--taupe` ×0.
- Grep the built HTML for regressions: `co-founder`, `4-8 weeks`, `54706b`, `44605b`, `section--taupe`, any em dash in copy, any residential address.
- Mobile homepage height ≈ 13,973px.
- Exactly one `<h1>` per page; canonicals and JSON-LD intact.
- Form: POST to `/api/contact/` → **303** → `/thank-you/`.
- Form with a photo attached: the lead email arrives with the file attached, and the `lead-uploads` Blob store is empty afterwards.
- Wordmark at 320px: one line, no overlap with the Menu button (see §6).
- No old brand in built HTML: `Hunting Tanner Construction` may appear **only** as `Hunting Tanner Construction LLC`, and `HTC` not at all in visible text.

### 🎨 Colour exploration in progress (October 2026)

Hunting is considering a new palette for the rebrand. Branch **`theme-preview`** (pushed, Vercel preview deployment, never to be merged) adds a floating switcher comparing:

- **Current** (Coastal: Sea Glass & Charcoal, still live on main)
- **Option 1, Walnut & Linen** (Hunting's top pick): #3B302A Dark Walnut, #78604D Tobacco, #AB9988 Warm Taupe, #E8DDD1 Linen, #FAF8F4 Soft White
- **Option 2, Timber & Sage**: #3C342F Deep Brown, #765A48 Cedar, #858E7A Muted Sage, #E2D8C9 Oat, #F9F6EF Cream
- **Option 3, Canyon Clay**: #3D2D27, #A26D54 Canyon Clay, #BEA493, #E7D8C6 Sandstone, #FBF8F2
- **Option 4, Modern Mocha**: #2B2521 Espresso, #5B4639 Mocha, #989087 Greige, #DDD7CE Limestone, #F8F6F1
- **Option 5, Forest & Stone** (another favourite): #344B40 Forest Green, #78877A Muted Sage, #AEAA99 Stone, #E7E2D8, #FAF8F3
- **Option 6, Heritage Navy** (a favourite): #344A59 Slate Navy, #71838C Dusty Blue, #A89A89 Warm Taupe, #E5DED4, #F8F6F2
- **Option 7, Burgundy & Sand**: #623F44 Wine, #997679 Dusty Mauve, #B5A291 Sand, #E8DFD4, #FAF7F2

**Logo toggle (Classic / Bold).** "Bold" is Hunting's own mockup: heavy soft serif in the Cooper Black style, "UTAH COUNTY" over "BASEMENT PROS" with PROS outlined. Built with **Fraunces** (`@fontsource-variable/fraunces/full.css`, installed on the branch only) at `font-weight: 900; font-variation-settings: "SOFT" 100, "WONK" 0, "opsz" 9`; "UTAH COUNTY" tracked 0.1em; PROS = `-webkit-text-stroke` with `paint-order: stroke fill`. Logo colour = each palette's signature dark (`--color-logo`). Fits one line at 320px. If chosen: add the package on main, port the rules from the branch's Header/Footer, and update `scripts/generate-icons.mjs` to outline Fraunces (SOFT/opsz instance) for logo.png, the OG image and the favicon.

**Fonts toggle (Classic / Soft serif / Bold).** Hunting liked the bold logo but felt it didn't match the rest of the site. Both new options put headings (plus trust-strip titles, FAQ questions, process numbers) in **Fraunces** at `"SOFT" 100, "WONK" 0`, the logo's soft serif, and body / nav / buttons in **DM Sans** (`@fontsource-variable/dm-sans`, branch only). Soft serif = headings ~560-600 weight at auto optical size (refined). Bold = headings 700-800 at `"opsz" 24` (chunky, logo-like), eyebrows and buttons 700. Classic = today's Source Serif 4 + system sans. The classic logo is pinned to Source Serif so this toggle never changes it. With DM Sans the desktop nav gap drops from 2rem to 1.5rem so the full header fits at 1024px (verified 320-1440px). Rules use `html:root[data-fonts=...]` selectors because component-scoped styles otherwise win ties.

Palettes with a coloured signature (forest, navy, wine) use it for logo, buttons, dark sections and footer, with near-black body text and a near-black hero overlay (`--rgb-overlay`) so photos are not tinted.

plus **Light / Dark main buttons** and **Standard / Lighter section bands** (lighter = the band colour halfway to the canvas, because Hunting has rejected tan section backgrounds before). All 32 combinations (8 palettes x buttons x bands) were checked: zero text below 4.5:1 on the homepage (lowest 4.65:1). Sage light buttons use a tint (#B3BAA7) because Muted Sage itself can't carry readable text.

**When Hunting picks one:** on `main`, copy only (1) the token-ization of the hard-coded colours (hero overlay, button hovers, translucent borders, focus ring; the `--rgb-*` and `--color-button-*-hover` tokens) and (2) the chosen palette's values into `:root` in global.css. Do **not** merge the branch (it contains the switcher). Also update `theme-color` in BaseLayout, the colour constants in `scripts/generate-icons.mjs` (then `npm run icons`), and §5 of this file. Then delete the `theme-preview` branch.

### 💡 Discussed but NOT implemented

- Turnstile / captcha on the contact form.
- Blog or resource content for long-tail SEO.
- Expansion pages for kitchens, additions, and custom homes (mentioned as the company's future direction on `/about/`, but no pages exist).
- Any CRM or lead-tracking integration beyond the Resend email.
- A `CLAUDE.md` file — was requested once but superseded by this HANDOFF.md, which covers the same ground.

### Standing rules (never violate)

- **No residential address** anywhere — copy, footer, contact page, structured data, source, or metadata. The staffed Lehi office (`business.location`) is the only public address.
- **Never invent** projects, licenses, reviews, statistics, awards, addresses, or credentials.
- **No hardcoded secrets**; no secrets in client code; no open email relay.
- **No marketing scripts during staging**; no invasive tracking.
- **Never log sensitive data in production.**
- **Gary is the Senior Advisor — never an owner/co-founder/partner, no equity, and never licensed in Utah.** Hunting is the only founder.
