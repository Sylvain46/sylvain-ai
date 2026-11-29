// @ts-check
import { defineConfig } from "astro/config";

// `site` sera remplacé par le vrai nom de domaine au moment de la mise en ligne.
export default defineConfig({
  site: "https://sylvain-ai.pages.dev",
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
});
