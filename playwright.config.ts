import { defineConfig } from "@playwright/test";

const url = "http://127.0.0.1:4173";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;

export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  use: {
    baseURL: url,
    browserName: "chromium",
    launchOptions: executablePath ? { executablePath } : {},
  },
  webServer: {
    command: "npm run preview -w frontend",
    url,
    reuseExistingServer: false,
    gracefulShutdown: { signal: "SIGTERM", timeout: 5000 },
  },
});
