# WEBA-219 — Marketing website redesign proposal

Static mockups for the new teamtango.io. **Nothing here is deployed:** `deploy.sh` excludes
`mockups/`, the server only serves `public/`, and every mockup page is `noindex`. Open `index.html` in a browser to click through.

| File | What it is |
|---|---|
| `a-product-led.html` | **Variant A — Product-led.** Big real screenshot, tabbed 5-feature tour, 12-tile feature grid, 3-step setup, integrations, comparison table, FAQ. |
| `b-week-story.html` | **Variant B — A week at work.** Editorial, warm, story-led: Monday → end of month, each day a real scenario with phone + desktop shots. Role section (HR / leads / everyone). |
| `c-answer-first.html` | **Variant C — Answer-first (SEO/GEO).** Category H1, one-sentence definition, "at a glance" facts table, question-headed sections, competitor table, FAQ, visible "updated" date. Built to be quoted by Google AI Overviews / ChatGPT / Perplexity. |
| `feature-recognition.html` | **Feature page template**, filled in for Recognition. Works with any variant. Annotated screenshot, problem strip, how-it-works, capability grid, FAQ with FAQPage + Breadcrumb JSON-LD, related features, sticky CTA. |
| `tour.html` | **Click-through product tour** (static screenshots + hotspots + tooltips, ends on the email capture). The "demo" for leads until there's a sandbox. Deep-linkable: `tour.html#kudos`. |
| `previews/*.png` | Desktop and phone renders of every page. |

## Recommendation

**Variant A's structure for the homepage, with Variant C's answer blocks built into it, and
Variant B reused as `/how-it-works`.** A converts best for a product people can see; C's
definition sentence, facts table and question-headed FAQ are what answer engines quote, and
they fit inside A without changing its look; B is the best sales-call and LinkedIn asset but too
long for a homepage.

## Patterns borrowed from seomonitor.com

Mihai pointed at SEOmonitor's site as a structure reference (read 2026-12-20: homepage,
`/rank-tracker`, `/seo-research`, `/pricing`, `/compare-us/seomonitor-vs-ahrefs`, `/learning-hub`).
What carries over to TeamTango:

| SEOmonitor does | TeamTango version |
|---|---|
| **Product** mega-menu grouped by job: "Track performance / Plan and create / Report and connect" | **Product** grouped as **Recognize** (kudos & values, rewards, values awards, group cards) · **Plan** (time off, events & gift funds, org chart) · **Understand** (Team Pulse, insights, manager moments) · **Connect** (team wall, polls, rituals & clubs, integrations) |
| **Solutions** by segment, **Compare us**, **Resources** (learn / explore / help) as separate top-level menus | **Solutions** (HR, managers, remote/hybrid, startups) · **Compare** (`/vs/*`, alternatives) · **Resources** (guides, changelog, help, product tour) |
| Header CTA "Free trial" + text "Log in"; a free tool pill next to them | "Start free" (or "Join the waitlist" until decision 2) + "Sign in"; pill for a free tool (below) |
| Free market tool (AI Visibility Index) as a lead magnet | **Free public-holiday calendars by country** (`/public-holidays/{country}-{year}`): the app already has 250+ countries' holidays, so this is programmatic SEO with a real dataset and a natural "track time off for your team" CTA |
| Numbered homepage sections ("01 … 04") with a claim + proof each | Variant A tabs can become numbered blocks 01 Recognize · 02 Plan · 03 Understand · 04 Connect |
| Feature page: two-line H1 with a full stop, subhead, CTA tagged `?source=<page>`, static screenshot, **three pain cards**, capability blocks each ending in "Explore feature →", FAQ (≈6 Qs), closing CTA | Same anatomy in `feature-recognition.html` (problem strip = the pain cards). Add `?source=` to every CTA so signups show which page converted |
| Comparison pages framed as a buyer's question ("X or Y? We asked AI.") with engine/model/date shown | `/vs/*` pages lead with the question people ask an assistant ("TeamTango or Workvivo for a 40-person company?") and a dated, sourced answer |
| Pricing: currency switch, monthly/yearly, 2 plans, full comparison table, ~20-question FAQ with category tabs | Template for `/pricing` once decision 3 is made |
| No demo form; self-serve trial replaces sales demos | Our "demo" is the static `/tour` plus self-serve signup; no form beyond email |

What not to copy yet: the logo wall, G2 badge and testimonial trios. They're SEOmonitor's
strongest proof blocks, but TeamTango has no customers to show; the mockups keep those slots as
labelled placeholders.

## Site map (all variants)

Keep the existing URLs: `/privacy` (linked from Google OAuth branding), `/terms`, `/vs/workvivo`,
`/vs/slack`, `/changelog`, `/feed.xml`. No `/roadmap` (removed in WEBA-218).

