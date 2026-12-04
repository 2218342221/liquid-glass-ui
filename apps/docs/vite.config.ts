import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const fromRoot = (rel: string) => new URL(rel, import.meta.url).pathname;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@liquid-glass/react": fromRoot("../../packages/react/src/index.ts"),
      "@liquid-glass/tokens/styles.css": fromRoot("../../packages/tokens/src/styles.css"),
      "@liquid-glass/tokens": fromRoot("../../packages/tokens/src/index.ts"),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
