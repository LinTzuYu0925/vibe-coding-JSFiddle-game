---
theme: default
title: 我的遊戲 ①：企劃、製作、試玩
info: |
  國小 Vibe Coding 遊戲課第 14 堂：最後兩堂做自己的遊戲（第一堂）。設計卡＋遊戲畫面草圖、請 AI 給點子再自己選、用四格 Prompt 做出完整遊戲（開始、玩、贏、輸、重玩）、和夥伴試玩。
colorSchema: dark
layout: default
transition: slide-left
mdc: true
aspectRatio: 16/9
fonts:
  provider: none
---

# 我的遊戲 ①：企劃、製作、試玩

<div class="cols" style="grid-template-columns:3fr 2fr;align-items:center;margin-top:.6rem">
<div>
  <div class="tag green" style="font-size:.9rem">第 14 堂</div>
  <div class="big">最後兩堂，做<br><span class="yellow">你自己的遊戲</span> 🎮</div>
  <div class="row" style="justify-content:flex-start;gap:.5rem;margin-top:1.2rem">
    <span class="tag neon">📝 設計卡</span>
    <span class="tag orange">🎨 畫面草圖</span>
    <span class="tag pink">🤖 請 AI 給點子</span>
    <span class="tag green">👫 夥伴試玩</span>
  </div>
  <p class="small" style="margin-top:1.2rem">國小 Vibe Coding 遊戲課 · JSFiddle ＋ AI</p>
</div>
<div class="center">
  <div class="shot fit" style="--h:14rem">
    <span class="label tag neon">真實畫面 · 我們做過的遊戲</span>
    <img src="/img/real-memory.png" alt="The memory match game made in class 8">
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。「前面我們玩了好多老師準備好的遊戲。最後兩堂，換你當遊戲設計師：做你自己的遊戲。今天企劃、做出來、請夥伴試玩；下一堂修好、放到網路上、發表給大家看。」

【課前準備，第一次用這份投影片一定要看】
1. 兩個 fiddle 要先做好，網址填在 14-my-game-build/fiddles.json（只改這一個地方，投影片和備註的連結會自動更新）：
   ・blank：空白完整遊戲（原始碼 starter/blank-game.html）：路 A 不用它（路 A 從全空的 JSFiddle 開始，HTML、CSS、JS 都請 AI 寫，才不會被老師的畫面框住）；只有 AI 一直寫不好、想要現成畫面的學生才給。
   ・rescue1：空白完整遊戲＋一個小玩法（太空貓接星星，原始碼 starter/rescue-1.html）：AI 一直寫不好時給學生。
   「舊遊戲」那條路用第 8、9、10、11、13 堂的完整版，網址已經在 fiddles.json 裡。
2. Google Classroom 建立作業「第 14 堂：我的遊戲 ①」：把 starter/my-game-doc.docx 上傳到 Google 雲端硬碟，用 Google 文件開啟，在作業附上這份文件並選「為每位學生建立副本」；學生繳交的是這份文件（裡面有 fiddle 網址、點子、草圖、設計卡、夥伴的試玩記錄和 bug）。設計卡的三張範例（第 14–16 頁）可以在上課前一週貼給學生，讓他們回家先想；設計卡本身在課堂上、點子和草圖之後才填（第 17 頁）。
3. 確認學校的 Google 帳號打得開 Google Drawings（drawings.google.com）、可以用連結分享。不行的話，第 12 頁可以跳過，只用 AI 畫的文字草圖（貼在文件第 3 區）。
4. 自己用第 20 頁的 Prompt 問 ChatGPT 或 Gemini 一次：它能不能一次分成三個框寫出 HTML、CSS、JavaScript，而且五格都能走完？不能就多備一些時間給第 22 頁。
5. 這堂課 AI 額度約 6–8 則（點子、草圖、STEP 1 加 1–2 次修、STEP 2 加 1 次修）。

網址：

（選用）空白完整遊戲 [[fiddle:blank]]

救援 1（空白＋接星星小遊戲） [[fiddle:rescue1]]
-->

---

# 我們玩過的遊戲

<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.6rem;margin-top:-.1rem">
  <div class="card" style="margin:0;padding:.3rem"><div class="shot fit" style="--h:5.8rem"><img src="/img/real-shooter.png" alt="Space shooter"></div><div style="font-weight:900">🚀 太空射擊</div></div>
  <div class="card" style="margin:0;padding:.3rem"><div class="shot fit" style="--h:5.8rem"><img src="/img/real-soccer.png" alt="SUPER STRIKER football"></div><div style="font-weight:900">⚽ 足球</div></div>
  <div class="card" style="margin:0;padding:.3rem"><div class="shot fit" style="--h:5.8rem"><img src="/img/real-dodge.png" alt="Dodge game"></div><div style="font-weight:900">🪨 躲避</div></div>
  <div class="card" style="margin:0;padding:.3rem"><div class="shot fit" style="--h:5.8rem"><img src="/img/real-memory.png" alt="Memory match"></div><div style="font-weight:900">🧠 記憶翻牌</div></div>
  <div class="card" style="margin:0;padding:.3rem"><div class="shot fit" style="--h:5.8rem"><img src="/img/real-quiz.png" alt="Quiz game"></div><div style="font-weight:900">❓ 問答闖關</div></div>
  <div class="card" style="margin:0;padding:.3rem"><div class="shot fit" style="--h:5.8rem"><img src="/img/real-maze.png" alt="Maze game"></div><div style="font-weight:900">🔑 迷宮尋寶</div></div>
  <div class="card" style="margin:0;padding:.3rem"><div class="shot fit" style="--h:5.8rem"><img src="/img/real-platformer.png" alt="Platformer"></div><div style="font-weight:900">🏃 跳跳平台</div></div>
  <div class="card" style="margin:0;padding:.3rem"><div class="shot fit" style="--h:5.8rem"><img src="/img/real-clicker.png" alt="Clicker factory"></div><div style="font-weight:900">🏭 點點工廠</div></div>
</div>

<div class="card yellow center" style="margin-top:.8rem;font-size:1.3rem">❓ 每一個遊戲，都有 <b class="neon">目標</b>、<b class="green">規則</b>、<b class="pink">挑戰</b>、<b class="orange">回饋</b>。今天輪到<b>你的遊戲</b>！</div>
<div class="small" style="margin-top:.3rem">八張都是<b>真實畫面</b>（我們自己做過的遊戲）</div>

<!--
⏱ 2 分鐘。「這些遊戲你們都玩過、也都改過。隨便點一個：它的目標是什麼？挑戰是什麼？」請 2–3 位同學回答（任選，例如點記憶翻牌：目標＝找到全部的對，挑戰＝只能翻 20 步）。
再念下面那句：這四個字每個遊戲都有，今天也要用在你自己的遊戲上。
如果學生說得慢，不用補完整，重點是「每個遊戲都有這四個字」。
-->

---

# 今天的路線圖

<Step label="路線" actor="all" />

<div class="card orange" style="margin-top:.1rem;font-size:1.15rem">🤖 <b>今天跟 AI 學：</b>請 AI <b class="yellow">給點子</b>，你自己<b>選一個、說為什麼</b>（設計師是你，AI 是工具）</div>

<div class="flow road" style="margin-top:.8rem">
  <div class="card"><div class="tag neon">選路</div><div style="font-size:2.6rem">🛣️</div><div>自己做<br>或舊遊戲</div></div>
  <div class="arrow-r">➜</div>
  <div class="card orange"><div class="tag orange">點子</div><div style="font-size:2.6rem">💡</div><div>問 AI<br>自己選</div></div>
  <div class="arrow-r">➜</div>
  <div class="card pink"><div class="tag pink">草圖</div><div style="font-size:2.6rem">🎨</div><div>畫面長<br>什麼樣</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">設計卡</div><div style="font-size:2.6rem">📝</div><div>目標 規則<br>挑戰 回饋</div></div>
  <div class="arrow-r">➜</div>
  <div class="card green"><div class="tag green">做</div><div style="font-size:2.6rem">🛠️</div><div>STEP 1<br>STEP 2</div></div>
  <div class="arrow-r">➜</div>
  <div class="card"><div class="tag neon">試玩</div><div style="font-size:2.6rem">👫</div><div>夥伴玩<br>⭐ 💡 bug</div></div>
</div>

<style>
.road .card { padding: .4rem; font-size: 1.05rem; font-weight: 900; }
.road .arrow-r { font-size: 1.2rem; }
</style>

<!--
⏱ 1 分鐘。先念橘色那一行：「今天跟 AI 學一件新的事：請它給點子，但選的人是你。AI 給 5 個，你選 1 個，還要說為什麼。」
從左到右指一遍：選路 → 點子 → 草圖 → 設計卡 → 做（兩個 STEP）→ 夥伴試玩。
提醒：今天做的不是要「做完」，是做出一個能玩的版本（開始、玩、贏、輸、重玩都有）；下一堂再修好、發布。
-->

---

# 兩條路：自己做，或用舊遊戲加一點

<Step label="選路" actor="all" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div class="card green" style="margin:0;border-width:6px">
  <div class="tag green">路 A · 大家都鼓勵</div>
  <div class="big" style="font-size:1.9rem;margin:.3rem 0">🆕 自己做一個<br>新遊戲</div>
  <div style="font-size:1.1rem;line-height:1.6">從<b>全空的 JSFiddle</b> 開始：<b>畫面（HTML、CSS）和玩法（JavaScript）</b>都請 AI 照你的點子寫。<br>遊戲長什麼樣，<b>由你決定</b>。</div>
