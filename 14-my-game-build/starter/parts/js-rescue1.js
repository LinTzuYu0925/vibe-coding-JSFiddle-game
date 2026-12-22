// 我的遊戲：救援 1（空白完整遊戲＋一個小玩法：太空貓接星星）
// 左右鍵移動 🐱，接到 ⭐ +1 分，碰到 🪨 少一條命；接到 10 顆星星就贏，命用完就輸。

const play = document.getElementById("play");            // 遊戲區（寬 560、高 360）
const scoreText = document.getElementById("score");      // 分數
const livesText = document.getElementById("lives");      // 命

const goal = 10;           // 接到幾顆星星就贏
const startLives = 3;      // 一開始有幾條命
const fallSpeed = 2.2;     // 東西掉下來的速度

let score = 0;
let lives = startLives;
let playing = false;
let catX = 260;            // 貓的位置（左右）
let items = [];            // 掉下來的東西：{ el, x, y, kind }
let keys = {};
let timer = 0;
let spawnTick = 0;

const cat = document.createElement("div");
cat.textContent = "🐱";
cat.style.cssText = "position:absolute;bottom:6px;font-size:42px;line-height:1;width:44px;text-align:center";
play.appendChild(cat);

function showScreen(name) {
  document.getElementById("startScreen").classList.toggle("hidden", name !== "start");
  document.getElementById("winScreen").classList.toggle("hidden", name !== "win");
  document.getElementById("loseScreen").classList.toggle("hidden", name !== "lose");
}

function updateScoreboard() {
  scoreText.textContent = score;
  livesText.textContent = lives;
}

function spawn() {
  const kind = Math.random() < 0.7 ? "star" : "rock";
  const el = document.createElement("div");
  el.textContent = kind === "star" ? "⭐" : "🪨";
  el.style.cssText = "position:absolute;font-size:32px;line-height:1;width:36px;text-align:center";
  const x = Math.random() * (560 - 36);
  el.style.left = x + "px";
  play.appendChild(el);
  items.push({ el, x, y: -36, kind });
}

function loop() {
  if (!playing) return;
  if (keys["ArrowLeft"]) catX -= 6;
  if (keys["ArrowRight"]) catX += 6;
  catX = Math.max(0, Math.min(560 - 44, catX));
  cat.style.left = catX + "px";

  spawnTick++;
  if (spawnTick % 40 === 0) spawn();

  for (const it of items) {
    it.y += fallSpeed;
    it.el.style.top = it.y + "px";
    const hit = it.y > 360 - 50 && it.y < 360 - 6 && Math.abs(it.x + 18 - (catX + 22)) < 32;
    if (hit) {
      if (it.kind === "star") score += 1;
      else lives -= 1;
      it.dead = true;
      updateScoreboard();
    } else if (it.y > 360) {
      it.dead = true;
    }
  }
  items.filter(it => it.dead).forEach(it => it.el.remove());
  items = items.filter(it => !it.dead);

  if (score >= goal) return endGame(true);
  if (lives <= 0) return endGame(false);
  timer = requestAnimationFrame(loop);
}

function startGame() {
  items.forEach(it => it.el.remove());
  items = [];
  score = 0;
  lives = startLives;
  spawnTick = 0;
  catX = 260;
  playing = true;
  updateScoreboard();
  showScreen("play");
  cancelAnimationFrame(timer);
  timer = requestAnimationFrame(loop);
}

function endGame(won) {
  playing = false;
  document.getElementById("winText").textContent = "你接到了 " + score + " 顆星星！";
  document.getElementById("loseText").textContent = "石頭太多了，只接到 " + score + " 顆";
  showScreen(won ? "win" : "lose");
}

document.addEventListener("keydown", e => { keys[e.key] = true; if (e.key.startsWith("Arrow")) e.preventDefault(); });
document.addEventListener("keyup", e => { keys[e.key] = false; });
document.getElementById("startBtn").addEventListener("click", startGame);
document.querySelectorAll(".againBtn").forEach(btn => btn.addEventListener("click", startGame));
showScreen("start");
