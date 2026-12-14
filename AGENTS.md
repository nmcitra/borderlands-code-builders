# AGENTS.md

Instructions for AI coding assistants (Claude Code, Antigravity, Cursor, Codex, Windsurf, Aider, OpenCode) working in this repository.

## Project Layout

- `site/` — Static website served at `https://borderlandscode.org` on Vercel (zero external runtime dependencies).
- `sessions/` — Archive of per-meetup agendas, demo links, and recap notes.
- `tips-and-howtos/` — Plain-language community guides across AI coding tools and skill levels.
- `starter-kits/` — Reusable templates and local model setups.
- `scripts/verify.mjs` — Integrity verifier for `site/` assets, JSON-LD metadata, EN/ES translations, and automated intake tests.
- `scripts/intake-issue.mjs` & `.github/workflows/auto-intake.yml` — Automated Issue-to-PR pipeline (secret scan, Markdown formatting, `<!-- AUTO:... -->` index updates, `npm run verify`, and PR creation). Requires repo Actions setting `can_approve_pull_request_reviews=true`.
- `.github/workflows/verify.yml` — Runs `npm run verify` on every push and Pull Request.

## Editorial & Security Guardrails

1. **Plain, welcoming language:** Avoid opaque insider jargon on public entry pages so first-time builders feel welcome alongside experienced developers.
2. **Never commit secrets or raw chat invites:** Do not place raw Slack `shared_invite` URLs, API keys, or private credentials anywhere in `site/` or markdown files.
3. **Verify before finishing:** Run `npm run verify` after any change inside `site/`.
