const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const cli = 'C:/Users/alefa/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js'
const code = `async (page) => {
  const masters = ${JSON.stringify(path.resolve('output/imagegen'))};
  await page.route('**/images/corona*-texturizada.png', route => {
    const name = new URL(route.request().url()).pathname.split('/').pop();
    return route.fulfill({path: masters + '/' + name, contentType: 'image/png'});
  });
  await page.goto('http://localhost:5173');
  return await page.evaluate(async () => {
    const assets = [];
    for (const number of [10, 12, 13]) {
      const image = new Image();
      image.src = '/images/corona' + number + '-texturizada.png';
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparentPixels = 0;
      for (let i = 3; i < pixels.length; i += 4) if (pixels[i] === 0) transparentPixels++;
      assets.push({number, width:canvas.width, height:canvas.height,
        transparentPixels, data:canvas.toDataURL('image/webp', 0.92).split(',')[1]});
    }
    return assets;
  });
}`
const result = spawnSync(process.execPath, [cli, '-s=xvals', 'run-code', code], {
  encoding: 'utf8', maxBuffer: 24 * 1024 * 1024, timeout: 60000,
})
if (result.status) throw new Error(result.stdout + result.stderr)
const raw = result.stdout.split('### Result\n')[1]?.split('### Ran Playwright code')[0].trim()
if (!raw) throw new Error(result.stdout)
for (const asset of JSON.parse(raw)) {
  const bytes = Buffer.from(asset.data, 'base64')
  const destination = 'public/images/corona' + asset.number + '-texturizada.webp'
  fs.writeFileSync(destination, bytes)
  console.log(JSON.stringify({file: destination, width:asset.width, height:asset.height,
    bytes:bytes.length, transparentPixels:asset.transparentPixels}))
}
