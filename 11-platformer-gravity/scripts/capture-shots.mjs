// Tests the starter, the three rescue versions and the 跳太低 version by playing them, checks that both levels can be
// finished over a range of feel numbers, and captures REAL screenshots for the slides (public/img/real-*.png).
// The game loop is stepped by hand (requestAnimationFrame is switched off), so every run is the same.
// A route to the flag is found by a search that calls the game's own updatePlayer / moveEnemies / checkThings.
// Run (repo root): npm run shots -w 11-platformer-gravity   (run `npm run starter -w 11-platformer-gravity` first)
import { chromium } from 'playwright-chromium'
import { pathToFileURL, fileURLToPath } from 'node:url'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = n => path.join(root, 'starter', n)
const out = n => path.join(root, 'public', 'img', n)
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'plat-'))
// a copy of a game file with other feel numbers
const variant = (file, { jump, gravity }) => {
  let html = fs.readFileSync(src(file), 'utf8')
  if (jump != null) html = html.replace(/const jumpPower = [\d.]+;/, `const jumpPower = ${jump};`)
  if (gravity != null) html = html.replace(/const gravity = [\d.]+;/, `const gravity = ${gravity};`)
  const p = path.join(tmp, `${file}-${jump}-${gravity}.html`)
  fs.writeFileSync(p, html)
  return p
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 720, height: 640 }, deviceScaleFactor: 2 })
await page.addInitScript(() => { window.requestAnimationFrame = () => 0 })   // step the loop by hand
const game = page.locator('#game')
let fails = 0
const ok = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) fails++ }
const shoot = async name => { await page.evaluate(() => draw()); await page.mouse.move(0, 0); await game.screenshot({ path: out(name) }) }
const open = async file => { await page.goto(pathToFileURL(file).href); await page.click('#startBtn') }
const st = () => page.evaluate(() => ({ x: player.x, y: player.y, vy: player.vy, onGround, level, hearts, score, playing, timeLeft }))
const visible = sel => page.locator(`${sel}:not(.hidden)`).count().then(n => n === 1)
// hold some keys for n frames
const run = (n, k = {}) => page.evaluate(([n, k]) => {
  keys.left = !!k.left; keys.right = !!k.right; keys.jump = !!k.jump
  for (let i = 0; i < n && playing; i++) gameLoop()
  keys.left = keys.right = keys.jump = false
}, [n, k])
// highest point (smallest y) of one jump from where the player stands
const jumpPeak = () => page.evaluate(() => {
  let top = player.y
  keys.jump = true; gameLoop(); keys.jump = false
  for (let i = 0; i < 200; i++) { gameLoop(); top = Math.min(top, player.y); if (onGround) break }
  return top
})

// Search for key presses (3 frames each) from the current state until the level goes up or the game is won.
// Returns the list of moves, or null. Losing a heart is a dead end.
const solve = () => page.evaluate(() => {
  const acts = [{}, { right: 1 }, { left: 1 }, { jump: 1 }, { jump: 1, right: 1 }, { jump: 1, left: 1 }]
  const save = () => JSON.stringify({ player, onGround, level, hearts, score, playing, coins, enemies })
  const load = s => {
    const o = JSON.parse(s)
    Object.assign(player, o.player); onGround = o.onGround; level = o.level; hearts = o.hearts; score = o.score
    playing = o.playing; coins = o.coins; enemies = o.enemies; platforms = levels[level].platforms
    flag = { x: levels[level].flag.x, y: levels[level].flag.y, w: 30, h: 44 }
  }
  const quiet = { showMessage, updateTop, winGame, loseGame }
  let won = false
  showMessage = () => {}; updateTop = () => {}; winGame = () => { playing = false; won = true }; loseGame = () => { playing = false }
  const start = save(), startLevel = level, startHearts = hearts
  const q = [[start, []]], seen = new Set()
  let found = null
  for (let i = 0; i < q.length && i < 400000 && !found; i++) {
    const [s, path] = q[i]
    for (let a = 0; a < acts.length; a++) {
      load(s); won = false
      Object.assign(keys, { left: false, right: false, jump: false }, acts[a])
      for (let f = 0; f < 3 && playing; f++) { updatePlayer(); moveEnemies(); checkThings() }
      if (hearts < startHearts) continue
      if (won || level > startLevel) { found = [...path, a]; break }
      if (!playing) continue
      const k = [Math.round(player.x / 4), Math.round(player.y / 4), Math.round(player.vy), onGround, enemies.map(e => Math.round(e.x / 8)).join()].join()
      if (seen.has(k)) continue
      seen.add(k); q.push([save(), [...path, a]])
    }
  }
  load(start)
  Object.assign(window, quiet)
  return found
})
const play = moves => page.evaluate(moves => {
  const acts = [{}, { right: 1 }, { left: 1 }, { jump: 1 }, { jump: 1, right: 1 }, { jump: 1, left: 1 }]
  for (const a of moves) {
    Object.assign(keys, { left: false, right: false, jump: false }, acts[a])
    for (let f = 0; f < 3 && playing; f++) gameLoop()
  }
  Object.assign(keys, { left: false, right: false, jump: false })
}, moves)
// play from the current state to the end of the level; returns true when a route was found
const finishLevel = async () => { const m = await solve(); if (m) await play(m); return !!m }

