// Tests the starter and the three rescue versions by playing them, measures how long a win takes for players who click
// 3, 4 or 5 times a second, and captures REAL screenshots for the slides (public/img/real-*.png).
// The game's own setInterval is switched off: the script calls everySecond() itself, so every run is the same.
// The bot clicks the coin (clickCoin) and, like most children, buys whatever pays back fastest as soon as it can pay;
// near the end it stops buying what would not pay back in time and saves for the goal.
// Run (repo root): npm run shots -w 13-clicker-upgrade   (run `npm run starter -w 13-clicker-upgrade` first)
import { chromium } from 'playwright-chromium'
import { pathToFileURL, fileURLToPath } from 'node:url'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = n => path.join(root, 'starter', n)
const out = n => path.join(root, 'public', 'img', n)
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'clicker-'))
// a copy of a game file with other numbers in the number table
const variant = (file, nums) => {
  let html = fs.readFileSync(src(file), 'utf8')
  for (const [k, v] of Object.entries(nums)) html = html.replace(new RegExp(`const ${k} = [\\d.]+;`), `const ${k} = ${v};`)
  const p = path.join(tmp, `${file}-${Object.values(nums).join('-')}.html`)
  fs.writeFileSync(p, html)
  return p
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 680, height: 640 }, deviceScaleFactor: 2 })
await page.addInitScript(() => { window.setInterval = () => 0 })   // the script calls everySecond() itself
const game = page.locator('#game')
let fails = 0
const ok = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) fails++ }
const settle = () => page.waitForTimeout(1600)   // let new workers / tools finish walking onto the line
const shoot = async name => { await page.mouse.move(0, 0); await game.screenshot({ path: out(name) }) }
const open = async file => { await page.goto(pathToFileURL(file).href); await page.click('#startBtn') }
const st = () => page.evaluate(() => ({ coins, workers, tools, clickPower, prices: { ...prices }, timeLeft, playing }))
const visible = sel => page.locator(`${sel}:not(.hidden)`).count().then(n => n === 1)
const click = n => page.evaluate(n => { for (let i = 0; i < n; i++) clickCoin() }, n)
const second = (n = 1) => page.evaluate(n => { for (let i = 0; i < n; i++) everySecond() }, n)
const clearPlus = () => page.evaluate(() => document.querySelectorAll('.plus').forEach(p => p.remove()))

// Play a whole game: c clicks a second; buy the item that pays back fastest whenever the money is there.
// Stops at `stopAt` seconds (for screenshots) or when the game ends. Returns seconds played and the counts.
const bot = (c, stopAt = 999) => page.evaluate(([c, stopAt]) => {
  let t = 0
  while (playing && t < stopAt) {
    for (let i = 0; i < c && playing; i++) {
      clickCoin()
      for (;;) {
        const w = workerEarn / prices.worker, k = c / prices.tool
        const name = w >= k ? 'worker' : 'tool'
        if (coins < prices[name] || 1 / Math.max(w, k) > timeLeft * 0.7) break   // too late to pay back: save instead
        buy(name)
      }
    }
    if (playing) { everySecond(); t++ }
    document.querySelectorAll('.plus').forEach(p => p.remove())
  }
  return { t: timeLimit - timeLeft, coins, workers, tools, won: coins >= goal }
}, [c, stopAt])

// ---- starter: clicking and fixed-price buying work, workers do not earn, timer loses
await page.goto(pathToFileURL(src('clicker-0.html')).href)
await shoot('real-start.png')
await page.click('#startBtn')
await click(25)
let s = await st()
ok(s.coins === 25, 'starter: 25 clicks → 25 coins')
await page.click('#buyWorker')
await page.click('#buyWorker')
s = await st()
ok(s.workers === 2 && s.coins === 5 && s.prices.worker === 10, 'starter: two workers cost 10 each, price stays 10')
await settle()
ok(await page.locator('#workerBelt .unit.ready').count() === 2, 'starter: two workers walked onto the production line')
await second(5)
s = await st()
ok(s.coins === 5 && s.timeLeft === 175, 'starter: 5 seconds pass, workers earn nothing, timer counts down')
ok(!(await page.locator('#workerLane.on').count()), 'starter: workers do not work (asleep 💤) because everySecond calls no showPlus')
await page.waitForTimeout(1400)
await click(3)
await clearPlus()
await shoot('real-starter.png')
await page.evaluate(() => { coins = 2 })
await page.click('#buyTool')
ok((await st()).tools === 0, 'starter: not enough money → nothing happens (no message yet)')
ok((await page.textContent('#message')) === '', 'starter: no 「還差」 message')
await page.evaluate(() => { timeLeft = 1 })
await second()
ok(await visible('#loseScreen'), 'starter: time runs out → lose screen')
ok((await page.innerHTML('#loseRecord')).includes('玩了 <b>180</b> 秒'), 'starter: lose screen shows the playtest record')
await shoot('real-lose.png')

