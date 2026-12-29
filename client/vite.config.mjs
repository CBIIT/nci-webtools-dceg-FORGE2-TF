import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The backend answers under api/ (see docker/httpd-forge2-tf.conf for production).
const apiProxy = {
  "/api": { target: "http://localhost:8000" },
};

export default defineConfig({
  // Relative asset paths: the app is served from a sub-path (/forge2-tf/).
  base: "./",
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 4 is written for the old Sass @import system; its deprecation notices are not ours to fix.
        quietDeps: true,
        silenceDeprecations: ["import"],
      },
    },
  },
  server: {
    port: 3000,
    proxy: apiProxy,
  },
  preview: {
    port: 3000,
    proxy: apiProxy,
  },
  build: {
    outDir: "build",
    // public/ already has an assets/ folder; keep the hashed bundles apart from it.
    assetsDir: "static",
  },
  test: {
    environment: "jsdom",
    globals: true,
    css: false,
  },
});
