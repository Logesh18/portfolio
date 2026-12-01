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

  // Find a project popup trigger button
  const popupButtons = await page.$$('button::-p-text(Popup)');
  console.log(`Found ${popupButtons.length} Popup buttons`);
  
  if (popupButtons.length > 0) {
    console.log("Clicking first Popup button...");
    await popupButtons[0].click();
    await new Promise((r) => setTimeout(r, 600));

    // Verify modal is open
    const modalTitle = await page.$eval('#modal-project-title', (el) => el.textContent);
    console.log("Modal opened for:", modalTitle);

    // Take screenshot of opened modal
    await page.screenshot({ path: path.resolve("./screenshots/modal-before-copy.png"), fullPage: false });

    // Look for Copy Link button
    const copyBtn = await page.$('button::-p-text(Copy Link)');
    if (copyBtn) {
      console.log("Clicking 'Copy Link' button...");
      await copyBtn.click();
      await new Promise((r) => setTimeout(r, 400));

      // Check button text
      const btnText = await page.evaluate(() => {
        const btn = document.querySelector('button[title*="Copy link"]');
        return btn ? btn.textContent.trim() : null;
      });
      console.log("Copy button state after click:", btnText);

      // Check if toast banner exists
      const toastText = await page.evaluate(() => {
        const toast = document.querySelector('.font-mono.shadow-2xl');
        return toast ? toast.textContent.trim() : null;
      });
      console.log("Toast message displayed:", toastText);

      await page.screenshot({ path: path.resolve("./screenshots/modal-after-copy.png"), fullPage: false });
    } else {
      console.error("Could not find Copy Link button!");
    }
  }

  await browser.close();
  console.log("Test finished! Errors encountered:", pageErrors.length);
}

run();
