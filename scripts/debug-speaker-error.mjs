import puppeteer from "puppeteer";

async function run() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 667 });

  page.on("console", (msg) => console.log("PAGE CONSOLE:", msg.type(), msg.text()));
  page.on("pageerror", (err) => console.error("PAGE UNCAUGHT ERROR:", err.message, err.stack));

  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });

  const guideBtn = await page.$('button[aria-label="Toggle Quest Guide HUD"]');
  await guideBtn.click();
  await new Promise((r) => setTimeout(r, 600));

  // Let's inspect the speaker button event listener or trigger click via evaluate
  const result = await page.evaluate(() => {
    const btn = document.querySelector('button[title="Enable SFX"], button[title="Mute SFX"]');
    if (!btn) return "Button not found in evaluate";
    try {
      console.log("Dispatching click on speaker button in evaluate...");
      btn.click();
      return "Clicked successfully in evaluate";
    } catch (err) {
      return "Error clicking in evaluate: " + err.message;
    }
  });

  console.log("Evaluate click result:", result);
  await new Promise((r) => setTimeout(r, 600));

  const afterState = await page.evaluate(() => {
    const btn = document.querySelector('button[aria-label*="audio sound effects"]');
    return {
      title: btn ? btn.getAttribute("title") : null,
    };
  });
  console.log("State after evaluate click:", afterState);

  await browser.close();
}

run();
