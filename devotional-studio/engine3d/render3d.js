// Render a three.js scene module to JPEG frames (or stills) with headless Chromium (WebGL2 via SwiftShader on CPU).
// usage: node engine3d/render3d.js <scene.js (ES module, relative to engine3d/)> <outDir> [--w 1080] [--h 1920] [--fps 30]
//        [--from s] [--to s] [--times 0,1.5,3] [--workers 2]
// The scene module exports: DURATION, setup(ctx) → state, and frame(ctx, state, t) which renders one frame.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const scene = args[0], outDir = path.resolve(args[1]);
const Wd = +opt('w', 1080), Hd = +opt('h', 1920), FPS = +opt('fps', 30), workers = +opt('workers', 2);
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res);
});

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page0 = await browser.newPage();
  await page0.goto(`http://127.0.0.1:${port}/engine3d/stage.html`);
  const DURATION = await page0.evaluate(async (s) => (await import(`/engine3d/${s}`)).DURATION || 1, scene);
  await page0.close();
  let times;
  if (opt('times', null)) times = opt('times').split(',').map(Number).map((t, i) => ({ t, name: `s${String(i + 1).padStart(2, '0')}.jpg` }));
  else { const a = +opt('from', 0), b = +opt('to', DURATION); times = []; for (let f = Math.round(a * FPS); f < Math.round(b * FPS); f++) times.push({ t: f / FPS, name: `f${String(f).padStart(5, '0')}.jpg` }); }
  let next = 0, done = 0; const t0 = Date.now();
  const work = async () => {
    const page = await browser.newPage({ viewport: { width: Wd, height: Hd } });
    page.on('pageerror', e => console.error('PAGE ERROR', e.message));
    page.on('console', m => { if (m.type() === 'error') console.error('console:', m.text()); });
    await page.goto(`http://127.0.0.1:${port}/engine3d/stage.html`);
    await page.evaluate(async ({ s, w, h }) => window.boot(s, w, h), { s: scene, w: Wd, h: Hd });
    while (next < times.length) {
      const { t, name } = times[next++];
      const data = await page.evaluate((tt) => window.draw(tt), t);
      fs.writeFileSync(path.join(outDir, name), Buffer.from(data.split(',')[1], 'base64'));
      if (++done % 30 === 0) console.log(`${done}/${times.length} frames ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    await page.close();
  };
  await Promise.all([...Array(Math.min(workers, times.length))].map(work));
  await browser.close(); server.close();
  console.log(`done ${done} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
})().catch(e => { console.error(e); process.exit(1); });
