---
theme: default
title: 太空射擊完整版
info: |
  國小 Vibe Coding 遊戲課第 6 堂：回到太空射擊，用完整遊戲清單找出還少什麼，加上開始畫面、自己的太空船、一波比一波難、打到 20 分就贏。數字由學生在 Prompt 裡決定，玩過再用手調一調。
colorSchema: dark
layout: default
transition: slide-left
mdc: true
aspectRatio: 16/9
fonts:
  provider: none
---

# 太空射擊完整版

<div class="cols" style="grid-template-columns:3fr 2fr;align-items:center;margin-top:.4rem">
<div>
  <div class="tag green" style="font-size:.9rem">第 6 堂</div>
  <div class="big">回到第一個遊戲，<br>把它變成<span class="yellow">完整的遊戲</span> 🚀</div>
  <div class="stages" style="margin-top:1.2rem;font-size:1rem">
    <div class="s1">開始</div><div class="s2">遊玩</div><div class="s3">勝利</div><div class="s4">失敗</div><div class="s5">重玩</div>
  </div>
  <p class="small" style="margin-top:1.2rem">國小 Vibe Coding 遊戲課 · JSFiddle ＋ GitHub ＋ AI</p>
</div>
<div class="center">
  <div class="shot fit" style="--h:22rem">
    <span class="label tag neon">真實畫面 · 今天做完的樣子</span>
    <img src="/img/real-play.png" alt="Space Shooter with the student's ship, wave 3">
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。「還記得第 2 堂的太空射擊嗎？第 3 堂你還把自己的太空船放上 GitHub。今天回到這個遊戲，把它做成完整的遊戲。」

【課前準備，第一次用這份投影片一定要看】
1. 建 4 個 fiddle：起始遊戲和救援 1–3，原始碼在 06-shooter-challenge/starter/（space-shooter-0.html、rescue-1/2/3.html），
   做法寫在 NOTES.md。網址填進 06-shooter-challenge/fiddles.json（只改這一個地方，投影片和備註的連結會自動更新）。
2. 救援 fiddle 的太空船是老師範例倉庫的「程式忍者AI像素畫.gif」：開一次救援 1，確認看得到圖。
3. Google Classroom 建立作業「第 6 堂：太空射擊完整版」。
4. 在學校的電腦試一次第 7 頁：登入 GitHub → 自己的倉庫 → 點 GIF → 在圖上按右鍵 → 複製圖片網址。
5. 第 2 頁要玩完成版（救援 3），課前先開好分頁。

網址：

起始遊戲 [[fiddle:starter]]

救援 1 [[fiddle:rescue1]]

救援 2 [[fiddle:rescue2]]

救援 3（完成版） [[fiddle:rescue3]]
-->

---

# 比上次多了什麼？

<Step label="暖身" actor="teacher" />

<div class="cols" style="grid-template-columns:1fr 1.3fr;margin-top:-.2rem;gap:1.4rem;align-items:center">
<div class="center">
  <div class="shot fit" style="--h:21rem">
    <span class="label tag neon">真實畫面 · 完成版</span>
    <img src="/img/real-play.png" alt="Finished Space Shooter">
  </div>
</div>
<div>
  <div class="q" style="font-size:1.5rem">👀 看老師玩，找找看：</div>
  <div class="card start" style="font-size:1.2rem">❓ 1　一打開，遊戲就開始了嗎？</div>
  <div class="card yellow" style="font-size:1.2rem">❓ 2　那艘太空船是誰的？</div>
  <div class="card play" style="font-size:1.2rem">❓ 3　玩久了，有什麼不一樣？</div>
  <div class="card win" style="font-size:1.2rem">❓ 4　怎樣才算贏？</div>
  <div class="small" style="margin-top:.6rem">跟第 2 堂的太空射擊比一比</div>
</div>
</div>

<!--
⏱ 4 分鐘。老師投影完成版（救援 3）[[fiddle:rescue3]]，玩一局，邊玩邊問右邊四個問題。
答案：1 不是，要按開始；2 是老師（或你）在 GitHub 的圖；3 每 10 秒「第 N 波」，敵人越來越快；4 打到 20 分就贏，被撞或漏掉太多就輸。
可以故意玩到第 3、4 波讓大家看到變快，再故意漏掉敵人讓大家看到失敗畫面。
最後說：「今天就是要把你的太空射擊變成這樣。」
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
    <li>按 <b>Run</b>，玩一局：邊玩邊看<b class="yellow">下一頁的清單</b></li>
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
「今天的起始遊戲是第 2 堂的太空射擊，老師幫它加好了開始、勝利、失敗三個畫面的 HTML，可是還沒有接上程式。」
做完看網址：遊戲編號跟投影片上的不一樣才對。
截圖上的「运行」是 JSFiddle 跟著瀏覽器語言顯示的（zh-ok），學生畫面可能是 Run 或「執行」。
結果窗格比較小、看不到整個遊戲：把中間的分隔線往左拖，或捲動結果窗格。
-->

---

# 還少哪一格？

<Step label="找找看" actor="me" />

<div class="small" style="margin-top:-.3rem">第 4 堂學過：一個完整的遊戲有五格。玩一局，每一格問自己一個問題：</div>

<div class="miss" style="margin-top:.5rem">
  <div class="card start"><b class="c-start">☐ 開始 Start</b><br>還沒按「開始」，遊戲是不是<b>停著</b>？</div>
  <div class="card play"><b class="c-play">☐ 遊玩 Play</b><br>能移動、射擊、得分嗎？</div>
  <div class="card win"><b class="c-win">☐ 勝利 Victory</b><br>打到很多分，會<b>贏</b>嗎？</div>
  <div class="card lose"><b class="c-lose">☐ 失敗 Game Over</b><br>沒有命了，會<b>輸</b>嗎？</div>
  <div class="card"><b>☐ 重玩 Replay</b><br>輸了以後，能<b>再玩一次</b>嗎？</div>
</div>

<div class="card yellow" style="font-size:1.15rem;margin-top:.7rem">🤔 再想一想：玩了 1 分鐘，遊戲有沒有變得<b>比較難</b>？</div>

<style>
.miss { display: grid; grid-template-columns: repeat(5, 1fr); gap: .5rem; }
.miss .card { margin: 0; font-size: 1.05rem; line-height: 1.5; }
</style>

<!--
⏱ 3 分鐘。學生自己玩起始遊戲，對每一格說「有」或「沒有」（用手指在螢幕上點，或在心裡記，不用寫下來）。
提示學生：打開遊戲先不要按開始，看一下上面的 Lives 和開始畫面後面。
答案在下一頁（只有老師版看得到），請 2–3 位同學先說，再翻頁。
-->

