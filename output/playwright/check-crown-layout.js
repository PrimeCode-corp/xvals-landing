/* eslint-disable no-unused-expressions -- Playwright CLI loads this function expression. */
async (page) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const results = []
  for (const [width, height] of [[320, 760], [390, 844], [768, 1024], [1024, 768], [1366, 768], [1440, 1000], [1920, 1080]]) {
    await page.setViewportSize({ width, height })
    await page.goto('http://localhost:5173')
    await page.locator('.crown-image').waitFor()
    await page.evaluate(async () => {
      await Promise.all([...document.images].map(img => img.decode()))
      await document.fonts.ready
    })
    await page.screenshot({ path: 'output/playwright/crown-layout-' + width + '.png', fullPage: true })
    results.push(await page.evaluate(() => {
      const img = document.querySelector('.crown-image')
      const r = img.getBoundingClientRect()
      return {
        width: innerWidth,
        overflow: document.documentElement.scrollWidth > innerWidth,
        crownLoaded: img.complete && img.naturalWidth > 0,
        crownFits: r.left >= 0 && r.right <= innerWidth,
        crownWidth: r.width,
        crownTop: r.top,
        removedText: document.body.innerText.includes('Los cuentos'),
        navTargets: [...document.querySelectorAll('nav a')].every(a => document.querySelector(a.hash)),
      }
    }))
  }
  return results
}
