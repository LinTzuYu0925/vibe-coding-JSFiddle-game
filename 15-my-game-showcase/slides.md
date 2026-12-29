---
theme: default
title: 我的遊戲 ②：修好、發布、發表會
info: |
  國小 Vibe Coding 遊戲課第 15 堂：最後兩堂做自己的遊戲（第二堂）。把修 bug 的對話一直做下去（一則訊息一個 bug、退回版本、換一句話說）、發布到 GitHub Pages、畫廊玩同學的遊戲、發表「我決定……，AI 幫我寫……」。
colorSchema: dark
layout: default
transition: slide-left
mdc: true
aspectRatio: 16/9
fonts:
  provider: none
---

# 我的遊戲 ②：修好、發布、發表會

<div class="cols" style="grid-template-columns:3fr 2fr;align-items:center;margin-top:.6rem">
<div>
  <div class="tag green" style="font-size:.9rem">第 15 堂</div>
  <div class="big">最後一堂，讓大家玩<br><span class="yellow">你做的遊戲</span> 🎉</div>
  <div class="row" style="justify-content:flex-start;gap:.5rem;margin-top:1.2rem">
    <span class="tag pink">🐛 修好</span>
    <span class="tag neon">🌐 發布</span>
    <span class="tag orange">🖼️ 畫廊</span>
    <span class="tag green">🎤 發表</span>
  </div>
  <p class="small" style="margin-top:1.2rem">國小 Vibe Coding 遊戲課 · JSFiddle ＋ AI ＋ GitHub</p>
</div>
<div class="center">
  <div class="shot fit" style="--h:13rem">
    <span class="label tag neon">示意圖 · 放上網路的遊戲</span>
    <img src="/img/ipad-game-jump.png" alt="A game opened from a GitHub Pages link on an iPad-sized screen">
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。「今天是最後一堂。先把夥伴找到的 bug 修好，再放到網路上，然後全班玩大家的遊戲，最後上台說你的遊戲。」

【課前準備，第一次用這份投影片一定要看】
1. 看過每個學生第 14 堂交的「我的遊戲文件」：第 1 區有 fiddle 網址嗎？第 5 區有夥伴寫的 bug 嗎？缺的人先記下名字，第 2 頁時先去幫他。
2. 確認每個學生第 12 堂的 GitHub 倉庫還在、裡面有 index.html、Pages 網址打得開。
3. Google Classroom 建立作業「第 15 堂：我的遊戲 ②」。
4. 自己從第 16 頁走到第 18 頁一次：合成、換掉 index.html、打開網址。
5. 每人一台 iPad（第 18 頁用）。畫廊（第 20–21 頁）用筆電，人換座位、筆電不動，所以先想好座位怎麼繞一圈。
6. AI 額度約 6–8 則：STEP 1 用 1–3 則、STEP 2 用 1–2 則、最後一筆 1 則、合成 1–2 則。

沒有遊戲的人（上次缺席、文件不見）：救援 1 [[fiddle:rescue1]]（老師版最後一頁）。
時間不夠時：先跳過 STEP 2（第 11 頁）和最後一筆（第 12–14 頁），一定要留時間給發布和畫廊。
-->

---

# 打開我的遊戲，看夥伴的話

<Step label="SETUP" actor="all" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li>Classroom → <b class="green">第 14 堂</b> → 打開 <b>我的遊戲文件</b></li>
    <li>點<b>第 1 區</b>的 fiddle 網址 → 你的遊戲打開了</li>
    <li>按 <b class="neon">Fork</b> → 按 <b class="neon">☁️ Save</b></li>
    <li>回到文件，讀<b>第 5 區</b>：⭐、💡、🐛</li>
    <li>決定：今天<b class="pink">先修哪一個 bug</b>？念給旁邊的人聽</li>
  </ol>
  <div class="card green" style="font-size:1.02rem;margin-top:.5rem">🛟 <b>為什麼先 Fork？</b>第 14 堂的遊戲會好好留著，今天改壞了也不怕</div>
</div>
<div>
  <div class="card" style="margin-top:.2rem;font-size:1.05rem;line-height:1.6">
    <span class="tag">示意圖</span> <b>📝 我的遊戲文件</b>
    <div style="border-left:5px solid var(--neon);padding-left:.6rem;margin-top:.4rem"><b class="neon">1. 我的遊戲</b><br>jsfiddle.net/k3x9ab2q/<b class="pink">5</b></div>
    <div style="border-left:5px solid var(--pink);padding-left:.6rem;margin-top:.5rem"><b class="pink">5. 夥伴試玩我的遊戲</b><br>⭐ 我喜歡你的貓，因為很可愛<br>💡 如果石頭越來越快，會更好玩<br>🐛 我按了再玩一次，我看到分數沒有歸零，我期待分數變成 0</div>
  </div>
  <div class="small">文件<b>不要關</b>：第 8 頁要從這裡複製 bug</div>
</div>
</div>

<!--
⏱ 4 分鐘。全班一起，老師投影示範找到第 1 區和第 5 區。
「夥伴上次幫你找到 bug，這是很棒的禮物。今天第一件事就是把它修好。」
文件上次交出去了，學生還是可以打開看、複製文字；打不開編輯沒關係，今天不用改這份文件。
常卡住：
・文件裡沒有網址：看 JSFiddle 自己的帳號裡有沒有（登入 → 右上角自己的名字）。還是沒有 → 老師給救援 1（老師版最後一頁）。
・夥伴沒寫 bug：自己玩一次，找一個卡住的地方；或把 💡 當成今天要改的。
・忘了按 Fork 直接改：沒關係，那也是自己的遊戲，舊的版本編號都還在。
檢查：每個人都說得出「我今天先修＿＿」。
-->

---

# 新技巧：一則訊息，一個 bug

<Step label="跟 AI 合作" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div class="card pink" style="margin:0;font-size:1.1rem;line-height:1.6"><b class="pink" style="font-size:1.25rem">😵 一次說五個</b><br>
    💬「分數沒歸零、貓太慢、石頭太大、沒聲音、按鈕醜，都修一下」</div>
  <div class="center" style="font-size:1.4rem">⬇</div>
  <div class="card" style="margin:0;font-size:1.1rem;line-height:1.7">🤖 改了好多地方<br>❓ 哪個修好了？<br>❓ 壞掉的是哪一個改的？</div>
</div>
<div>
  <div class="card green" style="margin:0;font-size:1.1rem;line-height:1.6"><b class="green" style="font-size:1.25rem">😎 一次說一個</b><br>
    💬「按了再玩一次，分數沒有歸零」</div>
  <div class="center" style="font-size:1.4rem">⬇</div>
  <div class="flow" style="font-size:1.05rem">
    <div class="card"><div style="font-size:1.7rem">🔧</div><b>修一個</b></div>
    <div class="arrow-r">➜</div>
    <div class="card yellow"><div style="font-size:1.7rem">🎮</div><b>玩一次</b></div>
    <div class="arrow-r">➜</div>
    <div class="card green"><div style="font-size:1.7rem">☁️</div><b>Save</b></div>
  </div>
  <div class="center yellow" style="font-weight:900;font-size:1.15rem;margin-top:.4rem">🔁 好了，才說下一個</div>
</div>
</div>
<div class="small" style="margin-top:.5rem">示意圖</div>

<!--
⏱ 3 分鐘。先指左邊問：「如果 AI 一次改了五個地方，遊戲壞了，你知道是哪一個弄壞的嗎？」（不知道）
「所以一則訊息只說一個 bug。修一個、玩一次、Save，好了才說下一個。每次 Save 都是一個安全的點。」
學生可能說：「一次說完比較快。」→「AI 改得快，可是找哪裡壞掉很慢。」
請全班一起念：「修一個、玩一次、Save。」
-->

---

# 故事：AI 說「修好了！」

<Step label="找找看" actor="all" />

