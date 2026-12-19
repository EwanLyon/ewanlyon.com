import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import markdoc from "@astrojs/markdoc";
import keystatic from "@keystatic/astro";
import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
    integrations: [
        react(),
        sitemap({
            filter: (page) => page !== "https://ewanlyon.com/riv",
        }),
        mdx(),
        markdoc(),
        ...(process.env.SKIP_KEYSTATIC ? [] : [keystatic()]),
    ],

    site: "https://ewanlyon.com/",
    output: "server",
    adapter: cloudflare(),
});