</div>
<div class="card" style="margin:0">
  <div class="tag neon">路 B · 真的沒想法才選</div>
  <div class="big" style="font-size:1.5rem;margin:.3rem 0">♻️ 用舊遊戲，<br>加一個你的變化</div>
  <div style="font-size:1.05rem;line-height:1.55">從我們做過的遊戲選一個，再<b>加一個新東西</b>（新敵人、新規則、新回饋……）</div>
</div>
</div>

<div class="card yellow center" style="margin-top:.7rem;font-size:1.2rem">✋ 老師說「路 A 的舉手」「路 B 的舉手」。想不出來？先選路 B，之後也可以換</div>

<!--
⏱ 3 分鐘。「今天最棒的事：做一個全世界只有你有的遊戲。你不用會寫程式，你有 AI。」
說明路 A：從全空的 JSFiddle 開始，不給任何現成畫面，免得框住你的設計。你把點子和草圖告訴 AI，請它分開給 HTML、CSS、JavaScript 三份，貼進三個窗格；之後畫面（HTML、CSS）定了，只改 JavaScript。
路 B 只給真的沒有想法的人：不是比較差，只是起點不同。路 B 的人也要做設計卡和草圖（針對「變化」）。
舉手：路 A 的舉手、路 B 的舉手。多數人要選路 A，如果舉手路 B 的超過 3 位，問他們怕什麼（通常是怕 AI 寫不出來）→「AI 寫不好，老師有救援 1，不會做不完。」
下一頁：A 和 B 的 Fork 不一樣。
-->

---

# 開始：空的 JSFiddle，或 Fork 舊遊戲

<Step label="SETUP" n="1" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div class="card green" style="margin:0">
  <div class="tag green">路 A · 全空的 JSFiddle</div>
  <ol class="steps" style="font-size:1.08rem">
    <li>開 <a href="https://jsfiddle.net" target="_blank" rel="noopener" style="color:var(--neon)">jsfiddle.net</a></li>
    <li>三個窗格（HTML、CSS、JavaScript）如果有字：各點一下 → <code>Ctrl+A</code> → <code>Delete</code></li>
    <li>按 <b class="neon">☁️ Save</b></li>
    <li>網址出現<b>遊戲編號</b> = <b class="green">你自己的</b> 🎉</li>
  </ol>
  <div class="small">現在是空的（正常！）AI 寫好才會有東西</div>
</div>
<div class="card" style="margin:0">
  <div class="tag neon">路 B · 舊遊戲（選一個）</div>
  <ul style="font-size:1.05rem;line-height:1.65;margin:.3rem 0 0 -.9rem;list-style:none">
    <li>🧠 記憶翻牌 <Fiddle k="old08" /></li>
    <li>❓ 問答闖關 <Fiddle k="old09" /></li>
    <li>🔑 迷宮尋寶 <Fiddle k="old10" /></li>
    <li>🏃 跳跳平台 <Fiddle k="old11" /></li>
    <li>🏭 點點工廠 <Fiddle k="old13" /></li>
  </ul>
  <div class="small">點開 → <b>Fork</b> → <b>☁️ Save</b> → 看<b>遊戲編號</b></div>
</div>
</div>

<div class="warn" style="font-size:1.05rem;margin-top:.5rem">⚠️ 路 B：遊戲編號跟老師的<b>一樣</b>？→ 還沒 Fork。<b>先 Fork 再改</b>，老師的遊戲才不會被你改掉</div>

<!--
⏱ 3 分鐘（登入時間不算在這裡）。Save、遊戲編號都是第 2 堂教過的，只提醒。
路 A：打開 jsfiddle.net，三個窗格如果有預設的字就清掉，按 ☁️ Save，看網址有遊戲編號。「現在什麼都沒有，等一下請 AI 把三個窗格都寫出來。」
路 B：五個舊遊戲的完整版（第 8、9、10、11、13 堂的完整版）。射擊、躲避、足球的完整版還沒有 fiddle，所以不放。如果有人想改射擊，請他選路 A，請 AI 寫一個新的射擊遊戲。
沒有登入 JSFiddle 的學生：Save 會要求登入嗎？不會，匿名也能 Save；但請確認網址有遊戲編號。
最常錯：路 B Fork 完沒有按 Save，遊戲編號沒變就開始改。看網址：遊戲編號跟老師的不一樣才對。
JSFiddle 介面是簡體中文（运行＝Run，保存＝Save，Fork 是分岔的圖示），位置跟之前一樣。 zh-ok
-->

---

# 新點子：請 AI 給點子，自己選

<Step label="新技巧" actor="all" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div class="card orange" style="margin:0"><span class="tag">示意圖</span> <b>AI 是點子機，你是設計師</b>
    <div style="display:flex;align-items:center;justify-content:space-around;margin-top:.5rem;font-size:2.6rem">
      <span>🤖</span><span style="font-size:1.4rem">💡💡💡💡💡</span><span style="font-size:1.4rem">➜</span><span>🧑</span><span style="font-size:1.6rem">💡</span>
    </div>
    <div style="display:flex;justify-content:space-around;font-weight:900;font-size:1.05rem"><span>AI 丟出 5 個點子</span><span>你拿起 1 個</span></div>
  </div>
  <div class="card green" style="font-size:1.1rem;line-height:1.6">✅ AI 說的<b>不一定要全部照做</b>：你可以<b>改</b>、可以<b>合併</b>、也可以<b>都不要</b>再問一次</div>
</div>
<div>
  <div class="card yellow" style="margin:0;font-size:1.2rem;line-height:1.7">每個人都做：<br>① 請 AI 給 <b>5 個點子</b><br>② 自己<b>選 1 個</b><br>③ 說出<b>為什麼</b>：<br><span class="yellow" style="font-weight:900">「我選＿＿，因為＿＿。」</span></div>
</div>
</div>

<!--
⏱ 2 分鐘。「前面的課，AI 是照你說的寫程式。今天 AI 要當點子機：你說你喜歡什麼，它給你 5 個點子；但是選哪一個是你的事。」
說明：AI 的點子可能很普通，或太難。你要選「你想玩的、你做得出來的」。選的理由比點子重要。
安全提醒：貼給 AI 的只有遊戲的想法，不放真名、學校、照片。
-->

---

# Prompt：問 AI 要 5 個點子

<Step label="點子" actor="me" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.4rem;gap:.8rem">
<div>
<div class="tag green" style="margin-bottom:.15rem">路 A · 自己做新遊戲</div>
<PromptBox title="🤖 給我 5 個點子">
<p>我是國小學生，想用 JavaScript 做一個可以在網頁上玩的小遊戲。我喜歡<Ph hover="範例：太空、貓、恐龍、美食">我喜歡什麼？</Ph>，我想做<Ph pick="射擊|躲避|配對|問答|迷宮|跳跳|點點|不知道" />類型的遊戲。請給我 5 個點子，每個點子用 2 句話說明「怎麼贏」和「怎麼玩」。只要點子，不要給程式。</p>
</PromptBox>
</div>
<div>
<div class="tag neon" style="margin-bottom:.15rem">路 B · 舊遊戲加變化</div>
<PromptBox title="🤖 給我 5 個變化">
<p>我有一個<Ph pick="記憶翻牌|問答闖關|迷宮尋寶|跳跳平台|點點工廠" />遊戲，已經能開始、玩、贏、輸、重玩。我想讓它<Ph hover="範例：更難、更好看、有聲音、有新敵人">想讓它怎麼樣？</Ph>。請給我 5 個「加一個新東西」的點子，每個點子用 2 句話說明，要小學生做得出來。只要點子，不要給程式。</p>
</PromptBox>
</div>
</div>

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.5rem;gap:.8rem">
  <div class="card pink fill" style="margin:0"><b>✏️ 填 2 格</b>（照你的路選一個框）<span class="small"><br>第 1 格：喜歡什麼，幾個字；第 2 格：選一個類型</span>
    <Bank words="太空|貓|恐龍|美食|魔法|海底|機器人" /></div>
  <div class="card green" style="margin:0;font-size:1.02rem">🔍 AI 給了<b>5 個</b>點子嗎？<br>有沒有<b>寫出怎麼贏</b>？沒有程式碼？（有的話，再按一次問）</div>
</div>

<!--
⏱ 5 分鐘。學生自己做，老師巡堂。路 A 填 2 格（喜歡什麼、哪一種遊戲），路 B 填 2 格（選哪個舊遊戲、想讓它怎麼樣）。
這一頁的 Bank 字庫：點一個字，會加到最後點的那個空格裡。
老師心裡的參考答案（學生自己的話就好）：
・路 A：「我喜歡貓」＋「躲避」→ AI 可能給：太空貓躲石頭、貓咪接魚…
・路 B：「記憶翻牌」＋「更難」→ AI 可能給：加倒數、加會亂跑的牌…
AI 常見狀況：一次給程式（說「只要點子」再問一次）、點子太大（「請給我小學生一堂課做得出來的點子」）。
貼給 AI 的只有喜歡什麼和遊戲類型，不放真名。
-->

---

# 選一個，說為什麼

<Step label="點子" actor="pair" />

