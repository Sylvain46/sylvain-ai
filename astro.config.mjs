// @ts-check
import { defineConfig } from "astro/config";

// Adresse du site en ligne (sert aux liens canoniques, au plan du site et aux partages).
export default defineConfig({
  site: "https://sylvain-as.com",
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
});
