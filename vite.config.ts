import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000", // Your backend
        changeOrigin: true,
        secure: false,
      },
      "/public": {
        target: "http://localhost:3000", // Your backend
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
