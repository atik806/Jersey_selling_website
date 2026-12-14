import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3107);

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // One local production server serves every worker, so keep load moderate.
  workers: process.env.CI ? 2 : 4,
  expect: { timeout: 15_000 },
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, grep: /@mobile/ },
  ],
});
