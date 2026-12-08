---
theme: default
title: 發布我的遊戲：一個誰都能玩的網址
info: |
  國小 Vibe Coding 遊戲課第 12 堂：從第 8–11 堂選一個自己的遊戲，請 AI 把 JSFiddle 的三格合成一個 HTML 檔案（遊戲不能變），放上 GitHub Pages，在 iPad 上用手指玩；說出 fiddle 連結和 Pages 連結的差別；公開網址不放真名。
colorSchema: dark
layout: default
transition: slide-left
mdc: true
aspectRatio: 16/9
fonts:
  provider: none
---

# 發布我的遊戲：一個誰都能玩的網址

<div class="cols" style="grid-template-columns:3fr 2fr;align-items:center;margin-top:.6rem">
<div>
  <div class="tag green" style="font-size:.9rem">第 12 堂</div>
  <div class="big">把你的遊戲變成<br><span class="yellow">一個網址</span>，iPad 也能玩 🌐</div>
  <div class="row" style="justify-content:flex-start;gap:.5rem;margin-top:1.2rem">
    <span class="tag neon">🍳 JSFiddle</span>
    <span class="tag green">🍱 HTML 檔案</span>
    <span class="tag">☁️ GitHub Pages</span>
    <span class="tag pink">📱 iPad</span>
    <span class="tag orange">🤖 換程式的形狀</span>
  </div>
  <p class="small" style="margin-top:1.2rem">國小 Vibe Coding 遊戲課 · JSFiddle ＋ AI ＋ GitHub</p>
</div>
<div class="center">
  <div class="shot fit" style="--h:12rem">
    <span class="label tag">示意圖 · 電腦模擬 iPad</span>
    <img src="/img/ipad-game-jump.png" alt="The platformer game as one HTML file, on an iPad-sized screen">
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。「今天不做新遊戲。你們已經做了四個遊戲，今天選一個最好的，把它變成一個網址：家人用手機、iPad 打開就能玩。」

【課前準備，第一次用這份投影片一定要看】
1. 學生每人一台 iPad，已登入學校 Google 帳號、能開 Classroom（老師 2026-12-08 確認）。上課前請學生把 iPad 充電、放桌上。
2. Google Classroom 建立作業「第 12 堂：發布我的遊戲」，說明寫「附上兩個連結：GitHub Pages 網址、JSFiddle 網址（有版本編號）；設計卡選填」。
3. 自己先做一次全流程（用老師的 space_shooter 倉庫或另開一個測試倉庫）：合成 → Create new file index.html → Settings → Pages → Visit site → iPad 打開。順便確認 GitHub 的按鈕名稱跟第 9、10、13、15、20 頁一樣（GitHub 常常改畫面）。記下第一次開 Pages 等了幾分鐘。
4. 用自己的 iPad 拍兩張真正的照片換掉示意圖：iPad 打開 fiddle（第 2 頁 ipad-fiddle.png）、iPad 打開 Pages 遊戲（第 1、17 頁）。現在的圖是用電腦模擬 iPad 大小截的。
5. 救援站（第 24 頁）：第 8 堂翻牌的完整版 fiddle 還沒建立，請建好後把網址填進 12-github-pages/fiddles.json 的 memory。其他三個已經填好。
6. 學生的 GitHub 帳號都是暱稱（老師確認過），所以網址裡沒有真名。

救援 fiddle（完整版）：

記憶翻牌 [[fiddle:memory]]

問答闖關 [[fiddle:quiz]]

迷宮尋寶 [[fiddle:maze]]

跳跳平台 [[fiddle:jump]]
-->

---

# iPad 上玩玩看我的 fiddle

<Step label="暖身" actor="me" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li>拿出 <b class="yellow">iPad</b>，打開 <b>Google Classroom</b></li>
    <li>點第 8、9、10 或 11 堂的作業（哪一堂都可以）</li>
    <li>點你交的 <b class="neon">jsfiddle.net/…</b> 連結</li>
    <li>試著<b>用手指玩</b>：能按「開始」嗎？看得到整個遊戲嗎？</li>
  </ol>
  <div class="card yellow center" style="margin-top:.8rem"><span class="q" style="font-size:1.45rem">❓ 程式擠滿畫面，遊戲只剩一小塊……<br>家人要怎麼玩你的遊戲？</span></div>
</div>
<div class="center">
  <div class="shot fit" style="--h:19rem">
    <span class="label tag">示意圖</span>
    <img src="/img/ipad-fiddle.png" alt="JSFiddle on an iPad-sized screen: code panes fill the screen, the game is small and cut off">
    <div class="hl" style="left:72%;top:54%;width:27%;height:34%"></div>
    <div class="hl-note" style="left:52%;top:89%">🎮 遊戲在這裡，被切掉了</div>
  </div>
  <div class="small" style="margin-top:1.6rem">用電腦模擬 iPad 大小打開 fiddle 的截圖</div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己在 iPad 上試，老師巡堂。不用玩完，30 秒就好。
「為什麼我們上課都用筆電，不用 iPad？」→ 讓學生自己發現：iPad 打開 JSFiddle，程式窗格把畫面塞滿、遊戲很小或被切掉、有時候按 Run 也不好按、廣告擋住。
問：「如果你想給阿公阿嬤玩，傳這個網址給他們，他們會怎樣？」（看到一堆程式、不知道要按哪裡）
連結從哪裡來：Classroom 舊作業裡就有自己交過的 fiddle 網址，不用另外傳。
常見狀況：Classroom App 點連結會問要用哪個 App 開 → 選 Safari 或 Chrome。找不到舊作業 → 在「課堂作業」往下捲。
右圖是用電腦模擬 iPad 大小截的，不是真正的 iPad；你課前拍的照片可以換掉它（第 1 頁準備第 4 點）。
-->

---

# JSFiddle 遊戲 vs HTML 遊戲

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.1rem;gap:1.4rem">
  <div class="card" style="margin:0">
    <div class="row" style="justify-content:space-between;margin:0"><b class="neon" style="font-size:1.4rem">🍳 JSFiddle ＝ 廚房</b><span class="tag">示意圖</span></div>
    <div class="panes">
      <div class="p-html">HTML<br><span>有什麼</span></div>
      <div class="p-css">CSS<br><span>長怎樣</span></div>
      <div class="p-js">JS<br><span>怎麼動</span></div>
    </div>
    <div style="font-size:1.1rem;line-height:1.6">🥣 材料<b>分三格</b>放<br>✏️ 看得到程式、可以改：<b>做菜的地方</b><br>💻 要用電腦，<b class="pink">iPad 跑不好</b></div>
  </div>
  <div class="card green" style="margin:0">
    <div class="row" style="justify-content:space-between;margin:0"><b class="green" style="font-size:1.4rem">🍱 HTML 檔案 ＝ 便當</b><span class="tag">示意圖</span></div>
    <div class="bento">
      <div class="b-name">📄 index.html</div>
      <div class="b-in"><span class="p-css">CSS</span><span class="p-html">HTML</span><span class="p-js">JS</span></div>
    </div>
    <div style="font-size:1.1rem;line-height:1.6">📦 全部裝在<b>一個檔案</b><br>🎮 打開就是遊戲：<b>吃飯的地方</b><br>📱 手機、iPad、電腦<b class="green">都能玩</b></div>
  </div>
</div>

<div class="card yellow center" style="margin-top:.7rem;font-size:1.25rem">今天：把廚房的菜<b>裝進便當</b>（一個檔案）→ 放到 <b class="green">GitHub Pages</b> → 誰都拿得到</div>

