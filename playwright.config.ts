import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  use: {
    baseURL: "http://127.0.0.1:4329",
    headless: true,
  },
  webServer: {
    command: "pnpm exec astro preview --host 127.0.0.1 --port 4329 --ignore-lock",
    url: "http://127.0.0.1:4329",
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
