const { chromium } = require('playwright');
const path = require('path');

(async () => {
  // Usa o Chromium do Playwright se estiver instalado; senão, o Google Chrome do Mac
  let browser;
  try { browser = await chromium.launch(); }
  catch { browser = await chromium.launch({ channel: 'chrome' }); }
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  const htmlPath = path.join(__dirname, 'carrossel.html');
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle', timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  const slides = await page.$$('.slide');
  for (let i = 0; i < slides.length; i++) {
    const num = String(i + 1).padStart(2, '0');
    const outPath = path.join(__dirname, 'instagram', `slide-${num}.png`);
    await slides[i].screenshot({ path: outPath });
    console.log('salvo:', outPath);
  }

  await browser.close();
})();
