const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const cli =
  'C:/Users/alefa/AppData/Local/npm-cache/_npx/31e32ef8478fbf80/node_modules/@playwright/cli/playwright-cli.js'
const code = `async (page) => {
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  const check=(ok,message)=>{if(!ok) throw new Error(message)};
  const results=[];
  await page.setViewportSize({width:1440,height:1000});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('http://localhost:5173');
  await page.waitForTimeout(4800);
  const connections=async()=>page.evaluate(()=>[...document.querySelectorAll('.suspension-body')].map(body=>{
    const rope=body.querySelector('.photo-cord').getBoundingClientRect();
    const pivot=body.querySelector('.clip-pivot').getBoundingClientRect();
    return {dx:Math.abs(pivot.x-(rope.x+rope.width*.5)),dy:Math.abs(pivot.y-(rope.y+rope.height*.71952))};
  }));
  results.push({restConnections:await connections()});
  const before=await page.locator('.crown-motion').evaluate(el=>getComputedStyle(el).transform);
  await page.mouse.move(1300,720); await page.waitForTimeout(1500);
  const after=await page.locator('.crown-motion').evaluate(el=>getComputedStyle(el).transform);
  check(before!==after,'Crown does not react to pointer');
  const photoBounds=await page.locator('.suspension-night .photo-open').boundingBox();
  await page.mouse.move(photoBounds.x+photoBounds.width/2,photoBounds.y+photoBounds.height/2); await page.waitForTimeout(1000);
  const hoverScale=await page.locator('.suspension-night .hanging-polaroid').evaluate(el=>getComputedStyle(el).getPropertyValue('--card-scale'));
  check(parseFloat(hoverScale)>1,'Photo hover does not respond');
  results.push({hoverConnections:await connections(),hoverScale,crownResponds:before!==after});
  for(const p of await connections()) check(p.dx<2 && p.dy<2,'A clip detached from its rope');
  await page.screenshot({path:'output/playwright/interactive-desktop.png',fullPage:true});
  const opener=page.getByRole('button',{name:/Ampliar: Una mesa/});
  await opener.focus(); await page.keyboard.press('Enter');
  const dialog=page.getByRole('dialog',{name:'Fotografía ampliada'});
  check(await dialog.isVisible(),'Photo did not open with Enter');
  await page.keyboard.press('ArrowRight');
  check(await dialog.getByRole('img').getAttribute('src')==='/images/card2.webp','ArrowRight did not change photo');
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
  check(await dialog.evaluate(el=>el.contains(document.activeElement)),'Focus escaped the modal');
  await page.waitForTimeout(450);
  await dialog.getByRole('img').evaluate(img=>img.decode());
  await page.screenshot({path:'output/playwright/lightbox.png'});
  await page.keyboard.press('Escape');
  check(!await dialog.isVisible(),'Escape did not close modal');
  check(await opener.evaluate(el=>el===document.activeElement),'Focus did not return to photo');
  check(await page.evaluate(()=>document.body.style.overflow)==='','Scroll did not restore');
  await page.getByRole('link',{name:'La noche',exact:true}).click();
  check(page.url().endsWith('#la-noche'),'Original navigation is broken');
  results.push({galleryKeyboard:true,focusRestored:true,navigation:true});
  for(const width of [320,390,640,768,1024,1280,1440,1920]) {
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('http://localhost:5173');
    await page.locator('.photo-image').first().waitFor();
    await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode().catch(()=>{}))));
    await page.waitForTimeout(150);
    const geometry=await page.evaluate(()=>{
      const crown=document.querySelector('.crown-image').getBoundingClientRect();
      const title=document.querySelector('h1').getBoundingClientRect();
      const cards=[...document.querySelectorAll('.hanging-polaroid')].map(el=>el.getBoundingClientRect());
      const overlaps=(a,b)=>a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top;
      return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,photos:cards.length,uncut:cards.every(r=>r.left>=0 && r.right<=innerWidth),overlap:cards.some(r=>overlaps(r,crown)||overlaps(r,title)),sceneBottom:document.querySelector('.theatre-scene').getBoundingClientRect().bottom,maxPhotoBottom:Math.max(...cards.map(r=>r.bottom)),mask:getComputedStyle(document.querySelector('.crown-metal')).maskImage,opacity:getComputedStyle(document.querySelector('.theatre-crown')).opacity};
    });
    check(geometry.width===geometry.scrollWidth,'Horizontal overflow at '+width);
    check(geometry.uncut,'Photo clipped at '+width);
    check(!geometry.overlap,'Photo overlaps crown/title at '+width);
    check(geometry.maxPhotoBottom<=geometry.sceneBottom,'Photo extends beyond paper at '+width);
    check(geometry.opacity==='1','Reduced motion hid the crown');
    results.push(geometry);
    if([390,768,1440].includes(width)) await page.screenshot({path:'output/playwright/final-'+width+'.png',fullPage:true});
  }
  check(errors.length===0,'JavaScript errors: '+errors.join(','));
  return {results,errors};
}`
const result = spawnSync(process.execPath, [cli, '-s=xvals', 'run-code', code], {
  encoding: 'utf8',
  timeout: 90000,
})
fs.writeFileSync('output/playwright/interactions.log', result.stdout + result.stderr)
console.log(result.stdout, result.stderr)
if (result.stdout.includes('### Error')) process.exitCode = 1
else process.exitCode = result.status
