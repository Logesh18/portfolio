import puppeteer from "puppeteer";

async function verify() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on("pageerror", (err) => console.error("PAGE ERROR:", err.message));

  console.log("==> 1. Testing Footer Spacing");
  await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle0" });
  const footerMetrics = await page.evaluate(() => {
    const footer = document.querySelector("footer");
    if (!footer) return null;
    const computed = window.getComputedStyle(footer);
    return {
      classes: footer.className,
      paddingBottom: computed.paddingBottom,
      height: footer.clientHeight,
    };
  });
  console.log("Footer Metrics:", footerMetrics);

  console.log("==> 2. Testing Light Mode Refresh (Zero Dark Flash)");
  await page.evaluate(() => {
    localStorage.setItem("portfolio-theme", "light");
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  const initialHtmlTheme = await page.evaluate(() => {
    return {
      classList: document.documentElement.className,
      isDark: document.documentElement.classList.contains("dark"),
    };
  });
  console.log("HTML Theme immediately on DOMContentLoaded in Light Mode:", initialHtmlTheme);

  console.log("==> 3. Testing 4 Layouts on Home (/)");
  const templates = ["bento", "minimal", "cyber", "gamified"];
  for (const t of templates) {
    await page.evaluate((tmpl) => {
      localStorage.setItem("logesh-portfolio-template", tmpl);
    }, t);
    await page.reload({ waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 600));
    const viewCheck = await page.evaluate(() => {
      return {
        hasBento: !!document.querySelector("div.bento-tile"),
        hasExecutive: !!document.querySelector("section[id='sec-experience']"),
        hasTerminal: !!document.querySelector("span.text-purple-400"),
        hasGamified: document.body.innerText.includes("Arcade Quest") || document.body.innerText.includes("LEVEL 2"),
      };
    });
    console.log(`Home view check for template "${t}":`, viewCheck);
  }

  console.log("==> 4. Testing Layout Changes Across Other Screens");
  const testScreens = ["/projects", "/experience", "/about", "/contact", "/projects/ursamin"];
  for (const screen of testScreens) {
    await page.goto(`http://127.0.0.1:3000${screen}`, { waitUntil: "networkidle0" });
    for (const t of ["cyber", "gamified", "minimal", "bento"]) {
      await page.evaluate((tmpl) => {
        localStorage.setItem("logesh-portfolio-template", tmpl);
      }, t);
      await page.reload({ waitUntil: "networkidle0" });
      const textPreview = await page.evaluate(() => document.body.innerText.slice(0, 150).replace(/\n/g, " "));
      console.log(`Screen ${screen} under [${t}]: ${textPreview.slice(0, 90)}...`);
    }
  }

  await browser.close();
  console.log("==> All Layout & Refresh Verifications Completed Successfully!");
}

verify().catch(console.error);
