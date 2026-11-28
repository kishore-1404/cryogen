import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_ROOT = path.join(ROOT, "public", "generated", "viz");
const MANIFEST_PATH = path.join(OUT_ROOT, "manifest.json");
const D2_DIR = path.join(ROOT, "src", "diagrams", "d2");
const INFRA_DIR = path.join(ROOT, "src", "diagrams", "infra");
const LIKEC4_DIR = path.join(ROOT, "src", "diagrams", "likec4");

function sha256(content) {
  return crypto.createHash("sha256").update(content).digest("hex");
}

if (!fs.existsSync(MANIFEST_PATH)) {
  console.error("[viz:check] Missing public/generated/viz/manifest.json. Run `pnpm viz:build`.");
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
const errors = [];

if (fs.existsSync(D2_DIR)) {
  for (const file of fs.readdirSync(D2_DIR).filter((f) => f.endsWith(".d2"))) {
    const name = path.basename(file, ".d2");
    const hash = sha256(fs.readFileSync(path.join(D2_DIR, file), "utf8"));
    const entry = manifest.d2?.[name];
    if (!entry || entry.hash !== hash) {
      errors.push(`Stale or missing D2 artifact for ${file}. Run \`pnpm viz:build\`.`);
    } else if (
      !fs.existsSync(path.join(OUT_ROOT, "d2", `${name}.light.svg`)) ||
      !fs.existsSync(path.join(OUT_ROOT, "d2", `${name}.dark.svg`))
    ) {
      errors.push(`Missing rendered SVG files for D2 diagram ${name}.`);
    }
  }
}

if (fs.existsSync(INFRA_DIR)) {
  for (const file of fs.readdirSync(INFRA_DIR).filter((f) => f.endsWith(".py"))) {
    const name = path.basename(file, ".py");
    const hash = sha256(fs.readFileSync(path.join(INFRA_DIR, file), "utf8"));
    const entry = manifest.infra?.[name];
    if (!entry || entry.hash !== hash) {
      errors.push(`Stale or missing Infra artifact for ${file}. Run \`pnpm viz:build\`.`);
    } else if (!fs.existsSync(path.join(OUT_ROOT, "infra", `${name}.png`))) {
      errors.push(`Missing rendered PNG for Infra diagram ${name}.`);
    }
  }
}

if (fs.existsSync(LIKEC4_DIR)) {
  for (const dir of fs
    .readdirSync(LIKEC4_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())) {
    const model = dir.name;
    const modelDir = path.join(LIKEC4_DIR, model);
    const c4Files = fs
      .readdirSync(modelDir)
      .filter((f) => f.endsWith(".c4") || f.endsWith(".likec4") || f === "likec4.config.json")
      .sort();
    const hash = sha256(
      c4Files.map((f) => fs.readFileSync(path.join(modelDir, f), "utf8")).join("\n"),
    );
    const entry = manifest.likec4?.[model];
    if (!entry || entry.hash !== hash) {
      errors.push(`Stale or missing LikeC4 generated model for ${model}. Run \`pnpm viz:build\`.`);
    } else if (!fs.existsSync(path.join(ROOT, "src", "generated", "likec4", `${model}.ts`))) {
      errors.push(`Missing generated TypeScript model for LikeC4 ${model}.`);
    }
  }
}

if (errors.length > 0) {
  console.error(`[viz:check] Failed:\n - ${errors.join("\n - ")}`);
  process.exit(1);
}

console.log(
  `Viz check passed (${Object.keys(manifest.d2 || {}).length} D2, ${Object.keys(manifest.infra || {}).length} Infra, ${Object.keys(manifest.likec4 || {}).length} LikeC4).`,
);
