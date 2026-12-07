// Regenerates assets/cv.pdf and assets/og-image.png from the HTML sources in this folder.
// Usage (needs Playwright with Chromium): node src/build.js
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const here = __dirname;
  const out = path.join(here, "..", "assets");
  const browser = await chromium.launch();

  const cv = await browser.newPage();
  await cv.goto("file://" + path.join(here, "cv.html"), { waitUntil: "networkidle" });
  await cv.pdf({ path: path.join(out, "cv.pdf"), format: "A4", preferCSSPageSize: true, printBackground: true });

  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.goto("file://" + path.join(here, "og-image.html"), { waitUntil: "networkidle" });
  await og.screenshot({ path: path.join(out, "og-image.png") });

  await browser.close();
  console.log("Built assets/cv.pdf and assets/og-image.png");
})();
