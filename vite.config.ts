import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    proxy: {
      "/api/chat": {
        target: "http://localhost:8080", // Your backend
        // target: "https://alfadli.profl.id",
        changeOrigin: true,
        secure: false,
      },
      "/api": {
        target: "http://localhost:3000", // Your backend
        // target: "https://alfadli.profl.id",
        changeOrigin: true,
        secure: false,
      },
      "/public": {
        target: "http://localhost:59002", // Your backend
        // target: "https://alfadli.profl.id",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/public/, ""),
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
