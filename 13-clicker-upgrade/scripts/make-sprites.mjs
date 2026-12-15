// Pixel-art sprites for the factory scene (original art, drawn here as character grids).
// Each grid becomes a small PNG (base64), written into starter/parts/page.html as CSS variables
// between the SPRITES START / SPRITES END markers. Students never see this: it lives in the CSS pane.
// Run (repo root): npm run sprites -w 13-clicker-upgrade   (then npm run starter)
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

const palette = {
  K: '#1b1b2a', // outline
  Y: '#ffd43b', y: '#e0a800', // hard hat
  S: '#f5c49c', s: '#d99a6c', // skin
  O: '#ff7a1a', o: '#c95500', R: '#fff3a0', // vest + reflective stripe
  B: '#3b6fdb', b: '#294f9e', // trousers
  W: '#6b3f1f', // boots
  H: '#a0662b', // wooden handle
  G: '#d4dbe3', g: '#8a95a3', d: '#5a6472', // metal
  r: '#e03131', // red light
  F: '#ff922b', f: '#ffd43b', // fire
  M: '#9c4a3a', m: '#6e2f25', // bricks
  C: '#ffd43b', c: '#c99400', // coin
  P: '#9aa3ad', p: '#6c7580', // ore rock
}

// worker, facing right; 18 x 20
const head = [
  '......KKKK........',
  '....KKYYYYKK......',
  '...KYYYYYYYYK.....',
  '...KYyYYYYYYYK....',
  '...KKKKKKKKKKKK...',
  '....KSSSSSSSK.....',
  '....KSSSSSKSK.....',
  '....KSSSSSSSK.....',
  '....KsSSSSSsK.....',
  '.....KKKKKKK......',
]
const legsStand = [
  '....KBBBBBBBK.....',
  '....KBBBKBBBK.....',
  '....KBBK.KBBK.....',
  '....KWWK.KWWWK....',
  '....KKKK.KKKKK....',
]
const legsStep = [
  '....KBBBBBBBK.....',
  '...KBBBK.KBBBK....',
  '...KBBK...KBBK....',
  '...KWWK...KWWWK...',
  '...KKKK...KKKKK...',
]
const bodyIdle = [
  '....KOOROOROK.....',
  '...KOOOROOROOK....',
  '...KSOOROOROSK....',
  '...KKOOROOROKK....',
  '....KoooooooK.....',
]
// arms forward, holding the handle at the right
const bodyHold = [
  '....KOOROOROK.....',
  '...KOOOROOROOKK...',
  '...KOOOROOROSSK...',
  '...KKOOROOROKK....',
  '....KoooooooK.....',
]
const over = (rows, marks) => rows.map((row, y) => [...row].map((ch, x) => marks[`${x},${y}`] ?? ch).join(''))
const pick = list => Object.fromEntries(list.map(([x, y, c]) => [`${x},${y}`, c]))

const workerWalkA = [...head, ...bodyIdle, ...legsStand]
const workerWalkB = [...head, ...bodyIdle, ...legsStep]
// pickaxe raised behind the hat
const workerUp = over([...head, ...bodyHold, ...legsStand], pick([
  [14, 10, 'H'], [14, 9, 'H'], [14, 8, 'H'], [15, 7, 'H'], [15, 6, 'H'], [15, 5, 'H'], [15, 4, 'H'],
  [12, 3, 'K'], [13, 2, 'G'], [14, 2, 'G'], [15, 2, 'G'], [16, 2, 'G'], [17, 3, 'K'], [13, 3, 'g'], [16, 3, 'g'],
  [14, 3, 'G'], [15, 3, 'G'], [12, 2, 'K'], [17, 2, 'K'], [13, 1, 'K'], [14, 1, 'K'], [15, 1, 'K'], [16, 1, 'K'],
]))
// pickaxe struck down in front
const workerDown = over([...head, ...bodyHold, ...legsStand], pick([
  [15, 12, 'H'], [16, 13, 'H'], [17, 14, 'H'],
  [16, 15, 'G'], [17, 15, 'G'], [15, 16, 'g'], [16, 16, 'G'], [17, 16, 'g'], [14, 17, 'K'], [15, 17, 'g'], [17, 17, 'K'],
]))

