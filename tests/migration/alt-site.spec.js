import { test, expect } from "@playwright/test"

const FONT_CSS_HOST = "https://fonts.googleapis.com/**"
const nm = new URL("../../node_modules/", import.meta.url).pathname
const face = (family, pkg, weight) =>
  `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};font-display:block;src:url(http://127.0.0.1:5191/@fs${nm}@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff2) format("woff2");}`
const CSS = [...[500, 600, 700].map((w) => face("Jost", "jost", w)), ...[400, 500, 600, 700].map((w) => face("Archivo", "archivo", w))].join("\n")

const PAGES = { home: "/", "case-osf-hub": "/work/osf-hub", "case-snapticket": "/work/snapticket", "not-found": "/no-such-page" }

for (const [name, path] of Object.entries(PAGES)) {
  for (const width of [375, 768, 1280]) {
    test(`${name} at ${width}`, async ({ page }) => {
      await page.route(FONT_CSS_HOST, (r) => r.fulfill({ status: 200, contentType: "text/css", body: CSS }))
      await page.route("https://fonts.gstatic.com/**", (r) => r.abort())
      await page.setViewportSize({ width, height: 900 })
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(400)
      await expect(page).toHaveScreenshot(`${name}-${width}.png`, { fullPage: true })
    })
  }
}
