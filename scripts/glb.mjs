import puppeteer from 'puppeteer-core';
const [,, BASE, OUT, ROT, W, H] = process.argv;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage','--hide-scrollbars'], protocolTimeout: 20000 });
const p = await b.newPage();
await p.setViewport({ width: Number(W), height: Number(H), deviceScaleFactor: 1 });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE, { waitUntil: 'networkidle2' });
await new Promise(r => setTimeout(r, 2500));
const info = await p.evaluate(() => ({ ready: !!window.__ready, info: window.__info, err: window.__err }));
await p.screenshot({ path: OUT, type: 'jpeg', quality: 85 });
console.log(JSON.stringify({ rot: ROT, errs: errs.slice(0,3), info }));
await b.close();