// stamping machine that rides the belt; 16 x 18
const pressTop = [
  '..KKKKKKKKKKKK..',
  '..KggggggggggK..',
  '..KgGGGGGGGGgK..',
  '..KgGrrGGffGgK..',
  '..KgGGGGGGGGgK..',
  '..KKKKgGGgKKKK..',
]
const pressUp = [
  ...pressTop,
  '..Kd.KgGGgK.dK..',
  '..Kd.KgGGgK.dK..',
  '..Kd.KKKKKK.dK..',
  '..KdKyYYYYyKdK..',
  '..KdKKKKKKKKdK..',
  '..Kd........dK..',
  '..Kd........dK..',
  '..Kd........dK..',
  '..Kd........dK..',
  '..Kd........dK..',
  '..Kd........dK..',
  '.KKKK......KKKK.',
]
const pressDown = [
  ...pressTop,
  '..Kd.KgGGgK.dK..',
  '..Kd.KgGGgK.dK..',
  '..Kd.KgGGgK.dK..',
  '..Kd.KgGGgK.dK..',
  '..Kd.KgGGgK.dK..',
  '..Kd.KKKKKK.dK..',
  '..KdKyYYYYyKdK..',
  '..KdKKKKKKKKdK..',
  '..Kd........dK..',
  '..Kd........dK..',
  '..Kd........dK..',
  '.KKKK......KKKK.',
]

// furnace at the end of the worker belt; 22 x 26
const furnace = (fire) => [
  '...............KKKK...',
  '...............KddK...',
  '...............KggK...',
  '..KKKKKKKKKKKKKKggKK..',
  '..KMMMmMMMMmMMMMMMMK..',
  '..KmmmmmmmmmmmmmmmmK..',
  '..KMMmMMMMmMMMMmMMMK..',
  '..KmmmmmmmmmmmmmmmmK..',
  '..KMMMMmMMMMMmMMMMMK..',
  '..KmmmmKKKKKKKKmmmmK..',
  '..KMMMK' + fire[0] + 'KMMMK..',
  '..KmmmK' + fire[1] + 'KmmmK..',
  '..KMMMK' + fire[2] + 'KMMMK..',
  '..KmmmK' + fire[3] + 'KmmmK..',
  '..KMMMKKKKKKKKKKMMMK..',
  '..KmmmmmmmmmmmmmmmmK..',
  '..KMMMmMMMMmMMMMmMMK..',
  '..KmmmmmmmmmmmmmmmmK..',
  '..KMMmMMMMmMMMmMMMMK..',
  '..KKKKKKKKKKKKKKKKKK..',
]
const fireOn = ['dFfFFfFd', 'FfFffFfF', 'fFfFFfFf', 'FFFFFFFF']
const fireLow = ['dddddddd', 'dddddddd', 'ddFddFdd', 'dFFdFFFd']

// coin chest at the end of the tool belt; 18 x 16
const chest = [
  '..KKKKKKKKKKKKKK..',
  '.KWHHHHHHHHHHHHWK.',
  '.KHHHHHHHHHHHHHHK.',
  '.KKKKKKKKKKKKKKKK.',
  '.KWCCcCCcCCCcCCWK.',
  '.KKKKKKKKKKKKKKKK.',
  '.KWHHHHHKKHHHHHWK.',
  '.KHHHHHKCCKHHHHHK.',
  '.KHHHHHKccKHHHHHK.',
  '.KWHHHHHKKHHHHHWK.',
  '.KHHHHHHHHHHHHHHK.',
  '.KKKKKKKKKKKKKKKK.',
]

const ore = [
  '..KKK...',
  '.KPPPKK.',
  'KPPCPPPK',
  'KPpPPCpK',
  '.KppppK.',
  '..KKKK..',
]
const coin = [
  '.KKKK.',
  'KCCCCK',
  'KCcCcK',
  'KCCCcK',
  'KcccCK',
  '.KKKK.',
]
// things riding the belt: one rock (or coin) per tile, the rest of the tile is empty belt
const pad = (rows, w) => rows.map(r => r.padEnd(w, '.'))
const oreTile = pad(ore, 20)
const coinTile = pad(coin, 16)

