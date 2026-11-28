import fs from "node:fs";
import path from "node:path";
import { COMPONENT_DEFINITIONS } from "../src/registry/metadata.ts";

const root = process.cwd();
const outPath = path.join(root, "src/registry/components.json");

for (const entry of COMPONENT_DEFINITIONS) {
  const full = path.join(root, entry.sourcePath);
  if (!fs.existsSync(full)) {
    console.error(`Registry error: missing sourcePath ${entry.sourcePath} for ${entry.name}`);
    process.exit(1);
  }
}

const payload = {
  schemaVersion: "1.0.0",
  componentCount: COMPONENT_DEFINITIONS.length,
  components: COMPONENT_DEFINITIONS,
};

const formatted = `${JSON.stringify(payload, null, 2)}\n`;

if (process.argv.includes("--check")) {
  if (!fs.existsSync(outPath)) {
    console.error("src/registry/components.json does not exist. Run: pnpm registry:generate");
    process.exit(1);
  }
  const existing = JSON.parse(fs.readFileSync(outPath, "utf8"));
  if (JSON.stringify(existing) !== JSON.stringify(payload)) {
    console.error("src/registry/components.json is stale. Run: pnpm registry:generate");
    process.exit(1);
  }
  console.log(`Registry check passed (${COMPONENT_DEFINITIONS.length} components).`);
} else {
  fs.writeFileSync(outPath, formatted, "utf8");
  console.log(
    `Generated src/registry/components.json (${COMPONENT_DEFINITIONS.length} components).`,
  );
}
