// Screenshots for deck 12, taken with a computer browser that imitates an iPad (Playwright device "iPad (gen 7)").
// These are NOT photos of a real iPad: the slides label them 示意圖 · 電腦模擬 iPad.
//   ipad-game-<name>.png   the four one-file games (starter/<name>.html), opened like a Pages link, after ▶ 開始
//   ipad-fiddle.png        the class-11 finished fiddle opened on jsfiddle.net (needs internet)
// Run (repo root): npm run shots -w 12-github-pages
import { chromium, devices } from 'playwright-chromium'
import { pathToFileURL, fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = n => path.join(root, 'public', 'img', n)
const ipad = devices['iPad (gen 7)']
const browser = await chromium.launch()

for (const name of ['memory', 'quiz', 'maze', 'jump']) {
  const ctx = await browser.newContext({ ...ipad })
  const page = await ctx.newPage()
  await page.goto(pathToFileURL(path.join(root, 'starter', `${name}.html`)).href)
  await page.waitForTimeout(300)
  await page.tap('#startBtn')
  await page.waitForTimeout(800)
  // crop to the game (the rest of the tall iPad screen is empty background)
  const box = await page.locator('#game').boundingBox()
  await page.screenshot({ path: out(`ipad-game-${name}.png`), clip: { x: 0, y: 0, width: ipad.viewport.width, height: Math.ceil(box.y + box.height + 16) } })
  console.log('ok', `ipad-game-${name}.png`)
  await ctx.close()
}

// JSFiddle on an iPad-sized screen
const links = JSON.parse(fs.readFileSync(path.join(root, 'fiddles.json'), 'utf8'))
try {
  const ctx = await browser.newContext({ ...ipad })
  const page = await ctx.newPage()
  await page.goto(links.jump, { waitUntil: 'networkidle', timeout: 45000 })
  await page.waitForTimeout(4000)
  // close a cookie / consent banner if there is one, so the screenshot shows the editor
  for (const t of ['Accept', 'Agree', 'Got it', 'OK']) {
    const b = page.getByRole('button', { name: t, exact: false }).first()
    if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); break }
  }
  await page.waitForTimeout(1000)
  await page.screenshot({ path: out('ipad-fiddle.png') })
  console.log('ok ipad-fiddle.png')
  await ctx.close()
} catch (e) {
  console.log('FAIL ipad-fiddle.png', e.message)
}

await browser.close()
