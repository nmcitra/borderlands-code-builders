import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { buildIntakePlan, scanForSecrets } from "./intake-issue.mjs";

const root = path.resolve(import.meta.dirname, "..");
const siteDir = path.join(root, "site");

const requiredFiles = [
  "README.md",
  "CODE_OF_CONDUCT.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "AGENTS.md",
  "LICENSE",
  "vercel.json",
  "package.json",
  "scripts/dev-server.mjs",
  "scripts/intake-issue.mjs",
  ".github/workflows/verify.yml",
  ".github/workflows/auto-intake.yml",
  ".github/ISSUE_TEMPLATE/01-propose-demo.yml",
  ".github/ISSUE_TEMPLATE/02-share-tip.yml",
  ".github/ISSUE_TEMPLATE/03-request-topic.yml",
  ".github/ISSUE_TEMPLATE/04-cohost-location.yml",
  ".github/ISSUE_TEMPLATE/05-share-resource.yml",
  ".github/ISSUE_TEMPLATE/config.yml",
  ".github/PULL_REQUEST_TEMPLATE.md",
  "sessions/README.md",
  "sessions/_template/README.md",
  "sessions/2027-01-06-session-01/README.md",
  "tips-and-howtos/README.md",
  "tips-and-howtos/safe-ai-coding-checklist.md",
  "starter-kits/README.md",
  "site/favicon.ico",
  "site/robots.txt",
  "site/sitemap.xml",
  "site/index.html",
  "site/locations.html",
  "site/styles.css",
  "site/app.js",
  "site/llms.txt",
  "site/assets/bcb-symbol.svg",
  "site/assets/bcb-icon.png",
  "site/assets/apple-touch-icon.png",
  "site/assets/nmcitra-logo-dark.png",
  "site/assets/nmcitra-logo-light.png",
  "site/assets/cover.jpg",
  "site/assets/og-card.jpg",
  "site/assets/session-01.jpg",
  "site/assets/organ-mountains.jpg",
  "site/assets/bg-desert-dusk.jpg",
  "site/assets/bg-basalt-twilight.jpg"
];

function fail(msg) {
  throw new Error(`VERIFY FAILED: ${msg}`);
}

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    fail(`Missing or empty required file: ${rel}`);
  }
}

const vercelRaw = fs.readFileSync(path.join(root, "vercel.json"), "utf8");
const vercelCfg = JSON.parse(vercelRaw);
JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

// 1. Ensure zero raw.githubusercontent.com dependency in vercel.json or site/
if (vercelRaw.includes("raw.githubusercontent.com") || vercelCfg.rewrites) {
  fail("vercel.json must not depend on raw.githubusercontent.com rewrites");
}

const homeHtml = fs.readFileSync(path.join(siteDir, "index.html"), "utf8");
const locHtml = fs.readFileSync(path.join(siteDir, "locations.html"), "utf8");
const css = fs.readFileSync(path.join(siteDir, "styles.css"), "utf8");
const js = fs.readFileSync(path.join(siteDir, "app.js"), "utf8");
const symbolSvg = fs.readFileSync(path.join(siteDir, "assets/bcb-symbol.svg"), "utf8");
const sitemap = fs.readFileSync(path.join(siteDir, "sitemap.xml"), "utf8");
const robots = fs.readFileSync(path.join(siteDir, "robots.txt"), "utf8");
const llms = fs.readFileSync(path.join(siteDir, "llms.txt"), "utf8");

for (const [name, content] of [
  ["site/index.html", homeHtml],
  ["site/locations.html", locHtml],
  ["site/styles.css", css],
  ["site/app.js", js]
]) {
  if (content.includes("raw.githubusercontent.com")) {
    fail(`Found raw.githubusercontent.com reference in ${name}`);
  }
  if (content.includes("/assets/print/") || content.includes("/assets/qr/")) {
    fail(`Web page/asset ${name} must not load print or QR assets`);
  }
}

// 2. Check SVG symbol accessibility & geometry
if (!symbolSvg.includes("<title>") || !symbolSvg.includes("viewBox=")) {
  fail("site/assets/bcb-symbol.svg must include both <title> and viewBox");
}

