// Visual check: desktop + mobile views of map, lesson, dictionary, review.
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome" });

const errors = [];

async function shoot(width, height, tag) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("favicon")) errors.push(`${tag}: ${m.text()}`);
  });
  await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `shots/${tag}-map.png` });

  await page.goto("http://localhost:5173/#/review", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `shots/${tag}-review.png` });

  await page.goto("http://localhost:5173/#/dictionary", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `shots/${tag}-dictionary.png` });
  await page.close();
}

await shoot(1280, 800, "desktop");
await shoot(390, 844, "mobile");

console.log("console errors:", errors.length ? errors : "none");
await browser.close();
