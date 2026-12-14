# Contributing to Borderlands Code Builders

You can contribute to this community commons whether you use `git` every day or have never opened a pull request. Automation is built in from the ground up so contributors never get stuck on formatting and maintainers never have to copy-paste entries by hand.

## Option 1: Zero-Git Automated Submission (2 Minutes in Your Browser)

Fill out any structured GitHub Issue Form below. You do **not** need `git`, a local clone, or manual maintainer reformatting:

- **[Share Tools, Code, or Meetup Resources (Before or After)](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=05-share-resource.yml)**
- **[Propose a 5–15 Minute Meetup Demo](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=01-propose-demo.yml)**
- **[Submit a Written Tip or How-To](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=02-share-tip.yml)**
- **[Request a Beginner or Advanced Topic](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=03-request-topic.yml)**

### What Happens Automatically

When you submit a `meetup-resource`, `community-tip`, or `demo-proposal` issue, [`.github/workflows/auto-intake.yml`](.github/workflows/auto-intake.yml) runs [`scripts/intake-issue.mjs`](scripts/intake-issue.mjs) automatically:

1. **Secret & Safety Scan:** Checks your text for accidental API keys, tokens, private keys, `<script>` tags, or raw Slack invite URLs. If anything trips the scanner, the bot pauses, adds `needs-cleanup`, and comments so you can scrub and save (editing the issue automatically re-runs the pipeline).
2. **Markdown Formatting & Indexing:** Generates a clean Markdown file in the right folder (`tips-and-howtos/` or `sessions/<session>/resources/`) and adds a link in the matching README index automatically.
3. **Automated Verification:** Runs `npm run verify` before pushing a branch.
4. **Pull Request Creation:** Opens (or updates) a ready-to-merge Pull Request referencing `Closes #<issue>` and posts the PR link back on your issue. A maintainer only needs a single click to merge after a quick glance, keeping the public `main` branch and live `borderlandscode.org` deployment safe.

> **One-time repo setup note for maintainers:** Ensure **Settings → Actions → General → Workflow permissions** has **"Allow GitHub Actions to create and approve pull requests"** enabled so the intake bot can open PRs automatically.

---

## Submitting Tools, Tips, Code & Resources (Before or After a Meetup)

Whether you want attendees to preview a setup before we gather or you want to archive code and lessons afterward, use the same automated paths.

### Before a Meetup (In Advance)

Share materials ahead of time so newcomers and experienced builders can clone repos, set up free accounts, or browse demo topics before arriving:

- **Tools, starter configs, or repos to preview:** Open **[Share Tools, Code, or Meetup Resources](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=05-share-resource.yml)**, select **"In advance of a meetup (pre-meetup)"**, and pick the upcoming session (for example, `2027-01-06-session-01`). The workflow files your entry under `sessions/<session>/resources/` and links it under **Pre-Meetup Resources** in that session's README.
- **5–15 minute live walkthroughs:** Open **[Propose a Meetup Demo](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=01-propose-demo.yml)** and choose the target session. The workflow adds your proposal automatically under **Demo Sign-Ups** in the session README.
- **Beginner questions or topic requests:** Open **[Request a Topic](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=03-request-topic.yml)** so organizers can cover it during the room check or Beginner Corner.

### After a Meetup (Recap, Code & Follow-Ups)

Archive what actually worked, what broke, and the code people asked for at the tables:

- **Code repos, prompts, slides, or session notes:** Open **[Share Tools, Code, or Meetup Resources](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=05-share-resource.yml)**, select **"After a meetup (recap, code, or follow-up)"**, and pick the session. The workflow archives your entry under `sessions/<session>/resources/` and links it under **Post-Meetup Recap & Shared Code**.
- **Reusable written tips & setup fixes:** Open **[Submit a Written Tip or How-To](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=02-share-tip.yml)**. Pick a session if it came out of a specific meetup (it will be indexed in **both** `tips-and-howtos/README.md` and the session recap), or leave it as **General community library**.

### Where Submissions Live

| Folder | What Goes Here |
| :--- | :--- |
| [`sessions/<date>-<name>/`](sessions/2027-01-06-session-01/README.md) | Session agenda, pre-meetup resources, demo sign-ups, and post-meetup recaps/code (`resources/`) |
| [`tips-and-howtos/`](tips-and-howtos/README.md) | Reusable tool guides, prompt patterns, setup fixes, and security habits across any AI tool |
| [`starter-kits/`](starter-kits/README.md) | Tool overview matrix and starter instruction files (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`) |
| `site/` | Static website source for `borderlandscode.org` (auto-deployed from `main` via Vercel) |

---

## Option 2: Open a Pull Request Directly

If you already use `git` and prefer submitting files directly:

1. Fork `nmcitra/borderlands-code-builders` and create a branch (`git checkout -b add-my-tip`).
2. Add your file in the matching directory:
   - Reusable guide → `tips-and-howtos/` (and link it in `tips-and-howtos/README.md`)
   - Pre- or post-meetup resource → `sessions/<session>/resources/` (and link it in `sessions/<session>/README.md`)
   - Tool overview or config template → `starter-kits/`
3. Run the verification suite locally before committing:
   ```bash
   npm run verify
   ```
   Confirm **zero real API keys, tokens, `.env` values, or raw Slack invite URLs** appear anywhere in your diff.
4. Open a Pull Request describing what tool you used and who it helps. [`.github/workflows/verify.yml`](.github/workflows/verify.yml) automatically runs `npm run verify` on every Pull Request.
