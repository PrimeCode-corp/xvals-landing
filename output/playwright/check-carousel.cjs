const { spawnSync } = require('child_process'),
  fs = require('fs')
const cli =
  'C:/Users/alefa/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js'
const code = `async(page)=>{
 await page.goto('http://localhost:5173');const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:900});await page.goto('http://localhost:5173');await page.locator('[data-carousel-active]').waitFor();await page.waitForTimeout(6000);
 const card=page.locator('.hanging-polaroid').nth(2);const position=()=>card.evaluate(e=>e.style.getPropertyValue('--anchor-x'));
 const first=await position();await page.waitForTimeout(300);const moving=await position();if(first===moving)throw Error('No movement');
 const box=await card.locator('img').boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.waitForTimeout(700);const stopped=await position();await page.waitForTimeout(400);if(stopped!==await position())throw Error('Hover did not pause');
 await page.mouse.move(700,30);await page.waitForTimeout(400);if(stopped===await position())throw Error('Did not resume');
 await card.dispatchEvent('pointerenter',{pointerType:'mouse'});const frame=await position();await page.waitForTimeout(250);if(frame===await position())throw Error('Frame paused carousel');
 const report=[];
 for(const [width,height] of [[1920,1080],[1440,900],[1366,768],[390,844],[320,760]]){
  await page.setViewportSize({width,height});await page.goto('http://localhost:5173');await page.locator('[data-carousel-active]').waitFor();await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));await page.waitForTimeout(6000);
  report.push(await page.evaluate(()=>{const rope=document.querySelector('.photo-cord').getBoundingClientRect();return {width:innerWidth,scroll:document.documentElement.scrollWidth,ropeCount:document.querySelectorAll('.photo-cord').length,images:document.querySelectorAll('.photo-image').length,headline:document.querySelector('h1').innerText,clouds:document.querySelectorAll('.scene-layer[class*=theatre-cloud]').length,bodyPaper:getComputedStyle(document.body).backgroundImage,connections:[...document.querySelectorAll('figure')].map(c=>{const p=c.querySelector('.clip-pivot').getBoundingClientRect(),s=getComputedStyle(c);return {x:Math.abs(p.x-rope.x-rope.width*parseFloat(s.getPropertyValue('--anchor-x'))/100),y:Math.abs(p.y-rope.y-rope.height*parseFloat(s.getPropertyValue('--rope-y')))}})}}));
  await page.screenshot({path:'output/playwright/carousel-'+width+'.png',fullPage:true});
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(150);const reduced=await page.locator('figure').evaluateAll(els=>els.filter(e=>getComputedStyle(e).display!=='none').length);if(reduced!==3)throw Error('Reduced motion duplicates visible');
 if(report.some(r=>r.width!==r.scroll||r.ropeCount!==1||r.connections.some(p=>p.x>1||p.y>1)))throw Error(JSON.stringify(report));
 return {hoverPause:true,resume:true,frameKeepsMoving:true,reducedVisible:reduced,report,errors};
}`
const r = spawnSync(process.execPath, [cli, '-s=xvals', 'run-code', code], {
  encoding: 'utf8',
  timeout: 110000,
})
fs.writeFileSync('output/playwright/carousel.log', r.stdout + r.stderr)
console.log(r.stdout, r.stderr)
