const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
 await p.goto('file://' + path.resolve(__dirname, '../web/index.html')); await p.waitForFunction(() => window.READY === true);
 const sfx = await p.evaluate(() => window.__sfx); fs.writeFileSync(path.resolve(__dirname, '../build/sfx.json'), JSON.stringify(sfx));
 console.log('exported', sfx.length, 'sfx cues'); await b.close(); })();
