import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@liquid-glass/tokens": new URL("../tokens/src/index.ts", import.meta.url).pathname,
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
  },
});
