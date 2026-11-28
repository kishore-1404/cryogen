import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";

export default defineConfig({
  site: process.env.CRYOGEN_SITE_URL || "https://blog.cryogen.dpdns.org",
  output: "static",
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  integrations: [
    expressiveCode({
      themes: ["github-light", "github-dark"],
      themeCssSelector: (theme) => (theme.type === "dark" ? ".dark" : ":root:not(.dark)"),
      styleOverrides: {
        borderRadius: "0.5rem",
        codeFontFamily: "var(--font-mono)",
        uiFontFamily: "var(--font-sans)",
      },
    }),
    mdx(),
    react(),
    sitemap({
      filter: (page) => !page.includes("/design-system"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
