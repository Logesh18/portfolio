import puppeteer from "puppeteer";
import path from "path";

async function run() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  let pageErrors = [];
  page.on("pageerror", (err) => {
    console.error("PAGE ERROR:", err.message);
    pageErrors.push(err.message);
  });

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      console.error("CONSOLE ERROR:", msg.text());
    }
  });

  console.log("Navigating to http://localhost:3000 ...");
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });

  // 1. Check structural skeleton shimmer elements
  const skeletonBoxes = await page.$$('.skeleton-shimmer');
  console.log(`Found ${skeletonBoxes.length} structural skeleton shimmer boxes on initial load.`);

  // Wait for hydration
  await new Promise((r) => setTimeout(r, 800));

  // 2. Test floating Guide Next button
  const guideNextBtn = await page.$('button::-p-text(Guide Next)');
  if (guideNextBtn) {
    console.log("Clicking 'Guide Next' (Step 1 -> Tech Matrix)...");
    await guideNextBtn.click();
    await new Promise((r) => setTimeout(r, 600));
    const highlighted1 = await page.$eval('.section-highlight-active', (el) => el.id).catch(() => null);
    console.log("Active spotlighted section after 1st click:", highlighted1);

    console.log("Clicking 'Guide Next' (Step 2 -> Projects)...");
    await guideNextBtn.click();
    await new Promise((r) => setTimeout(r, 600));
    const highlighted2 = await page.$eval('.section-highlight-active', (el) => el.id).catch(() => null);
    console.log("Active spotlighted section after 2nd click:", highlighted2);
  }

  // 3. Open Quest Guide HUD
  console.log("Opening Quest Guide HUD...");
  const questBtn = await page.$('button::-p-text(Quest Guide)');
  if (questBtn) {
    await questBtn.click();
    await new Promise((r) => setTimeout(r, 500));

    let radarLabel = await page.$eval('#radar-section-label', (el) => el.textContent.trim()).catch(() => "unknown");
    console.log("Guided Section Radar reads:", radarLabel);

    // Click Next Section inside HUD
    const hudNextBtn = await page.$('button::-p-text(Next Section)');
    if (hudNextBtn) {
      console.log("Clicking 'Next Section' inside HUD...");
      await hudNextBtn.click();
      await new Promise((r) => setTimeout(r, 600));

      radarLabel = await page.$eval('#radar-section-label', (el) => el.textContent.trim()).catch(() => "unknown");
      console.log("Guided Section Radar after Next Section click:", radarLabel);
      const highlighted = await page.$eval('.section-highlight-active', (el) => el.id).catch(() => null);
      console.log("Active spotlighted section:", highlighted);
    }

    // Click Prev Section inside HUD
    const hudPrevBtn = await page.$('button::-p-text(Prev Section)');
    if (hudPrevBtn) {
      console.log("Clicking 'Prev Section' inside HUD...");
      await hudPrevBtn.click();
      await new Promise((r) => setTimeout(r, 600));

      radarLabel = await page.$eval('#radar-section-label', (el) => el.textContent.trim()).catch(() => "unknown");
      console.log("Guided Section Radar after Prev Section click:", radarLabel);
      const highlighted = await page.$eval('.section-highlight-active', (el) => el.id).catch(() => null);
      console.log("Active spotlighted section:", highlighted);
    }

    await page.screenshot({ path: path.resolve("./screenshots/verified-guide-hud-active.png"), fullPage: false });
  }

  await browser.close();
  console.log("Verification complete! Total page errors:", pageErrors.length);
}

run();
