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
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await page.screenshot({ path: path.resolve("./screenshots/verified-home-desktop.png"), fullPage: false });

  // Scroll down to 800px to test the floating buttons
  console.log("Scrolling down 800px...");
  await page.evaluate(() => window.scrollTo(0, 800));
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.resolve("./screenshots/verified-scrolled-deck.png"), fullPage: false });

  // Click Guide Next to verify highlight
  const guideNextBtn = await page.$('button::-p-text(Guide Next)');
  if (guideNextBtn) {
    console.log("Clicking Guide Next...");
    await guideNextBtn.click();
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.resolve("./screenshots/verified-guide-highlight.png"), fullPage: false });
  }

  await browser.close();
  console.log("Verification finished! Errors encountered:", pageErrors.length);
}

run();
