# Borderlands Code Builders · Website (`borderlandscode.org`)

Static website source for **[borderlandscode.org](https://borderlandscode.org)**, hosted by **[NMCITRA.org](https://nmcitra.org)** and auto-deployed from `main` via Vercel.

> **Looking to share a demo, tip, code, or meetup recap?**
> Head to the public community hub at **[github.com/nmcitra/borderlands-code-builders-meetups](https://github.com/nmcitra/borderlands-code-builders-meetups)**.

## Repository Structure

```text
borderlands-code-builders/
├── site/                  # Static HTML, CSS, JS, SEO files, and print/QR assets for borderlandscode.org
├── scripts/
│   ├── dev-server.mjs     # Local clean-URL CSP-enforcing dev server (npm run dev)
│   └── verify.mjs         # Site integrity, SEO, JSON-LD, CSP, and EN/ES i18n verifier (npm run verify)
├── vercel.json            # Static outputDirectory, cleanUrls, CSP/HSTS headers, asset caching
└── .github/workflows/
    └── verify.yml         # Automated verification on push and pull request
```

## Local Development

```bash
npm run dev      # Serves http://127.0.0.1:3456 with production CSP & clean URLs
npm run verify   # Runs full site integrity, SEO, i18n, and security checks
```

## Key Links

- **Live Website:** https://borderlandscode.org
- **Public Meetups Hub (Demos, Agendas, Tips, Code):** https://github.com/nmcitra/borderlands-code-builders-meetups
- **Session #01 RSVP (Wed, Jan 6, 2027 · 4:00–6:00 PM MST · NMSU Hardman & Jacobs Room 206, 2902 McFie Circle, Las Cruces, NM 88003):** https://lu.ma/pgav3n52
- **All Events Calendar:** https://lu.ma/borderlands-code-builders
