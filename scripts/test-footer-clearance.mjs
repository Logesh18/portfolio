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

  console.log("Navigating to http://localhost:3000 ...");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });

  // Scroll to extreme bottom of the page (footer)
  console.log("Scrolling to extreme bottom...");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise((r) => setTimeout(r, 600));

  // Check bounding boxes of footer sub-bar vs floating options
  const metrics = await page.evaluate(() => {
    const footerText = document.querySelector('footer div.mt-8.border-t');
    const guidePill = document.querySelector('aside.fixed.bottom-5');
    const aiPill = document.querySelector('div.fixed.bottom-5.right-5');

    const fRect = footerText ? footerText.getBoundingClientRect() : null;
    const gRect = guidePill ? guidePill.getBoundingClientRect() : null;
    const aRect = aiPill ? aiPill.getBoundingClientRect() : null;

    return {
      windowHeight: window.innerHeight,
      footerBottom: fRect ? fRect.bottom : null,
      footerTop: fRect ? fRect.top : null,
      guidePillTop: gRect ? gRect.top : null,
      guidePillRight: gRect ? gRect.right : null,
      aiPillTop: aRect ? aRect.top : null,
      aiPillLeft: aRect ? aRect.left : null,
    };
  });

  console.log("Layout metrics at bottom scroll:", JSON.stringify(metrics, null, 2));

  // Screenshot footer with simplified floating pills
  await page.screenshot({ path: path.resolve("./screenshots/verified-footer-clearance.png"), fullPage: false });

  await browser.close();
  console.log("Verification complete! Total errors:", pageErrors.length);
}

run();
