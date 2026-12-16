const puppeteer = require('/Users/vyromacbookairm1/.npm/_npx/72f4f4599e09aee1/node_modules/puppeteer-core');
const { spawn } = require('child_process');
const FF='/Users/vyromacbookairm1/.local/ffmpeg-tools/node_modules/ffmpeg-static/ffmpeg';
const [,, html, outDir, ...vs] = process.argv;
const FPS = 30, stillsAt = {1:[0,3],2:[0.3,2.5,5.2,6.2],3:[1,2.9,4.6,6.4,8.2,11.5],4:[1.6,3.6,5.2,6.4,9]};
(async () => {
  const browser = await puppeteer.launch({ executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true,
    args:['--force-device-scale-factor=1','--hide-scrollbars','--allow-file-access-from-files'] });
  const page = await browser.newPage();
  await page.setViewport({ width:1080, height:1350, deviceScaleFactor:1 });
  for (const v of vs) {
    await page.goto('file://' + encodeURI(html) + '?v=' + v, { waitUntil:'load' });
    await page.evaluate(() => document.fonts.ready);
    await new Promise(r => setTimeout(r, 400));
    const dur = await page.evaluate(() => window.DUR);
    const n = Math.round(dur * FPS);
    const out = `${outDir}/slide-${v}.mp4`;
    const ff = spawn(FF, ['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','png','-i','-','-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p','-profile:v','high','-movflags','+faststart',out], { stdio:['pipe','ignore','inherit'] });
    for (let f = 0; f < n; f++) {
      await page.evaluate(t => window.frame(t), f / FPS);
      const buf = await page.screenshot({ type:'png' });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    for (const t of (stillsAt[v]||[])) { await page.evaluate(t => window.frame(t), t); await page.screenshot({ path:`${outDir}/_check/v${v}-t${t}.png` }); }
    console.log('done', out, dur + 's', n + ' frames');
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
