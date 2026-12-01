// Builds the playable game files from starter/parts/ (one shared HTML + CSS, shared JS, versions of updatePlayer and checkThings).
//   starter/platform-0.html  starter fiddle (what students fork): falls and walks, cannot jump; platforms and holes do nothing
//   starter/rescue-1.html    + STEP 1 done: jump only from the ground, feel numbers tuned (jumpPower 13)
//   starter/rescue-2.html    + STEP 2 done: platforms are solid from above, falling into a hole costs a heart
//   starter/rescue-3.html    + STEP 3 done: the flag loads level 2, the enemy costs a heart (= the finished game)
//   starter/lowjump.html     rescue 3 with jumpPower 8: the 「跳太低」 version the teacher plays on slide 2
// To make a fiddle: paste the part under "CSS 窗格" into CSS, the <div id="game"> block into HTML,
// and the part under "JavaScript 窗格" into JavaScript.
// Run (repo root): npm run starter -w 11-platformer-gravity
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'starter')
const read = n => fs.readFileSync(path.join(dir, 'parts', n), 'utf8').replace(/\r\n/g, '\n').trimEnd()
const page = read('page.html')
const base = read('js-base.js')
const make = (title, status, jump, update, check) =>
  base.replace('/*TITLE*/', title).replace('/*STATUS*/', status).replace('/*JUMP*/', jump)
    .replace('/*UPDATE*/', () => read(update)).replace('/*CHECK*/', () => read(check))
const versions = {
  'platform-0.html': make('跳跳平台：起始遊戲', '// 現在：按「開始」後，🐸 會掉到地上、會左右走，吃得到 🪙，60 秒到了就輸。\n// 還不會：跳、站上平台、掉進洞、第 2 關、敵人。', '7', 'update-0.js', 'check-0.js'),
  'rescue-1.html': make('跳跳平台：救援 1（STEP 1 完成：會跳，手感調好了）', '// 現在：會跳，只有站在地上才能跳；跳得夠高，碰得到 🏁。\n// 還不會：站上平台、掉進洞（現在腳下是一條看不見的平地）、第 2 關、敵人。', '13', 'update-1.js', 'check-0.js'),
  'rescue-2.html': make('跳跳平台：救援 2（STEP 2 完成：站上平台、掉進洞）', '// 現在：平台站得上去，掉進洞少一顆 ❤️，沒有 ❤️ 就輸。\n// 還不會：第 2 關、敵人（碰到 🏁 就贏了）。', '13', 'update-2.js', 'check-0.js'),
  'rescue-3.html': make('跳跳平台：救援 3（STEP 3 完成 = 完整版：兩關、敵人）', '// 完整版：碰到 🏁 去第 2 關，第 2 關的 🏁 才贏；碰到 👾 少一顆 ❤️。', '13', 'update-2.js', 'check-3.js'),
  'lowjump.html': make('跳跳平台：跳太低版（第 2 頁老師示範用）', '// 跟完整版一樣，只有 jumpPower 太小：跳不上平台，碰不到 🏁。', '8', 'update-2.js', 'check-3.js'),
}
for (const [name, js] of Object.entries(versions)) {
  if (/\/\*[A-Z]+\*\//.test(js)) throw new Error(`${name}: placeholder left`)
  fs.writeFileSync(path.join(dir, name), page.replace('/*JS*/', () => js) + '\n')
  console.log(`${name}: JavaScript ${js.split('\n').length} lines`)
}
