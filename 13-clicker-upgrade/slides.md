---
theme: default
title: 點點工廠：用試玩的數字調難度
info: |
  國小 Vibe Coding 遊戲課第 13 堂：點點遊戲（clicker）。計時器（每秒做一次）、越買越貴；用試玩的數字（「我 67 秒就贏了」）請 AI 說要改哪個數字；做出 3 分鐘內存到 5000 金幣的點點工廠。
colorSchema: dark
layout: default
transition: slide-left
mdc: true
aspectRatio: 16/9
fonts:
  provider: none
---

# 點點工廠：用試玩的數字調難度

<div class="cols" style="grid-template-columns:3fr 2fr;align-items:center;margin-top:.6rem">
<div>
  <div class="tag green" style="font-size:.9rem">第 13 堂</div>
  <div class="big">今天做一個<br><span class="yellow">越點越多、越買越快</span>的遊戲 🏭</div>
  <div class="row" style="justify-content:flex-start;gap:.5rem;margin-top:1.2rem">
    <span class="tag neon">👆 點金幣</span>
    <span class="tag orange">👷 工人每秒賺</span>
    <span class="tag pink">📈 越買越貴</span>
    <span class="tag green">🔢 用數字告訴 AI</span>
  </div>
  <p class="small" style="margin-top:1.2rem">國小 Vibe Coding 遊戲課 · JSFiddle ＋ AI</p>
</div>
<div class="center">
  <div class="shot fit" style="--h:14rem">
    <span class="label tag neon">真實畫面 · 老師的完成版</span>
    <img src="/img/real-full.png" alt="The finished clicker game: coins, workers, tools">
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。「今天做一個點點遊戲：點金幣賺錢，買工人幫你賺，越買越貴。你們還要學一種新的跟 AI 說話的方法：不說『調難一點』，說『我 67 秒就贏了』，用試玩的數字。」

【課前準備，第一次用這份投影片一定要看】
1. 4 個 fiddle 已經建好了（2026-12-15，Claude 用 Chrome 建立，沒有登入，所以不在老師的 JSFiddle 帳號裡；匿名的 fiddle 可能 180 天後過期，過期前請用老師帳號重建）。網址都在 13-clicker-upgrade/fiddles.json（只改這一個地方：投影片和備註的連結會自動更新）。
   原始碼在 13-clicker-upgrade/starter/：起始遊戲 clicker-0.html、救援 1–3 rescue-1/2/3.html（救援 3 = 完整版）。
2. 救援的連結只放在第 25 頁「救援站」，STEP 頁面上沒有連結，免得學生點錯。要給救援時說「翻到第 25 頁，Fork 救援 2」。
3. Google Classroom 建立作業「第 13 堂：點點工廠」，加選填的「設計卡」欄位（目標／規則／挑戰／回饋）。
4. 自己用第 18 頁的 Prompt 問 ChatGPT 或 Gemini 一次：它是不是只回答「哪個數字、改成多少、為什麼」，沒有給一大段程式？
5. 數字表一開始故意太簡單：STEP 2 做完，點得普通快的人大約 67 秒就贏（老師用程式測過，NOTES.md 有表）。這是 STEP 3 要調的。
6. 今天的試玩要真的玩：一場最多 3 分鐘。第 17、19 頁兩場加起來要留 13 分鐘，不要省。

網址：

起始遊戲 [[fiddle:starter]]

救援 1 [[fiddle:rescue1]]

救援 2 [[fiddle:rescue2]]

救援 3（完整版） [[fiddle:rescue3]]
-->

---

# 玩玩看：工人怎麼不工作？

<Step label="暖身" actor="all" />

<div class="cols" style="grid-template-columns:1.15fr 1fr;margin-top:-.1rem;gap:1.2rem;align-items:start">
  <div class="center">
    <div class="shot fit" style="--h:15rem"><span class="label tag pink">真實畫面 · 起始遊戲</span><img src="/img/real-starter.png" alt="Starter: two workers bought, 每秒 +10, but the coins do not grow">
      <div class="hl" style="left:13.5%;top:72.5%;width:11.5%;height:10.5%"></div>
    </div>
    <div class="card pink" style="font-size:1.05rem;margin-top:.7rem">買了 2 個 👷，走上生產線就<b>睡覺 💤</b>；<br>寫著「每秒 +10」，可是金幣<b>一直不動</b>！</div>
  </div>
  <div>
    <div class="card yellow" style="margin-top:0"><span class="q">❓ 這個遊戲的目標是什麼？</span></div>
    <div class="card" style="font-size:1.1rem">⏱ 180 秒內，同時存到 🎯 <b class="yellow">5000</b> 個金幣</div>
    <div class="card yellow"><span class="q">❓ 什麼讓它變難？</span></div>
    <div class="card" style="font-size:1.1rem">時間只有 3 分鐘；買東西要<b>花掉</b>金幣</div>
  </div>
</div>

<!--
⏱ 4 分鐘。投影起始遊戲（Fork 之前老師自己開）：按「開始」，點金幣 20 下（上面的 🪙 一直加），買 2 個 👷（10 元一個），等 5 秒。
指紅框：「工人走上生產線就睡覺了 💤。上面寫每秒 +10，可是金幣有沒有變？」（沒有）「今天第一件事就是叫他們工作。」
生產線是老師寫好的：買一個工人（或好工具），它就從旁邊走上輸送帶。工人有賺錢的時候才會動，沒賺就睡覺。
再問：「這個遊戲的目標是什麼？」（3 分鐘內存到 5000）「什麼讓它變難？」（時間、買東西會花錢）
重點：目標是「同時有」5000 個金幣：一直買東西，錢就存不起來。要想：什麼時候買、什麼時候存。
常見狀況：學生問「怎麼不直接點 5000 下？」→ 一秒點 4 下，3 分鐘也只有 720 下。所以一定要買工人。
（這一頁只用老師自己的遊戲，不放別的點點遊戲。）
-->

---

# 今天的重點字：回饋＋挑戰

<div style="display:grid;grid-template-columns:1fr 1fr 1.6fr 1.6fr;gap:.7rem;margin-top:.1rem;align-items:stretch">
  <div class="card" style="margin:0;opacity:.6"><div class="tag neon">目標</div><div class="small">我要做到什麼？</div></div>
  <div class="card green" style="margin:0;opacity:.6"><div class="tag green">規則</div><div class="small">可以做什麼、不能做什麼？</div></div>
  <div class="card orange" style="margin:0;border-width:6px"><div class="tag orange">回饋 Feedback</div><div class="yellow" style="font-weight:900;font-size:1.2rem">遊戲怎麼回答我？</div></div>
  <div class="card pink" style="margin:0;border-width:6px"><div class="tag pink">挑戰 Challenge</div><div class="yellow" style="font-weight:900;font-size:1.2rem">什麼讓它變難？</div></div>
</div>

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:.6rem;gap:1rem">
  <div class="card orange" style="margin:0"><span class="tag">示意圖</span> <b>回饋的圈圈：越轉越快</b>
    <div class="loop">
      <div style="left:36%;top:2%">👆 點</div>
      <div style="left:68%;top:38%">🪙 金幣跳</div>
      <div style="left:36%;top:76%">🛒 買 👷</div>
      <div style="left:2%;top:38%">⏱ 每秒賺更多</div>
      <i>🔄</i>
    </div>
  </div>
  <div>
    <div class="card pink" style="margin:0;font-size:1.05rem">🔥 <b>挑戰</b>：⏱ 只有 3 分鐘；📈 越買越貴；🎯 要<b>存</b>到 5000</div>
    <div class="card" style="margin-top:.5rem"><span class="tag">示意圖</span> <b>挑戰要剛剛好</b>
      <div class="scale" style="margin-top:.3rem">
        <div class="s-easy">😴 太簡單<br><span class="small">一下就贏</span></div>
        <div class="s-ok">😄 剛剛好<br><span class="small">差一點點才贏</span></div>
        <div class="s-hard">😤 太難<br><span class="small">怎樣都贏不了</span></div>
      </div>
    </div>
  </div>
</div>

