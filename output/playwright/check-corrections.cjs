const { spawnSync } = require('child_process'),
  fs = require('fs')
const cli =
  'C:/Users/alefa/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js'
const code = `async(page)=>{
 await page.goto('http://localhost:5173');
 const report=[],errors=[]; page.on('pageerror',e=>errors.push(e.message));
 for(const [width,height] of [[1920,1080],[1440,900],[1366,768],[390,844],[320,760],[768,1024]]) {
  await page.setViewportSize({width,height}); await page.goto('http://localhost:5173');
  await page.locator('.crown-image').waitFor();
  await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
  await page.waitForTimeout(4700);
  const data=await page.evaluate(()=>{
   const rope=document.querySelector('.photo-cord').getBoundingClientRect(),scene=document.querySelector('.theatre-scene').getBoundingClientRect(),crown=document.querySelector('.crown-image').getBoundingClientRect();
   const curtains=[...document.querySelectorAll('[class*=theatre-curtain]')].map(e=>e.getBoundingClientRect());
   const cards=[...document.querySelectorAll('figure')];
   return {width:innerWidth,scroll:document.documentElement.scrollWidth,ropeCount:document.querySelectorAll('.photo-cord').length,edgeToEdge:Math.abs(curtains[0].left)<.1&&Math.abs(curtains[1].right-innerWidth)<.1&&Math.abs(curtains[0].top-curtains[1].top)<.1,noGallery:document.querySelectorAll('dialog,figure button').length===0,cardsFit:cards.every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=scene.bottom}),noCrownOverlap:cards.every(e=>e.getBoundingClientRect().top>crown.bottom),connections:cards.map(e=>{const style=getComputedStyle(e),p=e.querySelector('.clip-pivot').getBoundingClientRect();return {dx:Math.abs(p.x-(rope.left+rope.width*parseFloat(style.getPropertyValue('--anchor-x'))/100)),dy:Math.abs(p.y-(rope.top+rope.height*parseFloat(style.getPropertyValue('--rope-y'))))}}),fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)};
  });
  report.push(data);
  if(data.scroll!==width||!data.edgeToEdge||!data.cardsFit||!data.noGallery||!data.noCrownOverlap||data.ropeCount!==1||data.connections.some(p=>p.dx>1||p.dy>1)) throw Error(JSON.stringify(data));
  await page.screenshot({path:'output/playwright/corrected-'+width+'.png',fullPage:true});
 }
 await page.emulateMedia({reducedMotion:'reduce'}); await page.waitForTimeout(200);
 if(await page.locator('.theatre-crown').evaluate(e=>getComputedStyle(e).opacity)!=='1')throw Error('Reduced motion');
 return {report,errors};
}`
const r = spawnSync(process.execPath, [cli, '-s=xvals', 'run-code', code], {
  encoding: 'utf8',
  timeout: 90000,
})
fs.writeFileSync('output/playwright/corrected.log', r.stdout + r.stderr)
console.log(r.stdout, r.stderr)
