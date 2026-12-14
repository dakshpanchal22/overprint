import puppeteer from 'puppeteer-core';
const [,, BASE, OUT, ROT, W, H] = process.argv;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage','--hide-scrollbars'], protocolTimeout: 15000 });
const p = await b.newPage();
await p.setViewport({ width: Number(W), height: Number(H), deviceScaleFactor: 1, isMobile: Number(W) < 500, hasTouch: Number(W) < 500 });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto(`${BASE}?rot=${ROT}#/product/misregister`, { waitUntil: 'domcontentloaded' });
await new Promise(r => setTimeout(r, 3800));
const el = await p.$('#p-canvas');
await el.screenshot({ path: OUT, type: 'jpeg', quality: 82 });
console.log(JSON.stringify({ rot: ROT, errs: errs.slice(0, 2) }));
await b.close();
