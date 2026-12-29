# Boise Daycare Guide

Static site for boisedaycareguide.com. Plain HTML pages built by one script, with no framework and no packages to install.

## Edit the content

- `content/pages.mjs`: one entry per parent question. Each becomes a page at `/slug/`.
- `content/sources.mjs`: every source. Cite one in page text with `[[id]]`.
- `site.config.mjs`: site name, URL, and `lastChecked`. Change `lastChecked` every time you recheck facts. It updates every page, the sitemap and the schema.
- `src/style.css` and `src/hero.svg`: the look.

Rules the content follows: every fact cites a dated source, no invented providers, reviews or testimonials, and no em dashes. The build stops with an error if it finds an em or en dash.

## Build and preview

Needs Node 18 or newer.

```
node build.mjs
```

The site is written to `dist/`. To look at it locally: `npm run preview`, then open the address it prints.

## What the build makes

- One page per question, each with a short answer first, an FAQ section, its own source list, and related links
- JSON-LD on every page: Organization, WebSite, WebPage (with dates and citations), BreadcrumbList, FAQPage
- `sitemap.xml`, `robots.txt` (open to search and AI crawlers), `llms.txt` and `llms-full.txt`
- Home, Sources, About and 404 pages
- A "Find me a spot" parent sign-up form at the bottom of every page and on its own page (`/find-a-spot/`), plus Contact and Privacy pages
- A click-to-call button in the header when a phone number is set

## Settings in site.config.mjs

- `phone`: the click-to-call number. Set `display` and `tel` together. Leave both empty to hide every phone link.
- `tallyFormId`: the ID of your Tally form. Empty shows a placeholder where the form goes.
- `contactEmail`: shown on Contact and Privacy as the way to ask for removal. Use a domain address, not a personal one.

The build prints a warning for each one that is empty. Fill all three before launch.

## Set up the "Find me a spot" form (Tally, free)

1. Sign up at tally.so and click **Create form**.
2. Add these questions, in this order:
   - **Child's age** (Dropdown, required): Under 12 months, 1 year, 2 years, 3 years, 4 years, 5 years, 6 to 12 years
   - **ZIP code** (Short answer, required)
   - **When do you need care to start?** (Date, required)
   - **Type of care** (Checkboxes, required): Center, Home daycare, Preschool, Before and after school, Not sure
   - **Your name** (Short answer, required)
   - **Email** (Email) and **Phone** (Phone number). Make at least one required, or add a note asking for one.
   - **Consent** (Checkbox, required), with this exact text: "I agree that Boise Daycare Guide may share these details with child care providers that may have a spot for my child, and contact me about openings. See boisedaycareguide.com/privacy."
   - A **Hidden field** named `originPage`. The site passes the page the parent was on into it automatically.
3. Click **Publish**.
4. Open **Integrations** (or **Settings > Notifications**) and turn on **Self email notifications**, so each submission is emailed to you.
5. Open **Share** and copy the link. It looks like `https://tally.so/r/abc123`. The ID is the part after `/r/`.
6. Paste that ID into `tallyFormId` in `site.config.mjs`, then build and push.

## Deploy on Vercel

1. **GitHub:** create a new repository named `boisedaycareguide` (leave "Add a README" unticked). Then either:
   - in Cursor, open this folder, go to Source Control, and choose **Publish to GitHub**, or
   - on the empty repo page, click **uploading an existing file** and drag in everything in this folder except `dist/`.
2. **Vercel:** sign in with GitHub, click **Add New > Project**, and **Import** `boisedaycareguide`. Leave Framework Preset on **Other**. The build command and output folder come from `vercel.json`. Click **Deploy**.
3. **Domain:** in the project, open **Settings > Domains** and add `boisedaycareguide.com`, then `www.boisedaycareguide.com`. Vercel shows the DNS records each one needs. Copy those exact values: Vercel assigns them per project.
4. **Namecheap:** **Domain List > Manage > Advanced DNS**.
   - Delete the default parking records (usually a CNAME for `www` and a URL Redirect for `@`).
   - Add an **A Record**: Host `@`, Value = the IP Vercel showed, TTL Automatic.
   - Add a **CNAME Record**: Host `www`, Value = the target Vercel showed, TTL Automatic.
   - Save. Vercel marks the domain valid and adds HTTPS once DNS updates, often within minutes and sometimes a few hours.
5. **Search engines:** add the domain in Google Search Console (it gives you a TXT record to add in Namecheap), then submit `https://boisedaycareguide.com/sitemap.xml`. Do the same in Bing Webmaster Tools, which can import from Search Console.

After that, every push to GitHub redeploys the site.

## Keeping it accurate

Income limits, rules and prices change. Recheck each source in `content/sources.mjs` at least every three months, and after each Idaho legislative session. Update the facts, the source dates, and `lastChecked`, then push.
