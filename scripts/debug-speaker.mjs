import puppeteer from "puppeteer";
import path from "path";

async function run() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 667 });

  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });

  const guideBtn = await page.$('button[aria-label="Toggle Quest Guide HUD"]');
  console.log("Guide button found:", !!guideBtn);
  if (guideBtn) {
    await guideBtn.click();
    await new Promise((r) => setTimeout(r, 600));

    // Check if HUD is visible
    const isHudOpen = await page.evaluate(() => {
      const hud = document.querySelector('aside[aria-label="Interactive Navigation and Quest HUD"] > div');
      return !!hud;
    });
    console.log("Is HUD open in DOM:", isHudOpen);

    // Look for speaker button by ID or exact test
    const speakerBtn = await page.$('button[title="Enable SFX"], button[title="Mute SFX"]');
    console.log("Speaker button found:", !!speakerBtn);

    if (speakerBtn) {
      console.log("Clicking speaker button...");
      await speakerBtn.click();
      await new Promise((r) => setTimeout(r, 600));

      const afterClick = await page.evaluate(() => {
        const btn = document.querySelector('button[aria-label*="audio sound effects"]');
        const toast = document.querySelector('aside div.absolute.top-3');
        return {
          title: btn ? btn.getAttribute("title") : null,
          toast: toast ? toast.textContent.trim() : null,
        };
      });
      console.log("After click result:", afterClick);
    }

    await page.screenshot({ path: path.resolve("./screenshots/debug-speaker.png") });
  }

  await browser.close();
}

run();
