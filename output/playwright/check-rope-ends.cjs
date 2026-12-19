const {spawnSync}=require('child_process'),fs=require('fs');
const cli='C:/Users/alefa/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js';
const code=`async(page)=>{
 const report=[];for(const [width,height] of [[1440,900],[390,844]]){
 await page.setViewportSize({width,height});await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('http://localhost:5173');await page.locator('[data-carousel-active]').waitFor();await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));await page.waitForTimeout(5800);
 const layers=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,ropeCount:document.querySelectorAll('.photo-cord').length,carousel:getComputedStyle(document.querySelector('.suspended-gallery')).zIndex,curtains:[...document.querySelectorAll('[class*=theatre-curtain]')].map(e=>getComputedStyle(e).zIndex)}));
 if(layers.curtains.some(z=>Number(z)<=Number(layers.carousel)))throw Error('Rope is above curtains');
 report.push(layers);await page.screenshot({path:'output/playwright/rope-behind-curtains-'+width+'.png',fullPage:true});
 }return report;
}`;
const r=spawnSync(process.execPath,[cli,'-s=xvals','run-code',code],{encoding:'utf8',timeout:60000});console.log(r.stdout,r.stderr);fs.writeFileSync('output/playwright/rope-behind-curtains.log',r.stdout+r.stderr);
