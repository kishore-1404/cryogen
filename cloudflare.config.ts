import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "cryogen",
    compatibilityDate: "2026-11-28",
    assets: {
      notFoundHandling: "404-page",
    },
    domains: ["blog.cryogen.dpdns.org"],
  },
});
