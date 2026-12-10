import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [react(), cloudflare()],
  // The phonon-tts worker uses dynamic imports (its wasm chunks), so the
  // worker bundle must be ES modules, not Vite's iife default.
  worker: {
    format: "es",
  },
});
