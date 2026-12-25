/* eslint-disable no-unused-expressions -- Playwright CLI loads this function expression. */
async (page) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const results = []
  const viewports = [[320, 568], [390, 844], [640, 480], [768, 1024], [844, 390], [1024, 600], [1366, 768], [1440, 900], [1920, 1080], [1920, 540]]
  for (const motion of ['reduce', 'no-preference']) {
    await page.emulateMedia({ reducedMotion: motion })
    for (const [width, height] of motion === 'reduce' ? viewports : [[390, 844], [1366, 768], [844, 390]]) {
      await page.setViewportSize({ width, height })
      await page.goto('http://localhost:5173')
      await page.locator('.crown-image').waitFor()
      await page.evaluate(async () => {
        await Promise.all([...document.images].map(image => image.decode()))
        await document.fonts.ready
      })
      if (motion === 'no-preference') await page.waitForTimeout(5200)
      await page.screenshot({ path: 'output/playwright/hero-height-' + width + '-' + height + '-' + motion + '.png', fullPage: true })
      results.push(await page.evaluate(motion => {
        const scene = document.querySelector('.theatre-scene').getBoundingClientRect()
        const header = document.querySelector('header').getBoundingClientRect()
        const crown = document.querySelector('.crown-image').getBoundingClientRect()
        const photos = [...document.querySelectorAll('.hanging-polaroid')]
          .filter(element => getComputedStyle(element).display !== 'none')
          .map(element => element.getBoundingClientRect())
          .filter(bounds => bounds.right > 0 && bounds.left < innerWidth)
        return {
          width: innerWidth, height: innerHeight, motion,
          headerHeight: header.height, heroHeight: scene.height, heroBottom: scene.bottom,
          fitsViewport: scene.bottom <= innerHeight + 1 && Math.abs(header.height + scene.height - innerHeight) <= 1,
          scrollHeight: document.documentElement.scrollHeight,
          noVerticalOverflow: document.documentElement.scrollHeight <= innerHeight + 1,
          noHorizontalOverflow: document.documentElement.scrollWidth <= innerWidth,
          crownFits: crown.top >= scene.top && crown.bottom <= scene.bottom,
          photosFit: photos.every(bounds => bounds.top >= scene.top && bounds.bottom <= scene.bottom),
          photoBottom: Math.max(...photos.map(bounds => bounds.bottom)),
        }
      }, motion))
    }
  }
  const failures = results.filter(result => !result.fitsViewport || !result.noVerticalOverflow || !result.noHorizontalOverflow || !result.crownFits || !result.photosFit)
  return { results, errors, failures }
}
