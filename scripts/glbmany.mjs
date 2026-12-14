import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage','--hide-scrollbars'], protocolTimeout: 30000 });
const p = await b.newPage();
await p.setViewport({ width: 900, height: 900, deviceScaleFactor: 1 });
const errs = []; p.on('pageerror', e => errs.push(e.message));
for (const m of ['crew','oversize']) {
  for (const r of [0,45,90,180]) {
    await p.goto(`http://localhost:4180/preview.html?m=${m}&rot=${r}`, { waitUntil: 'domcontentloaded' });
    await new Promise(res => setTimeout(res, 2200));
    const info = await p.evaluate(() => ({ ready: !!window.__ready, info: window.__info, err: window.__err }));
    await p.screenshot({ path: `/downloads/glb/${m}-${r}.jpg`, type: 'jpeg', quality: 85 });
    console.log(m, r, JSON.stringify(info));
  }
}
console.log('errs', JSON.stringify(errs.slice(0,3)));
await b.close();
