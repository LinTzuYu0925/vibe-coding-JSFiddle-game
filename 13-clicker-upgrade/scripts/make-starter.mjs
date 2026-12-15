// Builds the playable game files from starter/parts/ (one shared HTML + CSS, shared JS, versions of everySecond and buy).
//   starter/clicker-0.html  starter fiddle (what students fork): clicking and buying at a fixed price work,
//                           the 180-second timer and win / lose work; workers do not earn yet
//   starter/rescue-1.html   + STEP 1 done: every second each worker earns workerEarn coins
//   starter/rescue-2.html   + STEP 2 done: prices grow (× priceUp), 「還差 N 🪙」 when you can't pay; numbers still too easy
//   starter/rescue-3.html   + STEP 3 done: priceUp 2 instead of 1.1 (= the finished game)
// The number table (workerPrice 10, workerEarn 5, toolPrice 50, priceUp 1.1) is deliberately too easy: see NOTES.md.
// To make a fiddle: paste the part under "CSS 窗格" into CSS, the <div id="game"> block into HTML,
// and the part under "JavaScript 窗格" into JavaScript.
// Run (repo root): npm run starter -w 13-clicker-upgrade
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'starter')
const read = n => fs.readFileSync(path.join(dir, 'parts', n), 'utf8').replace(/\r\n/g, '\n').trimEnd()
const page = read('page.html')
const base = read('js-base.js')
const nums = { WP: '10', WE: '5', TP: '50' }
const make = (title, status, pu, every, buy) => {
  let js = base.replace('/*TITLE*/', title).replace('/*STATUS*/', status).replace('/*PU*/', pu)
  for (const [k, v] of Object.entries(nums)) js = js.replace(`/*${k}*/`, v)
  return js.replace('/*EVERY*/', () => read(every)).replace('/*BUY*/', () => read(buy))
}
const versions = {
  'clicker-0.html': make('點點工廠：起始遊戲', '// 現在：按「開始」後，點 🪙 會加金幣，買得到 👷 和 🔨（價格不會變），180 秒到了就輸。\n// 還不會：工人賺錢、越買越貴、錢不夠時告訴你還差多少。', '1.1', 'every-0.js', 'buy-0.js'),
  'rescue-1.html': make('點點工廠：救援 1（STEP 1 完成：工人每秒賺）', '// 現在：每一秒，每個工人賺 workerEarn 個金幣。\n// 還不會：越買越貴、錢不夠時告訴你還差多少。', '1.1', 'every-1.js', 'buy-0.js'),
  'rescue-2.html': make('點點工廠：救援 2（STEP 2 完成：越買越貴）', '// 現在：每買一次，價格 × priceUp；錢不夠會說「還差 N」。\n// 數字表還是太簡單：STEP 3 用試玩的數字請 AI 調。', '1.1', 'every-1.js', 'buy-2.js'),
  'rescue-3.html': make('點點工廠：救援 3（STEP 3 完成 = 完整版）', '// 完整版：priceUp 從 1.1 改成 2（每買一次，價格變 2 倍），大約 2 分半才存得到 5000。', '2', 'every-1.js', 'buy-2.js'),
}
for (const [name, js] of Object.entries(versions)) {
  if (/\/\*[A-Z]+\*\//.test(js)) throw new Error(`${name}: placeholder left`)
  fs.writeFileSync(path.join(dir, name), page.replace('/*JS*/', () => js) + '\n')
  console.log(`${name}: JavaScript ${js.split('\n').length} lines`)
}
