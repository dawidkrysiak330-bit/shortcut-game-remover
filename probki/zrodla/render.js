const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const dir = __dirname, fps = 30, secs = 10;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(dir, 'scene.html'));
  require('fs').mkdirSync(path.join(dir, 'frames'), { recursive: true });
  for (let i = 0; i < fps * secs; i++) {
    await p.evaluate(t => render(t), i / fps);
    await p.locator('canvas').screenshot({ path: path.join(dir, 'frames', String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 90 });
  }
  await b.close();
})();
