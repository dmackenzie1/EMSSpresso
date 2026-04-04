import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const baseUrl = process.env.SCREENSHOT_URL || 'http://127.0.0.1:5173';
const outputDir = process.env.SCREENSHOT_DIR || 'screenshots';
const fullPage = process.env.SCREENSHOT_FULL_PAGE !== 'false';
const pathSuffix = process.env.SCREENSHOT_PATH || '/';
const delayMs = Number(process.env.SCREENSHOT_DELAY_MS || 1000);

const now = new Date().toISOString().replace(/[:.]/g, '-');
const safeName = pathSuffix === '/' ? 'home' : pathSuffix.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
const filename = `screenshot-${safeName || 'page'}-${now}.png`;
const destinationDir = path.resolve(process.cwd(), outputDir);
const outputPath = path.join(destinationDir, filename);

await mkdir(destinationDir, { recursive: true });

const browser = await chromium.launch();

try {
  const page = await browser.newPage({ viewport: { width: 1728, height: 1117 } });
  const targetUrl = new URL(pathSuffix, baseUrl).toString();

  await page.goto(targetUrl, { waitUntil: 'networkidle' });

  if (delayMs > 0) {
    await page.waitForTimeout(delayMs);
  }

  await page.screenshot({ path: outputPath, fullPage });
  console.log(`Saved screenshot to ${outputPath}`);
} finally {
  await browser.close();
}
