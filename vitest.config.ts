import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: ["@get-bb/plugin-sdk/testing/vitest-global-setup"],
    include: ["**/*_test.{ts,tsx}"],
    exclude: ["node_modules/**", "dist/**"],
  },
});
