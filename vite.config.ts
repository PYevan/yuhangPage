import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Served from https://yuhang.me (GitHub Pages, custom domain set by public/CNAME)
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
});
