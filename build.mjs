// Builds the whole site into dist/. No dependencies: run `node build.mjs`.
import { mkdirSync, writeFileSync, readFileSync, rmSync, cpSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import site from "./site.config.mjs";
import sources from "./content/sources.mjs";
import pages from "./content/pages.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "dist");
const css = readFileSync(join(root, "src/style.css"), "utf8");

// ---------- helpers ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmtDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
const abs = (path) => site.url + path;

// Replace [[id]] with a linked citation. Records which sources a page used.
function cite(html, used) {
  return html.replace(/\[\[([a-z0-9]+)\]\]/g, (_, id) => {
    const s = sources[id];
    if (!s) throw new Error(`Unknown source id: ${id}`);
    used.add(id);
    return `<a class="cite" href="${s.url}" rel="noopener">(${esc(s.short)}, ${esc(s.date)})</a>`;
  });
}
// Plain text for schema, llms files and meta: drop tags and citation tokens.
const plain = (html) =>
  html.replace(/\s*\[\[[a-z0-9]+\]\]/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

const org = { "@type": "Organization", "@id": abs("/#org"), name: site.name, url: abs("/") };
const website = { "@type": "WebSite", "@id": abs("/#website"), name: site.name, url: abs("/"), description: site.description, publisher: { "@id": abs("/#org") }, inLanguage: "en-US" };


const hasPhone = Boolean(site.phone && site.phone.tel && site.phone.display);
const phoneLink = (cls) => hasPhone ? `<a class="${cls}" href="tel:${esc(site.phone.tel)}">Call ${esc(site.phone.display)}</a>` : "";
const consent = "By sending this form, you agree that we may share these details with child care providers that may have a spot for your child, and contact you about openings.";
function spotForm(heading, path, level = "h2") {
  const tag = level;
  const form = site.tallyFormId
    ? `<div class="formcard"><iframe data-tally-src="https://tally.so/embed/${esc(site.tallyFormId)}?alignLeft=1&hideTitle=1&dynamicHeight=1" loading="lazy" width="100%" height="600" frameborder="0" title="Find me a spot form"></iframe></div>
<noscript><p><a href="https://tally.so/r/${esc(site.tallyFormId)}">Open the Find me a spot form</a></p></noscript>`
    : `<p class="note">The sign-up form is not connected yet. For help today, dial 2-1-1 to reach an IdahoSTARS child care referral specialist.</p>`;
  return `<section class="spot band" id="find-a-spot" aria-label="Find me a spot"><div class="wrap">
<${tag}>${esc(heading)}</${tag}>
<p>Tell us your child's age, ZIP code, start date and the kind of care you want. When a provider near you has an opening, we will let you know.</p>
${form}
<p class="src">${consent} See our <a href="/privacy/">privacy page</a> for what we collect and how to have it removed.${hasPhone ? ` Prefer to talk? ${phoneLink("")}.` : ""}</p>
</div></section>`;
}

function layout({ path, title, description, body, schema = [], noForm = false }) {
  const canonical = abs(path);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#f4b23c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>${css}</style>
${jsonLd({ "@context": "https://schema.org", "@graph": [org, website, ...schema] })}
</head>
<body${noForm ? "" : ' class="has-bar"'}>
<header class="top"><div class="wrap"><a class="brand" href="/">${esc(site.name)}</a><nav class="topnav" aria-label="Main"><a href="/#questions">Questions</a>${phoneLink("call")}<a class="cta" href="/find-a-spot/">Find me a spot</a></nav></div></header>
<main>${body}</main>
${noForm ? "" : spotForm("Find me a spot", path)}
<footer class="foot band"><div class="wrap">
<p>${esc(site.name)} is an independent guide for parents in the ${esc(site.region)}. It is not run by any child care provider or government agency, and it lists no providers.</p>
<p><a href="/find-a-spot/">Find me a spot</a> · <a href="/contact/">Contact</a> · <a href="/privacy/">Privacy</a> · <a href="/sources/">Sources</a> · <a href="/about/">About and how we check facts</a></p>
<p>Facts last checked ${fmtDate(site.lastChecked)}. For help finding care in Idaho, dial 2-1-1. In an emergency, call 911.</p>
</div></footer>
${noForm ? "" : `<div class="mbar" role="region" aria-label="Find me a spot"><a class="cta" href="#find-a-spot">Find me a spot</a>${phoneLink("call")}</div>`}
${site.tallyFormId ? `<script async src="https://tally.so/widgets/embed.js" onload="Tally.loadEmbeds()"></script>` : ""}
</body>
</html>`;
}

function write(path, html) {
  const file = path.endsWith("/") ? join(out, path, "index.html") : join(out, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// ---------- build ----------
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
if (existsSync(join(root, "public"))) cpSync(join(root, "public"), out, { recursive: true });

const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));

// Question pages
for (const p of pages) {
  const path = `/${p.slug}/`;
  const used = new Set();
  const answer = cite(p.answer, used);
  const body = cite(p.body, used);
  const faqHtml = p.faqs.map((f) => `<details open><summary>${esc(f.q)}</summary><p>${cite(f.a, used)}</p></details>`).join("");
  const srcList = [...used].map((id) => `<li><a href="${sources[id].url}" rel="noopener">${esc(sources[id].title)}</a>, ${esc(sources[id].date)}</li>`).join("");
  const related = p.related.map((s) => bySlug[s]).filter(Boolean)
    .map((r) => `<li><a href="/${r.slug}/">${esc(r.question)}</a></li>`).join("");

  const html = `
<nav class="crumbs wrap" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <span>${esc(p.nav)}</span></nav>
<article class="wrap page">
<h1>${esc(p.question)}</h1>
<p class="checked">Facts last checked ${fmtDate(site.lastChecked)}</p>
<section class="answer" aria-label="Short answer"><h2>Short answer</h2>${answer}</section>
<aside class="ctablock"><p><b>Looking for a spot?</b> Tell us your child's age, ZIP code and start date, and we will let you know when a provider near you has an opening.</p><a class="cta" href="#find-a-spot">Find me a spot</a></aside>
${body}
<section class="faq"><h2>More questions parents ask</h2>${faqHtml}</section>
<section class="srcs"><h2>Sources for this page</h2><ol>${srcList}</ol></section>
<section class="related"><h2>Related questions</h2><ul>${related}</ul></section>
</article>`;

  const schema = [
    {
      "@type": "WebPage", "@id": abs(path) + "#page", url: abs(path), name: p.question, description: p.description,
      isPartOf: { "@id": abs("/#website") }, inLanguage: "en-US",
      datePublished: site.firstPublished, dateModified: site.lastChecked,
      breadcrumb: { "@id": abs(path) + "#crumbs" },
      mainEntity: { "@id": abs(path) + "#faq" },
      about: { "@type": "Thing", name: "Child care in the Boise, Idaho area" },
      citation: [...used].map((id) => ({ "@type": "CreativeWork", name: sources[id].title, url: sources[id].url })),
      publisher: { "@id": abs("/#org") },
    },
    {
      "@type": "BreadcrumbList", "@id": abs(path) + "#crumbs",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
        { "@type": "ListItem", position: 2, name: p.nav, item: abs(path) },
      ],
    },
    {
      "@type": "FAQPage", "@id": abs(path) + "#faq",
      mainEntity: [{ q: p.question, a: p.answer }, ...p.faqs].map((f) => ({
        "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
      })),
    },
  ];
  write(path, layout({ path, title: `${p.question} | ${site.name}`, description: p.description, body: html, schema }));
}

// Home page
{
  const used = new Set();
  const cards = pages.map((p) => `<li><a href="/${p.slug}/"><b>${esc(p.question)}</b><span>${esc(p.summary || plain(p.answer).split(". ")[0].replace(/\.$/, "") + ".")}</span></a></li>`).join("");
  const stats = `<div class="big">
<div><b>$1,020 to $1,100</b><p>a month for full-time infant care at a Boise center, 2025 prices ${cite("[[wonder]]", used)}</p></div>
<div><b>6 or fewer</b><p>children: an Idaho home daycare needs no state license ${cite("[[dhwprov]]", used)}</p></div>
<div><b>31%</b><p>gap between Idaho's child care supply and potential need ${cite("[[ffyf]]", used)}</p></div>
</div>`;
  const body = `
<section class="hero band"><div class="wrap hero-grid">
<div>
<h1>Finding child care in the Boise area</h1>
<p class="lead">Openings are scarce, so get on several lists early, check any home provider yourself, and see if you qualify for help paying.</p>
<p>Plain answers to the questions Treasure Valley parents ask most, for Ada and Canyon counties. Every fact names its source and date. Where we could not confirm something, we say so.</p>
<p class="herobtns"><a class="cta big-cta" href="#find-a-spot">Find me a spot</a><a class="btn2" href="#questions">See the questions</a></p>
</div>
${readFileSync(join(root, "src/hero.svg"), "utf8")}
</div></section>
<section class="band" id="questions"><div class="wrap">
<h2>What Boise parents ask</h2>
<ul class="qs">${cards}</ul>
</div></section>
<section class="band alt"><div class="wrap">
<h2>The numbers to know</h2>
${stats}
<p class="first-step">Need help today? Dial 2-1-1 to reach an IdahoSTARS child care referral specialist ${cite("[[stars]]", used)}.</p>
</div></section>`;
  const schema = [{
    "@type": "WebPage", "@id": abs("/") + "#page", url: abs("/"), name: "Finding child care in the Boise area",
    description: site.description, isPartOf: { "@id": abs("/#website") }, datePublished: site.firstPublished, dateModified: site.lastChecked,
    hasPart: pages.map((p) => ({ "@type": "WebPage", name: p.question, url: abs(`/${p.slug}/`) })),
  }];
  write("/", layout({ path: "/", title: `${site.name}: finding child care in Boise, Idaho`, description: site.description, body, schema }));
}

// Sources page
{
  const list = Object.values(sources).sort((a, b) => a.title.localeCompare(b.title))
    .map((s) => `<li><a href="${s.url}" rel="noopener">${esc(s.title)}</a>, ${esc(s.date)}</li>`).join("");
  const body = `<article class="wrap page"><h1>Sources</h1>
<p>Every fact on this site comes from one of these sources. Dates are the publish date shown on the source, or the date we read it when it shows none. Facts were last checked ${fmtDate(site.lastChecked)}.</p>
<ol class="srcs">${list}</ol></article>`;
  write("/sources/", layout({ path: "/sources/", title: `Sources | ${site.name}`, description: "Every source cited on Boise Daycare Guide, with dates.", body }));
}

// About page
{
  const body = `<article class="wrap page"><h1>About this guide</h1>
<p>${esc(site.name)} answers the questions parents in the ${esc(site.region)} ask about finding child care. It is independent. It is not run by any child care provider or government agency.</p>
<h2>How we check facts</h2>
<ul>
<li>Every fact links to its source with a date.</li>
<li>We prefer official sources, such as Idaho law and the Idaho Department of Health and Welfare, then established news outlets.</li>
<li>Where we could not confirm something, we say so on the page or leave it out.</li>
<li>We list no providers and publish no reviews or testimonials.</li>
</ul>
<h2>How current it is</h2>
<p>Facts were last checked ${fmtDate(site.lastChecked)}. Rules, income limits and prices change, so confirm with the provider or agency before you decide.</p>
</article>`;
  write("/about/", layout({ path: "/about/", title: `About | ${site.name}`, description: "Who runs Boise Daycare Guide and how facts are checked.", body }));
}


// Find a spot page
{
  const body = `<article class="wrap page"><h1>Find me a child care spot in the Boise area</h1>
<p class="lead2">Fill in the form once. When a provider near you has an opening that fits, we will contact you.</p>
<ul><li>It takes about a minute.</li><li>You can ask us to delete your details at any time. See the <a href="/privacy/">privacy page</a>.</li><li>Need help today? Dial 2-1-1 to reach an IdahoSTARS referral specialist ${cite("[[stars]]", new Set())}.</li></ul>
</article>${spotForm("Your details", "/find-a-spot/")}`;
  write("/find-a-spot/", layout({ path: "/find-a-spot/", title: `Find me a child care spot | ${site.name}`, description: "Tell us your child's age, ZIP code and start date, and we will let you know when a Boise-area provider has an opening.", body, noForm: true }));
}

// Contact page
{
  const lines = [
    hasPhone ? `<p><b>Phone:</b> ${phoneLink("")}</p>` : "",
    site.contactEmail ? `<p><b>Email:</b> ${esc(site.contactEmail)}</p>` : "",
  ].join("");
  const body = `<article class="wrap page"><h1>Contact</h1>
${lines || `<p>The fastest way to reach us is the Find me a spot form below.</p>`}
<p>${esc(site.name)} is an independent guide. We are not a child care provider or a government agency. For the state's child care referral line, dial 2-1-1.</p>
<p>To have your details removed, see the <a href="/privacy/">privacy page</a>.</p>
</article>`;
  const schema = hasPhone ? [{ "@type": "ContactPage", url: abs("/contact/"), mainEntity: { "@id": abs("/#org") } }] : [];
  write("/contact/", layout({ path: "/contact/", title: `Contact | ${site.name}`, description: "How to reach Boise Daycare Guide.", body, schema }));
}

// Privacy page
{
  const reach = [site.contactEmail ? `email ${esc(site.contactEmail)}` : "", hasPhone ? `call ${esc(site.phone.display)}` : ""].filter(Boolean).join(" or ");
  const body = `<article class="wrap page"><h1>Privacy</h1>
<p class="checked">Last updated ${fmtDate(site.lastChecked)}</p>
<h2>What we collect</h2>
<p>Only what you type into the Find me a spot form: your child's age, your ZIP code, when you need care to start, the type of care you want, your name, and your email or phone number. The form also records which page of this site you were on.</p>
<p>We do not ask for your child's name, and we do not need it.</p>
<h2>Who sees it</h2>
<ul>
<li>The people who run ${esc(site.name)}.</li>
<li>Tally, the service that runs our form and stores what you submit.</li>
<li>Child care providers that may have a spot for your child. We share your details only with providers that may fit what you asked for.</li>
</ul>
<p>We do not sell your details.</p>
<h2>What we use it for</h2>
<p>To tell you about openings that may fit, and to pass your request to providers that may have a spot.</p>
<h2>How to have it removed</h2>
<p>${reach ? `To see, correct or delete your details, ${reach}. We will remove them from our records and the form service.` : "To see, correct or delete your details, contact us. Contact details will be posted here."} We cannot delete copies a provider already received, but we will ask them to delete theirs.</p>
<h2>This website</h2>
<p>Our pages do not use advertising or tracking cookies. The form is loaded from Tally, which may set its own cookies.</p>
</article>`;
  write("/privacy/", layout({ path: "/privacy/", title: `Privacy | ${site.name}`, description: "What the Find me a spot form collects, who it goes to, and how to have your details removed.", body }));
}

// 404
write("/404.html", layout({ path: "/404.html", title: `Page not found | ${site.name}`, description: "Page not found.", body: `<article class="wrap page"><h1>Page not found</h1><p><a href="/">Go to the home page</a> to see every question.</p></article>` }));

// sitemap.xml
const urls = ["/", ...pages.map((p) => `/${p.slug}/`), "/find-a-spot/", "/contact/", "/privacy/", "/sources/", "/about/"];
write("/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${abs(u)}</loc><lastmod>${site.lastChecked}</lastmod></url>`).join("\n")}
</urlset>
`);

// robots.txt: open to search engines and AI search and assistant crawlers
const bots = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "DuckDuckBot"];
write("/robots.txt", `${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n")}
User-agent: *
Allow: /

Sitemap: ${abs("/sitemap.xml")}
`);

// llms.txt (short index) and llms-full.txt (every page as plain text)
write("/llms.txt", `# ${site.name}

> ${site.description}

Coverage: ${site.region}. Facts last checked ${site.lastChecked}. Each page opens with a short answer and cites dated sources. This site lists no child care providers and publishes no reviews.

## Questions
${pages.map((p) => `- [${p.question}](${abs(`/${p.slug}/`)}): ${plain(p.answer)}`).join("\n")}

## More
- [Sources](${abs("/sources/")}): every source cited, with dates
- [Find me a spot](${abs("/find-a-spot/")}): parents can ask to hear about child care openings near them
- [About](${abs("/about/")}): who runs the guide and how facts are checked
- [Full text](${abs("/llms-full.txt")}): every page as plain text
`);
write("/llms-full.txt", `# ${site.name}\n\nFacts last checked ${site.lastChecked}.\n\n` + pages.map((p) => {
  const used = new Set();
  cite(p.answer + p.body + p.faqs.map((f) => f.a).join(""), used);
  return `## ${p.question}\nURL: ${abs(`/${p.slug}/`)}\n\nShort answer: ${plain(p.answer)}\n\n${plain(p.body)}\n\n${p.faqs.map((f) => `Q: ${f.q}\nA: ${plain(f.a)}`).join("\n\n")}\n\nSources: ${[...used].map((id) => `${sources[id].title} (${sources[id].date}) ${sources[id].url}`).join("; ")}\n`;
}).join("\n"));

// ---------- checks ----------
import { readdirSync, statSync } from "node:fs";
function walk(d) { return readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; }); }
const files = walk(out).filter((f) => /\.(html|txt|xml)$/.test(f));
const bad = files.filter((f) => /[\u2013\u2014]/.test(readFileSync(f, "utf8")));
if (bad.length) { console.error("Em or en dash found in:", bad); process.exit(1); }
for (const [k, ok] of [["tallyFormId", site.tallyFormId], ["contactEmail", site.contactEmail], ["phone", hasPhone]])
  if (!ok) console.warn(`Warning: ${k} is empty in site.config.mjs.${k === "tallyFormId" ? " The form shows a placeholder." : ""}${k === "contactEmail" ? " The privacy page has no removal contact." : ""}`);
console.log(`Built ${files.length} files into dist/ (${pages.length} question pages).`);
