import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");

const requiredFiles = [
  "README.md",
  "CODE_OF_CONDUCT.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "AGENTS.md",
  "LICENSE",
  "vercel.json",
  "package.json",
  ".github/ISSUE_TEMPLATE/01-propose-demo.yml",
  ".github/ISSUE_TEMPLATE/02-share-tip.yml",
  ".github/ISSUE_TEMPLATE/03-request-topic.yml",
  ".github/ISSUE_TEMPLATE/04-cohost-location.yml",
  ".github/ISSUE_TEMPLATE/config.yml",
  ".github/PULL_REQUEST_TEMPLATE.md",
  "sessions/2027-01-06-session-01/README.md",
  "tips-and-howtos/README.md",
  "tips-and-howtos/safe-ai-coding-checklist.md",
  "starter-kits/README.md",
  "site/favicon.ico",
  "site/index.html",
  "site/locations.html",
  "site/styles.css",
  "site/app.js",
  "site/llms.txt",
  "site/assets/bcb-symbol.svg",
  "site/assets/bcb-icon.png",
  "site/assets/apple-touch-icon.png",
  "site/assets/avatar.png",
  "site/assets/nmcitra-logo-dark.png",
  "site/assets/nmcitra-logo-light.png",
  "site/assets/cover.jpg",
  "site/assets/og-card.jpg",
  "site/assets/session-01.jpg",
  "site/assets/organ-mountains.jpg"
];

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    throw new Error(`Missing or empty required file: ${rel}`);
  }
}

JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

const homeHtml = fs.readFileSync(path.join(root, "site/index.html"), "utf8");
const locHtml = fs.readFileSync(path.join(root, "site/locations.html"), "utf8");
const js = fs.readFileSync(path.join(root, "site/app.js"), "utf8");

// Verify JSON-LD parses cleanly
const ldMatch = homeHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!ldMatch) throw new Error("Missing JSON-LD block in site/index.html");
JSON.parse(ldMatch[1]);

// Verify JS syntax compiles cleanly
new vm.Script(js, { filename: "site/app.js" });

// Verify all data-i18n keys across both pages exist in app.js
const i18nKeys = [
  ...[...homeHtml.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]),
  ...[...locHtml.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1])
];
for (const key of new Set(i18nKeys)) {
  if (!js.includes(`${key}:`)) {
    throw new Error(`Missing i18n translation key in site/app.js: ${key}`);
  }
}

// Verify aspirational locations moved to /locations and zero workforce boilerplate on public pages
if (homeHtml.includes("Ciudad Juárez") || homeHtml.includes("Three Dots on the Map")) {
  throw new Error("Aspirational locations or 3-dot map still present on homepage");
}
if (homeHtml.toLowerCase().includes("workforce") || locHtml.toLowerCase().includes("workforce")) {
  throw new Error("Found removed workforce initiative phrasing in public site HTML");
}
for (const mustHaveLoc of ["Las Cruces", "Albuquerque", "El Paso", "Ciudad Juárez"]) {
  if (!locHtml.includes(mustHaveLoc)) {
    throw new Error(`Missing location on site/locations.html: ${mustHaveLoc}`);
  }
}

// Security check: ensure zero raw Slack shared_invite URLs exist anywhere in tracked text files
for (const rel of requiredFiles.filter((f) => !f.endsWith(".png") && !f.endsWith(".jpg"))) {
  const txt = fs.readFileSync(path.join(root, rel), "utf8");
  if (txt.includes("join.slack.com")) {
    throw new Error(`Found exposed Slack shared_invite URL in public file: ${rel}`);
  }
}

console.log(`✓ Verified all ${requiredFiles.length} community & website files, JSON-LD, i18n keys, /locations separation, and Slack URL privacy.`);
