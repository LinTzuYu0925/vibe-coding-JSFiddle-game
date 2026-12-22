// 我的遊戲：空白完整遊戲（起始遊戲）
// 已經有：開始畫面、勝利畫面、失敗畫面、再玩一次按鈕。
// 還沒有：遊戲本身。「開始」按下去只會看到一個空的遊戲區。
// 請 AI 幫你把遊戲寫在 #play 裡，這份 JavaScript 整份換掉。

const play = document.getElementById("play");            // 遊戲區（寬 560、高 360）
const scoreText = document.getElementById("score");      // 分數
const livesText = document.getElementById("lives");      // 命

let score = 0;
let lives = 3;
let playing = false;

// 換畫面：name 是 "start"（開始）、"play"（玩）、"win"（贏）、"lose"（輸）
function showScreen(name) {
  document.getElementById("startScreen").classList.toggle("hidden", name !== "start");
  document.getElementById("winScreen").classList.toggle("hidden", name !== "win");
  document.getElementById("loseScreen").classList.toggle("hidden", name !== "lose");
}

function updateScoreboard() {
  scoreText.textContent = score;
  livesText.textContent = lives;
}

// 開始一場新遊戲（開始鈕、再玩一次鈕都會叫它）
function startGame() {
  score = 0;
  lives = 3;
  playing = true;
  updateScoreboard();
  showScreen("play");
}

// 遊戲結束：won 是 true 就是贏，false 就是輸
function endGame(won) {
  playing = false;
  showScreen(won ? "win" : "lose");
}

document.getElementById("startBtn").addEventListener("click", startGame);
document.querySelectorAll(".againBtn").forEach(btn => btn.addEventListener("click", startGame));
showScreen("start");
