# WEBA-219 — Marketing website redesign proposal

Static mockups for the new teamtango.io. **Nothing here is deployed:** `deploy.sh` excludes
`mockups/`, the server only serves `public/`, and every mockup page is `noindex`. Open `index.html` in a browser to click through.

Serve the folder over `http://localhost` (for example `python3 -m http.server`), not `file://`: the
Font Awesome Pro kit only loads on an allowed host.

## Round 3 (2026-12-20): D refined, with SEOmonitor's site features

Mihai picked **D, the team wall**, and asked to refine it and bring in features from
SEOmonitor's marketing site. Round 3 keeps D's spine (the composer hero and the feed with
explanations in the margin) and wraps it in a whole-site shell.

| File | What it is |
|---|---|
| `d2-team-wall.html` | **The homepage.** See the section list below. |
| `feature-kudos.html` | **Feature page on the same shell.** Feature page v2, plus a one-sentence definition under the hero, "More in Recognize" cards with "Explore …" links, and a closing sign-up. |
| `site.js` | **Shared header, menus, mobile menu and footer.** The pages can't drift apart. Also drives the job-tab scrollspy, the carousel and the holidays lookup. Load it before `ds.js`. |
| `previews/r3-*.png` | Renders at 1440 and 390: both pages, the Product and Compare menus open, and the mobile menu. |

What came from SEOmonitor, and how it's expressed with the app's components:

| SEOmonitor | D2 |
|---|---|
| Product mega-menu by job, each item with a one-line description | Product menu: Recognize / Plan / Understand / Connect, with the product tour beside it. Solutions, Compare and Resources menus too. Menus open on click and close on Escape or an outside click. On phones they become one sheet. |
| Free tool link in the header | "Public holidays 2027" in the header, plus a working lookup block on the page (`#holidays`). |
| Numbered sections 01–04 | The feed is grouped by the four jobs, with a sticky TabNavigation that follows the scroll. No "01/" markers. |
| "Explore [feature] →" after every claim | Every margin note ends in an "Explore …" link to its feature page. |
| Logo strip and G2 rating under the hero; testimonials after section 01 | Labelled placeholders in the same positions. No invented proof. |
| "More to work with" paged carousel | Org chart, ⌘K search, insights, rituals, clubs and farewells, 3 per page. |
| Compare-us flyout and "X or Y? We asked AI" | Compare menu, plus three buyer-question cards with a "Checked" date. |
| FAQ on every page; pricing FAQ with category tabs | Tabbed FAQ: Product, Data and privacy, Getting started. FAQPage JSON-LD for the visible answers and a visible "Updated" date. |
| Closing CTA with a soft secondary path | Closing card: email, "take the tour" or "write to us". |
| Footer by product group, legal bar with Cookie settings and Sitemap | Footer columns Recognize / Plan / Understand / Connect / Learn. The legal bar adds Cookie settings, Sitemap and llms.txt. |
| `?source=` on CTAs | Every sign-up link carries `?source=<page>` (`data-source` on `<body>`). |

Left out on purpose: "01/" section numbers, checkmark lists, tile grids, logo walls and ratings
(no customers yet), trial microcopy ("14 days, no card") and the pricing page (decision 3).
Every feature named is merged in the app; the Slack app (PR #20, still open) isn't mentioned,
and chat posting is described as channel webhooks (Slack, Teams, Mattermost), which is what ships.
The 2027 holiday dates in the lookup are real, but only four countries are in the mockup.

## Round 2 (2026-12-20)

Round 1 was rejected: it didn't respect the app's design system and read as a generic SaaS page.
Round 1 had the right colour tokens but pill buttons, weight-800 headings, drop shadows on
resting frames, an invented blue, a dark active tab and footer, and solid icons.

Round 2 pages all use **`ds.css`**, which ports the app's components rather than inventing new ones:
Button (`rounded-xl`, `font-medium`), Card (white, 1px `slate-200`, no shadow), Badge, TabNavigation
(`orange-400` active, `slate-200` inactive), the sidebar nav item and the header card that flattens
on scroll (`ds.js`). Inter 400–700 only, `.bg-app-gradient` background, icons `fa-light` at rest and
`fa-duotone fa-solid` when highlighted, no emoji. To avoid the templated look, there are no eyebrow
labels, icon-chip grids, checkmark lists, stat strips or numbered markers on non-sequences. Each
direction is built around one thing from the product itself.

| File | What it is |
|---|---|
| `d-team-wall.html` | **D, the team wall.** The hero is the post composer, and the headline is the text being typed into it. The page continues as a feed of real post types (kudos, time off, pulse, event, poll), with the explanation in the margin. |
| `e-pulse.html` | **E, one honest question.** The hero asks the Team Pulse question with a working slider; answering highlights a bar in "what your manager sees". Leads with understanding the team, then quiet prose and a definition list of everything else. |
| `f-wallchart.html` | **F, who's in.** The hero is a large wallchart (time off, pending requests, per-country public holidays, birthdays). Leads with planning and the free public-holidays tool (`/public-holidays/{country}-{year}`). |
| `g-by-job.html` | **G, organised by job.** SEOmonitor's structure on the page: Product menu (shown open) grouped Recognize / Plan / Understand / Connect, one section per job, a roles table, buyer questions for `/vs/*`, and resources. |
| `feature-recognition-v2.html` | **Feature page template**, round 2: breadcrumb by job, before/after table, the three real steps from post to Slack to profile, FAQ, related features in prose. CTAs carry `?source=`. |
| `previews/r2-*.png` | Desktop (1440) and phone (390) renders of the round-2 pages. |

Copy in round 2 was checked against the app: the pulse breakdown appears from 3 answers
(`REVEAL_MIN` in `pulse.service.js`), questions come from the burnout-based bank, the rewards
economy is off by default, and values awards are monthly peer nominations. Still unconfirmed: the
"10 to 500" positioning in G's headline.

## Round 1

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
