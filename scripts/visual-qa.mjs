import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "@playwright/test";

const PORT = 4330;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.join(process.cwd(), "test-results/visual-qa");
fs.mkdirSync(OUT_DIR, { recursive: true });

const ROUTES = [
  { name: "home", path: "/" },
  { name: "articles", path: "/articles" },
  {
    name: "distributed-locks",
    path: "/articles/why-distributed-locks-alone-cannot-guarantee-correctness",
  },
  { name: "lab", path: "/lab" },
  { name: "design-system", path: "/design-system" },
];

const VIEWPORTS = [360, 390, 768, 1024, 1440, 1920];
const THEMES = ["light", "dark"];

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

const server = spawn(
  "pnpm",
  ["exec", "astro", "preview", "--host", "127.0.0.1", "--port", String(PORT), "--ignore-lock"],
  {
    stdio: "ignore",
  },
);

const failures = [];

try {
  await waitForServer(BASE_URL);
  const browser = await chromium.launch();

  for (const theme of THEMES) {
    for (const width of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: theme,
      });
      const page = await context.newPage();

      await page.addInitScript((t) => {
        localStorage.setItem("cryogen-theme", t);
      }, theme);

      for (const route of ROUTES) {
        await page.goto(`${BASE_URL}${route.path}`, { waitUntil: "networkidle" });
        await page.waitForTimeout(150);

        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));

        if (metrics.scrollWidth > metrics.clientWidth) {
          failures.push(
            `Overflow on ${route.path} (${theme}, ${width}px): scrollWidth=${metrics.scrollWidth} > clientWidth=${metrics.clientWidth}`,
          );
        }

        // Run axe-core on representative mobile & desktop widths
        if (width === 390 || width === 1440) {
          const axe = await new AxeBuilder({ page }).analyze();
          const serious = axe.violations.filter(
            (v) => v.impact === "critical" || v.impact === "serious",
          );
          if (serious.length > 0) {
            failures.push(
              `Axe violations on ${route.path} (${theme}, ${width}px): ${serious.map((v) => `${v.id}(${v.nodes.length})`).join(", ")}`,
            );
          }
        }

        // Capture representative screenshots at 390px and 1440px
        if (width === 390 || width === 1440) {
          await page.screenshot({
            path: path.join(OUT_DIR, `${route.name}-${theme}-${width}.png`),
            fullPage: false,
          });
        }
      }

      await context.close();
    }
  }

  await browser.close();
} finally {
  server.kill("SIGTERM");
}

if (failures.length > 0) {
  console.error(`Visual QA failed:\n${failures.join("\n")}`);
  process.exit(1);
}

console.log(
  `Visual QA passed across ${ROUTES.length} routes x ${VIEWPORTS.length} viewports x ${THEMES.length} themes. Screenshots saved to test-results/visual-qa/`,
);
