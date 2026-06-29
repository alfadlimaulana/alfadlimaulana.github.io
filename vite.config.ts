import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    proxy: {
      "/api": {
        target: "http://10.0.0.1:59000", // Your backend
        changeOrigin: true,
        secure: false,
      },
      "/public": {
        target: "http://10.0.0.1:59000", // Your backend
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
