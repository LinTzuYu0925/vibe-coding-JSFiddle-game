// Builds the class-07 game files. The dodge game is new (written for this class), so the starter is defined here.
//   starter/dodge-0.html     starter fiddle: start screen (blue) whose 開始 works, a player 🙂 that moves ⬅️ ➡️, three rocks
//                            in a row at the top that do NOT fall, ❤️ 3 and ⏱ 30 that do not change, hidden win (orange)
//                            and lose (red) screens with 「再玩一次」 buttons that do nothing yet
//   starter/rescue-1.html    + STEP 1: 3 rocks fall from random places at speed 4 (中); at the bottom they start again on top
//   starter/rescue-2.html    + STEP 2: a rock that hits the player costs 1 heart and goes back to the top; 0 hearts → lose screen
//   starter/rescue-3.html    + STEP 3: 30 s countdown → win screen; 再玩一次 resets hearts, time, rocks (= the finished game)
//   starter/broken.html      class demo for slide 15 (not for students): rescue-1 where the player can no longer move,
//                            the kind of answer an AI sometimes gives. The teacher pastes its JS to show rolling back.
// To make a fiddle: paste what is between <style> and </style> into CSS, the <div class="game-container"> block into HTML,
// and what is between <script> and </script> into JavaScript.
// Run (repo root): npm run starter -w 07-dodge-survival
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

const starter = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>躲避大作戰</title>
<style>
body {
  margin: 0;
  background: #10162e;
  color: white;
  font-family: Arial, "Microsoft JhengHei", sans-serif;
  text-align: center;
}

.game-container {
  width: 500px;
  margin: 16px auto;
}

h1 {
  margin: 8px 0;
  font-size: 32px;
}

.game-info {
  display: flex;
  justify-content: space-around;
  margin: 8px 0;
  font-size: 24px;
  font-weight: bold;
}

canvas {
  display: block;
  background: #8fd3ff;
  border: 3px solid white;
}

p {
  margin: 10px;
}

button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
}

/* 遊戲畫面：開始、勝利、失敗三個畫面蓋在上面 */
.stage {
  position: relative;
  width: 486px;
  margin: 0 auto;
}

.screen {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(16, 22, 46, 0.8);
  border: 6px solid;
}

.screen h2 {
  margin: 0 0 12px;
  font-size: 42px;
}

.screen p {
  font-size: 20px;
  font-weight: bold;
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

.hidden {
  display: none;
}
</style>
</head>
<body>
<div class="game-container">
  <h1>🪨 躲避大作戰</h1>

  <div class="game-info">
    <span>❤️ <b id="hearts">3</b></span>
    <span>⏱ <b id="timer">30</b></span>
  </div>

  <div class="stage">
    <canvas id="gameCanvas" width="480" height="560"></canvas>

    <!-- 開始畫面（藍） -->
    <div id="startScreen" class="screen">
      <h2>🪨 躲避大作戰</h2>
      <p>石頭會從天上掉下來，躲開它們！</p>
      <p>⏱ 撐到時間變成 0 就贏</p>
      <p>⬅️ ➡️ 移動</p>
      <button id="startButton">▶ 開始</button>
    </div>

    <!-- 勝利畫面（橘） -->
    <div id="winScreen" class="screen hidden">
      <h2>🏆 你撐過去了！</h2>
      <p>時間到了，你還站著！</p>
      <button class="againButton">↻ 再玩一次</button>
    </div>

    <!-- 失敗畫面（紅） -->
    <div id="loseScreen" class="screen hidden">
      <h2>💀 GAME OVER</h2>
      <p>被石頭砸中太多次了</p>
      <button class="againButton">↻ 再玩一次</button>
    </div>
  </div>

  <p>⬅️ ➡️ 移動</p>
</div>
<script>
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const heartsText = document.getElementById("hearts");
const timerText = document.getElementById("timer");
const startButton = document.getElementById("startButton");
const startScreen = document.getElementById("startScreen");


// ========================================
// GAME VARIABLES
// ========================================
let running = false;   // 遊戲正在進行嗎？

const player = {
  x: 215,
  y: 495,
  size: 50,
  speed: 6
};

// 石頭：現在排在上面，不會動
let rocks = [
  { x: 60, y: 30, size: 50 },
  { x: 215, y: 30, size: 50 },
  { x: 370, y: 30, size: 50 }
];

let keys = {};


// ========================================
// KEYBOARD
// ========================================

document.addEventListener("keydown", function(event) {
  keys[event.key] = true;

  // 方向鍵不要捲動網頁
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
  }
});

