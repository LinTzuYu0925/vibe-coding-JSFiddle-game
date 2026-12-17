// Builds the class-06 game files from the original Space Shooter (starter/space-shooter-original.html = jsfiddle.net/pt7hyo8a/2).
//   starter/space-shooter-0.html  starter fiddle: the original game + HTML/CSS for a start screen (blue), a win screen (orange),
//                                 a lose screen (red), 「再玩一次」 buttons and a 「第 1 波」 label. Only two things are wired:
//                                 開始 hides the start screen (the game already runs behind it), Space no longer scrolls the page.
//   starter/rescue-1.html         + STEP 1: nothing moves until 開始; the ship is the teacher's example GIF
//   starter/rescue-2.html         + STEP 2: every 10 s the next wave (第 N 波), enemies 0.5 faster; replay → wave 1
//   starter/rescue-3.html         + STEP 3: 20 points → win screen, 0 lives → lose screen, 再玩一次 / Restart reset everything
// To make a fiddle: paste what is between <style> and </style> into CSS, the <div class="game-container"> block into HTML,
// and what is between <script> and </script> into JavaScript.
// Run (repo root): npm run starter -w 06-shooter-challenge
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const original = fs.readFileSync(path.join(root, 'starter', 'space-shooter-original.html'), 'utf8').replace(/\r\n/g, '\n')
// the teacher's example ship in the example repo (程式忍者AI像素畫.gif), as "copy image address" gives it
export const SHIP_URL = 'https://github.com/LinTzuYu0925/space_shooter/blob/main/%E7%A8%8B%E5%BC%8F%E5%BF%8D%E8%80%85AI%E5%83%8F%E7%B4%A0%E7%95%AB.gif?raw=true'

let html = original
const rep = (from, to) => {
  if (html.split(from).length !== 2) throw new Error(`not exactly once: ${from.slice(0, 70)}`)
  html = html.replace(from, () => to)
}

rep(/<!-- Space Shooter[\s\S]*?-->\n/.exec(html)[0], '')

// ---------- CSS: the screens over the canvas ----------
rep(`button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
}`, `button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
}

/* 遊戲畫面：開始、勝利、失敗三個畫面蓋在上面 */
.stage {
  position: relative;
  width: 506px;
  margin: 0 auto;
}

.screen {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(5, 8, 22, 0.6);
  border: 6px solid;
}

.screen h2 {
  margin: 0 0 12px;
  font-size: 44px;
}

.screen p {
  font-size: 20px;
  font-weight: bold;
}

.screen b {
  color: #ffe45e;
}

.screen button {
  margin-top: 16px;
  font-size: 24px;
  font-weight: bold;
}

#startScreen { border-color: #6ea8ff; }
#startScreen h2 { color: #6ea8ff; }
#winScreen { border-color: #ffa94d; }
#winScreen h2 { color: #ffa94d; }
#loseScreen { border-color: #ff5e6c; }
#loseScreen h2 { color: #ff5e6c; }

#waveText {
  color: #ffe45e;
  font-weight: bold;
}

.hidden {
  display: none;
}`)

// ---------- HTML ----------
rep(`    <span>Score: <b id="score">0</b></span>
    <span>Lives: <b id="lives">3</b> ❤️</span>`, `    <span>Score: <b id="score">0</b></span>
    <span id="waveText">第 1 波</span>
    <span>Lives: <b id="lives">3</b> ❤️</span>`)
rep(`  <canvas id="gameCanvas" width="500" height="600"></canvas>
`, `  <div class="stage">
    <canvas id="gameCanvas" width="500" height="600"></canvas>

    <!-- 開始畫面（藍） -->
    <div id="startScreen" class="screen">
      <h2>🚀 Space Shooter</h2>
      <p>👾 打下外星人，不要讓它們飛過去！</p>
      <p>⬅️ ➡️ 移動　空白鍵 射擊</p>
      <button id="startButton">▶ 開始</button>
    </div>

    <!-- 勝利畫面（橘） -->
    <div id="winScreen" class="screen hidden">
      <h2>🏆 你贏了！</h2>
      <p>分數 <b id="winScore">0</b></p>
      <button class="againButton">↻ 再玩一次</button>
    </div>

    <!-- 失敗畫面（紅） -->
    <div id="loseScreen" class="screen hidden">
      <h2>💀 GAME OVER</h2>
      <p>分數 <b id="loseScore">0</b></p>
      <button class="againButton">↻ 再玩一次</button>
    </div>
  </div>
`)

// ---------- JS: only the start button hides its screen ----------
rep(`const restartButton = document.getElementById("restartButton");
`, `const restartButton = document.getElementById("restartButton");
const startButton = document.getElementById("startButton");
const startScreen = document.getElementById("startScreen");
`)
rep(`  // Shoot
  if (event.code === "Space") {
    shoot();
  }`, `  // Shoot
  if (event.code === "Space") {
    event.preventDefault();   // 空白鍵不要捲動網頁、不要按到按鈕
    shoot();
  }`)
