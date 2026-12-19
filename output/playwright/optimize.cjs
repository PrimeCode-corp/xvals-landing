const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const cli =
  'C:/Users/alefa/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js'
const code = `async (page) => {
  return await page.evaluate(async () => {
    const sources = [['corona5.webp',1100], ['corona5.webp',600], ['nubes3.webp',1000], ['nubes3.1.webp',640], ['nubes3.2.webp',700]];
    const results = [];
    for (const [name, width] of sources) {
      const img = new Image(); img.src = '/images/' + name; await img.decode();
      const canvas = document.createElement('canvas'); canvas.width=width; canvas.height=Math.round(img.naturalHeight*width/img.naturalWidth);
      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
      results.push({name:name.replace('.webp','-' + width + '.webp'),width,height:canvas.height,data:canvas.toDataURL('image/webp',0.84).split(',')[1]});
    }
    return results;
  });
}`
const result = spawnSync(process.execPath, [cli, '-s=xvals', 'run-code', code], {
  encoding: 'utf8',
  maxBuffer: 16 * 1024 * 1024,
  timeout: 60000,
})
if (result.status) throw new Error(result.stdout + result.stderr)
const raw = result.stdout.split('### Result\n')[1]?.split('### Ran Playwright code')[0].trim()
if (!raw) throw new Error(result.stdout)
const images = JSON.parse(raw)
fs.mkdirSync('public/images/optimized', { recursive: true })
for (const img of images) {
  const bytes = Buffer.from(img.data, 'base64')
  fs.writeFileSync('public/images/optimized/' + img.name, bytes)
  console.log(img.name, img.width, img.height, bytes.length)
}