// 3. Validate JSON-LD Event & Organization schema completeness
const ldMatch = homeHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!ldMatch) fail("Missing JSON-LD block in site/index.html");
const ld = JSON.parse(ldMatch[1]);
const eventNode = ld["@graph"]?.find((n) => n["@type"] === "Event");
if (!eventNode) fail("Missing Event node in JSON-LD");
if (!String(eventNode.startDate).endsWith("-07:00") || !String(eventNode.endDate).endsWith("-07:00")) {
  fail("Event JSON-LD startDate/endDate must include -07:00 offset");
}
if (eventNode.eventAttendanceMode !== "https://schema.org/OfflineEventAttendanceMode") {
  fail("Event JSON-LD missing OfflineEventAttendanceMode");
}
if (eventNode.eventStatus !== "https://schema.org/EventScheduled") {
  fail("Event JSON-LD missing EventScheduled");
}
if (!eventNode.location?.address?.streetAddress?.includes("2902 McFie Circle") || eventNode.location.address.postalCode !== "88003") {
  fail("Event JSON-LD address mismatch");
}
if (!eventNode.organizer?.url?.includes("nmcitra.org")) {
  fail("Event JSON-LD organizer missing nmcitra.org");
}
if (eventNode.isAccessibleForFree !== true) {
  fail("Event JSON-LD isAccessibleForFree must be true");
}
if (!eventNode.offers || eventNode.offers.price !== "0" || eventNode.offers.priceCurrency !== "USD" || eventNode.offers.url !== "https://lu.ma/pgav3n52") {
  fail("Event JSON-LD offers must specify price 0, USD, and https://lu.ma/pgav3n52");
}
if (!Array.isArray(eventNode.image) || eventNode.image.length === 0) {
  fail("Event JSON-LD must include image array");
}

// 4. Verify canonical / OG / Twitter / Sitemap / Robots URL consistency (no trailing-slash mismatch)
if (!homeHtml.includes('<link rel="canonical" href="https://borderlandscode.org" />')) {
  fail("index.html canonical must be https://borderlandscode.org (no trailing slash)");
}
if (!locHtml.includes('<link rel="canonical" href="https://borderlandscode.org/locations" />')) {
  fail("locations.html canonical must be https://borderlandscode.org/locations");
}
for (const [label, html] of [["index.html", homeHtml], ["locations.html", locHtml]]) {
  if (!html.includes('property="og:image" content="https://borderlandscode.org/assets/og-card.jpg"')) {
    fail(`${label} missing absolute og:image URL`);
  }
  if (!html.includes('name="twitter:card" content="summary_large_image"')) {
    fail(`${label} missing twitter:card`);
  }
  const h1Count = (html.match(/<h1\b/g) || []).length;
  if (h1Count !== 1) fail(`${label} must have exactly one <h1> (found ${h1Count})`);
  if (!html.includes('class="skip-link"') || !html.includes('id="main-content"')) {
    fail(`${label} missing skip link or #main-content target`);
  }
  if (html.includes('style="')) {
    fail(`${label} contains inline style="..." attribute (violates strict CSP style-src 'self')`);
  }
}
if (!sitemap.includes("<loc>https://borderlandscode.org</loc>") || !sitemap.includes("<loc>https://borderlandscode.org/locations</loc>")) {
  fail("sitemap.xml missing expected canonical URLs");
}
if (!robots.includes("Sitemap: https://borderlandscode.org/sitemap.xml")) {
  fail("robots.txt missing Sitemap directive");
}

// 5. Verify internal links, anchor IDs, and referenced local assets resolve
const pageHtmlByRoute = {
  "/": homeHtml,
  "/locations": locHtml
};

function checkInternalRef(sourceLabel, ref) {
  if (!ref.startsWith("/") || ref.startsWith("//")) return;
  const [pathname, hash] = ref.split("#");
  const cleanPath = pathname || "/";
  if (pageHtmlByRoute[cleanPath]) {
    if (hash && !pageHtmlByRoute[cleanPath].includes(`id="${hash}"`)) {
      fail(`Broken anchor ${ref} referenced in ${sourceLabel}`);
    }
    return;
  }
  const candidate = path.join(siteDir, cleanPath.slice(1));
  if (!fs.existsSync(candidate) && !fs.existsSync(`${candidate}.html`)) {
    fail(`Broken internal asset/link ${ref} referenced in ${sourceLabel}`);
  }
}

for (const [label, html] of [["site/index.html", homeHtml], ["site/locations.html", locHtml]]) {
  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const ref = m[1];
    if (ref.startsWith("#")) {
      const id = ref.slice(1);
      if (id && !html.includes(`id="${id}"`)) {
        fail(`Broken same-page anchor ${ref} in ${label}`);
      }
    } else if (ref.startsWith("/")) {
      checkInternalRef(label, ref);
    }
  }
}
for (const m of css.matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)) {
  checkInternalRef("site/styles.css", m[1]);
}

