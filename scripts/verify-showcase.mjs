import puppeteer from 'puppeteer';

const ARTIFACT_DIR = 'C:/Users/ASUS/.gemini/antigravity/brain/552fe1b1-5b6f-4d8d-ad1e-f7b2277af0bc';

async function verifyAll() {
  console.log('==> Starting Complete Visual Verification with Puppeteer...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const url = process.env.BASE_URL || 'http://localhost:3000';
  console.log(`==> Navigating to ${url}...`);
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

  // Ensure Light Mode first
  await page.evaluate(() => {
    localStorage.setItem('portfolio-theme', 'light');
    localStorage.setItem('logesh-portfolio-template', 'showcase');
  });
  await page.reload({ waitUntil: 'networkidle2' });

  // 1. Showcase Light Mode Hero
  console.log('==> Capturing Showcase in Light Mode...');
  await page.screenshot({
    path: `${ARTIFACT_DIR}/showcase-light-hero.png`,
  });
  console.log('  ✓ Saved showcase-light-hero.png');

  // Scroll down to timeline in light mode
  await page.evaluate(() => {
    const timeline = document.getElementById('showcase-experience');
    if (timeline) timeline.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({
    path: `${ARTIFACT_DIR}/showcase-light-timeline.png`,
  });
  console.log('  ✓ Saved showcase-light-timeline.png');

  // 2. Showcase Dark Mode
  console.log('==> Capturing Showcase in Dark Mode...');
  await page.evaluate(() => {
    localStorage.setItem('portfolio-theme', 'dark');
    window.scrollTo(0, 0);
  });
  await page.reload({ waitUntil: 'networkidle2' });
  await page.screenshot({
    path: `${ARTIFACT_DIR}/showcase-dark-hero.png`,
  });
  console.log('  ✓ Saved showcase-dark-hero.png');

  // 3. Test Gamified Arcade Quest in Light Mode
  console.log('==> Testing Gamified Arcade Quest in Light Mode...');
  await page.evaluate(() => {
    localStorage.setItem('portfolio-theme', 'light');
    localStorage.setItem('logesh-portfolio-template', 'gamified');
    window.scrollTo(0, 0);
  });
  await page.reload({ waitUntil: 'networkidle2' });
  await page.screenshot({
    path: `${ARTIFACT_DIR}/gamified-light-hero.png`,
  });
  console.log('  ✓ Saved gamified-light-hero.png');

  // Scroll down to IEEE Scroll cards in gamified
  await page.evaluate(() => {
    const scrolls = Array.from(document.querySelectorAll('h2')).find(h => h.textContent?.includes('Legendary Scrolls'));
    if (scrolls) scrolls.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({
    path: `${ARTIFACT_DIR}/gamified-light-scrolls.png`,
  });
  console.log('  ✓ Saved gamified-light-scrolls.png');

  // 4. Test Cyber IDE in Light Mode
  console.log('==> Testing Cyber IDE in Light Mode...');
  await page.evaluate(() => {
    localStorage.setItem('portfolio-theme', 'light');
    localStorage.setItem('logesh-portfolio-template', 'cyber');
    window.scrollTo(0, 0);
  });
  await page.reload({ waitUntil: 'networkidle2' });
  await page.screenshot({
    path: `${ARTIFACT_DIR}/cyber-light-ide.png`,
  });
  console.log('  ✓ Saved cyber-light-ide.png');

  // Restore default showcase template and dark theme in localStorage
  await page.evaluate(() => {
    localStorage.setItem('logesh-portfolio-template', 'showcase');
  });

  await browser.close();
  console.log('==> ALL VISUAL SCREENSHOTS CAPTURED SUCCESSFULLY!');
}

verifyAll().catch(err => {
  console.error('Verification failed:', err);
  process.exit(1);
});
