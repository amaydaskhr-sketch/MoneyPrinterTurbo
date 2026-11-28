const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
 await p.goto('file://' + path.resolve(__dirname, '../thumbnail/thumbnail.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
 await p.screenshot({ path: path.resolve(__dirname, '../thumbnail/thumbnail.png') }); await b.close(); })();