// 6. Verify JS compiles and EVERY data-i18n key exists in BOTH I18N.en and I18N.es
const sandbox = {
  window: { localStorage: { getItem: () => null, setItem: () => {} } },
  document: {
    documentElement: { lang: "en" },
    addEventListener: () => {},
    querySelectorAll: () => [],
    getElementById: () => null
  }
};
vm.runInNewContext(`${js}\nthis.__I18N = I18N;`, sandbox, { filename: "site/app.js" });
const i18nObj = sandbox.__I18N;
const i18nKeys = [
  ...[...homeHtml.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]),
  ...[...locHtml.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1])
];
for (const key of new Set(i18nKeys)) {
  if (!i18nObj?.en?.[key]) fail(`Missing EN translation for key: ${key}`);
  if (!i18nObj?.es?.[key]) fail(`Missing ES translation for key: ${key}`);
}

// 7. Content accuracy across web pages and key docs
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const sessionDoc = fs.readFileSync(path.join(root, "sessions/2027-01-06-session-01/README.md"), "utf8");
for (const [label, txt] of [
  ["site/index.html", homeHtml],
  ["site/locations.html", locHtml],
  ["site/llms.txt", llms],
  ["README.md", readme],
  ["sessions/2027-01-06-session-01/README.md", sessionDoc]
]) {
  for (const fact of ["Room 206", "2902 McFie Circle", "88003", "https://lu.ma/pgav3n52"]) {
    if (!txt.includes(fact)) fail(`Missing expected event fact "${fact}" in ${label}`);
  }
}

// 8. Layout boundaries & security hygiene
if (!homeHtml.includes("Manus")) {
  fail("Missing Manus in site/index.html tools listing");
}
if (!homeHtml.includes("or any particular product")) {
  fail("Missing updated About copy ('or any particular product') in site/index.html");
}
if (!homeHtml.includes("Best Ways to Prepare")) {
  fail("Missing Best Ways to Prepare section in site/index.html");
}
if (homeHtml.includes("Ciudad Juárez") || homeHtml.includes("Three Dots on the Map")) {
  fail("Aspirational locations or 3-dot map still present on homepage");
}
if (homeHtml.toLowerCase().includes("workforce") || locHtml.toLowerCase().includes("workforce")) {
  fail("Found removed workforce initiative phrasing in public site HTML");
}
for (const [label, txt] of [
  ["site/index.html", homeHtml],
  ["site/locations.html", locHtml],
  ["site/app.js", js],
  ["site/styles.css", css],
  ["site/llms.txt", llms]
]) {
  if (/chilesec/i.test(txt)) fail(`ChileSec Slack mention must stay off public website surface: ${label}`);
  if (/marty/i.test(txt)) fail(`Removed third-party personal name found in ${label}`);
}
for (const rel of requiredFiles.filter((f) => /\.(md|html|css|js|yml|json|txt|xml|svg)$/.test(f))) {
  const txt = fs.readFileSync(path.join(root, rel), "utf8");
  if (txt.includes("join.slack.com")) {
    fail(`Found exposed Slack shared_invite URL in public file: ${rel}`);
  }
  if (rel.endsWith(".md") && /\.\.\/issues\/new/.test(txt)) {
    fail(`Found broken relative ../issues/new link in ${rel}`);
  }
}

// 9. Automated intake markers & unit tests for scripts/intake-issue.mjs
const tipsReadme = fs.readFileSync(path.join(root, "tips-and-howtos/README.md"), "utf8");
if (!tipsReadme.includes("<!-- AUTO:TIPS-INDEX -->")) {
  fail("tips-and-howtos/README.md missing <!-- AUTO:TIPS-INDEX --> marker");
}
const sessionTemplate = fs.readFileSync(path.join(root, "sessions/_template/README.md"), "utf8");
for (const marker of ["<!-- AUTO:PRE-MEETUP -->", "<!-- AUTO:DEMO-SIGNUPS -->", "<!-- AUTO:POST-MEETUP -->"]) {
  if (!sessionDoc.includes(marker)) {
    fail(`sessions/2027-01-06-session-01/README.md missing ${marker} marker`);
  }
  if (!sessionTemplate.includes(marker)) {
    fail(`sessions/_template/README.md missing ${marker} marker`);
  }
}

