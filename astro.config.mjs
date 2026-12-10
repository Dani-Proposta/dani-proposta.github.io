
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://dani-proposta.github.io",

  i18n: {
    defaultLocale: "pt-br",
    locales: ["pt-br", "en"],

    routing: {
      prefixDefaultLocale: false,
    },
  },
});
