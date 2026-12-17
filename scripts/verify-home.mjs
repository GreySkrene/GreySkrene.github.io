import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const base = new URL('/', process.env.PORTFOLIO_URL || 'http://127.0.0.1:4322').href;
const output = '.artifacts/home-verification';
await mkdir(output, { recursive: true });
const report = { date: new Date().toISOString(), base, pages: [], errors: [] };
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const width of [320, 390, 768, 1440, 1920]) {
    const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 1000 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    page.on('requestfailed', r => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(r.url()); });
    expect((await page.goto(base, { waitUntil: 'networkidle' })).status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('h1')).toHaveText('One place.Many possibilities.');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    expect(await page.locator('img').evaluateAll(images => images.every(img => img.complete && img.naturalWidth > 0))).toBe(true);
    const violations = (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations;
    expect(violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) }))).toEqual([]);
    await page.screenshot({ path: `${output}/home-${width}.png`, fullPage: true });
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await page.locator('.button[href="#directory"]').click();
    await expect(page.locator('#directory-title')).toBeInViewport();
    await expect(page.locator('.site-card').first()).toHaveAttribute('href', '/portfolio/');
    await page.locator('.site-card').first().click();
    await expect(page).toHaveURL(new URL('/portfolio/', base).href);
    await expect(page.locator('body')).toHaveAttribute('data-theme', 'forma');
    await page.locator('.portfolio-bar > a').click();
    await expect(page.locator('#home-title')).toBeVisible();
    expect(errors).toEqual([]);
    report.pages.push({ width, pass: true });
    console.log(`Home ${width}px: passed`);
    await context.close();
  }
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(base);
  await expect(page.locator('.site-card')).toBeVisible();
  await page.goto(new URL('/404.html', base).href);
  await expect(page.locator('h1')).toContainText('That page');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({ path: `${output}/404-mobile.png` });
  report.noJavaScriptAnd404 = 'passed';
  await context.close();
  const auditContext = await browser.newContext();
  const auditPage = await auditContext.newPage();
  await auditPage.goto(new URL('/404.html', base).href);
  expect((await new AxeBuilder({ page: auditPage }).analyze()).violations.map(v => v.id)).toEqual([]);
  report.accessibility404 = 'passed';
  await auditContext.close();
} catch (e) { report.errors.push(e.stack); process.exitCode = 1; }
finally { await browser.close(); await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2)); }
console.log(JSON.stringify(report, null, 2));