<div class="card yellow center" style="margin-top:.2rem;font-size:1.6rem;line-height:1.8">「我選 <span class="pink">＿＿＿＿</span>，<br>因為 <span class="pink">＿＿＿＿</span>。」</div>

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.7rem;gap:1rem">
  <div class="card green" style="margin:0;font-size:1.1rem;line-height:1.6"><b>✅ 好理由</b><br>「我喜歡貓，而且我做得出來」<br>「我想像它一直越來越快，很刺激」</div>
  <div class="card" style="margin:0;font-size:1.1rem;line-height:1.6"><b>💡 小提醒</b><br>選第 1 個不一定好；可以<b>改一點</b>：把兩個點子<b>合在一起</b>，也可以</div>
</div>

<div class="small" style="margin-top:.5rem">說的，不用打字。兩人一組：一個人說，另一個人聽完回答「聽起來好玩嗎？哪裡不懂？」</div>

<!--
⏱ 3 分鐘。兩人一組，每人 1 分鐘說、對方 30 秒回答。
巡堂：理由只是「好看」也算，只要說得出來。不要選 AI 的第 1 個才算（有人會這樣想）。
還沒選的人：問他「5 個裡面，哪一個你最想玩？」。
-->

---

# 打開「我的遊戲文件」：做一步，貼一步

<Step label="整理" actor="me" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.05rem">
    <li><b>Google Classroom</b> → 第 14 堂作業 → 打開 <b class="green">我的遊戲文件</b>（Google 文件）</li>
    <li>第 <b class="neon">1</b> 區：寫<b>遊戲名字</b>、貼 <b>fiddle 網址</b></li>
    <li>第 <b class="orange">2</b> 區：貼 AI 的 <b>5 個點子</b>，寫「我選＿，因為＿」</li>
    <li>這個分頁<b>不要關</b>：<b>往後每做完一步，就回來貼一步</b></li>
  </ol>
  <div class="card yellow" style="font-size:1rem">⚠️ 從<b>Classroom</b> 打開（標題有你的名字），<b>不是</b>老師的原稿</div>
</div>
<div class="card" style="margin:0"><span class="tag">示意圖</span> <b>文件有 6 個區，一步一步貼</b>
  <div style="font-size:1.02rem;line-height:1.75;margin-top:.3rem">
    <span class="tag neon">1</span> 我的遊戲：名字、fiddle 網址 <span class="small">（現在）</span><br>
    <span class="tag orange">2</span> 我的點子：5 個點子、我選的 <span class="small">（現在）</span><br>
    <span class="tag pink">3</span> 畫面草圖：AI 畫的、Drawings 修好的 <span class="small">（第 11、12 頁）</span><br>
    <span class="tag green">4</span> 設計卡 <span class="small">（第 17 頁 📋）</span><br>
    <span class="tag">5</span> 夥伴的試玩和 ⭐💡🐛 <span class="small">（第 26、27 頁 📋）</span><br>
    <span class="tag neon">6</span> 下一堂我要做的 <span class="small">（最後）</span>
  </div>
</div>
</div>

<!--
⏱ 3 分鐘。「今天做的東西很多：點子、草圖、設計卡、夥伴的話。從現在開始，做完一步就貼進同一份文件，最後交給老師，下一堂也會用到。」
老師課前準備：把 starter/my-game-doc.docx 上傳 Google 雲端硬碟 → 用 Google 文件開啟 → 在 Classroom 作業按「新增或建立」→「Google 文件」附上 → 選「為每位學生建立副本」。這份文件的標題寫「我的遊戲文件」。
先貼兩樣：遊戲名字和 fiddle 網址（第 5 頁已經有遊戲編號；沒有版本編號也可以，最後再更新），以及剛才 AI 給的 5 個點子和「我選＿，因為＿」（從 AI 對話框選起來 Ctrl+C，到文件 Ctrl+V）。
之後每一頁右邊或下面都有「📄 貼進文件第 N 區」的提醒。
最常錯：學生打開的是老師的原稿（沒有學生名字）→ 要從 Classroom 的作業打開。投影片的 📋 複製要在同一個分頁，關掉分頁填的字就不見：所以設計卡、試玩記錄當場就貼，不要等到最後。
學生還沒做到的區（草圖、設計卡）先空著。
-->

---

# 為什麼要畫畫面？

<Step label="草圖" actor="all" />

<div class="cols" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin-top:-.1rem;gap:1.2rem">
<div class="card" style="margin:0"><span class="tag">示意圖</span> <b>草圖：東西放哪裡</b>
  <div class="mk">
    <div class="mk-top"><span>分數 13</span><span>第 3 波</span><span>❤️❤️</span></div>
    <div class="mk-frame">
      <div class="mk-row"><span>👾</span><span></span><span>👾</span></div>
      <div class="mk-row"><span></span><span>👾</span><span></span></div>
      <div class="mk-row"><span></span><span>🚀</span><span></span></div>
    </div>
    <div class="mk-foot">⬅️ ➡️ 移動　空白鍵射擊</div>
  </div>
</div>
<div>
  <div class="card orange" style="margin:0;font-size:1.12rem;line-height:1.6">🤖 AI <b>看不到你腦中的畫面</b>。<br>你說「有敵人」，它不知道在<b>上面</b>還是<b>旁邊</b></div>
  <div class="card yellow" style="font-size:1.12rem;line-height:1.6">🎨 一張草圖：<br>① 請 <b>AI 用表情符號畫</b><br>② 在 <b>Google Drawings</b> 修一修<br>③ 夥伴一看就知道你要做什麼</div>
  <div class="card green" style="font-size:1.05rem">不用畫得漂亮！<b>東西放哪裡</b>最重要</div>
</div>
</div>

<!--
⏱ 2 分鐘。「這個太空射擊的畫面你們都看過。如果沒有圖，要怎麼告訴 AI 『分數在左上、命在右上、敵人從上面掉下來』？用一張草圖。」
左邊是文字草圖的樣子：用表情符號和框框排出來。這個叫「示意圖」，不是遊戲。
流程：請 AI 畫（下一頁）→ 在 Google Drawings 修一修 → 貼進後面的 Prompt 當「畫面長這樣」。
-->

---

# Prompt：請 AI 畫草圖

<Step label="草圖" n="1" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 畫面草圖">
<p>我在做一個叫「<Ph hover="範例：太空貓大冒險">幫遊戲取個名字</Ph>」的網頁遊戲，遊戲區是一個 560 × 360 的長方形，上面有一條放分數和命的橫條。畫面上有：<Ph hover="範例：一隻貓在最下面，星星和石頭從上面掉下來">畫面上有什麼、放在哪裡？</Ph>。請用表情符號和文字排成 6 行以內的畫面草圖，用框線畫出遊戲區，並在旁邊標出哪裡是玩家、分數、命、敵人（或其他東西）。只要草圖，不要給程式。</p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 2 格</b><br>
    <span class="n">1</span>幫遊戲取個名字<br>
    <span class="n">2</span>畫面上有什麼、放在哪裡？（照你選的點子）<br>
    <span class="small">點一個字加到最後點的框：</span>
    <Bank words="玩家在最下面|敵人從上面掉下來|分數在左上|命在右上|牆|牌排成格子" /></div>
  <div class="card green" style="font-size:1rem">🔍 AI 的草圖有<b>框線</b>嗎？<br><b>玩家、分數、命</b>的位置對嗎？<br>不對 → 再說一次：「分數要在左上角」</div>
  <div class="card orange" style="font-size:1rem">📄 草圖 OK → 選起來 <code>Ctrl+C</code> → 貼進<b>文件第 3 區</b>「AI 畫的草圖」</div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己做。草圖是 AI 用表情符號和文字排出來的，不是遊戲，不用完美。
老師心裡的參考答案：遊戲名字「太空貓大冒險」（設計卡再用同一個名字）＋「一隻貓在最下面，星星和石頭從上面掉下來」→ AI 給 5–6 行的框框，🐱 在底下、⭐🪨 在上面，旁邊寫「玩家」「分數」。
學生常見狀況：
・AI 排得歪（表情符號寬度不一樣）：沒關係，下一頁在 Google Drawings 修；或再說「請對齊一點」。
・AI 一次給好幾種：選一個最像的。
・路 B（舊遊戲）的人：畫「加上變化以後的畫面」，例如多了一個新敵人在哪裡。
把 AI 給的草圖用滑鼠選起來 Ctrl+C，先貼進「我的遊戲文件」第 3 區（AI 畫的草圖），再貼到下一頁的 Google Drawings。
-->

---

# Google Drawings：修一修草圖

<Step label="草圖" n="2" actor="me" />

<div class="cols" style="grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);margin-top:-.3rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.02rem">
    <li>開 <a href="https://drawings.google.com" target="_blank" rel="noopener" style="color:var(--neon)">drawings.google.com</a>（學校 Google 帳號）→ <b class="yellow">空白 Blank</b></li>
    <li><b>Insert</b>（插入）→ <b>Text box</b>（文字方塊）→ 拖出框 → <code>Ctrl+V</code> 貼上草圖</li>
    <li>拖動表情符號、<b>Insert → Shape</b> 加框、加<b>標籤</b></li>
    <li>右上 <b class="green">Share</b>（共用）→ 「知道連結的任何人」→ <b>檢視者</b> → <b>Copy link</b></li>
    <li>全選 <code>Ctrl+A</code> → <code>Ctrl+C</code> → 到<b>文件第 3 區</b>「修好的草圖」<code>Ctrl+V</code>（會變成圖片）；貼不上就貼<b>連結</b></li>
  </ol>
  <div class="small">不用畫漂亮：夥伴看得懂<b>東西放哪裡</b>就好</div>
