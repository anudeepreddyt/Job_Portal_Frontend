import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/users": { target: "http://localhost:8080", changeOrigin: true },
      "/job": { target: "http://localhost:8080", changeOrigin: true },
      "/application": { target: "http://localhost:8080", changeOrigin: true },
      "/ai": { target: "http://localhost:8080", changeOrigin: true }
    }
  }
});
