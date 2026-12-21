# TeamTango Waitlist

Marketing landing page for TeamTango (https://teamtango.io) with email waitlist collection.

## Structure

```
teamtango-waitlist/
├── server.js            # Express 5 server — API + static serving of public/
├── public/              # Everything web-served lives here (and ONLY here)
│   ├── index.html       # Homepage: composer hero, feed grouped Recognize/Plan/Understand/Connect, FAQ, holidays
│   ├── features/        # One page per feature: kudos, values-awards, group-cards, time-off, events,
│   │                    # team-pulse, manager-moments, welcome-week, team-wall (same shell as the homepage)
│   ├── vs/              # Comparison pages (/vs/slack, /vs/workvivo)
│   ├── changelog.html, 404.html
│   ├── assets/          # site.css (design tokens + components) and site.js (menus, tabs, waitlist forms)
│   ├── privacy.html     # Privacy policy (covers app.teamtango.io + this site; linked from Google OAuth Branding)
│   ├── terms.html       # Terms of service
│   ├── robots.txt       # All crawlers + AI bots explicitly allowed
│   ├── sitemap.xml
│   ├── llms.txt         # AI answer-engine summary of the product
│   ├── og-image.png     # 1200x630 social card, rendered from marketing-assets/og-image.html
│   ├── favicon-*.png, apple-touch-icon.png, favicon.ico
│   └── teamtango-logo.png
├── teamtango-logo.png   # Source asset (400x400) for regenerating icons
├── emails.json          # Collected emails — NOT web-accessible (outside public/)
└── deploy.sh            # rsync to nexus.webarch.ro + pm2 restart
```

`emails.json`, `server.js`, and `package.json` are intentionally outside the
static root — only `public/` is served.

## Design

The page mirrors the main app's design system (see
`teamtango/frontend/src/assets/css/main.css`): Inter, custom slate palette,
orange-400 `#fba468` primary, 20px radii, solid white shadowless cards on the
`#f8fcff → #edf3fa` gradient. Layout is feed-style storytelling — features are
presented as Team Wall post cards. Font Awesome icons only, no emoji glyphs.

Since WEBA-219 (2026-12-20) every page — homepage, feature pages, the `/vs/*`
comparisons, changelog, privacy, terms and the 404 — shares `public/assets/site.css`
and `public/assets/site.js`; no page carries its own old-style CSS.

Since WEBA-235, feature pages, the `/vs/*` comparisons, the changelog and the 404 use
the landing layout, `<main class="lp">` (the `.lp` block of `site.css`): breadcrumbs, a
two-column hero, then `section.before` (a Today / With TeamTango table, or a
three-column comparison with `.before.cmp`), `section.flow` (three steps),
`section.split`, `section.faq`, `section.related` and the `section.close#join` sign-up.
Sections share one top gap (`--section`) and no bottom padding. Only privacy and terms
stay narrow legal documents, `<main class="doc-page"><div class="wrap narrow">`.

A feature page has: one target keyword (in `<title>` and the `.define` sentence;
see the table in the WEBA-235 PR), FAQPage JSON-LD that repeats the visible FAQ word for
word, `body[data-source]` set to its slug, and a "See it on the wall" link to its
homepage row (`/#<slug>`). Every claim must match what the app does; check the app
code, not the homepage copy. When you add a page, also add it to the header and footer
in `marketing-assets/shell/`, `sitemap.xml`, `llms.txt` and the IndexNow list in
`deploy.sh`.

The header, Product/Compare menus, mobile menu and footer are plain HTML in each page
(crawlers see the nav), but they have one source: `marketing-assets/shell/header.html`
and `footer.html`. Edit those, then run `python3 marketing-assets/tools/sync-shell.py`,
which rewrites the `<!-- shell:header -->…<!-- /shell:header -->` and
`<!-- shell:footer -->…<!-- /shell:footer -->` blocks in every page (on a page with an
`id="join"` form, "Join the waitlist" points at `#join` instead of `/#signup`).
`--check` exits 1 if any page is out of date. Bump the `?v=` on the CSS/JS links whenever those files
change, because non-HTML assets are cached for a year. Every waitlist form is a
`form.waitlist[data-source]`; the page's `body[data-source]` plus the form's
`data-source` (e.g. `home-hero`, `kudos-close`) is stored as `source` on the
signup in `emails.json`. The round-3 mockups this came from are in
`mockups/weba-219/` (not deployed).

## SEO / AI search

- Canonical domain is **https://teamtango.io** (NOT teamtango.com — that's someone else's)
- JSON-LD `@graph`: Organization, WebSite, SoftwareApplication, FAQPage (one Q&A per visible FAQ answer, across the three FAQ tabs; keep them in sync)
- `robots.txt` explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, …) and disallows `/api/`
- `llms.txt` gives answer engines a structured product summary
- OG/Twitter cards point at the generated `og-image.png`

Regenerate icons/OG image from the source logo with ImageMagick:

```bash
magick teamtango-logo.png -resize 32x32 public/favicon-32x32.png   # etc.
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser to:
```
http://localhost:3001
```

(Default port is 3001 — set `PORT` to override. The main TeamTango dev backend occupies 3000.)

## API Endpoints

### POST /api/waitlist
Submit an email to the waitlist
- Body: `{ "email": "user@example.com" }`
- Returns: `{ "success": true, "message": "Successfully added to waitlist" }`

### GET /api/waitlist/count
Get the total number of waitlist signups
- Returns: `{ "count": 123 }`

There is deliberately no endpoint that lists emails. `GET /api/waitlist/all`
existed and served every signup publicly until 2026-10-16; read `emails.json`
on the server instead.

## Storage

Emails are stored in `emails.json` with the following structure:
```json
[
  {
    "email": "user@example.com",
    "timestamp": "2025-01-15T10:30:00.000Z",
    "ip": "127.0.0.1"
  }
]
```

## Deployment

```bash
./deploy.sh
```

Rsyncs to `root@nexus.webarch.ro:/var/www/teamtango-waitlist` (excludes
`emails.json`, `node_modules`, `.git`, `marketing-assets`, `mockups`) and restarts the
systemd unit `teamtango-waitlist.service`, the only process manager for the app.
Don't also run it under pm2: the two fight over port 3001 and the loser
crash-loops silently. Served at https://teamtango.io behind nginx.

## Product screenshots

`public/img/*.webp` ("Inside the app") are built from a seeded local copy of
the app. Sources, raw screenshots and the seed/shoot/compose scripts live in
`marketing-assets/` (not deployed). `public/og-image.png` is rendered from
`marketing-assets/og-image.html`, which uses `public/assets/site.css`: re-render
it whenever the post card styles change, and bump `?v=` on its URLs.

No side accent bars, drop shadows on resting surfaces, gradient cards or
glass/blur on the site. Shadows are for overlays (menus, the phone sheet) and
focus rings only. The old composed `feature-*.webp` visuals in
`marketing-assets/visuals/` have baked-in shadows; don't put them back on a page.

## Bot protection (added 2026-06-10)

- Honeypot `website` field — hidden off-screen; if filled, the server returns
  fake success and stores nothing
- `express-rate-limit`: 5 POSTs/hour per IP (`trust proxy 1` for nginx)
- Duplicate check normalizes Gmail addresses (dots and `+suffix` stripped) —
  the dotted-Gmail trick produced ~25 bot "signups" in 2025–2026
- History: 38 of the first 40 signups were bots; purged 2026-06-10
  (backup: `emails.json.bak-20260610` on the server)

## Remaining production TODOs

1. Consider a proper database if volume grows
2. Email notifications on signup
