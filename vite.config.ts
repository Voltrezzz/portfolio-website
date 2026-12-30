import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { profile } from "./src/data/profile.ts";
import { projects } from "./src/data/projects.ts";

const url =
  process.env.SITE_URL || "https://voltrezzz.github.io/portfolio-websute/";
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    tailwind(),
    {
      name: "portfolio-metadata",
      transformIndexHtml(html) {
        const person = {
          "@type": "Person",
          name: profile.name,
          url,
          sameAs: [profile.github, profile.linkedin],
        };
        const graph = [
          person,
          ...projects.map((p) => ({
            "@type": "SoftwareSourceCode",
            name: p.title,
            codeRepository: p.repo,
            description: p.summary,
            author: person,
          })),
        ];
        return html
          .replaceAll("SITE_URL", url)
          .replace(
            "</head>",
            `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script></head>`,
          );
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>`,
        });
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`,
        });
      },
    },
  ],
});
