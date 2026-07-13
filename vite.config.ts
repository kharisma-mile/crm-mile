import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  // Relative base so it works at any GitHub Pages sub-path
  // (e.g. https://kharisma-mile.github.io/crm-mile/). No client-side router,
  // so relative asset paths are sufficient.
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: { port: 5178, open: false },
});
