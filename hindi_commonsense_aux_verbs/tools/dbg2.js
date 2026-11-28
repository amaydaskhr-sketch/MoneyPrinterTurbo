const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
 await p.goto('file://' + path.resolve(__dirname, '../web/index.html')); await p.waitForFunction(() => window.READY === true);
 await p.evaluate(t => window.__seek(t), +process.argv[2]);
 console.log(await p.evaluate(() => { const sc=document.querySelectorAll('.scene')[2]; return [...sc.querySelectorAll('.grp')].map((g,i)=>{const cs=getComputedStyle(g); const r=g.getBoundingClientRect(); return i+': op='+cs.opacity+' vis='+cs.visibility+' disp='+cs.display+' rect='+[r.x,r.y,r.width,r.height].map(Math.round)+' kids='+g.children.length}).join('\n'); }));
 await b.close(); })();
