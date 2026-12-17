// Builds the class-05 game files from the original SUPER STRIKER (04-game-experience-design/index-jsfiddle-d0svjbn1-0.html).
//   starter/super-striker-0.html  starter fiddle (= class 04 finished): start screen, 60 s, win (≥ 5 goals) / lose screens,
//                                 再玩一次; no sound at all
//   starter/rescue-1.html         + STEP 1: background music starts on 開始 / 再玩一次, loops, stops at the end
//   starter/rescue-2.html         + STEP 2: a win sound and a lose sound, each played once
//   starter/rescue-3.html         + STEP 3: a kick sound on every real kick (= the finished game)
// The rescue files use the teacher's sound pack in the example repo (SOUND_BASE below; upload it first, see NOTES.md).
// To make a fiddle: paste what is between <style> and </style> into CSS, the <div id="game"> block into HTML,
// and what is between <script> and </script> into JavaScript.
// Run (repo root): npm run starter -w 05-game-sounds
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const original = fs.readFileSync(path.join(root, '..', '04-game-experience-design', 'index-jsfiddle-d0svjbn1-0.html'), 'utf8').replace(/\r\n/g, '\n')
export const SOUND_BASE = 'https://github.com/LinTzuYu0925/space_shooter/raw/refs/heads/main/sounds/'

let html = original
const rep = (from, to) => {
  if (html.split(from).length !== 2) throw new Error(`not exactly once: ${from.slice(0, 60)}`)
  html = html.replace(from, () => to)
}

// ---------- page: one clean <html>, Chinese title ----------
rep('<!DOCTYPE html>\n<html>\n\n<html>\n', '<!DOCTYPE html>\n<html>\n')
rep('<title>2.5D Soccer</title>', '<title>SUPER STRIKER</title>')
// the panes start at column 0, so JSFiddle line 1 is the first line of code
rep('<style>\n    * {', '<style>\n* {')
rep('<script>\n    const canvas', '<script>\nconst canvas')

// ---------- CSS: the three screens ----------
rep(`button:active {
  transform: translateY(2px);
  box-shadow: none;
}`, `button:active {
  transform: translateY(2px);
  box-shadow: none;
}

/* 開始、勝利、失敗三個畫面：蓋在球場上面 */
.screen {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: rgba(5, 15, 30, 0.82);
  border: 6px solid;
  border-radius: 14px;
  z-index: 5;
}

.screen h1 {
  margin: 0 0 6px;
  font-size: clamp(30px, 6vw, 56px);
}

.screen p {
  margin: 0 0 6px;
  font-size: clamp(16px, 2.4vw, 22px);
  font-weight: bold;
}

.screen b {
  color: #ffe45e;
}

.screen button {
  margin-top: 12px;
  font-size: 22px;
}

#startScreen { border-color: #6ea8ff; }
#startScreen h1 { color: #6ea8ff; }
#winScreen { border-color: #ffa94d; }
#winScreen h1 { color: #ffa94d; }
#loseScreen { border-color: #ff5e6c; }
#loseScreen h1 { color: #ff5e6c; }

.hidden {
  display: none;
}`)

// ---------- HTML: screens instead of the START GAME button ----------
rep(`  <button id="startButton">▶ START GAME</button>
</div>`, `  <!-- 開始畫面（藍） -->
  <div id="startScreen" class="screen">
    <h1>⚽ SUPER STRIKER</h1>
    <p>🎯 60 秒內踢進 <b>5</b> 球就贏！</p>
    <p>⬆⬇⬅➡ 移動　空白鍵 射門</p>
    <button id="startButton">▶ 開始</button>
  </div>

  <!-- 勝利畫面（橘） -->
  <div id="winScreen" class="screen hidden">
    <h1>🏆 你贏了！</h1>
    <p>你踢進了 <b id="winGoals">0</b> 球</p>
    <button class="againButton">↻ 再玩一次</button>
  </div>

  <!-- 失敗畫面（紅） -->
  <div id="loseScreen" class="screen hidden">
    <h1>💀 GAME OVER</h1>
    <p>你踢進了 <b id="loseGoals">0</b> 球，要 <b>5</b> 球才會贏</p>
    <button class="againButton">↻ 再玩一次</button>
  </div>
</div>`)