---
hostOnly: true
---

# 答案：還少哪一格

<div class="miss" style="margin-top:.2rem">
  <div class="card lose"><b class="c-start">✗ 開始</b><br>開始畫面擋不住：敵人<b>已經在飛</b>，命會少</div>
  <div class="card play"><b class="c-play">✓ 遊玩</b><br>能移動、射擊、得分</div>
  <div class="card lose"><b class="c-win">✗ 勝利</b><br>打再多分都<b>不會贏</b></div>
  <div class="card play"><b class="c-lose">✓ 失敗</b><br>沒有命 → GAME OVER</div>
  <div class="card play"><b>✓ 重玩</b><br>按 Restart Game</div>
</div>

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.8rem;gap:1rem;align-items:center">
  <div class="center"><div class="shot fit" style="--h:13rem"><span class="label tag pink">真實畫面</span><img src="/img/real-start.png" alt="Start screen with an enemy flying behind it"></div></div>
  <div class="card yellow" style="font-size:1.2rem">還有一件事：玩多久都<b>一樣難</b>。<br>今天三步：<br>STEP 1 開始 · STEP 2 越來越難 · STEP 3 勝利</div>
</div>

<style>
.miss { display: grid; grid-template-columns: repeat(5, 1fr); gap: .5rem; }
.miss .card { margin: 0; font-size: 1.05rem; line-height: 1.5; }
</style>

<!--
⏱ 1 分鐘。這一頁只在老師版出現。
指截圖：「開始畫面後面有一隻外星人在飛，你還沒按開始，它就來了。」等夠久，Lives 會變少（敵人飛過下面也會扣命）。
失敗是有的：畫在遊戲裡的 GAME OVER 字。STEP 3 會問你要不要換成紅色的失敗畫面。
-->

---

# 今天的路線圖

<div class="card orange" style="margin-top:.1rem;font-size:1.15rem">🤖 <b>今天跟 AI 學：</b><b class="yellow">數字由你決定</b>：Prompt 裡你填「每幾秒」「幾分贏」，AI 照你的數字做；玩過覺得不對，<b class="yellow">自己改數字</b></div>

<div class="flow road" style="margin-top:.8rem">
  <div class="card"><div class="tag neon">起始遊戲</div><img src="/img/real-start.png" alt=""><div>打開就開始<br>不會贏</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 1</div><div class="ico">▶ 🛸</div><div>開始畫面＋<br>我的太空船</div><div class="pf">✏️ 填 1 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 2</div><div class="ico">🐢➜🚀</div><div>一波比一波難</div><div class="pf">✏️ 填 2 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 3</div><div class="ico">🏆 💀</div><div>20 分就贏</div><div class="pf">✏️ 填 2 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card green"><div class="tag green">我的版本</div><div class="ico">👾</div><div>選一個加</div><div class="pf">✏️ 填 2 格</div></div>
</div>
<div class="small" style="margin-top:.5rem">每一步都一樣：🎯 看目標 → ✏️ 填格子、貼程式 → 🤖 AI → 🎮 玩過才 ☁️ Save</div>

