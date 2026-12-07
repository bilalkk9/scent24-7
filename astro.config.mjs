// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Static output only: no server adapter is needed for Cloudflare Workers static assets.
export default defineConfig({
  site: "https://scent24-7.com",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [
    sitemap({
      // The 404 page must never appear in the sitemap.
      filter: (page) => !page.includes("/404"),
    }),
  ],
});