// ---- starter: falls, walks, no jump, walks on air over holes, platforms do nothing, timer loses
await page.goto(pathToFileURL(src('platform-0.html')).href)
await shoot('real-start.png')
await page.click('#startBtn')
await run(40)
let s = await st()
ok(s.y === 290 && s.onGround, 'starter: the frog falls and stands on the ground (y 290)')
await shoot('real-starter.png')
await run(20, { jump: 1 })
ok((await st()).y === 290, 'starter: jump does nothing')
await run(58, { right: 1 })      // x 30 → 262: over the first hole
s = await st()
ok(s.x > 260 && s.x < 300 && s.y === 290, 'starter: walks over the hole on air (no hole yet)')
await shoot('real-starter-air.png')
await run(200, { right: 1 })
ok(await page.evaluate(() => playing), 'starter: walking to the right edge does not win (the flag is too high)')
await page.evaluate(() => { timeLeft = 1 })
await page.waitForTimeout(1100)
ok(await visible('#loseScreen') && (await page.textContent('#loseText')).includes('時間到'), 'starter: time runs out → lose screen 「時間到了」')
await shoot('real-lose-time.png')

// ---- rescue 1: jump from the ground only, flag reachable with jumpPower 13
await open(src('rescue-1.html'))
await run(40)
await run(1, { jump: 1 })
await run(10)
s = await st()
ok(s.y < 220 && !s.onGround, 'rescue 1: jump goes up')
const y1 = s.y
const vyBefore = s.vy
await run(1, { jump: 1 })
ok(Math.abs((await st()).vy - (vyBefore + 0.6)) < 0.01, 'rescue 1: pressing jump in the air does not jump again (only gravity changes the speed)')
await run(6)
await shoot('real-step1-jump.png')
await run(60)
ok((await st()).onGround && (await st()).y === 290, 'rescue 1: lands back on the ground')
ok(await finishLevel() && await visible('#winScreen'), 'rescue 1: the flag can be reached → win')
// jump heights for the feel-number page and STEP 1 check
for (const j of [7, 8, 10, 11, 12, 13, 16]) {
  await open(variant('rescue-1.html', { jump: j }))
  await run(40)
  const peak = await jumpPeak()
  await open(variant('rescue-1.html', { jump: j }))
  await run(40)
  const reach = await finishLevel()
  console.log(`      rescue 1, jumpPower ${j}: jumps ${Math.round(290 - peak)} px, flag ${reach ? 'reachable' : 'NOT reachable'}`)
  if (j <= 10) ok(!reach, `rescue 1, jumpPower ${j}: flag cannot be reached (feel numbers must be tuned)`)
  if (j >= 12) ok(reach, `rescue 1, jumpPower ${j}: flag can be reached`)
}
// the starter's jumpPower 7 after STEP 1: the highest jump stays below the flag
await open(variant('rescue-1.html', { jump: 7 }))
await run(40, { right: 1 })
await run(80, { right: 1 })
await run(1, { jump: 1 })
await run(11)
await shoot('real-step1-low.png')

