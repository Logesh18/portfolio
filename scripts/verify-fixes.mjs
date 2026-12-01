import puppeteer from "puppeteer";

async function verify() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on("pageerror", (err) => console.error("PAGE ERROR:", err.message));

  console.log("==> 1. Testing Experience Page & Corporate Data");
  await page.goto("http://localhost:3000/experience", { waitUntil: "networkidle0" });

  const companyCards = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll("div.border-blue-500\\/20, div.border-emerald-500\\/20"));
    return cards.map(c => ({
      title: c.querySelector("span")?.textContent?.trim(),
      linkText: c.querySelector("a")?.textContent?.trim(),
      href: c.querySelector("a")?.href,
      textPreview: c.querySelector("p")?.textContent?.trim().slice(0, 80),
    }));
  });
  console.log("Found Company Cards on /experience:", JSON.stringify(companyCards, null, 2));

  console.log("==> 2. Testing Modal & Full Page Navigation");
  await page.goto("http://localhost:3000/projects", { waitUntil: "networkidle0" });

  // Click on Ursamin project card or popup trigger
  await page.evaluate(() => {
    const titles = Array.from(document.querySelectorAll("h3, a, span"));
    const ursamin = titles.find(t => t.textContent?.includes("Ursamin"));
    if (ursamin) ursamin.click();
  });
  await new Promise(r => setTimeout(r, 600));

  const modalOpen = await page.evaluate(() => !!document.querySelector('div[role="dialog"]'));
  console.log("Ursamin Modal Open:", modalOpen);

  if (modalOpen) {
    const fullPageBtn = await page.$('a[title="Open full page view"]');
    if (fullPageBtn) {
      console.log("Clicking Full Page link inside modal...");
      await Promise.all([
        page.waitForNavigation({ waitUntil: "networkidle0" }),
        fullPageBtn.click(),
      ]);
      console.log("Current URL after Full Page click:", page.url());
      const modalAfterNav = await page.evaluate(() => !!document.querySelector('div[role="dialog"]'));
      console.log("Modal Present after Nav:", modalAfterNav);
    }
  }

  console.log("==> 3. Testing Ursamin Page Container Width");
  await page.goto("http://localhost:3000/projects/ursamin", { waitUntil: "networkidle0" });
  const containerWidth = await page.evaluate(() => {
    const mainDiv = document.querySelector("#main-content > div");
    return {
      classes: mainDiv?.className,
      clientWidth: mainDiv?.clientWidth,
      windowWidth: window.innerWidth,
    };
  });
  console.log("Ursamin Container Width:", containerWidth);

  console.log("==> 4. Testing Quest HUD & Speaker Sound Toggle");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  const guideBtn = await page.$('button[aria-label="Toggle Quest Guide HUD"]');
  if (guideBtn) {
    await guideBtn.click();
    await new Promise(r => setTimeout(r, 500));

    // Find speaker button by title or aria-label
    const speakerStateBefore = await page.evaluate(() => {
      const btn = document.querySelector('button[aria-label*="audio sound effects"]');
      return btn ? { title: btn.getAttribute("title"), aria: btn.getAttribute("aria-label") } : null;
    });
    console.log("Speaker Button Before Click:", speakerStateBefore);

    const speakerBtn = await page.$('button[aria-label*="audio sound effects"]');
    if (speakerBtn) {
      await speakerBtn.click();
      await new Promise(r => setTimeout(r, 400));

      const speakerStateAfter = await page.evaluate(() => {
        const btn = document.querySelector('button[aria-label*="audio sound effects"]');
        const toast = document.querySelector('div.animate-in.fade-in');
        return {
          title: btn?.getAttribute("title"),
          aria: btn?.getAttribute("aria-label"),
          toast: toast?.textContent?.trim(),
        };
      });
      console.log("Speaker Button After Click:", speakerStateAfter);
    }
  }

  await browser.close();
  console.log("==> Verification Finished Successfully!");
}

verify().catch(console.error);