// ---- rescue 1: workers earn every second
await open(src('rescue-1.html'))
await click(30)
for (let i = 0; i < 3; i++) await page.click('#buyWorker')
s = await st()
ok(s.workers === 3 && s.coins === 0, 'rescue 1: three workers bought')
await settle()
await second()
s = await st()
ok(s.coins === 15 && s.timeLeft === 179, 'rescue 1: one second → +15 (3 workers × 5)')
await second(2)
ok((await st()).coins === 45, 'rescue 1: three seconds → 45')
ok(await page.locator('#workerLane.on').count() === 1, 'rescue 1: the workers work when they earn (lane is on)')
await shoot('real-step1.png')
await page.evaluate(() => { timeLeft = 1 })
await second()
ok(await visible('#loseScreen'), 'rescue 1: time still runs out → lose screen')

// ---- rescue 2: prices grow, 「還差 N」
await open(src('rescue-2.html'))
await click(10)
await clearPlus()
await shoot('real-price-before.png')
await page.click('#buyWorker')
s = await st()
ok(s.prices.worker === 11 && s.coins === 0, 'rescue 2: buying a worker for 10 → next price 11 (10 × 1.1)')
await page.click('#buyWorker')
s = await st()
ok(s.workers === 1 && s.coins === 0, 'rescue 2: not enough money → no purchase, coins not negative')
ok((await page.textContent('#message')).includes('還差 11'), 'rescue 2: message 「還差 11 🪙」')
await clearPlus()
await settle()
await page.evaluate(() => showMessage('還差 11 ' + theme.coin))
await shoot('real-cant.png')
await page.evaluate(() => { coins = 500 })
const ladder = []
for (let i = 0; i < 6; i++) { ladder.push((await st()).prices.worker); await page.click('#buyWorker') }
ok(ladder.join() === '11,12,13,14,15,17', `rescue 2: price ladder with priceUp 1.1 = ${ladder.join(' → ')}`)
await page.evaluate(() => { coins = 64; updateScreen(); document.getElementById('message').textContent = '' })
await settle()
await shoot('real-price-after.png')
await page.evaluate(() => { coins = 1000 })
await page.click('#buyTool')
ok((await st()).prices.tool === 55 && (await st()).clickPower === 2, 'rescue 2: tool 50 → 55, click power 2')

// ---- balance: how long a win takes (the number table is the only difference)
const times = {}
for (const [name, file] of [['rescue-2 (priceUp 1.1)', src('rescue-2.html')], ['rescue-3 (priceUp 2)', src('rescue-3.html')],
  ['priceUp 1.5', variant('rescue-2.html', { priceUp: 1.5 })], ['workerEarn 1', variant('rescue-2.html', { workerEarn: 1 })],
  ['workerEarn 2', variant('rescue-2.html', { workerEarn: 2 })], ['workerPrice 50', variant('rescue-2.html', { workerPrice: 50 })],
  ['goal 10000', variant('rescue-2.html', { goal: 10000 })]]) {
  const row = []
  for (const c of [3, 4, 5]) {
    await open(file)
    const r = await bot(c)
    row.push(r.won ? `${r.t} s (👷${r.workers} 🔨${r.tools})` : `lose, ${r.coins} coins`)
    times[`${name} c${c}`] = r
  }
  console.log(`      ${name.padEnd(24)} 3/s: ${row[0]}   4/s: ${row[1]}   5/s: ${row[2]}`)
}
ok(times['rescue-2 (priceUp 1.1) c4'].won && times['rescue-2 (priceUp 1.1) c4'].t <= 80, 'balance: rescue 2 is too easy (4 clicks/s wins in 80 s or less)')
ok(times['rescue-3 (priceUp 2) c4'].won && times['rescue-3 (priceUp 2) c4'].t >= 120, 'balance: rescue 3 takes 2 minutes or more at 4 clicks/s')
ok(times['rescue-3 (priceUp 2) c5'].won, 'balance: rescue 3 can be won at 5 clicks/s')

// screenshots of a win (rescue 2, too easy) and of the finished game mid-play
await open(src('rescue-2.html'))
await bot(4)
ok(await visible('#winScreen'), 'rescue 2: the bot wins → win screen with record')
await shoot('real-win.png')
ok(await page.locator('#workerBelt .unit').count() === 14 && (await page.textContent('#workerBelt .more')).startsWith('+'), 'rescue 2: more than 14 workers → 14 drawn and 「+N」')
await page.click('#winScreen .againBtn')
ok(await page.locator('#workerBelt .unit').count() === 0 && await page.locator('#toolBelt .unit').count() === 0, 'replay: the production lines are empty again')
await open(src('rescue-3.html'))
await bot(4, 60)
await settle()
await second()
await click(2)
await page.evaluate(() => document.querySelectorAll('.plus').forEach((p, i) => i > 1 && p.remove()))
await shoot('real-full.png')
await open(src('rescue-3.html'))
await bot(3)
await shoot('real-win-3.png')

await browser.close()
console.log(fails ? `${fails} FAILED` : 'all checks passed')
process.exit(fails ? 1 : 0)
