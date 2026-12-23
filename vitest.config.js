import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/**/*.test.js"],
    coverage: {
      provider: "v8",
      include: ["**/*.{js,mjs}"],
      exclude: [".*/**", "dist/**", "prototype/**", "test/**", "*.config.js"],
      reporter: ["text", "lcov"],
    },
  },
});