<div class="story">
  <div class="card">
    <div class="ver">版本 <b>5</b></div>
    <div class="say">🧑 這是我的遊戲</div>
    <div class="say ai">　</div>
    <div class="scr"><i>分數 30</i><span style="left:18%;top:20%">👾</span><span style="left:44%;top:20%">👾</span><span style="left:70%;top:20%">👾</span><span class="bl" style="left:49%;top:52%"></span><em style="left:56%;top:50%">🐢 慢慢飛</em><span style="left:44%;top:74%">🚀</span></div>
  </div>
  <div class="arrow-r">➜</div>
  <div class="card">
    <div class="ver">版本 <b>6</b></div>
    <div class="say">🧑 子彈太慢，修一下</div>
    <div class="say ai">🤖 修好了！</div>
    <div class="scr"><i>分數 0</i><span class="bl" style="left:49%;top:22%"></span><span class="bl" style="left:49%;top:38%"></span><span class="bl" style="left:49%;top:54%"></span><em style="left:56%;top:38%">⚡ 飛很快</em><span style="left:44%;top:74%">🚀</span></div>
  </div>
  <div class="arrow-r">➜</div>
  <div class="card">
    <div class="ver">版本 <b>7</b></div>
    <div class="say">🧑 壞了啦，再修一次</div>
    <div class="say ai">🤖 修好了！</div>
    <div class="scr"><i>分數 0</i><span style="left:18%;top:20%">👾</span><span style="left:44%;top:20%">💥</span><span style="left:70%;top:20%">👾</span><span class="bl" style="left:49%;top:52%"></span><em style="left:56%;top:50%">🐢 慢慢飛</em><span style="left:44%;top:74%">🚀</span></div>
  </div>
</div>

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.6rem;gap:1rem">
  <div class="card yellow" style="margin:0;font-size:1.2rem">🔍 <b>版本 6 和 7，各有哪裡不對？</b></div>
  <div class="card pink" style="margin:0;font-size:1.2rem">❓ <b>現在要再叫 AI「再修一次」嗎？</b></div>
</div>
<div class="small" style="margin-top:.3rem">示意圖 · 編出來的故事，每一版他都按了 ☁️ Save</div>

