import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");

const requiredFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "vercel.json",
  "package.json",
  "llms.txt",
  "README.md",
  "assets/avatar.png",
  "assets/nmcitra-logo-dark.png",
  "assets/nmcitra-logo-light.png",
  "assets/cover.jpg",
  "assets/og-card.jpg",
  "assets/session-01.jpg",
  "assets/organ-mountains.jpg"
];

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    throw new Error(`Missing or empty required file: ${rel}`);
  }
}

JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "app.js"), "utf8");

// Verify JSON-LD parses cleanly
const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!ldMatch) throw new Error("Missing JSON-LD block in index.html");
JSON.parse(ldMatch[1]);

// Verify JS syntax compiles cleanly
new vm.Script(js, { filename: "app.js" });

// Verify all data-i18n keys exist in app.js
const i18nKeys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
for (const key of i18nKeys) {
  if (!js.includes(`${key}:`)) {
    throw new Error(`Missing i18n translation key in app.js: ${key}`);
  }
}

// Verify key facts & zero insider jargon
for (const mustHave of ["NMCITRA.org", "Room 206", "Las Cruces", "El Paso", "Ciudad Juárez", "ChileSec"]) {
  if (!html.includes(mustHave)) {
    throw new Error(`Missing required content in index.html: ${mustHave}`);
  }
}
for (const banned of ["open terminals", "ai harness"]) {
  if (html.toLowerCase().includes(banned) || js.toLowerCase().includes(banned)) {
    throw new Error(`Found banned insider jargon: ${banned}`);
  }
}

console.log(`✓ All ${requiredFiles.length} files, JSON-LD, JS syntax, ${i18nKeys.length} i18n keys, and NMCITRA copy checks passed.`);
