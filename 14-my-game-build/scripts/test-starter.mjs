// Plays the starter files in a real browser. Run (repo root): node 14-my-game-build/scripts/test-starter.mjs
import { chromium } from 'playwright-chromium'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'starter')
const br = await chromium.launch()
let bad = 0
const check = (name, ok) => { console.log(ok ? 'PASS' : 'FAIL', name); if (!ok) bad++ }
const vis = (p, id) => p.$eval('#' + id, e => !e.classList.contains('hidden'))

for (const f of ['blank-game.html', 'rescue-1.html']) {
  const p = await br.newPage({ viewport: { width: 700, height: 600 } })
  const errs = []; p.on('pageerror', e => errs.push(e.message))
  await p.goto('file:///' + path.join(dir, f).replace(/\\/g, '/'))
  check(f + ' start screen shown', await vis(p, 'startScreen'))
  await p.click('#startBtn')
  check(f + ' start screen hidden after 開始', !(await vis(p, 'startScreen')))
  if (f === 'blank-game.html') {
    await p.evaluate(() => endGame(true)); check(f + ' win screen', await vis(p, 'winScreen'))
    await p.click('#winScreen .againBtn'); check(f + ' replay from win', !(await vis(p, 'winScreen')))
    await p.evaluate(() => endGame(false)); check(f + ' lose screen', await vis(p, 'loseScreen'))
    await p.click('#loseScreen .againBtn'); check(f + ' replay from lose', !(await vis(p, 'loseScreen')))
  } else {
    // lose: stand still in a corner, rocks eventually hit? use catX at far left and wait until over; fall back to forcing lives
    await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(500); await p.keyboard.up('ArrowLeft')
    check(f + ' cat moves left', await p.evaluate(() => catX) < 260)
    await p.evaluate(() => { lives = 1; spawn(); items[items.length-1].kind='rock'; items[items.length-1].x = catX - 18 + 22; items[items.length-1].y = 300 })
    await p.waitForTimeout(800)
    check(f + ' lose screen after lives 0', await vis(p, 'loseScreen'))
    await p.click('#loseScreen .againBtn')
    check(f + ' replay resets score and lives', await p.evaluate(() => score === 0 && lives === 3))
    await p.evaluate(() => { score = 9; spawn(); const it = items[items.length-1]; it.kind='star'; it.x = catX - 18 + 22; it.y = 300 })
    await p.waitForTimeout(800)
    check(f + ' win screen after 10 stars', await vis(p, 'winScreen'))
  }
  check(f + ' no page errors ' + errs.join(';'), errs.length === 0)
  await p.close()
}
await br.close()
process.exit(bad ? 1 : 0)
