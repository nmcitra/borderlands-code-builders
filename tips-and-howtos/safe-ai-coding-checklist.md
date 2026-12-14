# Safe AI Coding Checklist (5 Habits from Day 1)

*Maintained by Borderlands Code Builders · Hosted by [NMCITRA.org](https://nmcitra.org)*

AI tools help beginners and experienced engineers ship software much faster, which also makes it easy to accidentally publish a password or ship fragile code. Keep these five habits from your very first project:

1. **Keep API keys out of prompts and code files.** Store keys in a local `.env` file and add `.env*` to `.gitignore` before your very first commit. Never paste live passwords or secret keys into a chat prompt.
2. **Read changes before running unknown commands.** When an AI coding assistant proposes terminal commands or package installs, check the exact package name (AI models occasionally hallucinate typosquatted package names) and understand destructive commands (`rm`, database drops, cloud billing changes) before approving.
3. **Verify authentication and permissions by hand.** AI generators frequently build happy-path screens while forgetting server-side permission checks. Test what happens when an unauthenticated user hits your API route directly.
4. **Keep private company and personal data local.** If you work with regulated, student, healthcare, or client records, use sanitized synthetic sample data — or run a local open model offline via Ollama or LM Studio.
5. **Commit small working checkpoints.** Commit working steps to Git frequently so if an AI refactor goes sideways, `git checkout` or `git revert` brings you right back to safety in two seconds.
