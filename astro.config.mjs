import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  site: process.env.SITE_URL || "https://rishet.vercel.app",
  vite: {
    build: {
      // Give font assets stable, predictable names so preload hrefs are reliable.
      rollupOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            const name = assetInfo.name || "";
            if (name.endsWith(".woff2")) {
              // Strip the hash for font files so preload links are stable.
              const basename = name.replace(/\.[a-z0-9]{8}\.woff2$/, ".woff2").replace(/\.woff2$/, ".woff2");
              return `_astro/${basename}`;
            }
            return "_astro/[name].[hash][extname]";
          },
        },
      },
    },
  },
});