const tipPlan = buildIntakePlan(
  {
    number: 101,
    title: "[Tip] Keep prompts short and testable",
    author: "builder-lc",
    labels: ["community-tip"],
    date: "2027-01-07",
    body: [
      "### AI Tool(s)\n\nClaude Code, Manus",
      "### Related Meetup Session (optional)\n\n2027-01-06-session-01",
      "### Skill Level\n\nBeginner",
      "### The Tip / Step-by-Step How-To\n\n1. Write one small test first.\n2. Ask your AI tool to make it pass."
    ].join("\n\n")
  },
  root
);
if (tipPlan.status !== "ready" || tipPlan.writes.length !== 1 || tipPlan.edits.length !== 2) {
  fail("Automated intake test failed for community-tip");
}

const preResourcePlan = buildIntakePlan(
  {
    number: 102,
    title: "[Resource] NMSU starter repo",
    author: "builder-lc",
    labels: ["meetup-resource"],
    date: "2027-01-04",
    body: [
      "### When is this for?\n\nIn advance of a meetup (pre-meetup)",
      "### Meetup Session\n\n2027-01-06-session-01",
      "### Resource Type\n\nCode Repo / Live Demo Link",
      "### AI Tool(s) Involved\n\nCursor, Manus",
      "### Primary Link (Repo, Demo, Docs, or Gist — optional)\n\nhttps://github.com/nmcitra/borderlands-code-builders",
      "### Summary, Setup Steps, or Code Snippet\n\nClone and run npm run dev before Room 206."
    ].join("\n\n")
  },
  root
);
if (
  preResourcePlan.status !== "ready" ||
  preResourcePlan.edits[0]?.marker !== "<!-- AUTO:PRE-MEETUP -->" ||
  !preResourcePlan.writes[0]?.path.startsWith("sessions/2027-01-06-session-01/resources/")
) {
  fail("Automated intake test failed for pre-meetup resource");
}

const postResourcePlan = buildIntakePlan(
  {
    number: 103,
    title: "[Resource] Session 01 Ollama benchmark",
    author: "builder-lc",
    labels: ["meetup-resource"],
    date: "2027-01-07",
    body: [
      "### When is this for?\n\nAfter a meetup (recap, code, or follow-up)",
      "### Meetup Session\n\n2027-01-06-session-01",
      "### Resource Type\n\nMeetup Notes / Recap / Slides",
      "### AI Tool(s) Involved\n\nOllama",
      "### Summary, Setup Steps, or Code Snippet\n\nTiming notes from local Qwen run."
    ].join("\n\n")
  },
  root
);
if (postResourcePlan.status !== "ready" || postResourcePlan.edits[0]?.marker !== "<!-- AUTO:POST-MEETUP -->") {
  fail("Automated intake test failed for post-meetup resource");
}

const demoPlan = buildIntakePlan(
  {
    number: 104,
    title: "[Demo] Automating invoices with Manus",
    author: "builder-lc",
    labels: ["demo-proposal"],
    body: [
      "### Target Meetup Session\n\n2027-01-06-session-01",
      "### What would you like to show?\n\nAutomating invoices with Manus",
      "### Which AI tool(s) are involved?\n\nManus",
      "### Best audience fit\n\nComplete Beginners & Up",
      "### Preferred format\n\nIn-person at NMSU (Las Cruces)"
    ].join("\n\n")
  },
  root
);
if (demoPlan.status !== "ready" || demoPlan.edits[0]?.marker !== "<!-- AUTO:DEMO-SIGNUPS -->") {
  fail("Automated intake test failed for demo-proposal");
}

const fakeKey = ["sk", "proj", "ABCDEF1234567890abcdef1234567890"].join("-");
const blockedKey = scanForSecrets(`Here is my key ${fakeKey}`);
const blockedSlack = scanForSecrets(`Join https://${["join", "slack", "com"].join(".")}/t/demo/shared_invite/abc`);
if (blockedKey.safe || blockedSlack.safe) {
  fail("Secret scanner failed to block leaked key or Slack invite URL");
}

console.log(
  `✓ Verified ${requiredFiles.length} files, internal links/assets, Event JSON-LD, SEO/sitemap, strict-CSP HTML, ${new Set(i18nKeys).size} EN/ES i18n keys, event facts, automated intake pipeline, and security rules.`
);
