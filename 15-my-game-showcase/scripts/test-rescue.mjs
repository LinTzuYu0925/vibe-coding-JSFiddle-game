// Plays public/rescue/catch.html with a finger-style press. Run (repo root): node 15-my-game-showcase/scripts/test-rescue.mjs
import { chromium } from 'playwright-chromium'
const br = await chromium.launch()
let bad = 0
const check = (n, ok) => { console.log(ok ? 'PASS' : 'FAIL', n); if (!ok) bad++ }
const p = await br.newPage({ viewport: { width: 820, height: 700 }, hasTouch: true })
const errs = []; p.on('pageerror', e => errs.push(e.message))
await p.goto(new URL('../public/rescue/catch.html', import.meta.url).href)
const vis = id => p.$eval('#' + id, e => !e.classList.contains('hidden'))
const x = () => p.evaluate(() => catX)
check('start screen', await vis('startScreen'))
await p.tap('#startBtn')
check('game starts by tap', !(await vis('startScreen')))
const b = await p.locator('#play').boundingBox()
const hold = async f => { await p.mouse.move(b.x + b.width * f, b.y + 150); await p.mouse.down(); await p.waitForTimeout(300); await p.mouse.up() }
await hold(.2); const l = await x(); check('left half moves left', l < 260)
await hold(.8); const r = await x(); check('right half moves right', r > l)
await p.waitForTimeout(150); check('stops after letting go', (await x()) === (await p.waitForTimeout(150), await x()))
await p.evaluate(() => { score = goal }); await p.waitForTimeout(200); check('win screen', await vis('winScreen'))
await p.tap('#winScreen .againBtn'); check('replay resets', await p.evaluate(() => score === 0 && lives === 3))
await p.evaluate(() => { lives = 0 }); await p.waitForTimeout(200); check('lose screen', await vis('loseScreen'))
check('no page errors ' + errs, !errs.length)
await br.close(); process.exit(bad ? 1 : 0)
