import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,           // makes `test` and `expect` available globally
    environment: "jsdom",    // provides document, window, DOM for React tests
    setupFiles: "./src/setupTests.js"
  }
});