<style>
.road .card { padding: .35rem; font-size: 1rem; font-weight: 900; }
.road img { height: 5.6rem; width: auto; margin: .2rem auto; display: block; border: 2px solid #fff; }
.road .ico { font-size: 2.4rem; line-height: 5.6rem; white-space: nowrap; }
.road .pf { margin-top: .25rem; background: var(--pink); color: #000; font-size: .95rem; }
</style>

<!--
⏱ 2 分鐘。先念橘色那一行：「今天的 Prompt 裡有數字讓你填：幾秒變難、幾分贏。遊戲是你的，數字你決定。AI 照你的數字做，玩過覺得太難或太簡單，你可以自己改。」
從左到右指一遍：STEP 1 開始畫面和你的太空船 → STEP 2 一波比一波難（今天最難的一步）→ STEP 3 打到 20 分就贏 → 我的版本。
粉紅色的 ✏️：Prompt 裡要自己填的格子，另外每次都要貼上程式。
-->

---

# STEP 1 目標：按開始才出發，開我的太空船

<Step n="1" kind="目標" actor="all" />

<div style="display:flex;align-items:center;justify-content:center;gap:1rem;margin-top:-.3rem">
  <div class="shot fit" style="--h:12.5rem"><span class="label tag pink">現在 ❌</span><img src="/img/real-start.png" alt="Start screen with an enemy behind it"></div>
  <div class="big yellow">➜</div>
  <div class="shot fit" style="--h:12.5rem"><span class="label tag neon">按開始前 ✅</span><img src="/img/real-step1-start.png" alt="Start screen with nothing behind it"></div>
  <div class="big yellow">➜</div>
  <div class="shot fit" style="--h:12.5rem"><span class="label tag green">按開始後 ✅</span><img src="/img/real-play.png" alt="Playing with the student's ship"></div>
</div>

<div class="row" style="margin-top:.7rem;gap:.7rem;align-items:stretch;font-size:1.05rem">
  <div class="card green" style="flex:1;margin:0"><b>✅ 你會看到</b><br>開始畫面後面<b>沒有</b>敵人；按「開始」才出發；太空船是<b>你的圖</b></div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>還沒按開始，就被撞、命就變少</div>
  <div class="card" style="flex:1;margin:0"><b>⏭️ 之後再做</b><br>越來越難（STEP 2）、會贏（STEP 3）</div>
</div>
<div class="small" style="margin-top:.3rem">三張都是<b>真實畫面</b>；右邊的太空船是老師的範例圖，你的會不一樣</div>

<!--
⏱ 2 分鐘。指左邊：「現在開始畫面後面有外星人在飛，你還沒準備好就扣命了。」指中間：「按開始前，什麼都不動。」指右邊：「按了才出發，而且太空船是你自己在第 3 堂畫、上傳的那一張。」
太空船的圖在你的 GitHub 倉庫，下一頁去找回來。
-->

---

# 找回我的太空船

<Step n="1" kind="準備" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.25fr;margin-top:-.3rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.05rem">
    <li>打開 <b>github.com</b>，登入</li>
    <li>點你的倉庫 <code>space_shooter</code></li>
    <li>點你的 <b>GIF 檔名</b></li>
    <li>在<b>圖片上</b>按<b class="pink">滑鼠右鍵</b> → <b class="yellow">複製圖片網址</b></li>
    <li><code>Ctrl+T</code> 開新分頁 → <code>Ctrl+V</code> → <code>Enter</code>：<b class="green">只看到你的圖</b> ✅</li>
  </ol>
  <div class="card green" style="font-size:.9rem">✅ 圖片網址的結尾：<br><code style="font-size:.8rem;word-break:break-all">…/blob/main/檔名.gif<b class="pink">?raw=true</b></code></div>
</div>
<div>
<div class="shot">
  <span class="label tag neon">真實畫面 · 倉庫的檔案清單（老師的範例）</span>
  <img src="/img/gh-repo-files.png" alt="Repository file list with the GIF">
  <div class="hl" style="left:3%;top:77%;width:19%;height:18%"></div>
  <div class="hl-note" style="left:25%;top:74%">👆 ③ 點 GIF 檔名</div>
</div>
<div class="shot" style="margin-top:1.3rem">
  <span class="label tag neon">真實畫面 · GIF 的頁面</span>
  <img src="/img/gh-file-image.png" alt="GitHub file page showing the GIF">
  <div class="hl" style="left:24%;top:37%;width:52%;height:62%"></div>
  <div class="hl-note" style="left:52%;top:55%">🖱️ ④ 在圖上按右鍵</div>
</div>
</div>
</div>

<div class="card yellow" style="font-size:1.05rem;margin-top:.4rem">💾 你的太空船<b>不在這台電腦</b>，在你的 GitHub 倉庫裡：換電腦也找得到。</div>

<!--
⏱ 3 分鐘。全班一起，老師投影示範。
「第 3 堂你上傳的太空船，還在你的倉庫裡。電腦換了沒關係，東西在雲端。」
右鍵選單名稱依瀏覽器不同：Chrome「複製圖片網址」、Edge「複製影像連結」。複製出來的網址會自動帶 ?raw=true。
新分頁只看到圖（沒有 GitHub 的頁面）就對了。這個分頁先不要關，等一下 Prompt 要貼這個網址。
常見問題：
・倉庫裡找不到 GIF（第 3 堂沒傳成功、檔名不一樣）→ 先用老師的範例圖：github.com/LinTzuYu0925/space_shooter 裡的「程式忍者AI像素畫.gif」，一樣右鍵複製。也可以先 Fork 救援 1（已經放好老師的圖）。
・忘記 GitHub 密碼 → 老師協助重設，先用範例圖繼續。
截圖是老師範例倉庫在第 3 堂時的樣子；你的倉庫還有第 5 堂上傳的聲音檔，清單會比較長。
-->

---

# STEP 1 步驟

<Step n="1" kind="步驟" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li><b class="pink">✏️ 填網址</b>：下一頁第一個粉紅框點一下 → <code>Ctrl+V</code> 貼上太空船網址</li>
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
⏱ 2 分鐘。全班一起，老師投影示範第 1–5 步。上幾堂做過，快速帶過。
第 1 步：剛剛新分頁測過的網址還在剪貼簿裡；不在的話，回到那個分頁，點網址列 → Ctrl+C。
第 2 步最常錯：沒有先點進 JavaScript 窗格，Ctrl+A 會選到整個網頁。
第 5 步：只複製 AI 的程式框，不要複製 AI 的說明文字。
-->

---

# STEP 1 Prompt

<Step n="1" kind="Prompt" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 1：開始畫面＋我的太空船">
<p>我在 JSFiddle 做一個太空射擊遊戲（Space Shooter）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>讓開始畫面真的有用，太空船換成我的圖片。</p>
<p><b>② 怎麼動：</b>打開遊戲時停在開始畫面（id 是 startScreen）：敵人不出現、不能射擊、生命不會減少。按「開始」按鈕（id 是 startButton）才藏起開始畫面，遊戲才開始。太空船圖片的網址是 <Ph>貼上你的太空船網址</Ph>。</p>
<p><b>③ 不能弄壞：</b>左右移動、射擊、分數、生命、Restart Game 按鈕都要跟原本一樣。</p>
<p><b>④ 怎麼檢查：</b>我會先不按開始，等 5 秒，再按開始玩一局。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 1 格＋貼程式</b><br>
    <span class="n">1</span>你在新分頁測過的太空船網址（第 7 頁）<br>
    <span class="small">最後一格：<code>Ctrl+V</code> 貼上你的程式</span>
  </div>
  <div class="card orange" style="font-size:1rem">👀 開始畫面的 id（<code>startScreen</code>）老師幫你寫好了：AI 看不到 HTML 的名字，要告訴它</div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li>點 JS 窗格 → <code>Ctrl+F</code> 搜尋 <code>spaceshipImage.src</code>：引號裡是<b>你的</b>網址</li>
      <li>搜尋 <code>PASTE_YOUR</code>：<b>找不到</b>才對</li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 5 分鐘。老師先完整做一次：貼網址 → 貼程式 → 📋 複製 → AI → 整段換掉 → Run → 等 5 秒 → 按開始。學生跟著做。
填空答案：學生自己的太空船網址（結尾 ?raw=true）。沒有自己的圖就用老師的範例圖網址。
起始遊戲 JavaScript 第 37 行是 spaceshipImage.src = "PASTE_YOUR_GIF_URL_HERE";，AI 會把引號裡換成你的網址，所以 🔍 第 2 項搜尋 PASTE_YOUR 要找不到。
AI 常見錯誤：
・只藏起開始畫面，敵人還是一打開就出現 → 回報句：「我沒按開始，等 5 秒，敵人就出現了；我希望按開始以前敵人不出現。」
・按開始之後太空船不能動 → 回報句說清楚，或打開上一個版本編號。
救援 1 的寫法給老師參考：let gameStarted = false;，createEnemy、shoot、gameLoop 的更新都加上「還沒開始就不做」，startButton 按下去時 gameStarted = true。
-->

---

# STEP 1 檢查

<Step n="1" kind="檢查" actor="all" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.12rem">
  <li>按 <b>Run</b>，<b>不要</b>按開始，數到 5：<b>沒有</b>敵人，Lives 還是 3</li>
  <li>按空白鍵：<b>不會</b>射擊</li>
  <li>按「開始」：敵人出現，可以移動、射擊</li>
  <li>太空船是<b>你的圖</b></li>
  <li>按 Restart Game：還能重來</li>
</ul>
<div class="card green" style="font-size:1.08rem;margin-top:.5rem">🎉 5 項都打勾 → 按 <b>☁️ Save</b> → STEP 1 完成！</div>
<div class="small">😵 卡住 10 分鐘？Fork 救援 1：<Fiddle k="rescue1" /></div>
</div>
<div>
  <div class="card orange bug" style="margin-top:0"><b>🪲 沒看到你的太空船？</b><br>
  ① 網址貼到新分頁，看得到圖嗎？<br>
  ② 網址結尾有 <code>?raw=true</code> 嗎？<br>
  ③ 看到 🚀：網址沒換到 → <code>Ctrl+F</code> 找 <code>spaceshipImage.src</code></div>
  <div class="card yellow" style="font-size:1rem">救援 1 的太空船是老師的範例圖。<br>想換成你的：<code>Ctrl+F</code> 找 <code>spaceshipImage.src</code>，引號裡整段換成你的網址</div>
</div>
</div>

<!--
⏱ 4 分鐘。請學生一項一項打勾（用手指著念出來就好）。全部打勾才按 ☁️ Save。
圖片沒出現最常見的原因：貼成 GitHub 檔案頁的網址（沒有 ?raw=true），或倉庫裡的檔名有空格、大小寫不一樣。
看到 🚀 表示圖片載入失敗，遊戲用 emoji 代替（原本的遊戲就這樣寫），遊戲本身沒壞。
救援 1 網址在左下角。
-->

---

# STEP 2 目標：一波比一波難

<Step n="2" kind="目標" actor="me" />

<div class="waves" style="margin-top:-.1rem">
  <div class="card"><div class="tag neon">第 1 波</div><div class="ico">🐢</div><div>敵人慢慢飛</div><div class="bar"><i style="width:25%"></i></div></div>
  <div class="arrow-r">➜ ⏰</div>
  <div class="card"><div class="tag">第 3 波</div><div class="ico">🐇</div><div>快一點</div><div class="bar"><i style="width:55%"></i></div></div>
  <div class="arrow-r">➜ ⏰</div>
  <div class="card pink"><div class="tag pink">第 5 波</div><div class="ico">🚀</div><div>好快！</div><div class="bar"><i style="width:90%"></i></div></div>
</div>
<div class="small center" style="margin-top:.2rem">示意圖 · 上面的「第 1 波」會跟著變</div>

<div class="row" style="margin-top:.6rem;gap:.7rem;align-items:stretch;font-size:1.05rem">
  <div class="card green" style="flex:1;margin:0"><b>✅ 你會看到</b><br>每過幾秒，上面變成「第 2 波」「第 3 波」，新的敵人飛得更快</div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>一開始就超快；按 Restart Game 後還是很快</div>
  <div class="card" style="flex:1;margin:0"><b>⏭️ 之後再做</b><br>打到 20 分會贏（STEP 3）</div>
</div>

<style>
.waves { display: flex; align-items: center; gap: .6rem; }
.waves .card { flex: 1; text-align: center; margin: 0; font-weight: 900; font-size: 1.1rem; }
.waves .ico { font-size: 3rem; line-height: 1.3; }
.waves .bar { height: .8rem; border: 2px solid #fff; margin-top: .3rem; }
.waves .bar i { display: block; height: 100%; background: var(--yellow); }
</style>

<!--
⏱ 2 分鐘。從這一步開始「你自己做」。
「玩一直一樣難的遊戲，很快就無聊了。好玩的遊戲會慢慢變難：一開始讓你熟悉，後面讓你緊張。」
指粉紅卡：「一開始就超快」是 AI 最常犯的錯（每一刻都在加速），等一下症狀表會教怎麼說。
-->

---

# 新點子：每 10 秒做一次

<div class="cols" style="grid-template-columns:1.1fr 1fr;margin-top:.2rem;gap:1.4rem">
<div>
  <div class="card" style="margin-top:0"><span class="tag">示意圖</span>
    <div class="alarm">
      <div class="clock">⏰<br><b>10 秒</b></div>
      <div class="arrow-r">➜</div>
      <div>
        <div class="box">📦 第幾波 <b class="yellow">1 → 2</b></div>
        <div class="box">📦 敵人速度 <b class="yellow">2 → 2.5</b></div>
        <div class="box">📺 畫面寫「第 2 波」</div>
      </div>
    </div>
  </div>
  <div class="card yellow" style="font-size:1.15rem">⏰ 像<b>鬧鐘</b>：每 10 秒響一次，<br>響的時候做三件事</div>
</div>
<div>
  <div class="pseudo"><span class="tag">示意（不是真的程式）</span><br>⏰ 每 10 秒：<br>　📦 第幾波 = 第幾波 + 1<br>　📦 敵人速度 = 敵人速度 + 0.5<br>　📺 畫面寫「第 ? 波」</div>

  <div class="card green" style="font-size:1.05rem">📦 <b>變數</b>（第 2 堂學過）記住「現在第幾波」「速度多少」</div>
  <div class="card" style="font-size:1.05rem">⏰ 這叫<b>計時器</b>。原本的遊戲就有一個：<b>每 3 秒</b>出現一個敵人</div>
</div>
</div>

<style>
.alarm { display: flex; align-items: center; gap: .6rem; margin-top: .4rem; font-weight: 900; }
.alarm .clock { font-size: 2.6rem; line-height: 1.1; text-align: center; }
.alarm .clock b { font-size: 1.1rem; }
.pseudo { font-family: ui-monospace, Consolas, monospace; font-size: 1.15rem; line-height: 1.7; border: 3px dashed var(--yellow); padding: .4rem .8rem; background: #000; }
.alarm .box { border: 3px solid var(--neon); background: #000; padding: .1rem .5rem; margin: .25rem 0; font-size: 1.05rem; }
</style>

<!--
⏱ 3 分鐘。老師講解。「遊戲裡有一個鬧鐘，每 10 秒響一次。響的時候：第幾波加 1、速度加一點、畫面上的字改掉。」
問：「原本的遊戲裡也有一個鬧鐘，你們猜它在做什麼？」（每 3 秒出現一個敵人：起始遊戲 JavaScript 第 177–183 行的 setInterval，結尾是 3000）
不用教 setInterval 的寫法，只要知道「每幾秒做一次」叫計時器。
為什麼一開始就超快是錯的：如果「每一刻」都加速，而不是每 10 秒，遊戲一秒鐘就加速 60 次。
-->

---

# STEP 2 步驟

<Step n="2" kind="步驟" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li>先確認 STEP 1 能玩、<b>已經 ☁️ Save</b></li>
    <li><b class="pink">✏️ 填兩格</b>：每幾秒一波、敵人快多少</li>
    <li><b>複製程式</b> → 貼進最後一格（一定是<b>最新</b>的）</li>
    <li>📋 複製 → 貼給 AI → 送出</li>
    <li>整段換掉 → <b>Run</b></li>
    <li><b class="yellow">先玩，再存</b>：玩 30 秒，看波數有沒有變</li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:.3rem;font-size:1.05rem"><b>🧪 測試小技巧</b><br>想快點看到第 2 波？先填 <b>3</b> 秒。<br>玩過以後，到<b>第 17 頁「調一調」</b>改回 10。</div>
  <div class="card" style="font-size:1.02rem">數字不知道填多少？<br>建議：<b>10</b> 秒一波</div>
</div>
</div>

<!--
⏱ 2 分鐘。學生自己做；老師巡堂。步驟和 STEP 1 一樣，這次要填兩格。
第 1 步很重要：STEP 1 沒存，等一下壞了就回不去。
測試小技巧：秒數太大要等很久才看得到效果。先用小數字測，確定會動，再用手改回來（第 17 頁教）。
-->

---

# STEP 2 Prompt

<Step n="2" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 2：一波比一波難">
<p>我在 JSFiddle 做一個太空射擊遊戲（Space Shooter）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>一波一波變難。</p>
<p><b>② 怎麼動：</b>按開始後，每 <Ph number>幾</Ph> 秒進入下一波，上方的「第 1 波」文字（id 是 waveText）變成「第 2 波」「第 3 波」……。每到下一波，新出現的敵人往下飛得<Ph pick="快一點點|快很多" answer="快一點點" />。按 Restart Game 要回到第 1 波、原本的速度。</p>
<p><b>③ 不能弄壞：</b>開始畫面、我的太空船、移動、射擊都要跟原本一樣。</p>
<p><b>④ 怎麼檢查：</b>我會玩 30 秒，看波數有沒有變、敵人有沒有變快，再按 Restart Game。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 2 格＋貼程式</b><br>
    <span class="n">1</span>每幾秒一波（建議 10，測試可以先填 3）<br>
    <span class="n">2</span>看第 11 頁「❌ 不能發生」：一開始就超快<br>
    <span class="small">最後一格：貼上<b>最新</b>的程式（有 STEP 1 的）</span>
  </div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li><code>Ctrl+F</code> 搜尋 <code>waveText</code>：找得到</li>
      <li>搜尋 <code>spaceshipImage.src</code>：還是<b>你的</b>網址</li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 7 分鐘。學生自己做，老師巡堂。這是今天最難的一步。
填空答案：第 1 格是數字，建議 10（5–15 都可以；先填 3 測試也可以）；第 2 格選「快一點點」（選「快很多」會變橘色：幾波之後就快到玩不了）。
🔍 第 2 項在檢查有沒有貼到最新的程式：貼到舊的，太空船圖片就會不見。
AI 常見錯誤：
・每一刻都加速（寫在 gameLoop 或 updateEnemies 裡）→ 一開始就超快。
・只改了 waveText，敵人沒有變快：AI 改了速度變數，可是 createEnemy 裡還是寫 enemy.speed = 2。
・Restart Game 沒有把速度改回來。
這三個都在第 16 頁的症狀表。
救援 2 的寫法給老師參考：let wave = 1; let enemySpeed = 2;，另一個 setInterval 每 10000 毫秒 wave++、enemySpeed += 0.5、改 waveText；createEnemy 用 enemySpeed；Restart 時改回 1 和 2。
-->

---

# STEP 2 檢查

<Step n="2" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.12rem">
  <li>按開始，一開始是「第 1 波」，敵人<b>慢慢</b>飛</li>
  <li>過了你填的秒數：變成「第 2 波」</li>
  <li>再過一次：「第 3 波」，敵人<b>真的</b>比較快</li>
  <li>按 Restart Game：回到「第 1 波」，又變慢</li>
  <li>開始畫面、你的太空船<b>還在</b></li>
</ul>
<div class="card green" style="font-size:1.08rem;margin-top:.5rem">🎉 都打勾 → <b>☁️ Save</b> → STEP 2 完成！</div>
<div class="small">😵 卡住 10 分鐘？Fork 救援 2：<Fiddle k="rescue2" /></div>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.05rem"><b>⏳ 太快輸掉，看不到第 3 波？</b><br>正常！這就是「越來越難」。<br>多玩一次，或請隔壁同學幫你看。</div>
  <div class="card orange" style="font-size:1rem">有打不勾的？→ 下一頁的<b>症狀表</b></div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己檢查。全部打勾才 Save。
「真的比較快」：看同一隻敵人從上面飛到下面要多久，第 1 波大約 5 秒，第 3 波快很多。
救援 2 網址在左下角：每 10 秒一波，速度每波加 0.5，太空船是老師的範例圖。
-->

---

# 除錯小偵探：越來越難版

<Step label="除錯" actor="me" />

<table class="sym" style="margin-top:-.2rem;font-size:1.02rem"><tbody>
  <tr><th>🔍 你看到</th><th>🤔 可能的原因</th><th>💬 這樣告訴 AI（回報句）</th></tr>
  <tr><td>一開始就超快</td><td>每一刻都在加速，不是每幾秒</td><td>「我按開始，敵人一下子就超快。我希望每 10 秒才快一點點。」</td></tr>
  <tr><td>波數一直是「第 1 波」</td><td>計時器沒有開始，或沒有改文字</td><td>「我玩了 30 秒，上面一直是第 1 波。我希望每 10 秒變成下一波。」</td></tr>
  <tr><td>波數會變，敵人沒變快</td><td>新的敵人還是用原本的速度</td><td>「第 3 波的敵人跟第 1 波一樣慢。我希望每一波的新敵人都快一點點。」</td></tr>
  <tr><td>Restart 後還是很快</td><td>重來時沒有改回原本的速度</td><td>「我按 Restart Game，敵人還是很快。我希望回到第 1 波的速度。」</td></tr>
  <tr><td>敵人停住不動、全部不見</td><td>速度變數被弄壞了</td><td>先<b>打開上一個版本編號</b>，再用回報句問一次</td></tr>
</tbody></table>

<div class="card yellow" style="font-size:1.05rem;margin-top:.5rem">😵 越改越壞？打開<b>上一個版本編號</b>（網址最後的數字改小 1，按 <code>Enter</code>）：那是你上次 Save 的、會動的遊戲</div>

<!--
⏱ 3 分鐘。學生自己對照：有問題的，找到自己的那一行，照右邊說（回報句第 5 堂學過：我做了什麼＋看到什麼＋我期待什麼）。沒問題的，往下做「調一調」。
老師巡堂時，看學生的回報句有沒有三個部分。每次都要貼最新的程式。
-->

---

# 調一調：太難還是太簡單？

<Step label="調一調" actor="me" />

<div class="cols" style="grid-template-columns:1.1fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.06rem">
    <li>點 JS 窗格 → <code>Ctrl+F</code> → 搜尋 <code>waveText</code>，找到 AI 寫的「每幾秒」那一段</li>
    <li>找你填過的數字（10 秒常寫成 <code>10000</code>）</li>
    <li>改<b>一個</b>數字 → <b>Run</b> → 玩一局</li>
    <li>說說看：改了以後，有什麼不同？</li>
  </ol>
  <div class="small" style="margin-top:.2rem">示意：AI 寫的可能長這樣（每個人的不一樣）</div>

```js
setInterval(function() {
  if (!gameOver && gameStarted) {
    wave++;
    enemySpeed += 0.5;   // 每一波快多少
  }
}, 10000);               // 10000 毫秒 = 10 秒
```

<div class="small" style="margin-top:-.1rem">👆 最後一行的 <code>10000</code>：每幾秒一波 · <code>0.5</code>：每一波快多少</div>

</div>
<div>
  <div class="card orange" style="margin-top:0;font-size:1.15rem;line-height:1.7">🗣️ 我把＿＿＿從＿＿＿改成＿＿＿，<br>結果＿＿＿＿＿＿。</div>
  <div class="scale" style="margin-top:.6rem">
    <div class="s-easy">😴 太簡單<br><span class="small">無聊</span></div>
    <div class="s-ok">😄 剛剛好</div>
    <div class="s-hard">😫 太難<br><span class="small">想放棄</span></div>
  </div>
  <div class="card" style="font-size:1rem">⏱ 電腦用<b>毫秒</b>算時間：1000 毫秒 = 1 秒</div>
  <div class="card yellow" style="font-size:1rem">STEP 2 測試時填了 3 秒？在這裡改回 10！</div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己做。第 2 堂學過「用手改一個數字」，今天用在自己決定的數字上。
找數字的方法：每個人的 AI 寫的變數名字不一樣，所以搜尋 waveText（畫面上的波數），它附近就是計時器。也可以直接搜尋那個數字，例如 10000。
示意程式最後一行的 10000：改成 5000 就是每 5 秒一波。改 enemySpeed 後面的 0.5（例如 0.2 或 1）是每一波快多少。
一次只改一個數字，玩一局，說出差別。玩得剛剛好再 ☁️ Save。
請 1–2 位同學念出句型：「我把 10000 改成 5000，結果第 3 波很快就來了，好難！」
-->

---

# STEP 3 目標：打到 20 分就贏

<Step n="3" kind="目標" actor="me" />

<div style="display:flex;align-items:center;justify-content:center;gap:1.4rem;margin-top:-.3rem">
  <div class="center"><div class="shot fit" style="--h:12.5rem"><span class="label tag orange">勝利 🏆</span><img src="/img/real-win.png" alt="Win screen"></div><div class="c-win" style="font-weight:900;margin-top:.4rem">分數到 20 → 勝利畫面</div></div>
  <div class="center"><div class="shot fit" style="--h:12.5rem"><span class="label tag pink">失敗 💀</span><img src="/img/real-lose.png" alt="Lose screen"></div><div class="c-lose" style="font-weight:900;margin-top:.4rem">沒有命 → 紅色失敗畫面</div></div>
  <div class="center" style="opacity:.8"><div class="shot fit" style="--h:10rem"><span class="label tag">現在</span><img src="/img/real-gameover-canvas.png" alt="The original GAME OVER drawn in the game"></div><div style="font-weight:900;margin-top:.4rem">原本：畫在遊戲裡的字</div></div>
</div>

<div class="row" style="margin-top:.6rem;gap:.7rem;align-items:stretch;font-size:1.05rem">
  <div class="card green" style="flex:1;margin:0"><b>✅ 你會看到</b><br>贏了、輸了都有自己的畫面；按「再玩一次」，分數、生命、波數<b>全部重來</b></div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>贏了，敵人還在飛、還能射擊</div>
</div>
<div class="small" style="margin-top:.3rem">兩張都是<b>真實畫面</b>（完成版）</div>

<!--
⏱ 2 分鐘。「現在你的遊戲有開始、會越來越難，可是打再多分都不會贏。STEP 3 加上終點：打到 20 分就贏。」
失敗原本就有（畫在遊戲裡的 GAME OVER 字），下一頁的 Prompt 會讓你選：換成紅色的失敗畫面，還是保留原本的。
-->

---

# STEP 3 步驟

<Step n="3" kind="步驟" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li>先確認 STEP 2 能玩、<b>已經 ☁️ Save</b></li>
    <li><b class="pink">✏️ 填兩格</b>：幾分贏、輸了用哪個畫面</li>
    <li><b>複製程式</b> → 貼進最後一格（<b>最新</b>的）</li>
    <li>📋 複製 → 貼給 AI → 送出</li>
    <li>整段換掉 → <b>Run</b></li>
    <li><b class="yellow">先玩，再存</b>：贏一次、輸一次</li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:.3rem;font-size:1.05rem"><b>🧪 測試小技巧：20 分太久？</b><br>
    ① <code>Ctrl+F</code> 搜尋 <code>= 20</code><br>
    ② 把 <code>20</code> 改成 <code>3</code> → Run：打 3 隻就贏<br>
    ③ 測完<b class="pink">改回 20</b>，再 ☁️ Save
  </div>
  <div class="small">要輸很簡單：不要射擊，讓外星人飛過去。</div>
</div>
</div>

<!--
⏱ 2 分鐘。學生自己做。
測試小技巧跟第 5 堂一樣：用手改一個數字，測完改回來。AI 可能寫 const winScore = 20 或 score >= 20，搜尋「= 20」兩種都找得到（不要只搜尋 20，會找到 520）。
-->

---

# STEP 3 Prompt

<Step n="3" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 3：勝利和失敗">
<p>我在 JSFiddle 做一個太空射擊遊戲（Space Shooter）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>勝利畫面和失敗畫面。</p>
<p><b>② 怎麼動：</b>分數到 <Ph number>幾</Ph> 分，顯示勝利畫面（id 是 winScreen，分數寫進 id winScore），遊戲停止。生命變成 0 的時候，<Ph pick="改用失敗畫面|保留原本畫在遊戲裡的 GAME OVER" answer="改用失敗畫面" />（失敗畫面 id 是 loseScreen，分數寫進 id loseScore）。兩個畫面上的「再玩一次」按鈕（class 是 againButton）和 Restart Game 按鈕，都要讓分數、生命、波數、敵人速度全部重來，畫面藏起來。</p>
<p><b>③ 不能弄壞：</b>開始畫面、我的太空船、一波一波變難都要跟原本一樣。</p>
<p><b>④ 怎麼檢查：</b>我會贏一次、輸一次，每次都按「再玩一次」。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 2 格＋貼程式</b><br>
    <span class="n">1</span>幾分贏？看第 18 頁的目標<br>
    <span class="n">2</span>輸了要用哪個畫面？看第 18 頁的失敗截圖<br>
    <span class="small">最後一格：貼上<b>最新</b>的程式</span>
  </div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li><code>Ctrl+F</code> 搜尋 <code>winScreen</code>：找得到</li>
      <li>搜尋 <code>waveText</code>、<code>spaceshipImage.src</code>：前面的<b>都還在</b></li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 5 分鐘。學生自己做，老師巡堂。
填空答案：第 1 格 20（想更難可以填 30；不要填 3，測試用第 19 頁的小技巧）；第 2 格選「改用失敗畫面」（選另一個會變橘色：五格的顏色要一致，失敗是紅色畫面）。
AI 常見錯誤：
・贏了以後敵人還在飛 → 回報句：「我打到 20 分，勝利畫面出來了，可是敵人還在飛。我希望遊戲停住。」
・再玩一次後，波數沒有回到 1，或勝利畫面沒藏起來。
・GAME OVER 的字和失敗畫面同時出現：AI 沒拿掉原本畫在遊戲裡的字。
救援 3 的寫法給老師參考：const winScore = 20;，得分後 if (score >= winScore) winGame();，endGame 改成顯示 loseScreen，restartGame() 給 Restart 和兩個 againButton 共用。
-->

---

# STEP 3 檢查：完整遊戲五格

<Step n="3" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.1rem">
  <li><b class="c-start">開始</b>：不按開始，什麼都不動</li>
  <li><b class="c-play">遊玩</b>：能射擊、得分，一波比一波難</li>
  <li><b class="c-win">勝利</b>：到 20 分（測試時 3 分）→ 橘色勝利畫面，遊戲停住</li>
  <li><b class="c-lose">失敗</b>：沒有命 → 紅色失敗畫面</li>
  <li><b>重玩</b>：「再玩一次」→ 分數 0、生命 3、第 1 波</li>
</ul>
<div class="card green" style="font-size:1.05rem;margin-top:.4rem">🎉 五格都打勾 → <b>☁️ Save</b> → 完整遊戲！</div>
<div class="small">😵 卡住 10 分鐘？Fork 救援 3（完成版）：<Fiddle k="rescue3" /></div>
</div>
<div>
  <div class="warn" style="margin-top:0;font-size:1.15rem">🧪 測試時改成 3 分？<br><b>改回 20</b> 再 Save！</div>
  <div class="card orange bug"><b>🪲 壞了？用回報句</b><br>我做了什麼＋看到什麼＋我期待什麼。<br>越改越壞 → 打開上一個版本編號</div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己檢查五格，全部打勾才 Save。
「這就是第 4 堂學的完整遊戲。今天你是自己找出少了哪幾格，再一格一格補上。」
救援 3 是完成版（老師的太空船圖、10 秒一波、20 分贏）。Fork 之後可以把太空船換成自己的網址。
-->

---

# 我的版本：選一個

<Step label="我的版本" actor="me" />

<div class="menu" style="margin-top:-.1rem">
  <div class="card pink"><div class="ico">👾</div><b>大魔王</b><br>第 5 波出現一隻大大的魔王，要打好幾下才會消失</div>
  <div class="card green"><div class="ico">⭐</div><b>補一條命</b><br>每隔幾秒掉下一顆星星，太空船吃到就多一條命</div>
  <div class="card yellow"><div class="ico">🔊</div><b>打中有聲音</b><br>打中外星人「咚」一聲（用第 5 堂上傳的聲音）</div>
  <div class="card"><div class="ico">🛸</div><b>換外星人</b><br>敵人換成別的樣子、別的大小</div>
</div>

<div class="row" style="margin-top:.8rem;gap:.8rem;align-items:stretch">
  <div class="card pink" style="flex:1;margin:0;font-size:1.05rem">☝️ 只選<b>一個</b>，做完、玩過、存好，再選下一個</div>
  <div class="card" style="flex:1;margin:0;font-size:1.05rem">🤔 選之前想一想：加了以後，遊戲變<b>簡單</b>還是變<b>難</b>？</div>
</div>

<style>
.menu { display: grid; grid-template-columns: repeat(4, 1fr); gap: .6rem; }
.menu .card { margin: 0; font-size: 1.05rem; line-height: 1.5; }
.menu .ico { font-size: 2.6rem; text-align: center; }
</style>

<!--
⏱ 2 分鐘。做完 STEP 3（或用救援 3）的同學才做。
問：「大魔王讓遊戲變難還是變簡單？」（難）「補命呢？」（簡單）這是平衡的第一步：太難、太簡單都不好玩（第 13 堂會再學）。
打中有聲音：要用第 5 堂上傳到自己倉庫的聲音（例如 kick-1.wav），在檔案頁的 View raw 上按右鍵複製連結網址。沒有聲音檔的同學選別的。
最容易成功：換外星人、補一條命。
-->

---

# 我的版本 Prompt

<Step label="我的版本" kind="Prompt" actor="me" />

<Choose labels="👾 大魔王|⭐ 補一條命|🔊 打中有聲音|🛸 換外星人">
<div class="opt">
<PromptBox title="🤖 我的版本：大魔王">
<p>我在 JSFiddle 做一個太空射擊遊戲（Space Shooter）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>大魔王。<b>② 怎麼動：</b>到了第 <Ph number>幾</Ph> 波，從上面出現一隻大魔王（比一般外星人大兩倍，用 👹 畫），要打中 <Ph number>幾</Ph> 下才會消失，消失時加 5 分。<b>③ 不能弄壞：</b>開始、一波一波變難、勝利、失敗、再玩一次都要跟原本一樣。<b>④ 怎麼檢查：</b>我會玩到那一波，打大魔王。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>
<div class="opt">
<PromptBox title="🤖 我的版本：補一條命">
<p>我在 JSFiddle 做一個太空射擊遊戲（Space Shooter）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>補命的星星。<b>② 怎麼動：</b>按開始後，每 <Ph number>幾</Ph> 秒從上面隨便一個地方掉下一顆 ⭐，太空船碰到就多一條命，生命最多 <Ph pick="3|5" /> 條。<b>③ 不能弄壞：</b>開始、一波一波變難、勝利、失敗、再玩一次都要跟原本一樣。<b>④ 怎麼檢查：</b>我會去接星星，看 Lives 有沒有變多。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>
<div class="opt">
<PromptBox title="🤖 我的版本：打中有聲音">
<p>我在 JSFiddle 做一個太空射擊遊戲（Space Shooter）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>打中外星人的音效。<b>② 怎麼動：</b>音效網址是 <Ph>貼上你的聲音網址</Ph>。子彈打中外星人就播一次，每次都從頭播，音量 <Ph pick="0.3|0.6|1" />。<b>③ 不能弄壞：</b>開始、一波一波變難、勝利、失敗、再玩一次都要跟原本一樣。<b>④ 怎麼檢查：</b>我會連打三隻外星人，聽每次有沒有聲音。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>
<div class="opt">
<PromptBox title="🤖 我的版本：換外星人">
<p>我在 JSFiddle 做一個太空射擊遊戲（Space Shooter）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>換外星人的樣子。<b>② 怎麼動：</b>敵人不要用 👾，改用 <Ph pick="🛸|👽|☄️|🐙" />，大小<Ph pick="一樣|大一點|小一點" />，碰撞的範圍跟著圖一起變。<b>③ 不能弄壞：</b>開始、一波一波變難、勝利、失敗、再玩一次都要跟原本一樣。<b>④ 怎麼檢查：</b>我會玩一局，看外星人的樣子，打打看。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>
</Choose>

<div class="row" style="margin-top:.5rem;gap:.7rem;font-size:1rem">
  <span class="card pink" style="margin:0">✏️ 填 2 格＋貼程式</span>
  <span class="card green" style="margin:0">🔍 玩到那件事發生，前面的五格都還在</span>
  <span class="card yellow" style="margin:0">壞了？回報句，或打開上一個版本編號</span>
</div>

<!--
⏱ 8 分鐘。學生自己做，老師巡堂。先按上面的按鈕選自己挑的那一張，下面才會出現那一張的 Prompt。
每個 Prompt 都是 2 格＋貼程式；選一個的格子沒有標準答案，選什麼都會變綠色。
大魔王：數字建議第 3 波、打 5 下（第 5 波太後面，很多人玩不到）。
補一條命：建議每 10 秒一顆。
打中有聲音：網址是自己倉庫裡第 5 堂上傳的聲音（View raw 右鍵複製連結網址，網址裡有 /raw/refs/heads/），先在新分頁測過。
換外星人：最簡單，適合時間不多的同學。
做完一個、玩過、Save，還有時間再選一個（再按上面的按鈕換一張）。
-->

---

# 夥伴試玩

<Step label="試玩" actor="pair" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <div style="font-size:1.1rem"><b class="neon">🎮 一人玩，一人看清單打勾</b>，然後交換</div>
<ul class="check" style="font-size:1.08rem;margin-top:.4rem">
  <li><b>完整遊戲</b>：開始／遊玩／勝利／失敗／再玩一次</li>
  <li>不按開始，什麼都不動</li>
  <li>是他自己的太空船</li>
  <li>一波比一波難</li>
  <li>他加了什麼？</li>
</ul>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.15rem">🗣️ 問玩的人：<br>「你在<b>第幾波</b>輸的？」<br>「太難、太簡單，還是剛剛好？」</div>
  <div class="small">每個人還是改自己的遊戲，不要幫對方改。</div>
</div>
</div>

<!--
⏱ 5 分鐘。兩人一組（坐隔壁的），每人玩對方的遊戲約 2 分鐘，看的人打勾，再交換。
最後一個問題很重要：玩的人覺得太難或太簡單，做遊戲的人可以回去「調一調」（第 17 頁），改一個數字再試。
人數單數時，老師當其中一人的夥伴。
-->

---

# 存檔＋繳交

<Step label="交作業" actor="all" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li>測試時改成 3 分？<b class="pink">改回 20</b></li>
    <li>按 <b class="neon">☁️ Save</b>（玩過、沒壞的版本）</li>
    <li>看網址：<b>遊戲編號</b>是你自己的，<b>不是</b>起始遊戲的</li>
    <li><b>Google Classroom</b> → 課堂作業 → <b class="green">第 6 堂：太空射擊完整版</b></li>
    <li><b class="yellow">＋ 新增或建立</b> → <b class="yellow">連結</b> → 貼上網址 → <b>新增連結</b> → <b class="neon">繳交</b> ✅</li>
  </ol>
</div>
<div>
  <div class="card" style="margin-top:0;font-size:1.05rem">💾 你的太空船在 <b>GitHub</b>，你的遊戲在 <b>JSFiddle</b>：換電腦都還在。</div>
</div>
</div>

<!--
⏱ 2 分鐘。上幾堂做過，這裡只是提醒。
最常見的錯：交了起始遊戲的網址（遊戲編號是老師的）。交的是最後一次 Save 的網址。
交完又改了：再 Save，在 Classroom 按「取消繳交」→ 換新網址 → 再繳交。
-->

---

# 分享：我調了哪個數字？

<Step label="分享" actor="all" />

<div class="card orange" style="margin-top:.4rem;font-size:1.35rem;line-height:1.8">
🗣️ 我把＿＿＿＿從＿＿＿改成＿＿＿，<br>結果＿＿＿＿＿＿。<br>我的夥伴覺得：太難／太簡單／剛剛好。
</div>

<div class="card yellow" style="font-size:1.3rem">🎉 我還加了＿＿＿＿</div>

<div class="center q" style="margin-top:.8rem">數字由你決定 · 玩過再調一調</div>

<!--
⏱ 4 分鐘。請 2–3 位同學用句型分享，可以投影他的遊戲玩一下。
先問：「誰改過數字？改了什麼？」稱讚說得出「改了以後有什麼不同」的同學。
再問：「夥伴覺得你的遊戲太難還是太簡單？你會怎麼改？」
最後全班一起念下面那句。
-->

---
hostOnly: true
---

# 下一堂預告

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.4rem;align-items:center">
<div class="center"><div class="shot fit" style="--h:22rem">
  <span class="label tag neon">真實畫面 · 下一堂的遊戲</span>
  <img src="/img/dodge-preview.png" alt="Dodge game">
</div></div>
<div>
  <div class="big">躲避大作戰 🪨</div>
  <div style="font-size:1.25rem;margin-top:.6rem">一個<b class="yellow">新遊戲</b>：<br>不用打敵人，<b class="pink">躲開</b>就好！<br>石頭從天上亂掉，<br>撐過 30 秒就贏。</div>
  <div class="stages" style="margin-top:.8rem;font-size:.9rem">
    <div class="s1">開始</div><div class="s2">遊玩</div><div class="s3">勝利</div><div class="s4">失敗</div><div class="s5">重玩</div>
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。這一頁只在老師版出現。
「下次做一個新遊戲：躲避大作戰。不用打敵人，石頭從天上亂掉，你只要躲開，撐過 30 秒就贏。怎樣算贏，跟今天不一樣喔。」
-->
