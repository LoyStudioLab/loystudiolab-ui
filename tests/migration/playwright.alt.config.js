import { defineConfig, devices } from "@playwright/test"

// Before/after screenshots of the alt site (Website/alt-v2) for the phase 2 migration.
// Run from the library root: npx playwright test -c tests/migration/playwright.alt.config.js
export default defineConfig({
  testDir: ".",
  testMatch: "alt-site.spec.js",
  workers: 2,
  reporter: [["list"]],
  snapshotPathTemplate: "{testDir}/__alt__/{arg}{ext}",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0, threshold: 0.1, animations: "disabled" } },
  use: { baseURL: "http://127.0.0.1:5191", ...devices["Desktop Chrome"], reducedMotion: "reduce" },
  webServer: {
    command: "npx vite --port 5191 --strictPort --host 127.0.0.1",
    cwd: "../../../Website/alt-v2",
    url: "http://127.0.0.1:5191",
    reuseExistingServer: true,
    timeout: 90000,
  },
})
