import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(),
    tailwindcss()],
  
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",  // forward /api calls to backend
        changeOrigin: true,
        credentials: true,
      },
    },
  },
});