</div>
<div class="card" style="margin:0"><span class="tag">示意圖</span> <b>Google Drawings 長這樣</b>
  <div class="gdraw">
    <div class="gd-bar"><span>📄 太空貓大冒險·草圖</span><b>Share</b></div>
    <div class="gd-page">
      <div class="gd-frame">
        <div class="gd-row"><span>⭐</span><span>🪨</span><span></span><span>⭐</span></div>
        <div class="gd-row"><span></span><span></span><span>🪨</span><span></span></div>
        <div class="gd-row"><span></span><span>🐱</span><span></span><span></span></div>
      </div>
      <div class="gd-lab" style="left:3%;top:4%">分數 ↓</div>
      <div class="gd-lab" style="right:3%;top:4%">↓ 命</div>
      <div class="gd-lab" style="left:8%;bottom:4%">玩家 ↑</div>
    </div>
  </div>
</div>
</div>

<style>
.gdraw { border: 3px solid #fff; margin-top: .4rem; background: #fff; color: #111; }
.gd-bar { background: #e8eef7; padding: .2rem .5rem; font-size: .95rem; display: flex; justify-content: space-between; align-items: center; }
.gd-bar b { background: #1a73e8; color: #fff; padding: 0 .6rem; }
.gd-page { position: relative; height: 11rem; background: #fff; padding: 1.6rem 1rem .6rem; }
.gd-frame { border: 3px solid #333; height: 100%; display: flex; flex-direction: column; justify-content: space-around; }
.gd-row { display: flex; justify-content: space-around; font-size: 1.6rem; line-height: 1; }
.gd-row span { width: 2rem; text-align: center; }
.gd-lab { position: absolute; background: #ffe45e; color: #000; font-weight: 900; font-size: .9rem; padding: 0 .35rem; border: 2px solid #000; }
</style>

<!--
⏱ 4 分鐘。學生自己做，老師巡堂。右邊是示意圖（不是真實畫面），按鈕名字以學生看到的為準（學校帳號的 Google 介面可能是中文：插入、共用）。
【課前一定要試】用學校的 Google 帳號開 drawings.google.com：能不能開、能不能「共用→知道連結的任何人→檢視者」、貼進 Classroom 作業的連結能不能打開。學校帳號可能擋掉外部分享：那就改成「只有同一個學校的人」，夥伴也是同校所以看得到。實在不行：這頁跳過，AI 畫的文字草圖就夠，直接貼進第 20 頁的 Prompt。
最常卡住：
・貼上以後表情符號排歪了：Text box 的字型換成「Consolas」或「等寬字型」，比較整齊；不用太完美。
・找不到 Share：右上角藍色大按鈕。
・夥伴打不開：Share 的「一般存取權」還是「受限」→ 改成「知道連結的任何人」。
・沒有時間：只做到第 2 步（貼進文字方塊）就可以。
-->

---

# 有點子、有畫面了：寫設計卡

<Step label="檢查" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <div class="card green" style="margin:0;font-size:1.15rem;line-height:1.6"><b>✅ 你已經有了</b><br>💡 一個<b>點子</b>（我選＿＿，因為＿＿）<br>🎨 一張<b>草圖</b>（東西放哪裡）</div>
  <div class="card yellow" style="font-size:1.15rem;line-height:1.6"><b>📝 下一步：把它寫成設計卡</b><br>看著草圖想：<b>怎麼贏？能做什麼？什麼讓它難？做了遊戲怎麼回答？</b><br>先看範例（下一頁起），再寫自己的（第 17 頁）。</div>
</div>
<div class="card" style="margin:0"><span class="tag">示意圖</span> <b>設計卡長這樣</b>
  <div class="dc sm" style="margin-top:.4rem">
    <div class="g"><b>目標</b>我要做到什麼？</div>
    <div class="r"><b>規則</b>我可以做什麼？</div>
    <div class="c"><b>挑戰</b>什麼讓它變難？</div>
    <div class="f"><b>回饋</b>我做了，遊戲怎麼回答？</div>
    <div class="wide"><b>完整遊戲</b>開始 ➜ 玩 ➜ 贏 ➜ 輸 ➜ 重玩</div>
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。「剛才你選了一個點子，也畫了畫面。現在把腦中的遊戲，整理成四個字：目標、規則、挑戰、回饋。」
指著草圖：「看你的畫面，玩的人要做什麼才贏？」想不出來的人：不用急，下面有三張範例。
設計卡是你的計畫，不是考試，寫短短的就好（每格 12 個字以內）。
-->
---

# 設計卡：四格在問什麼？

<Step label="範例 ①" actor="teacher" />

<div class="cols" style="grid-template-columns:1.6fr 1fr;margin-top:-.2rem;gap:1.2rem;align-items:start">
<div>
  <div class="tag green" style="margin-bottom:.2rem">範例 ① 🚀 太空射擊（第 2、6 堂）</div>
  <div class="dc">
    <div class="g"><b>目標</b><small>我要做到什麼才算贏？</small>打到 <span class="yellow">20 分</span></div>
    <div class="r"><b>規則</b><small>我可以做什麼、不能做什麼？</small>← → 移動、空白鍵射擊；被撞 −1 條命</div>
    <div class="c"><b>挑戰</b><small>什麼讓它變難？</small>敵人<span class="yellow">一波比一波快</span>、只有 3 條命</div>
    <div class="f"><b>回饋</b><small>我做了一件事，遊戲怎麼回答我？</small>打中 +1 分、被撞少一顆 ❤️</div>
    <div class="wide"><b>完整遊戲</b>開始：「開始」鈕　贏：20 分　輸：命用完　重玩：「再玩一次」</div>
  </div>
</div>
<div class="center">
  <div class="shot fit" style="--h:15.5rem"><span class="label tag green">真實畫面</span><img src="/img/real-shooter.png" alt="Space shooter with labels">
    <div class="hl" style="left:7%;top:6%;width:21%;height:5.5%"></div><div class="hl-note" style="left:2%;top:13%">分數</div>
    <div class="hl" style="left:69%;top:6%;width:24%;height:5.5%"></div><div class="hl-note" style="left:62%;top:13%">命</div>
    <div class="hl" style="left:83%;top:43%;width:10%;height:6%"></div><div class="hl-note" style="left:60%;top:50%">敵人</div>
    <div class="hl" style="left:45%;top:78%;width:11%;height:7%"></div><div class="hl-note" style="left:20%;top:86%">玩家</div>
  </div>
</div>
</div>

<!--
⏱ 3 分鐘。老師示範，念給學生聽：「我們用大家都玩過的第一個遊戲，太空射擊，來看設計卡。」
每一格先念標題下面那句小字（這一格在問什麼），再念答案。
右邊的真實畫面：紅框標出分數、命、敵人、玩家：「設計卡寫的東西，畫面上都看得到。」
【課前對照 06-shooter-challenge/starter/ 的原始碼】：20 分、3 條命、一波比一波快（每 10 秒），數字以原始碼為準；不一樣就改這張卡。
下一頁：猜猜看。
-->

---

# 猜猜看：這句是哪一格？

<Step label="猜猜看" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.1rem;gap:1.4rem">
  <div class="card" style="margin:0;font-size:1.5rem;line-height:1.7;text-align:center"><span class="tag">示意圖</span><br>🧠 記憶翻牌<br><b class="yellow">「只能翻 20 步」</b></div>
  <div class="card" style="margin:0;font-size:1.5rem;line-height:1.7;text-align:center"><span class="tag">示意圖</span><br>🧠 記憶翻牌<br><b class="yellow">「翻開、配對的留著、<br>不一樣晃一下」</b></div>
</div>

<div class="dc" style="margin-top:.9rem;grid-template-columns:repeat(4,1fr)">
  <div class="g"><b>目標</b></div><div class="r"><b>規則</b></div><div class="c"><b>挑戰</b></div><div class="f"><b>回饋</b></div>
</div>
<div class="center q" style="margin-top:.6rem">❓ 左邊是哪一格？右邊呢？</div>

<!--
⏱ 2 分鐘。全班一起，老師念左邊那句，請大家喊出哪一格（挑戰），再念右邊（回饋）。答案當場說，不需要答案頁。
左：「只能翻 20 步」＝挑戰（什麼讓它變難）。右：「翻開、配對的留著、不一樣晃一下」＝回饋（我翻牌，遊戲怎麼回答我）。
容易搞混：「規則」是可以做什麼、不能做什麼（例如：一次翻兩張）；「回饋」是遊戲怎麼回答你。
再多問一句：「翻兩張才比一下」是哪一格？（規則）
-->

---

# 三張範例比一比

<Step label="範例" actor="all" />

<div class="small" style="margin-top:-.3rem">三張圖都是<b>真實畫面</b>。同樣四個標題，每個遊戲不一樣：<b>你寫你自己的遊戲</b>。</div>

<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7rem;margin-top:.2rem;align-items:start">
  <div>
    <div class="tag green">🚀 太空射擊</div>
    <div style="margin:.3rem 0 .4rem"><div class="shot fit" style="--h:5.6rem"><img src="/img/real-shooter.png" alt="Space shooter"></div></div>
    <div class="dc sm" style="grid-template-columns:1fr">
      <div class="g"><b>目標</b>打到 20 分</div>
      <div class="r"><b>規則</b>← → 移動、空白鍵射擊</div>
      <div class="c"><b>挑戰</b>一波比一波快、3 條命</div>
      <div class="f"><b>回饋</b>+1 分、少一顆 ❤️</div>
    </div>
  </div>
  <div>
    <div class="tag neon">🧠 記憶翻牌</div>
    <div style="margin:.3rem 0 .4rem"><div class="shot fit" style="--h:5.6rem"><img src="/img/real-memory.png" alt="Memory match"></div></div>
    <div class="dc sm" style="grid-template-columns:1fr">
      <div class="g"><b>目標</b>找到全部 6 對</div>
      <div class="r"><b>規則</b>一次翻兩張，一樣才留著</div>
      <div class="c"><b>挑戰</b>只能翻 20 步</div>
      <div class="f"><b>回饋</b>配對的留著、不一樣晃一下</div>
    </div>
  </div>
  <div>
    <div class="tag">🔑 迷宮尋寶</div>
    <div style="margin:.3rem 0 .4rem"><div class="shot fit" style="--h:5.6rem"><img src="/img/real-maze.png" alt="Maze"></div></div>
    <div class="dc sm" style="grid-template-columns:1fr">
      <div class="g"><b>目標</b>拿鑰匙、開門、走到出口</div>
      <div class="r"><b>規則</b>牆擋住我、有鑰匙才開門</div>
      <div class="c"><b>挑戰</b>體力有限、地圖越來越長</div>
      <div class="f"><b>回饋</b>撿到鑰匙「🔑 有」、訊息</div>
    </div>
  </div>
</div>

<!--
⏱ 3 分鐘。三個遊戲並排：「同樣的四個標題，遊戲都不一樣。看出來了嗎？你的卡也是這樣，只是寫你的遊戲。」
請 2 位同學說：「這三個遊戲，哪一個挑戰最像你想做的遊戲？」
【課前對照原始碼】：記憶翻牌 6 對、20 步（08-memory-match/starter/）；迷宮尋寶的體力、訊息、鑰匙（10-maze-tile-map/starter/）。數字以原始碼為準。
提醒：不用寫得很長，每格幾個字就好（12 字內）。
-->

---

# 我的設計卡

<Step label="設計卡" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.4rem">
<PromptBox title="📝 我的遊戲設計卡">
<p>遊戲名字：<Ph hover="範例：太空貓大冒險">給遊戲取名字</Ph>　我的遊戲像：<Ph pick="射擊|躲避|配對|問答|迷宮|跳跳|點點|我自己想的" /></p>
<p><b>目標：</b><Ph hover="範例：撿到 10 顆星星">要做到什麼？</Ph></p>
<p><b>規則：</b><Ph hover="範例：左右鍵移動，碰到石頭少一命">可以做什麼？</Ph></p>
<p><b>挑戰：</b><Ph hover="範例：石頭越來越快">什麼讓它變難？</Ph></p>
<p><b>回饋：</b><Ph hover="範例：撿到星星有聲音、分數跳">遊戲怎麼回答我？</Ph></p>
<p><b>完整遊戲：</b>贏的畫面寫<Ph hover="範例：你撿到 10 顆星星！">贏的畫面寫什麼？</Ph>，輸的畫面寫<Ph hover="範例：石頭太多了">輸的畫面寫什麼？</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 8 格</b><span class="small">（照你的點子和草圖寫）</span><br>
    <span class="n">1</span>名字　<span class="n">2</span>選一種<br>
    <span class="n">3</span>–<span class="n">6</span>目標 規則 挑戰 回饋<br>
    <span class="n">7</span>–<span class="n">8</span>贏、輸的畫面寫什麼<br>
    <span class="small">每格幾個字（12 字內），像範例那樣</span></div>
  <div class="card yellow" style="font-size:1rem">👫 照卡片<b>念給夥伴聽</b>：夥伴說「聽起來好玩嗎？」<br><span class="small">📋 複製後貼進「我的遊戲文件」的第 4 區（第 9 頁）</span></div>
  <div class="card green" style="font-size:1rem">🔍 想不出？看<b>第 14–16 頁</b>的範例，或問老師</div>
</div>
</div>

<!--
⏱ 4 分鐘。照剛才的點子和草圖寫：看著草圖想「怎麼贏、能做什麼」，名字用草圖那一頁取的。可以參考第 14–16 頁。
8 格都綠了才會變成綠色的 📋 複製；複製後貼進「我的遊戲文件」的第 4 區（第 9 頁）。答案會留在這一頁（同一個分頁沒關掉就在），第 20 頁寫 Prompt 時回來看。
巡堂：目標有沒有「怎麼才算贏」？挑戰有沒有「什麼讓它難」？很多學生挑戰寫成「很好玩」→ 問「什麼讓它難？時間？敵人？」。
贏、輸的畫面寫什麼：這是完整遊戲的兩格（勝利、失敗），AI 會把這句話寫進畫面。
-->

---

# STEP 1 目標：做出能玩的遊戲

<Step n="1" kind="目標" actor="all" />

<div class="flow" style="margin-top:-.2rem;font-size:1rem">
  <div class="card start"><div class="tag" style="background:var(--c-start)">開始</div><div>🏁 看到遊戲名字<br>按「開始」</div></div>
  <div class="arrow-r">➜</div>
  <div class="card play"><div class="tag green">玩</div><div>⚽ 照<b>你的規則</b><br>動、得分、掉命</div></div>
  <div class="arrow-r">➜</div>
  <div class="card win"><div class="tag" style="background:var(--c-win)">贏</div><div>🏆 達到目標<br>→ 勝利畫面</div></div>
  <div class="arrow-r" style="font-size:1.1rem">或</div>
  <div class="card lose"><div class="tag" style="background:var(--c-lose)">輸</div><div>💥 命用完<br>→ 失敗畫面</div></div>
  <div class="arrow-r">➜</div>
  <div class="card start"><div class="tag" style="background:var(--c-start)">重玩</div><div>🔄 「再玩一次」<br>回到新的一局</div></div>
</div>

<div class="row" style="margin-top:.7rem;gap:.6rem;align-items:stretch;font-size:1.02rem">
  <div class="card green" style="flex:1.6;margin:0"><b>✅ 你會看到</b><br><b>路 A：</b>AI 給你 HTML、CSS、JS 三份，貼好後五格<b>都能走完</b>（開始、玩、贏、輸、重玩），畫面長得像<b>你的草圖</b><br><b>路 B：</b>你加的<b>新東西</b>出現了，舊的玩法還在</div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>按「開始」沒反應；贏不了或輸不了；「再玩一次」壞掉</div>
  <div class="card" style="flex:.9;margin:0"><b>⏭️ 之後再做</b><br>更多好玩的：STEP 2</div>
</div>
<div class="small" style="margin-top:.3rem">五格的顏色跟第 4 堂一樣：開始藍、玩綠、贏橘、輸紅</div>

<!--
⏱ 2 分鐘。「STEP 1 要做出一個完整的遊戲：從開始按鈕，到贏、到輸、到再玩一次，都要走得完。不要求好玩，要求走得完。」
路 A 的人：請 AI 把「你的設計卡＋草圖」寫成 HTML、CSS、JavaScript 三份，各貼一個窗格（這一次三個都貼；從 STEP 2 起 HTML、CSS 定了，只改 JavaScript）。路 B 的人：只加一個變化，舊的玩法不能壞（Prompt ③）。
比方：設計卡「撿到 10 顆星星贏，3 條命」→ 撿到第 10 顆就出勝利畫面、命用完就出失敗畫面、按再玩一次又是新的一局。
五格是第 4 堂的完整遊戲清單。路 A 沒有現成畫面：Prompt 裡要求 AI 自己做出開始、勝利、失敗三個畫面和再玩一次按鈕，並把「開始一局」「結束」寫成 startGame、endGame 兩個函式（方便 Ctrl+F 檢查）。
-->

---

# STEP 1 步驟

<Step n="1" kind="步驟" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.2rem;gap:1rem">
<div class="card green" style="margin:0">
  <div class="tag green">路 A · 三份各貼一格</div>
  <ol class="steps" style="font-size:1rem">
    <li><b class="pink">✏️ 寫 Prompt</b>：看第 20 頁（答案在第 17 頁的設計卡）</li>
    <li>按「📋 複製」→ 貼給 AI → 送出</li>
    <li>AI 給 <b>3 個框</b>：<b class="neon">HTML</b>、<b class="green">CSS</b>、<b class="yellow">JavaScript</b></li>
    <li>每個框右上角 <b>複製</b> → 到<b>同名的窗格</b>：點一下 → <code>Ctrl+A</code> → <code>Ctrl+V</code></li>
    <li><b>Run</b> → 照第 22 頁檢查 → <b>☁️ Save</b></li>
  </ol>
</div>
<div class="card" style="margin:0">
  <div class="tag neon">路 B · 只換函式</div>
  <ol class="steps" style="font-size:1rem">
    <li><b>複製程式</b>：JS 窗格 → <code>Ctrl+A</code> → <code>Ctrl+C</code></li>
    <li><b class="pink">✏️ 寫 Prompt</b>：看第 21 頁</li>
    <li>貼在最後一個框 → <b>📋 複製</b> → 貼給 AI</li>
    <li><code>Ctrl+F</code> 找 AI 說的函式名字 → 選起舊的 → <code>Ctrl+V</code></li>
    <li><b>Run</b> → 檢查 → <b>☁️ Save</b></li>
  </ol>
</div>
</div>
<div class="row" style="margin-top:.5rem;gap:.6rem;align-items:stretch;font-size:1rem">
  <div class="card yellow" style="flex:1.3;margin:0"><b>⚠️ 路 A：三個窗格不要貼錯</b><br>HTML 的框貼 HTML 窗格，CSS 貼 CSS，JavaScript 貼 JS。貼錯 → 一堆紅字或整片空白</div>
  <div class="card" style="flex:1;margin:0">在窗格裡按<b>滑鼠右鍵</b>也可以：全選 → 複製 → 貼上</div>
  <div class="card green" style="flex:1;margin:0">換壞了？<code>Ctrl+Z</code>，或開<b>低一點的版本編號</b></div>
</div>

<!--
⏱ 1 分鐘。路 A 這一頁和之前不一樣：AI 一次給三份（HTML、CSS、JavaScript），各貼進同名的窗格；每一格都先 Ctrl+A 再貼，把舊的換掉。這是這一堂唯一一次三個都貼；從 STEP 2 起 HTML 和 CSS 就定了，只貼 JavaScript。
路 B 跟第 10 堂一樣：只換一個完整函式，用 Ctrl+F 找。
最常錯：路 A 把三份全貼進同一個窗格（紅字、整片空白）→ 三個窗格上方有名字，對一下；AI 只給了一個框（把 HTML、CSS、JS 混在一起）→ 說「請把 HTML、CSS、JavaScript 分成三個框」。
路 B 的人如果 AI 也給 HTML、CSS：不要貼（畫面已經做好了）。
-->

---

# STEP 1 Prompt（路 A：自己做）

<Step n="1" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 1：我的遊戲（HTML、CSS、JS 分開給）">
<p>我在 JSFiddle 做一個網頁遊戲，叫「<Ph hover="就是設計卡的遊戲名字">遊戲名字</Ph>」。請你寫出整個遊戲，並且<b>分成三個程式碼框</b>給我：第一個框只放 HTML，第二個框只放 CSS，第三個框只放 JavaScript（JavaScript 不要包含 HTML 標籤）。</p>
<p class="show-only">🧑‍🏫 <b>老師寫好的背景</b>（會一起複製）：遊戲要有開始、勝利、失敗三個畫面和「再玩一次」鈕；<code>startGame</code>、<code>endGame</code> 兩個函式名字</p>
<p class="copy-only">遊戲要包含完整的五個階段：開始畫面（有遊戲名字和開始按鈕）、遊戲進行中、勝利畫面、失敗畫面，以及勝利和失敗畫面上的「再玩一次」按鈕（按了回到新的一局）。請把「開始新的一局」寫成一個叫 startGame 的函式，把「遊戲結束（贏或輸）」寫成一個叫 endGame 的函式，每個函式前面請用繁體中文簡單說明。HTML 和 CSS 會放在 JSFiddle 的 HTML 窗格和 CSS 窗格，JavaScript 放在 JavaScript 窗格；請不要用外部檔案、圖片網址或聲音檔，圖案用表情符號或 CSS 畫。</p>
<p>畫面長這樣：<Ph multi hover="貼上第 11–12 頁的草圖（文字）">貼上你的畫面草圖</Ph></p>
<p><b>① 加什麼：</b><Ph hover="範例：一個接星星的遊戲">遊戲是什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph hover="範例：左右鍵移動貓；星星掉下來，接到 +1 分；接到 10 顆就贏">它怎麼動？怎麼贏、怎麼輸？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph hover="範例：開始鈕、勝利和失敗畫面、再玩一次要能用">哪些不能壞？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph hover="範例：玩到贏一次、故意輸一次、按再玩一次">怎麼玩來檢查？</Ph></p>
<p>請先給 HTML 框，再給 CSS 框，最後給 JavaScript 框，每個框都要完整（從頭到尾），不要寫「其餘不變」。</p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 6 格</b>（答案看第 17 頁的設計卡）<br>
    <span class="n">1</span>遊戲名字<br>
    <span class="n">2</span>畫面草圖（貼上）<br>
    <span class="n">3</span>①加什麼　<span class="n">4</span>②怎麼動<br>
    <span class="n">5</span>③不能弄壞　<span class="n">6</span>④怎麼檢查<br>
    <span class="small">這一次不用貼程式（新遊戲還沒有程式）</span></div>
  <div class="card green" style="font-size:.98rem">🔍 AI 給了<b>三個框</b>嗎？（HTML、CSS、JS）<br>JS 窗格 <code>Ctrl+F</code> <code>endGame</code>：<b>找得到</b><br>玩到<b>贏</b>一次、<b>輸</b>一次</div>
</div>
</div>

<!--
⏱ 8 分鐘。學生自己做，老師巡堂。這一頁最長，因為是整個遊戲。
學生自己寫的：背景句裡的名字、草圖、①②③④（來自設計卡：①加什麼＝遊戲是什麼；②怎麼動＝規則＋怎麼贏怎麼輸；③不能弄壞＝開始鈕、畫面、再玩一次；④怎麼檢查＝玩到贏、輸、再玩）。
老師寫的（學生看不到的）：完整遊戲五個階段的要求、startGame 和 endGame 兩個函式名字（方便 Ctrl+F 檢查、之後 STEP 2 好找）、不要外部檔案和圖片網址，以及輸出形式（HTML、CSS、JavaScript 三個框、每個都完整）。因為是新遊戲，沒有「貼上最新程式」那一格。HTML 的 id、畫面大小都由 AI 照學生的草圖決定，老師不框住。
老師心裡的參考答案：名字「太空貓大冒險」；① 一個接星星的遊戲 ② 左右鍵移動貓，星星和石頭從上面掉下來，接到星星 +1 分、碰到石頭少一條命，10 顆贏、命用完輸 ③ 開始鈕、勝利和失敗畫面、再玩一次要能用 ④ 玩到贏一次、故意輸一次、再按再玩一次。
AI 常見錯誤：
・只給一半：「其餘不變」→ 說「請給完整的 JavaScript，從頭到尾」，或換成救援 1。
・只給一個框、把三種混在一起：說「請把 HTML、CSS、JavaScript 分成三個框」。
・沒有 startGame 或 endGame：說「請把開始一局寫成 startGame，結束寫成 endGame」。
・贏了不出勝利畫面：endGame(true) 沒被叫到，第 22 頁會抓到。
・AI 用 <canvas>：可以，不用改。
救援：AI 一直寫不出來或額度用完 → 老師給救援 1（空白＋接星星小遊戲，HTML、CSS、JS 都有）當起點，Fork 後用 STEP 2 改成自己的。
-->

---

# STEP 1 Prompt（路 B：舊遊戲）

<Step n="1" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 1：加一個變化（只換改到的函式）">
<p>我在 JSFiddle 玩一個<Ph pick="記憶翻牌|問答闖關|迷宮尋寶|跳跳平台|點點工廠" />遊戲。這個遊戲已經能開始、玩、贏、輸、重玩。我想加一個變化。</p>
<p class="copy-only">HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b><Ph hover="範例：一個會亂跑的敵人">要加什麼新東西？</Ph></p>
<p><b>② 怎麼動：</b><Ph hover="範例：每 3 秒出現在地圖上，碰到少一點體力">它怎麼動？碰到會怎樣？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph hover="範例：原本的贏、輸、再玩一次要能用">哪些不能壞？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph hover="範例：玩一局，看新敵人有沒有出現">怎麼玩來檢查？</Ph></p>
<p>請只給我「改到的完整函式」，並寫出每個函式的名字，不要給整份程式。</p>
<p><Ph code hover="先在 JS 窗格 Ctrl+A、Ctrl+C，再回到這裡 Ctrl+V">貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 5 格</b><br>
    <span class="n">1</span>選哪個舊遊戲<br>
    <span class="n">2</span>–<span class="n">5</span>①②③④<br>
    <span class="small">① 就是你在第 8 頁選的那個點子</span><br>
    <span class="small">外加：貼上 JavaScript</span></div>
  <div class="card green" style="font-size:.98rem">🔍 <code>Ctrl+F</code> 找 AI 說的<b>函式名字</b>：<b>只有 1 個</b>（換掉舊的）<br>玩一局：<b>新東西</b>有出現，<b>舊的玩法</b>還在</div>
</div>
</div>

<!--
⏱ 0 分鐘（只有路 B 的人看這一頁；時間算在上一頁的 8 分鐘裡）。路 B 的人通常 3–5 位，老師巡堂時特別看他們。
跟路 A 不一樣：只請 AI 給「改到的完整函式」，用第 10 堂的方法：Ctrl+F 找函式名字 → 選起舊的 → 貼上。AI 給好幾個函式的話，一個一個換。
老師心裡的參考答案：記憶翻牌，點子「加倒數 30 秒」：① 倒數計時 ② 每秒減 1，到 0 就輸 ③ 原本翻牌、配對、贏、再玩要能用 ④ 玩一局看秒數有沒有跑。
① 加什麼新東西＝學生在第 8 頁選的點子；所以這一頁只有 5 格（選遊戲＋①②③④）。
-->

---

# STEP 1 檢查：五格都能走完嗎？

<Step n="1" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.06rem">
  <li>🏁 <b>Run</b> → 看到<b>開始畫面</b>，按 ▶ 開始</li>
  <li>⚽ <b>玩</b>：東西會動、分數會變，跟你的草圖像不像？</li>
  <li>🏆 <b>贏</b>一次：<code>Ctrl+F</code> 找<b>贏的數字</b>（例如 10）改成 <code>1</code> → 很快就贏 → <b class="pink">改回來</b></li>
  <li>💥 <b>輸</b>一次：<code>Ctrl+F</code> 找<b>命的數字</b>（例如 3）改成 <code>1</code> → 故意輸 → <b class="pink">改回來</b></li>
  <li>🔄 按「再玩一次」：新的一局，分數歸零、命回來</li>
</ul>
<div class="card green" style="font-size:1.05rem;margin-top:.4rem">🎉 都打勾、改回來 → <b>☁️ Save</b> → STEP 1 完成！</div>
<div class="small">😵 卡住 10 分鐘？<b>舉手</b>，老師會給你救援</div>
</div>
<div>
  <table class="sym">
    <tr><th>你看到</th><th>這樣告訴 AI</th></tr>
    <tr><td>按了開始沒反應</td><td>「我按了開始，看到空的遊戲區，什麼都沒動」</td></tr>
    <tr><td>玩到目標還是不贏</td><td>「我得到 10 分，沒有出勝利畫面」</td></tr>
    <tr><td>命用完還在玩</td><td>「命變成 0，沒有出失敗畫面」</td></tr>
    <tr><td>再玩一次後壞了</td><td>「按再玩一次，分數沒歸零」</td></tr>
    <tr><td>畫面一片空白</td><td>「換了以後，什麼都看不到」（先 <code>Ctrl+Z</code>）</td></tr>
  </table>
</div>
</div>

<!--
⏱ 6 分鐘。一項一項打勾，都過才 ☁️ Save。
「改小數字再測」是第 8 堂學過的：不用真的玩到 10 分，把贏的數字改成 1。學生不知道哪一個是數字時，叫他們 Ctrl+F 找設計卡寫的數字（10、3 之類）。改完一定要改回來再 Save。
症狀表：一次只告訴 AI 一個問題，用「我做了什麼＋看到什麼＋我期待什麼」，並貼上最新的 JavaScript。
路 B 的人：檢查「新東西有出現」和「舊的玩法還在」。
卡住 10 分鐘、AI 額度用完：老師給救援 1（空白＋接星星小遊戲，是五格都能走完的版本），學生從那裡開始做 STEP 2。
-->

---

# STEP 2：再改一個地方

<Step n="2" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 2：讓它更好玩（只換改到的函式）">
<p>我的網頁遊戲「<Ph hover="就是設計卡的遊戲名字">遊戲名字</Ph>」已經能開始、玩、贏、輸、重玩。HTML 和 CSS 已經做好了，請只改 JavaScript。我想改<Ph pick="規則|挑戰|回饋" />這一格。</p>
<p><b>① 加什麼：</b><Ph hover="範例：石頭越掉越快">要加什麼？</Ph></p>
<p><b>② 怎麼動：</b><Ph hover="範例：每接到 3 顆星星，石頭速度加 1，最快 6">怎麼動？數字是多少？</Ph></p>
<p><b>③ 不能弄壞：</b><Ph hover="範例：開始、贏、輸、再玩一次都要還能用">哪些不能壞？</Ph></p>
<p><b>④ 怎麼檢查：</b>我會<Ph hover="範例：接 3 顆星星，看石頭是不是變快">怎麼玩來檢查？</Ph></p>
<p>請只給我「改到的完整函式」，並寫出每個函式的名字，不要給整份程式。</p>
<p><Ph code hover="先在 JS 窗格 Ctrl+A、Ctrl+C，再回到這裡 Ctrl+V（要貼最新的）">貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 6 格</b>（看設計卡，選你想變好的那一格）<br>
    <span class="n">1</span>遊戲名字　<span class="n">2</span>選一格<br>
    <span class="n">3</span>–<span class="n">6</span>①②③④<br>
    <span class="small">外加：貼上<b>最新</b>的 JavaScript</span></div>
  <div class="card" style="font-size:.98rem"><b>想不到？看這裡</b><br>
    <b class="green">規則</b> 碰到會怎樣<br>
    <b class="pink">挑戰</b> 越來越快、時間、敵人<br>
    <b class="orange">回饋</b> 聲音、閃一下、分數跳</div>
  <div class="card green" style="font-size:.98rem">🔍 <code>Ctrl+F</code> 函式名字：<b>只有 1 個</b></div>
</div>
</div>

<!--
⏱ 6 分鐘。學生自己做，老師巡堂。四個框都是學生用自己的話寫。一次只改一個地方（四個字選一個）。
重點提醒：一定貼「最新」的 JavaScript（STEP 1 做好、存過的那份）。貼到舊的，STEP 1 的東西會不見。
老師心裡的參考答案：選「挑戰」→ ① 石頭越掉越快 ② 每接到 3 顆星星，速度加 1，最快 6 ③ 開始、贏、輸、再玩要還能用 ④ 接 3 顆星星，看速度。
選「回饋」的例子：接到星星時畫面閃一下、有「叮」的聲音（聲音要 raw URL，用第 5 堂方法；沒有就用閃一下）。
AI 常見錯誤：把 STEP 1 做好的東西弄丟（沒貼最新）、一次改太多東西。→ 退回低一點的版本編號，再說一次。
不用等每個人：做完的人先 Save，開始準備試玩。
-->

---

# STEP 2 檢查＋Save

<Step n="2" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem">
<ul class="check" style="font-size:1.1rem">
  <li>你<b>改的地方</b>有看到嗎？（挑戰：變快了嗎？回饋：有閃、有聲音嗎？）</li>
  <li>五格還能走完嗎？開始 ➜ 玩 ➜ 贏 ➜ 輸 ➜ 重玩</li>
  <li>數字改小再測（第 22 頁），測完<b class="pink">改回來</b></li>
</ul>
<div>
  <div class="card green" style="margin-top:.3rem;font-size:1.1rem">🎉 都打勾 → <b>☁️ Save</b>，記下網址最後的<b>版本編號</b></div>
  <div class="card pink" style="font-size:1.05rem">❌ 變壞了？先<b>不要 Save</b>：<br>① <code>Ctrl+Z</code> 退回去<br>② 或開<b>低一點的版本編號</b>（上次存的好版本）<br>③ 用「我做了什麼＋看到什麼＋我期待什麼」再問 AI</div>
</div>
</div>

<!--
⏱ 2 分鐘。快的人先做；慢的人沒做完 STEP 2 也沒關係，STEP 1 存好就可以試玩。
版本編號是第 2 堂學的、第 7 堂用過的：jsfiddle.net/<遊戲編號>/<版本編號>。每次 Save 版本編號加 1。
STEP 2 變壞：把網址最後的版本編號改成 STEP 1 存的那一個（例如 /3 → /2），打開那個版本，它就是好的；再 ☁️ Save 成新的一版。
提醒：下一頁起要換夥伴試玩，請學生確認最後一次 Save 的是能玩的版本。
-->

---

# 試玩規則

<Step label="試玩" actor="pair" />

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.15rem">
    <li><b>兩人一組</b>，交換筆電</li>
    <li>做的人<b>先不要講怎麼玩</b>，只給夥伴看<b>草圖</b>（Google Drawings）</li>
    <li>玩的人<b>說出聲音</b>：「我想按這裡」「我不知道要幹嘛」</li>
    <li>做的人<b>不可以插嘴</b>，只能看、只能記</li>
    <li>每人玩 <b>4 分鐘</b>，時間到換人</li>
  </ol>
</div>
<div>
  <div class="card yellow" style="margin-top:.3rem;font-size:1.15rem;line-height:1.6">🙊 <b>不可以插嘴！</b><br>玩的人卡住了，就是<b>你的遊戲該改的地方</b> 🎯</div>
  <div class="card green" style="font-size:1.05rem">玩的人怎麼<b>打開</b>：夥伴的 Classroom 連結 → 或請夥伴把網址念給你</div>
</div>
</div>

<!--
⏱ 2 分鐘。老師念規則。「玩別人的遊戲，要像第一次玩的小朋友：不問、不求救。你卡住的地方，就是遊戲該改的地方。」
最重要的規則：做的人不可以插嘴。常見：做的人忍不住說「你要按這裡」→ 提醒「這是它的 bug」。
網址怎麼給夥伴：做的人在自己的筆電上直接打開自己的遊戲（不用傳網址）。最簡單：交換筆電，玩對方螢幕上的遊戲。
「紙上記」改成「用腦記」，因為學生不用紙：一個 bug 就好，下一頁要說出來。
-->

---

# 夥伴試玩

<Step label="試玩" actor="pair" />

<div class="cols" style="grid-template-columns:1.5fr 1fr;margin-top:-.4rem;gap:1rem">
<PromptBox title="📝 試玩記錄（玩的人填）">
<p><b class="neon">目標</b> 知道要做到什麼？<Ph pick="有|沒有" />　<b class="green">規則</b> 知道能做什麼？<Ph pick="有|沒有" /></p>
<p><b class="pink">挑戰</b> 有讓它變難嗎？<Ph pick="有|沒有" />　<b class="orange">回饋</b> 遊戲有回答我？<Ph pick="有|沒有" /></p>
<p>🏁 開始<Ph pick="能走完|卡住了" />　⚽ 玩<Ph pick="能走完|卡住了" /></p>
<p>🏆 贏<Ph pick="能走完|卡住了" />　💥 輸<Ph pick="能走完|卡住了" />　🔄 重玩<Ph pick="能走完|卡住了" /></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 9 格</b>（都是選的，不用打字）<br>
    <span class="n">1</span>–<span class="n">4</span>目標 規則 挑戰 回饋：有／沒有<br>
    <span class="n">5</span>–<span class="n">9</span>開始 玩 贏 輸 重玩：能走完／卡住了</div>
  <div class="card yellow" style="font-size:1.02rem">⏱ 每人 <b>4 分鐘</b>，玩到<b>贏或輸一次</b>。邊玩邊說，玩完再選</div>
  <div class="card green" style="font-size:.98rem">📋 九格都綠了 → <b>複製</b>，<b>做的人</b>貼進「我的遊戲文件」（第 9 頁）</div>
</div>
</div>

<!--
⏱ 9 分鐘（兩人各玩 4 分鐘＋換人 1 分鐘）。這一頁在「做的人」的筆電上填：玩的人坐在夥伴的位子，一邊玩一邊說，玩完用下拉選單選；這份記錄是做的人要交的。
玩的人邊玩邊說：「目標：有，我知道要撿星星」「挑戰：沒有，一直都一樣慢」。做的人聽，不插嘴。
九格都選了才會變成綠色的 📋 複製；做的人複製後貼進「我的遊戲文件」（第 9 頁）。
巡堂看：哪些小組玩到一半就卡住了？卡住就是 bug，請玩的人選「卡住了」，下一頁寫成 bug 句子。
三個常見狀況：
・遊戲打不開：夥伴的版本是 Fork 前的？看網址遊戲編號。
・玩不到贏或輸：用第 22 頁改小數字的方法，請做的人幫忙改。
・玩的人覺得無聊：這是好回饋，不是壞事：「挑戰：沒有」就是下一堂可以加的。
-->

---

# ⭐＋💡 和一個 bug

<Step label="試玩" actor="pair" />

<div class="cols" style="grid-template-columns:1.5fr 1fr;margin-top:-.4rem;gap:1rem">
<PromptBox title="⭐💡🐛 玩的人寫給做的人">
<p>⭐ 我喜歡你的<Ph hover="範例：聲音、角色、畫面、玩法">喜歡什麼？</Ph>，因為<Ph hover="範例：很可愛、很刺激">為什麼？</Ph>。</p>
<p>💡 如果<Ph hover="範例：石頭越來越快">加什麼或改什麼？</Ph>，會更好玩。</p>
<p>🐛 我<Ph hover="範例：按了再玩一次">做了什麼？</Ph>，我看到<Ph hover="範例：分數沒有歸零">看到什麼？</Ph>，我期待<Ph hover="範例：分數變成 0">期待什麼？</Ph>。</p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 6 格</b><br>
    <span class="n">1</span>–<span class="n">2</span>⭐ 喜歡什麼、為什麼<br>
    <span class="n">3</span>💡 如果＿＿會更好玩<br>
    <span class="n">4</span>–<span class="n">6</span>🐛 做了什麼、看到什麼、期待什麼
    <Bank words="畫面|聲音|角色|玩法|顏色|速度|分數" /></div>
  <div class="card yellow" style="font-size:1rem">⭐ 要<b>具體</b>：「那個『叮』的聲音」比「好玩」好<br>🐛 沒有 bug？寫<b>卡住的地方</b>也可以</div>
  <div class="card green" style="font-size:.98rem">📋 六格都綠了 → <b>複製</b>，貼進「我的遊戲文件」：<b>下一堂</b>就修這個 bug</div>
</div>
</div>

<!--
⏱ 4 分鐘。玩的人用上一頁的感覺，寫在做的人的筆電上（這是做的人要交的）；寫完念給做的人聽。
重點：⭐ 要具體（「喜歡那個『叮』的聲音」比「好玩」好）；💡 是「如果……會更好玩」，不是批評。
bug 只選最重要的一個：下一堂開頭的修 bug 就是這個。bug 句子是「我做了什麼＋我看到什麼＋我期待什麼」；上一頁選了「卡住了」的地方就是 bug。
Bank 字庫：點一個字，會加到最後點的那個空格裡。
做的人把兩頁的 📋 複製都貼進「我的遊戲文件」（第 9 頁）。
-->

---

# 存檔＋繳交

<Step label="交作業" actor="all" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.08rem">
    <li>按 <b class="neon">☁️ Save</b>（玩過、沒壞的版本）</li>
    <li>看網址：<b>遊戲編號</b>是你自己的，<b>不是</b>老師的；記下<b>版本編號</b></li>
    <li><b>Google Classroom</b> → 課堂作業 → <b class="green">第 14 堂：我的遊戲 ①</b></li>
    <li>回到 <b class="green">我的遊戲文件</b>：第 1 區的 <b>fiddle 網址</b>換成最後 Save 的（有版本編號）；第 6 區寫下一堂要做什麼；<b>6 個區都有字了嗎？</b></li>
    <li>按 <b class="neon">繳交</b> ✅（文件會一起交出去）</li>
  </ol>
</div>
<div>
  <div class="card" style="margin-top:.2rem"><span class="tag">示意圖</span> <b>要交 2 樣東西</b>
    <div style="font-size:1.05rem;line-height:1.7;margin-top:.3rem">① 🎮 fiddle 網址（寫在文件裡，有版本編號）<br>② 📝 我的遊戲文件（點子、草圖、設計卡、夥伴的話）</div>
  </div>
  <div class="small">文件交出去以後，老師才看得到；下一堂也用同一份</div>
</div>
</div>

<!--
⏱ 3 分鐘。第 2 堂起每堂都做的，只提醒。最常錯：交了老師的遊戲網址（遊戲編號是老師的）、文件裡的網址沒有版本編號、沒有按「繳交」（只是打開文件）。
交的是「最後一次 Save」的網址（有版本編號）。交完又改了：再 Save，在 Classroom 按「取消繳交」→ 換新網址 → 再繳交。
夥伴寫的 bug 句子（在文件第 5 區）下一堂開頭要用：請學生確認有貼上。
-->

---
hostOnly: true
---

# 下一堂預告

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.4rem;align-items:center">
<div class="card center" style="margin:0">
  <span class="tag">示意圖</span>
  <div class="huge">🐛 ➜ 🌐</div>
  <div class="big yellow" style="font-size:1.5rem">修好、放上網路、發表會</div>
</div>
<div style="font-size:1.2rem;line-height:1.8">
  🐛 修好夥伴找到的 bug<br>
  🌐 發布到 GitHub Pages<br>
  🎤 發表：「我決定……，AI 幫我寫……」
</div>
</div>

<!--
⏱ 1 分鐘。老師頁（學生網站看不到）。
「下一堂是最後一堂：把你的遊戲修好，放到網路上（跟第 12 堂一樣），玩同學的遊戲，大家一起發表。」
提醒：記得登入 GitHub（第 12 堂的倉庫還要在），Classroom 的 bug 句子不要刪。
課前：建立 Classroom「第 15 堂：我的遊戲 ②」；確認每個學生都交了第 14 堂的 fiddle 連結。
-->

---
hostOnly: true
---

# 救援站：老師說了才打開

<div class="warn center" style="font-size:1.25rem;margin-top:-.1rem">⚠️ 這是<b>老師的</b>遊戲。學生 Fork 之後按 <b>☁️ Save</b>，確認遊戲編號是<b>自己的</b></div>

<div class="rescue" style="margin-top:.8rem">
  <div class="card green"><div class="tag green">空白遊戲（選用）</div><div>路 A 通常不用<br><span class="small">想要現成的開始、勝利、失敗畫面、只缺遊戲本身的人才給</span></div><Fiddle k="blank" /></div>
  <div class="card yellow"><div class="tag">救援 1</div><div>空白＋接星星小遊戲<br><span class="small">AI 一直寫不好時給：五格都能走完，再用 STEP 2 改成自己的</span></div><Fiddle k="rescue1" /></div>
  <div class="card"><div class="tag neon">舊遊戲</div><div>路 B：第 8、9、10、11、13 堂的完整版<br><span class="small">連結在第 5 頁</span></div></div>
</div>

<style>
.rescue { display: grid; grid-template-columns: repeat(3, 1fr); gap: .7rem; }
.rescue .card { margin: 0; display: flex; flex-direction: column; gap: .4rem; font-size: 1.1rem; font-weight: 900; }
.rescue .card > :last-child { margin-top: auto; font-size: .85rem; word-break: break-all; }
</style>

<!--
（選用）空白完整遊戲 [[fiddle:blank]]

救援 1（空白＋接星星小遊戲） [[fiddle:rescue1]]

⏱ 0 分鐘（不用上；只在學生卡住時用）。老師頁，學生網站看不到。
用法：「打開這個連結，Fork，再按 ☁️ Save。」確認網址的遊戲編號已經是自己的。
救援 1 的玩法：← → 移動 🐱，接 ⭐ 加分、碰 🪨 少一條命，10 顆贏、命用完輸（原始碼 starter/rescue-1.html，已用 Playwright 測過五格）。學生從這裡開始做 STEP 2，把它改成自己的點子（換掉角色、改數字）。
-->
