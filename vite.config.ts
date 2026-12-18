import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    tasks: {
      dev: { command: "astro dev", cache: false },
      build: { command: "astro build", cache: false },
      deploy: { command: "cf deploy dist", dependsOn: ["build"], cache: false },
    },
  },
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    astro: true,
  },
  lint: {
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