document.addEventListener("keyup", function(event) {
  keys[event.key] = false;
});


// ========================================
// PLAYER MOVEMENT
// ========================================

function updatePlayer() {
  if (keys["ArrowLeft"]) {
    player.x -= player.speed;
  }

  if (keys["ArrowRight"]) {
    player.x += player.speed;
  }

  // 不要跑出畫面
  if (player.x < 0) {
    player.x = 0;
  }

  if (player.x > canvas.width - player.size) {
    player.x = canvas.width - player.size;
  }
}


// ========================================
// DRAW
// ========================================

function drawGround() {
  ctx.fillStyle = "#5bbf4a";
  ctx.fillRect(0, canvas.height - 15, canvas.width, 15);
}

function drawPlayer() {
  ctx.font = "50px Arial";
  ctx.textBaseline = "top";
  ctx.fillText("🙂", player.x, player.y);
}

function drawRocks() {
  ctx.font = "50px Arial";
  ctx.textBaseline = "top";

  for (let rock of rocks) {
    ctx.fillText("🪨", rock.x, rock.y);
  }
}


// ========================================
// GAME LOOP
// ========================================

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawGround();

  if (running) {
    updatePlayer();
  }

  drawRocks();
  drawPlayer();

  requestAnimationFrame(gameLoop);
}


// ========================================
// START BUTTON
// ========================================

startButton.addEventListener("click", function() {
  startScreen.classList.add("hidden");
  running = true;
});


gameLoop();
</script>
</body>
</html>
`

let html = starter
const rep = (from, to) => {
  if (html.split(from).length !== 2) throw new Error(`not exactly once: ${from.slice(0, 70)}`)
  html = html.replace(from, () => to)
}

// ---------- rescue versions: the code a good AI answer adds ----------
const step1 = h => {
  html = h
  rep(`let running = false;   // 遊戲正在進行嗎？
`, `let running = false;   // 遊戲正在進行嗎？
const rockSpeed = 4;   // 石頭掉多快（慢 2、中 4、快 6）
`)
  rep(`// 石頭：現在排在上面，不會動
`, `// 石頭：3 顆
`)
  rep(`// ========================================
// DRAW
// ========================================`, `// ========================================
// ROCKS
// ========================================

// 把石頭放回上面，隨便一個位置（每次都不一樣）
function resetRock(rock) {
  rock.x = Math.random() * (canvas.width - rock.size);
  rock.y = -rock.size - Math.random() * 300;
}

function updateRocks() {
  for (let rock of rocks) {
    rock.y += rockSpeed;

    // 掉到底，就從上面再掉一次
    if (rock.y > canvas.height) {
      resetRock(rock);
    }
  }
}


