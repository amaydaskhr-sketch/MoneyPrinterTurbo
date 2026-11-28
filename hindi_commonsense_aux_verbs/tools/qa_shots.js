// usage: node tools/qa_shots.js outdir t1 t2 ...   (renders stills of the animation at given times)
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const [out, ...times] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('console', m => { if (['error','warning'].includes(m.type())) errs.push(m.text()); }); p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  await p.goto('file://' + path.resolve(__dirname, '../web/index.html'));
  await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 }).catch(() => {});
  let qi = 0; for (const t of times) { await p.evaluate(t => window.__seek(+t), t); await p.screenshot({ path: `${out}/${String(qi++).padStart(3, '0')}_t${t}.png` }); }
  const sf = await p.evaluate(() => window.__sfx ? window.__sfx.length : -1);
  console.log('sfx cues', sf, 'errors:', errs.slice(0, 12)); await b.close();
})();
