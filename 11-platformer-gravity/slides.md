---
theme: default
title: 跳跳平台：用感覺告訴 AI
info: |
  國小 Vibe Coding 遊戲課第 11 堂：側面看的平台遊戲。遊戲迴圈、重力、碰撞；用感覺（跳太低、掉太快）請 AI 說要改哪個數字；做出會跳、站上平台、掉洞扣愛心、有第 2 關和敵人的遊戲。
colorSchema: dark
layout: default
transition: slide-left
mdc: true
aspectRatio: 16/9
fonts:
  provider: none
---

# 跳跳平台：用感覺告訴 AI

<div class="cols" style="grid-template-columns:3fr 2fr;align-items:center;margin-top:.6rem">
<div>
  <div class="tag green" style="font-size:.9rem">第 11 堂</div>
  <div class="big">今天做一個<br><span class="yellow">會跳、會掉下來</span>的遊戲 🐸</div>
  <div class="row" style="justify-content:flex-start;gap:.5rem;margin-top:1.2rem">
    <span class="tag neon">⤴ 跳</span>
    <span class="tag orange">⬇️ 重力</span>
    <span class="tag">🟫 平台</span>
    <span class="tag pink">👾 敵人</span>
    <span class="tag green">🗣️ 說感覺給 AI 聽</span>
  </div>
  <p class="small" style="margin-top:1.2rem">國小 Vibe Coding 遊戲課 · JSFiddle ＋ AI</p>
</div>
<div class="center">
  <div class="shot fit" style="--h:17rem">
    <span class="label tag neon">真實畫面 · 老師的完成版</span>
    <img src="/img/real-full.png" alt="The finished platformer, level 1">
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。「今天做像瑪利歐那樣的遊戲：會跳、會掉下來、要跳上平台。你們還要學一種新的跟 AI 說話的方法：不說程式，說『感覺』。」

【課前準備，第一次用這份投影片一定要看】
1. 5 個 fiddle 已經建好了（2026-12-01，沒登入建立的，JSFiddle 顯示保存 180 天；過期前請用老師帳號重建）。網址都在 11-platformer-gravity/fiddles.json（只改這一個地方：投影片和備註的連結會自動更新）。
   原始碼在 11-platformer-gravity/starter/：起始遊戲 platform-0.html、救援 1–3 rescue-1/2/3.html（救援 3 = 完整版）、跳太低版 lowjump.html（第 2 頁示範用）。
2. 救援的連結只放在第 30 頁「救援站」，STEP 頁面上沒有連結，免得學生點錯。要給救援時說「翻到第 30 頁，Fork 救援 2」。
3. Google Classroom 建立作業「第 11 堂：跳跳平台」，加選填的「設計卡」欄位（目標／規則／挑戰／回饋）。
4. 自己用第 10 頁的 Prompt 問 ChatGPT 或 Gemini 一次：是不是只回傳 updatePlayer 一個函式？有沒有偷改 jumpPower？
5. 學校筆電先試：按住畫面上的 ◀ ▶ ⤴ 按鈕會一直走嗎（觸控板也要試）？方向鍵要先點一下遊戲畫面。
6. 今天是整個課程最難的一堂（物理）。STEP 2 卡住很正常，救援 2 早點給。

網址：

起始遊戲 [[fiddle:starter]]

救援 1 [[fiddle:rescue1]]

救援 2 [[fiddle:rescue2]]

救援 3（完整版） [[fiddle:rescue3]]

跳太低版（第 2 頁） [[fiddle:lowjump]]
-->

---

# 玩玩看：跳不上去怎麼辦？

<Step label="暖身" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.1rem;gap:1.2rem;align-items:start">
  <div class="center">
    <div class="shot fit" style="--h:13.5rem"><span class="label tag green">😄 好玩的版本</span><img src="/img/real-step1-jump.png" alt="The frog jumps high"></div>
    <div class="card green" style="font-size:1.05rem;margin-top:.6rem">跳得剛剛好，跳上平台、拿到 🏁</div>
  </div>
  <div class="center">
    <div class="shot fit" style="--h:13.5rem"><span class="label tag pink">😤 跳太低的版本</span><img src="/img/real-lowjump.png" alt="The frog's jump is too low to reach the first platform"></div>
    <div class="card pink" style="font-size:1.05rem;margin-top:.6rem">怎麼跳都上不去，玩一下就想放棄</div>
  </div>
</div>

<div class="card yellow center" style="margin-top:.4rem"><span class="q">❓ 哪裡不好玩？用一句話說出你的感覺</span></div>
<div class="small" style="margin-top:.2rem">兩張都是<b>真實畫面</b>（老師的完成版和跳太低版）</div>

<!--
完整版 [[fiddle:rescue3]]

跳太低版 [[fiddle:lowjump]]

⏱ 4 分鐘。先開完整版（救援 3）投影，按「開始」，用畫面上的 ◀ ▶ ⤴ 玩：跳上平台、吃 🪙、碰 🏁 去第 2 關、故意碰一下 👾（少一顆 ❤️）。不用玩完。
再開「跳太低版」：一樣的遊戲，只是跳不上第一個平台。玩 30 秒，讓學生看你一直失敗。
問：「哪裡不好玩？」引導學生說出感覺：「跳太低」「上不去」「好挫折」。「這兩個遊戲的程式只差一個數字。」
再問：「這個遊戲的目標是什麼？」（拿到 🏁）「什麼讓它變難？」（洞、敵人、平台很高、時間）→ 下一頁的重點字。
常見狀況：方向鍵沒反應 = 沒先點遊戲畫面；畫面上的按鈕要「按住」才會一直走。
-->

---

# 今天的重點字：挑戰

<div style="display:grid;grid-template-columns:1fr 1fr 2.2fr 1fr;gap:.7rem;margin-top:.1rem;align-items:stretch">
  <div class="card" style="margin:0;opacity:.6"><div class="tag neon">目標</div><div class="small">我要做到什麼？</div></div>
  <div class="card green" style="margin:0;opacity:.6"><div class="tag green">規則</div><div class="small">可以做什麼、不能做什麼？</div></div>
  <div class="card pink" style="margin:0;border-width:6px"><div class="tag pink">挑戰 Challenge</div><div class="yellow" style="font-weight:900;font-size:1.3rem">什麼讓它變難？</div></div>
  <div class="card orange" style="margin:0;opacity:.6"><div class="tag orange">回饋</div><div class="small">遊戲怎麼回答我？</div></div>
</div>

<div class="row" style="margin-top:.7rem;gap:.6rem;flex-wrap:nowrap">
  <div class="card pink center" style="flex:1;margin:0"><div class="big">🕳️</div>洞：掉下去少一顆 ❤️</div>
  <div class="card pink center" style="flex:1;margin:0"><div class="big">🟫</div>平台：要跳得夠高</div>
  <div class="card pink center" style="flex:1;margin:0"><div class="big">👾</div>敵人：碰到少一顆 ❤️</div>
  <div class="card pink center" style="flex:1;margin:0"><div class="big">2️⃣</div>第 2 關：更難一點</div>
</div>

<div class="card" style="margin-top:.6rem"><span class="tag">示意圖</span> <b>挑戰要剛剛好</b>
  <div class="scale" style="margin-top:.3rem">
    <div class="s-easy">😴 太簡單<br><span class="small">一下就過，好無聊</span></div>
    <div class="s-ok">😄 剛剛好<br><span class="small">要試幾次，過了很開心</span></div>
    <div class="s-hard">😤 太難<br><span class="small">一直失敗，想放棄</span></div>
  </div>
</div>

<!--
⏱ 2 分鐘。「前面學過目標、規則、回饋。今天看挑戰：什麼讓遊戲變難？」
指四張卡：洞、平台的高度、敵人、第 2 關。「如果沒有洞、沒有敵人，會怎樣？」（一直往右走就贏，很無聊）
再指下面的量尺：「挑戰太簡單很無聊，太難會生氣。第 2 頁的跳太低版就是『太難』。」
今天會用一個新方法把遊戲調到「剛剛好」：說感覺給 AI 聽，請它告訴我們要改哪個數字。
-->

---

# 今天的路線圖

<div class="card orange" style="margin-top:.1rem;font-size:1.2rem">🤖 <b>今天跟 AI 學：</b>不說程式，說<b class="yellow">感覺</b>（「跳太低」「掉太快」）→ AI 告訴你<b>改哪個數字、改多少</b> → 你自己用 <code>Ctrl+F</code> 找到、改掉、玩玩看</div>

<div class="flow road" style="margin-top:.8rem">
  <div class="card"><div class="tag neon">起始遊戲</div><img src="/img/real-starter.png" alt=""><div>會走、會掉<br>不會跳</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 1</div><img src="/img/real-step1-jump.png" alt=""><div>會跳＋調手感</div><div class="pf">✏️ 填 4 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 2</div><img src="/img/real-platform.png" alt=""><div>站上平台、掉洞</div><div class="pf">✏️ 填 4 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 3</div><img src="/img/real-level2.png" alt=""><div>第 2 關＋👾</div><div class="pf">✏️ 沒有字庫</div></div>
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
⏱ 2 分鐘。先念橘色那一行：「以前我們告訴 AI 要加什麼功能。今天多一招：遊戲『感覺』不對的時候，直接說感覺，AI 會告訴我們是哪個數字的問題。」
從左到右指一遍：起始遊戲會走會掉不會跳 → STEP 1 會跳，然後調手感 → STEP 2 平台站得上去、洞會掉下去（今天最難）→ STEP 3 第 2 關和敵人 → 我的版本。
改程式的方法跟上次一樣：只換一個函式（STEP 1、2 換 updatePlayer，STEP 3 換 checkThings）。
-->

---

# Fork 今天的起始遊戲

<Step label="SETUP" n="1" actor="all" />

<div class="cols" style="grid-template-columns:2fr 3fr;margin-top:.1rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li>點開起始遊戲：<br><Fiddle k="starter" /></li>
    <li>按上方 <b class="yellow">Fork</b>（分岔箭頭）</li>
    <li>網址的<b>遊戲編號</b>變了 = <b class="green">你自己的</b> 🎉</li>
    <li>按 <b class="neon">☁️ Save</b> 存一次</li>
    <li>按 <b>Run</b> → 開始：🐸 掉到地上，按住 ◀ ▶ 會走</li>
  </ol>
  <div class="warn" style="font-size:1.02rem">⚠️ 遊戲編號跟起始遊戲<b>一樣</b>？→ 還沒 Fork</div>
</div>
<div>
  <div class="shot">
    <span class="label tag neon" style="left:.6rem;right:auto">真實畫面 · 起始遊戲</span>
    <img src="/img/real-starter-air.png" alt="Starter: the frog walks over the hole on air">
    <div class="hl" style="left:36%;top:66%;width:14%;height:12%"></div>
    <div class="hl-note" style="left:30%;top:80%">🐸 走在洞上面？！</div>
  </div>
  <div class="small" style="margin-top:.3rem">還不會跳；平台穿過去；洞也掉不下去</div>
</div>
</div>

<!--
起始遊戲 [[fiddle:starter]]

⏱ 1 分鐘（登入時間不算在這裡）。全班一起，老師投影同步操作。上次做過，只是提醒。
「今天是新遊戲，不要打開上次的迷宮，要 Fork 今天的起始遊戲。」做完看網址：遊戲編號跟投影片上的不一樣才對。
Fork 好請學生按 Run → 開始，按住 ▶ 往右走：🐸 走過洞也不會掉下去（像走在空氣上），按 ⤴ 也不會跳。「這就是今天要修的。」
JSFiddle 的按鈕位置跟第 5 堂之後一樣（Fork、Save 在上方）。結果窗格太小時，往下捲才看得到 ◀ ▶ ⤴ 按鈕。
-->

---

