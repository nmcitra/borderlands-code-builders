import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DEFAULT_ROOT = path.resolve(import.meta.dirname, "..");

const SECRET_RULES = [
  { name: "Exposed Slack shared invite URL", pattern: /join\.slack\.com\/t\/[^\s)]+/i },
  { name: "Anthropic / OpenAI API key", pattern: /\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{20,}\b/ },
  { name: "GitHub access token", pattern: /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/ },
  { name: "Slack API token", pattern: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { name: "AWS access key ID", pattern: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "Google API key", pattern: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: "Private cryptographic key block", pattern: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/ },
  { name: "Embedded HTML script tag", pattern: /<\s*script\b/i }
];

export function scanForSecrets(text) {
  const haystack = String(text || "");
  const reasons = [];
  for (const rule of SECRET_RULES) {
    if (rule.pattern.test(haystack)) {
      reasons.push(rule.name);
    }
  }
  return { safe: reasons.length === 0, reasons };
}

export function parseIssueForm(body) {
  const fields = new Map();
  const normalized = String(body || "").replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  let currentKey = null;
  let buffer = [];

  function flush() {
    if (!currentKey) return;
    const value = buffer.join("\n").trim();
    fields.set(currentKey, value === "_No response_" ? "" : value);
  }

  for (const line of lines) {
    const heading = line.match(/^###\s+(.+?)\s*$/);
    if (heading) {
      flush();
      currentKey = heading[1].trim().toLowerCase();
      buffer = [];
    } else if (currentKey) {
      buffer.push(line);
    }
  }
  flush();
  return fields;
}

export function sanitizeInline(text, fallback = "") {
  const cleaned = String(text || "")
    .replace(/[\r\n]+/g, " ")
    .replace(/[\[\]`<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned || fallback;
}

export function slugify(text) {
  const slug = String(text || "")
    .toLowerCase()
    .replace(/^\[(tip|resource|demo|topic request)\]\s*/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48)
    .replace(/-+$/, "");
  return slug || "community-entry";
}

export function sanitizeUrl(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "";
  try {
    const u = new URL(trimmed);
    if (u.protocol === "https:" || u.protocol === "http:") {
      return u.toString();
    }
  } catch {
    return "";
  }
  return "";
}

function getLatestSessionSlug(rootDir) {
  const sessionsDir = path.join(rootDir, "sessions");
  if (!fs.existsSync(sessionsDir)) return null;
  const dirs = fs
    .readdirSync(sessionsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^[0-9]{4}-[0-9]{2}-[0-9]{2}-[a-z0-9-]+$/.test(d.name))
    .map((d) => d.name)
    .sort();
  return dirs.length > 0 ? dirs[dirs.length - 1] : null;
}

function resolveValidSession(rawSession, rootDir) {
  const candidate = String(rawSession || "").trim();
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}-[a-z0-9-]+$/.test(candidate)) {
    return null;
  }
  const readmePath = path.join(rootDir, "sessions", candidate, "README.md");
  return fs.existsSync(readmePath) ? candidate : null;
}

function insertAtMarker(content, marker, line, dedupeToken) {
  if (dedupeToken && content.includes(dedupeToken)) {
    return content;
  }
  const idx = content.indexOf(marker);
  if (idx !== -1) {
    const after = idx + marker.length;
    return `${content.slice(0, after)}\n${line}${content.slice(after)}`;
  }
  return `${content.trimEnd()}\n${line}\n`;
}

export function buildIntakePlan(input, rootDir = DEFAULT_ROOT) {
  const issueNumber = String(input.number || "").replace(/[^0-9]/g, "");
  if (!issueNumber) {
    return { status: "skipped", reason: "Missing numeric issue number" };
  }

  const rawTitle = String(input.title || "").trim();
  const rawBody = String(input.body || "");
  const author = String(input.author || "community-member").replace(/[^A-Za-z0-9-]/g, "") || "community-member";
  const issueUrl =
    sanitizeUrl(input.url) || `https://github.com/nmcitra/borderlands-code-builders/issues/${issueNumber}`;
  const labels = (Array.isArray(input.labels) ? input.labels : String(input.labels || "").split(","))
    .map((l) => String(l).trim().toLowerCase())
    .filter(Boolean);

  const secretCheck = scanForSecrets(`${rawTitle}\n${rawBody}`);
  if (!secretCheck.safe) {
    return {
      status: "blocked",
      reasons: secretCheck.reasons,
      issueNumber
    };
  }

  const fields = parseIssueForm(rawBody);
  const cleanTitle = sanitizeInline(
    rawTitle.replace(/^\[(tip|resource|demo)\]\s*/i, ""),
    `Community Submission #${issueNumber}`
  );
  const slug = slugify(rawTitle);
  const today = String(input.date || new Date().toISOString().slice(0, 10));
  const writes = [];
  const edits = [];

  if (labels.includes("community-tip")) {
    const tool = sanitizeInline(fields.get("ai tool(s)"), "Any AI Tool");
    const level = sanitizeInline(fields.get("skill level"), "All Levels");
    const session = resolveValidSession(fields.get("related meetup session (optional)"), rootDir);
    const steps = (fields.get("the tip / step-by-step how-to") || rawBody).trim();
    const relFile = `tips-and-howtos/${slug}-issue-${issueNumber}.md`;
    const fileContent = [
      `# ${cleanTitle}`,
      "",
      `- **AI Tool(s):** ${tool}`,
      `- **Skill Level:** ${level}`,
      ...(session ? [`- **Meetup Session:** [\`${session}\`](../sessions/${session}/README.md)`] : []),
      `- **Submitted By:** @${author} on ${today} ([Issue #${issueNumber}](${issueUrl}))`,
      "",
      "## Tip / Step-by-Step How-To",
      "",
      steps,
      ""
    ].join("\n");

    writes.push({ path: relFile, content: fileContent });
    edits.push({
      path: "tips-and-howtos/README.md",
      marker: "<!-- AUTO:TIPS-INDEX -->",
      line: `- **[${cleanTitle}](${slug}-issue-${issueNumber}.md)** — ${tool} (${level}, by @${author})`,
      dedupeToken: `${slug}-issue-${issueNumber}.md`
    });

    if (session) {
      edits.push({
        path: `sessions/${session}/README.md`,
        marker: "<!-- AUTO:POST-MEETUP -->",
        line: `- **[Tip: ${cleanTitle}](../../${relFile})** — ${tool} (by @${author}, [#${issueNumber}](${issueUrl}))`,
        dedupeToken: `#${issueNumber}`
      });
    }

    return {
      status: "ready",
      kind: "community-tip",
      issueNumber,
      branch: `auto/issue-${issueNumber}`,
      commitMessage: `Add community tip from issue #${issueNumber}: ${cleanTitle}`,
      prTitle: `Add tip: ${cleanTitle} (#${issueNumber})`,
      summary: `Formatted \`${relFile}\` and linked it in \`tips-and-howtos/README.md\`${session ? ` and \`sessions/${session}/README.md\`` : ""}.`,
      writes,
      edits
    };
  }

  if (labels.includes("meetup-resource")) {
    const timing = fields.get("when is this for?") || "General community library";
    const session = resolveValidSession(fields.get("meetup session"), rootDir);
    const kind = sanitizeInline(fields.get("resource type"), "Community Resource");
    const tools = sanitizeInline(fields.get("ai tool(s) involved"), "Any AI Tool");
    const link = sanitizeUrl(fields.get("primary link (repo, demo, docs, or gist — optional)"));
    const details = (fields.get("summary, setup steps, or code snippet") || rawBody).trim();
    const isPreMeetup = /advance|pre-meetup/i.test(timing);

    const relFile = session
      ? `sessions/${session}/resources/${slug}-issue-${issueNumber}.md`
      : `tips-and-howtos/${slug}-issue-${issueNumber}.md`;

    const fileContent = [
      `# ${cleanTitle}`,
      "",
      `- **Type:** ${kind}`,
      `- **Timing:** ${sanitizeInline(timing, "Community library")}`,
      `- **AI Tool(s):** ${tools}`,
      ...(link ? [`- **Primary Link:** ${link}`] : []),
      `- **Submitted By:** @${author} on ${today} ([Issue #${issueNumber}](${issueUrl}))`,
      "",
      "## Summary & Details",
      "",
      details,
      ""
    ].join("\n");

    writes.push({ path: relFile, content: fileContent });

    if (session) {
      const marker = isPreMeetup ? "<!-- AUTO:PRE-MEETUP -->" : "<!-- AUTO:POST-MEETUP -->";
      const linkSuffix = link ? ` · [External Link](${link})` : "";
      edits.push({
        path: `sessions/${session}/README.md`,
        marker,
        line: `- **[${cleanTitle}](resources/${slug}-issue-${issueNumber}.md)** — ${kind} · ${tools} (by @${author})${linkSuffix}`,
        dedupeToken: `resources/${slug}-issue-${issueNumber}.md`
      });
    } else {
      edits.push({
        path: "tips-and-howtos/README.md",
        marker: "<!-- AUTO:TIPS-INDEX -->",
        line: `- **[${cleanTitle}](${slug}-issue-${issueNumber}.md)** — ${kind} · ${tools} (by @${author})`,
        dedupeToken: `${slug}-issue-${issueNumber}.md`
      });
    }

    return {
      status: "ready",
      kind: "meetup-resource",
      issueNumber,
      branch: `auto/issue-${issueNumber}`,
      commitMessage: `Add meetup resource from issue #${issueNumber}: ${cleanTitle}`,
      prTitle: `Add resource: ${cleanTitle} (#${issueNumber})`,
      summary: `Formatted \`${relFile}\` and indexed it automatically${session ? ` under \`sessions/${session}/README.md\`` : " under `tips-and-howtos/README.md`"}.`,
      writes,
      edits
    };
  }

  if (labels.includes("demo-proposal")) {
    const session =
      resolveValidSession(fields.get("target meetup session"), rootDir) || getLatestSessionSlug(rootDir);
    if (!session) {
      return { status: "skipped", reason: "No session folder found under sessions/" };
    }
    const topic = sanitizeInline(fields.get("what would you like to show?"), cleanTitle);
    const tools = sanitizeInline(fields.get("which ai tool(s) are involved?"), "Any AI Tool");
    const audience = sanitizeInline(fields.get("best audience fit"), "All Levels");
    const format = sanitizeInline(fields.get("preferred format"), "In-person");

    edits.push({
      path: `sessions/${session}/README.md`,
      marker: "<!-- AUTO:DEMO-SIGNUPS -->",
      line: `- **${topic}** — ${tools} · ${audience} · ${format} (proposed by @${author}, [#${issueNumber}](${issueUrl}))`,
      dedupeToken: `[#${issueNumber}]`
    });

    return {
      status: "ready",
      kind: "demo-proposal",
      issueNumber,
      branch: `auto/issue-${issueNumber}`,
      commitMessage: `Add demo proposal from issue #${issueNumber}: ${cleanTitle}`,
      prTitle: `Add demo proposal: ${cleanTitle} (#${issueNumber})`,
      summary: `Added demo proposal [#${issueNumber}](${issueUrl}) to \`sessions/${session}/README.md\`.`,
      writes,
      edits
    };
  }

  return { status: "skipped", reason: "Issue does not carry an auto-intake label" };
}

export function applyIntakePlan(plan, rootDir = DEFAULT_ROOT) {
  if (plan.status !== "ready") return plan;
  const resolvedRoot = path.resolve(rootDir);

  for (const w of plan.writes) {
    const abs = path.resolve(resolvedRoot, w.path);
    if (!abs.startsWith(`${resolvedRoot}${path.sep}`)) {
      throw new Error(`Refusing to write outside repo root: ${w.path}`);
    }
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, w.content, "utf8");
  }

  for (const e of plan.edits) {
    const abs = path.resolve(resolvedRoot, e.path);
    if (!abs.startsWith(`${resolvedRoot}${path.sep}`)) {
      throw new Error(`Refusing to edit outside repo root: ${e.path}`);
    }
    if (!fs.existsSync(abs)) {
      throw new Error(`Expected target index file missing: ${e.path}`);
    }
    const existing = fs.readFileSync(abs, "utf8");
    const updated = insertAtMarker(existing, e.marker, e.line, e.dedupeToken);
    fs.writeFileSync(abs, updated, "utf8");
  }

  return plan;
}

function writeGithubOutput(key, value) {
  const outFile = process.env.GITHUB_OUTPUT;
  if (!outFile) return;
  const safeVal = String(value ?? "").replace(/\r?\n/g, " ");
  fs.appendFileSync(outFile, `${key}=${safeVal}\n`, "utf8");
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  const dryRun = process.env.DRY_RUN === "1" || process.argv.includes("--dry-run");
  let labels = [];
  try {
    labels = JSON.parse(process.env.ISSUE_LABELS || "[]");
  } catch {
    labels = String(process.env.ISSUE_LABELS || "").split(",");
  }

  const plan = buildIntakePlan({
    number: process.env.ISSUE_NUMBER,
    title: process.env.ISSUE_TITLE,
    body: process.env.ISSUE_BODY,
    author: process.env.ISSUE_AUTHOR,
    url: process.env.ISSUE_URL,
    labels
  });

  if (!dryRun && plan.status === "ready") {
    applyIntakePlan(plan);
  }

  writeGithubOutput("status", plan.status);
  writeGithubOutput("branch", plan.branch || "");
  writeGithubOutput("commit_message", plan.commitMessage || "");
  writeGithubOutput("pr_title", plan.prTitle || "");
  writeGithubOutput("summary", plan.summary || "");
  writeGithubOutput("reasons", (plan.reasons || []).join("; "));

  console.log(JSON.stringify(plan, null, 2));
}
