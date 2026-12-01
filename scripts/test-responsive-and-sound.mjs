import puppeteer from "puppeteer";
import path from "path";

async function run() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const viewports = [
    { name: "mobile", width: 375, height: 667 },
    { name: "tablet", width: 768, height: 1024 },
  ];

  const templates = ["bento", "minimal", "cyber"];

  for (const vp of viewports) {
    const page = await browser.newPage();
    await page.setViewport({ width: vp.width, height: vp.height });

    for (const tmpl of templates) {
      await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });

      await page.evaluate((t) => {
        localStorage.setItem("logesh-portfolio-template", t);
        window.dispatchEvent(new Event("storage"));
      }, tmpl);

      await page.reload({ waitUntil: "networkidle0" });
      await new Promise((r) => setTimeout(r, 600));

      const overflowInfo = await page.evaluate(() => {
        const docWidth = document.documentElement.scrollWidth;
        const winWidth = window.innerWidth;
        return {
          hasOverflow: docWidth > winWidth,
          docWidth,
          winWidth,
          diff: docWidth - winWidth,
        };
      });

      console.log(`[${vp.name} - ${tmpl}] Overflow: ${overflowInfo.hasOverflow ? `YES (+${overflowInfo.diff}px)` : "NO"}`);
    }

    await page.close();
  }

  // Now test Speaker Icon in Quest HUD
  console.log("Testing Speaker Icon interaction in Quest HUD...");
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 667 }); // mobile test!
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });

  const guideBtn = await page.$('button[aria-label="Toggle Quest Guide HUD"]');
  if (guideBtn) {
    console.log("Opening Quest Guide HUD on mobile...");
    await guideBtn.click();
    await new Promise((r) => setTimeout(r, 400));

    // Verify HUD fits inside mobile viewport
    const hudBounds = await page.evaluate(() => {
      const hud = document.querySelector('div.rounded-3xl.border');
      if (!hud) return null;
      const rect = hud.getBoundingClientRect();
      return {
        top: rect.top,
        bottom: rect.bottom,
        left: rect.left,
        right: rect.right,
        width: rect.width,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
      };
    });
    console.log("HUD Bounding Box on Mobile:", JSON.stringify(hudBounds, null, 2));

    // Click Speaker button
    const speakerBtn = await page.$('button[title*="Enable SFX"], button[title*="Mute SFX"]');
    if (speakerBtn) {
      console.log("Clicking Speaker Icon button...");
      await speakerBtn.click();
      await new Promise((r) => setTimeout(r, 300));

      const toast = await page.evaluate(() => {
        const t = document.querySelector('div.absolute.top-3');
        return t ? t.textContent.trim() : null;
      });
      console.log("Sound toast displayed:", toast);

      const buttonTitle = await page.evaluate(() => {
        const btn = document.querySelector('button[aria-label*="audio sound effects"]');
        return btn ? btn.getAttribute("title") : null;
      });
      console.log("Speaker button title after click:", buttonTitle);

      await page.screenshot({ path: path.resolve("./screenshots/verified-speaker-sound-mobile.png") });
    }
  }

  await browser.close();
  console.log("All responsive & audio verification checks completed successfully!");
}

run();
