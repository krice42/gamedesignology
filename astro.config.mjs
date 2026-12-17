import { defineConfig } from "astro/config";
import image from "@astrojs/image";

// https://astro.build/config
// Static build: every page is generated at build time into dist/,
// which Netlify serves directly (see netlify.toml).
export default defineConfig({
  integrations: [
    image({
      serviceEntryPoint: "@astrojs/image/sharp",
      // The image cache crashes the build on Windows ("Invalid URL") because
      // @astrojs/image joins its cache URL with backslashes. The cache only
      // speeds up repeat builds, so it's off to keep local builds working.
      cacheDir: false,
    }),
  ],
});