| URL | Target query (primary) | Schema |
|---|---|---|
| `/` | team engagement platform / employee engagement software for small teams | Organization, WebSite, SoftwareApplication, FAQPage |
| `/features` | (hub) | ItemList, BreadcrumbList |
| `/features/employee-recognition` | employee recognition software | WebPage, BreadcrumbList, FAQPage |
| `/features/time-off` | PTO tracking software / leave management for small business | same |
| `/features/pulse-surveys` | anonymous pulse survey tool | same |
| `/features/celebrations` | birthday and work anniversary reminders for teams | same |
| `/features/engagement-analytics` | employee engagement metrics | same |
| `/features/rewards` | employee rewards points | same |
| `/features/team-wall` | social intranet for small companies | same |
| `/features/org-chart` | org chart software / employee directory | same |
| `/features/events-and-gift-funds`, `/features/group-cards`, `/features/rituals-and-clubs`, `/features/polls` | long-tail | same |
| `/integrations` (+ `/integrations/slack`, `/teams`, `/mattermost`) | slack employee recognition app, kudos in microsoft teams | WebPage, FAQPage |
| `/tour` | TeamTango demo | WebPage, VideoObject later |
| `/how-it-works` | (Variant B story) | WebPage |
| `/for/hr`, `/for/managers`, `/for/remote-teams`, `/for/startups` | employee engagement for remote teams, … | WebPage, FAQPage |
| `/vs/workvivo`, `/vs/slack` (keep), `/vs/bonusly`, `/vs/bamboohr`, `/alternatives/workvivo` | X alternative, X vs Y | WebPage, FAQPage, comparison table |
| `/pricing` | TeamTango pricing | Product + Offer (only when real prices exist) |
| `/public-holidays/{country}-{year}` | public holidays romania 2027, bank holidays uk 2027, … | Dataset/Event list, FAQPage |
| `/guides/*` | employee recognition ideas, PTO policy template, pulse survey questions | Article, HowTo where it fits |
| `/changelog`, `/feed.xml` | (keep) | — |

## SEO / GEO rules for every page

1. **One quotable sentence near the top** that defines the thing in plain words ("TeamTango is …").
   Answer engines lift the first clear definition on the page.
2. **Question-shaped H2s** with a 40–60-word answer straight under each, then the detail.
3. **Facts in tables, not prose** (category, who it's for, integrations, platforms, pricing, status).
4. **Visible "Updated" date** that matches `dateModified` in JSON-LD; the changelog feeds it.
5. **FAQPage markup only for FAQs that are visible**, word for word.
6. **Real screenshots with descriptive alt text**; WebP, explicit width/height, lazy below the fold.
7. **Comparison pages** carry a "last checked" date and link to the competitor's own page for each claim.
8. **No invented proof.** No customer logos, quotes, ratings or user counts until they're real; the
   mockups mark those slots with a magenta dashed outline.
9. `llms.txt` grows a `## Features` section linking each feature page, plus `/llms-full.txt` with
   the full text of all feature and comparison pages.
10. `sitemap.xml` lists every new page with real `lastmod`; IndexNow ping stays in `deploy.sh`.
11. Internal links: every feature page links 3–4 related features, one guide and one comparison;
    the homepage feature grid links every feature page.

## Screenshots still needed

The existing shots (`marketing-assets/screenshots/`) are from October and cover the wall,
people, planner, insights, pulse and events. Not yet shot: **rewards catalog, values award post,
group card, clubs, polls, org chart, Cmd+K search, manager moments card, welcome week, settings →
automations, integrations page.** The mockups draw HTML stand-ins for a few of them (manager
moments, poll, group card); those are labelled. `marketing-assets/tools/shoot.cjs` can capture
them once the seeded instance on `:5181` is running.

## Decisions for Mihai

1. **Which variant** (or the recommended A + C blocks + B as `/how-it-works`).
2. **Waitlist or "Start free"** for the primary CTA. Public signup already works in the app
   (Google sign-in, instant workspace); the mockups use waitlist copy.
3. **Pricing**: publish a price, "free during early access", or no pricing page yet. Today
   `llms.txt` says "announced at launch". These mockup lines are **placeholder copy until you
   confirm them**:
   - "Free during early access · No credit card" (A hero, A and B closing CTAs, C facts table)
   - "We onboard teams in small batches" (A and B closing CTAs)
   - `"price": "0"` in C's schema sample
   - "Built for 10–500 people" / "teams of 10 to 500" (A, C): a positioning choice, not a fact
     from the product
4. Hosting region / GDPR wording for the data FAQ (needs a true statement).