// ========================================
// DRAW
// ========================================`)
  rep(`  if (running) {
    updatePlayer();
  }`, `  if (running) {
    updatePlayer();
    updateRocks();
  }`)
  rep(`startButton.addEventListener("click", function() {
  startScreen.classList.add("hidden");
  running = true;
});`, `startButton.addEventListener("click", function() {
  startScreen.classList.add("hidden");

  for (let rock of rocks) {
    resetRock(rock);
  }

  running = true;
});`)
  return html
}
const step2 = h => {
  html = h
  rep(`const startScreen = document.getElementById("startScreen");
`, `const startScreen = document.getElementById("startScreen");
const loseScreen = document.getElementById("loseScreen");
`)
  rep(`const rockSpeed = 4;   // 石頭掉多快（慢 2、中 4、快 6）
`, `const rockSpeed = 4;   // 石頭掉多快（慢 2、中 4、快 6）
let hearts = 3;        // 還有幾顆心
`)
  rep(`function updateRocks() {`, `// 石頭有沒有碰到玩家？（四周留一點空隙，看起來真的碰到才算）
function isHit(rock) {
  return (
    rock.x + 8 < player.x + player.size &&
    rock.x + rock.size - 8 > player.x &&
    rock.y + 8 < player.y + player.size &&
    rock.y + rock.size - 8 > player.y
  );
}

function updateRocks() {`)
  rep(`    // 掉到底，就從上面再掉一次
    if (rock.y > canvas.height) {
      resetRock(rock);
    }
  }
}`, `    // 掉到底，就從上面再掉一次
    if (rock.y > canvas.height) {
      resetRock(rock);
    }

    // 撞到玩家：少一顆心，這顆石頭回到上面
    if (isHit(rock)) {
      hearts--;
      heartsText.textContent = hearts;
      resetRock(rock);

      if (hearts <= 0) {
        loseGame();
      }
    }
  }
}


// ========================================
// LOSE
// ========================================

function loseGame() {
  running = false;   // 石頭停住
  loseScreen.classList.remove("hidden");
}`)
  return html
}
const step3 = h => {
  html = h
  rep(`const loseScreen = document.getElementById("loseScreen");
`, `const loseScreen = document.getElementById("loseScreen");
const winScreen = document.getElementById("winScreen");
const againButtons = document.querySelectorAll(".againButton");
`)
  rep(`let hearts = 3;        // 還有幾顆心
`, `let hearts = 3;        // 還有幾顆心
const gameTime = 30;   // 撐幾秒就贏
let timeLeft = gameTime;
`)
  rep(`// ========================================
// LOSE
// ========================================`, `// ========================================
// TIMER：每 1 秒，時間少 1
// ========================================

setInterval(function() {
  if (running) {
    timeLeft--;
    timerText.textContent = timeLeft;

    if (timeLeft <= 0) {
      winGame();
    }
  }
}, 1000);


// ========================================
// WIN
// ========================================

function winGame() {
  running = false;
  winScreen.classList.remove("hidden");
}


// ========================================
// LOSE
// ========================================`)
  rep(`startButton.addEventListener("click", function() {
  startScreen.classList.add("hidden");

  for (let rock of rocks) {
    resetRock(rock);
  }

  running = true;
});`, `// 開始和再玩一次：全部重來
function startGame() {
  hearts = 3;
  heartsText.textContent = hearts;
  timeLeft = gameTime;
  timerText.textContent = timeLeft;
  player.x = 215;

  for (let rock of rocks) {
    resetRock(rock);
  }

  startScreen.classList.add("hidden");
  winScreen.classList.add("hidden");
  loseScreen.classList.add("hidden");
  running = true;
}

startButton.addEventListener("click", startGame);

againButtons.forEach(function(button) {
  button.addEventListener("click", startGame);
});`)
  rep(`// START BUTTON
`, `// START BUTTON、再玩一次
`)
  return html
}
const breakIt = h => {
  html = h
  rep(`  if (running) {
    updatePlayer();
    updateRocks();
  }`, `  if (running) {
    updateRocks();
  }`)
  return html
}

const r1 = step1(starter), r2 = step2(r1), r3 = step3(r2), broken = breakIt(r1)
const files = { 'dodge-0.html': starter, 'rescue-1.html': r1, 'rescue-2.html': r2, 'rescue-3.html': r3, 'broken.html': broken }
fs.mkdirSync(path.join(root, 'starter'), { recursive: true })
for (const [name, text] of Object.entries(files)) {
  fs.writeFileSync(path.join(root, 'starter', name), text)
  const js = text.split('<script>')[1].split('</script>')[0].replace(/^\n/, '').trimEnd()
  console.log(`${name}: JavaScript ${js.split('\n').length} lines`)
}