<style>
.panes { display: grid; grid-template-columns: repeat(3, 1fr); gap: .4rem; margin: .5rem 0; }
.panes > div, .b-in > span { text-align: center; font-weight: 900; color: #000; padding: .4rem .2rem; border: 3px solid #000; }
.panes span { font-size: .9rem; font-weight: 700; }
.p-html { background: #ffa94d; } .p-css { background: #5ef2ff; } .p-js { background: #ffe45e; }
.bento { border: 4px solid var(--green); margin: .5rem 0; background: #0a1a12; }
.b-name { background: var(--green); color: #000; font-weight: 900; padding: .1rem .5rem; }
.b-in { display: flex; flex-direction: column; gap: .3rem; padding: .4rem; }
</style>

<!--
⏱ 3 分鐘。「JSFiddle 像廚房：材料分三格放（HTML 是有什麼東西、CSS 是長怎樣、JavaScript 是怎麼動），我們在這裡做菜、試味道。廚房要用大桌子，所以要用筆電。」
「但是客人不會進廚房吃飯。要給別人吃，就要裝成便當：一個盒子，什麼都在裡面，打開就能吃。這個便當就是 HTML 檔案。」
「便當做好了，放在哪裡讓大家拿？GitHub Pages：它會給你的便當一個網址。」
可以問：「哪一個看得到程式？」（廚房）「哪一個 iPad 好用？」（便當）
第 1 堂學過：HTML 有什麼、CSS 長怎樣、JS 怎麼動；這裡只是提醒。
-->

---

# 今天的路線圖

<div class="card orange" style="margin-top:.1rem;font-size:1.2rem">🤖 <b>今天跟 AI 學：</b>請 AI 換程式的<b class="yellow">形狀</b>（三格 → 一個檔案），<b>遊戲一點都不能變</b></div>

<div class="flow road" style="margin-top:.8rem">
  <div class="card"><div class="tag neon">選遊戲</div><div class="ico">🎮</div><div>第 8–11 堂<br>選一個</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 1</div><div class="ico">🍱</div><div>合成一個檔案<br>放上 GitHub</div><div class="pf">✏️ 填 5 格＋貼 3 段</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 2</div><div class="ico">🌐</div><div>打開 Pages<br>拿到網址</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 3</div><div class="ico">📱</div><div>iPad 試玩<br>修一個、再發布</div><div class="pf">✏️ 四格自己寫</div></div>
  <div class="arrow-r">➜</div>
  <div class="card green"><div class="tag green">交作業</div><div class="ico">🔗🔗</div><div>Pages 網址<br>＋ fiddle 網址</div></div>
</div>
<div class="small" style="margin-top:.5rem">小圖示都是示意 · 改程式還是在 JSFiddle；GitHub 只放「裝好的便當」</div>

<style>
.road .card { padding: .35rem; font-size: 1.05rem; font-weight: 900; }
.road .ico { font-size: 2.6rem; line-height: 4.2rem; }
.road .pf { margin-top: .25rem; background: var(--pink); color: #000; font-size: .95rem; }
.road .arrow-r { font-size: 1.2rem; }
</style>

<!--
⏱ 2 分鐘。先念橘色那一行：「以前請 AI 改遊戲。今天請 AI 改程式的『形狀』：三格變一個檔案，遊戲完全一樣。這也是一種很重要的跟 AI 合作：叫它做事，也要叫它不要亂改。」
從左到右：選一個遊戲 → STEP 1 合成、放上 GitHub（今天最難，新的按鈕最多）→ STEP 2 打開 Pages 拿到網址 → STEP 3 iPad 玩、夥伴試玩、修一個地方、再發布一次 → 交兩個網址。
強調：「改遊戲還是在 JSFiddle 改。GitHub 只放裝好的便當。」
-->

---

# 選一個遊戲

<Step label="選遊戲" actor="me" />

<div class="cols" style="grid-template-columns:1.15fr 1fr;margin-top:-.2rem;gap:1.1rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li><b>筆電</b>打開 Classroom → 第 8–11 堂的作業</li>
    <li>點你交的 fiddle 網址 → 按 <b>Run</b></li>
    <li>玩一次：五格都能玩到嗎？</li>
    <li>四個裡面選<b class="yellow">最完整</b>的一個</li>
    <li>看網址：<b>遊戲編號</b>是你自己的</li>
  </ol>
  <div class="stages" style="margin-top:.5rem;font-size:1rem"><div class="s1">🏁 開始</div><div class="s2">🎮 遊玩</div><div class="s3">🏆 勝利</div><div class="s4">💥 失敗</div><div class="s5">↻ 重玩</div></div>
  <div class="warn" style="font-size:1.02rem;margin-top:.6rem">😵 找不到、壞掉、還沒做完？→ 翻到<b>第 24 頁救援站</b>，Fork 那個遊戲的完整版</div>
</div>
<div class="games">
  <div><img src="/img/game-memory.png" alt="Memory match"><b>第 8 堂 記憶翻牌</b></div>
  <div><img src="/img/game-quiz.png" alt="Quiz"><b>第 9 堂 問答闖關</b></div>
  <div><img src="/img/game-maze.png" alt="Maze"><b>第 10 堂 迷宮尋寶</b></div>
  <div><img src="/img/game-jump.png" alt="Platformer"><b>第 11 堂 跳跳平台</b></div>
</div>
</div>
<div class="small" style="margin-top:.1rem">右邊四張是<b>真實畫面</b>（老師的完整版）</div>

<style>
.games { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; }
.games > div { border: 3px solid #fff; box-shadow: 4px 4px 0 #000; background: #0c1130; text-align: center; }
.games img { height: 6.6rem; width: 100%; object-fit: cover; object-position: top; display: block; }
.games b { font-size: .95rem; display: block; padding: .1rem; }
</style>

<!--
⏱ 4 分鐘。學生自己做。「四個遊戲裡，選一個你最想給家人玩、而且最完整的。」
「最完整」＝完整遊戲五格都能玩到：開始、遊玩、勝利、失敗、再玩一次。一格壞掉的，先不要選它（今天不是修大 bug 的時間）。
最常見：交的是舊版本（版本編號比較小）→ 打開後看看是不是最後一版，可以把網址最後的數字改大試試看。
找不到、全部都沒做完、或交的是老師的網址（遊戲編號是起始遊戲的）→ 翻到第 24 頁救援站，Fork 那一堂的完整版，再按 ☁️ Save。
今天的改動都在這一個 fiddle 裡做，記得最後 Save。
-->

---

# 介紹我的遊戲

<Step label="設計卡" actor="pair" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="📝 我的遊戲設計卡">
<p>我的遊戲是<Ph pick="記憶翻牌|問答闖關|迷宮尋寶|跳跳平台" />。</p>
<p><b>目標：</b><Ph>要做到什麼？</Ph></p>
<p><b>規則：</b><Ph>可以做什麼、不能做什麼？</Ph></p>
<p><b>挑戰：</b><Ph>什麼讓它變難？</Ph></p>
<p><b>回饋：</b><Ph>我做了事，遊戲怎麼回答？</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 5 格</b>（寫你選的那個遊戲）<br>
    <span class="n">1</span>選一個遊戲<br>
    <span class="n">2</span>–<span class="n">5</span>每格幾個字就好
  </div>
  <div class="card" style="font-size:1rem"><b>💡 例子：跳跳平台</b><br>
    <b class="neon">目標</b> 拿到第 2 關的 🏁<br>
    <b class="green">規則</b> 站在地上才能跳<br>
    <b class="pink">挑戰</b> 洞、👾、60 秒<br>
    <b class="orange">回饋</b> 🪙 +1、❤️ 少一顆</div>
  <div class="card yellow" style="font-size:1.02rem">👫 照卡片<b>念給夥伴聽</b>，再交換<br><span class="small">📋 先不用按：第 22 頁交作業時再複製</span></div>
</div>
</div>

<!--
⏱ 4 分鐘。先自己填（2 分鐘），再兩人一組念給對方聽（各 1 分鐘）。
這張卡不是給 AI 的，是幫你介紹自己的遊戲，也是老師看大家記不記得遊戲設計四個字。格子填好會變綠色；答案會留在這一頁（同一個分頁沒關掉就在），第 22 頁交作業時回來按 📋 複製，貼到 Classroom 的設計卡欄位（選填）。
參考答案（學生寫自己的話就好）：
・記憶翻牌：目標 找到全部的對；規則 一次翻兩張；挑戰 步數限制；回饋 翻開、配對的留著
・問答闖關：目標 答完全部題目；規則 選一個答案；挑戰 3 顆愛心；回饋 ✔／✘、分數、星星
・迷宮尋寶：目標 走到出口；規則 牆擋住、鑰匙開門；挑戰 更難的地圖；回饋 撿到鑰匙、門打開
・跳跳平台：右邊的例子
夥伴聽完說一句：「你的挑戰是……，我覺得……」。說不出來的格子，就是等一下試玩時要特別看的地方。
-->

---

# STEP 1 目標：三格合成一個檔案

<Step n="1" kind="目標" actor="all" />

<div style="display:flex;align-items:center;justify-content:center;gap:1rem;margin-top:-.3rem">
  <div class="card" style="margin:0;width:15rem"><span class="tag">示意圖</span> <b>現在：三格</b>
    <div class="m3"><div class="p-html">HTML 窗格</div><div class="p-css">CSS 窗格</div><div class="p-js">JavaScript 窗格</div></div>
  </div>
  <div class="center"><div class="big yellow">➜</div><div class="small">🤖 AI</div></div>
  <div class="card green" style="margin:0;width:19rem"><span class="tag">示意圖</span> <b>完成：一個檔案</b>
    <div class="m1">
      <code>&lt;!DOCTYPE html&gt;</code>
      <div class="p-css"><code>&lt;style&gt;</code> CSS 放這裡 <code>&lt;/style&gt;</code></div>
      <div class="p-html">HTML 放這裡</div>
      <div class="p-js"><code>&lt;script&gt;</code> JS 放這裡 <code>&lt;/script&gt;</code></div>
      <code>&lt;/html&gt;</code>
    </div>
  </div>
</div>

<div class="row" style="margin-top:.6rem;gap:.6rem;align-items:stretch;font-size:1.02rem">
  <div class="card green" style="flex:1.6;margin:0"><b>✅ 你會看到</b><br>AI 給你<b>一個完整的 HTML 檔案</b>：CSS 在 <b>style</b> 標籤裡、JavaScript 在 <b>script</b> 標籤裡；打開玩，<b>跟 fiddle 一模一樣</b></div>
  <div class="card pink" style="flex:1.2;margin:0"><b>❌ 不能發生</b><br><b>遊戲變了</b>（規則、畫面、按鈕）；少一段；寫「其餘不變」</div>
  <div class="card" style="flex:1;margin:0"><b>⏭️ 接著</b><br>放進 GitHub 的 <code>index.html</code>（第 9–10 頁）</div>
</div>

<style>
.m3 { display: flex; flex-direction: column; gap: .3rem; margin-top: .4rem; }
.m3 > div, .m1 > div { color: #000; font-weight: 900; padding: .3rem .5rem; border: 3px solid #000; font-size: 1rem; }
.m1 { display: flex; flex-direction: column; gap: .25rem; margin-top: .4rem; font-size: 1rem; }
.m1 > code { align-self: flex-start; }
.m1 > div code { color: #000; background: #ffffff88; }
.p-html { background: #ffa94d; } .p-css { background: #5ef2ff; } .p-js { background: #ffe45e; }
</style>

<!--
⏱ 2 分鐘。「STEP 1 就是做便當：三格合成一個檔案。」
指右邊：「一個 HTML 檔案裡，CSS 放在 style 標籤裡，JavaScript 放在 script 標籤裡。不用記，只要認得：style 裝 CSS、script 裝 JavaScript。」
最重要的是粉紅色卡：遊戲不能變。「AI 有時候會『順便』幫你改東西、或是偷懶寫『其餘不變』。我們要它原封不動。」
這一頁的綠色和粉紅色卡，就是下一頁 Prompt 的答案：① 合成一個 HTML 檔案 ② CSS 放 style、JS 放 script ③ 遊戲的什麼不能變 ④ 怎麼檢查。
-->

---

# STEP 1 Prompt：合成一個檔案

<Step n="1" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 1：三格 → 一個檔案">
<p>我在 JSFiddle 做了一個遊戲，程式分成 HTML、CSS、JavaScript 三格。我想把它放到 GitHub Pages，讓 iPad 和手機也能玩。</p>
<p><b>① 加什麼：</b>把三格<Ph pick="合成一個 HTML 檔案|加一個新關卡|換一個主題" answer="合成一個 HTML 檔案" />。</p>
<p><b>② 怎麼動：</b>CSS 放進<Ph pick="style 標籤|script 標籤" answer="style 標籤" />，JavaScript 放進<Ph pick="style 標籤|script 標籤" answer="script 標籤" />。</p>
<p><b>③ 不能弄壞：</b><Ph>什麼不能變？</Ph>都要跟原本一模一樣，不要改任何程式。</p>
<p><b>④ 怎麼檢查：</b>我會<Ph>怎麼檢查？</Ph></p>
<p>請給我「一個完整的 HTML 檔案」，從 &lt;!DOCTYPE html&gt; 開始到 &lt;/html&gt; 結束，不要省略任何部分。</p>
<p>HTML 窗格：<Ph code="html">貼上 HTML 窗格</Ph></p>
<p>CSS 窗格：<Ph code="css">貼上 CSS 窗格</Ph></p>
<p>JavaScript 窗格：<Ph code>貼上 JavaScript 窗格</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0;font-size:1rem"><b>✏️ 填 5 格＋貼 3 段</b>（答案在第 7 頁）<br>
    <span class="n">1</span>–<span class="n">3</span>選一個（選對才變綠）<br>
    <span class="n">4</span>什麼不能變？<br>
    <span class="n">5</span>怎麼檢查？
  </div>
  <div class="card" style="font-size:1rem"><b>📋 每一格都這樣貼</b><br>點 JSFiddle 的窗格 → <code>Ctrl+A</code> → <code>Ctrl+C</code><br>→ 點左邊同名的粉紅框 → <code>Ctrl+V</code></div>
  <div class="card green" style="font-size:1rem">🔍 AI 的回答：開頭是 <code>&lt;!DOCTYPE html&gt;</code>、最後是 <code>&lt;/html&gt;</code>；中間找得到 <code>&lt;style&gt;</code> 和 <code>&lt;script&gt;</code></div>
</div>
</div>

<!--
⏱ 8 分鐘。學生自己做，老師先投影示範貼第一格（HTML 窗格）。
填空答案：1「合成一個 HTML 檔案」2「style 標籤」3「script 標籤」（選錯會變橘色）4 例：「遊戲的規則、畫面、按鈕」「整個遊戲」5 例：「打開檔案，玩到開始、勝利、失敗、重玩」。
三段程式：最容易錯的是 Ctrl+A 沒有先點窗格裡面，結果全選了整個網頁。要先點一下窗格的程式，再 Ctrl+A。三個粉紅框各貼一段，貼好會變綠色。
按 📋 複製 → 到 ChatGPT 或 Gemini 開一個新對話 → Ctrl+V → 送出。回答很長，要等一下。
AI 常見錯誤：
・只給一部分、寫「其餘不變」「（這裡放原本的程式）」→ 回它：「請給我完整的檔案，不要省略任何部分。」
・順便改了遊戲（換顏色、加功能）→ 第 15 頁玩的時候會發現；回它：「遊戲變了，請完全照我給的三格合成，不要改任何程式。」
・多加了外部的網址（字型、程式庫）通常沒關係；遊戲不能玩再說。
複製 AI 的回答：用程式框右上角的「複製」按鈕（ChatGPT 叫 Copy code、Gemini 是複製圖示），不要自己用滑鼠選，容易少一段。
AI 合不起來、額度用完：第 24 頁救援站有已經合好的檔案（📋 複製整個 HTML 檔）。
-->

---

# STEP 1 步驟：開一個新檔案

<Step n="1" kind="步驟" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.15fr;margin-top:-.3rem;gap:1.1rem">
<div>
  <ol class="steps" style="font-size:1.08rem">
    <li><b>複製 AI 的檔案</b>：程式框右上角的「複製」</li>
    <li>新分頁打開 <b>github.com</b> → 你的 <code>space_shooter</code> 倉庫</li>
    <li>按 <b class="yellow">Add file ▾</b> → <b class="yellow">Create new file</b></li>
    <li>上面的檔名框打：<code class="pink">index.html</code></li>
    <li>點下面的大框 → <code>Ctrl+V</code> 貼上</li>
  </ol>
  <div class="warn" style="font-size:1.02rem;margin-top:.5rem">⚠️ 檔名：<b>全部小寫</b>、沒有空格<br><code>i n d e x . h t m l</code></div>
</div>
<div>
  <div class="shot">
    <span class="label tag neon" style="left:.6rem;right:auto">真實畫面</span>
    <img src="/img/gh-add-file.png" alt="GitHub repository page with the Add file button outlined">
    <div class="hl" style="left:85%;top:-2%;width:15%;height:26%"></div>
  </div>
  <div class="small" style="margin-top:.4rem">上：<b>真實畫面</b>（GitHub 說明文件的範例倉庫）· 下：示意圖</div>
  <div style="margin-top:1.2rem"><GhNew step="name" /></div>
</div>
</div>

<!--
⏱ 4 分鐘。全班一起：第一次用 Create new file，老師投影一步一步做，學生跟著做。
第 3 堂學過倉庫和 Add file → Upload files；這次選上面那個 Create new file（新的）。
右上的真實畫面是 GitHub 說明文件的範例倉庫（octo-repo），學生看到的是自己的 space_shooter，按鈕在同一個位置。下面是示意圖（要登入才看得到，無法截圖）。
檔名一定要是 index.html：GitHub Pages 打開網址時會先找叫 index.html 的檔案當首頁，所以第 15 頁一按 Visit site 就是遊戲，不用打檔名。
最常錯：
・打成 Index.html、index.HTML、index .html（有空格）、index.html.txt → 第 11 頁檢查會發現。
・沒有點大框就 Ctrl+V，貼到檔名框裡 → Ctrl+Z 復原，點下面的大框再貼。
・找不到 Add file：沒登入，或打開的是別人的倉庫（例如老師的）。網址應該是 github.com/你的帳號/space_shooter。
・倉庫名字不是 space_shooter（第 3 堂取別的名字）也可以，用自己那一個就好，之後網址的倉庫名字跟著換。
-->

---

# STEP 1 步驟：存進倉庫

<Step n="1" kind="步驟" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.15fr;margin-top:-.3rem;gap:1.1rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li>按右上綠色的 <b class="green">Commit changes...</b></li>
    <li>小視窗：選 <b>Commit directly to the main branch</b>（通常已經選好）</li>
    <li>再按一次綠色的 <b class="green">Commit changes</b></li>
    <li>回到倉庫：看到 <code>index.html</code> ✅</li>
  </ol>
  <div class="card green" style="font-size:1.1rem;margin-top:.6rem">💾 <b>Commit</b> ＝ 存進倉庫<br><span class="small">像 JSFiddle 的 ☁️ Save；第 3 堂上傳圖片時也按過</span></div>
</div>
<div>
  <GhNew step="commit" />
</div>
</div>

<!--
⏱ 3 分鐘。全班一起，老師投影同步做。第 3 堂上傳圖片時按過 Commit changes，這次一樣。
小視窗有兩個選項：一定要選 Commit directly to the main branch（直接存進 main）。如果選到 Create a new branch，按鈕會變成 Propose changes，檔案不會出現在 main，Pages 也看不到 → 按 Cancel，改選上面那個。
Commit message 不用改（GitHub 會自動寫 Create index.html）。
右圖是示意圖；課前請對照真正的 GitHub 畫面（GitHub 常改按鈕的字）。
-->

---

# STEP 1 檢查

<Step n="1" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.15fr 1fr;margin-top:-.3rem;gap:1.1rem">
<div>
<ul class="check" style="font-size:1.06rem">
  <li>倉庫的檔案列表有 <b>📄 index.html</b></li>
  <li>點進去：第 1 行是 <code>&lt;!DOCTYPE html&gt;</code></li>
  <li>拉到最下面：最後是 <code>&lt;/html&gt;</code></li>
  <li>檔名<b>全小寫</b>，沒有多出 <code>.txt</code></li>
</ul>
<table class="sym" style="font-size:1rem;margin-top:.4rem">
  <tr><th>你看到</th><th>怎麼辦</th></tr>
  <tr><td>最後不是 <code>&lt;/html&gt;</code></td><td>AI 沒寫完：「請給我完整的檔案」→ ✏️ 換掉</td></tr>
  <tr><td>檔名打錯</td><td>點檔案 → ✏️ → 上面檔名框改 → Commit</td></tr>
  <tr><td>README 變成遊戲程式</td><td>貼錯地方了：舉手，老師幫你改回來</td></tr>
</table>
</div>
<div>
  <GhNew step="done" />
</div>
</div>

<!--
⏱ 4 分鐘。學生自己檢查，老師巡堂看每個人的檔案列表。
「最後是 </html>」最重要：AI 回答太長時常常斷掉。斷掉的話回 AI 說「你沒有寫完，請給我完整的檔案」，再複製一次，用第 20 頁的方法（✏️ Edit → Ctrl+A → Ctrl+V → Commit）換掉。
檔名改法：打開 index.html → 右上 ✏️ → 編輯畫面上面的檔名框可以改 → Commit changes。
README 被改：學生在 README 頁面按了 ✏️ 貼上。老師幫忙：打開 README → History，或直接把內容改回一行「# space_shooter」再 Commit（README 的內容不重要）。
做完的人先看下一頁。
-->

---

# STEP 2 目標：打開 GitHub Pages

<Step n="2" kind="目標" actor="all" />

<div class="card" style="margin-top:-.1rem"><span class="tag">示意圖</span> <b>你的遊戲網址</b>
  <div class="url">
    <span class="u-s">https://</span><span class="u-a">你的帳號</span><span class="u-s">.github.io/</span><span class="u-r">space_shooter</span><span class="u-s">/</span>
  </div>
  <div class="url-notes">
    <div class="yellow">⬆️ 你的 GitHub 帳號<br><span class="small">（網址裡會變小寫）</span></div>
    <div class="green">⬆️ 你的倉庫<br><span class="small">第 3 堂建的</span></div>
    <div class="neon">打開就是 <code>index.html</code><br><span class="small">首頁，不用寫</span></div>
  </div>
</div>

<div class="row" style="margin-top:.5rem;gap:.6rem;align-items:stretch;font-size:1.05rem">
  <div class="card green" style="flex:1.4;margin:0"><b>☁️ GitHub Pages</b>＝GitHub 幫你把倉庫<b>變成網站</b>：每個人都有一個 <code>github.io</code> 網址</div>
  <div class="card yellow" style="flex:1.2;margin:0"><b>✅ 你會看到</b><br>打開網址，<b>直接就是你的遊戲</b>，沒有程式窗格</div>
  <div class="card pink" style="flex:1;margin:0"><b>⏳ 要等</b><br>第一次打開 Pages 要等 1–2 分鐘</div>
</div>

<style>
.url { margin: .5rem 0 .2rem; font-family: ui-monospace, Consolas, monospace; font-size: 1.7rem; font-weight: 900; white-space: nowrap; }
.u-s { color: #fff; } .u-a { color: #000; background: var(--yellow); padding: 0 .3rem; } .u-r { color: #000; background: var(--green); padding: 0 .3rem; }
.url-notes { display: grid; grid-template-columns: 1.2fr 1.2fr 1fr; gap: .5rem; font-weight: 900; font-size: 1.05rem; }
</style>

<!--
⏱ 2 分鐘。「倉庫裡已經有便當了，可是現在只有在 GitHub 上看得到程式。要讓它變成一個『打開就能玩』的網址，就要打開 GitHub Pages。」
指網址：黃色是自己的帳號、綠色是倉庫名字。index.html 是首頁，所以網址最後不用寫它。
可以問：「全班的網址哪裡一樣、哪裡不一樣？」（github.io 和 space_shooter 一樣，帳號不一樣）
GitHub 帳號有大寫的人：網址裡的帳號會變成全部小寫，這是正常的。
-->

---

# STEP 2 步驟：設定 Pages

<Step n="2" kind="步驟" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.25fr;margin-top:-.3rem;gap:1rem">
<div>
  <ol class="steps" style="font-size:1.08rem">
    <li>倉庫上方按 <b class="yellow">⚙️ Settings</b></li>
    <li>左邊選單往下，<b>Code and automation</b> 下面按 <b class="yellow">Pages</b></li>
    <li><b>Branch</b>：<b>None ▾</b> 改成 <b class="yellow">main</b></li>
    <li>旁邊的資料夾是 <b>/ (root)</b>（通常已經是）</li>
    <li>按 <b class="green">Save</b> → 等 1–2 分鐘</li>
  </ol>
</div>
<div class="pgs">
  <div class="shot"><span class="label tag neon">真實畫面</span><img src="/img/gh-settings-tab.png" alt="Repository tabs with Settings outlined"><div class="hl" style="left:89%;top:52%;width:11%;height:40%"></div></div>
  <div class="row" style="gap:.8rem;flex-wrap:nowrap;align-items:flex-start;margin-top:.2rem">
    <div class="side"><span class="tag">示意圖</span><div class="small" style="color:#59636e">Code and automation</div><div>Branches</div><div>Actions</div><div>Webhooks</div><div class="hot">📄 Pages</div></div>
    <div class="shot" style="flex:1"><span class="label tag neon">真實畫面</span><img src="/img/gh-pages-branch.png" alt="Pages settings: Branch menu None and Save button"><div class="hl" style="left:0%;top:56%;width:18%;height:42%"></div><div class="hl-note" style="left:0%;top:104%">None → main</div></div>
  </div>
  <div class="small" style="margin-top:1.6rem">真實畫面：GitHub 說明文件的範例倉庫；中間的選單是示意圖</div>
</div>
</div>

<style>
.pgs { display: flex; flex-direction: column; gap: .6rem; }
.side { background: #fff; color: #1f2328; font-size: .9rem; padding: .3rem .6rem; border: 4px solid #fff; box-shadow: 6px 6px 0 #000; min-width: 9.5rem; line-height: 1.6; }
.side .tag { font-size: .55rem; }
.side .hot { outline: 4px solid var(--pink); outline-offset: 1px; font-weight: 700; }
</style>

<!--
⏱ 4 分鐘。全班一起：第一次打開 Pages，老師投影一步一步做，學生跟著做。
Settings 在倉庫最上面那一排分頁的最右邊；筆電螢幕小的話，Settings 可能被收到「⋯」裡面。
左邊選單很長，Pages 在 Code and automation 那一區（往下捲一點）。
Branch 選 main、資料夾 / (root) → Save。上面會出現「GitHub Pages source saved」之類的字。
右邊兩張是 GitHub 說明文件的真實畫面（範例倉庫），中間的選單是示意圖。
常見狀況：
・Settings 裡沒有 Pages 或不能選：倉庫是 Private（免費帳號的 Private 倉庫不能用 Pages）→ Settings → General 最下面 Change visibility → Public。第 3 堂建倉庫時選的是 Public，通常沒問題。
・找不到 Settings：不是自己的倉庫。
按完 Save 就去下一頁：等的時間剛好想一個重要的問題。
-->

---

# 公開的網址：誰都看得到

<Step label="等一等" actor="all" />

<div class="card yellow center" style="margin-top:-.1rem"><span class="q">❓ 誰可以打開你的 Pages 網址？</span></div>

<div class="row" style="gap:.8rem;margin-top:.5rem;align-items:stretch;flex-wrap:nowrap">
  <div class="card green" style="flex:1;margin:0"><b class="green" style="font-size:1.2rem">✅ 可以放</b><br>😎 暱稱<br>🎮 遊戲名字<br>🐸 emoji、自己畫的圖</div>
  <div class="card pink" style="flex:1.3;margin:0"><b class="pink" style="font-size:1.2rem">❌ 不要放</b><br>🙅 真名、學校、班級<br>📷 自己或朋友的照片<br>🏠 住址、電話、密碼</div>
  <div class="card" style="flex:1.3;margin:0"><b class="neon" style="font-size:1.2rem">🔍 檢查你的遊戲</b><br>開始畫面、勝利畫面、失敗畫面有沒有你的<b>真名</b>？<br><span class="small">有 → STEP 3 請 AI 換成暱稱</span></div>
</div>

<div class="center q" style="margin-top:.8rem;font-size:1.5rem">🌐 公開 ＝ <b class="pink">全世界</b>有網址的人都看得到</div>

<!--
⏱ 4 分鐘（剛好是等 Pages 準備好的時間）。
先問：「誰可以打開你的 Pages 網址？」讓學生猜：家人？同學？老師？→「全世界任何拿到網址的人都可以，連你不認識的人也可以。你傳給阿嬤，阿嬤可以再傳給她的朋友。」
「所以網址和遊戲裡，只放暱稱，不放真名、學校、照片。」大家的 GitHub 帳號已經是暱稱了（老師確認過）。
其實 fiddle 網址也是公開的，只是平常只有老師和自己會打開。
請學生打開自己的 fiddle，看看開始畫面、勝利畫面有沒有寫真名（有的同學在第 9 堂問答的題目裡寫了自己的名字或學校）。有的話：STEP 3 的「修一個地方」就修這個。
-->

---

# STEP 2 檢查：打開我的網址

<Step n="2" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1fr 1.15fr;margin-top:-.3rem;gap:1.1rem">
<div>
  <ol class="steps" style="font-size:1.08rem">
    <li>回到 Settings → Pages，按 <code>F5</code> 重新整理</li>
    <li>看到 <b>Your site is live at …</b> → 按 <b class="yellow">Visit site</b></li>
    <li>遊戲出現了！玩五格：跟 fiddle <b>一樣</b>嗎？</li>
  </ol>
  <div class="stages" style="margin-top:.4rem;font-size:1rem"><div class="s1">🏁 開始</div><div class="s2">🎮 遊玩</div><div class="s3">🏆 勝利</div><div class="s4">💥 失敗</div><div class="s5">↻ 重玩</div></div>
  <div class="shot" style="margin-top:.9rem"><span class="label tag neon">真實畫面</span><img src="/img/gh-visit-site.png" alt="GitHub Pages: Your site is live at, with the Visit site button outlined"><div class="hl" style="left:77%;top:63%;width:15%;height:26%"></div></div>
  <div class="small" style="margin-top:.3rem">真實畫面：GitHub 說明文件（範例網址）</div>
</div>
<div>
<table class="sym" style="font-size:1rem">
  <tr><th>你看到</th><th>怎麼辦</th></tr>
  <tr><td>還沒有 Visit site</td><td>再等 1 分鐘，按 <code>F5</code></td></tr>
  <tr><td><b>404</b> File not found</td><td>再等 1 分鐘；檔名是 <code>index.html</code> 嗎？</td></tr>
  <tr><td>只看到 README 的字</td><td>檔名打錯了（第 11 頁改檔名）</td></tr>
  <tr><td>遊戲跟 fiddle <b>不一樣</b></td><td>AI 改了遊戲：「遊戲變了，請完全照我給的三格合成」</td></tr>
  <tr><td>畫面空白、不能動</td><td>AI 沒寫完：拉到最下面看有沒有 <code>&lt;/html&gt;</code></td></tr>
</table>
<div class="card green" style="font-size:1.05rem;margin-top:.5rem">🎉 成功了！把網址列的網址<b>複製</b>起來（下一頁要用）</div>
</div>
</div>

<!--
⏱ 6 分鐘。學生自己做。第一次打開 Pages 通常 1–2 分鐘，有時候要 5 分鐘以上；學校網路慢時更久。等太久的同學先做下一頁、第 17 頁的事（先用 fiddle 想一個要修的地方）。
Visit site 會開新分頁，網址是 https://帳號.github.io/space_shooter/。
「跟 fiddle 一樣嗎？」很重要：這就是 STEP 1 Prompt 的 ④。開始、玩、贏、輸、再玩一次都要試；第 11 堂的計時可以等，不用真的等到時間到，故意掉洞輸比較快。
常見錯誤：
・404：Pages 還沒好（等），或檔名不是 index.html（大小寫也算）。
・看到 README 的內容：Pages 好了，但找不到 index.html，所以拿 README 當首頁 → 檔名錯。
・遊戲不一樣、按鈕沒反應：AI 合的時候改了東西或漏了一段。可以再問一次 AI，或用救援站已經合好的檔案。
・畫面字型不一樣：沒關係，有些字型只有在 JSFiddle 裡才有。
-->

---

# STEP 3 目標：iPad 上玩、給夥伴玩

<Step n="3" kind="目標" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.1fr;margin-top:-.3rem;gap:1.1rem">
<div>
  <div style="font-size:1.12rem;font-weight:900" class="neon">先把網址放進 Classroom</div>
  <ol class="steps" style="font-size:1.08rem">
    <li>筆電：Classroom → <b class="green">第 12 堂：發布我的遊戲</b></li>
    <li><b class="yellow">＋ 新增或建立</b> → <b class="yellow">連結</b> → <code>Ctrl+V</code> 貼上 → <b>新增連結</b></li>
    <li class="pink"><b>⏸ 先不要按「繳交」</b>，下課前再交</li>
  </ol>
  <div class="card" style="font-size:1.05rem;margin-top:.5rem"><b>STEP 3 要做的三件事</b><br>
  📱 ① iPad 上用手指玩自己的遊戲<br>
  👫 ② 給夥伴玩，聽一個 💡<br>
  🔧 ③ 修好那一個地方，再發布一次</div>
</div>
<div>
  <GcSubmit :step="4" links="你的帳號.github.io/space_shooter" />
</div>
</div>

<!--
⏱ 2 分鐘。「網址要到 iPad 上，最簡單的方法：放進 Classroom，iPad 也登入了 Classroom。」
新增連結跟以前交作業一樣，只是今天先不按繳交（還要再加一個 fiddle 網址、而且等一下還會修遊戲）。
已經按了繳交的同學：沒關係，最後要改時按「取消繳交」就可以再加。
右邊是示意圖（Classroom 要登入，不能截圖）。
-->

---

# iPad 上玩我的 HTML 遊戲

<Step n="3" kind="iPad" actor="me" />

<div class="cols" style="grid-template-columns:1fr 1.5fr;margin-top:-.3rem;gap:1rem">
<div>
  <ol class="steps" style="font-size:1.08rem">
    <li>iPad → Classroom → <b>第 12 堂</b></li>
    <li>點你的 <b class="green">github.io</b> 連結</li>
    <li>用<b>手指</b>玩：按鈕按得到嗎？</li>
    <li>跟第 2 頁的 fiddle 比一比</li>
  </ol>
  <div class="card yellow" style="font-size:1.05rem;margin-top:.5rem"><b>❓ 哪裡不一樣？</b><br>不用按 Run · 看不到程式 · 整個畫面都是遊戲</div>
  <div class="card pink" style="font-size:1rem">手指點了沒反應、太小、太擠？<br>→ <b>記下來</b>，等一下 STEP 3 修</div>
</div>
<div class="row" style="flex-wrap:nowrap;gap:.8rem;align-items:flex-start">
  <div class="center"><div class="shot fit" style="--h:15rem"><span class="label tag pink">第 2 頁：fiddle</span><img src="/img/ipad-fiddle.png" alt="JSFiddle on an iPad-sized screen"></div></div>
  <div class="center"><div class="shot fit" style="--h:10.3rem"><span class="label tag green">今天：Pages</span><img src="/img/ipad-game-jump.png" alt="The same game from a Pages link on an iPad-sized screen"></div></div>
</div>
</div>
<div class="small" style="margin-top:.2rem">右邊兩張都是<b>示意圖</b>（用電腦模擬 iPad 大小截圖）</div>

<!--
⏱ 5 分鐘。學生自己在 iPad 上玩。
「跟第 2 頁比，哪裡不一樣？」（不用按 Run、看不到程式、整個畫面都是遊戲、手指按得到按鈕）
四個遊戲都可以用手指玩：翻牌和問答用點的；迷宮有畫面上的方向鍵；跳跳平台有 ◀ ▶ ⤴（按住）。
iPad 常見狀況：
・看到舊的版本：往下拉重新整理。
・點兩下畫面變大：兩指捏回來；在 STEP 3 可以請 AI「在 iPad 上點兩下不要放大」。
・遊戲太寬、要左右捲：iPad 轉成橫的。
・跳跳平台按住 ◀ ▶ 會跳出選取文字的選單：放開再按；也可以當成 STEP 3 要修的地方。
・Classroom App 點連結出現「選擇 App」→ 選 Safari 或 Chrome。
右邊兩張是用電腦模擬 iPad 大小截的，不是真的 iPad。
-->

---

# 夥伴試玩

<Step label="試玩" actor="pair" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <div style="font-size:1.1rem"><b class="neon">📱 交換 iPad：玩夥伴的遊戲，再換回來</b></div>
<ul class="check" style="font-size:1.05rem">
  <li><b>完整遊戲</b>：能開始／會贏／會輸／能再玩一次</li>
  <li><b>四個字</b>：玩得出它的目標、規則、挑戰、回饋嗎？</li>
  <li><b>手指</b>：每個按鈕都按得到、按得準嗎？</li>
  <li><b>公開</b>：畫面上有沒有真名、學校？</li>
</ul>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.2rem">⭐ 我喜歡＿＿＿＿</div>
  <div class="card green" style="font-size:1.2rem">💡 如果＿＿＿＿<br>會更好玩</div>
  <div class="card pink" style="font-size:1.02rem">玩遊戲的人說 💡，做遊戲的人<b>選一個</b>，下一頁修它</div>
</div>
</div>

<!--
⏱ 6 分鐘。兩人一組，每人 3 分鐘：A 玩 B 的 iPad 上的遊戲，B 看清單；再交換。
玩的人最後說 ⭐ 一個喜歡的地方＋💡 一個點子。示範：「⭐ 我喜歡迷宮的鑰匙開門。💡 如果按鈕大一點，iPad 比較好按。」
💡 最好是 JavaScript 改得到的：數字（時間、愛心、步數）、文字（勝利畫面寫什麼、真名換暱稱）、規則（多一題、敵人走快一點）。要改 HTML／CSS 才做得到的（換整個版面）先不要選。
提醒：點子是建議，不是批評；每個人改自己的遊戲。人數單數時，老師當夥伴。
-->

---

# STEP 3 Prompt：修一個地方

<Step n="3" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 3：修一個地方（四格自己寫）">
<p>我在 JSFiddle 做了一個遊戲，HTML 和 CSS 已經做好了，請只改 JavaScript。這個遊戲會放到 GitHub Pages，用 iPad 和電腦玩。</p>
<p><b>① 加什麼：</b><Ph>要改或加什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph>它怎麼動？數字是多少？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph>哪些不能壞？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph>怎麼玩來檢查？</Ph></p>
<p>請只給我「改到的完整函式」，每個都寫出函式的名字，我會用 Ctrl+F 找到它整段換掉。沒改的不要給我。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.02rem"><b>💡 提示</b><br>
  ① 夥伴的 💡，或你在 iPad 上發現的<br>
  ② 要有<b>數字</b>或<b>一句話</b>：幾秒？寫什麼字？<br>
  ③ 完整遊戲五格、你的遊戲本來就會的<br>
  ④ 在 JSFiddle 玩哪裡？</div>
  <div class="card" style="font-size:1rem"><b>✅ 改得到的</b>：時間、愛心、步數、勝利畫面的字、真名換暱稱、多一題、走快一點<br><b class="pink">❌ 先不要</b>：整個版面、按鈕的樣子（要改 HTML／CSS）</div>
  <div class="card green" style="font-size:1rem">修好：<b>Run</b> → 玩 → <b>☁️ Save</b>，再到下一頁</div>
</div>
</div>

<!--
⏱ 6 分鐘。回到筆電的 JSFiddle（改遊戲還是在廚房改）。四格自己寫，沒有字庫。
做法跟第 10 堂起一樣：貼最新的 JS → 📋 複製 → 貼給 AI → AI 給完整的函式 → Ctrl+F 找到舊的 → 整段換掉 → Run → 玩 → Save。
老師心裡的範例（學生卡住再說）：
・時間多一點：① 時間變長 ② 每一關 90 秒 ③ 跳、平台、兩關、愛心 ④ 看計時從 90 開始。（多半只改一個數字，AI 可能只說改哪一行）
・勝利畫面寫暱稱：① 勝利畫面加我的暱稱 ② 寫「🎉 小飛俠贏了！」③ 五格都要能玩 ④ 玩到贏看勝利畫面。
・真名換暱稱：① 把畫面上的「王小明」換成暱稱 ② 換成「小飛俠」③ 其他都不變 ④ Ctrl+F 找不到王小明。
・iPad 點兩下會放大：① 在 iPad 上點兩下不要放大 ② 按鈕和遊戲畫面上點兩下不會放大 ③ 遊戲都不變 ④ 用 iPad 一直點按鈕。（AI 可能要改 HTML 的 meta 或 CSS：這種就請它給完整的 HTML 或 CSS 窗格內容，老師在旁邊幫忙）
巡堂看 ② 有沒有數字或要寫的字。寫「更好玩」太模糊：「怎樣算更好玩？」
AI 修壞了：用網址最後的版本編號回到上一版，換一種說法再問一次。
-->

---

# 重新發布

<Step n="3" kind="步驟" actor="me" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.3rem;gap:1.1rem">
<div>
  <ol class="steps" style="font-size:1.05rem">
    <li>JSFiddle 修好了、<b>☁️ Save</b> 了</li>
    <li>回<b>第 8 頁</b>：答案還在，三格程式<b class="yellow">重新貼最新的</b> → 📋 → 給 AI</li>
    <li>複製 AI 的檔案（程式框右上「複製」）</li>
    <li>GitHub 倉庫 → 點 <code>index.html</code> → 右上 <b class="yellow">✏️</b></li>
    <li>點程式框 → <code>Ctrl+A</code> → <code>Ctrl+V</code> → <b class="green">Commit changes</b>（按兩次）</li>
    <li>等 1 分鐘 → iPad <b>往下拉重新整理</b></li>
  </ol>
</div>
<div>
  <div class="shot"><span class="label tag neon">真實畫面</span><img src="/img/gh-edit-button.png" alt="A file on GitHub with the pencil Edit button outlined"><div class="hl" style="left:83%;top:5%;width:6.5%;height:16%"></div><div class="hl-note" style="left:62%;top:24%">✏️ Edit this file</div></div>
  <div class="small" style="margin-top:.3rem">真實畫面：GitHub 說明文件的範例檔案</div>
  <div class="card green" style="font-size:1.08rem;margin-top:.9rem">🔁 <b>改遊戲的路</b><br>🍳 JSFiddle 改、Save → 🤖 合成 → 🍱 GitHub 換掉 → 📱 重新整理</div>
  <div class="card yellow" style="font-size:1rem">第 17 堂發布<b>期末遊戲</b>也是這樣做</div>
</div>
</div>

<!--
⏱ 6 分鐘。學生自己做。這是「改了遊戲以後怎麼更新網址」：以後每次改都走同一條路，期末遊戲（第 17 堂）也一樣。
第 2 步：回第 8 頁，五格選好的答案還在（同一個分頁），三個程式框是空的，要重新從 JSFiddle 貼最新的三格（尤其是 JavaScript，剛剛改過）。
第 4 步：GitHub 打開 index.html 這個檔案，右上角的鉛筆 ✏️（Edit this file）。右圖是 GitHub 說明文件的真實畫面（範例檔案），位置一樣。
第 5 步：點一下程式框裡面再 Ctrl+A，才不會全選到整個網頁。Commit changes 跟第 10 頁一樣按兩次（小視窗選 Commit directly to the main branch）。
iPad 沒變：Pages 更新要 1 分鐘左右；再往下拉重新整理。還是舊的 → 看 GitHub 的 index.html 有沒有真的換掉。
沒時間做完的同學：先 Save fiddle 就好，交作業那一頁（學生看到第 22 頁）第 2 步會再做一次「更新 GitHub」，交之前一定要做完。
-->

---

# 兩個連結比一比

<div class="card" style="margin-top:-.1rem;padding:.4rem .8rem">
<table class="cmp">
  <tr><th></th><th class="neon">🍳 fiddle 連結<br><code>jsfiddle.net/k3x9ab2q/5</code></th><th class="green">🍱 Pages 連結<br><code>你的帳號.github.io/space_shooter/</code></th></tr>
  <tr><td>打開會看到什麼？</td><td>❓</td><td>❓</td></tr>
  <tr><td>iPad、手機好玩嗎？</td><td>❓</td><td>❓</td></tr>
  <tr><td>看得到程式、能改嗎？</td><td>❓</td><td>❓</td></tr>
  <tr><td>要給誰？</td><td>❓</td><td>❓</td></tr>
</table>
</div>
<div class="card yellow center" style="font-size:1.2rem">🗣️ 用說的：舉手回答一格</div>

<style>
.cmp { width: 100%; font-size: 1.15rem; border-collapse: collapse; }
.cmp th, .cmp td { border: 2px solid #ffffff44; padding: .35rem .6rem; text-align: center; }
.cmp td:first-child { text-align: left; font-weight: 900; color: var(--yellow); }
.cmp th code { font-size: .9rem; }
</style>

<!--
⏱ 3 分鐘。全班一起，一格一格問，學生舉手回答。答案在下一頁（老師頁，學生網站看不到）。
「今天你們有兩個網址，它們不一樣。」先問第一列：「打開 fiddle 連結會看到什麼？打開 Pages 連結呢？」
最後一列最重要：「要給家人玩，傳哪一個？要給老師看你怎麼做的，傳哪一個？」→ 所以交作業兩個都要交。
-->

---
hostOnly: true
---

# 兩個連結比一比：答案

<div class="card" style="margin-top:-.1rem;padding:.4rem .8rem">
<table class="cmp">
  <tr><th></th><th class="neon">🍳 fiddle 連結<br><code>jsfiddle.net/k3x9ab2q/5</code></th><th class="green">🍱 Pages 連結<br><code>你的帳號.github.io/space_shooter/</code></th></tr>
  <tr><td>打開會看到什麼？</td><td>三格程式＋小小的遊戲</td><td><b>只有遊戲</b></td></tr>
  <tr><td>iPad、手機好玩嗎？</td><td>😵 很難玩</td><td>✅ 好玩</td></tr>
  <tr><td>看得到程式、能改嗎？</td><td>✅ 看得到、可以改（Save）</td><td>只能玩；要改回 JSFiddle 改</td></tr>
  <tr><td>要給誰？</td><td>做遊戲的人：自己、老師</td><td>玩遊戲的人：家人、朋友</td></tr>
</table>
</div>
<div class="card green center" style="font-size:1.2rem">🍳 fiddle ＝ 廚房（做）　·　🍱 Pages ＝ 便當（玩）　→　兩個都交</div>

<style>
.cmp { width: 100%; font-size: 1.15rem; border-collapse: collapse; }
.cmp th, .cmp td { border: 2px solid #ffffff44; padding: .35rem .6rem; text-align: center; }
.cmp td:first-child { text-align: left; font-weight: 900; color: var(--yellow); }
.cmp th code { font-size: .9rem; }
</style>

<!--
⏱ 0 分鐘（答案頁，接在上一頁的 3 分鐘裡）。老師頁，學生網站看不到。
怎麼判斷學生說對：只要說得出「fiddle 是做遊戲、看得到程式」「Pages 是玩遊戲、誰都能玩」就算對。
有學生問「Pages 的程式真的看不到嗎？」：在電腦上按右鍵「檢視網頁原始碼」其實看得到，只是一打開看到的是遊戲。所以真名一樣不能放。
-->

---

# 存檔＋繳交

<Step label="交作業" actor="all" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.05rem">
    <li>JSFiddle 按 <b class="neon">☁️ Save</b>（修好、玩過的版本）</li>
    <li><b class="orange">更新 GitHub</b>（跟第 20 頁一樣）：第 8 頁貼最新三格 → 複製 AI 的檔案 → GitHub <code>index.html</code> 按 ✏️ → <code>Ctrl+A</code> → <code>Ctrl+V</code> → <b class="green">Commit changes</b></li>
    <li>等 1 分鐘，打開 <b>Pages 連結</b>重新整理：是<b>最新</b>的遊戲嗎？</li>
    <li>Classroom → <b class="green">第 12 堂：發布我的遊戲</b> → <b class="yellow">＋ 新增或建立</b> → <b class="yellow">連結</b> → 貼 <b>fiddle 網址</b>（有版本編號）</li>
    <li>選填：<b>第 6 頁</b>按 📋 複製設計卡 → 貼到設計卡欄</li>
    <li>按 <b class="neon">繳交</b> ✅</li>
  </ol>
</div>
<div>
  <GcSubmit :step="3" links="你的帳號.github.io/space_shooter|jsfiddle.net/k3x9ab2q/5" />
  <div class="small" style="margin-top:.6rem">兩個連結都要有：🍱 給人玩的、🍳 給老師看怎麼做的</div>
</div>
</div>

<!--
⏱ 4 分鐘。先說：「Pages 連結會給別人玩，所以上面一定要是你最新的遊戲。交之前先把最新的遊戲 Commit 到 GitHub。」
第 2 步：第 20 頁已經做過的同學，如果之後沒再改遊戲，可以跳過第 2 步，直接做第 3 步檢查。之後又改過、或第 20 頁沒做完的，一定要做。
第 3 步：Pages 更新要 1 分鐘左右。還是舊的 → 看 GitHub 的 index.html 是不是真的換掉了（有沒有按到第二次 Commit changes）。
最常見的錯：只交一個連結；Pages 上還是舊遊戲；fiddle 交了起始遊戲或舊版本的網址（看版本編號是不是最後一次 Save 的）。
設計卡是選填：回第 6 頁，答案還在就按 📋 複製再貼；分頁關掉了就不用補。
交完又改了遊戲：再做一次第 2 步 Commit 到 GitHub，Pages 連結不用換（網址一樣，內容會更新）；fiddle 要換成新的版本編號：取消繳交 → 換 → 再繳交。
-->

---

# 分享：誰可以玩我的遊戲？

<Step label="分享" actor="all" />

<div class="card green" style="margin-top:.3rem;font-size:1.28rem;line-height:1.8">
🌐 我發布了＿＿＿＿（哪個遊戲），我想傳給＿＿＿＿玩
</div>
<div class="card orange" style="font-size:1.28rem;line-height:1.8">
🤖 AI 把＿＿格合成＿＿個檔案。遊戲有沒有變？我怎麼檢查的？
</div>
<div class="card yellow" style="font-size:1.28rem;line-height:1.8">
🔧 夥伴給我的 💡 是＿＿＿＿，我修好了嗎？
</div>

<div class="center q" style="margin-top:.6rem">🍳 在廚房做，🍱 裝成便當，🌐 誰都能玩</div>

<!--
⏱ 2 分鐘。請 2 位同學用句型分享，可以投影他們的 Pages 網址玩一下（網址從 Classroom 打開）。
先問：「誰的 AI 第一次合成的時候，遊戲變了？你怎麼發現的？」稱讚有玩過五格才相信的同學。這就是今天跟 AI 學的：叫它改形狀，也要檢查它沒有亂改。
最後全班一起念下面那句。
回家可以把 Pages 網址傳給家人（從 Classroom 複製）。提醒：只傳給認識的人。
-->

---

# 救援站：老師說了才打開

<div class="warn" style="font-size:1.08rem;margin-top:-.2rem;line-height:1.6">⚠️ 這些是<b>老師的</b>遊戲。老師叫你用，才用。<br>🅰️ 自己的 fiddle 不見了 → <b>Fork</b> 完整版，再 <b>☁️ Save</b><br>🅱️ AI 合不起來 → <b>📋 複製</b>已經合好的檔案，貼到 GitHub 的 <code>index.html</code></div>

<div class="rescue" style="margin-top:.7rem">
  <div class="card"><div class="tag neon">第 8 堂</div><b>記憶翻牌</b><div class="fl">🅰️ Fork 完整版<br><span class="lk"><Fiddle k="memory" /></span></div><div>🅱️ <CopyFile name="memory" label="翻牌" /></div></div>
  <div class="card"><div class="tag neon">第 9 堂</div><b>問答闖關</b><div class="fl">🅰️ Fork 完整版<br><span class="lk"><Fiddle k="quiz" /></span></div><div>🅱️ <CopyFile name="quiz" label="問答" /></div></div>
  <div class="card"><div class="tag neon">第 10 堂</div><b>迷宮尋寶</b><div class="fl">🅰️ Fork 完整版<br><span class="lk"><Fiddle k="maze" /></span></div><div>🅱️ <CopyFile name="maze" label="迷宮" /></div></div>
  <div class="card"><div class="tag neon">第 11 堂</div><b>跳跳平台</b><div class="fl">🅰️ Fork 完整版<br><span class="lk"><Fiddle k="jump" /></span></div><div>🅱️ <CopyFile name="jump" label="平台" /></div></div>
</div>

<div class="small" style="margin-top:.6rem">用 🅱️ 的同學：GitHub 上的是老師的完整版；你自己的 fiddle 還是要 Save、交到 Classroom。</div>

<style>
.rescue { display: grid; grid-template-columns: repeat(4, 1fr); gap: .6rem; }
.rescue .card { margin: 0; display: flex; flex-direction: column; gap: .5rem; font-size: 1rem; }
.rescue .fl { font-size: 1rem; line-height: 1.5; }
.rescue .lk { font-size: .85rem; word-break: break-all; }
</style>

<!--
記憶翻牌 [[fiddle:memory]]

問答闖關 [[fiddle:quiz]]

迷宮尋寶 [[fiddle:maze]]

跳跳平台 [[fiddle:jump]]

⏱ 0 分鐘（不用上；學生卡住時叫他翻到這一頁）。學生看到的頁碼是第 24 頁。
🅰️ 完整版 fiddle（第 8–11 堂的救援 3）：給自己的 fiddle 找不到、壞掉、沒做完的。「翻到第 24 頁，Fork 迷宮的完整版，再按 ☁️ Save。」
🅱️ 已經合好的一個 HTML 檔（12-github-pages/public/rescue/，和 starter/ 裡的一樣，是第 8–11 堂救援 3 的原始檔）：給 STEP 1 AI 合不起來、額度用完、或合了以後遊戲壞掉的。按「📋 複製」→ 第 9 頁 GitHub 新檔案 index.html 貼上 → Commit。按「🎮 先玩玩看」可以先確定它能玩。
第 8 堂翻牌的完整版 fiddle 還沒建立（fiddles.json 的 memory 是空的），所以那一格顯示「老師課前填入」。
-->

---
hostOnly: true
---

# 下一堂預告

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.4rem;align-items:center">
<div class="card center" style="margin:0">
  <span class="tag">示意圖</span>
  <div class="huge">🪙</div>
  <div class="big yellow" style="font-size:1.6rem">👆 點一下 +1</div>
  <div style="font-size:1.1rem">🏭 工人每秒幫你賺 · 🛒 升級越買越貴</div>
</div>
<div>
  <div class="big yellow">點點工廠 🏭</div>
  <div style="font-size:1.2rem;line-height:1.7;margin-top:.4rem">
    🎮 新遊戲：越點越多、越買越快<br>
    ⏱ 3 分鐘內賺到 1000 金幣<br>
    🤖 要學：用<b>試玩的數字</b>請 AI 調難度<br>
    <span class="small">「我 1 分鐘就贏了」比「調難一點」更清楚</span>
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。老師頁（學生網站看不到）。
「下一堂做一個新遊戲：點點工廠。點一下賺一個金幣，買工人幫你自動賺，越買越貴。」
「我們會學怎麼用試玩的數字告訴 AI 遊戲太簡單還是太難。」
提醒：今天的作業兩個連結都要交；Pages 網址可以傳給家人玩，但只傳給認識的人。
-->
