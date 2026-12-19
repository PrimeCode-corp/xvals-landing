const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const cli =
  'C:/Users/alefa/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js'
const code = `async (page) => {
  return await page.evaluate(async () => {
    const sources = [['cortinaRosa1.webp',600],['cortinaRosa1.1.webp',600],['copa.webp',500],['rosas1.webp',500],['rosas2.webp',500],['rosas3.webp',500]];
    const results = [];
    for (const [name, width] of sources) {
      const img = new Image(); img.src = '/images/' + name; await img.decode();
      const rect=name==='cortinaRosa1.webp'?[200,26,568,1112]:name==='cortinaRosa1.1.webp'?[110,58,536,1048]:[0,0,img.naturalWidth,img.naturalHeight]; const canvas=document.createElement('canvas'); canvas.width=width; canvas.height=Math.round(rect[3]*width/rect[2]); canvas.getContext('2d').drawImage(img,...rect,0,0,canvas.width,canvas.height);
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
