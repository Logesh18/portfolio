import puppeteer from "puppeteer";

async function test() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto("http://localhost:3000/experience", { waitUntil: "networkidle0" });
  const data = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll("a"))
      .filter(a => a.href.includes("techcedence") || a.href.includes("iresponsive") || a.href.includes("iamneo") || a.href.includes("github.com/Logesh18"))
      .map(a => ({ text: a.textContent.trim(), href: a.href }));
    const aboutHeaders = Array.from(document.querySelectorAll("span"))
      .filter(s => s.textContent && s.textContent.includes("About "))
      .map(s => s.textContent.trim());
    return { links, aboutHeaders };
  });
  console.log(JSON.stringify(data, null, 2));
  await browser.close();
}
test();
