// Tests the starter and the three rescue versions by playing them, and captures REAL screenshots for the slides
// (public/img/real-*.png). The ship URL (the teacher's example GIF on GitHub) is answered from scripts/example-ship.gif,
// so the test needs no network.
// Run (repo root): npm run starter -w 06-shooter-challenge && npm run shots -w 06-shooter-challenge
import { chromium } from 'playwright-chromium'
import { pathToFileURL, fileURLToPath } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = n => pathToFileURL(path.join(root, 'starter', n)).href
const out = n => path.join(root, 'public', 'img', n)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 700, height: 900 }, deviceScaleFactor: 1.5 })
await page.route('https://github.com/**', r => r.fulfill({ body: fs.readFileSync(path.join(root, 'scripts', 'example-ship.gif')), contentType: 'image/gif' }))
const game = page.locator('.game-container')
let fails = 0
const ok = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) fails++ }
const shoot = async name => { await page.mouse.move(0, 0); await game.screenshot({ path: out(name) }) }
const visible = sel => page.locator(sel).isVisible()
const ev = f => page.evaluate(f)
// put an enemy right above the ship and fire: one sure hit
const hitEnemy = async () => {
  await ev(() => { const e = getEnemy(); Object.assign(e, { x: player.x + 5, y: player.y - 90, width: 40, height: 40, speed: 0 }); enemies.push(e) })
  await page.keyboard.press('Space')
  await page.waitForTimeout(400)
}
// put an enemy on the ship: one sure crash
const crash = async () => {
  await ev(() => { const e = getEnemy(); Object.assign(e, { x: player.x, y: player.y, width: 40, height: 40, speed: 0 }); enemies.push(e) })
  await page.waitForTimeout(300)
}

for (const [file, step] of [['space-shooter-0.html', 0], ['rescue-1.html', 1], ['rescue-2.html', 2], ['rescue-3.html', 3]]) {
  await page.goto(src(file))
  await page.waitForTimeout(300)
  ok(await visible('#startScreen') && !(await visible('#winScreen')) && !(await visible('#loseScreen')), `${file}: opens on the start screen only`)
  ok(await page.locator('#waveText').textContent() === '第 1 波', `${file}: shows 第 1 波`)

  await page.waitForTimeout(4300)   // the first enemy comes after 3 s
  const n = await ev(() => enemies.length)
  ok(step >= 1 ? n === 0 : n >= 1, `${file}: before 開始 the enemies ${step >= 1 ? 'wait' : 'already fly (the bug students find)'} (${n})`)
  if (step === 0) await shoot('real-start.png')
  if (step === 1) await shoot('real-step1-start.png')
  await page.keyboard.press('Space')
  ok(step >= 1 ? await ev(() => bullets.length) === 0 : true, `${file}: space before 開始 does not shoot`)
  await page.waitForTimeout(300)
  ok(await ev(() => spaceshipImage.naturalWidth > 0) === (step >= 1), `${file}: ship picture ${step >= 1 ? 'loaded' : 'not set yet (🚀 instead)'}`)
  ok(await ev(() => document.scrollingElement.scrollTop) === 0, `${file}: space does not scroll the page`)

  await ev(() => { enemies.length = 0; lives = 3; livesText.textContent = 3 })
  await page.click('#startButton')
  await page.waitForTimeout(200)
  ok(!(await visible('#startScreen')), `${file}: 開始 hides the start screen`)
  await page.keyboard.press('Space')
  await page.waitForTimeout(50)
  ok(await ev(() => bullets.length) >= 1, `${file}: after 開始 space shoots`)
  await page.keyboard.down('ArrowLeft'); await page.waitForTimeout(300); await page.keyboard.up('ArrowLeft')
  ok(await ev(() => player.x) < 225, `${file}: ArrowLeft moves the ship`)
  ok(await ev(() => document.activeElement.id) !== 'restartButton', `${file}: focus is not on Restart`)

  if (step >= 2) {
    // keep the sky empty while waiting, so nobody loses lives before the score checks
    await ev(() => { window.__clear = setInterval(() => { enemies.length = 0 }, 100) })
    await page.waitForTimeout(10300)
    await ev(() => clearInterval(window.__clear))
    ok(await ev(() => wave) === 2 && await page.locator('#waveText').textContent() === '第 2 波', `${file}: after 10 s → 第 2 波`)
    ok(await ev(() => { createEnemy(); return enemies[enemies.length - 1].speed }) === 2.5, `${file}: new enemies are faster (2.5)`)
  }

  await ev(() => { enemies.length = 0; lives = 3; livesText.textContent = 3; score = 19; scoreText.textContent = 19 })
  await hitEnemy()
  ok(await ev(() => score) === 20, `${file}: a bullet hit gives +1 (20)`)
  ok(step >= 3 ? await visible('#winScreen') && await ev(() => gameOver) : !(await visible('#winScreen')) && !(await ev(() => gameOver)),
    `${file}: 20 points → ${step >= 3 ? 'win screen, game stops' : 'nothing (no win yet)'}`)
  if (step >= 3) {
    ok(await page.locator('#winScore').textContent() === '20', `${file}: win screen shows the score`)
    const b0 = await ev(() => bullets.length)
    await page.keyboard.press('Space')
    ok(await ev(() => bullets.length) === b0, `${file}: no shooting after the win`)
    await shoot('real-win.png')
    await page.click('#winScreen .againButton')
  } else {
    await page.click('#restartButton')
  }
  await page.waitForTimeout(200)
  ok(await ev(() => score === 0 && lives === 3 && !gameOver) && !(await visible('#winScreen')), `${file}: replay → score 0, lives 3`)
  if (step >= 2) ok(await ev(() => wave === 1 && enemySpeed === 2) && await page.locator('#waveText').textContent() === '第 1 波', `${file}: replay → 第 1 波, speed 2`)

  await ev(() => { enemies.length = 0; lives = 1; livesText.textContent = 1 })
  await crash()
  ok(await ev(() => lives <= 0 && gameOver), `${file}: crash at 1 life → game over`)
  ok(step >= 3 ? await visible('#loseScreen') : !(await visible('#loseScreen')), `${file}: lose screen ${step >= 3 ? 'shown' : 'not used (canvas GAME OVER)'}`)
  if (step === 0) await shoot('real-gameover-canvas.png')
  if (step >= 3) await shoot('real-lose.png')
  await page.click(step >= 3 ? '#loseScreen .againButton' : '#restartButton')
  await page.waitForTimeout(200)
  ok(await ev(() => lives === 3 && !gameOver) && !(await visible('#loseScreen')), `${file}: replay after losing`)

  if (step === 3) {
    // a busy moment for the cover and the STEP pictures
    await ev(() => {
      wave = 3; enemySpeed = 3; waveText.textContent = '第 3 波'; score = 12; scoreText.textContent = 12; lives = 2; livesText.textContent = 2
      enemies.length = 0
      for (const [x, y] of [[40, 60], [160, 180], [300, 30], [420, 250], [250, 340]]) { const e = getEnemy(); Object.assign(e, { x, y, width: 40, height: 40, speed: 0 }); enemies.push(e) }
      player.x = 230
    })
    for (let i = 0; i < 3; i++) { await page.keyboard.press('Space'); await page.waitForTimeout(110) }
    await shoot('real-play.png')
  }
}

await browser.close()
console.log(fails ? `\n${fails} FAILED` : '\nall passed')
process.exit(fails ? 1 : 0)
