# AGENTS.md

Instructions for AI coding assistants working in the **Borderlands Code Builders Website** repository (`nmcitra/borderlands-code-builders`).

## Repository Purpose

This repository holds only the static website source for `https://borderlandscode.org` (deployed on Vercel from `main`). Public meetup agendas, demos, shared code, tips, and automated Issue-to-PR intake live separately in **`nmcitra/borderlands-code-builders-meetups`**.

## Project Layout

- `site/` — Static HTML, CSS, JS, SEO files, and print/QR assets served at `https://borderlandscode.org`.
- `vercel.json` — Clean URLs, strict CSP/HSTS headers, and asset cache rules.
- `scripts/dev-server.mjs` — Local clean-URL CSP-enforcing dev server (`npm run dev`).
- `scripts/verify.mjs` — Integrity verifier for `site/` assets, JSON-LD metadata, EN/ES translations, and link hygiene (`npm run verify`).
- `.github/workflows/verify.yml` — Runs `npm run verify` on every push and Pull Request.

## Editorial & Security Guardrails

1. **Plain, welcoming language:** Avoid opaque insider jargon on public entry pages so first-time builders feel welcome alongside experienced developers.
2. **Never commit secrets or raw chat invites:** Do not place raw Slack `shared_invite` URLs, API keys, or private credentials anywhere in `site/` or docs. Keep ChileSec Slack mentions off the public website.
3. **Point community links to the Meetups repo:** All demo proposals, tips, co-host forms, and Code of Conduct links on `site/` must point to `https://github.com/nmcitra/borderlands-code-builders-meetups`.
4. **Verify before finishing:** Run `npm run verify` before every commit.
