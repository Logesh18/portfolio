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
      console.log(`Testing ${tmpl} on ${vp.name} (${vp.width}x${vp.height})...`);
      await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });

      // Switch template via localStorage or UI
      await page.evaluate((t) => {
        localStorage.setItem("logesh-portfolio-template", t);
        window.dispatchEvent(new Event("storage"));
      }, tmpl);

      await page.reload({ waitUntil: "networkidle0" });
      await new Promise((r) => setTimeout(r, 600));

      // Check horizontal overflow
      const overflowInfo = await page.evaluate(() => {
        const docWidth = document.documentElement.scrollWidth;
        const winWidth = window.innerWidth;
        const hasOverflow = docWidth > winWidth;

        // Find elements wider than window
        const overflowingElements = [];
        const allElements = document.querySelectorAll('*');
        allElements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.right > winWidth + 2) {
            overflowingElements.push({
              tag: el.tagName,
              id: el.id,
              className: el.className.toString().slice(0, 80),
              right: rect.right,
              width: rect.width,
            });
          }
        });

        return {
          hasOverflow,
          docWidth,
          winWidth,
          diff: docWidth - winWidth,
          overflowCount: overflowingElements.length,
          sampleOverflows: overflowingElements.slice(0, 5),
        };
      });

      console.log(`[${vp.name} - ${tmpl}] Overflow: ${overflowInfo.hasOverflow ? `YES (+${overflowInfo.diff}px)` : "NO"}`);
      if (overflowInfo.hasOverflow) {
        console.log(`  Sample overflowing elements:`, JSON.stringify(overflowInfo.sampleOverflows, null, 2));
      }

      await page.screenshot({
        path: path.resolve(`./screenshots/resp-${vp.name}-${tmpl}.png`),
        fullPage: false,
      });
    }

    await page.close();
  }

  await browser.close();
  console.log("Responsive inspection complete!");
}

run();