<style>
.loop { position: relative; height: 12.5rem; margin-top: .3rem; font-weight: 900; font-size: 1.1rem; }
.loop > div { position: absolute; background: #0c1130; border: 3px solid var(--orange); padding: .15rem .5rem; white-space: nowrap; box-shadow: 3px 3px 0 #000; }
.loop i { position: absolute; left: 44%; top: 38%; font-style: normal; font-size: 2.6rem; line-height: 1; }
</style>

<!--
⏱ 3 分鐘。「上兩堂看了規則和挑戰。今天看兩個字：回饋和挑戰。」
指左邊的圈圈：「點一下，金幣跳出 +1，這是回饋。錢夠了買工人，工人每秒幫你賺，錢來得更快，又可以再買……這個圈圈越轉越快，所以點點遊戲很好玩。」
再指右邊：「可是如果圈圈轉得太快，一下就贏了，好玩嗎？」（不好玩，太簡單）「所以要有挑戰：時間、越買越貴。」
量尺上次學過（第 11 堂）。今天會用新方法把它調到剛剛好：用試玩的數字。
-->

---

# 今天的路線圖

<div class="card orange" style="margin-top:.1rem;font-size:1.15rem">🤖 <b>今天跟 AI 學：</b>不說「調難一點」，說<b class="yellow">試玩的數字</b>（「我 67 秒就贏了，買了 41 個工人」）→ AI 告訴你<b>改哪個數字、改多少</b> → 你自己改、<b>再玩一場比比看</b></div>

<div class="flow road" style="margin-top:.8rem">
  <div class="card"><div class="tag neon">起始遊戲</div><img src="/img/real-starter.png" alt=""><div>點得到<br>工人不工作</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 1</div><img src="/img/real-step1.png" alt=""><div>工人每秒賺</div><div class="pf">✏️ 自己寫 4 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 2</div><img src="/img/real-cant.png" alt=""><div>越買越貴</div><div class="pf">✏️ 自己寫 4 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 3</div><img src="/img/real-win.png" alt=""><div>調到剛剛好</div><div class="pf">✏️ 填試玩數字</div></div>
  <div class="arrow-r">➜</div>
  <div class="card green"><div class="tag green">我的版本</div><div style="font-size:3.2rem;line-height:5.6rem">🎨</div><div>自己選一個改</div><div class="pf">✏️ 自己寫</div></div>
</div>
<div class="small" style="margin-top:.5rem">小圖都是<b>真實畫面</b>（老師的遊戲每一步的樣子）</div>

<style>
.road .card { padding: .35rem; font-size: 1rem; font-weight: 900; }
.road img { height: 5.6rem; width: auto; margin: .2rem auto; display: block; border: 2px solid #fff; }
.road .pf { margin-top: .25rem; background: var(--pink); color: #000; font-size: .95rem; }
.road .arrow-r { font-size: 1.2rem; }
</style>

<!--
⏱ 2 分鐘。先念橘色那一行：「上次我們說感覺：『跳太低』。今天更厲害：說數字。數字是證據，AI 一看就知道差多少。」
從左到右指一遍：起始遊戲（工人不工作）→ STEP 1 工人每秒賺 → STEP 2 越買越貴、錢不夠會說還差多少（今天最難）→ STEP 3 跟同學試玩、用數字請 AI 調 → 我的版本。
改程式的方法跟上次一樣：只換一個函式（STEP 1 換 everySecond，STEP 2 換 buy）。STEP 3 不換程式，只改一個數字。
四格 Prompt 今天每一格都自己寫，沒有字庫（第 12 堂起都是這樣）。
-->

---

# Fork 今天的起始遊戲

<Step label="SETUP" n="1" actor="all" />

<div class="cols" style="grid-template-columns:2fr 3fr;margin-top:.1rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li>點開起始遊戲：<br><Fiddle k="starter" /></li>
    <li>按上方 <b class="yellow">Fork</b>（分岔箭頭）</li>
    <li>網址的<b>遊戲編號</b>變了 = <b class="green">你自己的</b> 🎉</li>
    <li>按 <b class="neon">☁️ Save</b> 存一次</li>
    <li>按 <b>Run</b> → 開始 → 點 🪙、買 👷</li>
  </ol>
  <div class="warn" style="font-size:1.02rem">⚠️ 遊戲編號跟起始遊戲<b>一樣</b>？→ 還沒 Fork</div>
</div>
<div>
<div class="small" style="margin-bottom:.2rem">真的程式：起始遊戲 JavaScript 第 6–11 行（<b>數字表</b>）</div>

```js {lines:true,startLine:6}
const goal = 5000;        // 🎯 目標：同時有這麼多金幣就贏
const timeLimit = 180;    // ⏱ 幾秒內要存到（測試時可以先改成 20）
const workerPrice = 10;   // 👷 工人一開始賣多少錢
const workerEarn = 5;     // 👷 每個工人每秒賺幾個金幣
const toolPrice = 50;     // 🔨 好工具一開始賣多少錢
const priceUp = 1.1;      // 📈 每買一次，價格變成幾倍
```

<div class="card green" style="font-size:1.05rem;line-height:1.5">🧠 <b>數字表</b>：像上次的手感數字。改一個數字，<b>規則沒變</b>，遊戲<b>難不難</b>變了。STEP 3 會用到。</div>
</div>
</div>

<!--
起始遊戲 [[fiddle:starter]]

⏱ 2 分鐘（登入時間不算在這裡）。全班一起，老師投影同步操作。上次做過，只是提醒。
「今天是新遊戲，不要打開上次的遊戲，要 Fork 今天的起始遊戲。」做完看網址：遊戲編號跟投影片上的不一樣才對。
Fork 好請學生按 Run → 開始 → 點金幣 → 買工人：工人不會賺錢。「這就是 STEP 1 要修的。」
指右邊的數字表：最上面這 6 行是今天的「數字表」，第 11 堂叫手感數字，今天叫數字表。先不要改，STEP 3 才改。
JSFiddle 的介面是簡體中文（运行＝Run，保存＝Save，Fork 是分岔的圖示），按鈕位置跟之前一樣。 zh-ok
-->

---

# 新點子：每秒做一次（計時器）

<div class="cols" style="grid-template-columns:1fr 1.15fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div class="card" style="margin:0"><span class="tag">示意圖</span> <b>三種時間，比一比</b>
    <table class="sym" style="margin-top:.4rem">
      <tr><th>哪一堂</th><th>多久做一次</th></tr>
      <tr><td>第 8 堂 翻牌</td><td>⏳ <b>等 1 秒</b>，做<b>一次</b>（蓋回去）</td></tr>
      <tr><td>第 11 堂 跳跳</td><td>🔁 一秒做 <b>60 次</b>（畫面一直動）</td></tr>
      <tr><td><b class="yellow">今天 點點</b></td><td>⏱ <b class="yellow">每 1 秒做一次</b>，一直做</td></tr>
    </table>
  </div>
  <div class="card green" style="font-size:1.08rem;line-height:1.55">⏱ <b>計時器 Timer</b>：像鬧鐘，<b>每秒響一次</b>；每響一次，就做一次 <code>everySecond</code></div>
  <div class="card" style="font-size:1.02rem"><b>🔍 找找看</b>：點 JS 窗格 → <code>Ctrl+F</code> → 打 <code>setInterval</code> → <code>Enter</code></div>
</div>
<div>
<div class="small" style="margin-bottom:.2rem">真的程式：起始遊戲 JavaScript 第 186 行</div>

```js {lines:true,startLine:186}
setInterval(everySecond, 1000);
```

<div style="font-size:1.05rem;line-height:1.55;margin-bottom:.5rem"><code>1000</code> 毫秒 ＝ <b>1 秒</b>：每 1 秒叫一次 <code>everySecond</code></div>

<div class="small" style="margin-bottom:.2rem">第 37–42 行：現在的 <code>everySecond</code></div>

```js {39} {lines:true,startLine:37}
function everySecond() {
  if (!playing) return;
  timeLeft = timeLeft - 1;          // 倒數一秒
  updateScreen();
  if (timeLeft <= 0) loseGame();    // 時間到就輸
}
```

<div class="card pink" style="font-size:1.02rem;line-height:1.5">現在每一秒只做一件事：<b>倒數</b>。工人賺錢？<b>沒有寫</b> → STEP 1 要加</div>
</div>
</div>

<!--
⏱ 3 分鐘。「翻牌遊戲，兩張不一樣要等 1 秒再蓋回去，那是『等一下，做一次』。跳跳平台一秒畫 60 次。今天的點點工廠：每 1 秒做一次，一直做到遊戲結束。」
「這個叫計時器，像鬧鐘每秒響一次。」全班一起：點 JS 窗格 → Ctrl+F → setInterval → Enter，找到第 186 行。
「1000 是什麼？」（1000 毫秒 = 1 秒）「改成 500 會怎樣？」（半秒一次，時間會倒數得很快）不用真的改。
再 Ctrl+F function everySecond，看第 37–42 行：每一秒只倒數，沒有工人賺錢。「STEP 1 就是請 AI 在這裡加上工人賺錢。」
不用懂 if (!playing) return;，說「遊戲沒在玩就不做」。
-->

---

# STEP 1 目標：工人每秒幫你賺

<Step n="1" kind="目標" actor="all" />

<div style="display:flex;align-items:center;justify-content:center;gap:1rem;margin-top:-.3rem">
  <div class="shot fit" style="--h:11rem"><span class="label tag neon">現在</span><img src="/img/real-starter.png" alt="Starter: workers bought but coins do not grow"></div>
  <div class="big yellow">➜</div>
  <div class="shot fit" style="--h:11rem"><span class="label tag green">STEP 1 完成</span><img src="/img/real-step1.png" alt="Rescue 1: three workers, +15 every second"></div>
</div>

<div class="row" style="margin-top:.6rem;gap:.6rem;align-items:stretch;font-size:1.02rem">
  <div class="card green" style="flex:1.7;margin:0"><b>✅ 你會看到</b><br>每一秒：金幣 ＋ <b>工人數 × <code>workerEarn</code></b>（3 個工人 × 5 ＝ 每秒 <b>+15</b>），跳出 <b>「+15」</b>，生產線上的工人<b>醒來工作</b></div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>倒數停了；時間到不會輸；存到 5000 不會贏</div>
  <div class="card" style="flex:.9;margin:0"><b>⏭️ 之後再做</b><br>越買越貴：STEP 2</div>
</div>
<div class="small" style="margin-top:.3rem">兩張都是<b>真實畫面</b>（老師的起始遊戲和救援 1）</div>

<!--
⏱ 2 分鐘。「STEP 1 只換 everySecond：讓工人每秒賺錢。」
綠色卡就是第 9 頁 Prompt ① ② 要寫的：每一秒，金幣加上「工人數 × workerEarn」，再用 showPlus 跳出賺了多少。
showPlus 是老師寫好的：它一跳出來，生產線上的工人就會動（老師寫好的，不用請 AI 做）。所以 AI 有叫 showPlus，工人就醒了。
問：「3 個工人，每個每秒賺 5，一秒賺幾個？」（15）「這就是乘法：工人數 × 每個賺多少。」
粉紅卡是 ③：原本的倒數、時間到就輸，不能壞；工人賺到 5000 也要會贏（checkWin）。
-->

---

# STEP 1 步驟

<Step n="1" kind="步驟" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li><b>複製程式</b>：點一下 JS 窗格 → <code>Ctrl+A</code> 全選 → <code>Ctrl+C</code></li>
    <li><b class="pink">✏️ 寫 4 格</b>：下一頁粉紅色的框，用自己的話，答案在第 7 頁</li>
    <li><b>貼上程式</b>：最後一個框點一下 → <code>Ctrl+V</code></li>
    <li><b>貼給 AI</b>：按「📋 複製」→ AI 對話框 <code>Ctrl+V</code> → 送出</li>
    <li><b class="yellow">只換函式</b>：AI 的 <code>everySecond</code> 按「複製」→ <code>Ctrl+F</code> <code>function everySecond</code> → 選起舊的 → <code>Ctrl+V</code></li>
    <li><b class="yellow">先玩，再存</b>：按 <b>Run</b>，照第 10 頁檢查，才按 <b>☁️ Save</b></li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:.3rem;font-size:1.02rem"><b>🧠 上次學過：選起一個函式</b><br>點 <code>function</code> 最前面 → 按住 <code>Shift</code> → 點最後的 <code>}</code> 後面<br><span class="small">選歪了？<code>Ctrl+Z</code></span></div>
  <div class="card" style="font-size:1.02rem">在窗格裡按<b>滑鼠右鍵</b>也可以：全選 → 複製 → 貼上</div>
</div>
</div>

<!--
⏱ 1 分鐘。跟上次一樣的六步，只是函式叫 everySecond。
最常錯：① AI 的函式貼在舊的旁邊，變成兩個 everySecond：Ctrl+F 搜尋 function everySecond 應該只有 1 個。
② AI 連 setInterval(everySecond, 1000); 也一起給：不要貼，程式最下面已經有了（貼兩次會一秒賺兩次、倒數兩次）。
③ AI 給整份程式：只複製 everySecond 那一段。
-->

---

# STEP 1 Prompt

<Step n="1" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 1：工人每秒賺">
<p>我在 JSFiddle 做「點點工廠」點點遊戲。HTML 和 CSS 已經做好了，請只改 JavaScript。程式最下面有 setInterval(everySecond, 1000)，所以每 1 秒會呼叫一次 everySecond()。程式已經有：coins（金幣）、workers（買了幾個工人）、workerEarn（每個工人每秒賺幾個）、timeLeft（剩幾秒）、playing（遊戲進行中嗎）、showPlus(n)（金幣旁邊跳出 +n，生產線上的工人會跟著動）、updateScreen()、checkWin()（存到目標就贏）、loseGame()。現在 everySecond 只會倒數，買了工人也不會賺錢。</p>
<p><b>① 加什麼：</b><Ph hover="範例：工人每秒幫我＿＿">要加什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph hover="範例：每一秒，金幣加上 workers × ＿＿，再用 showPlus 跳出＿＿">它怎麼動？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph hover="範例：倒數、時間到＿＿、存到 5000＿＿">哪些不能壞？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph hover="範例：買＿個工人，看每秒加多少">怎麼玩來檢查？</Ph></p>
<p>請只給我「完整的 everySecond 函式」（從 function everySecond 到它最後的 }），並寫出函式的名字，不要給整份程式，也不要再加一個 setInterval。</p>
<p><Ph code hover="先在 JS 窗格 Ctrl+A、Ctrl+C，再回到這裡 Ctrl+V">貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 寫 4 格</b>（看第 7 頁綠色、粉紅色卡）<br>
    <span class="small">沒有字庫，用自己的話，短短的就好；滑鼠停在框框上有提示</span><br>
    <span class="n">1</span>要加什麼？<br>
    <span class="n">2</span>每一秒，金幣怎麼變？<br>
    <span class="n">3</span>哪些不能壞？<br>
    <span class="n">4</span>你會怎麼檢查？</div>
  <div class="card green" style="font-size:.98rem">🔍 <code>Ctrl+F</code> <code>function everySecond</code>：<b>只有 1 個</b><br><code>Ctrl+F</code> <code>setInterval</code>：<b>只有 1 個</b><br><code>Ctrl+F</code> <code>workerEarn</code>：在 <code>everySecond</code> 裡<b>找得到</b></div>
</div>
</div>

<!--
⏱ 6 分鐘。學生自己做，老師巡堂。四格都空、沒有字庫（第 12 堂起都這樣），滑鼠停在框上有範例。
老師心裡的參考答案（學生卡住再說）：
① 工人每秒幫我賺錢 ② 每一秒，金幣加上 workers × workerEarn，再用 showPlus 跳出賺了多少（0 個工人就不用跳）③ 倒數、時間到會輸、存到 5000 會贏 ④ 買 3 個工人，看每秒是不是加 15。
老師寫好的背景句裡有 AI 看不到的名字（workers、workerEarn、showPlus、checkWin）。沒寫，AI 會自己取名字，接不上。
最後一句「不要再加一個 setInterval」是老師加的：AI 很常在函式裡面再放一個 setInterval，結果越跑越快。
AI 常見錯誤：
・寫成 coins = coins + workerEarn（忘了乘工人數）：買幾個工人都只賺 5。
・把 checkWin() 弄丟：金幣超過 5000 還在玩（第 10 頁抓得到）。
・把倒數或 loseGame 弄丟：時間停住、不會輸。
-->

---

# STEP 1 檢查

<Step n="1" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.08rem">
  <li>Run → 開始 → 點 30 下 → 買 <b>3 個</b> 👷</li>
  <li>每一秒 🪙 <b>+15</b>，跳出「+15」，生產線上的 👷 <b>在工作</b>（不睡覺了）</li>
  <li>⏱ 秒數還在<b>倒數</b></li>
  <li>🧪 測輸：<code>Ctrl+F</code> <code>timeLimit</code> → <code>180</code> 改 <code>20</code> → Run → 等 20 秒 → <b>失敗畫面</b> → <b class="pink">改回 180</b></li>
</ul>
<div class="card green" style="font-size:1.05rem;margin-top:.4rem">🎉 都打勾、改回 180 → <b>☁️ Save</b> → STEP 1 完成！</div>
<div class="small">😵 卡住 10 分鐘？<b>舉手</b>，老師會告訴你怎麼辦</div>
</div>
<div>
  <div class="shot fit" style="--h:8.5rem"><span class="label tag green">3 個工人：每秒 +15</span><img src="/img/real-step1.png" alt="Rescue 1: +15 every second"></div>
  <table class="sym" style="margin-top:.5rem">
    <tr><th>你看到</th><th>這樣告訴 AI</th></tr>
    <tr><td>一秒跳好幾次、越來越快</td><td>「每一秒金幣加了好幾次」</td></tr>
    <tr><td>買幾個工人都只 +5</td><td>「買 3 個工人，每秒還是只加 5」</td></tr>
    <tr><td>秒數不動了</td><td>「換了以後，時間不倒數了」</td></tr>
    <tr><td>有賺錢，工人還在睡 💤</td><td>「有加錢，可是沒有跳出 +15」</td></tr>
  </table>
</div>
</div>

<!--
救援 1 [[fiddle:rescue1]]

⏱ 5 分鐘。一項一項打勾，都過才 ☁️ Save。
第 4 項是第 8 堂學過的「數字改小再測」：要測時間到會不會輸，不用真的等 3 分鐘。測完一定要改回 180 再 Save。
症狀表：一次只告訴 AI 一個問題，用「我做了什麼＋看到什麼＋我期待什麼」，並貼上最新的 JavaScript。
「一秒跳好幾次」= 有兩個 setInterval：Ctrl+F setInterval 會找到 2 個，刪掉 everySecond 裡面那個（或請 AI 修）。
卡住 10 分鐘、或 AI 額度用完：翻到第 25 頁，Fork 救援 1。
-->

---

# 新點子：越買越貴

<div class="cols" style="grid-template-columns:1.1fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div class="card" style="margin:0"><span class="tag">示意圖</span> <b>工人的價格：每買一次 × <code>priceUp</code></b>
    <div class="ladder">
      <div><b>× 1</b><span>10</span><span>10</span><span>10</span><span>10</span><span>10</span><em>永遠一樣</em></div>
      <div><b>× 1.1</b><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><em>慢慢變貴</em></div>
      <div><b>× 2</b><span>10</span><span>20</span><span>40</span><span>80</span><span>160</span><em>很快變貴</em></div>
    </div>
    <div class="small" style="margin-top:.3rem">第 1、2、3、4、5 個工人的價格（四捨五入成整數）</div>
  </div>
  <div class="card green" style="font-size:1.05rem;line-height:1.5">🧠 <b>會長大的數字</b>：<code>價格 ＝ 價格 × priceUp</code><br>每買一次，價格就變大一點</div>
</div>
<div>
  <div class="card pink" style="margin-top:0;font-size:1.1rem;line-height:1.6">❓ <b>如果工人永遠 10 元？</b><br>錢一夠就買，買 50 個、100 個……<br>一下就到 5000 → <b>沒有挑戰</b> 😴</div>
  <div class="card yellow" style="font-size:1.1rem;line-height:1.6">📈 <b>越買越貴</b>：<br>要想一想<b>先買</b>還是<b>先存</b> → 有挑戰 😄</div>
  <div class="card" style="font-size:1.02rem">回饋讓圈圈轉得快，<b>挑戰</b>讓它不要轉太快</div>
</div>
</div>

<style>
.ladder { display: grid; gap: .35rem; margin-top: .4rem; }
.ladder > div { display: grid; grid-template-columns: 4.2rem repeat(5, 1fr) 5.5rem; white-space: nowrap; gap: .25rem; align-items: center; font-weight: 900; }
.ladder span { text-align: center; background: #0c1130; border: 2px solid var(--yellow); color: var(--yellow); }
.ladder em { font-style: normal; font-size: .9rem; opacity: .9; }
.ladder > div:last-child span { border-color: var(--pink); color: var(--pink); }
</style>

<!--
⏱ 3 分鐘。「現在工人永遠 10 元。如果一直 10 元，會怎樣？」（一直買，一下就贏）「太簡單，就沒有挑戰了。」
指表：「× 1.1 是每次貴一點點：10、11、12、13。× 2 是每次變 2 倍：10、20、40、80、160，很快就買不起。」
「priceUp 已經在數字表裡了（第 11 行），現在是 1.1。STEP 2 請 AI 用它，讓每買一次價格 × priceUp。」
四捨五入：10 × 1.1 = 11，11 × 1.1 = 12.1 → 12。價格不能有小數，所以要四捨五入成整數（Math.round，不用記）。
再問：「越買越貴，你會一直買嗎？」引導出：要想先買還是先存（目標是同時有 5000 個）。
-->

---

# STEP 2 目標：越買越貴、買不起要說

<Step n="2" kind="目標" actor="me" />

<div class="cols" style="grid-template-columns:1fr 1fr 1fr;margin-top:-.4rem;gap:.8rem;align-items:start">
  <div class="center">
    <div class="shot fit" style="--h:8.6rem"><span class="label tag neon">買之前</span><img src="/img/real-price-before.png" alt="Before buying: worker costs 10"></div>
    <div class="card" style="font-size:1rem;margin-top:.6rem">錢夠才買：<b>扣錢</b>、👷 <b>＋1</b></div>
  </div>
  <div class="center">
    <div class="shot fit" style="--h:8.6rem"><span class="label tag green">買了以後</span><img src="/img/real-price-after.png" alt="After buying six workers: the price is now 17"></div>
    <div class="card green" style="font-size:1rem;margin-top:.6rem">價格 × <code>priceUp</code>，四捨五入<br>10 → 11 → 12 → 13……</div>
  </div>
  <div class="center">
    <div class="shot fit" style="--h:8.6rem"><span class="label tag pink">錢不夠</span><img src="/img/real-cant.png" alt="Not enough money: 還差 11"></div>
    <div class="card pink" style="font-size:1rem;margin-top:.6rem">跳出「<b>還差 11 🪙</b>」（<code>showMessage</code>）<br>錢<b>不會</b>變負的</div>
  </div>
</div>

<div class="row" style="margin-top:.4rem;gap:.6rem;font-size:1.02rem;align-items:stretch">
  <div class="card orange" style="flex:1;margin:0"><b>💬 回饋</b>：按了買不起，遊戲要<b>回答你</b>為什麼</div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b>：工人不賺了（STEP 1）；🔨 好工具壞掉</div>
</div>
<div class="small" style="margin-top:.2rem">三張都是<b>真實畫面</b>（救援 2）</div>

<!--
⏱ 2 分鐘。「STEP 2 換另一個函式：buy，買東西的那一個。」
三張圖就是第 13 頁 Prompt 的答案：錢夠才買（扣錢、數量加 1）、價格 × priceUp 再四捨五入、錢不夠就說還差多少。
「現在錢不夠按了，什麼都沒發生。玩的人會想：壞掉了嗎？這就是回饋不夠。」
showMessage(文字) 是老師寫好的小幫手：畫面下面出現一行字，2 秒後消失。
好工具（🔨）也走同一個 buy：每買一個，點一下多賺 1，價格也要越來越貴。
這是今天最難的一步。卡住超過 10 分鐘的，早一點給救援 2。
-->

---

# STEP 2 Prompt

<Step n="2" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 2：越買越貴">
<p>我在 JSFiddle 做「點點工廠」點點遊戲，現在點金幣會賺錢，工人每秒會賺錢。HTML 和 CSS 已經做好了，請只改 JavaScript。按商店的按鈕會呼叫 buy(name)，name 是 "worker"（工人）或 "tool"（好工具）。程式已經有：coins、workers、tools、clickPower（點一下賺幾個）、prices（prices.worker、prices.tool 是現在的價格）、priceUp（每買一次價格變成幾倍）、showMessage(文字)（畫面下面出現一行字）、theme.coin（金幣的表情符號）、updateScreen()。現在 buy 錢夠就買，但價格永遠一樣；錢不夠時按了沒有任何反應。</p>
<p><b>① 加什麼：</b><Ph hover="範例：越買越＿＿；錢不夠的時候＿＿">要加什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph hover="範例：錢夠才買：扣錢、數量加 1、價格 × ＿＿ 再四捨五入成整數；錢不夠就用 showMessage 說「還差＿＿」">它怎麼動？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph hover="範例：工人每秒賺、好工具＿＿">哪些不能壞？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph hover="範例：連買 3 個工人，看價格＿＿；錢不夠按按看">怎麼玩來檢查？</Ph></p>
<p>請只給我「完整的 buy 函式」，並寫出函式的名字，不要給整份程式。</p>
<p><Ph code hover="先在 JS 窗格 Ctrl+A、Ctrl+C，再回到這裡 Ctrl+V（要貼最新的程式）">貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 寫 4 格</b>（看第 11、12 頁）<br>
    <span class="small">沒有字庫，用自己的話；滑鼠停在框框上有提示</span><br>
    <span class="n">1</span>要加什麼？（兩件事）<br>
    <span class="n">2</span>錢夠時怎樣？錢不夠時怎樣？<br>
    <span class="n">3</span>哪些不能壞？<br>
    <span class="n">4</span>你會怎麼檢查？</div>
  <div class="card yellow" style="font-size:1.02rem"><b>💡 ② 有兩種情況</b><br>錢夠 → ？　錢不夠 → ？</div>
  <div class="card green" style="font-size:.98rem">🔍 <code>Ctrl+F</code> <code>function buy</code>：<b>只有 1 個</b><br><code>Ctrl+F</code> <code>priceUp</code>：在 <code>buy</code> 裡<b>找得到</b></div>
</div>
</div>

<!--
⏱ 6 分鐘。學生自己做，老師巡堂。四格都空、沒有字庫，滑鼠停在框上有範例。
記得貼「最新」的 JavaScript（有 STEP 1 的工人賺錢），不是起始遊戲的。
老師心裡的參考答案：
① 越買越貴；錢不夠的時候告訴我還差多少 ② 錢夠才買：扣錢、數量加 1、價格 × priceUp 再四捨五入成整數；錢不夠就用 showMessage 說「還差 N 🪙」，不能買 ③ 工人每秒賺、好工具點一下多賺 ④ 連買 3 個工人看價格變大；錢不夠按按看。
巡堂先看 ② 有沒有「四捨五入」：沒寫的話價格會變成 12.100000000000001 這種數字（第 14 頁症狀表）。
AI 常見錯誤：
・先扣錢才檢查錢夠不夠：錢變負的。
・用 priceUp 但忘了把新價格存回 prices[name]：價格不會變。
・好工具忘了 clickPower + 1：買了點一下還是 +1。
-->

---

# STEP 2 檢查

<Step n="2" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.06rem">
  <li>連買 3 個 👷：價格 <b>10 → 11 → 12 → 13</b></li>
  <li>買 🔨：點一下 <b>+2</b>，🔨 價格 <b>50 → 55</b></li>
  <li>錢不夠按 👷：跳出「<b>還差 N 🪙</b>」，<b>沒有</b>買到</li>
  <li>🪙 金幣<b>從來不會</b>變負的</li>
  <li>工人還是<b>每秒賺</b>（STEP 1 沒壞）</li>
  <li>玩到 5000：<b>勝利畫面</b>，有試玩紀錄</li>
</ul>
<div class="card green" style="font-size:1.05rem;margin-top:.3rem">🎉 都打勾 → <b>☁️ Save</b> → STEP 2 完成！</div>
<div class="small">😵 卡住 10 分鐘？<b>舉手</b></div>
</div>
<div>
  <table class="sym">
    <tr><th>你看到</th><th>這樣告訴 AI</th></tr>
    <tr><td>🪙 變成負的</td><td>「錢不夠按工人，金幣變成 -5」</td></tr>
    <tr><td>價格有小數 12.1</td><td>「買第 2 個以後，價格變成 12.1」</td></tr>
    <tr><td>價格一直是 10</td><td>「買了 3 個工人，價格還是 10」</td></tr>
    <tr><td>沒有「還差」</td><td>「錢不夠按工人，什麼都沒出現」</td></tr>
    <tr><td>工人不賺了</td><td>「換了 buy 以後，工人每秒不加錢了」</td></tr>
  </table>
  <div class="small" style="margin-top:.3rem">一次只說<b>一個</b>：我做了什麼＋看到什麼＋我期待什麼</div>
</div>
</div>

<!--
救援 2 [[fiddle:rescue2]]

⏱ 6 分鐘。照順序試。第 1 項的數字是 priceUp 1.1 的時候（老師用程式測過：10 → 11 → 12 → 13 → 14 → 15 → 17）。
第 2 項：好工具也要越來越貴（50 × 1.1 = 55）。
第 6 項：現在的數字表太簡單，點得普通快大約 1 分鐘就贏，這是正常的，STEP 3 才要調。不要現在就叫 AI 調。
症狀表左邊是你看到的，右邊是怎麼說，用「我做了什麼＋看到什麼＋我期待什麼」。
卡住超過 10 分鐘：翻到第 25 頁，Fork 救援 2（救援 2 的數字表也是太簡單的，STEP 3 一樣可以做）。
-->

---

# 新點子：用數字說難不難

<Step label="說數字" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.05fr;margin-top:-.3rem;gap:1rem">
<div>
  <div style="font-weight:900;margin-bottom:.3rem">❓ 哪一句，AI 最<b class="green">知道</b>要改多少？</div>
  <div class="card" style="margin:.3rem 0;font-size:1.05rem"><b>A</b>　「調難一點。」</div>
  <div class="card" style="margin:.3rem 0;font-size:1.05rem"><b>B</b>　「太簡單了，一下就贏。」</div>
  <div class="card" style="margin:.3rem 0;font-size:1.05rem"><b>C</b>　「我同學玩了 <b class="yellow">67 秒</b>就贏了，買了 <b class="yellow">41 個工人</b>。我希望大約 <b class="green">150 秒</b>才贏。」</div>
  <div class="card yellow" style="font-size:1.02rem">🔢 數字是<b>證據</b>：AI 知道現在多少、你要多少，就算得出差多少</div>
</div>
<div class="center">
  <div class="shot fit" style="--h:15.5rem"><span class="label tag neon">真實畫面 · 勝利畫面的試玩紀錄</span><img src="/img/real-win.png" alt="Win screen with the playtest record: 67 seconds, 41 workers">
    <div class="hl" style="left:34%;top:36%;width:33%;height:33%"></div>
  </div>
  <div class="small" style="margin-top:.4rem">證據不用記：遊戲<b>結束的畫面</b>就寫好了</div>
</div>
</div>

<!--
⏱ 3 分鐘。全班一起看左邊三句，舉手投票：哪一句 AI 最知道要改多少？（C）
「A：難一點是多難？AI 只能猜。B 好一點，可是『一下』是多久？C 有三個數字：現在幾秒贏、買了幾個工人、你希望幾秒。」
「上次我們說感覺（跳太低），今天更清楚：說數字。像看醫生說『我發燒 39 度』，比『我不舒服』清楚。」
指右圖：勝利（或失敗）畫面的虛線框就是試玩紀錄，老師寫好的。「玩完先不要按再玩一次，數字下一頁要用。」
答案（全班一起說出來就好，不用另外的答案頁）：C。
-->

---

# STEP 3 目標：調到剛剛好

<Step n="3" kind="目標" actor="all" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <div class="card" style="margin:0"><span class="tag">示意圖</span> <b>剛剛好在哪裡？</b>
    <div class="scale" style="margin-top:.4rem">
      <div class="s-easy">😴 太簡單<br><span class="small">1 分鐘就贏</span></div>
      <div class="s-ok">😄 剛剛好<br><span class="small">2–3 分鐘才贏<br>或差一點點</span></div>
      <div class="s-hard">😤 太難<br><span class="small">3 分鐘只有幾百個</span></div>
    </div>
  </div>
  <ol class="steps" style="font-size:1.08rem;margin-top:.6rem">
    <li>同學玩你的遊戲一場 → 看<b>試玩紀錄</b>（第 17 頁）</li>
    <li>把數字填進 Prompt 問 AI（第 18 頁）</li>
    <li>AI 說改<b>哪個數字、改成多少、為什麼</b> → <b>你自己改</b></li>
    <li>同學<b>再玩一場</b>，比一比（第 19、20 頁）</li>
  </ol>
</div>
<div>
  <div class="card green" style="margin-top:0;font-size:1.05rem"><b>🔢 數字表</b>（第 6–11 行）<br>
    <code>goal</code> 🎯 目標　<code>timeLimit</code> ⏱ 秒數<br>
    <code>workerPrice</code> 👷 價格　<code>workerEarn</code> 👷 每秒賺<br>
    <code>toolPrice</code> 🔨 價格　<code>priceUp</code> 📈 變貴幾倍</div>
  <div class="card pink" style="font-size:1.02rem">☝️ 一次只改<b>一個</b>數字，才知道是誰造成的</div>
  <div class="card" style="font-size:1rem">這一步<b>不換程式</b>：AI 只說數字，你自己 <code>Ctrl+F</code> 改</div>
</div>
</div>

<!--
⏱ 2 分鐘。「現在的遊戲太簡單：大約 1 分鐘就贏。STEP 3 要調到剛剛好：同學要玩 2 到 3 分鐘才贏，或差一點點才贏。」
四個步驟念一遍。重點：AI 只說數字，不給程式；你自己 Ctrl+F 找到數字改掉（跟第 11 堂的「說感覺」一樣）。
右邊是第 6–11 行的數字表。不用記，AI 會告訴你改哪一個。
「為什麼一次只改一個？」（改兩個，變難了也不知道是哪一個造成的）
-->

---

# 試玩一場：看紀錄

<Step n="3" kind="試玩" actor="pair" />

<div class="cols" style="grid-template-columns:1.15fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div style="font-size:1.15rem;font-weight:900" class="neon">👫 交換筆電，玩對方的遊戲一場</div>
  <ol class="steps" style="font-size:1.08rem;margin-top:.3rem">
    <li>在<b>對方的</b>筆電按 <b>Run</b> → 開始</li>
    <li><b>認真玩</b>：想贏！可以點、可以買</li>
    <li>玩到<b>勝利</b>或<b>失敗</b>畫面（最多 3 分鐘）</li>
    <li class="pink"><b>不要按「再玩一次」</b>，換回自己的筆電</li>
  </ol>
  <div class="card yellow" style="font-size:1.05rem">🗣️ 玩的人說一句：「我覺得<b>太簡單</b>／<b>太難</b>／<b>剛剛好</b>，因為＿＿＿＿」</div>
</div>
<div class="center">
  <div class="shot fit" style="--h:14rem"><span class="label tag neon">真實畫面 · 試玩紀錄</span><img src="/img/real-win.png" alt="Win screen with the playtest record"></div>
  <div class="small" style="margin-top:.4rem">這 4 個數字，下一頁要填</div>
</div>
</div>

<!--
⏱ 6 分鐘。兩人一組，同時在對方的電腦上玩一場。現在的數字太簡單，大約 1 分鐘就結束，所以時間夠。
「要認真玩、想贏。如果你故意不點，數字就不準，AI 會調錯。」
玩完不要按「再玩一次」：試玩紀錄留在畫面上，回到自己的筆電，就可以照著填第 18 頁。
玩的人說一句感覺（第 11 堂學過）：感覺＋數字，AI 最清楚。
人數單數時，老師當夥伴，或三人一組輪流。
沒做完 STEP 2 的同學：先 Fork 救援 2（第 25 頁），一樣可以做這一頁。
-->

---

# STEP 3 Prompt：用數字問 AI

<Step n="3" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2.2fr;margin-top:-.3rem">
<PromptBox title="🤖 用試玩的數字調難度">
<p>我在 JSFiddle 做「點點工廠」點點遊戲：180 秒內，同時存到 5000 個金幣就贏。程式最上面有數字表：goal、timeLimit、workerPrice、workerEarn、toolPrice、priceUp。我請同學試玩了一場，他覺得<Ph pick="太簡單|太難|剛剛好" />。</p>
<p>試玩紀錄：玩了<Ph number>幾</Ph>秒就<Ph pick="贏了|輸了（時間到）" />，有<Ph number>幾</Ph>個金幣，買了<Ph number>幾</Ph>個工人。我希望大約<Ph number>幾</Ph>秒才贏（最多 180 秒）。</p>
<p>請告訴我：數字表裡要改<b>哪一個</b>數字、從多少改成<b>多少</b>、<b>為什麼</b>。一次只改一個數字。只要說數字和原因，不要給我程式。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 6 格＋貼程式</b><br>
    <span class="small">數字都在你的<b>試玩紀錄</b>上</span><br>
    <span class="n">1</span>同學的感覺　<span class="n">2</span>玩了幾秒<br>
    <span class="n">3</span>贏了還是輸了　<span class="n">4</span>幾個金幣<br>
    <span class="n">5</span>幾個工人　<span class="n">6</span>你希望幾秒（例如 150）</div>
  <div class="card" style="font-size:1rem;margin-top:.3rem"><span class="tag">示意</span> <b>🤖 AI 可能這樣回答</b><br>「把 <code>priceUp</code> 從 <b>1.1</b> 改成 <b>2</b>。每買一次工人就貴 2 倍，就不能一直買，會變慢。」</div>
  <div class="card green" style="font-size:.98rem">🔍 拿到答案：<code>Ctrl+F</code> 它說的名字（例如 <code>const priceUp</code>）→ 只改數字，<code>;</code> 不要刪</div>
</div>
</div>

<!--
⏱ 6 分鐘。這是今天的 AI 新技巧。「你不用知道是哪個數字，你只要給 AI 證據。」
六格都從試玩紀錄抄：感覺、秒數、贏或輸、金幣、工人；最後一格是自己想要的秒數（建議 150）。最後貼上最新的 JavaScript。
重點：這次不要 AI 的程式，只要「哪個數字、改成多少、為什麼」。跟第 11 堂說感覺一樣，自己改數字，才知道每個數字是做什麼的。
（老師用程式測過，點得普通快、會先買再存的玩家；NOTES.md 有完整表）
・原本（priceUp 1.1）：約 67 秒贏，買 41 個工人。
・priceUp 改 2：約 145 秒（最好的一個）；改 1.5：約 110 秒。
・workerEarn 改 1：約 125 秒；改 2：約 100 秒。workerPrice 改 50：約 109 秒。
・goal 改 10000：只變成約 84 秒！（工人越買越多，翻倍的目標也很快到）這很好拿來在第 20 頁討論。
AI 常見回答：
・叫你改 goal：可以試，但會發現變不多（第 20 頁比一比就看得出來），再問一次。
・說了兩三個數字：回它「一次只改一個」。
・還是給了一整段程式：不要貼，只看它說的數字。
-->

---

# STEP 3 檢查：改一個數字，再玩一場

<Step n="3" kind="檢查" actor="pair" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li>點 JS 窗格 → <code>Ctrl+F</code> → 打 AI 說的名字（例如 <code>const priceUp</code>）→ <code>Enter</code></li>
    <li>只改<b>數字</b>（例如 <code>1.1</code> → <code>2</code>），<code>;</code> 不要刪</li>
    <li>按 <b>Run</b></li>
    <li><b>同一個同學</b>再玩一場，玩到結束</li>
    <li>看新的試玩紀錄：幾秒？贏還是輸？</li>
  </ol>
</div>
<div>
  <div class="card" style="margin-top:0"><b>真的程式：第 11 行</b>（起始遊戲）</div>

```js {lines:true,startLine:11}
const priceUp = 1.1;      // 📈 每買一次，價格變成幾倍
```

  <div class="card yellow" style="font-size:1.02rem">☝️ <b>一次只改一個數字</b><br>改了兩個，變難了也不知道是誰造成的</div>
  <div class="card pink" style="font-size:1rem">遊戲整個不動了？多刪了 <code>;</code> → <code>Ctrl+Z</code></div>
</div>
</div>

<!--
⏱ 7 分鐘。學生自己改，再請「同一個」同學玩一場（換人玩，點的速度不一樣，就比不出來）。
改數字是今天唯一要自己在程式裡打字的地方：只打一個數字。
最常錯：把分號 ; 或空格一起刪了 → 遊戲整個不動。Ctrl+Z 回去，或照原樣打回。
這一場可能玩滿 3 分鐘（如果調得剛剛好），所以這一頁 7 分鐘。
-->

---

# 前後比一比

<Step n="3" kind="比一比" actor="pair" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <table class="sym cmp">
    <tr><th></th><th>第 1 場</th><th>第 2 場</th></tr>
    <tr><td>改了什麼</td><td>（原本）</td><td><code>priceUp</code> 1.1 → 2</td></tr>
    <tr><td>⏱ 玩了幾秒</td><td>67</td><td>145</td></tr>
    <tr><td>🏆 贏／輸</td><td>贏</td><td>贏</td></tr>
    <tr><td>👷 工人</td><td>41</td><td>6</td></tr>
    <tr><td>😄 感覺</td><td>太簡單</td><td>剛剛好</td></tr>
  </table>
  <div class="small" style="margin-top:.3rem">範例數字是老師用程式試玩的（示意）· 說出來就好，不用寫</div>
</div>
<div>
  <div class="card green" style="margin-top:0;font-size:1.08rem">😄 <b>剛剛好了</b> → <b>☁️ Save</b> 🎉</div>
  <div class="card yellow" style="font-size:1.05rem">🤔 <b>還不夠</b> → 回 AI，用<b>新的</b>數字再問一次：<br>「改了以後玩了 84 秒，還是太快」</div>
  <div class="card pink" style="font-size:1.02rem">😤 <b>變太難</b> → 改回一半？也問 AI：「改成 2 以後 3 分鐘只有 900 個」</div>
</div>
</div>

<style>
.cmp td, .cmp th { font-size: 1.1rem; text-align: center; }
.cmp td:first-child { text-align: left; font-weight: 900; }
</style>

<!--
⏱ 3 分鐘。兩人一起說：第 1 場幾秒、第 2 場幾秒，變得更接近剛剛好了嗎？
「調遊戲就是這樣：改一個、玩一次、比一比。真的遊戲公司也是這樣做的。」
如果 AI 叫你改 goal（5000 → 10000），可能只從 67 秒變成 84 秒（老師用程式測過）：目標加倍，時間卻沒有加倍，因為工人越買越多。這是很好的發現，請這樣的同學在第 24 頁分享。
還不夠就再問一次 AI（用新的數字），還有時間可以再玩一場。剛剛好了就 ☁️ Save。
-->

---

# 我的版本：選一個改

<Step label="我的版本" actor="me" />

<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.6rem;margin-top:-.1rem;font-size:1.02rem">
  <div class="card" style="margin:0"><div class="tag neon">目標</div><br>・勝利畫面顯示<b>還剩幾秒</b><br>・🎯 目標分兩段：先 1000 再 5000</div>
  <div class="card green" style="margin:0"><div class="tag green">規則</div><br>・🏭 打開 🔒 那一格：<b>第三種升級</b>（例如 🚚 卡車，每秒賺 50）</div>
  <div class="card pink" style="margin:0"><div class="tag pink">挑戰</div><br>・🌟 <b>金色金幣</b>：偶爾出現 3 秒，點到 +100<br>・🔥 <b>連點加成</b>：點很快就多賺</div>
  <div class="card orange" style="margin:0"><div class="tag orange">回饋</div><br>・🎨 <b>換主題</b>：🍪 餅乾店、🐟 漁夫……<br>・買東西時<b>放音效</b>（第 3 堂的 raw 網址）</div>
</div>

<div class="row" style="margin-top:.7rem;gap:.8rem;align-items:stretch">
  <div class="card yellow" style="flex:1;margin:0">🎨 換主題<b>不用 AI</b>：<code>Ctrl+F</code> <code>const theme</code>，把 🪙 👷 🔨 和名字換掉</div>
  <div class="card pink" style="flex:1;margin:0">☝️ 只選<b>一個</b>，做完、玩過、存好，再選下一個</div>
</div>

<!--
⏱ 2 分鐘。「用遊戲設計四個字想一想：你想改目標、規則、挑戰，還是回饋？選一個就好。」
這些都只改 JavaScript。最簡單：換主題（只改 const theme 那一行的字和表情符號，不用 AI）。
中等：勝利畫面顯示還剩幾秒（改 winGame）、金色金幣（setTimeout：出現 3 秒就消失，跟第 8 堂「等一下做一次」一樣）。
比較難：第三種升級（要改 buy、everySecond、updateScreen 好幾個地方），🔒 那一格（id 是 buyThird）老師已經放在 HTML 裡了。
加了新東西，遊戲可能又變太簡單：再用今天的方法，請同學試玩、用數字問 AI。
-->

---

# 寫我的 Prompt

<Step label="我的版本" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 我的 Prompt（四格自己寫）">
<p>我在 JSFiddle 做「點點工廠」點點遊戲：180 秒內存到 5000 個金幣就贏，工人每秒賺錢，商店越買越貴。HTML 和 CSS 已經做好了，請只改 JavaScript，函式和變數的名字請看我貼的程式。金幣區的 id 是 "field"；商店第三格的按鈕 id 是 "buyThird"（裡面有 "thirdIcon"、"thirdName"、"thirdInfo"）；勝利畫面的文字 id 是 "winText"。</p>
<p><b>① 加什麼：</b><Ph>我要加的東西</Ph></p>
<p><b>② 怎麼動：</b><Ph>它怎麼動？數字是多少？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph>哪些已經做好、不能壞？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph>怎麼玩來檢查？</Ph></p>
<p>請給我「完整的」要改的函式（每個都寫出名字），沒改的不要給我；不要再加 setInterval(everySecond, 1000)。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.02rem"><b>💡 提示</b><br>
  ① 第 21 頁選的那一個<br>
  ② 要有<b>數字</b>：幾秒？賺多少？多貴？<br>
  ③ STEP 1–3 做好的<br>
  ④ 數字先改小再測？</div>
  <div class="card" style="font-size:.98rem"><b>🤖 會換到哪裡？</b><br>
  點金幣 → <code>clickCoin</code><br>
  每秒做的事 → <code>everySecond</code><br>
  買東西 → <code>buy</code><br>
  贏的畫面 → <code>winGame</code></div>
  <div class="card pink" style="font-size:1rem">做完<b>再請同學玩一場</b>：會不會又太簡單了？</div>
</div>
</div>

<!--
⏱ 8 分鐘。四格全部自己寫，沒有字庫，只有提示。
做法：四個粉紅框寫自己的話 → 最後一格貼程式 → 📋 複製 → 貼給 AI → 一個一個換函式（每換一個 Ctrl+F 確認只有 1 個）→ Run → 玩。
老師心裡的範例（學生卡住再說）：
・剩幾秒：① 勝利畫面顯示還剩幾秒 ② 贏的時候 winText 寫「你還剩 N 秒」（N = timeLeft）③ 工人每秒賺、越買越貴 ④ 玩到贏看勝利畫面。（AI 會改 winGame）
・金色金幣：① 金色金幣 🌟 ② 每 20 秒在 field 裡出現一個 🌟，3 秒後消失，點到 +100 ③ … ④ 等 20 秒看會不會出現、點點看。（會改 everySecond；AI 可能會用 setTimeout，可以）
・第三種升級：① 卡車 🚚 ② 打開 buyThird 那一格，賣 500，每秒賺 50，越買越貴 ③ … ④ 存到 500 買買看。（會改 buy、everySecond、updateScreen，可能還有最下面接按鈕的一行；請 AI 每段都完整給）
巡堂：② 有沒有數字、③ 有沒有寫。做完了請同學玩一場，用今天的方法看會不會變太簡單。
-->

---

# 存檔＋繳交

<Step label="交作業" actor="all" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li>按 <b class="neon">☁️ Save</b>（玩過、沒壞的版本；<code>timeLimit</code> 是 <b>180</b>）</li>
    <li>看網址：<b>遊戲編號</b>是你自己的，<b>不是</b>起始遊戲的</li>
    <li><b>Google Classroom</b> → 課堂作業 → <b class="green">第 13 堂：點點工廠</b></li>
    <li><b class="yellow">＋ 新增或建立</b> → <b class="yellow">連結</b> → 貼上網址 → <b>新增連結</b></li>
    <li>按 <b class="neon">繳交</b> ✅</li>
  </ol>
</div>
<div>
  <div class="card" style="margin-top:0"><span class="tag">示意圖</span> <b>設計卡（選填）</b>
    <div class="dcard">
      <div><b class="neon">目標</b> 3 分鐘存到 5000</div>
      <div><b class="green">規則</b> 錢夠才買得到</div>
      <div><b class="pink">挑戰</b> 越買越貴、時間</div>
      <div><b class="orange">回饋</b> +15 跳出來、還差 N</div>
    </div>
  </div>
  <div class="small">想寫再寫，打幾個字就好；不寫也可以，用說的就算數。</div>
</div>
</div>

<style>
.dcard { display: grid; grid-template-columns: 1fr 1fr; gap: .3rem; margin-top: .3rem; font-size: 1rem; }
.dcard > div { border: 2px dashed #ffffff55; padding: .2rem .4rem; }
</style>

<!--
⏱ 3 分鐘。上一堂學過，只是提醒。最常見的錯：交了起始遊戲的網址（遊戲編號是老師的）。
交的是「最後一次 Save」的網址（有版本編號）。交完又改了：再 Save，在 Classroom 按「取消繳交」→ 換新網址 → 再繳交。
timeLimit 測完要改回 180。
設計卡是 Classroom 作業裡選填的欄位，不寫不扣分。
交完作業還有時間：翻到第 26 頁「挑戰站」，把點點工廠放上自己的新網站。
-->

---

# 分享：我的證據句

<Step label="分享" actor="all" />

<div class="card orange" style="margin-top:.4rem;font-size:1.3rem;line-height:1.8">
🔢 第 1 場：同學玩了＿＿秒就（贏／輸），<br>
AI 叫我把＿＿＿＿從＿＿改成＿＿，<br>
第 2 場：玩了＿＿秒，變得（太簡單／剛剛好／太難）
</div>

<div class="card yellow" style="font-size:1.3rem">
🎨 我改了＿＿＿＿（<span class="neon">目標</span>／<span class="green">規則</span>／<span class="pink">挑戰</span>／<span class="orange">回饋</span>），因為＿＿＿＿
</div>

<div class="center q" style="margin-top:.8rem">🎮 試玩，🔢 說數字，🤖 AI 找數字，🔁 再玩一次</div>

<!--
⏱ 3 分鐘。請 2–3 位同學用句型分享，可以投影他們的遊戲給大家看。
先問：「誰的 AI 叫你改 goal？變多少？」（很可能變不多 → 「為什麼目標加倍，時間沒有加倍？」工人越買越多，越賺越快）
再問：「誰改了兩次才剛剛好？第二次你怎麼說的？」稱讚用新數字再問一次的同學。
最後全班一起念下面那句。上一堂是「說感覺」，今天是「說數字」。
-->

---

# 救援站：老師說了才打開

<div class="warn center" style="font-size:1.25rem;margin-top:-.1rem">⚠️ 這些是<b>老師的</b>遊戲。老師叫你打開哪一個，才 Fork 那一個；<br>Fork 之後按 <b>☁️ Save</b>，確認遊戲編號是<b>你自己的</b>。</div>

<div class="rescue" style="margin-top:.8rem">
  <div class="card yellow"><div class="tag">救援 1</div><div>STEP 1 做好的樣子<br><span class="small">工人每秒賺</span></div><Fiddle k="rescue1" /></div>
  <div class="card yellow"><div class="tag">救援 2</div><div>STEP 2 做好的樣子<br><span class="small">＋越買越貴、還差 N（數字還是太簡單）</span></div><Fiddle k="rescue2" /></div>
  <div class="card green"><div class="tag green">救援 3＝完整版</div><div>STEP 3 做好的樣子<br><span class="small">＋ priceUp 調成 2</span></div><Fiddle k="rescue3" /></div>
</div>

<div class="small" style="margin-top:.7rem">用了救援 2，還是要做 STEP 3（第 15–20 頁）：它的數字表故意是太簡單的。做完 STEP 3 可以到「我的版本」，還有時間再翻第 26 頁「挑戰站」。</div>

<style>
.rescue { display: grid; grid-template-columns: repeat(3, 1fr); gap: .7rem; }
.rescue .card { margin: 0; display: flex; flex-direction: column; gap: .4rem; font-size: 1.1rem; font-weight: 900; }
.rescue .card > :last-child { margin-top: auto; font-size: .85rem; word-break: break-all; }
</style>

<!--
救援 1 [[fiddle:rescue1]]

救援 2 [[fiddle:rescue2]]

救援 3（完整版） [[fiddle:rescue3]]

⏱ 0 分鐘（不用上；只在學生卡住時叫他翻到這一頁）。
這一頁放在後面，學生網站也看得到，學生不會在 STEP 頁面上誤點救援連結。
用法：「翻到第 25 頁，Fork 救援 2，再按 ☁️ Save。」確認網址的遊戲編號已經變成自己的。
救援 3 是調好的完整版：只給 STEP 3 也做不完、要直接做「我的版本」的同學。
-->

---

# 挑戰站：放上我的新網站

<div class="warn" style="font-size:1rem;margin-top:-.3rem;line-height:1.45">✅ 交了作業才來 · 開一個<b>新的</b>倉庫，第 12 堂的遊戲<b>不會</b>被蓋掉 · <b>不用</b>請 AI 合成：JSFiddle 可以直接下載成一個 HTML 檔</div>

<div class="cols" style="grid-template-columns:1.35fr 1fr;margin-top:.4rem;gap:1rem">
<div>
  <ol class="steps" style="font-size:1rem;line-height:1.35">
    <li>JSFiddle：先 <b>☁️ Save</b> → 按 <b class="yellow">⬇️ 下载 Fiddle</b> → 存到「下載」資料夾<i class="zh-ok"></i></li>
    <li>GitHub 右上 <b>＋</b> → <b>New repository</b> → 名字打 <code>clicker</code>（不要真名）→ <b>Public</b> → <b class="green">Create repository</b></li>
    <li>新倉庫的頁面：點 <b>uploading an existing file</b> → 把剛下載的 <code>.html</code> 檔<b>拖進去</b> → <b class="green">Commit changes</b></li>
    <li>點那個檔案 → <b>✏️ Edit</b> → 上面的檔名改成 <code>index.html</code> → <b class="green">Commit changes</b></li>
    <li><b>Settings</b> → <b>Pages</b> → Branch 選 <code>main</code> → <b>Save</b> → 等 1–2 分鐘 → <b>Visit site</b></li>
  </ol>
</div>
<div>
  <div class="shot" style="margin-top:.2rem"><span class="label tag neon">真實畫面 · JSFiddle</span><img src="/img/jsf-download.png" alt="JSFiddle toolbar: the download button">
    <div class="hl" style="left:49%;top:12%;width:8%;height:44%"></div>
  </div>
  <div class="card green" style="font-size:.98rem;margin-top:.8rem">🔗 網址：<code>你的帳號.github.io/clicker/</code><br>貼到 Classroom，iPad 上也能玩</div>
  <div class="card pink" style="font-size:.95rem">🧹 上傳完，下載的檔案可以刪掉：下次換電腦它就不見了，遊戲在 <b>GitHub</b> 上</div>
</div>
</div>

<!--
⏱ 0 分鐘（不用上；給做完、交了作業、還有時間的同學）。
第 12 堂學過 Pages，但那次是請 AI 把三格合成一個檔案、在 GitHub 用 Create new file。今天換一個更快的方法：JSFiddle 自己就有下載按鈕（存檔以後才會出現，圖示是向下的箭頭，介面寫簡體「下载 Fiddle」）。 zh-ok
為什麼開新倉庫：第 12 堂的倉庫 space_shooter 已經有一個 index.html（上次發布的遊戲），一個倉庫只放一個遊戲，新遊戲放新倉庫，兩個網址都能玩。
倉庫名字用英文小寫、不要真名（第 12 堂說過：Pages 網址誰都看得到）。
第 4 步一定要做：Pages 打開網站時找的是 index.html；檔名不對會看到 404。
下載的檔案在學校筆電的「下載」資料夾：上傳的時候用「choose your files」從「下載」選，或直接從下載列拖進 GitHub。
（課前請老師確認，見 NOTES.md：下載的檔名是什麼、檔案在 Pages 上能不能直接玩；GitHub 新倉庫頁面和 uploading an existing file 連結現在的樣子。）
-->

---
hostOnly: true
---

# 下一堂預告

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.4rem;align-items:center">
<div class="card center" style="margin:0">
  <span class="tag">示意圖</span>
  <div class="huge">📝 🎨 🎮</div>
  <div class="big yellow" style="font-size:1.5rem">目標 ▸ 規則 ▸ 挑戰 ▸ 回饋</div>
  <div style="font-size:1.1rem">你的設計卡＋遊戲畫面草圖</div>
</div>
<div>
  <div class="big yellow">我的遊戲 🎮</div>
  <div style="font-size:1.2rem;line-height:1.7;margin-top:.4rem">
    🎮 最後兩堂：做<b>你自己的遊戲</b><br>
    💡 上課時：先想<b>點子</b>、畫<b>草圖</b>，再寫<b>設計卡</b><br>
    🤖 要學：請 AI 給點子，<b>自己選</b><br>
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。老師頁（學生網站看不到）。
「下一堂和再下一堂，是最後兩堂：做你自己的遊戲。第一堂做出來、和夥伴試玩；第二堂修好、發布、發表。」
「下一堂先想點子、畫草圖，再寫設計卡（目標、規則、挑戰、回饋）。回家可以先想：你喜歡什麼？想做哪一種遊戲？」
（課前：建立 Classroom「第 14 堂：我的遊戲 ①」，一週前貼出三張設計卡範例。）
提醒：今天的作業要交 fiddle 連結（有版本編號）。
-->
