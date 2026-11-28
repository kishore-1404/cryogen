import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const articlesDir = path.join(root, "src/content/articles");
const simDir = path.join(root, "src/lib/simulations");
const errors = [];

// 1. Validate article frontmatter & required fields
for (const file of fs.readdirSync(articlesDir)) {
  if (!file.endsWith(".mdx")) continue;
  const raw = fs.readFileSync(path.join(articlesDir, file), "utf8");
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) {
    errors.push(`${file}: missing YAML frontmatter`);
    continue;
  }
  const fm = fmMatch[1] ?? "";
  for (const field of ["title:", "description:", "publishedAt:", "topic:", "tags:"]) {
    if (!fm.includes(field)) {
      errors.push(`${file}: missing required frontmatter field "${field}"`);
    }
  }
  if (!fm.includes("draft: true") && !fm.includes("references:")) {
    errors.push(`${file}: published article must declare references`);
  }
}

// 2. Enforce architecture boundary: pure simulations must not import React, Motion, or DOM
for (const file of fs.readdirSync(simDir)) {
  if (!file.endsWith(".ts")) continue;
  const raw = fs.readFileSync(path.join(simDir, file), "utf8");
  if (/from\s+["'](react|react-dom|motion)/.test(raw) || /\b(window|document)\b/.test(raw)) {
    errors.push(`src/lib/simulations/${file}: forbidden UI/DOM import or global reference`);
  }
}

if (errors.length > 0) {
  console.error(`Article/Architecture validation failed:\n${errors.join("\n")}`);
  process.exit(1);
}

console.log("Article metadata and simulation architecture boundary checks passed.");