// ---- rescue 2: platforms, holes cost a heart, 0 hearts → lose
await open(src('rescue-2.html'))
await run(40)
await run(10, { right: 1 })          // x 70
await run(1, { jump: 1, right: 1 })
await run(19, { right: 1 })          // x ≈ 150, over the first platform
await run(30)
s = await st()
ok(s.onGround && s.y === 250 - 30, 'rescue 2: lands on the first platform (y 220)')
await shoot('real-platform.png')
await run(30, { right: 1 })          // off the platform, down to the floor, into the first hole
await run(60)
s = await st()
ok(s.hearts === 2 && s.x === 30, 'rescue 2: falling into the hole → 2 hearts, back at the start')
ok((await page.textContent('#message')).includes('❤️'), 'rescue 2: message says a heart was lost')
await shoot('real-hole.png')
await page.evaluate(() => { hearts = 1 })
await run(60, { right: 1 }); await run(60)
ok(await visible('#loseScreen') && (await page.textContent('#loseText')).includes('愛心'), 'rescue 2: last heart lost → lose screen 「愛心用完了」')
await shoot('real-lose-hearts.png')
await page.click('#loseScreen .againBtn')
s = await st()
ok(s.hearts === 3 && s.score === 0 && s.playing, 'rescue 2: replay → 3 hearts, score 0')
await run(40)
ok(await finishLevel() && await visible('#winScreen'), 'rescue 2: the flag platform can be reached → win (level 1 only)')
// from below: jumping up under a platform passes through it
await open(src('rescue-2.html'))
await run(40)
await run(25, { right: 1 })          // x ≈ 130: under the first platform
await run(1, { jump: 1 })
let minY = 999
for (let i = 0; i < 30; i++) { await run(1); minY = Math.min(minY, (await st()).y) }
ok(minY < 250 - 30, 'rescue 2: jumping from below passes up through the platform')

// ---- rescue 3: level 2 and the enemy
await open(src('rescue-3.html'))
await run(40)
await run(30, { right: 1 })
await shoot('real-full.png')
await open(src('rescue-3.html'))
await run(40)
ok(await finishLevel(), 'rescue 3: level 1 can be finished')
s = await st()
ok(s.level === 1 && s.playing && (await page.textContent('#levelNum')) === '2', 'rescue 3: the flag loads level 2 (top shows 第 2 關)')
await run(20)
await shoot('real-level2.png')
// walk into the enemy
await page.evaluate(() => { enemies[0].x = 110; enemies[0].dir = -1; enemies[0].left = 0 })
await page.evaluate(() => { keys.right = true; for (let i = 0; i < 60 && hearts === 3; i++) gameLoop(); keys.right = false })
s = await st()
ok(s.hearts === 2 && s.x === 30, 'rescue 3: touching 👾 → 2 hearts, back at the start')
await shoot('real-enemy-hit.png')
await open(src('rescue-3.html'))
await run(40)
await finishLevel(); await run(10)
ok(await finishLevel() && await visible('#winScreen'), 'rescue 3: level 2 can be finished → win')
await shoot('real-win.png')

// both levels over a range of feel numbers (students choose their own numbers)
for (const v of [{ jump: 11 }, { jump: 12 }, { jump: 15 }, { jump: 18 }, { jump: 13, gravity: 0.4 }, { jump: 13, gravity: 0.8 }]) {
  await open(variant('rescue-3.html', v))
  await run(40)
  const a = await finishLevel()
  await run(10)
  const b = a && await finishLevel()
  ok(b && await visible('#winScreen'), `rescue 3, jumpPower ${v.jump}${v.gravity ? `, gravity ${v.gravity}` : ''}: both levels can be finished`)
}

// ---- 跳太低 version (slide 2): cannot get onto the platforms
await open(src('lowjump.html'))
await run(40)
ok(!(await finishLevel()), 'lowjump: the flag cannot be reached')
await open(src('lowjump.html'))
await run(40)
await run(8, { right: 1 })           // x 62: just left of the first platform (x 100, 70 px up)
await run(1, { jump: 1 })
await run(11)                        // top of the jump: feet still below the platform
ok((await st()).y + 30 > 250, 'lowjump: at the top of the jump the feet are still below the first platform')
await shoot('real-lowjump.png')

await browser.close()
fs.rmSync(tmp, { recursive: true, force: true })
console.log(fails ? `\n${fails} FAILED` : '\nall passed')
process.exit(fails ? 1 : 0)