# 新點子：遊戲一秒畫 60 次

<div class="cols" style="grid-template-columns:1fr 1.15fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div class="card" style="margin:0"><span class="tag">示意圖</span> <b>像翻頁動畫</b>
    <div class="flip">
      <div><span style="left:10%;bottom:6%">🐸</span><i>1</i></div>
      <div><span style="left:30%;bottom:34%">🐸</span><i>2</i></div>
      <div><span style="left:50%;bottom:44%">🐸</span><i>3</i></div>
      <div><span style="left:70%;bottom:30%">🐸</span><i>4</i></div>
    </div>
    <div class="small" style="margin-top:.3rem">每一張只差一點點，翻得很快 → 看起來在動</div>
  </div>
  <div class="card green" style="font-size:1.08rem;line-height:1.55">🔁 <b>遊戲迴圈 Game loop</b>：一秒做 <b class="yellow">60 次</b><br>① 移動 → ② 檢查碰到什麼 → ③ 畫出來</div>
  <div class="card" style="font-size:1.02rem"><b>🔍 找找看</b>：點 JS 窗格 → <code>Ctrl+F</code> → 打 <code>function gameLoop</code> → <code>Enter</code></div>
</div>
<div>
<div class="small" style="margin-bottom:.2rem">真的程式：起始遊戲 JavaScript 第 124–132 行</div>

```js {127,129,131} {lines:true,startLine:124}
// 遊戲迴圈：一秒跑 60 次，每一次都做這四件事
function gameLoop() {
  if (playing) {
    updatePlayer();   // 1. 移動玩家：走、跳、往下掉
    moveEnemies();    // 2. 移動敵人
    checkThings();    // 3. 檢查碰到什麼：金幣、旗子、敵人
  }
  draw();             // 4. 把畫面畫出來
}
```

<div style="font-size:1.05rem;line-height:1.55">
  第 127 行 <code>updatePlayer</code>＝<b>STEP 1、2 要換的</b><br>
  第 129 行 <code>checkThings</code>＝<b>STEP 3 要換的</b><br>
  第 131 行 <code>draw</code>＝畫出來（老師寫好了）
</div>
</div>
</div>

