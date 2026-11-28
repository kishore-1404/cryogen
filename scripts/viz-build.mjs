import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { D2 } from "@terrastruct/d2";

const ROOT = process.cwd();
const OUT_ROOT = path.join(ROOT, "public", "generated", "viz");
const MANIFEST_PATH = path.join(OUT_ROOT, "manifest.json");
const LIKEC4_GEN_DIR = path.join(ROOT, "src", "generated", "likec4");

const D2_DIR = path.join(ROOT, "src", "diagrams", "d2");
const INFRA_DIR = path.join(ROOT, "src", "diagrams", "infra");
const LIKEC4_DIR = path.join(ROOT, "src", "diagrams", "likec4");

const force = process.argv.includes("--force");

function sha256(content) {
  return crypto.createHash("sha256").update(content).digest("hex");
}

function assertSafeName(name) {
  if (!/^[a-zA-Z0-9_-]+$/.test(name)) {
    throw new Error(`Unsafe diagram name "${name}". Use only [a-zA-Z0-9_-].`);
  }
}

function sanitizeSvg(svg) {
  return svg
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}

function loadManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    return { version: 1, d2: {}, infra: {}, likec4: {} };
  }
  return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
}

async function buildD2(manifest) {
  if (!fs.existsSync(D2_DIR)) return;
  const outDir = path.join(OUT_ROOT, "d2");
  fs.mkdirSync(outDir, { recursive: true });

  const files = fs
    .readdirSync(D2_DIR)
    .filter((f) => f.endsWith(".d2"))
    .sort();
  if (files.length === 0) return;

  const d2 = new D2();
  try {
    for (const file of files) {
      const name = path.basename(file, ".d2");
      assertSafeName(name);
      const srcPath = path.join(D2_DIR, file);
      const source = fs.readFileSync(srcPath, "utf8");
      const hash = sha256(source);
      const lightOut = path.join(outDir, `${name}.light.svg`);
      const darkOut = path.join(outDir, `${name}.dark.svg`);

      if (
        !force &&
        manifest.d2[name]?.hash === hash &&
        fs.existsSync(lightOut) &&
        fs.existsSync(darkOut)
      ) {
        continue;
      }

      const lightCompile = await d2.compile(source, { themeID: 0, pad: 24 });
      const lightSvg = sanitizeSvg(
        await d2.render(lightCompile.diagram, lightCompile.renderOptions),
      );
      fs.writeFileSync(lightOut, lightSvg, "utf8");

      const darkCompile = await d2.compile(source, { themeID: 200, pad: 24 });
      const darkSvg = sanitizeSvg(await d2.render(darkCompile.diagram, darkCompile.renderOptions));
      fs.writeFileSync(darkOut, darkSvg, "utf8");

      manifest.d2[name] = {
        hash,
        source: `src/diagrams/d2/${file}`,
        light: `/generated/viz/d2/${name}.light.svg`,
        dark: `/generated/viz/d2/${name}.dark.svg`,
      };
      console.log(`[viz:build] d2 -> ${name} (.light.svg + .dark.svg)`);
    }
  } finally {
    if (typeof d2.dispose === "function") {
      await d2.dispose();
    }
  }
}

function buildInfra(manifest) {
  if (!fs.existsSync(INFRA_DIR)) return;
  const outDir = path.join(OUT_ROOT, "infra");
  fs.mkdirSync(outDir, { recursive: true });

  const files = fs
    .readdirSync(INFRA_DIR)
    .filter((f) => f.endsWith(".py"))
    .sort();
  if (files.length === 0) return;

  const pythonBin = path.join(ROOT, ".venv-viz", "bin", "python");
  const graphvizBin = path.join(ROOT, ".tools", "graphviz", "bin");
  const hasLocalPython = fs.existsSync(pythonBin);
  const hasLocalDot = fs.existsSync(path.join(graphvizBin, "dot"));

  for (const file of files) {
    const name = path.basename(file, ".py");
    assertSafeName(name);
    const srcPath = path.join(INFRA_DIR, file);
    const source = fs.readFileSync(srcPath, "utf8");
    const hash = sha256(source);
    const pngOut = path.join(outDir, `${name}.png`);

    if (!force && manifest.infra[name]?.hash === hash && fs.existsSync(pngOut)) {
      continue;
    }

    if (!hasLocalPython) {
      throw new Error(
        `Missing .venv-viz/bin/python for ${file}. Run: uv venv .venv-viz --python 3.12 && uv pip install --python .venv-viz/bin/python diagrams==0.25.1`,
      );
    }

    const baseOut = path.join(outDir, name);
    const cleanPath = hasLocalDot
      ? `${graphvizBin}:${process.env.PATH || ""}`
      : process.env.PATH || "";
    const res = spawnSync(pythonBin, [srcPath], {
      cwd: outDir,
      env: {
        PATH: cleanPath,
        HOME: process.env.HOME || "/tmp",
        CRYOGEN_VIZ_OUT: baseOut,
      },
      encoding: "utf8",
    });

    if (res.status !== 0) {
      throw new Error(`Mingrammer script ${file} failed:\n${res.stderr || res.stdout}`);
    }
    if (!fs.existsSync(pngOut)) {
      throw new Error(`Mingrammer script ${file} did not produce ${pngOut}`);
    }

    manifest.infra[name] = {
      hash,
      source: `src/diagrams/infra/${file}`,
      image: `/generated/viz/infra/${name}.png`,
    };
    console.log(`[viz:build] infra -> ${name}.png`);
  }
}

function buildLikeC4(manifest) {
  if (!fs.existsSync(LIKEC4_DIR)) return;
  fs.mkdirSync(LIKEC4_GEN_DIR, { recursive: true });
  const models = fs
    .readdirSync(LIKEC4_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const model of models) {
    assertSafeName(model);
    const modelDir = path.join(LIKEC4_DIR, model);
    const c4Files = fs
      .readdirSync(modelDir)
      .filter((f) => f.endsWith(".c4") || f.endsWith(".likec4") || f === "likec4.config.json")
      .sort();
    const combined = c4Files.map((f) => fs.readFileSync(path.join(modelDir, f), "utf8")).join("\n");
    const hash = sha256(combined);
    const outFile = path.join(LIKEC4_GEN_DIR, `${model}.ts`);

    if (!force && manifest.likec4[model]?.hash === hash && fs.existsSync(outFile)) {
      continue;
    }

    const val = spawnSync("pnpm", ["exec", "likec4", "validate", modelDir], {
      cwd: ROOT,
      encoding: "utf8",
    });
    if (val.status !== 0) {
      throw new Error(`LikeC4 validation failed for ${model}:\n${val.stderr || val.stdout}`);
    }

    const gen = spawnSync("pnpm", ["exec", "likec4", "gen", "model", "-o", outFile, modelDir], {
      cwd: ROOT,
      encoding: "utf8",
    });
    if (gen.status !== 0) {
      throw new Error(`LikeC4 gen model failed for ${model}:\n${gen.stderr || gen.stdout}`);
    }

    manifest.likec4[model] = {
      hash,
      sourceDir: `src/diagrams/likec4/${model}`,
      generatedModel: `src/generated/likec4/${model}.ts`,
    };
    console.log(`[viz:build] likec4 -> ${model}.ts`);
  }
}

async function main() {
  fs.mkdirSync(OUT_ROOT, { recursive: true });
  const manifest = loadManifest();
  await buildD2(manifest);
  buildInfra(manifest);
  buildLikeC4(manifest);
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log("[viz:build] Manifest updated.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