<style>
.story { display: flex; align-items: stretch; gap: .5rem; margin-top: -.1rem; }
.story > .card { flex: 1; margin: 0; padding: .4rem .6rem .6rem; }
.story .ver { font-weight: 900; font-size: 1.1rem; }
.story .ver b { color: var(--pink); font-size: 1.4rem; }
.story .say { font-size: 1.05rem; font-weight: 700; line-height: 1.5; }
.story .say.ai { color: var(--green); }
.story .scr { position: relative; height: 10rem; margin-top: .3rem; background: #070b1f; border: 3px solid #fff; overflow: hidden; }
.story .scr span { position: absolute; font-size: 1.8rem; line-height: 1; }
.story .scr .bl { width: .35rem; height: .9rem; background: var(--yellow); }
.story .scr i { position: absolute; left: .5rem; top: .2rem; font-style: normal; font-weight: 900; font-size: 1rem; color: var(--yellow); }
.story .scr em { position: absolute; font-style: normal; font-weight: 900; font-size: 1rem; color: var(--neon); }
</style>

<!--
⏱ 4 分鐘。全班一起看圖說故事，不用現場問 AI，也不用打開任何遊戲（現場示範時 AI 常常一次就修好，反而看不到問題）。
念故事：「有個同學的射擊遊戲能玩，只是子彈慢慢飛。他跟 AI 說『子彈太慢，修一下』，AI 說修好了。」停一下，讓學生看版本 6。
問 1：「版本 6 哪裡不對？」答案：子彈變快了，可是敵人不見了。
「他說『壞了啦，再修一次』，AI 又說修好了。版本 7 哪裡不對？」答案：敵人回來了，可是子彈又變慢，而且打中敵人（💥）分數還是 0。
問 2：「要再叫 AI 再修一次嗎？」讓學生舉手選。答案：不要。越修越亂，AI 也不知道「壞了」是哪裡壞。先退回會動的版本，下一頁就來做。
沒有人看出分數：提示「看左上角的分數，版本 5 是 30」。
重點句：「AI 說『修好了』不算，你玩過才算。」
-->

---

# 退回去：打開能玩的版本

<Step label="退回版本" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.15fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <div class="card" style="margin-top:0;font-size:1.05rem"><b>故事裡的同學這樣做</b></div>
  <div class="urlbar"><span class="lock">🔒</span>jsfiddle.net/<b class="gi">k3x9ab2q</b>/<b class="vi">7</b></div>
  <div class="center yellow" style="font-weight:900;font-size:1.25rem;margin:.3rem 0">⬇ 7 改成 5，按 <code>Enter</code></div>
  <div class="urlbar"><span class="lock">🔒</span>jsfiddle.net/<b class="gi">k3x9ab2q</b>/<b class="vi">5</b></div>
  <div class="card green" style="font-size:1.1rem">🎉 敵人在、分數會動：<b>能玩的遊戲回來了</b></div>
  <div class="small">示意圖 · <span class="neon">遊戲編號</span>不要改，只改<span class="pink">版本編號</span></div>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.1rem"><b>✋ 換你：在你的遊戲試一次</b></div>
  <ol class="steps" style="font-size:1.1rem">
    <li>看網址最後的<b class="pink">版本編號</b>，是幾？</li>
    <li>改成<b>小 1</b> 的數字，按 <code>Enter</code></li>
    <li>按 <b>Run</b>：上一版打開了</li>
    <li>把數字<b>改回來</b>，按 <code>Enter</code></li>
  </ol>
  <div class="card" style="font-size:1.02rem">真的要退回時：打開舊版 → 從<b>這一份</b>繼續改 → 玩過沒問題 → <b>☁️ Save</b></div>
</div>
</div>

<style>
.urlbar { font-family: ui-monospace, Consolas, monospace; font-size: 1.3rem; background: #fff; color: #333; border-radius: 2rem; padding: .3rem 1rem; box-shadow: 4px 4px 0 #000; }
.urlbar .lock { margin-right: .4rem; font-size: 1rem; }
.urlbar .gi { color: #0a7fa0; background: #5ef2ff44; padding: 0 .2rem; }
.urlbar .vi { color: #c2185b; background: #ff5ea844; padding: 0 .3rem; font-size: 1.6rem; }
</style>

<!--
⏱ 3 分鐘。左邊講 1 分鐘，右邊全班一起做 2 分鐘。這一頁不靠 AI，只改網址，每個人都做得到。
「第 7 堂做過：你 Save 過的每一個版本都還在。退回去不是失敗，是最快的路。」
為什麼退到 5，不是 6？因為 6 沒有敵人，5 是最後一個能玩的。
剛剛在第 2 頁 Fork、Save 過，所以大家至少有兩個版本。兩版看起來一樣是正常的，練習的是怎麼改網址。
常見問題：
・沒有版本編號，或已經是 0：再按一次 ☁️ Save，就有新的編號。
・跳出「確定要離開嗎？」：有東西還沒存。練習時按「離開」沒關係。
・改到遊戲編號：會打開別人的遊戲或 404，按瀏覽器的「上一頁」。
・壞掉的還沒 Save：不用改網址，在 JS 窗格按 Ctrl+Z，或重新整理網頁，就回到上次存的樣子。
-->

---

# 換一句話，再說一次

<Step label="猜猜看" actor="all" />

<div class="q" style="margin-top:-.2rem">❓ 退回版本 5 了。哪一句 AI 最會修？</div>

<div style="font-size:1.25rem;line-height:1.6">
  <div class="card" style="display:flex;gap:1rem;align-items:center"><span class="big yellow">1</span><div>「還是不對，再修一次。」</div></div>
  <div class="card" style="display:flex;gap:1rem;align-items:center"><span class="big yellow">2</span><div>「子彈要好一點。」</div></div>
  <div class="card" style="display:flex;gap:1rem;align-items:center"><span class="big yellow">3</span><div>「我按空白鍵射擊，看到子彈飛很慢，我期待子彈快兩倍。敵人和分數不要改。」</div></div>
</div>

<div class="row" style="margin-top:.6rem;gap:.6rem;font-weight:900;font-size:1.1rem;flex-wrap:nowrap">
  <div class="card neon" style="margin:0;flex:1;text-align:center">我做了什麼</div>
  <div class="card yellow" style="margin:0;flex:1;text-align:center">我看到什麼</div>
  <div class="card green" style="margin:0;flex:1;text-align:center">我期待什麼</div>
  <div class="card pink" style="margin:0;flex:1;text-align:center">什麼不要改</div>
</div>

<!--
⏱ 2 分鐘。請學生用手指比 1、2、3，再請一個人說為什麼。
答案：3。它說了我做了什麼（按空白鍵）、看到什麼（飛很慢）、期待什麼（快兩倍），還說了什麼不要改（敵人和分數）。
1：AI 不知道哪裡不對。2：「好一點」是快一點？大一點？漂亮一點？
指下面四個框：「前三個是我們的 bug 句子，今天多一個：什麼不要改。故事裡的敵人就是這樣不見的。」
退回以後，貼給 AI 的程式也要是版本 5 的那一份，不是壞掉的那一份。
-->

---

# STEP 1 目標：修好夥伴找到的 bug

<Step n="1" kind="目標" actor="all" />

<div class="cols" style="grid-template-columns:1fr auto 1fr;margin-top:-.1rem;gap:1rem;align-items:center">
  <div class="card pink center" style="margin:0"><div class="tag pink">修之前</div><div style="font-size:2.6rem;line-height:1.4">🔄 ➜ 分數 <b class="pink">7</b></div><div style="font-size:1.1rem">按了再玩一次，分數沒歸零</div></div>
  <div class="arrow-r" style="font-size:2.4rem">➜</div>
  <div class="card green center" style="margin:0"><div class="tag green">修好了</div><div style="font-size:2.6rem;line-height:1.4">🔄 ➜ 分數 <b class="green">0</b></div><div style="font-size:1.1rem">新的一局，從 0 開始</div></div>
</div>
<div class="small" style="margin-top:.3rem">示意圖 · 這是例子，你要修的是<b>你的</b> bug</div>

<div class="row" style="margin-top:.6rem;gap:.6rem;align-items:stretch;font-size:1.1rem;flex-wrap:nowrap">
  <div class="card green" style="flex:1.2;margin:0"><b>✅ 你會看到</b><br>照夥伴的 bug 句子<b>再做一次</b>，bug 不見了</div>
  <div class="card pink" style="flex:1.2;margin:0"><b>❌ 不能發生</b><br>修好一個，壞了另一個：開始、玩、贏、輸、重玩<b>都要走得完</b></div>
  <div class="card" style="flex:.9;margin:0"><b>⏭️ 之後再做</b><br>其他的 bug、新點子：STEP 2</div>
</div>

<!--
⏱ 2 分鐘。「STEP 1 只修一個：夥伴寫給你的那個 bug。」
請一兩位學生念自己的 bug 句子，問全班：「修好以後，會看到什麼？」這就是下一頁 ② 要寫的。
有好幾個 bug 的人：先修「讓遊戲玩不下去」的（不能開始、不能贏、不能輸、不能重玩），醜一點、慢一點的後面再說。
-->

---

# STEP 1 Prompt：修一個 bug

<Step n="1" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 1：修一個 bug（只換改到的函式）">
<p>我的網頁遊戲「<Ph hover="就是設計卡的遊戲名字">遊戲名字</Ph>」有一個 bug，請只修這一個。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 修什麼：</b><Ph multi hover="從我的遊戲文件第 5 區複製 🐛 那一句">貼上夥伴的 bug 句子</Ph></p>
<p><b>② 要怎麼動：</b><Ph hover="範例：再玩一次時分數變 0">修好後會怎樣？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph hover="範例：開始、贏、輸、移動">哪些不要改？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph hover="範例：玩到 3 分，按再玩一次">怎麼玩來檢查？</Ph></p>
<p>請先用一句話告訴我 bug 的原因，再給我「改到的完整函式」，並寫出每個函式的名字，不要給整份程式。</p>
<p><Ph code hover="先在 JS 窗格 Ctrl+A、Ctrl+C，再回到這裡 Ctrl+V">貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 5 格</b><br>
    <span class="n">1</span>遊戲名字<br>
    <span class="n">2</span>① <b>不用打字</b>：從文件第 5 區複製 🐛<br>
    <span class="n">3</span>② 就是「我期待」那一段<br>
    <span class="n">4</span>③ 不要改的　<span class="n">5</span>④ 檢查<br>
    <span class="small">外加：貼上<b>最新</b>的 JavaScript</span></div>
  <div class="card" style="font-size:1rem"><b>AI 回答以後</b><br>JS 窗格 <code>Ctrl+F</code> 找<b>函式名字</b> → 選起舊的整個函式 → <code>Ctrl+V</code> → <b>Run</b></div>
  <div class="card green" style="font-size:1rem">🔍 <code>Ctrl+F</code> 函式名字：<b>只有 1 個</b></div>
</div>
</div>

<!--
⏱ 6 分鐘。學生自己做，老師巡堂。
① 直接從「我的遊戲文件」第 5 區選起 🐛 那一句：Ctrl+C，點粉紅框，Ctrl+V。
老師心裡的參考答案：名字「太空貓大冒險」；① 我按了再玩一次，我看到分數沒有歸零，我期待分數變成 0 ② 再玩一次時分數變 0 ③ 開始、贏、輸、移動 ④ 玩到 3 分，按再玩一次。
換函式跟第 10 堂一樣：Ctrl+F 找 function 名字，從 function 那一行選到最後的 }，貼上新的。
AI 常見狀況：
・給了整份程式：可以，JS 窗格 Ctrl+A → Ctrl+V 整份換掉。但要先看最後面有沒有寫「其餘不變」，有的話不能貼。
・學生不會選整個函式，或說不出函式在哪裡結束：請 AI「請給我完整的 JavaScript，從頭到尾」，整份換掉。
・AI 說要改 HTML 或 CSS：回它「請只用 JavaScript 做」。真的不行（畫面本來就少一個按鈕），老師陪他把 HTML 整格換掉。
・AI 反問問題：照實回答，不用重貼程式。
-->

---

# STEP 1 檢查：bug 真的不見了嗎？

<Step n="1" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1fr 1.1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.12rem">
  <li><b>Run</b> → 照 bug 句子<b>再做一次</b>：不見了嗎？</li>
  <li>本來會動的，<b>還會動</b>嗎？</li>
  <li>請<b>夥伴</b>看一眼：「是這個 bug，修好了嗎？」</li>
</ul>
<div class="card green" style="font-size:1.1rem;margin-top:.5rem">🎉 都打勾 → <b>☁️ Save</b><br>記住這個<b class="pink">版本編號</b>：它是能玩的！</div>
<div class="small">😵 說了 3 次還是修不好？<b>舉手</b></div>
</div>
<div>
  <table class="sym" style="font-size:1.05rem">
    <tr><th>你看到</th><th>怎麼辦</th></tr>
    <tr><td>bug 還在</td><td>換一句話：說<b>更多你看到的</b></td></tr>
    <tr><td>bug 好了，<b>別的壞了</b></td><td>先不要 Save，退回去（第 5 頁），③ 多寫那一個</td></tr>
    <tr><td>整個不動、空白</td><td><code>Ctrl+Z</code>，再貼一次；看有沒有少貼 <code>}</code></td></tr>
    <tr><td>看起來一模一樣</td><td>有按 <b>Run</b> 嗎？有貼到 JS 窗格嗎？</td></tr>
  </table>
  <div class="card yellow" style="font-size:1.05rem;margin-top:.5rem">💬 「你給的程式讓＿＿不動了。<br>請保留＿＿，只修＿＿。」</div>
</div>
</div>

<!--
⏱ 5 分鐘。學生自己做，老師巡堂。「AI 說修好了不算，你玩過才算。」
沒修好的人：同一個對話繼續說，一則只說一件事。黃色卡的句子可以照著念出來填：例「你給的程式讓貓不動了。請保留左右移動，只修分數歸零。」
退回去之後，要把退回的那一份 JavaScript 貼給 AI，第 8 頁最後一格也要換成這一份。
說了 3 次還修不好的處理順序：① 老師看 bug 句子夠不夠清楚 ② 開一個新對話，從第 8 頁重新貼 ③ 先放著這個 bug，退回能玩的版本，直接去第 10 頁。遊戲能玩比修好重要。
做得快的人：直接往下看第 10 頁。
-->

---

# 完整遊戲五格檢查

<Step label="檢查" actor="me" />

<div class="flow" style="margin-top:0;font-size:1.05rem">
  <div class="card start"><div class="tag" style="background:var(--c-start)">開始</div><div style="font-size:2rem">🏁</div><div>☐ 看到名字<br>☐ 按了會開始</div></div>
  <div class="arrow-r">➜</div>
  <div class="card play"><div class="tag green">玩</div><div style="font-size:2rem">🎮</div><div>☐ 會動<br>☐ 分數會變</div></div>
  <div class="arrow-r">➜</div>
  <div class="card win"><div class="tag" style="background:var(--c-win)">贏</div><div style="font-size:2rem">🏆</div><div>☐ 達到目標<br>☐ 有勝利畫面</div></div>
  <div class="arrow-r" style="font-size:1.1rem">或</div>
  <div class="card lose"><div class="tag" style="background:var(--c-lose)">輸</div><div style="font-size:2rem">💥</div><div>☐ 真的會輸<br>☐ 有失敗畫面</div></div>
  <div class="arrow-r">➜</div>
  <div class="card start"><div class="tag" style="background:var(--c-start)">重玩</div><div style="font-size:2rem">🔄</div><div>☐ 分數歸零<br>☐ 命回來</div></div>
</div>

<div class="row" style="margin-top:.8rem;gap:.7rem;align-items:stretch;font-size:1.08rem;flex-wrap:nowrap">
  <div class="card" style="flex:1.2;margin:0"><b>⏩ 贏太久？</b><br><code>Ctrl+F</code> 找<b>贏的數字</b>，改成 <code>1</code> 來試，試完<b class="pink">改回來</b></div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 有一格沒過？</b><br>它就是 STEP 2 要修的</div>
  <div class="card yellow" style="flex:1.2;margin:0"><b>📱 用鍵盤玩的嗎？</b><br>iPad <b>沒有鍵盤</b>：STEP 2 可以加手指按鈕</div>
</div>

<!--
⏱ 4 分鐘。學生自己做，邊玩邊用手指點著念，五格都試過。
「等一下全班都會玩你的遊戲。最怕玩到一半卡住，所以五格都要走得完。」
很常見：一直玩都不會輸（沒有命，也沒有時間），或贏了以後按再玩一次分數沒有歸零。這一格就是 STEP 2 要修的。
改數字來測：Ctrl+F 找設計卡上寫的數字（例如 10）。一定要改回來再 Save。
鍵盤：只用方向鍵、空白鍵的遊戲，在 iPad 上不能玩。畫廊用筆電玩，所以沒有手指按鈕也可以參加；想給家人在手機上玩，就在 STEP 2 加。
-->

---

# STEP 2：再修一個，或更好玩

<Step n="2" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 2：再改一個地方">
<p>我的網頁遊戲「<Ph hover="就是設計卡的遊戲名字">遊戲名字</Ph>」已經修好一個 bug。這次我想<Ph pick="再修一個 bug|加手指按鈕，在 iPad 也能玩|讓它更好玩" />，請只做這一件事。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼／修什麼：</b><Ph hover="範例：畫面下面加 ◀ ▶ 兩個按鈕">加什麼？修什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph hover="範例：按住就一直走，放開就停">它怎麼動？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph hover="範例：鍵盤還能用、贏、輸、重玩">哪些不要改？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph hover="範例：用滑鼠按住 ▶，看貓會不會走">怎麼玩來檢查？</Ph></p>
<p>請只給我「改到的完整函式」，並寫出每個函式的名字。如果有新的程式要加在函式外面，請告訴我貼在整份程式的最後面。</p>
<p><Ph code hover="先在 JS 窗格 Ctrl+A、Ctrl+C，再回到這裡 Ctrl+V（要貼最新的）">貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 6 格</b><br>
    <span class="n">1</span>遊戲名字　<span class="n">2</span>選一個<br>
    <span class="n">3</span>–<span class="n">6</span>①②③④<br>
    <span class="small">外加：貼上<b>最新</b>的 JavaScript</span></div>
  <div class="card" style="font-size:1rem"><b>選哪一個？</b><br>
    🐛 五格有一格沒過 → <b>再修一個</b><br>
    📱 只能用鍵盤 → <b>加手指按鈕</b><br>
    💡 都好了 → 夥伴的點子，<b>更好玩</b></div>
  <div class="card green" style="font-size:1rem">🔍 玩一次 → 五格還在 → <b>☁️ Save</b><br>壞了？退回去（第 5 頁）</div>
</div>
</div>

<!--
⏱ 5 分鐘。學生自己做，老師巡堂看卡住的人。STEP 1 還沒做完的人繼續做 STEP 1，不用做這一頁。
老師心裡的參考答案：選「加手指按鈕」→ ① 畫面下面加 ◀ ▶ 兩個按鈕 ② 按住就一直走，放開就停 ③ 鍵盤還能用、贏、輸、重玩 ④ 用滑鼠按住 ▶，看貓會不會走。
選「再修一個 bug」：① 用 bug 句子寫。選「更好玩」：看文件第 5 區夥伴的 💡。
手指按鈕在筆電上用滑鼠按就可以測，不用等到 iPad。
AI 常見錯誤：新按鈕的程式要加在函式外面，學生不知道貼哪裡 → 貼在整份 JavaScript 的最後面；還是亂掉就請 AI「給我完整的 JavaScript，從頭到尾」，整份換掉。
時間到就停：沒做完的人退回 STEP 1 存好的版本。
-->

---

# 最後一筆：改一個小地方

<Step label="最後一筆" actor="all" />

<div class="center q" style="margin-top:-.1rem">❓ 只能再改一個小地方，你選哪一個？</div>

<div class="row" style="gap:1rem;margin-top:.7rem;flex-wrap:nowrap;align-items:stretch">
  <div class="card orange center" style="flex:1;margin:0"><div class="huge">🔔</div><b class="orange" style="font-size:1.5rem">一個聲音</b><div style="font-size:1.12rem;line-height:1.6">得分「叮」<br>贏了「登登！」</div></div>
  <div class="card center" style="flex:1;margin:0"><div class="huge">🎨</div><b class="neon" style="font-size:1.5rem">一個顏色</b><div style="font-size:1.12rem;line-height:1.6">晚上變成傍晚<br>撞到閃紅色</div></div>
  <div class="card pink center" style="flex:1;margin:0"><div class="huge">🔢</div><b class="pink" style="font-size:1.5rem">一個數字</b><div style="font-size:1.12rem;line-height:1.6">命 3 → 5<br>石頭快一點</div></div>
</div>

<div class="card yellow center" style="font-size:1.2rem;margin-top:.8rem">✋ 只選<b>一個</b>。等一下要發布，<b>能玩</b>最重要</div>

<!--
⏱ 2 分鐘。讓學生舉手選，請兩三個人說「我選＿＿，因為＿＿」。
「小小的地方，玩的人會感覺到。真正的遊戲設計師最後也是這樣一點一點調。」
有學生想加一整個新關卡 →「好點子，回家再加。今天要發布，先選小的。」
選數字的人可以不問 AI：Ctrl+F 找到數字自己改，然後直接到第 14 頁。
-->

---

# 最後一筆 Prompt

<Step label="最後一筆" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 最後一筆：改一個小地方">
<p>我的網頁遊戲快要發布了，我想改<Ph pick="一個聲音|一個顏色|一個數字" />，其他都不要動。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p class="copy-only">如果是聲音，請用 JavaScript 的 Web Audio 直接產生，不要用外部的聲音檔。</p>
<p><b>① 加什麼：</b><Ph hover="範例：得分的時候有「叮」">改什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph hover="範例：每次 +1 分就響一次，很短">什麼時候？變成怎樣？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph hover="範例：開始、玩、贏、輸、重玩都要能用">哪些要還能用？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph hover="範例：得 1 分，聽有沒有聲音">怎麼玩來檢查？</Ph></p>
<p>請只給我「改到的完整函式」，並寫出每個函式的名字，不要給整份程式。</p>
<p><Ph code hover="先在 JS 窗格 Ctrl+A、Ctrl+C，再回到這裡 Ctrl+V（要貼最新的）">貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 5 格</b><br>
    <span class="n">1</span>選一個<br>
    <span class="n">2</span>–<span class="n">5</span>①②③④<br>
    <span class="small">外加：貼上<b>最新</b>的 JavaScript</span></div>
  <div class="card yellow" style="font-size:1.05rem"><b>③ 今天最重要</b><br>五格都要還能用：開始、玩、贏、輸、重玩</div>
  <div class="card green" style="font-size:1.02rem">🔢 只改數字？<b>不用問 AI</b><br><code>Ctrl+F</code> 找到數字，自己改</div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己做。STEP 1、STEP 2 還沒好的人不用做這一頁，先把能玩的版本 Save 好。
老師心裡的參考答案：選聲音 → ① 得分的時候有「叮」 ② 每次 +1 分就響一次，很短 ③ 開始、玩、贏、輸、重玩都要能用 ④ 得 1 分，聽有沒有聲音。
聲音：老師寫好的那一句（會一起複製）請 AI 用程式做出聲音，不用找聲音檔、不用網址。要先按過「開始」才會有聲音，這是瀏覽器的規定。
顏色：背景色本來寫在 CSS 裡，請 AI 用 JavaScript 改也可以。
AI 額度用完：選「一個數字」，自己改。
-->

---

# 檢查＋最後一次 Save

<Step label="最後一筆" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.1fr 1fr;margin-top:0">
<ul class="check" style="font-size:1.45rem;line-height:2.1">
  <li>改的地方<b>看得到、聽得到</b></li>
  <li>五格都走完：🏁 🎮 🏆 💥 🔄</li>
  <li>測試改過的數字，<b class="pink">改回來</b>了</li>
  <li>遊戲裡<b>沒有真名</b>，只有暱稱</li>
</ul>
<div>
  <div class="card green" style="margin-top:.3rem;font-size:1.45rem;line-height:1.7">🎉 都打勾 → <b>☁️ Save</b><br>這就是你的<b class="yellow">最後的遊戲</b>！</div>
  <div class="card pink" style="font-size:1.3rem">❌ 有一個沒過？<br><b>退回</b>能玩的版本（第 5 頁），用那一版發布</div>
</div>
</div>

<!--
⏱ 2 分鐘。時間到，全班一起停。「不管做到哪裡，現在打開你最後一個能玩的版本。」
檢查每個人的網址最後有版本編號，這個編號最後要交。
真名：開始畫面、勝利畫面最容易寫到真名。有的話 Ctrl+F 找到名字，自己改成暱稱就好，不用問 AI。
沒修完 bug 也可以發布：「真的遊戲公司也是先發布，再更新。」
-->

---

# STEP 3 目標：把遊戲放到網路上

<Step n="3" kind="目標" actor="all" />

<div class="flow" style="margin-top:.1rem;font-size:1.1rem">
  <div class="card"><div class="huge" style="font-size:3.2rem">🍳</div><b class="neon">JSFiddle</b><div>最後的遊戲<br>（剛剛 Save 的）</div></div>
  <div class="arrow-r">➜</div>
  <div class="card orange"><div class="huge" style="font-size:3.2rem">🤖</div><b class="orange">AI 合成</b><div>三格變成<br>一個 HTML 檔</div><div class="small">第 16 頁</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="huge" style="font-size:3.2rem">🍱</div><b class="yellow">GitHub</b><div>換掉舊的<br><code>index.html</code></div><div class="small">第 17 頁</div></div>
  <div class="arrow-r">➜</div>
  <div class="card green"><div class="huge" style="font-size:3.2rem">📱</div><b class="green">我的網址</b><div>誰都能玩<br>你的遊戲</div><div class="small">第 18 頁</div></div>
</div>

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.8rem;gap:1rem">
  <div class="card green" style="margin:0;font-size:1.12rem"><b>✅ 你會看到</b><br>第 12 堂的<b>同一個網址</b>，打開是<b>今天的新遊戲</b></div>
  <div class="card pink" style="margin:0;font-size:1.12rem"><b>❌ 不能發生</b><br>打開還是舊遊戲；合成以後遊戲變得不一樣</div>
</div>

<!--
⏱ 2 分鐘。「這條路第 12 堂走過一次：廚房做菜，裝成便當，誰都能吃。今天換成你自己的遊戲。」
請學生說第 12 堂放的是哪個遊戲。「等一下它會被換成新的。舊的還在你的 fiddle 裡，不會不見。」
想把兩個遊戲都留著的學生：可以，今天先換 index.html；多一個檔名的做法等下課再教。
沒做過第 12 堂（缺席）、沒有 Pages 的學生：這堂課來不及從頭設定，畫廊用他的 fiddle 網址就可以（JSFiddle 網址也算完成）。
-->

---

# STEP 3 Prompt：合成一個檔案

<Step n="3" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 3：三格 → 一個檔案">
<p>我在 JSFiddle 做了一個遊戲，程式分成 HTML、CSS、JavaScript 三格。我想把它放到 GitHub Pages，讓 iPad 和手機也能玩。</p>
<p><b>① 加什麼：</b>把三格合成一個 HTML 檔案。</p>
<p><b>② 怎麼動：</b>CSS 放進 style 標籤，JavaScript 放進 script 標籤，放在 body 的最後面。</p>
<p><b>③ 不能弄壞：</b>整個遊戲都要跟原本一模一樣，不要改任何程式。</p>
<p><b>④ 怎麼檢查：</b>我會玩到開始、贏、輸、重玩，跟原本的比一比。</p>
<p>請給我「一個完整的 HTML 檔案」，從 &lt;!DOCTYPE html&gt; 開始到 &lt;/html&gt; 結束，不要省略任何部分。</p>
<p>HTML 窗格：<Ph code="html">貼上 HTML 窗格</Ph></p>
<p>CSS 窗格：<Ph code="css">貼上 CSS 窗格</Ph></p>
<p>JavaScript 窗格：<Ph code>貼上 JavaScript 窗格</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 只要貼 3 段</b>（不用打字）<br>
    <span class="n">1</span>HTML　<span class="n">2</span>CSS　<span class="n">3</span>JavaScript</div>
  <div class="card" style="font-size:1.02rem"><b>📋 每一段都這樣貼</b><br>點 JSFiddle 的窗格 → <code>Ctrl+A</code> → <code>Ctrl+C</code><br>→ 點左邊同名的粉紅框 → <code>Ctrl+V</code></div>
  <div class="card yellow" style="font-size:1.02rem">💬 給 AI 時，開一個<b>新對話</b></div>
  <div class="card green" style="font-size:1.02rem">🔍 AI 的檔案：第一行是 <code>&lt;!DOCTYPE html&gt;</code>，最後一行是 <code>&lt;/html&gt;</code></div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己做。這一則 Prompt 第 12 堂寫過，所以四格都寫好了，只要貼三段程式。
最容易錯：沒有先點窗格裡面就按 Ctrl+A，全選到整個網頁 → 先點一下程式，再 Ctrl+A。
三個框都要貼到同名的地方，貼好會變綠色。
AI 常見錯誤：
・寫「其餘不變」「這裡放原本的程式」→ 回它：「請給我完整的檔案，不要省略任何部分。」
・寫到一半停了（最後沒有 </html>）→ 回它：「你沒有寫完，請從頭給我完整的檔案。」
・HTML 窗格本來就有 <!DOCTYPE html>：沒關係，AI 會處理。
複製 AI 的檔案用程式框右上角的「複製」按鈕，不要用滑鼠選。
等 AI 寫的時候，先打開 github.com 登入，進自己的倉庫。
AI 額度用完：換另一個 AI（ChatGPT 換 Gemini）。都不行，老師用自己的 AI 帳號幫他合。
-->

---

# STEP 3 步驟：換掉 index.html

<Step n="3" kind="步驟" actor="me" />

<div class="cols" style="grid-template-columns:1.4fr 1fr;margin-top:-.3rem;gap:1.1rem">
<div>
  <ol class="steps" style="font-size:1.06rem">
    <li><b>複製 AI 的檔案</b>（程式框右上角「複製」）</li>
    <li>打開 <b>github.com</b> → 你的 <code>space_shooter</code> 倉庫 → 點 <code>index.html</code></li>
    <li>按右上角的 <b class="yellow">✏️</b>（Edit this file）</li>
    <li>點程式框裡面 → <code>Ctrl+A</code> → <code>Ctrl+V</code></li>
    <li>按綠色 <b class="green">Commit changes...</b></li>
    <li>小視窗再按一次 <b class="green">Commit changes</b></li>
  </ol>
  <div class="warn" style="font-size:1.02rem;margin-top:.5rem">⚠️ 一定要先 <code>Ctrl+A</code>：沒有全選，新遊戲和舊遊戲會<b>黏在一起</b></div>
</div>
<div>
  <div class="shot"><span class="label tag neon">真實畫面</span><img src="/img/gh-edit-button.png" alt="A file on GitHub with the pencil Edit button outlined"><div class="hl" style="left:83%;top:5%;width:6.5%;height:16%"></div><div class="hl-note" style="left:62%;top:24%">✏️ Edit this file</div></div>
  <div class="small" style="margin:.3rem 0 .9rem">GitHub 說明文件的範例檔案</div>
  <div style="zoom:.86"><GhNew step="commit" /></div>
</div>
</div>

<!--
⏱ 5 分鐘。學生自己做，老師投影同步做一次。第 12 堂「重新發布」做過同樣的事。
上面是真實畫面（GitHub 說明文件的範例），下面是示意圖。
常見錯誤：
・沒看到 ✏️：沒登入，或打開的是別人的倉庫。網址應該是 github.com/自己的帳號/space_shooter。
・倉庫不叫 space_shooter：用自己第 12 堂那一個就好。
・只按一次 Commit changes：小視窗還開著，要再按一次。
・小視窗選到 Create a new branch：改選 Commit directly to the main branch。
・沒有 index.html：第 12 堂沒做完。Add file → Create new file → 檔名打 index.html → 貼上 → Commit，再到 Settings → Pages 看有沒有打開。
貼錯、存錯都不怕：再按 ✏️，Ctrl+A，貼一次就好。
-->

---

# STEP 3 檢查：打開我的網址

<Step n="3" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1fr 1.1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.1rem">
    <li>等 <b>1 分鐘</b></li>
    <li>筆電打開你的 Pages 網址，按 <code>F5</code></li>
    <li>iPad：Classroom → <b class="green">第 12 堂</b> → 點你的 <b>github.io</b> 連結 → 往下拉重新整理</li>
    <li>是<b class="yellow">今天的新遊戲</b>嗎？玩一次</li>
  </ol>
  <div class="card" style="font-size:1.05rem;margin-top:.5rem"><span class="tag">示意圖</span> 你的網址<br><b class="green">你的帳號</b>.github.io/<b class="yellow">space_shooter</b>/</div>
</div>
<div>
  <table class="sym" style="font-size:1.05rem">
    <tr><th>你看到</th><th>怎麼辦</th></tr>
    <tr><td>還是<b>舊遊戲</b></td><td>再等 1 分鐘，重新整理；看 GitHub 有沒有按<b>第二次</b> Commit</td></tr>
    <tr><td><b>404</b></td><td>網址打錯，或檔名不是 <code>index.html</code></td></tr>
    <tr><td>空白、不會動</td><td>檔案最後有 <code>&lt;/html&gt;</code> 嗎？沒有就請 AI 給完整的</td></tr>
    <tr><td>遊戲<b>不一樣</b>了</td><td>「請完全照我給的三格合成，不要改」</td></tr>
    <tr><td>iPad 上不能動</td><td>要用鍵盤的遊戲：用<b>筆電</b>玩就好</td></tr>
  </table>
  <div class="card green" style="font-size:1.1rem;margin-top:.5rem">🎉 看到了 → 你的遊戲<b>上線了</b>！</div>
</div>
</div>

<!--
⏱ 3 分鐘。學生自己做。等的時候可以先看第 19 頁。
網址不用打：從 Classroom 第 12 堂自己交的連結打開，同一個網址，內容換成新的。
還是舊遊戲最常見：Pages 更新通常 1 分鐘左右，有時候更久。筆電按 Ctrl+F5 可以強迫重新整理。先去看 GitHub 的 index.html 內容是不是新的：是新的就等，是舊的就是沒有 Commit 成功。
合成以後不能玩、又沒時間修：畫廊用 fiddle 網址玩，下課再換。
沒有遊戲、用救援 1 的學生：老師版最後一頁有已經合好的檔案，按 📋 複製，貼到 index.html。
-->

---

# 公開的網址：只放暱稱

<Step label="想一想" actor="all" />

<div class="center q" style="margin-top:0">🌐 有網址的人，<b class="pink">全世界</b>都能打開</div>

<div class="row" style="gap:1rem;margin-top:.8rem;align-items:stretch;flex-wrap:nowrap;font-size:1.3rem;line-height:1.7">
  <div class="card green" style="flex:1;margin:0"><b class="green" style="font-size:1.4rem">✅ 可以放</b><br>😎 暱稱<br>🎮 遊戲名字<br>🐸 emoji、自己畫的圖</div>
  <div class="card pink" style="flex:1;margin:0"><b class="pink" style="font-size:1.4rem">❌ 不要放</b><br>🙅 真名、學校、班級<br>📷 自己或朋友的照片<br>🏠 住址、電話、密碼</div>
</div>

<div class="card yellow center" style="font-size:1.2rem;margin-top:.8rem">👀 看一眼你的<b>開始畫面</b>和<b>勝利畫面</b>：有真名嗎？</div>

<!--
⏱ 1 分鐘。老師念，第 12 堂教過。「你可以把網址給家人，家人也可以再給別人，所以裡面只放暱稱。」
有人發現真名：GitHub → index.html → ✏️ → Ctrl+F 找名字 → 改成暱稱 → Commit changes。
-->

---

# 畫廊規則：筆電不動，人換座位

<Step label="畫廊" actor="all" />

<div class="cols" style="grid-template-columns:1.15fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.35rem">
    <li>你的筆電：打開<b>你的遊戲</b>，停在<b>開始畫面</b></li>
    <li>聽到「換！」→ 每個人往<b>右邊</b>走一個位子</li>
    <li>玩面前的遊戲 <b>3 分鐘</b></li>
    <li>回到<b>開始畫面</b>，再等下一次「換！」</li>
  </ol>
  <div class="card yellow" style="font-size:1.25rem;margin-top:.8rem">🙊 不碰別人的程式，不關視窗，不說「好爛」</div>
</div>
<div>
  <div class="gal">
    <div>💻<small>小安</small></div><div>💻<small>小寶</small></div><div>💻<small>小晴</small></div><div>💻<small>小樂</small></div>
  </div>
  <div class="center" style="font-size:1.6rem;font-weight:900;color:var(--yellow)">🧑 ➜ 🧑 ➜ 🧑 ➜ 🧑</div>
  <div class="small center">示意圖 · 坐最後一個位子的人走到第一個</div>
  <div class="card green" style="font-size:1.15rem;margin-top:.8rem"><b>🕵️ 邊玩邊找答案</b><br>這個遊戲的<b class="neon">目標</b>是什麼？<br>我最喜歡<b class="orange">哪一個地方</b>？</div>
</div>
</div>

<style>
.gal { display: grid; grid-template-columns: repeat(4, 1fr); gap: .5rem; margin-top: .3rem; }
.gal > div { border: 3px solid var(--neon); background: #0c1130; text-align: center; font-size: 2rem; line-height: 1.3; padding: .2rem 0; }
.gal small { display: block; font-size: 1rem; font-weight: 900; }
</style>

<!--
⏱ 2 分鐘。老師念規則，並用手指出換位子的方向，請每個人先指一下「我下一個要坐哪裡」。
網址不用傳來傳去：筆電留在原位，螢幕上是自己的遊戲，人移動就好。鍵盤的遊戲也能玩。
Pages 還沒好的人：打開自己的 fiddle，按 Run，也可以參加。
畫面大一點：按 F11 全螢幕，再按一次 F11 離開。
-->

---

# 畫廊：玩 3 個同學的遊戲

<Step label="畫廊" actor="all" />

<div class="row" style="gap:1rem;margin-top:.1rem;flex-wrap:nowrap;align-items:stretch">
  <div class="card center" style="flex:1;margin:0"><div class="tag neon">第 1 輪</div><div class="huge">🎮</div><b style="font-size:1.4rem">右邊第 1 台</b><div style="font-size:1.15rem">玩 3 分鐘</div></div>
  <div class="card yellow center" style="flex:1;margin:0"><div class="tag">第 2 輪</div><div class="huge">🕹️</div><b style="font-size:1.4rem">右邊第 2 台</b><div style="font-size:1.15rem">玩 3 分鐘</div></div>
  <div class="card green center" style="flex:1;margin:0"><div class="tag green">第 3 輪</div><div class="huge">👾</div><b style="font-size:1.4rem">右邊第 3 台</b><div style="font-size:1.15rem">玩 3 分鐘</div></div>
</div>

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.9rem;gap:1rem">
  <div class="card orange" style="margin:0;font-size:1.25rem;line-height:1.6">🧠 每一台記住：<br><b>目標</b>是什麼？＋一個<b>我喜歡的地方</b></div>
  <div class="card pink" style="margin:0;font-size:1.25rem;line-height:1.6">🐛 遇到 bug 或玩完了？<br>按<b>再玩一次</b>，或按 <code>F5</code> 重來</div>
</div>

<!--
⏱ 14 分鐘：每一輪 4 分鐘（換位子 30 秒＋玩 3 分鐘＋說一句 30 秒）× 3 輪，最後 2 分鐘回到自己的位子、收心。
老師用手機或投影計時。每輪的口令：
・「換！」→ 走到右邊的位子。
・3 分鐘到：「停！手離開鍵盤。說說看：你面前的遊戲，目標是什麼？」請一兩個人說。
・「請把遊戲按回開始畫面。」→「換！」
玩不下去的遊戲：請學生先看開始畫面寫什麼，還是不行就按 F5。
有人覺得某個遊戲太簡單、太難：「記下來，等一下變成一個 💡。」
12 個人排成一圈最好走；排成兩排時，第一排往右、第二排往左，連成一圈。
時間不夠：只做 2 輪。
-->

---

# ⭐＋💡 留給同學

<Step label="畫廊" actor="all" />

<div class="center" style="font-size:1.25rem;margin-top:-.1rem">找到你剛剛玩的遊戲的<b class="yellow">作者</b>，走過去說給他聽</div>

<div class="card green" style="font-size:1.55rem;line-height:1.7;margin-top:.7rem">⭐ 我喜歡你的＿＿＿＿，因為＿＿＿＿。</div>
<div class="card yellow" style="font-size:1.55rem;line-height:1.7">💡 如果＿＿＿＿，會更好玩。</div>

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.7rem;gap:1rem">
  <div class="card" style="margin:0;font-size:1.15rem"><b>說得具體</b><br>「撞到石頭會閃紅色，好緊張！」<br>比「很好玩」更棒</div>
  <div class="card pink" style="margin:0;font-size:1.15rem"><b>聽的人只要說</b><br>「謝謝你玩我的遊戲！」🙌</div>
</div>

<!--
⏱ 2 分鐘。全班站起來走動，每個人說給 3 位作者聽。
老師先示範一句：「我喜歡你的貓，因為牠贏了會跳舞。如果有第二關，會更好玩。」
聽的人不用解釋、不用說「那是因為……」，說謝謝就好。
巡堂看有沒有人沒被說到，老師自己去給他一個 ⭐。
-->

---

# 發表句：我決定，AI 幫我寫

<Step label="發表" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🎤 我的發表句">
<p>我的遊戲叫「<Ph hover="就是設計卡的遊戲名字">遊戲名字</Ph>」。</p>
<p><b class="neon">目標：</b>你要<Ph hover="範例：接到 10 顆星星">做到什麼？</Ph>。</p>
<p><b class="green">規則：</b>你可以<Ph hover="範例：左右移動，躲石頭">做什麼？</Ph>。</p>
<p><b class="pink">挑戰：</b>難的是<Ph hover="範例：石頭越來越快">什麼讓它變難？</Ph>。</p>
<p><b class="orange">回饋：</b>做對了會<Ph hover="範例：叮一聲、分數跳">遊戲怎麼回答？</Ph>。</p>
<p>🙋 <b>我決定</b><Ph hover="範例：用貓當主角、3 條命">你決定了什麼？</Ph>，<br>🤖 <b>AI 幫我寫</b><Ph hover="範例：石頭掉下來的程式">AI 寫了什麼？</Ph>。</p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 7 格</b>（看你的設計卡：文件第 4 區）<br>
    <span class="n">1</span>名字<br>
    <span class="n">2</span>–<span class="n">5</span>目標 規則 挑戰 回饋<br>
    <span class="n">6</span>我決定　<span class="n">7</span>AI 幫我寫
    <Bank words="主角|畫面|規則|難度|聲音|移動|計分" /></div>
  <div class="card green" style="font-size:1.08rem"><b>🙋 我決定的</b>：點子、畫面、規則、難不難、哪個 bug 先修</div>
  <div class="card orange" style="font-size:1.08rem"><b>🤖 AI 做的</b>：照你說的，把程式寫出來</div>
</div>
</div>

<!--
⏱ 3 分鐘。先問：「你的遊戲是誰做的？你，還是 AI？」讓學生說。「點子、規則、好不好玩，都是你決定的。程式是 AI 照你說的寫的。兩個都說出來，才誠實，也才知道自己多厲害。」
學生自己填，不想打字的人看著空格在心裡想好就可以，等一下用說的。
設計卡在「我的遊戲文件」第 4 區，可以直接複製貼上。
參考答案：太空貓大冒險；接到 10 顆星星；左右移動，躲石頭；石頭越來越快；叮一聲、分數跳；我決定用貓當主角、只有 3 條命；AI 幫我寫石頭掉下來的程式。
常見：學生說「我什麼都沒做，都是 AI 寫的」→ 問他：「誰想到要用貓的？誰發現分數沒有歸零？」
-->

---

# 發表會 🎤

<Step label="發表" actor="all" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div class="card" style="margin-top:0;font-size:1.3rem;line-height:1.75">
    🎮 我的遊戲叫＿＿＿＿<br>
    <b class="neon">目標</b>是＿＿＿＿，<b class="green">規則</b>是＿＿＿＿<br>
    <b class="pink">挑戰</b>是＿＿＿＿，<b class="orange">回饋</b>是＿＿＿＿</div>
  <div class="card yellow" style="font-size:1.45rem;line-height:1.7">🙋 我決定＿＿＿＿，<br>🤖 AI 幫我寫＿＿＿＿。</div>
</div>
<div>
  <div class="card green" style="margin-top:0;font-size:1.2rem;line-height:1.7"><b>上台的人</b><br>⏱ 每人 <b>40 秒</b><br>📺 投影你的遊戲<br>💬 看著第 23 頁說就好</div>
  <div class="card pink" style="font-size:1.2rem;line-height:1.7"><b>台下的人</b><br>👂 聽：他<b>決定</b>了什麼？<br>👏 說完，用力拍手</div>
</div>
</div>

<!--
⏱ 3 分鐘。請 3–4 位學生上台，每人約 40 秒。先問有沒有自願的，再點名。
投影：老師電腦從 Classroom 第 12 堂打開他的 Pages 連結（同一個網址，已經是新遊戲）。
每個人說完，問台下：「他決定了什麼？」
不敢上台的人：坐在位子上說最後一句「我決定……，AI 幫我寫……」就好。
還有時間（或前面 30 分鐘緩衝沒用完）：讓全班都說最後一句，一人一句，繞一圈。
-->

---

# 你從零做出一個遊戲！

<div class="wall">
  <div><img src="/img/real-shooter.png" alt="Space shooter"><b>射擊</b></div>
  <div><img src="/img/real-soccer.png" alt="Soccer"><b>足球</b></div>
  <div><img src="/img/real-dodge.png" alt="Dodge"><b>躲避</b></div>
  <div><img src="/img/real-memory.png" alt="Memory match"><b>翻牌</b></div>
  <div><img src="/img/real-quiz.png" alt="Quiz"><b>問答</b></div>
  <div><img src="/img/real-maze.png" alt="Maze"><b>迷宮</b></div>
  <div><img src="/img/real-platformer.png" alt="Platformer"><b>跳跳</b></div>
  <div><img src="/img/real-clicker.png" alt="Clicker"><b>點點</b></div>
  <div class="me"><span>🌟</span><b>你的遊戲</b></div>
</div>
<div class="small">真實畫面 · 我們做過的遊戲</div>

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.4rem;gap:1rem">
  <div class="card" style="margin:0;font-size:1.12rem;line-height:1.6"><b>🎯 遊戲設計四個字</b><br><b class="neon">目標</b> · <b class="green">規則</b> · <b class="pink">挑戰</b> · <b class="orange">回饋</b></div>
  <div class="card" style="margin:0;font-size:1.12rem;line-height:1.6"><b>🏁 完整遊戲五格</b><br><b class="c-start">開始</b> · <b class="c-play">玩</b> · <b class="c-win">贏</b> · <b class="c-lose">輸</b> · <b>重玩</b></div>
</div>
<div class="center yellow" style="font-weight:900;font-size:1.3rem;margin-top:.5rem">🤖 說清楚 ➜ 🎮 玩一次 ➜ 🔧 再改 ➜ 你可以做出任何遊戲！</div>

<style>
.wall { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .45rem; margin-top: .3rem; }
.wall > div { border: 3px solid #fff; background: #0c1130; text-align: center; font-size: 1.05rem; }
.wall img { width: 100%; height: 6rem; object-fit: cover; display: block; }
.wall .me { grid-column: span 2; border-color: var(--yellow); color: var(--yellow); font-size: 1.2rem; }
.wall .me span { display: block; height: 5.8rem; line-height: 5.8rem; font-size: 3.6rem; }
</style>

<!--
⏱ 2 分鐘。「第一堂課，你們還在學複製貼上。現在你有一個自己的遊戲，全世界都能玩。」
問：「哪一個遊戲你最喜歡？哪一堂最難？」請兩三個人說。
全班一起念四個字、五格，還有最後一行。
回家可以繼續：JSFiddle、GitHub、AI 都還能用。想改遊戲，就走第 15 頁那條路。
-->

---

# 繳交最後的連結

<Step label="交作業" actor="all" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.1rem">
<div>
  <ol class="steps" style="font-size:1.2rem">
    <li><b>Google Classroom</b> → <b class="green">第 15 堂：我的遊戲 ②</b></li>
    <li><b class="yellow">＋ 新增或建立</b> → <b class="yellow">連結</b> → 貼 <b>Pages 網址</b></li>
    <li>再一次 → <b class="yellow">連結</b> → 貼 <b>fiddle 網址</b>（有版本編號）</li>
    <li>按 <b class="neon">繳交</b> ✅</li>
  </ol>
  <div class="card yellow" style="font-size:1.25rem;margin-top:.8rem">💌 把 Pages 網址傳給<b>家人</b>：「這是我做的遊戲！」</div>
</div>
<div>
  <div class="card" style="margin-top:.2rem;font-size:1.1rem;line-height:1.8"><span class="tag">示意圖</span> <b>要交 2 個連結</b><br>🍱 你的帳號.github.io/space_shooter/<br><span class="small">給大家玩的</span><br>🍳 jsfiddle.net/k3x9ab2q/<b class="pink">8</b><br><span class="small">給老師看怎麼做的</span></div>
</div>
</div>

<!--
⏱ 2 分鐘。每堂都做的，只提醒：兩個連結都要有。
最常錯：只交一個；fiddle 沒有版本編號；交了第 14 堂的舊網址（遊戲編號不一樣，因為今天 Fork 過）。
Pages 沒做好的人：先交 fiddle 網址就算完成，Pages 之後可以補。
最後：「謝謝大家，你們都是遊戲設計師了！」全班拍手。
-->

---
hostOnly: true
---

# 救援站：老師說了才打開

<div class="warn center" style="font-size:1.2rem;margin-top:-.1rem">⚠️ 這是<b>老師的</b>遊戲。學生 Fork 之後按 <b>☁️ Save</b>，確認遊戲編號是<b>自己的</b></div>

<div class="rescue" style="margin-top:.8rem">
  <div class="card yellow"><div class="tag">沒有遊戲的人</div><div>太空貓接星星（救援 1）<br><span class="small">上次缺席、找不到 fiddle。五格都能走完，Fork 後從第 11 頁開始改成自己的</span></div><Fiddle k="rescue1" /></div>
  <div class="card green"><div class="tag green">合成失敗的人</div><div>已經合好的一個 HTML 檔<br><span class="small">同一個遊戲，多了手指控制。貼到 GitHub 的 index.html。只給用救援 1 的人</span></div><CopyFile name="catch" label="接星星" /></div>
  <div class="card pink"><div class="tag pink">AI 一直修壞的人</div><div>不用新的遊戲<br><span class="small">① 退回能玩的版本（第 5 頁）② AI 開新對話 ③ 還是不行：這個 bug 先不修，直接發布</span></div></div>
</div>

<style>
.rescue { display: grid; grid-template-columns: repeat(3, 1fr); gap: .7rem; }
.rescue .card { margin: 0; display: flex; flex-direction: column; gap: .5rem; font-size: 1.12rem; font-weight: 900; }
.rescue .card > :nth-child(3) { margin-top: auto; word-break: break-all; }
</style>

<!--
救援 1（太空貓接星星） [[fiddle:rescue1]]

⏱ 0 分鐘（不用上；只在學生卡住時用）。老師頁，學生網站看不到，所以連結要由老師投影或貼到 Classroom。
救援 1 和第 14 堂是同一個：← → 移動 🐱，接 ⭐ 加分、碰 🪨 少一條命，10 顆贏、命用完輸。它只能用鍵盤玩。
合好的 HTML 檔（public/rescue/catch.html）多了手指控制：按住遊戲區的左半邊往左走、右半邊往右走，iPad 也能玩。
學生自己的遊戲合不起來時，不要給他這個檔案（那不是他的遊戲）：老師用自己的 AI 帳號幫他合，或畫廊先用 fiddle 網址。
-->