// ---------- JS ----------
rep(`const startButton = document.getElementById("startButton");
`, `const startButton = document.getElementById("startButton");
const startScreen = document.getElementById("startScreen");
const winScreen = document.getElementById("winScreen");
const loseScreen = document.getElementById("loseScreen");
const winGoals = document.getElementById("winGoals");
const loseGoals = document.getElementById("loseGoals");
const againButtons = document.querySelectorAll(".againButton");
`)
rep(`let score = 0;
let timeLeft = 60;`, `const goal = 5;        // 🎯 踢進幾球就贏

let score = 0;
let timeLeft = 60;`)
rep(`// ========================================
// RESET GAME
// ========================================

function resetGame() {`, `// ========================================
// START GAME（按「開始」或「再玩一次」）
// ========================================

function startGame() {`)
rep(`  message.textContent = "";
  gameEnded = false;
  running = true;
  startButton.textContent = "↻ RESTART GAME";
}`, `  message.textContent = "";
  gameEnded = false;
  running = true;

  startScreen.classList.add("hidden");
  winScreen.classList.add("hidden");
  loseScreen.classList.add("hidden");
}`)
rep(`function endGame() {
  if (gameEnded) return;

  gameEnded = true;
  running = false;
  message.textContent = "TIME UP!";
  startButton.textContent = "↻ PLAY AGAIN";
}`, `function endGame() {
  if (gameEnded) return;   // 已經結束了，就不要再做一次

  gameEnded = true;
  running = false;
  message.textContent = "";

  if (score >= goal) {
    showWinScreen();
  } else {
    showLoseScreen();
  }
}

function showWinScreen() {
  winGoals.textContent = score;
  winScreen.classList.remove("hidden");
}

function showLoseScreen() {
  loseGoals.textContent = score;
  loseScreen.classList.remove("hidden");
}`)
rep(`
  // Game-over overlay
  if (gameEnded) {
    ctx.fillStyle = "rgba(5, 15, 30, 0.72)";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#ffe45e";
    ctx.font = "bold 48px Arial";
    ctx.textAlign = "center";
    ctx.fillText("FULL TIME!", W / 2, H / 2 - 25);

    ctx.fillStyle = "white";
    ctx.font = "bold 26px Arial";
    ctx.fillText(\`GOALS: \${score}\`, W / 2, H / 2 + 25);
  }
}`, `
}`)
rep(`startButton.addEventListener("click", resetGame);`, `startButton.addEventListener("click", startGame);

againButtons.forEach(function(button) {
  button.addEventListener("click", startGame);
});`)
rep('<div id="message">GET READY!</div>', '<div id="message"></div>')

const starter = html

// ---------- rescue versions: the code a good AI answer adds ----------
const step1 = h => {
  html = h
  rep(`const W = canvas.width;`, `// 🎵 背景音樂
const bgm = new Audio("${SOUND_BASE}bgm-1.wav");
bgm.loop = true;      // 一直重複
bgm.volume = 0.4;     // 音量

const W = canvas.width;`)
  rep(`  startScreen.classList.add("hidden");
  winScreen.classList.add("hidden");`, `  bgm.currentTime = 0;   // 從頭播
  bgm.play();

  startScreen.classList.add("hidden");
  winScreen.classList.add("hidden");`)
  rep(`  gameEnded = true;
  running = false;
  message.textContent = "";
`, `  gameEnded = true;
  running = false;
  message.textContent = "";
  bgm.pause();           // 音樂停
`)
  return html
}
const step2 = h => {
  html = h
  rep(`bgm.volume = 0.4;     // 音量
`, `bgm.volume = 0.4;     // 音量

// 🏆 勝利音效、💀 失敗音效
const winSound = new Audio("${SOUND_BASE}win-1.wav");
const loseSound = new Audio("${SOUND_BASE}lose-1.wav");
`)
  rep(`  winScreen.classList.remove("hidden");
}`, `  winScreen.classList.remove("hidden");
  winSound.currentTime = 0;
  winSound.play();
}`)
  rep(`  loseScreen.classList.remove("hidden");
}`, `  loseScreen.classList.remove("hidden");
  loseSound.currentTime = 0;
  loseSound.play();
}`)
  return html
}
const step3 = h => {
  html = h
  rep(`const loseSound = new Audio("${SOUND_BASE}lose-1.wav");
`, `const loseSound = new Audio("${SOUND_BASE}lose-1.wav");

// ⚽ 踢球音效
const kickSound = new Audio("${SOUND_BASE}kick-1.wav");
`)
  rep(`  // Kick toward the goal, with direction based on player position`, `  kickSound.currentTime = 0;   // 每次從頭播
  kickSound.play();

  // Kick toward the goal, with direction based on player position`)
  return html
}

const r1 = step1(starter), r2 = step2(r1), r3 = step3(r2)
const files = { 'super-striker-0.html': starter, 'rescue-1.html': r1, 'rescue-2.html': r2, 'rescue-3.html': r3 }
fs.mkdirSync(path.join(root, 'starter'), { recursive: true })
for (const [name, text] of Object.entries(files)) {
  fs.writeFileSync(path.join(root, 'starter', name), text)
  const js = text.split('<script>')[1].split('</script>')[0]
  console.log(`${name}: JavaScript ${js.replace(/^\n/, '').trimEnd().split('\n').length} lines`)
}