<style>
.flip { display: grid; grid-template-columns: repeat(4, 1fr); gap: .3rem; margin-top: .3rem; }
.flip > div { position: relative; height: 5.2rem; background: #8fd3ff; border-bottom: 8px solid #8b5a2b; }
.flip span { position: absolute; font-size: 1.5rem; }
.flip i { position: absolute; top: .1rem; right: .25rem; font-style: normal; font-weight: 900; color: #000; font-size: .85rem; }
</style>

<!--
⏱ 3 分鐘。「迷宮是你按一下才走一格。平台遊戲不一樣：就算你沒按，青蛙也會一直掉下來。所以遊戲要一直動。」
「遊戲每秒畫 60 張圖，每張只差一點點，就像翻頁動畫。」指左圖 1→4。
「每一張圖之前，遊戲都做同樣的事：移動、檢查碰到什麼、畫出來。這個一直重複的東西叫遊戲迴圈。」
全班一起：點 JS 窗格 → Ctrl+F → function gameLoop → Enter，找到第 125 行。Ctrl+F 前要先點一下 JavaScript 窗格裡面。
重點：今天要換的兩個函式都在這裡被叫出來：updatePlayer（STEP 1、2）、checkThings（STEP 3）。不用懂 if (playing)，說「遊戲進行中才動」。
-->

---

# 新點子：重力＝每一刻往下拉一點

<div class="cols" style="grid-template-columns:1fr 1.2fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div class="card" style="margin:0"><span class="tag">示意圖</span> <b>越掉越快</b>
    <div class="fall">
      <div style="left:2%;top:0%">🐸<em>0</em></div>
      <div style="left:21%;top:6%">🐸<em>0.6</em></div>
      <div style="left:40%;top:20%">🐸<em>1.2</em></div>
      <div style="left:59%;top:42%">🐸<em>1.8</em></div>
      <div style="left:78%;top:72%">🐸<em>2.4</em></div>
    </div>
    <div class="small">一格一格是<b>每一刻</b>：往下的速度都<b>多 0.6</b>（<code>gravity</code>），所以越隔越遠</div>
  </div>
</div>
<div>
<div class="small" style="margin-bottom:.2rem">真的程式：起始遊戲 JavaScript 第 6–8 行（手感數字）</div>

```js {6,7} {lines:true,startLine:6}
const gravity = 0.6;      // 重力：每一刻往下拉多少（越大，掉得越快）
const jumpPower = 7;      // 跳的力氣：起跳時往上的速度（越大，跳得越高）
const speed = 4;          // 走路速度：每一刻左右走幾步（越大，走得越快）
```

<div class="small" style="margin:.4rem 0 .2rem">第 142–144 行（在 <code>updatePlayer</code> 裡）</div>

```js {143} {lines:true,startLine:142}
  // 重力：往下的速度每一刻多一點，所以越掉越快
  player.vy = player.vy + gravity;
  player.y = player.y + player.vy;
```

<div class="card green" style="font-size:1.05rem;line-height:1.5;margin-top:.4rem">🧠 <code>vy</code>＝往下的速度。第 143 行：速度<b>加上</b>重力。第 144 行：青蛙往下<b>移動</b>這麼多。</div>
<div class="card orange" style="font-size:1.05rem;line-height:1.5">⤴ <b>跳</b>＝一下子給一個<b>往上</b>的速度（<code>jumpPower</code>）→ 重力把它慢慢拉回來 → 停住 → 掉下來</div>
</div>
</div>

<style>
.fall { position: relative; height: 15rem; margin: .3rem 0; background: #8fd3ff; }
.fall > div { position: absolute; font-size: 1.4rem; line-height: 1; text-align: center; }
.fall em { display: block; font-style: normal; font-size: .8rem; font-weight: 900; color: #000; }
</style>

<!--
⏱ 3 分鐘。「丟一顆球，它是越掉越快，還是一樣快？」（越掉越快）「遊戲裡也是這樣，這叫重力。」
指左圖：青蛙每一刻往下掉的距離越來越大，因為速度每一刻都加 0.6。「0.6 就是 gravity，寫在程式最上面。」
「跳是什麼？就是一下子給一個往上的速度。往上的速度會被重力一點一點拉掉，變成 0 的時候就是最高點，然後開始往下掉。」可以用手比一個拋物線。
右邊是起始遊戲真的程式。第 6–8 行是今天的「手感數字」：改了它，遊戲的感覺就不一樣（第 12 頁會自己改改看）。
第 143、144 行不用背，只要看得出「速度加上重力」「位置加上速度」。
注意：jumpPower 現在是 7，故意設得比較小（第 11、13 頁會用到）。
-->

---

# STEP 1 目標：會跳，只在地上才能跳

<Step n="1" kind="目標" actor="all" />

<div style="display:flex;align-items:center;justify-content:center;gap:1rem;margin-top:-.3rem">
  <div class="shot fit" style="--h:11.5rem"><span class="label tag neon">現在</span><img src="/img/real-starter.png" alt="Starter: the frog stands on the ground and cannot jump"></div>
  <div class="big yellow">➜</div>
  <div class="shot fit" style="--h:11.5rem"><span class="label tag green">STEP 1 完成</span><img src="/img/real-step1-jump.png" alt="Rescue 1: the frog jumps"></div>
</div>

<div class="row" style="margin-top:.6rem;gap:.6rem;align-items:stretch;font-size:1.02rem">
  <div class="card green" style="flex:1.7;margin:0"><b>✅ 你會看到</b><br>按 ⤴（或 ↑、空白鍵）🐸 <b>跳起來</b>，再<b>落回地上</b>；<b>站在地上</b>才能跳，在空中再按<b>不會再跳</b></div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>一直按就<b>飛上天</b>；走路、往下掉壞掉；手感數字被改掉</div>
  <div class="card" style="flex:.9;margin:0"><b>⏭️ 之後再做</b><br>平台、洞：STEP 2<br><span class="small">（現在腳下是看不見的平地）</span></div>
</div>
<div class="small" style="margin-top:.3rem">兩張都是<b>真實畫面</b>（老師的起始遊戲和救援 1）</div>

<!--
⏱ 2 分鐘。「STEP 1 只換 updatePlayer：讓 🐸 會跳。」
綠色卡的每一句，就是第 10 頁 Prompt 要填的答案：按跳 → 跳起來；站在地上才能跳；在空中按不會再跳。
「為什麼要『站在地上才能跳』？」（不然一直按就飛上天，洞和平台都沒有意義 → 沒有挑戰）這就是規則保護挑戰。
程式裡已經有 onGround（有沒有站在地上），在 Prompt 裡老師會寫給 AI。
平台和洞先不管：STEP 1 做完，青蛙還是會走在洞上面，這是故意的。
-->

---

# STEP 1 步驟

<Step n="1" kind="步驟" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li><b>複製程式</b>：點一下 JS 窗格 → <code>Ctrl+A</code> 全選 → <code>Ctrl+C</code></li>
    <li><b class="pink">✏️ 填 4 格</b>：下一頁粉紅色的框，答案在第 8 頁，<b class="green">變綠色</b>就對了</li>
    <li><b>貼上程式</b>：最後一個框點一下 → <code>Ctrl+V</code></li>
    <li><b>貼給 AI</b>：按「📋 複製」→ AI 對話框 <code>Ctrl+V</code> → 送出</li>
    <li><b class="yellow">只換函式</b>：AI 的 <code>updatePlayer</code> 按「複製」→ <code>Ctrl+F</code> <code>function updatePlayer</code> → 選起舊的 → <code>Ctrl+V</code></li>
    <li><b class="yellow">先玩，再存</b>：按 <b>Run</b>，照第 11 頁檢查，才按 <b>☁️ Save</b></li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:.3rem;font-size:1.02rem"><b>🧠 上次學過：選起一個函式</b><br>點 <code>function</code> 最前面 → 按住 <code>Shift</code> → 點最後的 <code>}</code> 後面<br><span class="small">選歪了？<code>Ctrl+Z</code></span></div>
  <div class="card orange" style="font-size:1.02rem"><b>🖱️ 玩的時候</b><br>先點一下遊戲畫面，再按 ← → ↑；或<b>按住</b>畫面上的 ◀ ▶ ⤴</div>
  <div class="card" style="font-size:1.02rem">在窗格裡按<b>滑鼠右鍵</b>也可以：全選 → 複製 → 貼上</div>
</div>
</div>

<!--
⏱ 1 分鐘。跟上次一樣的六步，第 5 步是上次學的「只換一個函式」，這次函式叫 updatePlayer。
最常錯：① AI 的函式貼在舊的旁邊，變成兩個 updatePlayer：Ctrl+F 搜尋 function updatePlayer 應該只有 1 個。
② AI 連整個遊戲都給：只複製 updatePlayer 那一段。
③ AI 還給了別的東西（例如 const jumpPower = 12;）：不要貼，今天手感數字我們自己改（第 13 頁）。
-->

---

# STEP 1 Prompt

<Step n="1" kind="Prompt" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 1：會跳">
<p>我在 JSFiddle 做一個「跳跳平台」遊戲（側面看）。HTML 和 CSS 已經做好了，請只改 JavaScript。遊戲一秒跑 60 次 gameLoop()，每次都會呼叫 updatePlayer()。程式已經有：player（玩家，有 x、y、w、h；vy 是往下的速度，負的就是往上）、onGround（有沒有站在地上）、keys.left、keys.right、keys.jump（現在有沒有按住）、手感數字 gravity、jumpPower、speed，還有 groundY（一條看不見的平地）。目前 updatePlayer 只會左右走、往下掉、站在 groundY 上，不會跳。這一步先不用管平台和洞。</p>
<p><b>① 加什麼：</b><Ph>要加什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph>它怎麼動？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph>哪些不能壞？</Ph>都要跟原本一樣。手感數字 gravity、jumpPower、speed 不要改。</p>
<p><b>④ 怎麼檢查：</b>我會<Ph>怎麼玩來檢查？</Ph></p>
<p>請只給我「完整的 updatePlayer 函式」（從 function updatePlayer 到它最後的 }），並寫出函式的名字，不要給整份程式。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill s1fill" style="margin-top:0"><b>✏️ 填 4 格</b>（看第 8 頁綠色卡）<span class="small">先點框框，再點字</span><br>
    <span class="n">1</span>要加什麼？
    <Bank words="讓玩家會跳" />
    <span class="n">2</span>怎麼動？
    <Bank words="按跳的時候 vy 變成 -jumpPower|只有 onGround 是 true 才能跳|在空中按跳不會再跳|落回地上 onGround 變 true" />
    <span class="n">3</span>不能壞的：
    <Bank words="左右走|往下掉|站在地上" />
    <span class="n">4</span>怎麼檢查？
    <Bank words="按跳看看|在空中再按一次跳" />
  </div>
  <div class="card green" style="font-size:.98rem">🔍 <code>Ctrl+F</code> <code>function updatePlayer</code>：<b>只有 1 個</b><br><code>Ctrl+F</code> <code>-jumpPower</code>：<b>找得到</b>（跳的那一行）</div>
</div>
</div>

<style>
.s1fill { font-size: .98rem; line-height: 1.35; }
.s1fill :deep(.bank) { gap: .25rem; margin: .1rem 0 .15rem; }
.s1fill :deep(button) { font-size: .9rem; }
</style>

<!--
⏱ 5 分鐘。老師先完整做一次，學生跟著做。四格都是空的，有字庫可以點（先點框框，再點字）。
填空答案：①「讓玩家會跳」②「按跳的時候 vy 變成 -jumpPower、只有 onGround 是 true 才能跳、在空中按跳不會再跳、落回地上 onGround 變 true」（至少前兩句）③「左右走、往下掉、站在地上」④「按跳看看、在空中再按一次跳」。
第一大段是老師寫好的：AI 看不到的名字（player、vy、onGround、keys.jump、groundY）。沒寫，AI 就會自己取名字，函式接不上。
③ 後面老師多寫了一句「手感數字不要改」：AI 常常順手把 jumpPower 改大，這樣第 13 頁就沒得調了。
「-jumpPower」：負的速度 = 往上。Ctrl+F 搜尋 -jumpPower 找得到，就是 AI 有寫跳。
AI 常見錯誤：
・用 keys.jump 但沒檢查 onGround：一直按會飛上天（第 11 頁會抓到）。
・寫成 player.vy = jumpPower（沒有負號）：按跳會往下沉，站在地上沒反應。
・忘了落地把 onGround 設回 true：只能跳一次。
・給整份程式、或多給 const jumpPower：只貼 updatePlayer。
-->

---

# STEP 1 檢查

<Step n="1" kind="檢查" actor="all" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.08rem">
  <li>Run → 開始 → 按 ⤴：🐸 <b>跳起來</b>，再<b>落回地上</b></li>
  <li>跳到一半再按 ⤴：<b>不會</b>再往上跳</li>
  <li>一直按住 ⤴：一跳一跳，<b>不會飛上天</b></li>
  <li>◀ ▶ 走路還可以；🪙 吃得到</li>
  <li>跳到 🏁 下面試試：<b class="pink">碰不到？</b> 那是正常的！</li>
</ul>
<div class="card green" style="font-size:1.05rem;margin-top:.4rem">🎉 前 4 項打勾 → <b>☁️ Save</b> → STEP 1 完成！</div>
<div class="small">😵 卡住 10 分鐘？<b>舉手</b>，老師會告訴你怎麼辦</div>
</div>
<div>
  <div class="shot fit" style="--h:8.5rem"><span class="label tag pink">碰不到 🏁</span><img src="/img/real-step1-low.png" alt="With jumpPower 7 the highest jump stays far below the flag"></div>
  <table class="sym" style="margin-top:.5rem">
    <tr><th>你看到</th><th>這樣告訴 AI</th></tr>
    <tr><td>一直按會飛上天</td><td>「在空中按跳還會再往上」</td></tr>
    <tr><td>按跳沒反應</td><td>「站在地上按跳，🐸 沒有跳」</td></tr>
    <tr><td>只能跳一次</td><td>「落地以後就不能再跳了」</td></tr>
  </table>
</div>
</div>

<!--
救援 1 [[fiddle:rescue1]]

⏱ 3 分鐘。一項一項打勾，前 4 項都過才 ☁️ Save。
第 5 項是故意的：jumpPower 是 7，只跳 37 像素左右，碰不到 🏁（老師用程式測過：jumpPower 要 11 以上才碰得到）。「跳太低了，對不對？下一頁就來修。」
碰不到不算錯，不要叫 AI 修，也不要自己先改，第 12–13 頁會處理。
卡住 10 分鐘、或 AI 額度用完：翻到第 30 頁，Fork 救援 1（救援 1 的 jumpPower 已經調成 13）。
症狀表：一次只告訴 AI 一個問題，並貼上最新的 JavaScript。
-->

---

# 手感數字：自己改一個看看

<Step label="手感" actor="me" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.08rem">
    <li>點 JS 窗格 → <code>Ctrl+F</code> → 打 <code>const gravity</code> → <code>Enter</code></li>
    <li>把 <code>0.6</code> 改成 <code>0.2</code>（只改數字，<code>;</code> 不要刪）</li>
    <li>按 <b>Run</b> → 開始 → 跳跳看：<b>有什麼不一樣？</b></li>
    <li>再改成 <code>2</code> 試一次</li>
    <li><b class="pink">改回 0.6</b>（先不要 Save）</li>
  </ol>
  <div class="card yellow" style="font-size:1.02rem">☝️ 一次只改<b>一個</b>數字，才知道是誰造成的</div>
</div>
<div>
  <table class="sym feel">
    <tr><th>改成</th><th>我覺得像…</th></tr>
    <tr><td><code>gravity</code> <b>0.2</b></td><td>🌙 在月球，飄飄的</td></tr>
    <tr><td><code>gravity</code> <b>2</b></td><td>🪨 好重，跳不起來</td></tr>
    <tr><td><code>jumpPower</code> 變大</td><td>？</td></tr>
    <tr><td><code>speed</code> 變大</td><td>？</td></tr>
  </table>
  <div class="card" style="font-size:1rem;margin-top:.5rem">🧠 這三個是<b>手感數字</b>：<br>改它，程式的規則沒變，<b>感覺</b>變了</div>
</div>
</div>

<style>
.feel td { font-size: 1.05rem; }
</style>

<!--
⏱ 4 分鐘。學生自己做。這是今天唯一要自己在程式裡打字的地方：改一個數字。
gravity 0.2：跳得很高、掉得很慢，像在月球。gravity 2：幾乎跳不起來，掉得很快。問：「哪一個比較好玩？」（都不太好玩 → 要剛剛好）
做得快的學生可以試 jumpPower、speed，填表格右邊的「？」（說出來就好）。
注意：gravity 0.2 時，jumpPower 7 也碰得到 🏁。有學生發現的話很好：「改重力也可以，但青蛙變得好飄。」最後還是請大家改回 0.6，下一頁用 AI 來調。
最常錯：把分號 ; 或空格一起刪了 → 遊戲整個不動。Ctrl+Z 回去，或照原樣打回「const gravity = 0.6;」。
不用 Save：改回 0.6 就跟原本一樣。
-->

---

# 用感覺告訴 AI

<Step label="說感覺" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2.3fr;margin-top:-.3rem">
<PromptBox title="🤖 我覺得……">
<p>我在 JSFiddle 做「跳跳平台」遊戲（側面看）。我玩的時候覺得<Ph pick="跳太低|跳太高|掉太快|掉太慢|走太快|走太慢" answer="跳太低" />，尤其是<Ph pick="想碰到旗子的時候|跳過洞的時候|走路的時候" />。程式最上面有三個手感數字：gravity（重力）、jumpPower（跳的力氣）、speed（走路速度）。</p>
<p>請告訴我：要改<b>哪一個</b>手感數字、從多少改成<b>多少</b>、<b>為什麼</b>。一次只改一個數字。只要說數字和原因，不要給我程式。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 2 格＋貼程式</b><br>
    <span class="n">1</span>你的感覺（今天大家都是：<b>跳太低</b>）<br>
    <span class="n">2</span>什麼時候？</div>
  <div class="card" style="font-size:1rem;margin-top:.3rem"><span class="tag">示意</span> <b>🤖 AI 可能這樣回答</b><br>「把 <code>jumpPower</code> 從 <b>7</b> 改成 <b>12</b>。它是跳起來的力氣，越大跳越高。」</div>
  <div class="card green checks" style="font-size:1rem"><b>🔍 拿到答案以後</b>
    <ol class="steps">
      <li><code>Ctrl+F</code> 找到它說的數字，改掉</li>
      <li>Run → 玩：<b>碰得到 🏁 嗎？</b></li>
      <li>還不夠？回 AI：「還是有點低」</li>
      <li>剛剛好 → <b>☁️ Save</b></li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 5 分鐘。這是今天的 AI 新技巧。「你不用知道是哪個數字，你只要說出感覺。AI 看得懂程式，它會告訴你是哪個數字。」
填空答案：第 1 格選「跳太低」（今天大家一樣，因為碰不到 🏁；選別的會變橘色）。第 2 格選一個（建議「想碰到旗子的時候」）。最後貼上最新的 JavaScript。
重點：這次不要 AI 的程式，只要「哪個數字、改成多少、為什麼」。學生自己 Ctrl+F 找到那個數字改掉，這樣才知道每個數字是做什麼的。
（老師用程式測過）jumpPower 11 以上碰得到 🏁；12–15 比較好玩；16 以上一跳就上去，太簡單。gravity 0.6 不動。
AI 常見回答：
・叫你改 gravity 變小：也可以，但青蛙會變飄。可以接受，問學生「你喜歡嗎？」
・說「改成 10」：試了還碰不到 → 回它「改成 10 還是碰不到旗子」，這就是第二輪的感覺。
・還是給了一整段程式：不要貼，只看它說的數字。
・說了兩三個數字：回它「一次只改一個」。
改好了要 Save（這是 STEP 1 做好、手感也調好的版本）。
-->

---

# 調到剛剛好

<Step label="手感" actor="pair" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div style="font-size:1.15rem;font-weight:900" class="neon">👫 跟隔壁交換，玩對方的遊戲 1 分鐘</div>
  <ul class="check" style="font-size:1.08rem;margin-top:.3rem">
    <li>跳得到 🏁 嗎？</li>
    <li>要試幾次才碰到？一次就碰到＝<b>太簡單</b></li>
    <li>說一句感覺給對方聽</li>
  </ul>
  <div class="card yellow" style="font-size:1.1rem">🗣️「我覺得<b>＿＿＿＿</b>，尤其是<b>＿＿＿＿</b>的時候。」</div>
</div>
<div>
  <div class="card" style="margin:0"><span class="tag">示意圖</span> <b>你的 jumpPower 在哪裡？</b>
    <div class="scale" style="margin-top:.4rem">
      <div class="s-hard">😤 7–10<br><span class="small">碰不到</span></div>
      <div class="s-ok">😄 11–15<br><span class="small">剛剛好</span></div>
      <div class="s-easy">😴 16+<br><span class="small">一跳就到</span></div>
    </div>
    <div class="small" style="margin-top:.3rem">（gravity 是 0.6 的時候，老師試過）</div>
  </div>
  <div class="card green" style="font-size:1.02rem">聽到夥伴的感覺 → 要改再改一次（或再問 AI）→ ☁️ Save</div>
</div>
</div>

<!--
⏱ 2 分鐘。兩人一組，在對方電腦上玩 1 分鐘，說一句感覺。「挑戰要剛剛好：有點難、但做得到。」
右邊的量尺是老師用程式測的（gravity 0.6 時）：7–10 碰不到 🏁、11–15 剛剛好、16 以上太簡單。
STEP 2 之後平台變真的，jumpPower 11–18 都過得了關（老師用程式測過），所以現在選 12–15 最安全。
這一頁的「說感覺」句型，就是第 13 頁 Prompt 的兩格。
-->

---

# 新點子：站得上去（碰撞）

<div class="cols" style="grid-template-columns:1fr 1.1fr;margin-top:-.1rem;gap:1rem">
<div>
  <div class="card" style="margin:0"><span class="tag">示意圖</span> <b>三件事都要對，才站得住</b>
    <div class="three">
      <div><div class="pic"><span class="fr" style="top:6%">🐸</span><span class="ar">⬇️</span><i class="pl"></i></div><b>① 往下掉</b></div>
      <div><div class="pic"><span class="fr" style="top:25%">🐸</span><i class="pl"></i></div><b>② 腳碰到上面</b></div>
      <div><div class="pic"><span class="fr" style="top:25%">🐸</span><i class="pl"></i><span class="lr">↔︎</span></div><b>③ 左右在裡面</b></div>
    </div>
  </div>
  <div class="card pink" style="margin:.5rem 0 0;font-size:1.05rem">⬆️ 從<b>下面</b>往上跳：① 不對 → <b>穿過去</b></div>
  <div class="card pink" style="margin:.4rem 0 0;font-size:1.05rem">➡️ 走出平台的邊：③ 不對 → <b>掉下去</b></div>
</div>
<div>
<div class="small" style="margin-bottom:.2rem">真的程式：救援 2 的 <code>updatePlayer</code> 第 155–160 行</div>

```js {157,158,159,160} {lines:true,startLine:155}
  for (const p of platforms) {
    const bottom = player.y + player.h;
    const falling = player.vy >= 0;
    const feetOnTop = oldBottom <= p.y && bottom >= p.y;
    const inside = player.x + player.w > p.x && player.x < p.x + p.w;
    if (falling && feetOnTop && inside) {
```

<div class="card green" style="font-size:1.02rem;line-height:1.55;margin-top:.4rem">
  第 157 行 <code>falling</code>＝① 往下掉<br>
  第 158 行 <code>feetOnTop</code>＝② 腳碰到上面<br>
  第 159 行 <code>inside</code>＝③ 左右在裡面<br>
  第 160 行：<b class="yellow">三個都對</b>，就站住
</div>
</div>
</div>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: .4rem; margin-top: .3rem; text-align: center; font-size: 1rem; }
.three .pic { position: relative; height: 7rem; background: #8fd3ff; margin-bottom: .2rem; }
.three .fr { position: absolute; left: 40%; font-size: 1.5rem; line-height: 1; }
.three .ar { position: absolute; left: 66%; top: 8%; font-size: 1.1rem; }
.three .lr { position: absolute; left: 32%; top: 76%; font-size: 1.1rem; color: #000; font-weight: 900; }
.three .ft { position: absolute; left: 66%; top: 34%; font-size: .9rem; }
.three .pl { position: absolute; left: 20%; right: 20%; top: 50%; height: 12%; background: #8b5a2b; border-top: 4px solid #4caf50; }
</style>

<!--
⏱ 3 分鐘。「上次的迷宮：走之前先看下一格是不是牆。平台遊戲是一直在動，所以每一刻都要檢查：我的腳碰到平台了嗎？這也叫碰撞。」
指三張小圖：① 正在往下掉 ② 腳剛好碰到平台的上面 ③ 左右在平台裡面。三件事都對，青蛙才站住。
問：「從平台下面往上跳，會怎樣？」（① 不對，正在往上 → 穿過去，很多平台遊戲都是這樣）「走出平台的邊邊呢？」（③ 不對 → 掉下去）
右邊是救援 2 裡真的程式（起始遊戲還沒有這段）。學生只要能把三個名字（falling、feetOnTop、inside）對到三張圖，不用懂算式。
這一頁就是 STEP 2 要請 AI 做的事。
-->

---

# STEP 2 目標：平台站得上去、洞會掉下去

<Step n="2" kind="目標" actor="me" />

<div class="cols" style="grid-template-columns:1fr 1fr 1fr;margin-top:-.4rem;gap:.8rem;align-items:start">
  <div class="center">
    <div class="shot fit" style="--h:9.5rem"><span class="label tag green">🟫 站上平台</span><img src="/img/real-platform.png" alt="The frog stands on the first platform"></div>
    <div class="card green" style="font-size:1rem;margin-top:.6rem">從上面跳上去：<b>站住</b><br>從下面跳：<b>穿過去</b></div>
  </div>
  <div class="center">
    <div class="shot fit" style="--h:9.5rem"><span class="label tag pink">🕳️ 掉進洞</span><img src="/img/real-hole.png" alt="Fell into the hole: one heart lost, back at the start"></div>
    <div class="card pink" style="font-size:1rem;margin-top:.6rem">掉到畫面下面：<b>少一顆 ❤️</b>，回起點（<code>loseLife()</code>）</div>
  </div>
  <div class="center">
    <div class="shot fit" style="--h:9.5rem"><span class="label tag" style="background:var(--c-lose)">💥 沒有 ❤️</span><img src="/img/real-lose-hearts.png" alt="Lose screen: 愛心用完了"></div>
    <div class="card" style="font-size:1rem;margin-top:.6rem;border-color:var(--c-lose)">❤️ 用完：<b>失敗畫面</b>（<code>loseLife()</code> 會自己做）</div>
  </div>
</div>

<div class="row" style="margin-top:.4rem;gap:.6rem;font-size:1.02rem;align-items:stretch">
  <div class="card" style="flex:1;margin:0"><b>🔥 挑戰</b>：洞和平台現在<b>是真的</b>了，跳不好會掉下去</div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b>：跳壞掉；你調好的手感數字不見；卡在平台裡</div>
</div>
<div class="small" style="margin-top:.2rem">三張都是<b>真實畫面</b>（救援 2）</div>

<!--
⏱ 2 分鐘。「現在洞是假的、平台也是假的。STEP 2 讓它們變成真的。」
三張圖的每一句就是第 18 頁 Prompt 的答案：從上面跳上去站住、從下面穿過去、掉到畫面下面少一顆愛心回起點。
「老師已經寫好 loseLife()：叫它一聲，就會少一顆 ❤️、回到起點；沒有 ❤️ 了就出現失敗畫面。」所以 AI 只要在掉下去的時候叫它。
地板也是平台：平台清單裡最前面兩三個就是地板，所以不用再用 groundY 那條看不見的平地。
這是今天最難的一步。卡住超過 10 分鐘的，早一點給救援 2。
-->

---

# STEP 2 步驟

<Step n="2" kind="步驟" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li><code>Ctrl+A</code> <code>Ctrl+C</code> 複製<b class="yellow">最新</b>的 JavaScript<br><span class="small">（有你 STEP 1 做好、手感調好的）</span></li>
    <li>下一頁 <b class="pink">✏️ 填 4 格</b>，答案在第 15、16 頁</li>
    <li>貼程式 → 📋 複製 → 貼給 AI</li>
    <li><code>Ctrl+F</code> <code>function updatePlayer</code> → 整個換掉</li>
    <li>Run → 照第 19 頁檢查 → <b>☁️ Save</b></li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:.3rem;font-size:1.05rem"><b>💡 ③ 不能弄壞</b><br>STEP 1 做好的：<b>跳</b>、只有地上能跳；還有你調好的<b>手感數字</b></div>
  <div class="card" style="font-size:1.02rem">換好以後 <code>Ctrl+F</code> <code>const jumpPower</code>：<br>還是<b>你調好的數字</b>嗎？</div>
</div>
</div>

<!--
⏱ 1 分鐘。一樣的流程，一樣換 updatePlayer。
最重要：貼「最新」的 JavaScript，不是起始遊戲的。AI 才知道已經會跳了，也才知道你的 jumpPower 是多少。
AI 回傳的只有 updatePlayer，所以手感數字不會被換掉；但如果有人整份貼回去，數字可能變回 7：換完 Ctrl+F const jumpPower 看一下。
-->

---

# STEP 2 Prompt

<Step n="2" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 2：平台和洞">
<p>我在 JSFiddle 做「跳跳平台」遊戲（側面看），現在玩家會走、會跳，只有站在地上才能跳。HTML 和 CSS 已經做好了，請只改 JavaScript。遊戲一秒跑 60 次，每次都會呼叫 updatePlayer()。程式已經有：platforms（這一關的平台清單，每個平台有 x、y、w、h，y 是平台的上面；地板也是平台）、player（有 x、y、w、h，vy 是往下的速度）、onGround、keys、手感數字 gravity、jumpPower、speed、H（畫面高）、loseLife()（少一顆愛心、回起點，沒有愛心就輸）。現在 updatePlayer 是站在一條看不見的平地 groundY 上，所以平台會穿過去，洞也掉不下去。</p>
<p><b>① 加什麼：</b><Ph>要加什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph>它怎麼動？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph>哪些不能壞？</Ph>都要跟原本一樣。手感數字不要改。</p>
<p><b>④ 怎麼檢查：</b>我會<Ph>怎麼玩來檢查？</Ph></p>
<p>請只給我「完整的 updatePlayer 函式」，並寫出函式的名字，不要給整份程式。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill s2fill" style="margin-top:0"><b>✏️ 填 4 格</b>（看第 15、16 頁）<span class="small">先點框框，再點字</span><br>
    <span class="n">1</span>要加什麼？
    <Bank words="平台站得上去|掉進洞" />
    <span class="n">2</span>怎麼動？
    <Bank words="從上面掉到平台上就站住|從下面跳上去會穿過平台|掉到畫面下面就 loseLife()|不要再用 groundY" />
    <span class="n">3</span>不能壞的：
    <Bank words="跳|只有地上能跳|左右走" />
    <span class="n">4</span>怎麼檢查？
    <Bank words="跳上每個平台|故意掉進洞" />
  </div>
  <div class="card green" style="font-size:.98rem">🔍 <code>Ctrl+F</code> <code>function updatePlayer</code>：<b>只有 1 個</b>，裡面有 <code>platforms</code></div>
</div>
</div>

<style>
.s2fill { font-size: .98rem; line-height: 1.35; }
.s2fill :deep(.bank) { gap: .25rem; margin: .1rem 0 .15rem; }
.s2fill :deep(button) { font-size: .9rem; }
</style>

<!--
⏱ 6 分鐘。學生自己做，老師巡堂。四格都空，有字庫（字庫比 STEP 1 少一點，要自己挑對的）。
填空答案：①「平台站得上去、掉進洞」②「從上面掉到平台上就站住、從下面跳上去會穿過平台、掉到畫面下面就 loseLife()、不要再用 groundY」（四句都點最好）③「跳、只有地上能跳、左右走」④「跳上每個平台、故意掉進洞」。
「不要再用 groundY」很重要：沒寫的話，AI 常常保留看不見的平地，洞還是掉不下去。
老師寫的背景句告訴 AI：y 是平台的上面、地板也是平台、loseLife() 已經有了。
AI 常見錯誤（第 19 頁的症狀表）：
・平台從下面跳會撞頭停住：也可以玩，但要它「從下面可以穿過去」。
・站在平台上會一直抖、或卡在平台裡：回報「站在平台上會一直上下抖」。
・掉下去一直扣愛心（扣到 0）：它在畫面下面每一刻都 loseLife；loseLife 會送回起點，正常不會，若發生請它「掉下去只扣一次」。
・在平台上不能跳：忘了在平台上把 onGround 設成 true。
・保留 groundY：洞掉不下去。
-->

---

# STEP 2 檢查

<Step n="2" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.06rem">
  <li>跳上第一個平台：<b>站住</b>，在平台上<b>還能跳</b></li>
  <li>從平台下面往上跳：<b>穿過去</b>（或撞頭，也可以）</li>
  <li>走出平台的邊：<b>掉下去</b></li>
  <li>掉進洞：<b>少一顆 ❤️</b>、回到起點</li>
  <li>掉 3 次：<b>失敗畫面</b>；再玩一次 ❤️ 回到 3</li>
  <li>跳上去碰到 🏁：<b>勝利</b></li>
</ul>
<div class="card green" style="font-size:1.05rem;margin-top:.3rem">🎉 都打勾 → <b>☁️ Save</b> → STEP 2 完成！</div>
<div class="small">😵 卡住 10 分鐘？<b>舉手</b></div>
</div>
<div>
  <table class="sym">
    <tr><th>你看到</th><th>可能是</th></tr>
    <tr><td>還是穿過平台</td><td>站上去的檢查沒寫好</td></tr>
    <tr><td>洞還是走得過去</td><td>還在用 <code>groundY</code></td></tr>
    <tr><td>站在平台上一直抖</td><td>站住的位置不對</td></tr>
    <tr><td>平台上不能跳</td><td>沒有 <code>onGround = true</code></td></tr>
    <tr><td>掉下去 ❤️ 沒少</td><td>沒有叫 <code>loseLife()</code></td></tr>
  </table>
  <div class="small" style="margin-top:.3rem">要怎麼告訴 AI？下一頁教你</div>
</div>
</div>

<!--
救援 2 [[fiddle:rescue2]]

⏱ 5 分鐘。照順序試：先跳上第一個平台（最左邊那個）、再走下來、再故意掉進第一個洞。
第 2 項：從下面穿過去是老師版本的做法；AI 做成「撞頭」也可以接受，只要不會卡住。
第 6 項：要跳上中間的平台，再跳上旗子的平台（手感數字 11–18 都過得去，老師用程式測過）。
症狀表右邊是「可能的原因」，不用跟 AI 說原因，下一頁教怎麼說「看到什麼」。
卡住超過 10 分鐘：翻到第 30 頁，Fork 救援 2，記得把自己調好的 jumpPower 改進去（救援 2 是 13）。
-->

---

# 會動的 bug 怎麼說？

<Step label="回報" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.15fr;margin-top:-.3rem;gap:1rem">
<div>
  <div style="font-weight:900;margin-bottom:.3rem">❓ 哪一句，AI 最<b class="green">知道</b>要修什麼？</div>
  <div class="card" style="margin:.3rem 0;font-size:1.05rem"><b>A</b>　「平台壞掉了。」</div>
  <div class="card" style="margin:.3rem 0;font-size:1.05rem"><b>B</b>　「我跳不上去。」</div>
  <div class="card" style="margin:.3rem 0;font-size:1.05rem"><b>C</b>　「我<b class="yellow">站在左邊的地板</b>，<b class="yellow">按 ⤴ 跳到第一個平台上</b>，🐸 <b class="pink">穿過平台掉回地上</b>，我希望<b class="green">牠站在平台上</b>。」</div>
  <div class="card yellow" style="font-size:1.02rem">🏃 會動的遊戲，要多說：<b>我在哪裡</b>、<b>按了什麼</b></div>
</div>
<PromptBox title="🤖 修一個 bug">
<p>我在 JSFiddle 做「跳跳平台」遊戲。我遇到一個問題：我<Ph>在哪裡、按了什麼？</Ph>，結果<Ph>看到什麼？</Ph>，我希望<Ph>應該怎樣？</Ph>。請找出原因，用一句話告訴我，再給我「完整的」要改的函式（寫出函式的名字），不要給整份程式。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>

<!--
⏱ 3 分鐘。全班一起看左邊三句，舉手投票：哪一句 AI 最知道要修什麼？（C）
「A 太短：哪個平台？怎麼壞？B 好一點，但不知道你在哪裡、是穿過去還是跳不夠高。C 有三件事：我在哪裡、按了什麼（我做了什麼）＋看到什麼＋我期待什麼。」
「迷宮是一步一步走，很好說。平台遊戲一直在動，所以要多說『我在哪裡、按了什麼』。」
右邊的 Prompt：遊戲有 bug 的同學現在就用（3 格＋貼程式）；STEP 2 都好了的同學，先不用，記住這三格，等一下有 bug 再回來這一頁。
答案（全班一起說出來就好，不用另外的答案頁）：C。
-->

---

# STEP 3 目標：第 2 關＋敵人

<Step n="3" kind="目標" actor="me" />

<div class="cols" style="grid-template-columns:1.5fr 1fr;margin-top:-.3rem;gap:1rem;align-items:center">
<div>
  <div class="flow" style="gap:.35rem;align-items:center">
    <div class="shot fit" style="--h:7.2rem"><span class="label tag">第 1 關</span><img src="/img/real-platform.png" alt="Level 1"></div>
    <div class="arrow-r">🏁➜</div>
    <div class="shot fit" style="--h:7.2rem"><span class="label tag">第 2 關</span><img src="/img/real-level2.png" alt="Level 2 with an enemy"></div>
    <div class="arrow-r">🏁➜</div>
    <div class="big">🏆</div>
  </div>
  <div class="shot fit" style="--h:7.2rem;margin-top:.9rem"><span class="label tag pink">👾 碰到</span><img src="/img/real-enemy-hit.png" alt="Touched the enemy: one heart lost"></div>
</div>
<div>
  <div class="card green" style="margin-top:0;font-size:1.05rem">🏁 第 1 關碰到旗子：<b>去第 2 關</b>（<code>loadLevel</code>）<br>第 2 關（最後一關）碰到旗子：<b>才贏</b></div>
  <div class="card pink" style="font-size:1.05rem">👾 碰到敵人：<b>少一顆 ❤️</b>（<code>loseLife()</code>）</div>
  <div class="card" style="font-size:1.02rem"><b>❌ 不能發生</b>：🪙 金幣壞掉；第 1 關直接贏</div>
</div>
</div>
<div class="small" style="margin-top:.2rem">圖是<b>真實畫面</b>（救援 3）· 第 2 關的地圖和會走的 👾 老師已經寫好了，只是還去不了</div>

<!--
⏱ 2 分鐘。「現在碰到 🏁 就贏了，第 2 關根本看不到。第 2 關已經畫好了，還有一隻會走來走去的 👾。STEP 3 要讓我們去得了，也讓 👾 真的會傷人。」
「這次換另一個函式：checkThings，檢查碰到什麼的那一個（第 6 頁 gameLoop 的第 3 件事）。」
老師已經寫好：loadLevel(n) 載入第 n 關、loseLife() 少一顆愛心、touching(a, b) 兩個東西有沒有碰到。
這一頁就是 STEP 3 Prompt（第 23 頁）的答案。
③ 的重點是金幣：checkThings 裡本來就有吃金幣，換掉以後金幣還要能吃。
-->

---

# STEP 3 步驟

<Step n="3" kind="步驟" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li>複製<b>最新</b>的 JavaScript</li>
    <li>下一頁<b class="pink">四格都自己寫</b>（沒有字庫），答案在第 21 頁</li>
    <li>貼程式 → 📋 複製 → 貼給 AI</li>
    <li><code>Ctrl+F</code> <code>function <b class="yellow">checkThings</b></code> → 整個換掉</li>
    <li>Run → 照第 24 頁玩兩關 → <b>☁️ Save</b></li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:.3rem;font-size:1.05rem">⚠️ 這次換的是 <code>checkThings</code>，<br><b>不是</b> updatePlayer</div>
  <div class="challenge" style="font-size:1.02rem"><b class="yellow">🧪 測試小技巧</b><br><code>Ctrl+F</code> <code>timeLimit</code> → <code>60</code> 改 <code>10</code> → 測「時間到」→ <b class="pink">改回 60</b></div>
</div>
</div>

<!--
⏱ 1 分鐘。一樣的流程，但函式不一樣：checkThings。
最常錯：習慣了，又去換 updatePlayer，結果把平台弄壞了。Ctrl+F 前先看一下名字。
測試小技巧（第 8 堂起都學過）：數字改小再測，測完改回來。
-->

---

# STEP 3 Prompt

<Step n="3" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 3：第 2 關和敵人">
<p>我在 JSFiddle 做「跳跳平台」遊戲（側面看），現在玩家會走、會跳、站得上平台、掉進洞會少一顆愛心，吃得到金幣，碰到旗子就贏。HTML 和 CSS 已經做好了，請只改 JavaScript。遊戲一秒跑 60 次，每次都會呼叫 checkThings()。程式已經有：levels（關卡清單，levels.length 是有幾關）、level（現在是第幾關，從 0 開始數）、loadLevel(n)（載入第 n 關）、coins（金幣）、flag（旗子）、enemies（這一關的敵人，會自己來回走）、player、score、touching(a, b)（兩個東西有沒有碰到）、loseLife()、winGame()、showMessage(文字)、updateTop()。</p>
<p><b>① 加什麼：</b><Ph hover="範例：碰到旗子去＿＿；碰到＿＿會怎樣">要加什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph hover="範例：碰到旗子，如果還有下一關就 loadLevel(＿＿)，最後一關才 winGame()；碰到敵人就＿＿">它怎麼動？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph hover="範例：吃金幣、分數……">哪些不能壞？</Ph></p>
<p><b>④ 怎麼檢查：</b><Ph hover="範例：玩完＿＿關，看會不會贏；故意碰＿＿">怎麼檢查？</Ph></p>
<p>請只給我「完整的 checkThings 函式」，並寫出函式的名字，不要給整份程式。</p>
<p><Ph code hover="先在 JS 窗格 Ctrl+A、Ctrl+C，再回到這裡 Ctrl+V（要貼最新的程式）">貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 四格都填</b>（看第 21 頁）<br>
    <span class="small">這次<b>沒有</b>字庫，用自己的話寫，短短的就好</span><br>
    <span class="n">1</span>要加什麼？<br>
    <span class="n">2</span>碰到 🏁 會怎樣？最後一關呢？碰到 👾 呢？<br>
    <span class="n">3</span>哪些功能不能壞？<br>
    <span class="n">4</span>你會怎麼檢查？</div>
  <div class="card yellow" style="font-size:1.02rem"><b>💡 提示</b>：② 有三種情況：<br>還有下一關 🏁 → ？　最後一關 🏁 → ？　👾 → ？</div>
  <div class="card green" style="font-size:.98rem">🔍 <code>Ctrl+F</code> <code>loadLevel(level</code>：<b>找得到</b><br><code>Ctrl+F</code> <code>function checkThings</code>：<b>只有 1 個</b></div>
</div>
</div>

<!--
⏱ 5 分鐘。學生自己做。四格都空，沒有字庫，滑鼠停在框框上會出現範例（hover）。
老師心裡的參考答案（學生卡住再說）：
① 碰到旗子去下一關，碰到敵人會受傷 ② 碰到旗子：如果還有下一關就 loadLevel(level + 1)，最後一關才 winGame()；碰到敵人就 loseLife() ③ 吃金幣、分數 ④ 玩完兩關看會不會贏，故意碰敵人看 ❤️ 有沒有少。
寫短一點也可以（「旗子去下一關，最後一關才贏，碰到敵人扣愛心」AI 看得懂）。
巡堂先看 ② 有沒有「最後一關」：沒寫的話，AI 常常在第 2 關也 loadLevel(2)，遊戲會出錯（找不到第 3 關）。
AI 常見錯誤：
・把金幣那一段弄丟（③ 沒寫）：吃不到金幣、分數不動。
・碰到敵人一直扣（扣到 0）：loseLife 會送回起點，所以正常只扣一次。
・自己寫 level = level + 1 而不用 loadLevel：畫面沒換關。回它「請用 loadLevel(level + 1)」。
-->

---

# STEP 3 檢查

<Step n="3" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.35fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.06rem">
  <li><b class="c-start">🏁 開始</b>：按「開始」才開始，第 <b>1</b> / <b>2</b> 關</li>
  <li><b class="c-play">🎮 遊玩</b>：跳平台、吃 🪙；第 1 關 🏁 → <b>第 2 關</b>，⏱ 回到 60</li>
  <li><b class="c-play">👾</b> 碰到敵人：<b>少一顆 ❤️</b>，回起點</li>
  <li><b class="c-win">🏆 勝利</b>：第 2 關碰到 🏁 → 勝利畫面</li>
  <li><b class="c-lose">💥 失敗</b>：❤️ 用完，或（先改成 10）時間到</li>
  <li><b>↻ 重玩</b>：「再玩一次」→ 回到<b>第 1 關</b>、❤️ 3、🪙 0</li>
</ul>
<div class="warn" style="font-size:1.02rem;margin-top:.3rem">⚠️ 測完把 <code>10</code> 改回 <code>60</code>，再 <b>☁️ Save</b>！</div>
</div>
<div class="row" style="flex-wrap:nowrap;gap:.6rem">
  <div class="shot fit" style="--h:10.5rem;border-color:var(--c-win)"><span class="label tag" style="background:var(--c-win)">🏆</span><img src="/img/real-win.png" alt="Win screen"></div>
  <div class="shot fit" style="--h:10.5rem;border-color:var(--c-lose)"><span class="label tag" style="background:var(--c-lose)">💥</span><img src="/img/real-lose-time.png" alt="Lose screen: time is up"></div>
</div>
</div>
<div class="small" style="margin-top:.2rem">右圖是<b>真實畫面</b>（老師的遊戲）· 完整遊戲五格都要試到</div>

<!--
救援 3 [[fiddle:rescue3]]

⏱ 4 分鐘。這是「完整遊戲」檢查表，顏色跟第 4 堂一樣：開始藍、遊玩綠、勝利橘、失敗紅。
失敗有兩種：❤️ 用完（故意掉洞 3 次最快）、時間到（timeLimit 改 10 再測）。重玩要在勝利和失敗畫面各按一次。
第 2 關的 👾 在中間的地板上來回走：可以跳過牠，或從上面的平台繞過去。
有 bug：用第 20 頁的回報 Prompt。
5 項都過、10 改回 60，才 ☁️ Save。
STEP 3 卡住：翻到第 30 頁，Fork 救援 3（完整版），把自己的 jumpPower 改進去，直接做第 25–27 頁。
-->

---

# 我的版本：選一個改

<Step label="我的版本" actor="me" />

<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.6rem;margin-top:-.1rem;font-size:1.02rem">
  <div class="card" style="margin:0"><div class="tag neon">目標</div><br>・🪙 <b>全部吃完</b>，🏁 才會出現<br>・勝利畫面顯示<b>剩幾秒</b></div>
  <div class="card green" style="margin:0"><div class="tag green">規則</div><br>・🦘 <b>二段跳</b>：空中可以再跳一次<br>・👟 從上面<b>踩敵人</b>，敵人消失</div>
  <div class="card pink" style="margin:0"><div class="tag pink">挑戰</div><br>・🔺 <b>尖刺</b>：碰到少一顆 ❤️<br>・第 2 關的 👾 <b>走快一點</b></div>
  <div class="card orange" style="margin:0"><div class="tag orange">回饋</div><br>・吃 🪙 時<b>分數跳一下</b><br>・跳的時候<b>放音效</b>（第 3 堂的 raw 網址）</div>
</div>

<div class="row" style="margin-top:.7rem;gap:.8rem;align-items:stretch">
  <div class="card yellow" style="flex:1;margin:0">🗣️ 也可以<b>說感覺</b>：「第 2 關太難了」→ 請 AI 告訴你改哪個數字</div>
  <div class="card pink" style="flex:1;margin:0">☝️ 只選<b>一個</b>，做完、玩過、存好，再選下一個</div>
</div>

<!--
⏱ 2 分鐘。「用遊戲設計四個字想一想：你想改目標、規則、挑戰，還是回饋？選一個就好。」
這些都只改 JavaScript。難度：回饋最容易，目標和挑戰中等（尖刺要加到關卡資料、畫出來、碰到會怎樣，三個地方），規則的二段跳、踩敵人比較難（挑戰站有詳細步驟）。
不知道選什麼的學生：建議「勝利畫面顯示剩幾秒」或「第 2 關的 👾 走快一點」（說感覺：「第 2 關的敵人太慢了，不夠刺激」）。
說感覺也算：今天新學的方法，可以用在任何數字上（敵人的速度、時間、愛心數）。
-->

---

# 寫我的 Prompt

<Step label="我的版本" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 我的 Prompt（四格自己寫）">
<p>我在 JSFiddle 做「跳跳平台」遊戲（側面看），現在玩家會走、會跳、站得上平台、掉進洞和碰到敵人會少一顆愛心，有 2 關、金幣、計時。HTML 和 CSS 已經做好了，請只改 JavaScript。程式已經有：levels（關卡資料：platforms、coins、flag、enemies）、player、onGround、keys、gravity、jumpPower、speed、score、hearts、timeLeft、level、loadLevel(n)、updatePlayer()、moveEnemies()、checkThings()、draw()、touching(a, b)、loseLife()、winGame()、loseGame(原因)、showMessage(文字)、updateTop()，勝利畫面的文字是 id "winText"。</p>
<p><b>① 加什麼：</b><Ph>我要加的東西</Ph></p>
<p><b>② 怎麼動：</b><Ph>它怎麼動？數字是多少？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph>哪些已經做好、不能壞？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph>怎麼玩來檢查？</Ph></p>
<p>請給我「完整的」要改的函式（每個都寫出名字；關卡資料要改就給完整的 const levels = [ … ];），沒改的不要給我。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.02rem"><b>💡 提示</b><br>
  ① 第 25 頁選的那一個<br>
  ② 要有<b>數字</b>：幾個？幾秒？多快？<br>
  ③ STEP 1–3 做好的<br>
  ④ 數字先改小再測？</div>
  <div class="card" style="font-size:.98rem"><b>🤖 會換到哪裡？</b><br>
  走、跳、站平台 → <code>updatePlayer</code><br>
  碰到東西 → <code>checkThings</code><br>
  畫出新東西 → <code>draw</code><br>
  新的平台、尖刺 → <code>const levels</code></div>
  <div class="card pink" style="font-size:1rem">一次換好幾個？<b>一個一個換</b>，每換一個 <code>Ctrl+F</code> 確認只有 1 個</div>
</div>
</div>

<!--
⏱ 7 分鐘。四格全部自己寫，沒有字庫，只有提示。
做法：四個粉紅框寫自己的話 → 最後一格貼程式 → 📋 複製 → 貼給 AI。
老師心裡的範例（學生卡住再說）：
・剩幾秒：① 勝利畫面顯示剩幾秒 ② 贏的時候 winText 寫「你還剩 N 秒」（N = timeLeft）③ 跳、平台、洞、敵人、兩關 ④ 玩完兩關看勝利畫面。（AI 會改 winGame）
・敵人走快一點：用說感覺：「第 2 關的敵人太慢了」→ AI 會說改 moveEnemies 裡的 1.5（這是數字不是手感數字，也可以自己改）。
・尖刺：① 尖刺 🔺 ② 第 1、2 關各放 2 個在地板上，碰到 loseLife() ③ … ④ 故意碰。（會改 const levels、loadLevel 或 draw、checkThings，請 AI 每個都給完整的）
巡堂：② 有沒有數字、③ 有沒有寫。寫「更好玩」太模糊：「怎樣算更好玩？要多少？」
做完：先玩，再存。
-->

---

# 夥伴試玩

<Step label="試玩" actor="pair" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <div style="font-size:1.1rem"><b class="neon">🎮 一人玩、一人打勾，再交換</b></div>
<ul class="check" style="font-size:1.05rem">
  <li><b>完整遊戲</b>：能開始／會贏／會輸／能再玩一次</li>
  <li><b class="pink">挑戰</b>：剛剛好嗎？太簡單、太難，說出<b>感覺</b></li>
  <li><b>手感</b>：跳的高度、掉的速度舒服嗎？</li>
  <li>有沒有<b>卡住、穿過去</b>的地方？</li>
  <li>他改了四個字裡的<b>哪一個</b>？</li>
</ul>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.2rem">⭐ 我喜歡＿＿＿＿</div>
  <div class="card green" style="font-size:1.2rem">💡 如果＿＿＿＿<br>會更好玩</div>
  <div class="small">說給對方聽就好，不用寫。<br>找到 bug？用第 20 頁的三格告訴他。</div>
</div>
</div>

<!--
⏱ 5 分鐘。兩人一組，每人輪流 2 分半：A 玩 B 的遊戲，B 看清單問問題；再交換。
玩的人最後說 ⭐ 一個喜歡的地方＋💡 一個點子。示範：「⭐ 我喜歡跳起來的感覺剛剛好。💡 如果第 2 關的敵人走快一點會更刺激。」
今天多一項：說「感覺」（太簡單、太難、太飄）。這些感覺可以直接拿去問 AI（第 13 頁）。
找到 bug：「我在哪裡、按了什麼＋看到什麼＋我期待什麼」（第 20 頁）。
提醒：點子是建議，不是批評。每個人還是改自己的遊戲。人數單數時，老師當夥伴。
-->

---

# 存檔＋繳交

<Step label="交作業" actor="all" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li>按 <b class="neon">☁️ Save</b>（玩過、沒壞的版本；<code>timeLimit</code> 是 <b>60</b>）</li>
    <li>看網址：<b>遊戲編號</b>是你自己的，<b>不是</b>起始遊戲的</li>
    <li><b>Google Classroom</b> → 課堂作業 → <b class="green">第 11 堂：跳跳平台</b></li>
    <li><b class="yellow">＋ 新增或建立</b> → <b class="yellow">連結</b> → 貼上網址 → <b>新增連結</b></li>
    <li>按 <b class="neon">繳交</b> ✅</li>
  </ol>
</div>
<div>
  <div class="card" style="margin-top:0"><span class="tag">示意圖</span> <b>設計卡（選填）</b>
    <div class="dcard">
      <div><b class="neon">目標</b> 拿到 🏁</div>
      <div><b class="green">規則</b> 地上才能跳</div>
      <div><b class="pink">挑戰</b> 洞、👾、2 關</div>
      <div><b class="orange">回饋</b> 🪙 +1、❤️ 少一顆</div>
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
⏱ 2 分鐘。上一堂學過，只是提醒。最常見的錯：交了起始遊戲的網址（遊戲編號是老師的）。
交的是「最後一次 Save」的網址。交完又改了：再 Save，在 Classroom 按「取消繳交」→ 換新網址 → 再繳交。
timeLimit 測完要改回 60。
設計卡是 Classroom 作業裡選填的欄位，不寫不扣分。
交完作業還有時間：翻到第 31 頁「挑戰站」（二段跳、會動的平台、尖刺和踩敵人）。
-->

---

# 分享：我怎麼說感覺？

<Step label="分享" actor="all" />

<div class="card orange" style="margin-top:.4rem;font-size:1.3rem;line-height:1.8">
🗣️ 我覺得＿＿＿＿（跳太低／掉太快／太難……），<br>
AI 叫我改＿＿＿＿（哪個數字），從＿＿改成＿＿，<br>
玩起來變成＿＿＿＿
</div>

<div class="card yellow" style="font-size:1.3rem">
🎨 我改了＿＿＿＿（<span class="neon">目標</span>／<span class="green">規則</span>／<span class="pink">挑戰</span>／<span class="orange">回饋</span>），因為＿＿＿＿
</div>

<div class="center q" style="margin-top:.8rem">🗣️ 說感覺，🤖 AI 找數字，🧑 你來試</div>

<!--
⏱ 3 分鐘。請 2–3 位同學用句型分享，可以投影他們的遊戲跳一下給大家看。
先問：「誰的 AI 第一次給的數字不夠好？你怎麼發現的？你第二次怎麼說？」稱讚玩過才判斷的同學。
再問：「你改了四個字裡的哪一個？」
最後全班一起念下面那句。上一堂是「只換一個函式」，今天多了「說感覺」。
-->

---

# 救援站：老師說了才打開

<div class="warn center" style="font-size:1.25rem;margin-top:-.1rem">⚠️ 這些是<b>老師的</b>遊戲。老師叫你打開哪一個，才 Fork 那一個；<br>Fork 之後按 <b>☁️ Save</b>，確認遊戲編號是<b>你自己的</b>。</div>

<div class="rescue" style="margin-top:.8rem">
  <div class="card yellow"><div class="tag">救援 1</div><div>STEP 1 做好的樣子<br><span class="small">會跳，手感調好了（jumpPower 13）</span></div><Fiddle k="rescue1" /></div>
  <div class="card yellow"><div class="tag">救援 2</div><div>STEP 2 做好的樣子<br><span class="small">＋站上平台、掉洞少 ❤️</span></div><Fiddle k="rescue2" /></div>
  <div class="card green"><div class="tag green">救援 3＝完整版</div><div>STEP 3 做好的樣子<br><span class="small">＋第 2 關、👾 敵人</span></div><Fiddle k="rescue3" /></div>
</div>

<div class="small" style="margin-top:.7rem">用了救援，記得把<b>你自己調好的 jumpPower</b> 改進去（<code>Ctrl+F</code> <code>const jumpPower</code>）。做完 STEP 3 可以到「我的版本」，還有時間再翻第 31 頁「挑戰站」。</div>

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
用法：「翻到第 30 頁，Fork 救援 2，再按 ☁️ Save。」確認網址的遊戲編號已經變成自己的。
用救援的學生還是要做第 13 頁「說感覺」：救援的 jumpPower 是 13，他們可以說感覺再調一次。
-->

---

# 挑戰站：做完了？選一個挑戰

<div class="warn" style="font-size:1.05rem;margin-top:-.2rem;line-height:1.5">
✅ STEP 3 做完、交了作業才來　·　開始前先 <b>☁️ Save</b>　·　做完、玩過、存好，才做下一個<br>
😵 弄壞了？網址最後的<b>版本編號改小一號</b> → Enter，回到上一個好的版本
</div>

<div class="cmenu" style="margin-top:.7rem">
  <div class="card yellow">
    <div class="row" style="justify-content:space-between;margin:0"><b class="yellow" style="font-size:1.3rem">A 🦘 二段跳</b><span>⭐</span></div>
    <div class="mini"><span style="left:18%;bottom:8%">🐸</span><span style="left:38%;bottom:48%">🐸</span><span style="left:58%;bottom:78%">🐸</span><em style="left:34%;bottom:30%">⤴</em><em style="left:54%;bottom:62%">⤴</em></div>
    <div>在空中可以<b>再跳一次</b></div>
    <div class="go">只換 updatePlayer · 第 32–33 頁</div>
  </div>
  <div class="card orange">
    <div class="row" style="justify-content:space-between;margin:0"><b class="orange" style="font-size:1.3rem">B 🟦 會動的平台</b><span>⭐⭐</span></div>
    <div class="mini"><i class="mp" style="left:30%;bottom:40%"></i><span style="left:38%;bottom:48%">🐸</span><em style="left:62%;bottom:42%">↔︎</em></div>
    <div>平台左右移動，站上去會<b>跟著走</b></div>
    <div class="go">換好幾個地方 · 第 34–35 頁</div>
  </div>
  <div class="card pink">
    <div class="row" style="justify-content:space-between;margin:0"><b class="pink" style="font-size:1.3rem">C 🔺 尖刺＋踩敵人</b><span>⭐⭐⭐</span></div>
    <div class="mini"><span style="left:20%;bottom:6%">🔺</span><span style="left:52%;bottom:6%">👾</span><span style="left:52%;bottom:44%">🐸</span><em style="left:60%;bottom:30%">⬇️</em></div>
    <div>碰尖刺會痛；從上面<b>踩</b>敵人，敵人消失</div>
    <div class="go">換好幾個地方 · 第 36–37 頁</div>
  </div>
</div>
<div class="small" style="margin-top:.4rem">小圖都是<b>示意圖</b> · 做好、Save 了，在 Classroom 換成新的網址（第 28 頁）</div>

<style>
.cmenu { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; }
.cmenu .card { margin: 0; display: flex; flex-direction: column; font-size: 1.05rem; text-align: center; }
.cmenu .go { margin-top: .3rem; font-weight: 900; color: var(--neon); font-size: .95rem; }
</style>

<!--
⏱ 0 分鐘（不用上；給做完 STEP 3、交了作業、還有時間的同學）。
「⭐ 越多越難。不知道選哪個：先做 A。」
三個挑戰都只改 JavaScript。A 只換 updatePlayer；B 和 C 要改好幾個地方（關卡資料、畫畫、規則），Prompt 會請 AI 把每個要改的部分都完整給。
老師還沒有做這三個挑戰的範例程式（不像第 10 堂），所以圖是示意圖；課前有空請自己用 Prompt 試一次（NOTES.md）。
一個新東西通常要三件事：寫進關卡資料、畫出來（draw）、碰到會怎樣（checkThings 或 updatePlayer）。
做完挑戰要交新版本：Save → Classroom「取消繳交」→ 換新網址 → 再繳交。
-->

---

# 挑戰 A 目標：二段跳

<Step label="挑戰 A" kind="目標" actor="me" />

<div class="cgoal" style="grid-template-columns:1fr 1.4fr">
  <div class="card" style="margin:0"><span class="tag">示意圖</span>
    <div class="mini" style="height:12rem"><span style="left:12%;bottom:4%">🐸</span><em style="left:22%;bottom:22%">① ⤴</em><span style="left:34%;bottom:40%">🐸</span><em style="left:44%;bottom:58%">② ⤴</em><span style="left:56%;bottom:76%">🐸</span><i class="mp" style="left:62%;bottom:68%;background:#8b5a2b;border-top-color:#4caf50"></i></div>
  </div>
  <div>
    <div class="card yellow"><b class="yellow">👀 會看到</b>：在地上按 ⤴ 跳；在空中<b>放開再按</b> ⤴，可以<b>再跳一次</b>；落地以後又能跳兩次<br><b class="pink">🚫 不能發生</b>：一直按住就飛上天；可以跳三次</div>
    <div class="card orange"><b class="orange">🎨 設計想一想</b>：有了二段跳，遊戲變<b>簡單</b>了。要不要把旗子的平台<b>放高一點</b>，讓二段跳變成<b>一定要用</b>？</div>
    <div class="card green" style="margin-bottom:0"><b class="green">🔍 做完檢查</b>
      <ul class="check">
        <li>空中再按一次：又往上跳</li>
        <li>空中按第三次：<b>不會</b>再跳</li>
        <li>一直按住：<b>不會</b>連跳兩次</li>
        <li>平台、洞、敵人、兩關都還可以</li>
      </ul>
    </div>
  </div>
</div>

<!--
⏱ 0 分鐘（挑戰站，自己做）。
最簡單的挑戰：只換 updatePlayer。用四個字說：二段跳是新的「規則」，它讓「挑戰」變簡單。
難的地方是「放開再按才算」：keys.jump 是按住就一直是 true，AI 要記住「上一刻有沒有按」，不然按一下就把兩次跳都用掉了。Prompt 裡老師寫好了「新的變數放在 player 裡」，這樣只要換 updatePlayer 一個函式。
設計想一想：遊戲變簡單了怎麼辦？可以把手感數字 jumpPower 調小一點（說感覺：「有二段跳以後太簡單了」），讓二段跳變成必要的。
AI 常見錯誤：按住不放就連跳兩次（沒有判斷放開）；落地沒有把次數補回來。
-->

---

# 挑戰 A：Prompt

<Step label="挑戰 A" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 挑戰 A：二段跳">
<p>我在 JSFiddle 做「跳跳平台」遊戲（側面看），現在玩家會走、會跳（只有站在地上能跳）、站得上平台、掉進洞會少一顆愛心，有 2 關和敵人。HTML 和 CSS 已經做好了，請只改 JavaScript。updatePlayer() 一秒跑 60 次；keys.jump 是「現在有沒有按住跳」。</p>
<p><b>① 加什麼：</b>二段跳：在空中可以再跳<Ph number>幾</Ph>次。</p>
<p><b>② 怎麼動：</b>要<Ph pick="放開再按|一直按住" answer="放開再按" />才算按一次。空中的跳，力氣是 jumpPower 的<Ph pick="一樣大|一半|多一點" />。站到地上或平台上，次數就補回來。需要新的變數請放在 player 裡（例如 player.jumpsLeft），不要加在函式外面。</p>
<p><b>③ 不能弄壞：</b><Ph>哪些不能壞？</Ph>都要跟原本一樣。手感數字不要改。</p>
<p><b>④ 怎麼檢查：</b>我會<Ph>怎麼檢查？</Ph></p>
<p>請只給我「完整的 updatePlayer 函式」，並寫出函式的名字，不要給整份程式。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill cfill" style="margin-top:0"><b>✏️ 填 5 格</b><span class="small">　先點框框，再點字</span><br>
    <span class="n">1</span>空中再跳幾次：建議 <b>1</b><br>
    <span class="n">2</span>怎樣算按一次（選對才變綠）<br>
    <span class="n">3</span>空中跳多大力：自選<br>
    <span class="n">4</span>不能壞的：
    <Bank words="平台|掉洞少愛心|左右走|兩關" />
    <span class="n">5</span>怎麼檢查？
    <Bank words="空中再按一次|空中按第三次|一直按住不放" />
  </div>
  <div class="card green" style="font-size:1.02rem">🔍 <code>Ctrl+F</code> <code>jumpsLeft</code>：找得到<br>再照第 32 頁玩一次</div>
</div>
</div>

<!--
⏱ 0 分鐘（挑戰站，自己做）。
填空答案：1 建議 1（2 就是三段跳，也可以）2「放開再按」（選「一直按住」會變橘色，因為一直按住會一下子用掉兩次跳）3 自選（「一半」比較像很多遊戲的做法）4「平台、掉洞少愛心、左右走、兩關」5「空中再按一次、空中按第三次、一直按住不放」。
只換 updatePlayer，跟 STEP 1、2 一樣的換法。
AI 若把變數寫在函式外面（let jumpsLeft = 1;）：只換函式的話這一行會不見，遊戲會出錯。回它「新的變數請放在 player 裡」。
-->

---

# 挑戰 B 目標：會動的平台

<Step label="挑戰 B" kind="目標" actor="me" />

<div class="cgoal" style="grid-template-columns:1fr 1.4fr">
  <div class="card" style="margin:0"><span class="tag">示意圖</span>
    <div class="mini" style="height:12rem"><i class="mp" style="left:20%;bottom:45%"></i><span style="left:30%;bottom:53%">🐸</span><em style="left:62%;bottom:46%;font-size:1.5rem">↔︎</em><span style="left:80%;bottom:4%">🕳️</span></div>
  </div>
  <div>
    <div class="card yellow"><b class="yellow">👀 會看到</b>：第 2 關有一個<b>左右來回走</b>的平台；站在上面，🐸 會<b>跟著一起走</b><br><b class="pink">🚫 不能發生</b>：站上去以後平台走了、🐸 留在空中；穿過平台</div>
    <div class="card orange"><b class="orange">🎨 設計想一想</b>：會動的平台放在<b>洞的上面</b>，玩家要等它過來才能跳 → 要<b>算時間</b>，這是新的挑戰。放在哪裡最好玩？</div>
    <div class="card green" style="margin-bottom:0"><b class="green">🔍 做完檢查</b>
      <ul class="check">
        <li>平台會左右來回走</li>
        <li>站上去，🐸 跟著平台走</li>
        <li>從平台上還能跳</li>
        <li>第 1 關、金幣、敵人都還可以</li>
      </ul>
    </div>
  </div>
</div>

<!--
⏱ 0 分鐘（挑戰站，自己做）。
要改三個地方：const levels（在第 2 關加一個會動的平台：有 left、right）、moveEnemies（讓平台也動，或另寫一個函式）、updatePlayer（站在會動的平台上，玩家跟著移動）。
所以 Prompt 請 AI 把每個要改的部分都完整給，一個一個換（Ctrl+F 每個名字確認只有 1 個）。
設計想一想：放在洞上面，玩家要等時機，這就是「挑戰」。
AI 常見錯誤：平台會動，但站上去的玩家沒有跟著走（會滑下去）；新增了函式但沒有在 gameLoop 裡叫它（平台不會動）：回它「平台沒有動」。
如果 AI 改了 gameLoop，也要換 gameLoop。
-->

---

# 挑戰 B：Prompt

<Step label="挑戰 B" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 挑戰 B：會動的平台">
<p>我在 JSFiddle 做「跳跳平台」遊戲（側面看），現在玩家會走、會跳、站得上平台、掉進洞會少一顆愛心，有 2 關和敵人。HTML 和 CSS 已經做好了，請只改 JavaScript。關卡資料在 const levels 裡（platforms 是平台清單，每個有 x、y、w、h）；moveEnemies() 每一刻移動敵人；updatePlayer() 讓玩家站上平台。</p>
<p><b>① 加什麼：</b>在第<Ph number>幾</Ph>關加一個會左右來回走的平台。</p>
<p><b>② 怎麼動：</b>平台每一刻走<Ph number>幾</Ph>步，放在<Ph pick="洞的上面|兩個平台中間|旗子前面" />。玩家站在上面時，要跟著平台一起移動。平台走到盡頭就轉頭。</p>
<p><b>③ 不能弄壞：</b><Ph>哪些不能壞？</Ph>都要跟原本一樣。手感數字不要改。</p>
<p><b>④ 怎麼檢查：</b>我會<Ph>怎麼檢查？</Ph></p>
<p>請給我每一個要改的部分的「完整」內容（完整的函式，或完整的 const levels = [ … ];），每個都寫出名字，沒改的不要給我。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill cfill" style="margin-top:0"><b>✏️ 填 5 格</b><span class="small">　先點框框，再點字</span><br>
    <span class="n">1</span>第幾關：建議 <b>2</b><br>
    <span class="n">2</span>每一刻幾步：建議 <b>1</b> 或 <b>2</b><br>
    <span class="n">3</span>放哪裡：自選<br>
    <span class="n">4</span>不能壞的：
    <Bank words="跳|站上平台|掉洞少愛心|敵人|金幣" />
    <span class="n">5</span>怎麼檢查？
    <Bank words="站上去看會不會跟著走|在平台上跳|去第 2 關" />
  </div>
  <div class="card" style="font-size:.98rem">AI 給了<b>好幾段</b>？一段一段換：<br><code>Ctrl+F</code> 名字 → 選起來 → 貼上</div>
</div>
</div>

<!--
⏱ 0 分鐘（挑戰站，自己做）。
填空答案：1 建議 2（第 1 關也可以）2 建議 1–2（太快站不住）3 自選（問他為什麼）4「跳、站上平台、掉洞少愛心、敵人、金幣」5「站上去看會不會跟著走、在平台上跳、去第 2 關」。
換的順序：先 const levels（選到最後的 ]; 為止），再各個函式。每換一個就 Run 看看有沒有壞掉（壞了 Ctrl+Z）。
程式整個不動了：多半是 const levels 少選或多選了一行。回到上一個版本編號再來一次。
-->

---

# 挑戰 C 目標：尖刺和踩敵人

<Step label="挑戰 C" kind="目標" actor="me" />

<div class="cgoal" style="grid-template-columns:1fr 1.4fr">
  <div class="card" style="margin:0"><span class="tag">示意圖</span>
    <div class="mini" style="height:12rem"><span style="left:14%;bottom:4%">🔺</span><span style="left:24%;bottom:4%">🔺</span><span style="left:60%;bottom:4%">👾</span><span style="left:60%;bottom:46%">🐸</span><em style="left:70%;bottom:30%;font-size:1.3rem">⬇️</em></div>
  </div>
  <div>
    <div class="card yellow"><b class="yellow">👀 會看到</b>：地板上有 <b>🔺 尖刺</b>，碰到少一顆 ❤️；從<b>上面</b>踩到 👾：敵人<b>消失</b>、🐸 彈起來；從<b>旁邊</b>碰到 👾 還是會痛<br><b class="pink">🚫 不能發生</b>：尖刺放在起點；尖刺擋住唯一的路，跳不過去</div>
    <div class="card orange"><b class="orange">🎨 設計想一想</b>：尖刺讓遊戲變難，踩敵人讓遊戲變簡單。兩個一起，會<b>剛剛好</b>嗎？尖刺要放在<b>跳得過去</b>的地方</div>
    <div class="card green" style="margin-bottom:0"><b class="green">🔍 做完檢查</b>
      <ul class="check">
        <li>碰到 🔺：少一顆 ❤️、回起點</li>
        <li>從上面踩 👾：敵人不見、🐸 彈起來</li>
        <li>從旁邊碰 👾：少一顆 ❤️</li>
        <li>兩關都過得去</li>
      </ul>
    </div>
  </div>
</div>

<!--
⏱ 0 分鐘（挑戰站，自己做）。最難的挑戰。
要改：const levels（每關加 spikes 清單）、loadLevel（把 spikes 拿出來，像 coins 一樣）、draw（畫 🔺）、checkThings（碰到尖刺 loseLife；碰到敵人時，如果玩家正在往下掉、腳在敵人上面，就把敵人拿掉、player.vy 變成往上）。
「從上面」的判斷跟第 15 頁站上平台很像：正在往下掉（vy 大於 0）、腳在敵人的上半部。
設計想一想：尖刺一定要跳得過去，請學生自己跳一次確認（AI 放的位置可能剛好在旗子下面或起點）。
AI 常見錯誤：踩到敵人也扣愛心（先檢查了碰到就 loseLife）；敵人拿掉了但畫面上還在（draw 用的是別的清單）。
-->

---

# 挑戰 C：Prompt

<Step label="挑戰 C" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 挑戰 C：尖刺和踩敵人">
<p>我在 JSFiddle 做「跳跳平台」遊戲（側面看），現在玩家會走、會跳、站得上平台、掉進洞和碰到敵人會少一顆愛心，有 2 關。HTML 和 CSS 已經做好了，請只改 JavaScript。關卡資料在 const levels 裡；loadLevel(n) 載入一關；draw() 畫畫面；checkThings() 每一刻檢查碰到什麼；player.vy 是往下的速度（大於 0 是往下掉）；touching(a, b)、loseLife() 已經有了。</p>
<p><b>① 加什麼：</b>地板上的尖刺<Ph>尖刺 emoji</Ph>，每一關放<Ph number>幾</Ph>個；還有從上面踩敵人。</p>
<p><b>② 怎麼動：</b>碰到尖刺就 loseLife()。尖刺要放在跳得過去的地方，不能放在起點和旗子旁邊。玩家<Ph pick="從上面往下掉|從旁邊走" answer="從上面往下掉" />碰到敵人時，敵人消失，玩家往上彈一下；其他方向碰到敵人，還是 loseLife()。</p>
<p><b>③ 不能弄壞：</b><Ph>哪些不能壞？</Ph>都要跟原本一樣。手感數字不要改。</p>
<p><b>④ 怎麼檢查：</b>我會<Ph>怎麼檢查？</Ph></p>
<p>請給我每一個要改的部分的「完整」內容（完整的函式，或完整的 const levels = [ … ];），每個都寫出名字，沒改的不要給我。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill cfill" style="margin-top:0"><b>✏️ 填 5 格</b><span class="small">　先點框框，再點字</span><br>
    <span class="n">1</span>尖刺：<Bank words="🔺|🌵|🔥|⚡" />
    <span class="n">2</span>每關幾個：建議 <b>2</b><br>
    <span class="n">3</span>踩敵人要怎樣碰到（選對才變綠）<br>
    <span class="n">4</span>不能壞的：
    <Bank words="跳|站上平台|掉洞少愛心|金幣|兩關" />
    <span class="n">5</span>怎麼檢查？
    <Bank words="故意碰尖刺|從上面踩敵人|從旁邊碰敵人" />
  </div>
  <div class="card" style="font-size:.98rem">要換 <b>4 個地方</b>：<code>const levels</code>、<code>loadLevel</code>、<code>draw</code>、<code>checkThings</code>（看 AI 給了哪些）</div>
</div>
</div>

<!--
⏱ 0 分鐘（挑戰站，自己做）。
填空答案：1 任一個 emoji 2 建議 1–3 3「從上面往下掉」（選「從旁邊走」會變橘色）4「跳、站上平台、掉洞少愛心、金幣、兩關」5「故意碰尖刺、從上面踩敵人、從旁邊碰敵人」。
一次要換四個地方：一個一個換，每換一個 Run 一次；全部換完再照第 36 頁檢查。
程式整個不動：多半是 const levels 沒選完整。回到上一個版本編號重來。
-->

---
hostOnly: true
---

# 下一堂預告

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.4rem;align-items:center">
<div class="card" style="margin:0">
  <span class="tag">示意圖</span>
  <div class="links">
    <div class="ln"><span class="tag neon">現在</span> <code>jsfiddle.net/k3x9ab2q/5</code><br><span class="small">看得到程式，像在工作室裡</span></div>
    <div class="big yellow center">⬇️</div>
    <div class="ln"><span class="tag green">下一堂</span> <code>你的暱稱.github.io/…</code><br><span class="small">一打開就是遊戲，誰都能玩</span></div>
  </div>
</div>
<div>
  <div class="big yellow">發布我的遊戲 🌐</div>
  <div style="font-size:1.2rem;line-height:1.7;margin-top:.4rem">
    🎮 從第 8–11 堂選<b>一個</b>你最喜歡的遊戲<br>
    🌐 放上 <b>GitHub Pages</b>，傳網址給家人玩<br>
    🤖 要學：請 AI <b>改程式的樣子</b>，不改遊戲
  </div>
</div>
</div>

<style>
.links { display: flex; flex-direction: column; gap: .3rem; margin-top: .3rem; }
.ln { background: #0a0f24; padding: .4rem .6rem; font-size: 1.05rem; }
</style>

<!--
⏱ 1 分鐘。老師頁（學生網站看不到）。
「下一堂要把一個遊戲放到網路上，變成一個誰都能打開的網址。從第 8 到 11 堂（翻牌、問答、迷宮、跳跳平台）選一個你最喜歡的。」
「網址是公開的，所以只用暱稱，不寫真名、學校。」
預告 AI 的新技巧：請 AI 把 JSFiddle 的三個窗格合成一個檔案，遊戲一點都不能變。
提醒：今天的作業要在 Classroom 繳交，timeLimit 測完記得改回 60。
-->
