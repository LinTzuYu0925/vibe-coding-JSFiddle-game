// ===== /*TITLE*/ =====
/*STATUS*/

// ===== 手感數字：改一個數字 → 按 Run → 玩玩看 =====
const gravity = 0.6;      // 重力：每一刻往下拉多少（越大，掉得越快）
const jumpPower = /*JUMP*/;      // 跳的力氣：起跳時往上的速度（越大，跳得越高）
const speed = 4;          // 走路速度：每一刻左右走幾步（越大，走得越快）

// ===== 其他設定 =====
const maxHearts = 3;      // 一開始有幾顆愛心
const timeLimit = 60;     // 每一關有幾秒（測試時可以先改成 10）

// ===== 關卡資料：平台、金幣、旗子、敵人（x 往右變大，y 往下變大）=====
const levels = [
  { // 第 1 關
    start: { x: 30, y: 290 },
    platforms: [
      { x: 0, y: 320, w: 260, h: 40 },     // 地板（左）
      { x: 330, y: 320, w: 150, h: 40 },   // 地板（中）
      { x: 100, y: 250, w: 100, h: 16 },   // 平台
      { x: 400, y: 255, w: 90, h: 16 },    // 平台
      { x: 540, y: 205, w: 100, h: 16 },   // 旗子的平台
    ],
    coins: [{ x: 138, y: 214 }, { x: 283, y: 250 }, { x: 433, y: 220 }, { x: 505, y: 160 }],
    flag: { x: 595, y: 161 },
    enemies: [],
  },
  { // 第 2 關
    start: { x: 30, y: 290 },
    platforms: [
      { x: 0, y: 320, w: 200, h: 40 },     // 地板（左）
      { x: 270, y: 320, w: 200, h: 40 },   // 地板（中）
      { x: 550, y: 320, w: 90, h: 40 },    // 地板（右）
      { x: 175, y: 250, w: 80, h: 16 },    // 平台
      { x: 320, y: 200, w: 100, h: 16 },   // 平台
      { x: 465, y: 250, w: 70, h: 16 },    // 平台
    ],
    coins: [{ x: 203, y: 214 }, { x: 358, y: 164 }, { x: 488, y: 214 }, { x: 300, y: 290 }],
    flag: { x: 600, y: 276 },
    enemies: [{ x: 380, y: 290, left: 280, right: 440 }],
  },
];

// ===== 遊戲規則 =====
const canvas = document.getElementById("screen");
const ctx = canvas.getContext("2d");
const W = 640;            // 畫面寬
const H = 360;            // 畫面高
const groundY = 320;      // 看不見的平平地板（起始遊戲用它站住）

// 遊戲現在的樣子
let level = 0;            // 第幾關（從 0 開始數）
let platforms = [];       // 這一關的平台（地板也是平台）
let coins = [];           // 這一關的金幣
let flag = {};            // 這一關的旗子
let enemies = [];         // 這一關的敵人
let player = { x: 0, y: 0, w: 30, h: 30, vy: 0 };   // 玩家：位置、大小、往下的速度 vy
let onGround = false;     // 玩家有沒有站在地上
let score = 0;            // 吃到幾個金幣
let hearts = maxHearts;   // 剩幾顆愛心
let timeLeft = timeLimit; // 這一關還剩幾秒
let playing = false;      // 遊戲正在進行嗎
const keys = { left: false, right: false, jump: false };   // 現在按住哪些鍵

// 載入第 n 關：拿出平台、金幣、旗子、敵人，玩家回到起點
function loadLevel(n) {
  level = n;
  const data = levels[n];
  platforms = data.platforms;
  coins = data.coins.map(function (c) {
    return { x: c.x, y: c.y, w: 24, h: 24, taken: false };
  });
  flag = { x: data.flag.x, y: data.flag.y, w: 30, h: 44 };
  enemies = data.enemies.map(function (e) {
    return { x: e.x, y: e.y, w: 30, h: 30, left: e.left, right: e.right, dir: 1 };
  });
  backToStart();
  timeLeft = timeLimit;
  showMessage("第 " + (n + 1) + " 關");
  updateTop();
}

// 玩家回到這一關的起點
function backToStart() {
  player.x = levels[level].start.x;
  player.y = levels[level].start.y;
  player.vy = 0;
  onGround = false;
}

// 扣一顆愛心：還有愛心就回起點，沒有愛心就輸了
function loseLife() {
  hearts = hearts - 1;
  updateTop();
  if (hearts <= 0) {
    loseGame("❤️ 愛心用完了");
  } else {
    backToStart();
    showMessage("😵 少了一顆 ❤️，回到起點");
  }
}

// 兩個方塊有沒有碰到（a、b 都有 x、y、w、h）
function touching(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x &&
         a.y < b.y + b.h && a.y + a.h > b.y;
}

