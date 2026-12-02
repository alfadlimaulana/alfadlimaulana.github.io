import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      scope: "/admin/",
      manifest: {
        name: "Portfolio Admin",
        short_name: "Admin",
        description: "Manage portfolio projects and content",
        theme_color: "#09090b",
        background_color: "#09090b",
        display: "standalone",
        scope: "/admin/",
        start_url: "/admin",
        icons: [
          {
            src: "/icons/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icons/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/icons/maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        navigateFallback: "/index.html",
        navigateFallbackAllowlist: [/^\/admin/],
        runtimeCaching: [
          {
            // Keep Axios API calls Network-First so admin data stays fresh
            urlPattern: ({ url }) => url.pathname.startsWith("/api/"),
            handler: "NetworkFirst",
            options: {
              cacheName: "admin-api-cache",
              networkTimeoutSeconds: 5,
            },
          },
        ],
      },
    }),
  ],
  base: "/",
  server: {
    proxy: {
      "/api/chat": {
        // target: "http://localhost:8080", // Your backend
        target: "https://alfadli.profl.id",
        changeOrigin: true,
        secure: false,
      },
      "/api": {
        // target: "http://localhost:3000", // Your backend
        target: "https://alfadli.profl.id",
        changeOrigin: true,
        secure: false,
      },
      "/public": {
        // target: "http://localhost:59002", // Your backend
        target: "https://alfadli.profl.id",
        changeOrigin: true,
        secure: true,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
