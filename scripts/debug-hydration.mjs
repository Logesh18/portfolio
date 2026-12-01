import puppeteer from "puppeteer";

async function debug() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  page.on("console", (msg) => {
    console.log(`[BROWSER ${msg.type()}]:`, msg.text());
  });
  page.on("pageerror", (err) => {
    console.error("[PAGE ERROR]:", err.message, err.stack);
  });

  await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle0" });
  await browser.close();
}

debug();