// grass tile, 24 x 24, two greens + tufts + a flower
const grass = [
  '........................',
  '..a.....................',
  '.a.a..............A.....',
  '.................A.A....',
  '........................',
  '.........w..............',
  '........wyw.............',
  '.........w..........a...',
  '...................a.a..',
  '........................',
  '....A...................',
  '...A.A..................',
  '..............a.........',
  '.............a.a........',
  '........................',
  '........................',
  '.a.................A....',
  'a.a...............A.A...',
  '........................',
  '..........A.............',
  '.........A.A............',
  '........................',
  '........................',
  '........................',
]
const grassPalette = { a: '#4c8f2c', A: '#7cc24f', w: '#ffffff', y: '#ffd43b' }

// a tiny PNG (RGBA), as a base64 data URL: much smaller than SVG in the CSS pane
const png = (rows, pal = palette, bg) => {
  const w = rows[0].length, h = rows.length
  for (const r of rows) if (r.length !== w) throw new Error(`row width ${r.length} != ${w}: ${r}`)
  const raw = Buffer.alloc((w * 4 + 1) * h)
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const hex = ch === '.' ? bg : pal[ch]
      if (ch !== '.' && !hex) throw new Error(`no colour for ${ch}`)
      if (!hex) return
      const o = y * (w * 4 + 1) + 1 + x * 4
      raw[o] = parseInt(hex.slice(1, 3), 16); raw[o + 1] = parseInt(hex.slice(3, 5), 16)
      raw[o + 2] = parseInt(hex.slice(5, 7), 16); raw[o + 3] = 255
    })
  })
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length)
    const td = Buffer.concat([Buffer.from(type), data])
    const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(td))
    return Buffer.concat([len, td, crc])
  }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6
  const file = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
  return `url(data:image/png;base64,${file.toString('base64')})`
}

const sprites = {
  'worker-walk-a': png(workerWalkA),
  'worker-walk-b': png(workerWalkB),
  'worker-up': png(workerUp),
  'worker-down': png(workerDown),
  'press-up': png(pressUp),
  'press-down': png(pressDown),
  'furnace-on': png(furnace(fireOn)),
  'furnace-off': png(furnace(fireLow)),
  'chest': png(chest),
  'ore': png(ore),
  'coin': png(coin),
  'ore-tile': png(oreTile),
  'coin-tile': png(coinTile),
  'grass': png(grass, grassPalette, '#5fa83a'),
}

const block = '/* SPRITES START：像素圖（由 scripts/make-sprites.mjs 產生，不用手改） */\n:root {\n' +
  Object.entries(sprites).map(([k, v]) => `  --${k}: ${v};`).join('\n') + '\n}\n/* SPRITES END */'

const file = path.join(root, 'starter', 'parts', 'page.html')
const page = fs.readFileSync(file, 'utf8')
const re = /\/\* SPRITES START[\s\S]*?\/\* SPRITES END \*\//
if (!re.test(page)) throw new Error('page.html has no SPRITES START / SPRITES END markers')
fs.writeFileSync(file, page.replace(re, () => block))

// preview sheet (not part of the game)
const prev = path.join(root, 'starter', 'sprites-preview.html')
fs.writeFileSync(prev, `<!DOCTYPE html><meta charset="utf-8"><style>${block}
body{background:#5fa83a;display:flex;flex-wrap:wrap;gap:16px;padding:16px;font:12px sans-serif}
div{width:160px;height:180px;background-size:contain;background-repeat:no-repeat;image-rendering:pixelated;outline:1px dashed #0004}
</style>${Object.keys(sprites).map(k => `<div title="${k}" style="background-image:var(--${k})">${k}</div>`).join('')}`)
console.log(`sprites: ${Object.keys(sprites).length} written into page.html; preview ${path.relative(root, prev)}`)
