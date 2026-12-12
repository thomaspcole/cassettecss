import { defineConfig } from "vite";
import { resolve } from "node:path";

const here = import.meta.dirname;

export default defineConfig({
  root: resolve(here, "src"),
  build: {
    outDir: resolve(here, "dist"),
    emptyOutDir: true,
    lib: {
      entry: resolve(here, "src/js/cassettecss.js"),
      name: "CassetteCSS",
      fileName: (format) => `cassettecss.${format}.js`,
      cssFileName: "cassettecss",
      formats: ["umd", "es"],
    },
    rolldownOptions: {
      output: { exports: "named" },
    },
  },
});
