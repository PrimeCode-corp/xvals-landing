/* eslint-disable no-unused-expressions -- Playwright CLI loads this function expression. */
async (page) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const report = []
  for (const [width, height] of [[1440, 1000], [390, 844], [768, 1024], [320, 568], [1366, 768]]) {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.setViewportSize({ width, height })
    await page.goto('http://localhost:5173')
    await page.locator('.crown-atmosphere').waitFor()
    await page.evaluate(async () => {
      await Promise.all([...document.images].map(image => image.decode()))
      await document.fonts.ready
    })
    await page.waitForTimeout(8500)
    await page.screenshot({ path: 'output/playwright/crown-aura-' + width + '.png', fullPage: true })
    const before = await page.locator('.crown-light').first().getAttribute('style')
    await page.waitForTimeout(350)
    const after = await page.locator('.crown-light').first().getAttribute('style')
    report.push(await page.evaluate(({ width, moving }) => {
      const crown = document.querySelector('.theatre-crown').getBoundingClientRect()
      const aura = document.querySelector('.crown-atmosphere')
      const bounds = aura.getBoundingClientRect()
      return {
        width, moving, sceneHeight: document.querySelector('.theatre-scene').getBoundingClientRect().height,
        horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
        crownFits: crown.left >= 0 && crown.right <= innerWidth,
        auraFits: bounds.left >= 0 && bounds.right <= innerWidth,
        decorative: aura.getAttribute('aria-hidden') === 'true',
        navTargets: [...document.querySelectorAll('nav a')].every(link => document.querySelector(link.hash)),
        lights: [...document.querySelectorAll('.crown-light')].filter(light => getComputedStyle(light).display !== 'none').length,
      }
    }, { width, moving: before !== after }))
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('http://localhost:5173')
  await page.locator('.crown-atmosphere').waitFor()
  const reduced = await page.evaluate(() => ({
    lightOpacity: document.querySelector('.crown-light').style.opacity,
    waveHidden: getComputedStyle(document.querySelector('.crown-light-wave')).display === 'none',
  }))
  await page.screenshot({ path: 'output/playwright/crown-aura-reduced.png', fullPage: true })
  return { report, reduced, errors }
}
