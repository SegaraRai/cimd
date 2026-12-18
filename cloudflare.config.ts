import { defineConfig } from "cf/config";

export default defineConfig(({ isPreview }) => ({
  worker: {
    name: "cimd",
    compatibilityDate: "2026-12-10",
    workersDev: false,
    previewUrls: false,
    domains: isPreview ? [] : ["cimd.roundtrip.dev"],
  },
}));
