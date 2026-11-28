const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
 p.on('pageerror', e => console.log('PAGEERR', e.message));
 await p.goto('file://' + path.resolve(__dirname, '../web/index.html')); await p.waitForFunction(() => window.READY === true);
 const T = +process.argv[2];
 await p.evaluate(t => window.__seek(t), T);
 console.log(await p.evaluate(() => { const out=[]; document.querySelectorAll('.scene').forEach((e,i)=>{const cs=getComputedStyle(e); out.push(i+':'+cs.visibility+'/'+cs.opacity+'/'+cs.clipPath.slice(0,25)+'/'+e.querySelectorAll('.grp').length)}); const g=[...document.querySelectorAll('.grp')].filter(e=>getComputedStyle(e).opacity>0).length; return out.join(' | ')+' visibleGrps='+g; }));
 await b.close(); })();
