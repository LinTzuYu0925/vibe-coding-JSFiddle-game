// Tests the starter, the three rescue versions and the broken demo by playing them, and captures REAL screenshots for the
// slides (public/img/real-*.png) and for deck 06's next-class preview (../06-shooter-challenge/public/img/dodge-preview.png).
// Run (repo root): npm run starter -w 07-dodge-survival && npm run shots -w 07-dodge-survival
import { chromium } from 'playwright-chromium'
import { pathToFileURL, fileURLToPath } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = n => pathToFileURL(path.join(root, 'starter', n)).href
const out = n => path.join(root, 'public', 'img', n)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 640, height: 820 }, deviceScaleFactor: 1.5 })
const game = page.locator('.game-container')
let fails = 0
const ok = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) fails++ }
const shoot = async name => { await page.mouse.move(0, 0); await game.screenshot({ path: out(name) }) }
const visible = sel => page.locator(sel).isVisible()
const ev = f => page.evaluate(f)
const ys = () => ev(() => rocks.map(r => Math.round(r.y)).join(','))
// drop one rock right on the player
const hit = () => ev(() => { rocks[0].x = player.x; rocks[0].y = player.y - 2 })

for (const [file, step] of [['dodge-0.html', 0], ['rescue-1.html', 1], ['rescue-2.html', 2], ['rescue-3.html', 3], ['broken.html', -1]]) {
  await page.goto(src(file))
  await page.waitForTimeout(300)
  ok(await visible('#startScreen') && !(await visible('#winScreen')) && !(await visible('#loseScreen')), `${file}: opens on the start screen only`)
  const y0 = await ys()
  await page.waitForTimeout(800)
  ok(await ys() === y0, `${file}: rocks do not move before 開始`)
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(300); await page.keyboard.up('ArrowRight')
  ok(await ev(() => player.x) === 215, `${file}: player does not move before 開始`)
  if (step === 0) await shoot('real-start.png')

  await page.click('#startButton')
  await page.waitForTimeout(200)
  ok(!(await visible('#startScreen')) && await ev(() => running), `${file}: 開始 hides the start screen and starts`)
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(400); await page.keyboard.up('ArrowRight')
  const moved = await ev(() => player.x) > 215
  ok(step === -1 ? !moved : moved, `${file}: ArrowRight ${step === -1 ? 'does NOT move the player (the broken demo)' : 'moves the player'}`)
  ok(await ev(() => document.scrollingElement.scrollTop) === 0, `${file}: arrow keys do not scroll the page`)

  const a = await ys()
  await page.waitForTimeout(500)
  const b = await ys()
  ok(step === 0 ? a === b && a === '30,30,30' : a !== b, `${file}: rocks ${step === 0 ? 'stay in their row' : 'fall'} after 開始 (${a} → ${b})`)
  if (step === 0) await shoot('real-starter-play.png')
  if (step >= 1 || step === -1) {
    const xs = await ev(() => { const r = { x: 0, y: 0, size: 50 }; const seen = new Set(); for (let i = 0; i < 40; i++) { resetRock(r); seen.add(Math.round(r.x / 10)) } return seen.size })
    ok(xs > 10, `${file}: each new rock starts somewhere else (${xs} different places in 40)`)
    await ev(() => { rocks[1].y = canvas.height + 1 })
    await page.waitForTimeout(100)
    ok(await ev(() => rocks[1].y < 0), `${file}: a rock at the bottom starts again at the top`)
  }
  if (step === 1) await shoot('real-step1.png')

  if (step >= 2) {
    await ev(() => { rocks.forEach(r => { r.y = -400 }) })
    await hit()
    await page.waitForTimeout(400)
    ok(await ev(() => hearts) === 2 && await page.locator('#hearts').textContent() === '2', `${file}: one hit = exactly one heart less`)
    ok(await ev(() => rocks[0].y < 0), `${file}: the rock that hit goes back to the top`)
    await ev(() => { hearts = 1; heartsText.textContent = 1; rocks.forEach(r => { r.y = -400 }) })
    await hit()
    await page.waitForTimeout(300)
    ok(await visible('#loseScreen') && !(await ev(() => running)), `${file}: 0 hearts → lose screen, game stops`)
    const c = await ys(); await page.waitForTimeout(300)
    ok(await ys() === c, `${file}: rocks stop after losing`)
    if (step === 3) await shoot('real-lose.png')
  } else {
    await ev(() => { rocks.forEach(r => { r.y = -400 }) })
    await hit()
    await page.waitForTimeout(300)
    ok(await page.locator('#hearts').textContent() === '3' && !(await visible('#loseScreen')), `${file}: a hit does nothing yet`)
  }

  if (step === 3) {
    await page.click('#loseScreen .againButton')
    await page.waitForTimeout(200)
    ok(await ev(() => running && hearts === 3 && timeLeft >= 29) && !(await visible("#loseScreen")), `${file}: 再玩一次 after losing → 3 hearts, 30 s`)
    await page.waitForTimeout(2300)
    const t = await ev(() => timeLeft)
    ok(t >= 27 && t <= 28 && await page.locator("#timer").textContent() === String(t), `${file}: the timer counts down (${t})`)
    await ev(() => { timeLeft = 1 })
    await page.waitForTimeout(1200)
    ok(await visible('#winScreen') && !(await ev(() => running)), `${file}: time 0 → win screen, game stops`)
    await shoot('real-win.png')
    await page.click('#winScreen .againButton')
    await page.waitForTimeout(200)
    ok(await ev(() => running && hearts === 3 && timeLeft >= 29 && player.x === 215) && !(await visible('#winScreen')), `${file}: 再玩一次 after winning resets everything`)
    // a busy moment for the cover and the STEP pictures
    await ev(() => {
      hearts = 2; heartsText.textContent = 2; timeLeft = 17; timerText.textContent = 17; player.x = 250
      const spots = [[40, 70], [180, 230], [330, 20], [400, 360]]
      rocks.length = 0
      for (const [x, y] of spots) rocks.push({ x, y, size: 50 })
      running = false   // freeze for the picture
    })
    await page.waitForTimeout(100)
    await shoot('real-play.png')
    fs.copyFileSync(out('real-play.png'), path.join(root, '..', '06-shooter-challenge', 'public', 'img', 'dodge-preview.png'))
  } else {
    await page.waitForTimeout(1200)
    ok(await page.locator('#timer').textContent() === '30', `${file}: the timer does not move yet`)
  }
}

await browser.close()
console.log(fails ? `\n${fails} FAILED` : '\nall passed')
process.exit(fails ? 1 : 0)
