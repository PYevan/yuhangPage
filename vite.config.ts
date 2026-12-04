import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Served from https://pyevan.github.io/yuhangPage/
export default defineConfig({
  base: "/yuhangPage/",
  plugins: [react(), tailwindcss()],
});
