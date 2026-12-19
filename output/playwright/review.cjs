const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const cli =
  'C:/Users/alefa/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js'
const code = `async (page) => {
  const errors = []; page.on('pageerror',e=>errors.push(e.message));
  await page.emulateMedia({reducedMotion:'no-preference'});
  const report=[];
  for(const [width,height] of [[1440,1000],[768,1024],[390,844],[320,760],[1024,768],[1920,1080]]) {
    await page.setViewportSize({width,height});
    await page.goto('http://localhost:5173');
    await page.locator('.crown-image').waitFor();
    await page.waitForTimeout(4800);
    await page.screenshot({path:'output/playwright/scene-'+width+'.png',fullPage:true});
    report.push(await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth, crown:document.querySelector('.theatre-crown').getBoundingClientRect().toJSON(), photos:[...document.querySelectorAll('.hanging-polaroid')].map(el=>({bounds:el.getBoundingClientRect().toJSON(),photo:el.dataset.photo})),mask:getComputedStyle(document.querySelector('.crown-metal')).maskImage})));
  }
  return {report,errors};
}`
const result = spawnSync(process.execPath, [cli, '-s=xvals', 'run-code', code], {
  encoding: 'utf8',
  timeout: 90000,
})
fs.writeFileSync('output/playwright/review.log', result.stdout + result.stderr)
console.log(result.stdout, result.stderr)
process.exitCode = result.status
