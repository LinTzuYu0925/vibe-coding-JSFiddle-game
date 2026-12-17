---
theme: default
title: 躲避大作戰
info: |
  國小 Vibe Coding 遊戲課第 7 堂：新的遊戲類型「躲避／生存」。石頭隨機掉、撞到扣心、撐過 30 秒就贏。第一次真的用版本編號退回上一個版本，最後整理第 2–7 堂學到的東西。
colorSchema: dark
layout: default
transition: slide-left
mdc: true
aspectRatio: 16/9
fonts:
  provider: none
---

# 躲避大作戰

<div class="cols" style="grid-template-columns:3fr 2fr;align-items:center;margin-top:.4rem">
<div>
  <div class="tag green" style="font-size:.9rem">第 7 堂</div>
  <div class="big">今天做一個<span class="yellow">新遊戲</span>：<br>不用打敵人，<span class="pink">躲開</span>就好 🪨</div>
  <div class="row" style="justify-content:flex-start;gap:.5rem;margin-top:1.2rem">
    <span class="tag neon">🎲 隨機</span>
    <span class="tag pink">❤️ 撞到扣心</span>
    <span class="tag orange">⏱ 撐過 30 秒</span>
    <span class="tag green">↩️ 退回版本</span>
  </div>
  <p class="small" style="margin-top:1.2rem">國小 Vibe Coding 遊戲課 · JSFiddle ＋ AI</p>
</div>
<div class="center">
  <div class="shot fit" style="--h:22rem">
    <span class="label tag neon">真實畫面 · 今天做完的樣子</span>
    <img src="/img/real-play.png" alt="Dodge game: rocks falling, 2 hearts, 17 seconds left">
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。「前兩堂我們做足球和太空射擊，都要打到、踢進才會贏。今天的新遊戲不一樣：你只要躲開。」

【課前準備，第一次用這份投影片一定要看】
1. 建 4 個 fiddle：起始遊戲和救援 1–3，原始碼在 07-dodge-survival/starter/（dodge-0.html、rescue-1/2/3.html），
   做法寫在 NOTES.md。網址填進 07-dodge-survival/fiddles.json（只改這一個地方，投影片和備註的連結會自動更新）。
2. 第 15 頁的示範要用「壞掉的程式」：用 starter/broken.html 建第 5 個 fiddle（只給老師用），網址填進 fiddles.json 的 broken。
   課前先 Fork 起始遊戲，貼救援 1 的 JS → Save，準備好一個「STEP 1 做完」的 fiddle 給第 15 頁示範用。
3. 課前實測一次：打開舊的版本編號，再按 ☁️ Save，看網址變成幾號（NOTES.md「待確認」）。第 15–17 頁照實際畫面說。
4. Google Classroom 建立作業「第 7 堂：躲避大作戰」。
5. 第 2 頁要玩完成版（救援 3），課前先開好分頁。

網址：

起始遊戲 [[fiddle:starter]]

救援 1 [[fiddle:rescue1]]

救援 2 [[fiddle:rescue2]]

救援 3（完成版） [[fiddle:rescue3]]

壞掉的示範（只給老師） [[fiddle:broken]]
-->

---

# 新遊戲：撐得住嗎？

<Step label="暖身" actor="teacher" />

<div class="cols" style="grid-template-columns:1fr 1.3fr;margin-top:-.2rem;gap:1.4rem;align-items:center">
<div class="center">
  <div class="shot fit" style="--h:21rem">
    <span class="label tag neon">真實畫面 · 完成版</span>
    <img src="/img/real-play.png" alt="Dodge game">
  </div>
</div>
<div>
  <div class="q" style="font-size:1.6rem">🗣️ 老師在玩，大家幫忙喊：</div>
  <div class="row" style="justify-content:flex-start;gap:.8rem;margin-top:.6rem">
    <span class="card pink" style="margin:0;font-size:2rem">⬅️ 左邊！</span>
    <span class="card neon" style="margin:0;font-size:2rem">右邊！➡️</span>
  </div>
  <div class="card yellow" style="font-size:1.3rem;margin-top:1.2rem">❓ 怎樣算<b>贏</b>？怎樣算<b>輸</b>？</div>
</div>
</div>

<!--
⏱ 3 分鐘。老師投影完成版（救援 3）[[fiddle:rescue3]]。玩兩局：
・第一局：全班喊「左邊！右邊！」，老師照著躲，撐過 30 秒 → 勝利畫面。
・第二局：故意站著不動，被砸 3 次 → 失敗畫面。
問：「怎樣算贏？」（撐到時間變 0）「怎樣算輸？」（心沒了）「你有打到任何東西嗎？」（沒有，只是躲）
-->

---

# 三個遊戲，怎樣算贏？

<Step label="想一想" actor="all" />

<div class="three" style="margin-top:-.2rem">
  <div class="card"><div class="shot fit" style="--h:11rem"><span class="label tag neon">真實畫面</span><img src="/img/shooter-play.png" alt="Space Shooter"></div><div class="t">🚀 太空射擊</div><div>打到 <b class="yellow">20 分</b></div><div class="tag green">做到 ✔</div></div>
  <div class="card"><div class="shot fit" style="--h:11rem"><span class="label tag neon">真實畫面</span><img src="/img/soccer-play.png" alt="SUPER STRIKER"></div><div class="t">⚽ 足球射門</div><div>60 秒踢進 <b class="yellow">5 球</b></div><div class="tag green">做到 ✔</div></div>
  <div class="card pink"><div class="shot fit" style="--h:11rem"><span class="label tag neon">真實畫面</span><img src="/img/real-play.png" alt="Dodge"></div><div class="t">🪨 躲避大作戰</div><div>活過 <b class="yellow">30 秒</b></div><div class="tag pink">撐住 🛡️</div></div>
</div>

<div class="card yellow center" style="font-size:1.25rem;margin-top:.6rem">贏，可以是<b>做到</b>一件事，也可以是<b>撐住</b>不倒下</div>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; }
.three .card { margin: 0; text-align: center; font-size: 1.1rem; font-weight: 900; }
.three .shot { margin: .5rem auto .3rem; }
.three .t { font-size: 1.3rem; }
.three .tag { margin-top: .3rem; font-size: .8rem; }
</style>

<!--
⏱ 3 分鐘。全班一起。一張一張問：「太空射擊怎樣算贏？」「足球呢？」「今天的躲避呢？」
前兩個是「做到」一件事（打到幾分、踢進幾球）；躲避是「撐住」（活過 30 秒）。
問：「你們還玩過哪些『撐住就贏』的遊戲？」（跑酷、生存遊戲……）
遊戲設計四個字（目標、規則、挑戰、回饋）第 8 堂才正式教；今天只說「怎樣算贏」。
-->

