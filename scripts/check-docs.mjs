import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const mdFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name === "node_modules" ||
      entry.name === "dist" ||
      entry.name === ".git" ||
      entry.name === ".tools" ||
      entry.name === ".venv-viz"
    ) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".md")) mdFiles.push(full);
  }
}

walk(root);

const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;
const errors = [];

for (const file of mdFiles) {
  const rel = path.relative(root, file);
  const content = fs.readFileSync(file, "utf8");
  for (const match of content.matchAll(linkRegex)) {
    const target = match[1];
    if (
      !target ||
      target.startsWith("http://") ||
      target.startsWith("https://") ||
      target.startsWith("#")
    ) {
      continue;
    }
    const clean = target.split("#")[0];
    if (!clean) continue;
    const resolved = path.resolve(path.dirname(file), clean);
    if (!fs.existsSync(resolved)) {
      errors.push(`${rel}: broken link -> ${target}`);
    }
  }
}

// Verify docs/INDEX.md references all top-level docs/*.md files
const indexContent = fs.readFileSync(path.join(root, "docs/INDEX.md"), "utf8");
for (const entry of fs.readdirSync(path.join(root, "docs"), { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith(".md") && entry.name !== "INDEX.md") {
    if (!indexContent.includes(entry.name)) {
      errors.push(`docs/INDEX.md: missing reference to ${entry.name}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Documentation check failed:\n${errors.join("\n")}`);
  process.exit(1);
}

console.log(`Docs check passed (${mdFiles.length} markdown files verified).`);