// 更新上方的關卡、分數、愛心、時間
function updateTop() {
  document.getElementById("levelNum").textContent = level + 1;
  document.getElementById("levelTotal").textContent = levels.length;
  document.getElementById("score").textContent = score;
  document.getElementById("hearts").textContent = hearts;
  document.getElementById("time").textContent = timeLeft;
}

// 在畫面下面顯示一句話（空字串就是清掉）
function showMessage(text) {
  document.getElementById("message").textContent = text;
}

// 遊戲迴圈：一秒跑 60 次，每一次都做這四件事
function gameLoop() {
  if (playing) {
    updatePlayer();   // 1. 移動玩家：走、跳、往下掉
    moveEnemies();    // 2. 移動敵人
    checkThings();    // 3. 檢查碰到什麼：金幣、旗子、敵人
  }
  draw();             // 4. 把畫面畫出來
}

/*UPDATE*/

// 敵人在左右兩點之間來回走
function moveEnemies() {
  for (const e of enemies) {
    e.x = e.x + e.dir * 1.5;
    if (e.x < e.left || e.x > e.right) {
      e.dir = -e.dir;   // 走到盡頭就轉頭
    }
  }
}

/*CHECK*/

// 把畫面畫出來：天空、平台、金幣、旗子、敵人、玩家
function draw() {
  ctx.fillStyle = "#8fd3ff";
  ctx.fillRect(0, 0, W, H);
  for (const p of platforms) {
    ctx.fillStyle = "#8b5a2b";
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = "#4caf50";
    ctx.fillRect(p.x, p.y, p.w, 6);
  }
  for (const c of coins) {
    if (!c.taken) drawEmoji("🪙", c, 24);
  }
  drawEmoji("🏁", flag, 40);
  for (const e of enemies) drawEmoji("👾", e, 30);
  drawEmoji("🐸", player, 30);
}

// 在方塊 b 的位置畫一個表情符號
function drawEmoji(emoji, b, size) {
  ctx.font = size + "px 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText(emoji, b.x + b.w / 2, b.y + b.h + size * 0.08);
}

// 過關：顯示勝利畫面
function winGame() {
  playing = false;
  document.getElementById("winText").textContent = "你吃到 " + score + " 個 🪙，拿到了旗子！";
  document.getElementById("winScreen").classList.remove("hidden");
}

// 輸了：顯示失敗畫面和原因
function loseGame(reason) {
  playing = false;
  document.getElementById("loseText").textContent = reason;
  document.getElementById("loseScreen").classList.remove("hidden");
}

// 開新的一局：分數歸零、愛心加滿、回到第 1 關
function startGame() {
  score = 0;
  hearts = maxHearts;
  loadLevel(0);
  keys.left = false;
  keys.right = false;
  keys.jump = false;
  playing = true;
  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("winScreen").classList.add("hidden");
  document.getElementById("loseScreen").classList.add("hidden");
}

// 計時器：每一秒少 1 秒，時間到就輸了
setInterval(function () {
  if (!playing) return;
  timeLeft = timeLeft - 1;
  updateTop();
  if (timeLeft <= 0) loseGame("⏱ 時間到了");
}, 1000);

// 鍵盤：← → 走路，↑ 或空白鍵跳（要先用滑鼠點一下遊戲視窗）
function setKey(e, down) {
  if (e.key === "ArrowLeft") keys.left = down;
  if (e.key === "ArrowRight") keys.right = down;
  if (e.key === "ArrowUp" || e.key === " ") keys.jump = down;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(e.key)) e.preventDefault();
}
document.addEventListener("keydown", function (e) { setKey(e, true); });
document.addEventListener("keyup", function (e) { setKey(e, false); });

// 畫面上的按鈕：按住就一直做，放開就停
function holdButton(id, name) {
  const btn = document.getElementById(id);
  btn.addEventListener("pointerdown", function () { keys[name] = true; });
  for (const type of ["pointerup", "pointerleave", "pointercancel"]) {
    btn.addEventListener(type, function () { keys[name] = false; });
  }
}
holdButton("btnLeft", "left");
holdButton("btnRight", "right");
holdButton("btnJump", "jump");

// 按「開始」和「再玩一次」
document.getElementById("startBtn").addEventListener("click", startGame);
document.querySelectorAll(".againBtn").forEach(function (btn) {
  btn.addEventListener("click", startGame);
});

// 讓 gameLoop 一秒跑 60 次，電腦快或慢都一樣（老師寫好的，不用改）
let lastTime = performance.now();
let waiting = 0;
function tick(now) {
  waiting = waiting + Math.min(now - lastTime, 200);
  lastTime = now;
  while (waiting >= 1000 / 60) {
    gameLoop();
    waiting = waiting - 1000 / 60;
  }
  requestAnimationFrame(tick);
}

// 一打開網頁就先畫出第 1 關
loadLevel(0);
draw();
requestAnimationFrame(tick);