---

# 今天的路線圖

<div class="card orange" style="margin-top:.1rem;font-size:1.15rem">🤖 <b>今天跟 AI 學：</b>AI 把遊戲弄壞了？<b class="yellow">退回上一個版本編號</b>，再換個說法問 AI</div>

<div class="flow road" style="margin-top:.8rem">
  <div class="card"><div class="tag neon">起始遊戲</div><img src="/img/real-starter-play.png" alt=""><div>能移動<br>石頭不會掉</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 1</div><div class="ico">🎲🪨</div><div>石頭亂掉</div><div class="pf">✏️ 填 2 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 2</div><div class="ico">💥❤️</div><div>撞到少一顆心</div><div class="pf">✏️ 填 2 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 3</div><div class="ico">⏱🏆</div><div>撐過 30 秒</div><div class="pf">✏️ 填 2 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card green"><div class="tag green">我的版本</div><div class="ico">⭐</div><div>選一個加</div><div class="pf">✏️ 填 2 格</div></div>
</div>
<div class="small" style="margin-top:.5rem">最後：🗺️ 第 2–7 堂，我們學會了什麼？</div>

<style>
.road .card { padding: .35rem; font-size: 1rem; font-weight: 900; }
.road img { height: 5.6rem; width: auto; margin: .2rem auto; display: block; border: 2px solid #fff; }
.road .ico { font-size: 2.4rem; line-height: 5.6rem; white-space: nowrap; }
.road .pf { margin-top: .25rem; background: var(--pink); color: #000; font-size: .95rem; }
</style>

<!--
⏱ 2 分鐘。先念橘色那一行：「AI 有時候會把遊戲弄壞。今天學一個超好用的方法：退回上一個版本。你 Save 過的每一個版本都還在。」
從左到右指一遍：STEP 1 石頭亂掉 → STEP 2 撞到扣心（今天最難的一步，也會練習退回）→ STEP 3 撐過 30 秒就贏 → 我的版本 → 最後整理這六堂課。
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
    <li>按 <b>Run</b> → <b>開始</b> → 按 ⬅️ ➡️：<br>會動，可是<b class="pink">石頭不會掉</b></li>
  </ol>
  <div class="warn" style="font-size:1.02rem">⚠️ 遊戲編號跟起始遊戲<b>一樣</b>？→ 還沒 Fork</div>
</div>
<div class="shot">
  <span class="label tag neon" style="left:.6rem;right:auto">真實畫面 · JSFiddle（第 2 堂的太空射擊）</span>
  <img src="/img/fiddle-original.png" alt="JSFiddle editor with the Fork and Save buttons at the top">
  <div class="hl" style="left:57.4%;top:1.4%;width:5.2%;height:6%"></div>
  <div class="hl-note" style="left:52%;top:9.5%">👆 Fork</div>
  <div class="hl" style="left:53.7%;top:1.4%;width:3.7%;height:6%;border-color:var(--neon);box-shadow:0 0 14px var(--neon);animation:none"></div>
  <div class="hl-note" style="left:38%;top:9.5%;background:var(--neon)">☁️ Save</div>
</div>
</div>

<!--
起始遊戲 [[fiddle:starter]]

⏱ 3 分鐘（登入時間不算在這裡）。全班一起，老師投影同步操作。
「今天是新遊戲。開始畫面、玩家、石頭、愛心、時間都畫好了，可是石頭不會掉、時間不會走。」
按方向鍵前要先點一下遊戲畫面（結果窗格），不然按鍵會打到程式窗格裡。
截圖上的「运行」是 JSFiddle 跟著瀏覽器語言顯示的（zh-ok），學生畫面可能是 Run 或「執行」。
-->

---

# STEP 1 目標：石頭從天上亂掉

<Step n="1" kind="目標" actor="all" />

<div style="display:flex;align-items:center;justify-content:center;gap:1.2rem;margin-top:-.3rem">
  <div class="shot fit" style="--h:12.5rem"><span class="label tag pink">現在 ❌</span><img src="/img/real-starter-play.png" alt="Rocks in a row at the top"></div>
  <div class="big yellow">➜</div>
  <div class="shot fit" style="--h:12.5rem"><span class="label tag green">STEP 1 ✅</span><img src="/img/real-step1.png" alt="Rocks falling from different places"></div>
</div>

<div class="row" style="margin-top:.7rem;gap:.7rem;align-items:stretch;font-size:1.05rem">
  <div class="card green" style="flex:1;margin:0"><b>✅ 你會看到</b><br>按開始，石頭從上面往下掉，每顆掉的位置都不一樣；掉到底，從上面再掉一次</div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>每次都掉在同一個地方；還沒按開始就在掉</div>
  <div class="card" style="flex:1;margin:0"><b>⏭️ 之後再做</b><br>撞到會怎樣（STEP 2）</div>
</div>
<div class="small" style="margin-top:.3rem">兩張都是<b>真實畫面</b></div>

<!--
⏱ 2 分鐘。指左邊：「現在三顆石頭排在上面，不會動。」指右邊：「做完 STEP 1，石頭會掉下來，而且每顆掉的地方都不一樣。」
「每次都不一樣」要怎麼做到？下一頁玩一個小遊戲。
-->

---

# 新點子：隨機，每次都不一樣

<Step label="小遊戲" actor="all" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <Dice />
  <div class="small" style="margin-top:.4rem">示意圖 · 擲到幾，石頭就從第幾格掉下來</div>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.15rem">🎲 電腦也會<b>擲骰子</b>：<br>每顆石頭擲一次，決定從哪裡掉</div>
  <div class="card" style="font-size:1.1rem">這叫<b>隨機 Random</b>：<br>每一次都不一樣，連寫程式的人都猜不到</div>
  <div class="card pink" style="font-size:1.1rem">🤔 如果<b>不</b>隨機，<br>每次都掉在同一個地方，會怎樣？</div>
</div>
</div>

<!--
⏱ 3 分鐘。全班小遊戲。老師按「🎲 擲骰子」，先請全班猜「會擲到幾？」，再看結果：石頭出現在那一格（最新的那顆最亮）。
擲 4–5 次，問：「石頭掉在同一個地方嗎？」（沒有）「你猜得到下一顆嗎？」（猜不到）
最後問粉紅卡：「如果不隨機會怎樣？」（玩兩次就背起來，站在安全的地方就好，很無聊）
程式裡的寫法（Math.random）不用教；AI 會寫。等一下用 Ctrl+F 搜尋 random，找得到就表示 AI 用了隨機。
-->

---

# STEP 1 步驟

<Step n="1" kind="步驟" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li><b class="pink">✏️ 填兩格</b>：下一頁的粉紅框，幾顆石頭、多快</li>
    <li><b>複製程式</b>：點 JSFiddle 的 JavaScript 窗格 → <code>Ctrl+A</code> → <code>Ctrl+C</code></li>
    <li><b>貼上程式</b>：最後一個框點一下 → <code>Ctrl+V</code></li>
    <li><b>貼給 AI</b>：按「📋 複製」→ AI 對話框 <code>Ctrl+V</code> → 送出</li>
    <li><b>整段換掉</b>：AI 程式框的「複製」→ JavaScript 窗格 <code>Ctrl+A</code> → <code>Ctrl+V</code></li>
    <li><b class="yellow">先玩，再存</b>：按 <b>Run</b> 玩一玩，檢查都過了，才按 <b>☁️ Save</b></li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:.3rem;font-size:1.05rem"><b>🖱️ 不會用快捷鍵？</b><br>在窗格裡按<b>滑鼠右鍵</b>：<br>全選 → 複製 → 貼上</div>
  <div class="card pink" style="font-size:1.05rem"><b>為什麼要貼程式？</b><br>AI 看不到你的 JSFiddle。<br>不給它程式，它不知道要改哪裡。</div>
</div>
</div>

<!--
⏱ 2 分鐘。全班一起，老師投影示範。上幾堂做過，快速帶過。
第 2 步最常錯：沒有先點進 JavaScript 窗格，Ctrl+A 會選到整個網頁。
今天的遊戲很短（130 行），AI 給完整的程式比較不會出問題。
-->

---

# STEP 1 Prompt

<Step n="1" kind="Prompt" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 1：石頭從天上亂掉">
<p>我在 JSFiddle 做一個躲避遊戲（躲避大作戰）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>石頭從天上掉下來。</p>
<p><b>② 怎麼動：</b>按開始後，同時有 <Ph number>幾</Ph> 顆石頭（程式裡的 rocks）從上面隨機的位置往下掉，速度<Ph pick="慢|中|快" answer="中" />。石頭掉到底，就從上面另一個隨機的位置再掉一次。</p>
<p><b>③ 不能弄壞：</b>開始畫面、左右移動都要跟原本一樣。還沒按開始，石頭不能動。</p>
<p><b>④ 怎麼檢查：</b>我會看 10 秒，看石頭是不是每次掉在不同的地方。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 2 格＋貼程式</b><br>
    <span class="n">1</span>幾顆石頭？建議 <b>3</b>（太多會很難）<br>
    <span class="n">2</span>多快？第一次先選<b>中</b><br>
    <span class="small">最後一格：<code>Ctrl+V</code> 貼上你的程式</span>
  </div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li>點 JS 窗格 → <code>Ctrl+F</code> 搜尋 <code>random</code>：找得到 🎲</li>
      <li>搜尋 <code>function updatePlayer</code>：<b>還在</b>（左右移動沒被刪掉）</li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 6 分鐘。老師先完整做一次，學生跟著做。
填空答案：第 1 格 3（2–5 都可以）；第 2 格「中」（第一次先選中，玩過再決定要不要改；選慢或快會變橘色，提醒他先選中）。
起始遊戲 JavaScript 第 23–27 行就是 rocks（三顆石頭，現在不會動）。
AI 常見錯誤：
・石頭一打開就在掉（沒等開始）→ 回報句：「我還沒按開始，石頭就在掉了；我希望按開始才掉。」
・石頭掉一次就不見了 → 「石頭掉到底就不見了，我希望它從上面再掉一次。」
・三顆一起掉、排成一排 → 「三顆石頭排成一排一起掉，我希望每顆的位置和高度都不一樣。」
救援 1 的寫法給老師參考：const rockSpeed = 4;，resetRock(rock) 用 Math.random() 決定 x 和一點點高度，updateRocks() 往下移、掉到底就 resetRock。
-->

---

# STEP 1 檢查

<Step n="1" kind="檢查" actor="all" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.12rem">
  <li>按 <b>Run</b>，還沒按開始：石頭<b>不動</b></li>
  <li>按「開始」：石頭往下掉 🪨</li>
  <li>每顆掉的位置都<b>不一樣</b></li>
  <li>掉到底：從上面<b>再掉一次</b></li>
  <li>⬅️ ➡️ 還能移動</li>
</ul>
<div class="card green" style="font-size:1.08rem;margin-top:.5rem">🎉 都打勾 → 按 <b>☁️ Save</b> → STEP 1 完成！</div>
<div class="small">😵 卡住 10 分鐘？Fork 救援 1：<Fiddle k="rescue1" /></div>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.05rem">🤔 石頭撞到你，會怎樣？<br>現在：<b>什麼事都沒有</b>（下一步要做）</div>
  <div class="card" style="font-size:1rem">太快、太慢？先存起來，<br>我的版本以後還能改</div>
</div>
</div>

<!--
⏱ 3 分鐘。請學生一項一項打勾。全部打勾才按 ☁️ Save。
提醒：Save 完看一下網址最後的數字（版本編號），等一下 STEP 2 會用到。
救援 1 網址在左下角。
-->

---

# STEP 2 目標：撞到少一顆心

<Step n="2" kind="目標" actor="me" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem;gap:1.2rem;align-items:center">
<div>
  <div class="card" style="margin-top:0"><span class="tag">示意圖</span>
    <div class="hitflow">
      <span>🪨💥🙂</span><span class="arrow-r">➜</span><span>❤️❤️❤️ → ❤️❤️</span>
    </div>
    <div class="hitflow">
      <span>❤️ 0</span><span class="arrow-r">➜</span><span class="c-lose">💀 失敗畫面</span>
    </div>
  </div>
  <div class="row" style="margin-top:.6rem;gap:.6rem;align-items:stretch;font-size:1.05rem">
    <div class="card green" style="flex:1;margin:0"><b>✅ 你會看到</b><br>撞到一次，少<b>一顆</b>心；沒有心 → 失敗畫面，石頭停住</div>
    <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>一顆石頭扣好幾顆心（一撞就扣光）</div>
  </div>
</div>
<div class="center"><div class="shot fit" style="--h:17rem"><span class="label tag pink">真實畫面 · 失敗畫面</span><img src="/img/real-lose.png" alt="Lose screen"></div></div>
</div>

<style>
.hitflow { display: flex; align-items: center; gap: .6rem; font-size: 1.6rem; font-weight: 900; margin-top: .4rem; }
</style>

<!--
⏱ 2 分鐘。從這一步開始「你自己做」。
問：「石頭碰到你的時候，它跟你重疊了很多格畫面。如果每一格都扣一次心，會怎樣？」（一撞就扣光）這就是粉紅卡。
碰撞（第 6 堂的子彈打外星人）上次學過：兩個東西重疊了，就是「撞到」。
-->

---

# STEP 2 步驟

<Step n="2" kind="步驟" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li>先確認 STEP 1 能玩、<b>已經 ☁️ Save</b></li>
    <li><b class="pink">✏️ 填兩格</b>：幾顆心、撞到之後怎樣</li>
    <li><b>複製程式</b> → 貼進最後一格（一定是<b>最新</b>的）</li>
    <li>📋 複製 → 貼給 AI → 送出</li>
    <li>整段換掉 → <b>Run</b></li>
    <li><b class="yellow">先玩，再存</b>：故意站著被撞</li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:.3rem;font-size:1.15rem;line-height:1.7">📌 看一下網址：<br><code>jsfiddle.net/遊戲編號/<b class="pink">?</b></code><br>我的版本編號是：<b class="pink">＿＿</b></div>
  <div class="small">記在腦袋就好。這是「STEP 1 做好、會動」的版本，等一下可能用得到。</div>
</div>
</div>

<!--
⏱ 2 分鐘。學生自己做；老師巡堂。
右邊黃卡很重要：請每個人看一下網址最後的數字，說出來（例如「我是 3」）。等一下 AI 如果把遊戲弄壞，就退回這個版本。
不用寫在紙上或記事本（下次換電腦就沒了），版本都存在 JSFiddle 裡。
-->

---

# STEP 2 Prompt

<Step n="2" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 2：撞到少一顆心">
<p>我在 JSFiddle 做一個躲避遊戲（躲避大作戰）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>石頭撞到玩家會扣心。</p>
<p><b>② 怎麼動：</b>一開始有 <Ph number>幾</Ph> 顆心，數字顯示在 id 是 hearts 的地方。石頭碰到玩家就扣 1 顆心，而且<Ph pick="那顆石頭馬上回到上面|玩家閃一下，1 秒內不會再被扣" />，一次撞擊只能扣 1 顆心。心變成 0，就顯示失敗畫面（id 是 loseScreen），石頭停住。</p>
<p><b>③ 不能弄壞：</b>開始畫面、石頭隨機掉、左右移動都要跟原本一樣。</p>
<p><b>④ 怎麼檢查：</b>我會故意站著不動，被撞三次。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 2 格＋貼程式</b><br>
    <span class="n">1</span>幾顆心？建議 <b>3</b><br>
    <span class="n">2</span>撞到以後怎樣？兩個都可以，選你喜歡的<br>
    <span class="small">最後一格：貼上<b>最新</b>的程式（有 STEP 1 的）</span>
  </div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li><code>Ctrl+F</code> 搜尋 <code>loseScreen</code>：找得到</li>
      <li>搜尋 <code>random</code>：STEP 1 的隨機<b>還在</b></li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 6 分鐘。學生自己做，老師巡堂。這是今天最難的一步。
填空答案：第 1 格 3（1–5 都可以；如果填 5，AI 會把畫面上的 3 改成 5）；第 2 格兩個都對：「回到上面」是救援 2 的做法，最簡單；「閃一下」比較像真的遊戲，AI 比較容易寫錯。
AI 常見錯誤：
・一撞就扣光（每一格畫面都扣）→ 第 14 頁症狀表。
・撞到沒反應：AI 寫了碰撞，可是忘了呼叫它。
・輸了石頭還在掉。
・左右移動不見了（AI 改壞了別的地方）→ 第 15–17 頁就是在教這個：退回上一個版本。
救援 2 的寫法給老師參考：let hearts = 3;，isHit(rock) 判斷重疊，updateRocks 裡撞到就 hearts--、resetRock(rock)，hearts <= 0 → loseGame()（running = false、顯示 loseScreen）。
-->

---

# STEP 2 檢查

<Step n="2" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.15fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.1rem">
  <li>被撞一次：❤️ 只少<b>一顆</b></li>
  <li>被撞到 0 顆：<b class="c-lose">失敗畫面</b>出現</li>
  <li>輸了以後：石頭<b>停住</b></li>
  <li>石頭還是隨機掉、還能左右移動</li>
</ul>
<div class="card green" style="font-size:1.05rem;margin-top:.4rem">🎉 都打勾 → <b>☁️ Save</b> → STEP 2 完成！</div>
<div class="small">😵 卡住 10 分鐘？Fork 救援 2：<Fiddle k="rescue2" /></div>
</div>
<div>
  <table class="sym" style="font-size:.95rem;margin-top:0"><tbody>
    <tr><th>🔍 你看到</th><th>💬 這樣告訴 AI</th></tr>
    <tr><td>一撞就扣光</td><td>「我被撞一次，3 顆心全沒了。我希望一次只扣 1 顆。」</td></tr>
    <tr><td>撞到沒反應</td><td>「石頭碰到我，心沒有少。我希望碰到就扣 1 顆。」</td></tr>
    <tr><td>輸了石頭還在掉</td><td>「失敗畫面出來了，石頭還在掉。我希望石頭停住。」</td></tr>
    <tr><td>不能左右移動了</td><td>👉 下一頁：<b>退回上一個版本</b></td></tr>
  </tbody></table>
</div>
</div>

<!--
⏱ 3 分鐘。學生自己檢查。全部打勾才 Save。
右邊是 STEP 2 的症狀表，回報句（第 5 堂）：我做了什麼＋看到什麼＋我期待什麼。每次都貼最新的程式。
最後一行：AI 把原本會動的東西改壞了。這種時候不要一直叫 AI 修，先退回去（下一頁）。
救援 2 網址在左下角。
-->

---

# AI 把遊戲弄壞了！

<Step label="退回版本" actor="teacher" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <div class="card pink" style="margin-top:0;font-size:1.1rem"><b>😱 老師貼了 AI 的答案，按 Save</b><br>玩家<b>不能左右移動</b>了！</div>
  <div class="urlbar"><span class="lock">🔒</span>jsfiddle.net/<b class="gi">k3x9ab2q</b>/<b class="vi">5</b></div>
  <div class="center big yellow" style="margin:.2rem 0">⬇ 把 5 改成 4，按 <code>Enter</code></div>
  <div class="urlbar"><span class="lock">🔒</span>jsfiddle.net/<b class="gi">k3x9ab2q</b>/<b class="vi">4</b></div>
  <div class="card green" style="font-size:1.1rem"><b>🎉 會動的遊戲回來了！</b><br>這是上一次 Save 的版本</div>
  <div class="small">示意圖 · 網址列（遊戲編號、版本編號是範例）</div>
</div>
<div>
  <div class="card" style="margin-top:0;font-size:1.05rem"><span class="neon">■</span> <b>遊戲編號</b>：哪一個遊戲（不要改）<br><span class="pink">■</span> <b>版本編號</b>：第幾次 Save（改這個）</div>
  <div class="card yellow" style="font-size:1.15rem">💾 每次 ☁️ Save 都是一個新的版本編號。<br><b>舊的版本都還在</b>，不會不見。</div>
  <div class="card" style="font-size:1.05rem">AI 弄壞了 → 不要一直叫它修 → <b>先退回會動的版本</b></div>
</div>
</div>

<style>
.urlbar { font-family: ui-monospace, Consolas, monospace; font-size: 1.5rem; background: #fff; color: #333; border-radius: 2rem; padding: .3rem 1rem; box-shadow: 4px 4px 0 #000; }
.urlbar .lock { margin-right: .4rem; font-size: 1rem; }
.urlbar .gi { color: #0a7fa0; background: #5ef2ff44; padding: 0 .2rem; }
.urlbar .vi { color: #c2185b; background: #ff5ea844; padding: 0 .3rem; font-size: 1.9rem; }
</style>

<!--
⏱ 4 分鐘。老師示範，不靠現場 AI：
1. 打開課前準備好的「STEP 1 做完」的 fiddle（看網址的版本編號，例如 4）。
2. 打開壞掉的示範 [[fiddle:broken]]，點 JS 窗格 → Ctrl+A → Ctrl+C。回到自己的 fiddle，JS 窗格 Ctrl+A → Ctrl+V。說：「假裝這是 AI 給我的答案。」
3. Run → 按開始 → 按方向鍵：玩家不動了！石頭還在掉。按 ☁️ Save：網址的版本編號變大（例如 5）。
4. 「完了，存了壞掉的！怎麼辦？」點網址列，把最後的數字改小 1（5 → 4），按 Enter。
5. Run → 會動的遊戲回來了。
壞掉的程式只少了一行：gameLoop 裡的 updatePlayer();（救援 1 第 132 行），不用跟學生說是哪一行，重點是「退回」。
JSFiddle 在你有沒存的修改時，換網址會問「確定要離開嗎？」→ 按「離開」。
-->

---

# 退回上一個版本：你也試一次

<Step label="退回版本" actor="all" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li>看網址，你的<b class="pink">版本編號</b>是幾？（例如 <code>6</code>）</li>
    <li>點網址列，把它改成<b>小 1</b>（<code>6</code> → <code>5</code>），按 <code>Enter</code></li>
    <li>按 <b>Run</b>：這是你<b>上一次 Save</b> 的遊戲</li>
    <li>再把數字改回<b>最大的</b>（<code>5</code> → <code>6</code>），按 <code>Enter</code>：回到最新的</li>
  </ol>
  <div class="card green" style="font-size:1.1rem">✅ 兩個版本都看得到 = 你會退回了！</div>
</div>
<div>
  <div class="urlbar"><span class="lock">🔒</span>jsfiddle.net/<b class="gi">你的遊戲編號</b>/<b class="vi">6</b></div>
  <div class="center" style="font-size:1.4rem;font-weight:900;margin:.4rem 0">⬇ 改小 1 ⬆ 改回來</div>
  <div class="urlbar"><span class="lock">🔒</span>jsfiddle.net/<b class="gi">你的遊戲編號</b>/<b class="vi">5</b></div>
  <div class="small" style="margin-top:.4rem">示意圖</div>
  <div class="warn" style="font-size:1rem;margin-top:.6rem">⚠️ 只改<b>最後</b>的數字。中間的遊戲編號改了，就變成別人的遊戲</div>
</div>
</div>

<style>
.urlbar { font-family: ui-monospace, Consolas, monospace; font-size: 1.3rem; background: #fff; color: #333; border-radius: 2rem; padding: .3rem 1rem; box-shadow: 4px 4px 0 #000; }
.urlbar .lock { margin-right: .4rem; font-size: 1rem; }
.urlbar .gi { color: #0a7fa0; background: #5ef2ff44; padding: 0 .2rem; }
.urlbar .vi { color: #c2185b; background: #ff5ea844; padding: 0 .3rem; font-size: 1.6rem; }
</style>

<!--
⏱ 4 分鐘。全班一起，每個人都在自己的 fiddle 上做一次（還沒做完 STEP 2 也可以練）。
老師巡堂：請每個人說「我從幾號退到幾號」。
常見問題：
・改了數字沒反應 → 要按 Enter。
・跳出「確定要離開嗎？」→ 有沒存的修改。先想一想：要不要先 Save？練習時按「離開」也沒關係。
・版本編號是 0 或 1：只有一個版本，沒有更舊的可以退（Fork 完的第一次 Save）。
・不小心改到遊戲編號 → 打開的是別人的遊戲或 404，按瀏覽器的「上一頁」回來。
-->

---

# 退回之後：換個說法

<Step label="退回版本" actor="all" />

<div class="flow" style="margin-top:.2rem">
  <div class="card pink"><div class="ico">😱</div>AI 弄壞了</div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="ico">↩️</div>退回<br>會動的版本</div>
  <div class="arrow-r">➜</div>
  <div class="card"><div class="ico">💬</div>回報句<br>或說得更清楚</div>
  <div class="arrow-r">➜</div>
  <div class="card green"><div class="ico">🎮</div>玩過<br>才 Save</div>
</div>

<div class="cols" style="grid-template-columns:1fr 1.6fr;margin-top:.8rem;gap:1rem">
  <div class="card pink" style="margin:0;font-size:1.15rem">❌ 「再改一次。」<br><span class="small">AI 不知道哪裡壞了</span></div>
  <div class="card green" style="margin:0;font-size:1.1rem">✅ 「你上次給的程式，玩家不能左右移動了。請保留左右移動，只加上撞到扣心。」<br><span class="small">我做了什麼＋看到什麼＋我期待什麼</span></div>
</div>

<div class="card yellow center" style="font-size:1.1rem;margin-top:.6rem">退回以後，貼給 AI 的是<b>退回的那一份</b>程式（會動的那一份）</div>

<style>
.flow .ico { font-size: 2.4rem; }
.flow .card { font-weight: 900; font-size: 1.1rem; }
</style>

<!--
⏱ 2 分鐘。全班一起。「退回之後，不是放棄，是從會動的地方再試一次。」
指 ✅ 那句：告訴 AI 上次哪裡壞了，AI 就會小心那個地方。
黃卡很重要：退回以後，JS 窗格裡是舊的、會動的程式，Ctrl+A、Ctrl+C 複製這一份給 AI。不要貼壞掉的那一份。
退回後按 Save 會存成新的版本編號（課前請實測，見 NOTES.md）。
-->

---

# STEP 3 目標：撐過 30 秒就贏

<Step n="3" kind="目標" actor="me" />

<div style="display:flex;align-items:center;justify-content:center;gap:1.4rem;margin-top:-.3rem">
  <div class="center"><div class="shot fit" style="--h:12rem"><span class="label tag neon">⏱ 30 → 0</span><img src="/img/real-play.png" alt="Playing, timer 17"></div><div style="font-weight:900;margin-top:.4rem">時間一秒一秒變少</div></div>
  <div class="big yellow">➜</div>
  <div class="center"><div class="shot fit" style="--h:12rem"><span class="label tag orange">勝利 🏆</span><img src="/img/real-win.png" alt="Win screen"></div><div class="c-win" style="font-weight:900;margin-top:.4rem">到 0 → 勝利畫面</div></div>
</div>

<div class="stages" style="margin-top:.7rem;font-size:1.05rem">
  <div class="s1">開始 ✓</div><div class="s2">遊玩 ✓</div><div class="s3">勝利 ← STEP 3</div><div class="s4">失敗 ✓</div><div class="s5">重玩 ← STEP 3</div>
</div>
<div class="card green" style="font-size:1.05rem;margin-top:.6rem"><b>✅ 你會看到</b>：⏱ 從 30 倒數到 0 → 勝利畫面，石頭停住；按「再玩一次」：心、時間、石頭<b>全部重來</b></div>
<div class="small">兩張都是<b>真實畫面</b>（完成版）</div>

<!--
⏱ 2 分鐘。指五格：「現在開始、遊玩、失敗都有了，還少勝利和重玩。STEP 3 一次補兩格。」
計時器第 6 堂學過（每 10 秒一波），今天是每 1 秒，時間少 1。
-->

---

# STEP 3 Prompt

<Step n="3" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 3：撐過時間就贏">
<p>我在 JSFiddle 做一個躲避遊戲（躲避大作戰）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>倒數計時和勝利。</p>
<p><b>② 怎麼動：</b>按開始後，時間從 <Ph number>幾</Ph> 秒開始倒數，顯示在 id 是 timer 的地方，每秒少 1。到 0 就贏：顯示勝利畫面（id 是 winScreen），石頭停住。石頭<Ph pick="一直一樣快|每 10 秒變快一點" />。兩個畫面上的「再玩一次」按鈕（class 是 againButton）：心、時間、石頭、玩家位置全部重來，畫面藏起來。</p>
<p><b>③ 不能弄壞：</b>開始畫面、石頭隨機掉、撞到扣心、失敗畫面都要跟原本一樣。</p>
<p><b>④ 怎麼檢查：</b>我會撐到時間到一次，再故意被撞輸一次，每次都按「再玩一次」。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 2 格＋貼程式</b><br>
    <span class="n">1</span>撐幾秒就贏？看第 18 頁的目標<br>
    <span class="n">2</span>石頭會不會變快？兩個都可以<br>
    <span class="small">「每 10 秒變快」：第 6 堂學過！</span>
  </div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li><code>Ctrl+F</code> 搜尋 <code>winScreen</code>：找得到</li>
      <li>搜尋 <code>loseScreen</code>、<code>random</code>：前面的<b>都還在</b></li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 6 分鐘。學生自己做，老師巡堂。
填空答案：第 1 格 30（20–60 都可以）；第 2 格兩個都對：「一直一樣快」比較簡單；「每 10 秒變快」用到第 6 堂的計時器，比較好玩也比較難。
AI 常見錯誤：
・時間跑太快（每一格畫面都減 1）→ 「時間一下子就到 0 了，我希望每 1 秒少 1。」
・再玩一次後時間沒回到 30、或兩個計時器一起跑（時間每秒少 2）→ 用回報句說。
・贏了石頭還在掉。
越改越壞：退回上一個版本（第 15–17 頁）。
救援 3 的寫法給老師參考：const gameTime = 30;，setInterval 每 1000 毫秒 timeLeft--、到 0 winGame()，startGame() 給開始和兩個 againButton 共用。
-->

---

# STEP 3 檢查：完整遊戲五格

<Step n="3" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.1rem">
  <li><b class="c-start">開始</b>：不按開始，什麼都不動</li>
  <li><b class="c-play">遊玩</b>：石頭隨機掉、撞到扣心、時間倒數</li>
  <li><b class="c-win">勝利</b>：時間到 0 → 橘色勝利畫面，石頭停住</li>
  <li><b class="c-lose">失敗</b>：心沒了 → 紅色失敗畫面</li>
  <li><b>重玩</b>：「再玩一次」→ 心、時間全部重來</li>
</ul>
<div class="card green" style="font-size:1.05rem;margin-top:.4rem">🎉 五格都打勾 → <b>☁️ Save</b> → 完整遊戲！</div>
<div class="small">😵 卡住 10 分鐘？Fork 救援 3（完成版）：<Fiddle k="rescue3" /></div>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.02rem"><b>🧪 30 秒等太久？</b><br>
    ① <code>Ctrl+F</code> 搜尋 <code>= 30</code>（找到幾個就改幾個）<br>
    ② 把 <code>30</code> 改成 <code>5</code> → Run：5 秒就贏<br>
    ③ 測完<b class="pink">改回 30</b>，再 ☁️ Save
  </div>
  <div class="card orange bug"><b>🪲 越改越壞？</b><br>打開上一個版本編號，換個說法再問</div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己檢查五格，全部打勾才 Save。
測試小技巧：要贏得撐 30 秒，可以先改成 5 秒。AI 可能在兩個地方寫 30（一開始、再玩一次），搜尋「= 30」時右邊會顯示「1/2」，按 Enter 跳下一個，都要改。測完一定改回 30。
救援 3 是完成版。
-->

---

# 我的版本：選一個

<Step label="我的版本" actor="me" />

<div class="menu" style="margin-top:-.1rem">
  <div class="card neon"><div class="ico">🛸</div><b>換成我的太空船</b><br>玩家不用 🙂，用你在第 3 堂上傳的圖</div>
  <div class="card yellow"><div class="ico">🔊</div><b>撞到有聲音</b><br>被石頭砸到「咚」一聲（第 5 堂的聲音）</div>
  <div class="card green"><div class="ico">⭐</div><b>補一顆心</b><br>有時候掉下星星，接到多一顆心</div>
  <div class="card pink"><div class="ico">🪨</div><b>大石頭</b><br>偶爾掉一顆大石頭，撞到扣更多心</div>
</div>

<div class="row" style="margin-top:.8rem;gap:.8rem;align-items:stretch">
  <div class="card pink" style="flex:1;margin:0;font-size:1.05rem">☝️ 只選<b>一個</b>，做完、玩過、存好，再選下一個</div>
  <div class="card yellow" style="flex:1;margin:0;font-size:1.05rem">↩️ 壞了？打開<b>上一個版本編號</b>，換個說法再試</div>
</div>

<style>
.menu { display: grid; grid-template-columns: repeat(4, 1fr); gap: .6rem; }
.menu .card { margin: 0; font-size: 1.05rem; line-height: 1.5; }
.menu .ico { font-size: 2.6rem; text-align: center; }
</style>

<!--
⏱ 2 分鐘。做完 STEP 3（或用救援 3）的同學才做。
換成我的太空船、撞到有聲音：要到自己的 GitHub 倉庫複製網址（圖片：在圖上右鍵「複製圖片網址」；聲音：View raw 右鍵「複製連結網址」）。東西在雲端，換電腦也找得到。
問：「哪一個讓遊戲變簡單？」（補一顆心）「哪一個變難？」（大石頭）
最容易成功：補一顆心、大石頭（不用找網址）。
-->

---

# 我的版本 Prompt

<Step label="我的版本" kind="Prompt" actor="me" />

<Choose labels="🛸 我的太空船|🔊 撞到有聲音|⭐ 補一顆心|🪨 大石頭">
<div class="opt">
<PromptBox title="🤖 我的版本：換成我的太空船">
<p>我在 JSFiddle 做一個躲避遊戲（躲避大作戰）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>玩家換成我的圖片。<b>② 怎麼動：</b>玩家不要畫 🙂，改畫這張圖：<Ph>貼上你的圖片網址</Ph>。圖的大小 <Ph number>幾</Ph> 像素（寬和高一樣），碰撞的範圍跟著圖一起變。圖片還沒載入時先畫 🙂。<b>③ 不能弄壞：</b>開始、石頭隨機掉、撞到扣心、倒數、勝利、失敗、再玩一次都要跟原本一樣。<b>④ 怎麼檢查：</b>我會玩一局，看玩家是不是我的圖、被撞到還會扣心。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>
<div class="opt">
<PromptBox title="🤖 我的版本：撞到有聲音">
<p>我在 JSFiddle 做一個躲避遊戲（躲避大作戰）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>被石頭撞到的音效。<b>② 怎麼動：</b>音效網址是 <Ph>貼上你的聲音網址</Ph>。石頭撞到玩家、扣心的時候播一次，每次都從頭播，音量 <Ph pick="0.3|0.6|1" />。<b>③ 不能弄壞：</b>開始、石頭隨機掉、撞到扣心、倒數、勝利、失敗、再玩一次都要跟原本一樣。<b>④ 怎麼檢查：</b>我會故意被撞三次，聽每次有沒有聲音。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>
<div class="opt">
<PromptBox title="🤖 我的版本：補一顆心">
<p>我在 JSFiddle 做一個躲避遊戲（躲避大作戰）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>補心的星星。<b>② 怎麼動：</b>按開始後，每 <Ph number>幾</Ph> 秒從上面隨機的位置掉下一顆 ⭐，玩家碰到就多一顆心，心最多 <Ph pick="3|5" /> 顆。<b>③ 不能弄壞：</b>開始、石頭隨機掉、撞到扣心、倒數、勝利、失敗、再玩一次都要跟原本一樣。<b>④ 怎麼檢查：</b>我會先被撞一次，再去接星星，看心有沒有變多。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>
<div class="opt">
<PromptBox title="🤖 我的版本：大石頭">
<p>我在 JSFiddle 做一個躲避遊戲（躲避大作戰）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>大石頭。<b>② 怎麼動：</b>按開始後，每 <Ph number>幾</Ph> 秒從上面隨機的位置掉下一顆大石頭（兩倍大），撞到扣 <Ph pick="1|2" /> 顆心。<b>③ 不能弄壞：</b>開始、小石頭隨機掉、撞到扣心、倒數、勝利、失敗、再玩一次都要跟原本一樣。<b>④ 怎麼檢查：</b>我會玩一局，看大石頭有沒有出現，故意被它撞一次。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>
</Choose>

<div class="row" style="margin-top:.5rem;gap:.7rem;font-size:1rem">
  <span class="card pink" style="margin:0">✏️ 填 2 格＋貼程式</span>
  <span class="card green" style="margin:0">🔍 玩到那件事發生，五格都還在</span>
  <span class="card yellow" style="margin:0">壞了？退回上一個版本編號</span>
</div>

<!--
⏱ 7 分鐘。學生自己做，老師巡堂。先按上面的按鈕選自己挑的那一張，下面才會出現那一張的 Prompt。
每個 Prompt 都是 2 格＋貼程式；選一個的格子選什麼都會變綠色。
我的太空船：網址結尾是 ?raw=true，大小建議 50（跟 🙂 一樣大）。太空船圖是直的、頭朝上，在下面躲石頭剛好。
撞到有聲音：網址是自己倉庫裡第 5 堂上傳的聲音（例如 kick-1.wav、lose-1.wav），網址裡有 /raw/refs/heads/。
補一顆心：建議每 8 秒一顆，最多 3 顆（填 5 會比較簡單）。
大石頭：建議每 6 秒一顆，扣 1 顆心。
做完一個、玩過、Save，還有時間再選一個。壞了就退回上一個版本，這是今天學的。
-->

---

# 夥伴試玩

<Step label="試玩" actor="pair" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <div style="font-size:1.1rem"><b class="neon">🎮 一人玩，一人看清單打勾</b>，然後交換</div>
<ul class="check" style="font-size:1.08rem;margin-top:.4rem">
  <li><b>完整遊戲</b>：開始／遊玩／勝利／失敗／再玩一次</li>
  <li>石頭每次掉的地方都不一樣</li>
  <li>一次撞擊只扣一顆心</li>
  <li>他加了什麼？</li>
</ul>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.2rem">🗣️ 問玩的人：<br>「你撐了幾秒？」<br>「太難、太簡單，還是剛剛好？」</div>
  <div class="small">每個人還是改自己的遊戲，不要幫對方改。</div>
</div>
</div>

<!--
⏱ 5 分鐘。兩人一組（坐隔壁的），每人玩對方的遊戲約 2 分鐘，看的人打勾，再交換。
「石頭每次掉的地方都不一樣」：玩兩局比一比。
人數單數時，老師當其中一人的夥伴。
-->

---

# 存檔＋繳交

<Step label="交作業" actor="all" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li>測試時改成 5 秒？<b class="pink">改回 30</b></li>
    <li>按 <b class="neon">☁️ Save</b>（玩過、沒壞的版本）</li>
    <li>看網址：<b>遊戲編號</b>是你自己的，<b>不是</b>起始遊戲的</li>
    <li><b>Google Classroom</b> → 課堂作業 → <b class="green">第 7 堂：躲避大作戰</b></li>
    <li><b class="yellow">＋ 新增或建立</b> → <b class="yellow">連結</b> → 貼上網址 → <b>新增連結</b> → <b class="neon">繳交</b> ✅</li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.05rem">⚠️ 退回過舊版本？<br>交之前確認：網址是<b>會動、五格都有</b>的那個版本編號</div>
</div>
</div>

<!--
⏱ 2 分鐘。上幾堂做過，這裡只是提醒。
今天多一件事：退回過的同學，最後交的網址要是「會贏也會輸」的那個版本。打開它玩一下再交。
交完又改了：再 Save，在 Classroom 按「取消繳交」→ 換新網址 → 再繳交。
-->

---

# 第 2–7 堂：我們做了什麼

<Step label="回顧" actor="all" />

<div class="recap" style="margin-top:-.2rem">
  <div class="games">
    <div class="shot fit" style="--h:8.5rem"><span class="label tag neon">真實畫面</span><img src="/img/shooter-play.png" alt="Space Shooter"></div>
    <div class="shot fit" style="--h:8.5rem"><span class="label tag neon">真實畫面</span><img src="/img/soccer-play.png" alt="SUPER STRIKER"></div>
    <div class="shot fit" style="--h:8.5rem"><span class="label tag neon">真實畫面</span><img src="/img/real-play.png" alt="Dodge"></div>
  </div>
  <div class="small center" style="margin:.3rem 0">🚀 太空射擊 · ⚽ 足球射門 · 🪨 躲避大作戰：每個都有</div>
  <div class="stages" style="font-size:1rem">
    <div class="s1">開始</div><div class="s2">遊玩</div><div class="s3">勝利</div><div class="s4">失敗</div><div class="s5">重玩</div>
  </div>
  <div class="small center" style="margin:.5rem 0 .2rem">遊戲怎麼「想」？</div>
  <div class="think">
    <span>📦 變數<br><small>記住分數、心</small></span>
    <span>🔀 條件<br><small>如果…就…</small></span>
    <span>⚡ 事件<br><small>按下按鈕就…</small></span>
    <span>⏰ 計時器<br><small>每幾秒做一次</small></span>
    <span>🎲 隨機<br><small>每次都不一樣</small></span>
    <span>💥 碰撞<br><small>碰到了嗎？</small></span>
  </div>
</div>

<style>
.recap .games { display: flex; justify-content: center; gap: 1rem; }
.think { display: grid; grid-template-columns: repeat(6, 1fr); gap: .4rem; }
.think span { border: 3px solid var(--neon); background: #0c1130; text-align: center; font-weight: 900; font-size: 1.05rem; padding: .2rem; box-shadow: 4px 4px 0 #000; }
.think small { font-weight: 500; font-size: .8rem; opacity: .9; }
</style>

<!--
⏱ 4 分鐘。全班一起。「六堂課，我們做了三個遊戲，每個都是完整的：開始、遊玩、勝利、失敗、重玩。」
指下面六張卡，一張一張問「這是什麼意思？在哪個遊戲用過？」：
變數（分數、心、第幾波）、條件（如果分數到 20 就贏）、事件（按開始、按空白鍵）、計時器（每 10 秒一波、每 1 秒倒數）、隨機（石頭掉的地方）、碰撞（子彈打外星人、石頭砸到人）。
不用每張都講很久，請學生搶答。
-->

---

# 我的 AI 工具箱

<Step label="回顧" actor="all" />

<div class="tools" style="margin-top:-.1rem">
  <div class="card"><div class="ico">📝</div><b>四格 Prompt</b><br>加什麼・怎麼動・不能弄壞・怎麼檢查</div>
  <div class="card"><div class="ico">📋</div><b>貼最新的程式</b><br>AI 看不到你的 JSFiddle</div>
  <div class="card"><div class="ico">📜</div><b>要完整的</b><br>整段 JavaScript 換掉</div>
  <div class="card yellow"><div class="ico">☝️</div><b>一次只改一件事</b><br>一個 Prompt 做一件事</div>
  <div class="card green"><div class="ico">🎮</div><b>玩過才 Save</b><br>檢查清單都打勾</div>
  <div class="card pink"><div class="ico">🪲</div><b>壞了？</b><br>回報句，或退回上一個版本</div>
</div>

<div class="center q" style="margin-top:.8rem">全班一起唸一次！</div>

<style>
.tools { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6rem; }
.tools .card { margin: 0; font-size: 1.1rem; line-height: 1.5; text-align: center; }
.tools .ico { font-size: 2.2rem; }
</style>

<!--
⏱ 3 分鐘。全班一起。「這六個是你跟 AI 一起做遊戲的工具。下一堂開始，你要自己寫 Prompt，這六個每次都用得到。」
老師念大字，全班跟著唸；問：「哪一個今天第一次用？」（退回上一個版本）
-->

---

# 分享：我退回過嗎？

<Step label="分享" actor="all" />

<div class="card orange" style="margin-top:.4rem;font-size:1.35rem;line-height:1.8">
↩️ AI 把＿＿＿＿弄壞了，<br>我從第＿＿版退回第＿＿版，<br>我改成這樣說：＿＿＿＿＿＿。
</div>

<div class="card yellow" style="font-size:1.3rem">🎉 我撐了＿＿秒 · 我還加了＿＿＿＿</div>

<div class="center q" style="margin-top:.8rem">壞了不怕 · 退回再試</div>

<!--
⏱ 3 分鐘。請 2–3 位同學用句型分享。
先問：「今天誰退回過？從幾號退到幾號？」沒人退回過也沒關係，請一位同學說第 16 頁練習時從幾號退到幾號。
再問：「你最多撐了幾秒？加了什麼？」
最後全班一起念下面那句。
-->

---
hostOnly: true
---

# 下一堂預告

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.4rem;align-items:center">
<div class="center"><div class="shot fit" style="--h:20rem">
  <span class="label tag neon">真實畫面 · 下一堂的遊戲</span>
  <img src="/img/memory-playing.png" alt="Memory match game">
</div></div>
<div>
  <div class="big">記憶翻牌 🃏</div>
  <div style="font-size:1.25rem;margin-top:.6rem">第一次做<b class="yellow">用滑鼠玩</b>的遊戲：<br>翻兩張，一樣就留著。<br>還要第一次<b class="pink">自己寫</b>四格 Prompt！</div>
</div>
</div>

<!--
⏱ 1 分鐘。這一頁只在老師版出現。
「下次不用方向鍵，用滑鼠點：記憶翻牌。你還要第一次自己寫四格 Prompt，今天的 AI 工具箱都會用到。」
-->
