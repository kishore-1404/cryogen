import fs from "node:fs";
import path from "node:path";

const registryPath = path.join(process.cwd(), "src/registry/components.json");
const data = JSON.parse(fs.readFileSync(registryPath, "utf8"));
const term = (process.argv[2] ?? "").toLowerCase();

const matches = term
  ? data.components.filter((c) => JSON.stringify(c).toLowerCase().includes(term))
  : data.components;

if (matches.length === 0) {
  console.log(`No components matched "${term}".`);
  process.exit(0);
}

for (const c of matches) {
  console.log(`- ${c.name} [${c.category}] (${c.hydration})`);
  console.log(`  Path: ${c.sourcePath}`);
  console.log(`  Purpose: ${c.educationalPurpose}`);
  console.log(`  Props: ${c.propsSummary}`);
}