rep(`

gameLoop();`, `

// ========================================
// START BUTTON（現在只會把開始畫面藏起來）
// ========================================

startButton.addEventListener("click", function() {
  startScreen.classList.add("hidden");
});


gameLoop();`)

const starter = html

// ---------- rescue versions: the code a good AI answer adds ----------
const step1 = h => {
  html = h
  rep(`let gameOver = false;
`, `let gameOver = false;
let gameStarted = false;   // 按了「開始」沒有？
`)
  rep(`spaceshipImage.src = "PASTE_YOUR_GIF_URL_HERE";`, `spaceshipImage.src = "${SHIP_URL}";`)
  rep(`function shoot() {
  if (gameOver) return;`, `function shoot() {
  if (gameOver || !gameStarted) return;`)
  rep(`function createEnemy() {
  if (gameOver) return;`, `function createEnemy() {
  if (gameOver || !gameStarted) return;`)
  rep(`  if (!gameOver) {
    createEnemy();
  }`, `  if (!gameOver && gameStarted) {
    createEnemy();
  }`)
  rep(`  if (!gameOver) {

    updatePlayer();`, `  if (!gameOver && gameStarted) {

    updatePlayer();`)
  rep(`startButton.addEventListener("click", function() {
  startScreen.classList.add("hidden");
});`, `startButton.addEventListener("click", function() {
  startScreen.classList.add("hidden");
  gameStarted = true;   // 按了開始，遊戲才開始
});`)
  rep(`// START BUTTON（現在只會把開始畫面藏起來）`, `// START BUTTON`)
  return html
}
const step2 = h => {
  html = h
  rep(`let gameStarted = false;   // 按了「開始」沒有？
`, `let gameStarted = false;   // 按了「開始」沒有？
let wave = 1;              // 第幾波
let enemySpeed = 2;        // 敵人往下的速度
`)
  rep(`const startScreen = document.getElementById("startScreen");
`, `const startScreen = document.getElementById("startScreen");
const waveText = document.getElementById("waveText");
`)
  rep(`  enemy.speed = 2;

  enemies.push(enemy);`, `  enemy.speed = enemySpeed;

  enemies.push(enemy);`)
  rep(`}, 3000);
`, `}, 3000);


// Every 10 seconds: the next wave, enemies a little faster
setInterval(function() {

  if (!gameOver && gameStarted) {
    wave++;
    enemySpeed += 0.5;
    waveText.textContent = "第 " + wave + " 波";
  }

}, 10000);
`)
  rep(`  player.x = 225;
`, `  player.x = 225;

  wave = 1;
  enemySpeed = 2;
  waveText.textContent = "第 1 波";
`)
  return html
}
const step3 = h => {
  html = h
  rep(`let score = 0;
`, `const winScore = 20;       // 打到幾分就贏

let score = 0;
`)
  rep(`const waveText = document.getElementById("waveText");
`, `const waveText = document.getElementById("waveText");
const winScreen = document.getElementById("winScreen");
const loseScreen = document.getElementById("loseScreen");
const winScoreText = document.getElementById("winScore");
const loseScoreText = document.getElementById("loseScore");
const againButtons = document.querySelectorAll(".againButton");
`)
  rep(`        score++;
        scoreText.textContent = score;
`, `        score++;
        scoreText.textContent = score;

        if (score >= winScore) {
          winGame();
        }
`)
  rep(`function endGame() {

  gameOver = true;

  ctx.fillStyle = "white";
  ctx.font = "50px Arial";
  ctx.textAlign = "center";

  ctx.fillText(
    "GAME OVER",
    canvas.width / 2,
    canvas.height / 2
  );

  ctx.font = "25px Arial";

  ctx.fillText(
    "Score: " + score,
    canvas.width / 2,
    canvas.height / 2 + 50
  );

  ctx.textAlign = "left";
}`, `function endGame() {
  gameOver = true;
  loseScoreText.textContent = score;
  loseScreen.classList.remove("hidden");
}


// ========================================
// WIN
// ========================================

function winGame() {
  gameOver = true;
  winScoreText.textContent = score;
  winScreen.classList.remove("hidden");
}`)
  rep(`restartButton.addEventListener("click", function() {
  score = 0;`, `function restartGame() {
  score = 0;`)
  rep(`  keys = {};
});
`, `  keys = {};

  winScreen.classList.add("hidden");
  loseScreen.classList.add("hidden");
}

restartButton.addEventListener("click", restartGame);

againButtons.forEach(function(button) {
  button.addEventListener("click", restartGame);
});
`)
  return html
}

const r1 = step1(starter), r2 = step2(r1), r3 = step3(r2)
const files = { 'space-shooter-0.html': starter, 'rescue-1.html': r1, 'rescue-2.html': r2, 'rescue-3.html': r3 }
for (const [name, text] of Object.entries(files)) {
  fs.writeFileSync(path.join(root, 'starter', name), text)
  const js = text.split('<script>')[1].split('</script>')[0].replace(/^\n/, '').trimEnd()
  console.log(`${name}: JavaScript ${js.split('\n').length} lines`)
}
