# Contributing to Borderlands Code Builders

You can contribute to this community commons whether you use `git` every day or have never opened a pull request.

## Option 1: Zero-Git Contribution (2 Minutes in Your Browser)

Use our structured GitHub Issue Forms and a maintainer will format and commit your entry for you:

- **[Propose a 5–15 Minute Meetup Demo](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=01-propose-demo.yml)**
- **[Submit a Written Tip or How-To](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=02-share-tip.yml)**
- **[Request a Beginner or Advanced Topic](https://github.com/nmcitra/borderlands-code-builders/issues/new?template=03-request-topic.yml)**

## Option 2: Open a Pull Request

1. Fork `nmcitra/borderlands-code-builders` and create a branch (`git checkout -b add-my-tip`).
2. Add your guide under [`tips-and-howtos/`](tips-and-howtos/), your starter config under [`starter-kits/`](starter-kits/), or your meetup demo link under the matching folder in [`sessions/`](sessions/).
3. Before committing, run the safety check:
   - Confirm **zero real API keys, tokens, `.env` values, or private URLs** appear in your diff.
   - If you edited files inside `site/`, run `npm run verify` to check HTML, JSON-LD, and bilingual strings.
4. Open a Pull Request describing what tool you used and who the tip helps.
