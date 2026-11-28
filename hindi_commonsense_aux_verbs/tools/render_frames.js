// usage: node tools/render_frames.js [workers=4] [fps=30] [start=0] [end=duration]
// Renders deterministic frames of web/index.html in parallel; each worker pipes JPEGs into ffmpeg -> build/chunks/chunk_XXXX.mp4
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path'); const fs = require('fs');
const ROOT = path.resolve(__dirname, '..'); const CH = path.join(ROOT, 'build/chunks'); fs.mkdirSync(CH, { recursive: true });
const WORKERS = +(process.argv[2] || 4), FPS = +(process.argv[3] || 30);
const CHUNK_SEC = 10;
(async () => {
  const tlj = JSON.parse(fs.readFileSync(path.join(ROOT, 'build/timeline.json')));
  const dur = tlj.duration; const start = +(process.argv[4] || 0), end = Math.min(+(process.argv[5] || dur), dur);
  const nChunks = Math.ceil((end - start) / CHUNK_SEC); let next = 0; const t0 = Date.now(); let done = 0;
  const worker = async (wid) => {
    const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    await p.goto('file://' + path.join(ROOT, 'web/index.html')); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
    while (true) {
      const ci = next++; if (ci >= nChunks) break;
      const out = path.join(CH, `chunk_${String(ci).padStart(4, '0')}.mp4`);
      if (fs.existsSync(out)) { done++; continue; }
      const s = start + ci * CHUNK_SEC, e = Math.min(s + CHUNK_SEC, end), n0 = Math.round(s * FPS), n1 = Math.round(e * FPS);
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-g', String(FPS * 2), '-movflags', '+faststart', out + '.tmp.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let f = n0; f < n1; f++) {
        await p.evaluate(t => window.__seek(t), f / FPS);
        const buf = await p.screenshot({ type: 'jpeg', quality: 94 });
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      }
      ff.stdin.end(); await new Promise(r => ff.on('close', r)); fs.renameSync(out + '.tmp.mp4', out); done++;
      const el = (Date.now() - t0) / 1000; console.log(`[w${wid}] chunk ${ci + 1}/${nChunks} done | ${el.toFixed(0)}s elapsed | ETA ${(el / done * (nChunks - done)).toFixed(0)}s`);
    }
    await b.close();
  };
  await Promise.all(Array.from({ length: WORKERS }, (_, i) => worker(i)));
  const list = Array.from({ length: nChunks }, (_, i) => `file '${path.join(CH, `chunk_${String(i).padStart(4, '0')}.mp4`)}'`).join('\n');
  fs.writeFileSync(path.join(CH, 'list.txt'), list); console.log('all chunks done', ((Date.now() - t0) / 1000).toFixed(0) + 's');
})();
