// ===== /*TITLE*/ =====
/*STATUS*/

// ===== 數字表：改一個數字 → 按 Run → 玩玩看 =====
const goal = 5000;        // 🎯 目標：同時有這麼多金幣就贏
const timeLimit = 180;    // ⏱ 幾秒內要存到（測試時可以先改成 20）
const workerPrice = /*WP*/;   // 👷 工人一開始賣多少錢
const workerEarn = /*WE*/;     // 👷 每個工人每秒賺幾個金幣
const toolPrice = /*TP*/;     // 🔨 好工具一開始賣多少錢
const priceUp = /*PU*/;      // 📈 每買一次，價格變成幾倍

// ===== 主題：換字和表情符號，遊戲規則不變 =====
const theme = { coin: "🪙", worker: "👷", workerName: "工人", tool: "🔨", toolName: "好工具" };

// ===== 遊戲現在的樣子 =====
let coins = 0;            // 現在有幾個金幣
let workers = 0;          // 買了幾個工人
let tools = 0;            // 買了幾個好工具
let clickPower = 1;       // 點一下賺幾個金幣
let prices = { worker: workerPrice, tool: toolPrice };   // 商店現在的價格
let timeLeft = timeLimit; // 還剩幾秒
let playing = false;      // 遊戲進行中嗎？

const $ = (id) => document.getElementById(id);

// ===== 點一下大金幣 =====
function clickCoin() {
  if (!playing) return;
  coins = coins + clickPower;
  showPlus(clickPower, "click");
  updateScreen();
  checkWin();
}

// ===== 計時器：每秒做一次 everySecond =====
/*EVERY*/

// ===== 商店：買一個東西（name 是 "worker" 或 "tool"）=====
/*BUY*/

// ===== 老師寫好的小幫手 =====
// 金幣旁邊跳出「+3」；生產線上的工人（或點一下時的工具）跟著動起來
function showPlus(n, from = "work") {
  wakeUp(from === "click" ? "toolLane" : "workerLane");
  const p = document.createElement("div");
  p.className = "plus";
  p.textContent = "+" + n;
  p.style.left = 35 + Math.random() * 30 + "%";
  p.style.top = 20 + Math.random() * 20 + "%";
  $("field").appendChild(p);
  setTimeout(() => p.remove(), 800);
}

// 生產線：買了幾個，就畫幾個（新的從旁邊走進來）
const maxOnLine = 14;     // 一條線最多畫幾個，再多就寫「+N」
function drawLine(beltId, icon, count) {
  const belt = $(beltId);
  const units = belt.querySelectorAll(".unit");
  const shown = Math.min(count, maxOnLine);
  for (let i = units.length; i < shown; i++) {
    const u = document.createElement("span");
    u.className = "unit";
    u.textContent = u.dataset.icon = icon;   // 沒換主題時，CSS 會畫成像素圖
    u.addEventListener("animationend", () => u.classList.add("ready"), { once: true });
    belt.insertBefore(u, belt.querySelector(".more"));
  }
  for (let i = units.length - 1; i >= shown; i--) units[i].remove();
  belt.querySelector(".more").textContent = count > maxOnLine ? "+" + (count - maxOnLine) : "";
}

// 讓一條生產線動起來 1 秒多（沒有再叫，就停下來；工人會睡覺 💤）
const laneTimers = {};
function wakeUp(laneId) {
  $(laneId).classList.add("on");
  clearTimeout(laneTimers[laneId]);
  laneTimers[laneId] = setTimeout(() => $(laneId).classList.remove("on"), 1300);
}

// 畫面下面的一行字，2 秒後消失
let messageTimer = null;
function showMessage(text) {
  $("message").textContent = text;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => ($("message").textContent = ""), 2000);
}

// 把數字寫到畫面上
function updateScreen() {
  $("coins").textContent = coins;
  $("time").textContent = timeLeft;
  $("goalFill").style.width = Math.min(100, (coins / goal) * 100) + "%";
  $("goalText").textContent = "🎯 " + coins + " / " + goal;
  $("perClick").textContent = "+" + clickPower;
  $("perSecond").textContent = "+" + workers * workerEarn;
  $("workerCount").textContent = workers;
  $("toolCount").textContent = tools;
  $("workerPrice").textContent = prices.worker;
  $("toolPrice").textContent = prices.tool;
  $("buyWorker").classList.toggle("cant", coins < prices.worker);   // 錢不夠：變灰
  $("buyTool").classList.toggle("cant", coins < prices.tool);
  drawLine("workerBelt", theme.worker, workers);
  drawLine("toolBelt", theme.tool, tools);
}

// 存到目標就贏
function checkWin() {
  if (playing && coins >= goal) winGame();
}

// 試玩紀錄：勝利、失敗畫面上的數字
function record() {
  return "⏱ 玩了 <b>" + (timeLimit - timeLeft) + "</b> 秒<br>" +
    theme.coin + " 有 <b>" + coins + "</b> 個金幣<br>" +
    theme.worker + " 買了 <b>" + workers + "</b> 個" + theme.workerName + "<br>" +
    theme.tool + " 買了 <b>" + tools + "</b> 個" + theme.toolName;
}

function winGame() {
  playing = false;
  $("winText").textContent = "你在 " + (timeLimit - timeLeft) + " 秒存到 " + goal + " 個金幣！";
  $("winRecord").innerHTML = record();
  $("winScreen").classList.remove("hidden");
}

function loseGame() {
  playing = false;
  $("loseText").textContent = "還差 " + Math.max(0, goal - coins) + " 個金幣！";
  $("loseRecord").innerHTML = record();
  $("loseScreen").classList.remove("hidden");
}

function startGame() {
  coins = 0;
  workers = 0;
  tools = 0;
  clickPower = 1;
  prices = { worker: workerPrice, tool: toolPrice };
  timeLeft = timeLimit;
  playing = true;
  $("message").textContent = "";
  $("startScreen").classList.add("hidden");
  $("winScreen").classList.add("hidden");
  $("loseScreen").classList.add("hidden");
  updateScreen();
}

// 主題的字和表情符號
$("coinBtn").textContent = theme.coin;
$("coinIcon").textContent = theme.coin;
$("workerIcon").textContent = theme.worker;
$("workerName").textContent = theme.workerName;
$("toolIcon").textContent = theme.tool;
$("toolName").textContent = theme.toolName;
$("workerLaneName").textContent = theme.workerName;
$("toolLaneName").textContent = theme.toolName;
$("startTime").textContent = timeLimit;
$("startGoal").textContent = goal;

// 按鈕
$("coinBtn").addEventListener("click", clickCoin);
$("buyWorker").addEventListener("click", () => buy("worker"));
$("buyTool").addEventListener("click", () => buy("tool"));
$("startBtn").addEventListener("click", startGame);
document.querySelectorAll(".againBtn").forEach((b) => b.addEventListener("click", startGame));
$("coinBtn").addEventListener("dblclick", (e) => e.preventDefault());   // 點很快也不會放大

// 計時器：每 1000 毫秒（= 1 秒）叫一次 everySecond
setInterval(everySecond, 1000);
updateScreen();
