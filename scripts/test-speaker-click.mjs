import puppeteer from "puppeteer";

async function run() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 667 });

  page.on("console", (msg) => console.log("PAGE LOG:", msg.text()));
  page.on("pageerror", (err) => console.error("PAGE ERROR:", err.message));

  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });

  // Open HUD
  const guideBtn = await page.$('button[aria-label="Toggle Quest Guide HUD"]');
  await guideBtn.click();
  await new Promise((r) => setTimeout(r, 500));

  // Find all buttons inside the HUD header
  const buttonsInfo = await page.evaluate(() => {
    const header = document.querySelector('div.flex.items-center.justify-between.border-b');
    if (!header) return "Header not found";
    const btns = Array.from(header.querySelectorAll('button')).map((b) => ({
      title: b.getAttribute('title'),
      ariaLabel: b.getAttribute('aria-label'),
      html: b.innerHTML,
    }));
    return btns;
  });

  console.log("Header buttons:", JSON.stringify(buttonsInfo, null, 2));

  // Click the speaker button
  const speaker = await page.$('button[aria-label*="audio sound effects"]');
  if (speaker) {
    console.log("Clicking speaker button directly...");
    await speaker.click();
    await new Promise((r) => setTimeout(r, 400));

    const stateAfter = await page.evaluate(() => {
      const btn = document.querySelector('button[aria-label*="audio sound effects"]');
      const toast = document.querySelector('div.absolute.top-3');
      return {
        title: btn ? btn.getAttribute('title') : null,
        ariaLabel: btn ? btn.getAttribute('aria-label') : null,
        toastText: toast ? toast.textContent.trim() : null,
      };
    });

    console.log("State after click:", JSON.stringify(stateAfter, null, 2));
  } else {
    console.log("Speaker button not found!");
  }

  await browser.close();
}

run();
