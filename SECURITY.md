# Security & Safe Sharing Policy

As an initiative hosted by **NMCITRA.org** (New Mexico Cyber Intelligence & Threat Response Alliance), we model practical security habits in every meetup and repository contribution.

## Rules for Demos & Pull Requests

- **Never commit secrets:** Keep `.env` files, API keys (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`), cloud tokens, and private webhook URLs out of commits, screenshots, and screen shares.
- **Protect community invite links:** Never commit raw Slack `shared_invite` URLs or private Zoom/Meet links into this public repository or public HTML pages where automated bots scrape them.
- **Sanitize work examples:** Strip employer-confidential code, internal hostnames, and personal data before demonstrating a workflow.

## Reporting a Security Issue

If you spot an accidentally exposed secret, broken link, or security vulnerability on `borderlandscode.org` or in a community contribution, email **cperkins@nmcitra.org** rather than posting the secret value in a public issue.
