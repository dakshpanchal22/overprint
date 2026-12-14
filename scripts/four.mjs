import puppeteer from 'puppeteer-core';
const [,, BASE, PREFIX, W, H, ROTS] = process.argv;
const rots = (ROTS || '0,45,90,180').split(',');
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage','--hide-scrollbars'], protocolTimeout: 120000 });
const p = await b.newPage();
await p.setViewport({ width: Number(W), height: Number(H), deviceScaleFactor: 1, isMobile: Number(W) < 500, hasTouch: Number(W) < 500 });
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type()==='error') errs.push('c:'+m.text().slice(0,120)); });
for (const r of rots) {
  await p.goto(`${BASE}?rot=${r}#/product/misregister`, { waitUntil: 'domcontentloaded' });
  await new Promise(res => setTimeout(res, 3200));
  const el = await p.$('#p-canvas');
  await el.screenshot({ path: `${PREFIX}-${r}.jpg`, type: 'jpeg', quality: 85 });
  console.log('shot', r);
}
console.log('errs', JSON.stringify(errs.slice(0,4)));
await b.close();
