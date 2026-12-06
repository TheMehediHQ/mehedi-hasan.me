// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import icon from "astro-icon";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://mehedi-hasan.me",

  redirects: {
    "/inspiration": "/quotes",
    "/bn": "/",
    "/bn/ask": "/ask",
    "/bn/blog": "/blog",
    "/bn/certificates": "/certificates",
    "/bn/quotes": "/quotes",
    "/bn/media": "/media",
    "/bn/inspiration": "/quotes",
  },

  alias: {
    "@": "./src",
  },

  adapter: vercel(),
  integrations: [
    mdx(),
    sitemap(),
    icon({
      include: {
        lucide: ["*"],
        "fa6-brands": ["*"],
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
