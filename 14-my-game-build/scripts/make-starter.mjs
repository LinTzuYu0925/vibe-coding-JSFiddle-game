// Builds starter/blank-game.html (what students fork) and starter/rescue-1.html (blank + a small working game)
// from starter/parts/. To make a fiddle: paste the CSS part into CSS, the <div id="game"> block into HTML,
// and the JavaScript part into JavaScript. Run (repo root): npm run starter -w 14-my-game-build
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'starter')
const read = n => fs.readFileSync(path.join(dir, 'parts', n), 'utf8').replace(/\r\n/g, '\n').trimEnd()
const page = read('page.html')
for (const [out, js] of [['blank-game.html', 'js-blank.js'], ['rescue-1.html', 'js-rescue1.js']]) {
  fs.writeFileSync(path.join(dir, out), page.replace('/*JS*/', () => read(js)) + '\n')
  console.log(`${out}: JavaScript ${read(js).split('\n').length} lines`)
}
