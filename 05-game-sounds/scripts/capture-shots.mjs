// Tests the starter and the three rescue versions by playing them, and captures REAL screenshots for the slides
// (public/img/real-*.png). Sound URLs (the teacher's sound pack on GitHub) are answered from sound-pack/, so the test
// works before the pack is uploaded; every Audio.play() is logged, so the test can check which sound played when.
// Run (repo root): npm run starter -w 05-game-sounds && npm run shots -w 05-game-sounds
import { chromium } from 'playwright-chromium'
import { pathToFileURL, fileURLToPath } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = n => pathToFileURL(path.join(root, 'starter', n)).href
const out = n => path.join(root, 'public', 'img', n)

const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 940, height: 860 }, deviceScaleFactor: 1.5 })
await page.route('https://github.com/**', r => {
  const file = path.join(root, 'sound-pack', path.basename(new URL(r.request().url()).pathname))
  return fs.existsSync(file) ? r.fulfill({ body: fs.readFileSync(file), contentType: 'audio/wav' }) : r.fulfill({ status: 404 })
})
await page.addInitScript(() => {
  window.__plays = []
  const play = HTMLMediaElement.prototype.play
  HTMLMediaElement.prototype.play = function () { window.__plays.push(this.src.split('/').pop()); return play.call(this).catch(() => {}) }
  const pause = HTMLMediaElement.prototype.pause
  HTMLMediaElement.prototype.pause = function () { window.__plays.push('pause:' + this.src.split('/').pop()); return pause.call(this) }
})
const game = page.locator('#game')
let fails = 0
const ok = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) fails++ }
const shoot = async name => { await page.mouse.move(0, 0); await game.screenshot({ path: out(name) }) }
const visible = sel => page.locator(sel).isVisible()
const plays = () => page.evaluate(() => window.__plays.splice(0))
// end the game now with this many goals (instead of playing 60 seconds)
const finish = goals => page.evaluate(g => { score = g; scoreText.textContent = g; timeLeft = 0.01 }, goals).then(() => page.waitForTimeout(300))
const kick = async () => { await page.keyboard.press('Space'); await page.waitForTimeout(150) }

for (const [file, step] of [['super-striker-0.html', 0], ['rescue-1.html', 1], ['rescue-2.html', 2], ['rescue-3.html', 3]]) {
  await page.goto(src(file))
  await page.waitForTimeout(300)
  ok(await visible('#startScreen') && !(await visible('#winScreen')) && !(await visible('#loseScreen')), `${file}: opens on the start screen only`)
  const t0 = await page.evaluate(() => timeLeft)
  await page.waitForTimeout(1200)
  ok(await page.evaluate(() => timeLeft) === t0 && !(await page.evaluate(() => running)), `${file}: time does not run before 開始`)
  await kick()
  ok(!(await page.evaluate(() => ball.moving)), `${file}: space before 開始 does not kick`)
  ok((await plays()).length === 0, `${file}: no sound before 開始`)
  if (step === 0) await shoot('real-start.png')

  await page.click('#startButton')
  await page.waitForTimeout(200)
  ok(!(await visible('#startScreen')) && await page.evaluate(() => running), `${file}: 開始 hides the start screen and starts the game`)
  let p = await plays()
  ok(step >= 1 ? p.includes('bgm-1.wav') : p.length === 0, `${file}: music on 開始: ${step >= 1 ? 'yes' : 'none'} (${p.join(',')})`)
  ok(step >= 1 ? await page.evaluate(() => bgm.loop === true) : true, `${file}: music loops`)

  await kick()
  p = await plays()
  ok(step >= 3 ? p.filter(x => x === 'kick-1.wav').length === 1 : !p.includes('kick-1.wav'), `${file}: one kick sound per kick (${p.join(',')})`)
  await kick(); await kick()   // ball still flying: no extra kick, no extra sound
  p = await plays()
  ok(!p.includes('kick-1.wav'), `${file}: no kick sound while the ball is flying (${p.join(',')})`)
  await page.waitForTimeout(1500)
  if (step === 0) await shoot('real-play.png')

  await finish(5)
  ok(await visible('#winScreen') && !(await visible('#loseScreen')), `${file}: 5 goals at time-up → win screen`)
  p = await plays()
  ok((step >= 1 ? p.includes('pause:bgm-1.wav') : true) && (step >= 2 ? p.filter(x => x === 'win-1.wav').length === 1 : !p.includes('win-1.wav')),
    `${file}: win → music stops, win sound once (${p.join(',')})`)
  await page.waitForTimeout(800)
  ok(!(await plays()).length, `${file}: nothing plays again after the win`)
  if (step === 0) await shoot('real-win.png')

  await page.click('#winScreen .againButton')
  await page.waitForTimeout(200)
  ok(!(await visible('#winScreen')) && await page.evaluate(() => running && score === 0 && timeLeft > 59), `${file}: 再玩一次 resets score and time`)
  p = await plays()
  ok(step >= 1 ? p.includes('bgm-1.wav') : p.length === 0, `${file}: music again after 再玩一次 (${p.join(',')})`)
  await finish(2)
  ok(await visible('#loseScreen'), `${file}: 2 goals at time-up → lose screen`)
  p = await plays()
  ok(step >= 2 ? p.filter(x => x === 'lose-1.wav').length === 1 && !p.includes('win-1.wav') : !p.includes('lose-1.wav'), `${file}: lose sound once (${p.join(',')})`)
  if (step === 0) await shoot('real-lose.png')
  await page.click('#loseScreen .againButton')
  await finish(6)
  p = await plays()
  ok(step >= 2 ? p.includes('win-1.wav') : true, `${file}: second game can still win with a sound (${p.join(',')})`)
}

await browser.close()
console.log(fails ? `\n${fails} FAILED` : '\nall passed')
process.exit(fails ? 1 : 0)
