const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
 await p.goto('file://' + path.resolve(__dirname, '../web/index.html')); await p.waitForFunction(() => window.READY === true);
 await p.evaluate(t => window.__seek(t), +process.argv[2]);
 console.log(await p.evaluate(() => { const g=document.querySelectorAll('.scene')[2].querySelectorAll('.grp')[4]; return [...g.children].map((c,i)=>{const cs=getComputedStyle(c); const r=c.getBoundingClientRect(); return i+' '+c.className+' op='+cs.opacity+' tr='+cs.transform.slice(0,40)+' rect='+[r.x,r.y,r.width,r.height].map(Math.round)+' txt='+c.textContent.slice(0,20)}).join('\n'); }));
 await p.screenshot({path:'build/dbg.png'}); await b.close(); })();
