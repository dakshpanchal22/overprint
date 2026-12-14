import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const BASE = process.argv[2] || 'http://localhost:4173/';
const OUT = process.argv[3] || '/downloads/shots';
mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--disable-dev-shm-usage', '--hide-scrollbars'],
});

const problems = [];

async function newPage(w, h, mobile) {
  const p = await browser.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  p.on('pageerror', (e) => problems.push(`pageerror ${w}px: ${e.message}`));
  p.on('console', (m) => {
    if (m.type() === 'error') problems.push(`console ${w}px: ${m.text().slice(0, 200)}`);
  });
  return p;
}

async function settle(p, ms = 3200) {
  await new Promise((r) => setTimeout(r, ms));
}

async function shot(p, name, full = false) {
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
}

const report = {};

/* ---------- desktop ---------- */
{
  const p = await newPage(1440, 900, false);
  await p.goto(BASE, { waitUntil: 'networkidle2' });
  await settle(p, 4200);
  await shot(p, 'desktop-home-hero');
  const deg0 = await p.$eval('#hero-deg', (el) => el.textContent).catch(() => 'n/a');

  // drag the hero shirt
  const box = await p.$eval('#hero-canvas', (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  });
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;
  await p.mouse.move(cx, cy);
  await p.mouse.down();
  for (let i = 1; i <= 24; i++) {
    await p.mouse.move(cx - i * 16, cy - i * 1.5);
    await new Promise((r) => setTimeout(r, 12));
  }
  await p.mouse.up();
  await settle(p, 1400);
  await shot(p, 'desktop-home-rotated');
  const deg1 = await p.$eval('#hero-deg', (el) => el.textContent).catch(() => 'n/a');
  const side1 = await p.$eval('#hero-side', (el) => el.textContent).catch(() => 'n/a');
  report.heroRotation = { before: deg0, after: deg1, side: side1 };

  await p.evaluate(() => window.scrollTo(0, window.innerHeight * 1.15));
  await settle(p, 1200);
  await shot(p, 'desktop-home-statement');

  await p.evaluate(() => {
    const el = document.querySelector('.lookbook');
    if (el) el.scrollIntoView({ block: 'start' });
  });
  await settle(p, 1400);
  await shot(p, 'desktop-home-lookbook');

  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await settle(p, 1200);
  await shot(p, 'desktop-home-footer');

  await p.goto(`${BASE}#/shop`, { waitUntil: 'networkidle2' });
  await settle(p, 1800);
  await shot(p, 'desktop-shop');

  await p.goto(`${BASE}#/product/misregister`, { waitUntil: 'networkidle2' });
  await settle(p, 2600);
  await shot(p, 'desktop-product');
  await p.click('#p-flip').catch(() => problems.push('flip click failed'));
  await settle(p, 1600);
  await shot(p, 'desktop-product-back');

  // add to bag + cart
  await p.click('#p-add').catch(() => problems.push('add click failed'));
  await settle(p, 900);
  await shot(p, 'desktop-cart');
  const cartCount = await p.$eval('#cart-count', (el) => el.textContent).catch(() => 'n/a');
  report.cartCount = cartCount;

  await p.goto(`${BASE}#/press`, { waitUntil: 'networkidle2' });
  await settle(p, 1600);
  await shot(p, 'desktop-press');
  await p.close();
}

/* ---------- phone ---------- */
{
  const p = await newPage(390, 844, true);
  await p.goto(BASE, { waitUntil: 'networkidle2' });
  await settle(p, 4200);
  await shot(p, 'phone-home-hero');
  await p.evaluate(() => {
    const el = document.querySelector('.hero__stage');
    if (el) el.scrollIntoView({ block: 'center' });
  });
  await settle(p, 900);
  await shot(p, 'phone-home-shirt');
  const hb = await p.$eval('#hero-canvas', (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  });
  await p.touchscreen.touchStart(hb.x + hb.w * 0.7, hb.y + hb.h * 0.5);
  for (let i = 1; i <= 10; i++) {
    await p.touchscreen.touchMove(hb.x + hb.w * 0.7 - i * 12, hb.y + hb.h * 0.5);
    await new Promise((r) => setTimeout(r, 16));
  }
  await p.touchscreen.touchEnd();
  await settle(p, 1200);
  await shot(p, 'phone-home-shirt-touched');
  const mdeg = await p.$eval('#hero-deg', (el) => el.textContent).catch(() => 'n/a');
  report.phoneRotation = mdeg;

  await p.goto(`${BASE}#/product/halftone-sun`, { waitUntil: 'networkidle2' });
  await settle(p, 2600);
  await shot(p, 'phone-product');
  await p.evaluate(() => window.scrollTo(0, window.innerHeight * 1.1));
  await settle(p, 1000);
  await shot(p, 'phone-product-info');
  await p.goto(`${BASE}#/shop`, { waitUntil: 'networkidle2' });
  await settle(p, 1500);
  await shot(p, 'phone-shop');
  await p.close();
}

/* ---------- tablet ---------- */
{
  const p = await newPage(820, 1180, false);
  await p.goto(BASE, { waitUntil: 'networkidle2' });
  await settle(p, 4000);
  await shot(p, 'tablet-home');
  await p.close();
}

report.problems = problems;
console.log(JSON.stringify(report, null, 2));
await browser.close();
