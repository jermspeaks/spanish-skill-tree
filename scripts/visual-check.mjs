// Quick visual check of the star map + lesson page on local dev.
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});

await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.screenshot({ path: "shots/map.png" });

// click the available / in-progress node (map state depends on progress)
const node = page
  .locator("g.node--available, g.node--in_progress")
  .first();
await node.locator("rect").first().click({ force: true });
await page.waitForTimeout(800);
const lessonShown = await page.locator("article.lesson").count();
console.log("node click → lesson page:", lessonShown === 1 ? "yes" : "no");
if (lessonShown === 0) {
  // fall back to direct hash navigation for the screenshot
  await page.goto("http://localhost:5173/#/lesson/pronunciation-stress", {
    waitUntil: "networkidle",
  });
  await page.waitForTimeout(500);
}
await page.screenshot({ path: "shots/lesson.png", fullPage: true });

console.log("console errors:", errors.length ? errors : "none");
await browser.close();
