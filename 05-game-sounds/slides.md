---
theme: default
title: 讓遊戲發出聲音
info: |
  國小 Vibe Coding 遊戲課第 5 堂：幫 SUPER STRIKER 足球遊戲加上背景音樂、勝利／失敗音效和踢球音效。聲音檔從老師的聲音包下載、上傳到自己的 GitHub 倉庫，用 raw 網址交給 AI；一個聲音一個 Prompt，壞了用回報句告訴 AI。
colorSchema: dark
layout: default
transition: slide-left
mdc: true
aspectRatio: 16/9
fonts:
  provider: none
---

# 讓遊戲發出聲音

<div class="cols" style="grid-template-columns:3fr 2fr;align-items:center;margin-top:.6rem">
<div>
  <div class="tag green" style="font-size:.9rem">第 5 堂</div>
  <div class="big">今天幫足球遊戲<br>加上<span class="yellow">音樂和音效</span> 🔊</div>
  <div class="row" style="justify-content:flex-start;gap:.5rem;margin-top:1.2rem">
    <span class="tag neon">🎵 背景音樂</span>
    <span class="tag orange">🏆 勝利音效</span>
    <span class="tag pink">💀 失敗音效</span>
    <span class="tag green">⚽ 踢球音效</span>
  </div>
  <p class="small" style="margin-top:1.2rem">國小 Vibe Coding 遊戲課 · JSFiddle ＋ GitHub ＋ AI</p>
</div>
<div class="center">
  <div class="shot fit" style="--h:15rem">
    <span class="label tag neon">真實畫面 · 今天的起始遊戲</span>
    <img src="/img/real-start.png" alt="SUPER STRIKER start screen with the 開始 button">
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。「上次我們把足球遊戲做成完整的遊戲：有開始、會贏、會輸、可以再玩。可是它一點聲音都沒有。今天讓它發出聲音。」

【課前準備，第一次用這份投影片一定要看】
1. 把老師的聲音包放上 GitHub：10 個 .wav 在 05-game-sounds/sound-pack/（也已經複製到本機的 asset/sounds/）。
   放到範例倉庫 LinTzuYu0925/space_shooter 的 sounds 資料夾：在 asset 資料夾 commit 並 push；或在 GitHub 網頁按
   Add file → Upload files，把整個 sounds 資料夾拖進虛線框（GitHub 會保留資料夾）→ Commit changes。
   上傳後打開 github.com/LinTzuYu0925/space_shooter/tree/main/sounds，確認看得到 10 個檔案。救援 fiddle 的聲音都用這裡的網址。
2. 建 4 個 fiddle：起始遊戲和救援 1–3，原始碼在 05-game-sounds/starter/（super-striker-0.html、rescue-1/2/3.html），
   做法寫在 NOTES.md。網址填進 05-game-sounds/fiddles.json（只改這一個地方，投影片和備註的連結會自動更新）。
3. Google Classroom 建立作業「第 5 堂：讓遊戲發出聲音」。
4. 在學校的電腦試一次第 8–10 頁：下載一個聲音檔、上傳到自己的倉庫。看下載會不會每次問「存在哪裡」。
5. 這個遊戲的 JavaScript 很長（800 多行）。免費 AI 有時只給一半。課前用第 12 頁的 Prompt 問一次，看你用的 AI 能不能給完整的；
   不行的話，請學生改用另一個 AI（ChatGPT ↔ Gemini），或直接 Fork 救援 fiddle。

網址：

起始遊戲 [[fiddle:starter]]

救援 1 [[fiddle:rescue1]]

救援 2 [[fiddle:rescue2]]

救援 3（完成版） [[fiddle:rescue3]]
-->

---

# 閉上眼睛猜猜看

<Step label="暖身" actor="all" />

<div class="center" style="margin-top:.2rem">
  <div class="q">👀 閉上眼睛，聽聲音，猜：遊戲裡發生了什麼事？</div>
</div>

<div style="margin:1.4rem auto 0;max-width:46rem">
  <SoundPad only="kick-1,goal-1,win-1,lose-1" guess />
</div>

<div class="row" style="margin-top:1.4rem;gap:.7rem">
  <span class="card" style="margin:0">⚽ 踢球</span>
  <span class="card" style="margin:0">🎉 進球</span>
  <span class="card orange" style="margin:0">🏆 贏了</span>
  <span class="card pink" style="margin:0">💀 輸了</span>
</div>

<div class="center q" style="margin-top:1.2rem;font-size:1.5rem">沒看畫面，你怎麼知道的？</div>

<!--
⏱ 5 分鐘。全班閉上眼睛。老師按 🔊 1，問「發生了什麼事？」請學生舉手猜（從下面四張卡選）。再按 🔊 2、3、4。
順序是：1 踢球、2 進球、3 贏了、4 輸了（答案在下一頁，只有老師版看得到）。不用一次就猜對，可以重播。
最後問：「你們沒看畫面，怎麼知道的？」（聽聲音就知道）「對，好遊戲會用聲音告訴你發生了什麼事。」
常見狀況：教室喇叭太小聲。課前先試音量；投影的電腦要接喇叭。
這些聲音是老師的聲音包（用程式做出來的原創聲音，可以自由用），等一下大家會從裡面挑。
-->

---
hostOnly: true
---

# 答案：聲音告訴你發生了什麼

<div class="center" style="margin-top:.2rem">
  <div class="q">每個聲音，都在說一件事</div>
</div>

<div style="margin:1.2rem auto 0;max-width:46rem">
  <SoundPad only="kick-1,goal-1,win-1,lose-1" />
</div>

<div class="row" style="margin-top:1.2rem;gap:.7rem;font-size:1.2rem">
  <span class="card" style="margin:0">🔊 1 = ⚽ 踢球</span>
  <span class="card" style="margin:0">🔊 2 = 🎉 進球</span>
  <span class="card orange" style="margin:0">🔊 3 = 🏆 贏了</span>
  <span class="card pink" style="margin:0">🔊 4 = 💀 輸了</span>
</div>

<div class="card yellow center" style="margin-top:1rem;font-size:1.4rem">好遊戲會用<b>聲音</b>回答你：你做了一件事，它馬上讓你知道</div>

<!--
⏱ 1 分鐘。這一頁只在老師版出現。對完答案，念黃色那一句。
怎麼猜得出來：踢球很短（咚）、進球有歡呼、贏了的聲音往上走（開心）、輸了的聲音往下走（難過）。
「回饋」這個詞第 8 堂才正式教，今天說「遊戲回答你」就好。
-->

---

# 什麼時候播？

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
  <table class="sym" style="font-size:1.12rem"><tbody>
    <tr><th>⚡ 發生了什麼事（事件 Event）</th><th>🔊 播什麼</th></tr>
    <tr><td>按「開始」或「再玩一次」</td><td>🎵 背景音樂，一直重複</td></tr>
    <tr><td>時間到，踢進 5 球以上</td><td>🏆 勝利音效，<b class="yellow">只播一次</b></td></tr>
    <tr><td>時間到，不到 5 球</td><td>💀 失敗音效，<b class="yellow">只播一次</b></td></tr>
    <tr><td>按空白鍵，球真的踢出去</td><td>⚽ 「咚！」</td></tr>
  </tbody></table>
  <div class="card green" style="font-size:1.08rem;margin-top:.6rem">第 2 堂學過：<b>事件</b>＝有事發生，就做一件事。<br>今天要做的事是：<b>播一個聲音</b>。</div>
</div>
<div>
  <div class="small" style="margin-bottom:.3rem">完整遊戲五格，聲音在哪裡？</div>
  <div class="stages" style="flex-direction:column;gap:.45rem">
    <div class="s1">開始 Start　🎵 音樂響起</div>
    <div class="s2">遊玩 Play　⚽ 咚！</div>
    <div class="s3">勝利 Victory　🏆 勝利音效</div>
    <div class="s4">失敗 Game Over　💀 失敗音效</div>
    <div class="s5">重玩 Replay　🎵 音樂從頭</div>
  </div>
</div>
</div>

<!--
⏱ 3 分鐘。「聲音不是一直響，是有事發生的時候才響。」指表格，一行一行念：發生了什麼事 → 播什麼。
問：「勝利音效要播幾次？」（一次）「如果一直重複響，會怎樣？」（很吵、好像壞掉）黃色的「只播一次」是今天 STEP 2 的重點。
右邊是上次學的完整遊戲五格（顏色一樣：開始藍、遊玩綠、勝利橘、失敗紅），每一格都有自己的聲音。
-->

---

# 今天的路線圖

<div class="card orange" style="margin-top:.1rem;font-size:1.15rem">🤖 <b>今天跟 AI 學：</b><b class="yellow">一次只改一件事</b>（一個聲音＝一個 Prompt，每次貼最新的程式）；壞了，用<b class="yellow">回報句</b>說清楚哪裡壞了</div>

<div class="flow road" style="margin-top:.8rem">
  <div class="card"><div class="tag neon">起始遊戲</div><img src="/img/real-start.png" alt=""><div>能玩<br>沒有聲音 🔇</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 1</div><div class="ico">🎵</div><div>背景音樂</div><div class="pf">✏️ 填 1 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 2</div><div class="ico">🏆 💀</div><div>勝利、失敗音效</div><div class="pf">✏️ 填 3 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card yellow"><div class="tag">STEP 3</div><div class="ico">⚽</div><div>踢球「咚！」</div><div class="pf">✏️ 填 2 格</div></div>
  <div class="arrow-r">➜</div>
  <div class="card green"><div class="tag green">我的版本</div><div class="ico">🎉</div><div>再加一個聲音</div><div class="pf">✏️ 填 2 格</div></div>
</div>
<div class="small" style="margin-top:.5rem">每一步都一樣：🎧 挑聲音 → ⤒ 上傳到你的倉庫 → 🔗 複製網址、先測試 → 🤖 Prompt → 🎮 玩過才 ☁️ Save</div>

<style>
.road .card { padding: .35rem; font-size: 1rem; font-weight: 900; }
.road img { height: 5.6rem; width: auto; margin: .2rem auto; display: block; border: 2px solid #fff; }
.road .ico { font-size: 2.6rem; line-height: 5.6rem; white-space: nowrap; }
.road .pf { margin-top: .25rem; background: var(--pink); color: #000; font-size: .95rem; }
</style>

<!--
⏱ 2 分鐘。先念橘色那一行：「今天要加三個聲音。不要一次叫 AI 加三個：一次加一個，加好、玩過、存了，再加下一個。」
從左到右指一遍：起始遊戲沒有聲音 → STEP 1 背景音樂 → STEP 2 贏和輸的聲音（今天最難的一步）→ STEP 3 踢球 → 我的版本再加一個。
指下面那一行：「每一步都是一樣的五件事。第一次全班一起做，之後自己做。」
粉紅色的 ✏️：Prompt 裡你要自己填的格子（主要是聲音網址），另外每次都要貼上程式。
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
    <li>按 <b>Run</b> → <b>開始</b> → 玩一局：<br>會贏或輸、能再玩，可是<b class="pink">沒有聲音 🔇</b></li>
  </ol>
  <div class="warn" style="font-size:1.02rem">⚠️ 遊戲編號跟起始遊戲<b>一樣</b>？→ 還沒 Fork</div>
</div>
<div class="shot">
  <span class="label tag neon" style="left:.6rem;right:auto">真實畫面 · JSFiddle</span>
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
「今天的起始遊戲就是上次做好的足球遊戲：有開始畫面、會贏、會輸、可以再玩一次。不要打開上次自己的，要 Fork 今天的起始遊戲。」
做完看網址：遊戲編號跟投影片上的不一樣才對。
請大家玩一局（60 秒），問：「少了什麼？」（聲音）
右邊截圖是第 2 堂太空射擊的 fiddle，按鈕位置一樣。截圖上的「运行」是 JSFiddle 跟著瀏覽器語言顯示的（zh-ok），學生畫面可能是 Run 或「執行」。
-->

---

# 瀏覽器的規定：先點一下

<div class="flow" style="margin-top:.6rem;gap:1rem">
  <div class="card pink" style="flex:1"><div class="tag pink">打開網頁</div><div class="huge">🔇</div><div style="font-size:1.15rem">網頁<b>不可以</b>自己出聲音</div></div>
  <div class="arrow-r" style="font-size:2.4rem">➜</div>
  <div class="card green" style="flex:1"><div class="tag green">玩家先點一下</div><div class="huge">👆</div><div style="font-size:1.15rem">按「<b class="c-start">▶ 開始</b>」</div></div>
  <div class="arrow-r" style="font-size:2.4rem">➜</div>
  <div class="card yellow" style="flex:1"><div class="tag">之後</div><div class="huge">🔊</div><div style="font-size:1.15rem">網頁<b>可以</b>出聲音了</div></div>
</div>

<div class="card" style="margin-top:1.1rem;font-size:1.2rem">💡 所以音樂要從<b class="c-start">按「開始」那一刻</b>才播。<br>開始畫面除了說明怎麼玩，還有一個用處：讓你<b>先點一下</b>。</div>
<div class="small">示意圖。瀏覽器（Chrome、Edge）的規定：網頁要等你點過、按過鍵，才能播聲音，免得一打開網頁就很吵。</div>

<!--
⏱ 2 分鐘。問：「如果你打開一個網頁，它馬上大聲放音樂，你喜歡嗎？」（不喜歡）「所以瀏覽器有規定：要等你先點一下，網頁才能出聲音。」
「我們的遊戲剛好有開始畫面：你一按『開始』，就點過了，音樂就可以播了。」
這也是為什麼 Prompt 會寫「按開始的時候才播」。如果 AI 寫成「網頁一打開就播」，會沒有聲音（瀏覽器擋掉了），Console 會出現紅字 NotAllowedError。
-->

---

# STEP 1 目標：按開始，音樂響起

<Step n="1" kind="目標" actor="all" />

<div style="display:flex;align-items:center;justify-content:center;gap:1rem;margin-top:-.2rem">
  <div class="shot fit" style="--h:12rem"><span class="label tag neon">按開始前 🔇</span><img src="/img/real-start.png" alt="Start screen"></div>
  <div class="big yellow">➜</div>
  <div class="shot fit" style="--h:12rem"><span class="label tag green">按開始後 🎵</span><img src="/img/real-play.png" alt="Game playing"></div>
  <div class="big yellow">➜</div>
  <div class="shot fit" style="--h:12rem"><span class="label tag pink">結束 🔇</span><img src="/img/real-lose.png" alt="Game over screen"></div>
</div>

<div class="row" style="margin-top:.8rem;gap:.7rem;align-items:stretch;font-size:1.08rem">
  <div class="card green" style="flex:1;margin:0"><b>✅ 你會聽到</b><br>按「開始」→ 音樂響起，一直重複；勝利或失敗畫面出現 → 音樂停；「再玩一次」→ 從頭播</div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>按「再玩一次」後，兩首音樂<b>疊在一起</b>響</div>
  <div class="card" style="flex:1;margin:0"><b>⏭️ 之後再做</b><br>贏、輸、踢球的音效（STEP 2、3）</div>
</div>
<div class="small" style="margin-top:.3rem">三張都是<b>真實畫面</b>（今天的起始遊戲）</div>

<!--
⏱ 2 分鐘。指三張圖：「按開始前沒聲音；按開始，音樂響起；結束的時候，音樂停。」
指粉紅卡：「如果按再玩一次，舊的音樂沒停、新的又開始，就會兩首疊在一起。我們的 Prompt 會寫『從頭播』，就是為了不會疊。」
-->

---

# 從老師的倉庫挑一首音樂

<Step n="1" kind="準備" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.25fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <div class="small" style="margin-bottom:.3rem">🎧 先聽聽看，挑一首：</div>
  <SoundPad only="bgm-1,bgm-2" />
  <ol class="steps" style="font-size:1.05rem;margin-top:.6rem">
    <li>打開老師的聲音包：<br><a class="link" href="https://github.com/LinTzuYu0925/space_shooter/tree/main/sounds" target="_blank" rel="noopener">github.com/LinTzuYu0925/space_shooter/tree/main/sounds</a></li>
    <li>點你挑的檔名：<code>bgm-1.wav</code> 或 <code>bgm-2.wav</code></li>
    <li>按右上角的 <b class="yellow">⬇ 下載</b>（Download raw file）</li>
    <li>瀏覽器右上角出現「已下載」就好了</li>
  </ol>
</div>
<div>
  <div class="shot">
    <span class="label tag neon">真實畫面 · GitHub 聲音檔的頁面</span>
    <img src="/img/gh-file-audio.png" alt="GitHub file page for a WAV file, with the Raw, copy and download buttons">
    <div class="hl" style="left:87.6%;top:28.5%;width:4%;height:7%"></div>
    <div class="hl-note" style="left:70%;top:41%">👆 ⬇ 下載</div>
  </div>
  <div class="small" style="margin-top:.6rem">截圖是範例倉庫裡另一個聲音檔；你點的 <code>bgm-1.wav</code> 頁面長得一樣。</div>
  <div class="card yellow" style="font-size:1rem">🔊 聲音檔頁面<b>沒有</b>播放器，所以先在左邊聽好再下載。</div>
</div>
</div>

<style>
.link { color: var(--neon); font-size: .9rem; word-break: break-all; }
</style>

<!--
⏱ 3 分鐘。全班一起，老師投影示範。學生在自己的電腦上點左邊的連結（課程網站上可以直接點）。
先按左邊兩個按鈕聽：bgm-1 比較活潑，bgm-2 像冒險。挑一首就好，不用想太久。
在 GitHub 上點檔名 → 右上角三個按鈕：Raw、複製、⬇ 下載。按 ⬇。
這是老師的聲音包（用程式做的原創聲音），大家都可以用。為什麼不直接用老師的網址？因為今天要練習把「你的」聲音放進「你的」倉庫；之後你也可以換成自己找的聲音。
常見問題：瀏覽器問「要存在哪裡」→ 選「下載」資料夾，按「存檔」。下載的檔案只是今天用一下，下次換電腦就不見了，沒關係：檔案會存在你的 GitHub 倉庫。
-->

---

# 上傳到我的倉庫

<Step n="1" kind="準備" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.05rem">
    <li>打開<b>你自己的</b>倉庫（第 3 堂做的 <code>space_shooter</code>）</li>
    <li>按 <b class="yellow">Add file</b> ▾ → <b class="yellow">Upload files</b></li>
    <li>按 <u>choose your files</u></li>
    <li>左邊點 <b class="pink">⬇️ 下載</b> → 點 <code>bgm-1.wav</code> → 按 <b>開啟</b></li>
    <li>看到檔名和 ✓ → 按綠色 <b class="green">Commit changes</b></li>
  </ol>
  <div class="small">上次上傳太空船圖片也是這樣做（第 3 堂）</div>
</div>
<div>
  <GhUpload :step="1" file="bgm-1.wav" />
  <div style="height:1rem"></div>
  <FileDialog file="bgm-1.wav" />
</div>
</div>

<!--
⏱ 3 分鐘。全班一起。上傳第 3 堂做過（太空船圖片），今天多一個新東西：選檔案的視窗。
這是學生第一次用電腦的「下載」資料夾：選檔案的視窗打開後，左邊找「下載」（英文 Downloads），點一下，右邊就看得到剛剛下載的 bgm-1.wav。
點檔案 → 開啟。回到 GitHub，看到檔名和 ✓，按 Commit changes。
兩張都是示意圖：GitHub 上傳頁要登入才看得到；選檔案的視窗依 Windows 版本長得有一點不一樣，但都有「下載」。
常見問題：找不到「下載」→ 左邊往下捲，或在上面路徑打 Downloads。也可以直接把檔案從瀏覽器的下載清單拖進 GitHub 的虛線框。
-->

---

# 複製聲音網址，先測試

<Step n="1" kind="準備" actor="all" />

<div class="cols" style="grid-template-columns:1.15fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <div class="shot">
    <span class="label tag neon">真實畫面 · GitHub 聲音檔的頁面</span>
    <img src="/img/gh-file-audio.png" alt="GitHub file page for a WAV file with the View raw link">
    <div class="hl" style="left:45.8%;top:35.5%;width:8.6%;height:7.6%"></div>
    <div class="hl-note" style="left:38%;top:47%">🖱️ 在 View raw 上按右鍵</div>
  </div>
  <div class="card green" style="font-size:.98rem;margin-top:.8rem">✅ 聲音網址長這樣：<br><code style="font-size:.82rem;word-break:break-all">https://github.com/你的帳號/space_shooter<b class="pink">/raw/refs/heads/</b>main/bgm-1.wav</code></div>
</div>
<div>
  <ol class="steps" style="font-size:1.05rem">
    <li>在你的倉庫點 <code>bgm-1.wav</code></li>
    <li>在 <b class="neon">View raw</b> 上按<b class="pink">滑鼠右鍵</b> → <b class="yellow">複製連結網址</b></li>
    <li><code>Ctrl+T</code> 開新分頁 → <code>Ctrl+V</code> → <code>Enter</code></li>
    <li><b class="green">聽到音樂</b> = 網址對了 ✅</li>
  </ol>
  <div class="warn" style="font-size:.98rem">❌ 不要直接點 View raw：那樣會<b>下載</b>檔案，不是複製網址</div>
</div>
</div>

<!--
⏱ 3 分鐘。全班一起。上次（第 3 堂）圖片是在圖上按右鍵；聲音頁面沒有預覽，要在中間的 View raw 上按右鍵。
選單名稱依瀏覽器不同：Chrome「複製連結網址」、Edge「複製連結」。
貼到新分頁，Chrome 會出現一個小播放器，聽到音樂就對了。這個分頁先不要關，等一下 Prompt 要貼這個網址（也可以再複製一次）。
先測網址、再交給 AI：網址錯了，AI 怎麼改都不會有聲音。
常見問題：新分頁出現 404 → 檔名打錯或還沒 Commit；GitHub 有時要等 1 分鐘。
-->

---

# STEP 1 步驟

<Step n="1" kind="步驟" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li><b class="pink">✏️ 填網址</b>：下一頁第一個粉紅框點一下 → <code>Ctrl+V</code> 貼上聲音網址</li>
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
⏱ 2 分鐘。全班一起，老師投影示範第 1–5 步。
第 1 步：剛剛新分頁測過的網址還在剪貼簿裡；不在的話，回到那個分頁，點網址列 → Ctrl+C。
第 2 步最常錯：沒有先點進 JavaScript 窗格，Ctrl+A 會選到整個網頁。看到整頁變藍色就是選錯了，點一下 JS 窗格再按一次。
第 3 步：程式框只留在這一頁，換頁回來要重新貼（確保每次都是最新的程式）。
第 5 步：ChatGPT 程式框右上角有「Copy code／複製程式碼」，Gemini 是一個複製圖示。只複製程式框，不要複製 AI 的說明文字。
-->

---

# STEP 1 Prompt

<Step n="1" kind="Prompt" actor="all" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 1：背景音樂">
<p>我在 JSFiddle 做一個足球射門遊戲（SUPER STRIKER）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>背景音樂。</p>
<p><b>② 怎麼動：</b>音樂網址是 <Ph>貼上你的音樂網址</Ph>。按「開始」或「再玩一次」的時候才開始播，每次都從頭播，一直重複，音量 0.4。勝利畫面或失敗畫面出現的時候，音樂要停。</p>
<p><b>③ 不能弄壞：</b>開始畫面、射門、勝利和失敗畫面、「再玩一次」都要跟原本一樣。</p>
<p><b>④ 怎麼檢查：</b>我會按開始聽音樂，等到時間到，再按「再玩一次」。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 1 格＋貼程式</b><br>
    <span class="n">1</span>你在新分頁測過、聽得到的網址（第 10 頁）<br>
    <span class="small">最後一格：<code>Ctrl+V</code> 貼上你的程式</span>
  </div>
  <div class="card orange" style="font-size:1rem">👀 看四個部分：① 加什麼 ② 怎麼動 ③ 不能弄壞 ④ 怎麼檢查（上次學過）</div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li>點 JS 窗格 → <code>Ctrl+F</code> 搜尋 <code>new Audio</code>：後面是<b>你的</b>網址</li>
      <li>搜尋 <code>loop</code>：後面是 <code>true</code> 🔁</li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 5 分鐘。老師先完整做一次：貼網址 → 貼程式 → 📋 複製 → AI → 整段換掉 → Run → 按開始聽音樂。學生跟著做。
填空答案：第 1 格是學生自己的網址（https://github.com/帳號/space_shooter/raw/refs/heads/main/bgm-1.wav）。不能是老師的網址，也不能是 GitHub 檔案頁的網址（有 /blob/ 的那種）。
請學生念一次四個部分，特別是 ③ 不能弄壞：「我們請 AI 加音樂，也要告訴它什麼不能壞。」
AI 常見錯誤：
・一打開網頁就播（寫在最外面）→ 沒有聲音，Console 紅字 NotAllowedError。告訴 AI：「音樂要在按開始的時候才播」。
・每次按開始都 new 一個新的 Audio → 再玩一次時兩首疊在一起。告訴 AI：「按再玩一次後，兩首音樂疊在一起；請只用一個音樂，從頭播」。
・只給一半的程式（「其餘不變」）→ 回 AI「請給我完整的 JavaScript，從第一行到最後一行，不要省略。」這個遊戲很長（800 多行），這個問題比較常發生；還是不行就換另一個 AI，或 Fork 救援 1。
救援 1 的寫法給老師參考：最上面 const bgm = new Audio(網址); bgm.loop = true; bgm.volume = 0.4;，startGame 裡 bgm.currentTime = 0; bgm.play();，endGame 裡 bgm.pause();。
-->

---

# STEP 1 檢查

<Step n="1" kind="檢查" actor="all" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.12rem">
  <li>按 <b>Run</b>：開始畫面，<b>沒有</b>聲音</li>
  <li>按「開始」：<b>音樂響起</b> 🎵</li>
  <li>玩到時間到：勝利或失敗畫面出現，<b>音樂停了</b></li>
  <li>按「再玩一次」：音樂<b>從頭</b>響，<b>不會</b>兩首疊在一起</li>
  <li>還能射門、會贏也會輸</li>
</ul>
<div class="card green" style="font-size:1.08rem;margin-top:.5rem">🎉 5 項都打勾 → 按 <b>☁️ Save</b> → STEP 1 完成！</div>
<div class="small">😵 卡住 10 分鐘？Fork 救援 1：<Fiddle k="rescue1" /></div>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.02rem"><b>⏳ 60 秒等太久？</b><br>可以玩完一局：時間到就會停。<br>等的時候，看看下一頁的 STEP 2 目標。</div>
  <div class="card orange bug"><b>🪲 沒聲音？先看這三個</b><br>
  ① 網址貼到新分頁，聽得到嗎？<br>
  ② 有按「開始」嗎？<br>
  ③ 電腦的喇叭、音量開了嗎？🔈</div>
</div>
</div>

<!--
⏱ 4 分鐘。請學生一項一項打勾（用手指著念出來就好）。全部打勾才按 ☁️ Save。
沒聲音的三個原因，照右下角的順序查：網址錯（最常見）、沒按開始、喇叭沒開。教室 12 台一起響會很吵，可以請學生把音量調小，或戴耳機。
救援 1 網址在左下角。卡住的學生 Fork 救援 1，就直接有 STEP 1 完成的遊戲（用老師聲音包的音樂），再按一次 ☁️ Save 繼續。
-->

---

# STEP 2 目標：贏了、輸了，聲音不一樣

<Step n="2" kind="目標" actor="me" />

<div style="display:flex;align-items:center;justify-content:center;gap:1.4rem;margin-top:-.2rem">
  <div class="center"><div class="shot fit" style="--h:11.5rem"><span class="label tag orange">勝利 🏆 🔊</span><img src="/img/real-win.png" alt="Win screen"></div><div class="c-win" style="font-weight:900;margin-top:.5rem">勝利畫面出現 → 勝利音效</div></div>
  <div class="center"><div class="shot fit" style="--h:11.5rem"><span class="label tag pink">失敗 💀 🔊</span><img src="/img/real-lose.png" alt="Lose screen"></div><div class="c-lose" style="font-weight:900;margin-top:.5rem">失敗畫面出現 → 失敗音效</div></div>
</div>

<div class="row" style="margin-top:.7rem;gap:.7rem;align-items:stretch;font-size:1.08rem">
  <div class="card green" style="flex:1;margin:0"><b>✅ 你會聽到</b><br>背景音樂<b class="yellow">先停</b>，再響勝利（或失敗）音效，<b class="yellow">只響一次</b></div>
  <div class="card pink" style="flex:1;margin:0"><b>❌ 不能發生</b><br>音效一直重複響；和背景音樂一起響</div>
  <div class="card" style="flex:1;margin:0"><b>⏭️ 再玩一次</b><br>下一局結束，音效還要能再響</div>
</div>
<div class="small" style="margin-top:.3rem">兩張都是<b>真實畫面</b>（今天的起始遊戲）</div>

<!--
⏱ 2 分鐘。從這一步開始「你自己做」：步驟和 STEP 1 一樣，只是要挑兩個聲音。
「贏了和輸了，聲音要不一樣：贏了開心，輸了難過。」指綠卡：「音樂先停，再響音效，只響一次。」這幾個字等一下 Prompt 會用到（第 17 頁選一個的答案在這裡）。
這是今天最難的一步，所以下一頁先看「只響一次」是怎麼做到的。
-->

---

# 新點子：只響一次

<div class="cols" style="grid-template-columns:1.15fr 1fr;margin-top:-.1rem;gap:1.2rem">
<div>
<div class="small" style="margin-bottom:.2rem">真的程式：起始遊戲 JavaScript 第 669–681 行</div>

```js {670}{lines:true,startLine:669}
function endGame() {
  if (gameEnded) return;   // 已經結束了，就不要再做一次

  gameEnded = true;
  running = false;
  message.textContent = "";

  if (score >= goal) {
    showWinScreen();
  } else {
    showLoseScreen();
  }
}
```

<div class="card" style="font-size:1.02rem"><b>🔍 找找看</b>：點 JS 窗格 → <code>Ctrl+F</code> → 打 <code>function endGame</code> → <code>Enter</code></div>
</div>
<div>
  <div class="card green" style="margin-top:0;font-size:1.12rem;line-height:1.55">第 670 行：<br>「<b class="yellow">如果已經結束了，就不要再做一次</b>」</div>
  <div class="card" style="font-size:1.05rem"><span class="tag">示意圖</span>
    <div class="once">
      <div>⏱ 時間到</div><div class="arrow-r">➜</div><div>結束了嗎？</div>
    </div>
    <div class="once2"><span class="pink">還沒 → 結束、播一次 🔊</span><br><span class="green">結束過了 → 什麼都不做 🤫</span></div>
  </div>
  <div class="card orange" style="font-size:1.02rem">遊戲一秒檢查很多次「時間到了嗎？」。<br>沒有第 670 行，音效會<b>一直響</b>。</div>
</div>
</div>

<style>
.once { display: flex; align-items: center; gap: .4rem; margin-top: .3rem; font-weight: 900; }
.once > div:not(.arrow-r) { border: 3px solid var(--neon); padding: .1rem .4rem; background: #000; }
.once2 { margin-top: .4rem; font-weight: 900; line-height: 1.6; }
</style>

<!--
⏱ 3 分鐘。老師示範：點 JS 窗格 → Ctrl+F → function endGame → Enter，找到第 669 行。學生跟著找（只找，不用改）。
「時間到的時候，遊戲會叫 endGame。可是遊戲一秒鐘檢查很多次，如果每次都播一次音效，就會一直響。」
指第 670 行（黃色那行）：「如果已經結束了，就直接離開，不要再做一次。」這是第 2 堂學的條件：如果……就……。
「所以勝利音效要放在『只會做一次』的地方：endGame 下面的 showWinScreen 和 showLoseScreen。AI 通常會放對；放錯了，音效就會一直響（第 20 頁的症狀表有）。」
行號是起始遊戲的；做完 STEP 1 之後，AI 加了幾行，行號會變大一點，用 Ctrl+F 找就好。
-->

---

# STEP 2 步驟

<Step n="2" kind="步驟" actor="me" />

<div class="cols" style="grid-template-columns:1.2fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <ol class="steps" style="font-size:1.06rem">
    <li>先確認 STEP 1 能玩、<b>已經 ☁️ Save</b></li>
    <li>🎧 聽右邊的聲音，挑<b class="c-win">勝利</b>一個、<b class="c-lose">失敗</b>一個</li>
    <li>從老師的聲音包<b>下載兩個</b>（第 8 頁）</li>
    <li>上傳到<b>你的</b>倉庫（第 9 頁）</li>
    <li>兩個網址都<b>複製、新分頁測試</b>（第 10 頁）</li>
    <li>下一頁：填好 → 貼程式 → AI → 整段換掉 → 玩過才 Save</li>
  </ol>
</div>
<div>
  <SoundPad only="win-1,win-2,lose-1,lose-2" />
  <div class="card yellow" style="font-size:1rem;margin-top:.7rem">💡 上傳時可以一次選兩個：點第一個，<b>按住 <code>Ctrl</code></b> 再點第二個 → 開啟。<br>不會的話，一個一個上傳也可以。</div>
</div>
</div>

<!--
⏱ 3 分鐘。學生自己做；老師巡堂，看誰卡在下載或上傳。
跟 STEP 1 一樣的事情，只是這次兩個檔案。翻回第 8–10 頁看做法。
下載第二個檔案時，Chrome 有時會問「這個網站要下載多個檔案」→ 按「允許」。
兩個網址都要測：一個分頁一個。常見錯誤：兩格貼了同一個網址（勝利、失敗都是 win-1）。
-->

---

# STEP 2 Prompt

<Step n="2" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 2：勝利音效、失敗音效">
<p>我在 JSFiddle 做一個足球射門遊戲（SUPER STRIKER）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>勝利音效和失敗音效。</p>
<p><b>② 怎麼動：</b>勝利音效的網址是 <Ph>貼上勝利音效的網址</Ph>，失敗音效的網址是 <Ph>貼上失敗音效的網址</Ph>。勝利畫面出現時播勝利音效，失敗畫面出現時播失敗音效，每一局都只播一次。背景音樂要<Ph pick="先停，再播音效|繼續一起響" answer="先停，再播音效" />。</p>
<p><b>③ 不能弄壞：</b>背景音樂、開始畫面、射門、「再玩一次」都要跟原本一樣。</p>
<p><b>④ 怎麼檢查：</b>我會贏一次、輸一次，再按「再玩一次」玩下一局。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 3 格＋貼程式</b><br>
    <span class="n">1</span>勝利音效的網址（測過的）<br>
    <span class="n">2</span>失敗音效的網址（測過的）<br>
    <span class="n">3</span>音樂要怎樣？看第 14 頁「✅ 你會聽到」<br>
    <span class="small">最後一格：貼上<b>最新</b>的程式（有 STEP 1 音樂的）</span>
  </div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li><code>Ctrl+F</code> 搜尋你的兩個檔名（例如 <code>win-1</code>、<code>lose-1</code>）：都找得到</li>
      <li>搜尋 <code>bgm</code>：STEP 1 的音樂<b>還在</b></li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 5 分鐘。學生自己做，老師巡堂。
填空答案：第 1、2 格是學生自己倉庫的兩個網址（勝利一個、失敗一個，不要貼反）；第 3 格選「先停，再播音效」（選對變綠色；選「繼續一起響」會變橘色，請他看第 14 頁）。
最後一格一定要貼「最新」的程式：有 STEP 1 音樂的那一份。貼到舊的，AI 給的程式就沒有音樂了（第 20 頁症狀表最後一行）。
🔍 第 2 項就是在檢查這件事：搜尋 bgm，找得到才對。
AI 常見錯誤：
・把音效放在遊戲迴圈（gameLoop）裡，或放在 endGame 的 if (gameEnded) return; 前面 → 一直重複響。
・用同一個 Audio 播勝利和失敗，只換網址 → 有時候沒聲音。
救援 2 的寫法給老師參考：最上面 const winSound = new Audio(…); const loseSound = new Audio(…);，showWinScreen 和 showLoseScreen 最後各加 currentTime = 0; play();。
-->

---

# STEP 2 檢查

<Step n="2" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.1rem">
  <li>贏一次：音樂<b>停</b>，勝利音效<b>只響一次</b> 🏆</li>
  <li>輸一次：音樂<b>停</b>，失敗音效<b>只響一次</b> 💀</li>
  <li>按「再玩一次」：音樂又從頭響 🎵</li>
  <li>第二局結束：音效<b>還會</b>響</li>
  <li><code>Ctrl+F</code> 找得到兩個檔名和 <code>bgm</code></li>
</ul>
<div class="card green" style="font-size:1.05rem;margin-top:.4rem">🎉 都打勾 → <b>☁️ Save</b> → STEP 2 完成！</div>
<div class="small">😵 卡住 10 分鐘？Fork 救援 2：<Fiddle k="rescue2" /></div>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.02rem"><b>🧪 測試小技巧：5 球太難？</b><br>
    ① JS 窗格 <code>Ctrl+F</code> 找 <code>const goal = 5</code><br>
    ② 把 <code>5</code> 改成 <code>1</code> → Run：踢進 1 球就會贏<br>
    ③ 測完<b class="pink">改回 5</b>，再 ☁️ Save
  </div>
  <div class="small">要輸很簡單：一球都不踢，等 60 秒。</div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己檢查；老師巡堂。
測試小技巧：要聽到勝利音效得先贏，5 球對有些學生很難。用第 2 堂學過的「用手改一個數字」：Ctrl+F 找 const goal = 5，改成 1。只改這一個數字，不要改別的。測完一定要改回 5，再 Save（交作業前檢查一次）。
救援 2 網址在左下角。
音效一直重複響、和音樂一起響、上一步的音樂不見了：下兩頁教怎麼告訴 AI。
-->

---

# 告訴 AI 哪裡壞了：回報句

<Step label="AI" actor="all" />

<div class="cols" style="grid-template-columns:1fr 1.2fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <div class="flow" style="flex-direction:column;gap:.4rem">
    <div class="card neon" style="margin:0;text-align:left">① <b>我做了什麼</b><br><span class="small">我按開始、等到時間到、出現勝利畫面</span></div>
    <div class="card pink" style="margin:0;text-align:left">② <b>我看到（聽到）什麼</b><br><span class="small">沒有聽到勝利音效</span></div>
    <div class="card green" style="margin:0;text-align:left">③ <b>我期待什麼</b><br><span class="small">我期待聽到一次勝利音效</span></div>
  </div>
  <div class="card" style="font-size:1rem;margin-top:.5rem">❌ 「沒有聲音，幫我修」：AI 不知道是哪個聲音、什麼時候</div>
</div>
<PromptBox title="🪲 壞了的時候用這個">
<p>我的足球遊戲有一個問題，請幫我修好。</p>
<p><b>我做了什麼：</b><Ph>我按了……</Ph></p>
<p><b>我看到（聽到）什麼：</b><Ph>結果……</Ph></p>
<p><b>我期待什麼：</b><Ph>我希望……</Ph></p>
<p>其他地方都不要改。請給我「完整」的 JavaScript，不要省略任何部分。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
</div>

<div class="card yellow center" style="font-size:1.1rem;margin-top:.5rem">一次只說<b>一個</b>問題 · 一定貼<b>最新</b>的程式</div>

<!--
⏱ 3 分鐘。全班一起，老師念左邊三格。「AI 看不到你的螢幕，也聽不到你的喇叭。你要用三句話告訴它：我做了什麼、聽到什麼、我期待什麼。」
比較 ❌ 和 ✅：「沒有聲音」—— 哪個聲音？什麼時候？AI 只能猜。
右邊是一個可以直接用的 Prompt：遊戲有問題的時候，填三格、貼程式、複製給 AI。今天之後的每一堂都會用到這三句話。
每格寫短短的就好，例如：「我按再玩一次」「兩首音樂疊在一起」「我希望只有一首」。
有兩個問題？先說一個，修好、玩過，再說第二個。
-->

---

# 除錯小偵探：聲音版

<Step label="除錯" actor="me" />

<table class="sym" style="margin-top:-.2rem;font-size:1.02rem"><tbody>
  <tr><th>🔍 你看到（聽到）</th><th>🤔 可能的原因</th><th>💬 這樣告訴 AI（或自己查）</th></tr>
  <tr><td>完全沒聲音</td><td>網址錯了／沒按開始／喇叭沒開</td><td>先把網址貼到新分頁聽聽看；網址對了，再用回報句問 AI</td></tr>
  <tr><td>音效一直重複響</td><td>放在一直重複做的地方</td><td>「勝利音效一直重複響，我希望每一局只響一次。」</td></tr>
  <tr><td>再玩一次後，兩首音樂疊在一起</td><td>每次都做了一個新的音樂</td><td>「按再玩一次後兩首音樂一起響，請只用一個音樂，從頭播。」</td></tr>
  <tr><td>結束了，音樂還在響</td><td>沒有叫音樂停</td><td>「勝利或失敗畫面出現時，背景音樂要停。」</td></tr>
  <tr><td>上一步的聲音不見了</td><td>貼了<b>舊</b>的程式給 AI</td><td>到 JSFiddle 複製<b>最新</b>的程式，再問一次</td></tr>
  <tr><td>AI 只給一半（「其餘不變」）</td><td>遊戲很長，AI 偷懶</td><td>「請給我完整的 JavaScript，從第一行到最後一行。」</td></tr>
</tbody></table>

<div class="card yellow" style="font-size:1.05rem;margin-top:.5rem">😵 越改越壞？打開<b>上一個版本編號</b>（網址最後的數字改小 1，按 <code>Enter</code>），那是你上次 Save 的、會動的遊戲</div>

<!--
⏱ 3 分鐘。學生自己對照：有問題的，找到自己的那一行，照右邊說；沒問題的，可以先往下做 STEP 3。
老師巡堂時，看學生的回報句有沒有三個部分。
黃色那行：上次 Save 的版本還在。網址 jsfiddle.net/遊戲編號/版本編號：把版本編號改小 1，就是上一次 Save 的遊戲。第 7 堂會好好練習「退回上一個版本」，今天先知道有這個方法。
-->

---

# STEP 3：每一腳都有「咚！」

<Step n="3" kind="目標＋步驟" actor="me" />

<div class="cols" style="grid-template-columns:1fr 1.15fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <div class="card" style="margin-top:0"><span class="tag">示意圖</span>
    <div class="kick"><span>⌨️ 空白鍵</span><span class="arrow-r">➜</span><span>⚽💨</span><span class="arrow-r">➜</span><span class="yellow">🔊 咚！</span></div>
  </div>
  <div class="card green" style="font-size:1.05rem"><b>✅ 你會聽到</b>：球<b>真的</b>踢出去，就「咚」一聲，每一腳都有</div>
  <div class="card pink" style="font-size:1.05rem"><b>❌ 不能發生</b>：球還在飛，一直按空白鍵，就一直「咚咚咚」</div>
</div>
<div>
  <SoundPad only="kick-1,kick-2" />
  <ol class="steps" style="font-size:1.05rem;margin-top:.6rem">
    <li>🎧 挑一個踢球聲</li>
    <li>下載 → 上傳到你的倉庫（第 8、9 頁）</li>
    <li>複製網址、新分頁測試（第 10 頁）</li>
    <li>下一頁：填好 → 貼<b>最新</b>的程式 → AI → 整段換掉 → 玩過才 Save</li>
  </ol>
</div>
</div>

<style>
.kick { display: flex; align-items: center; gap: .5rem; font-size: 1.4rem; font-weight: 900; margin-top: .4rem; }
</style>

<!--
⏱ 2 分鐘。學生自己做。這一步比 STEP 2 簡單：只有一個聲音。
粉紅卡的意思：射門有冷卻時間，球在飛的時候按空白鍵不會再踢一次；聲音也要一樣，球沒踢出去就不要響。這是下一頁選一個的答案。
-->

---

# STEP 3 Prompt

<Step n="3" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 STEP 3：踢球音效">
<p>我在 JSFiddle 做一個足球射門遊戲（SUPER STRIKER）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>踢球音效。</p>
<p><b>② 怎麼動：</b>音效網址是 <Ph>貼上踢球音效的網址</Ph>。每次真的把球踢出去就播一次，每次都從頭播。球還在飛的時候按空白鍵，<Ph pick="不要有聲音|也要有聲音" answer="不要有聲音" />。</p>
<p><b>③ 不能弄壞：</b>背景音樂、勝利和失敗音效、射門都要跟原本一樣。</p>
<p><b>④ 怎麼檢查：</b>我會連踢三腳，也會在球飛的時候一直按空白鍵。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 2 格＋貼程式</b><br>
    <span class="n">1</span>踢球音效的網址（測過的）<br>
    <span class="n">2</span>看上一頁「❌ 不能發生」<br>
    <span class="small">最後一格：貼上<b>最新</b>的程式</span>
  </div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li><code>Ctrl+F</code> 搜尋 <code>function shoot</code>：下面幾行裡有 <code>.play()</code></li>
      <li>搜尋 <code>bgm</code>、<code>win</code>：前面的聲音<b>都還在</b></li>
    </ol>
  </div>
</div>
</div>

<!--
⏱ 4 分鐘。學生自己做。
填空答案：第 1 格是學生自己的踢球音效網址；第 2 格選「不要有聲音」（選錯變橘色，請他看上一頁）。
shoot() 的第一段是「如果還沒開始、已經結束、球還在飛、或剛踢過，就不踢」（if … return）。播放要放在這段「後面」，球在飛時就不會響。AI 通常會放對。
AI 常見錯誤：把播放寫在按鍵事件（keydown）裡 → 每按一次空白鍵都響，球在飛也響。告訴 AI：「球還在飛的時候按空白鍵也會響，我希望只有真的踢出去才響。」
-->

---

# STEP 3 檢查

<Step n="3" kind="檢查" actor="me" />

<div class="cols" style="grid-template-columns:1.25fr 1fr;margin-top:-.2rem">
<div>
<ul class="check" style="font-size:1.12rem">
  <li>連踢三腳：<b>每一腳</b>都「咚」</li>
  <li>球還在飛時一直按空白鍵：<b>沒有</b>多的聲音</li>
  <li>按開始前按空白鍵：<b>沒有</b>聲音</li>
  <li>音樂、勝利和失敗音效<b>都還在</b></li>
</ul>
<div class="card green" style="font-size:1.08rem;margin-top:.5rem">🎉 都打勾 → <b>☁️ Save</b> → 三個聲音都完成！</div>
<div class="small">😵 卡住 10 分鐘？Fork 救援 3（完成版）：<Fiddle k="rescue3" /></div>
</div>
<div>
  <div class="card orange bug" style="margin-top:0"><b>🪲 壞掉了？用回報句（第 19 頁）</b><br>
  ✅ 「我在球還在飛的時候一直按空白鍵，聽到一直咚咚咚。我希望只有球真的踢出去才響。」</div>
  <div class="card" style="font-size:1rem">做完的同學 → 下一頁：<b>我的版本</b> 🎉</div>
</div>
</div>

<!--
⏱ 3 分鐘。學生自己檢查。全部打勾才 Save。
救援 3 是完成版（三個聲音都有，用老師聲音包的網址）；Fork 之後可以把網址換成自己的（Ctrl+F 找 sounds/，整段網址換掉）。
-->

---

# 我的版本：再加一個聲音

<Step label="我的版本" actor="me" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem;gap:1.2rem">
<div>
  <div class="small" style="margin-bottom:.3rem">遊戲裡還有三件事<b>沒有聲音</b>。選一件：</div>
  <div class="card yellow" style="margin:.3rem 0"><b>🎉 進球</b>：畫面出現 <code>⚽ GOAL!!!</code> 的時候</div>
  <div class="card" style="margin:.3rem 0"><b>🧤 被守門員擋下</b>：畫面出現 <code>SAVED!</code> 的時候</div>
  <div class="card pink" style="margin:.3rem 0"><b>🛑 被防守員擋下</b>：畫面出現 <code>BLOCKED!</code> 的時候</div>
  <div class="small" style="margin-top:.4rem">做完還有時間？再選一個，<b>一次只加一個</b>，每加一個就 Save。</div>
</div>
<div>
  <div class="small" style="margin-bottom:.3rem">🎧 可以用這兩個，也可以用前面的任何一個：</div>
  <SoundPad only="goal-1,saved-1" />
  <div class="card" style="font-size:1rem;margin-top:.7rem">一樣的流程：<br>🎧 挑 → ⤒ 上傳 → 🔗 測網址 → 🤖 下一頁 → 🎮 玩過才 Save</div>
</div>
</div>

<!--
⏱ 2 分鐘。做完 STEP 3（或用救援 3）的同學才做這一頁。
GOAL!!!、SAVED!、BLOCKED! 是遊戲畫面中間會跳出來的字，學生玩的時候都看過，所以知道「什麼時候」。
建議：進球配 goal-1（歡呼），被擋下配 saved-1（噢～）。想用別的聲音也可以，例如被擋下用 lose-2。
還沒做完 STEP 3 的同學：繼續做 STEP 3 就好，不用做我的版本。
-->

---

# 我的版本 Prompt

<Step label="我的版本" kind="Prompt" actor="me" />

<div class="cols" style="grid-template-columns:3fr 2fr;margin-top:-.3rem">
<PromptBox title="🤖 我的版本：再加一個音效">
<p>我在 JSFiddle 做一個足球射門遊戲（SUPER STRIKER）。HTML 和 CSS 已經做好了，請只改 JavaScript。</p>
<p><b>① 加什麼：</b>一個新的音效，在<Ph pick="進球，畫面出現 GOAL!!!|被守門員擋下，畫面出現 SAVED!|被防守員擋下，畫面出現 BLOCKED!" />的時候播。</p>
<p><b>② 怎麼動：</b>音效網址是 <Ph>貼上你的網址</Ph>。每次發生就播一次，每次都從頭播。</p>
<p><b>③ 不能弄壞：</b>背景音樂、勝利和失敗音效、踢球音效都要跟原本一樣。</p>
<p><b>④ 怎麼檢查：</b>我會一直射門，直到這件事發生，聽聽看有沒有聲音。</p>
<p>請給我「完整」的 JavaScript，不要省略任何部分，並告訴我改了哪裡。</p>
<p><Ph code>貼上 JSFiddle 最新的 JavaScript</Ph></p>
</PromptBox>
<div>
  <div class="card pink fill" style="margin-top:0"><b>✏️ 填 2 格＋貼程式</b><br>
    <span class="n">1</span>選你在上一頁挑的那一件事<br>
    <span class="n">2</span>你的音效網址（測過的）
  </div>
  <div class="card green checks" style="font-size:1.02rem"><b>🔍 貼回去以後</b>
    <ol class="steps">
      <li><code>Ctrl+F</code> 搜尋你的檔名：找得到</li>
      <li>玩到那件事發生：聽到聲音</li>
      <li>前面的四個聲音都還在</li>
    </ol>
  </div>
  <div class="card yellow" style="font-size:1rem">壞了？用回報句（第 19 頁），或打開上一個版本編號</div>
</div>
</div>

<!--
⏱ 7 分鐘。學生自己做，老師巡堂。
第 1 格三個選項都對（選自己挑的）；第 2 格是自己的網址。
這三個時刻在程式裡都是 message.textContent = "…" 那一行（updateBall 裡），AI 會在那旁邊加 play()。
SAVED! 和 WIDE!（射偏）在同一行用 ? : 決定，有的 AI 會讓射偏也響；學生發現了，用回報句說：「射偏的時候也響了，我希望只有被守門員擋下才響。」
做完一個、玩過、Save，還有時間再加一個（用同一頁，選另一件事）。
-->

---

# 閉眼試玩

<Step label="試玩" actor="pair" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <div style="font-size:1.1rem"><b class="neon">🎮 一人玩，一人閉上眼睛聽</b>：聽到聲音就說「踢球！」「贏了！」</div>
<ul class="check" style="font-size:1.08rem;margin-top:.4rem">
  <li><b>完整遊戲</b>：能開始／會贏／會輸／能再玩一次</li>
  <li>🎵 按開始才有音樂，結束時停</li>
  <li>🏆 💀 贏和輸的聲音不一樣，都只響一次</li>
  <li>⚽ 每一腳都「咚」</li>
  <li>🎉 他多加了什麼聲音？</li>
</ul>
</div>
<div>
  <div class="card yellow" style="margin-top:0;font-size:1.15rem">👂 閉眼的人：<br>聽聲音，說得出發生了什麼嗎？</div>
  <div class="card green" style="font-size:1.1rem">然後交換！</div>
  <div class="small">每個人還是改自己的遊戲，不要幫對方改。</div>
</div>
</div>

<!--
⏱ 4 分鐘。兩人一組（坐隔壁的），每人輪流 2 分鐘：A 玩自己的遊戲，B 閉眼聽、說出發生了什麼，再看清單打勾；然後交換。
閉眼的人說得出來，代表聲音真的有在「告訴」玩家發生了什麼（呼應開場的猜聲音）。
人數單數時，老師當其中一人的夥伴。
-->

---

# 存檔＋繳交

<Step label="交作業" actor="all" />

<div class="cols" style="grid-template-columns:1.3fr 1fr;margin-top:-.2rem">
<div>
  <ol class="steps" style="font-size:1.12rem">
    <li>測試時改過 <code>const goal</code>？<b class="pink">改回 5</b></li>
    <li>按 <b class="neon">☁️ Save</b>（玩過、沒壞的版本）</li>
    <li>看網址：<b>遊戲編號</b>是你自己的，<b>不是</b>起始遊戲的</li>
    <li><b>Google Classroom</b> → 課堂作業 → <b class="green">第 5 堂：讓遊戲發出聲音</b></li>
    <li><b class="yellow">＋ 新增或建立</b> → <b class="yellow">連結</b> → 貼上網址 → <b>新增連結</b> → <b class="neon">繳交</b> ✅</li>
  </ol>
</div>
<div>
  <div class="card" style="margin-top:0;font-size:1.05rem">💾 你的聲音檔存在<b>你的 GitHub 倉庫</b>，下次換電腦也還在。</div>
  <div class="card yellow" style="font-size:1.05rem">「下載」資料夾裡的檔案不用管，下次換電腦就沒了，沒關係。</div>
</div>
</div>

<!--
⏱ 2 分鐘。上幾堂做過，這裡只是提醒。第 1 步：用了測試小技巧的同學，記得把 1 球改回 5 球。
最常見的錯：交了起始遊戲的網址（遊戲編號是老師的）。交的是最後一次 Save 的網址。
交完又改了：再 Save，在 Classroom 按「取消繳交」→ 換新網址 → 再繳交。
-->

---

# 分享：哪裡壞了？我怎麼說？

<Step label="分享" actor="all" />

<div class="card orange" style="margin-top:.4rem;font-size:1.3rem;line-height:1.8">
🪲 我的＿＿＿＿（哪個聲音）壞了：<br>
我做了＿＿＿＿，聽到＿＿＿＿，我期待＿＿＿＿。<br>
我這樣告訴 AI，結果＿＿＿＿。
</div>

<div class="card yellow" style="font-size:1.3rem">🎉 我多加了＿＿＿＿的聲音</div>

<div class="center q" style="margin-top:.8rem">一次一個聲音 · 壞了說三句話</div>

<!--
⏱ 3 分鐘。請 2–3 位同學用句型分享，可以投影他的遊戲讓大家聽一下。
先問：「今天誰的聲音壞過？你怎麼跟 AI 說的？」稱讚回報句有三個部分的同學。
再問：「誰多加了聲音？加了什麼？」
最後全班一起念下面那句。
-->

---
hostOnly: true
---

# 下一堂預告

<div class="cols" style="grid-template-columns:1fr 1fr;margin-top:.4rem;align-items:center">
<div class="center"><div class="shot fit" style="--h:22rem">
  <span class="label tag neon">真實畫面 · 第 2 堂的太空射擊</span>
  <img src="/img/game-result.png" alt="Space Shooter">
</div></div>
<div>
  <div class="big">太空射擊完整版 🚀</div>
  <div style="font-size:1.25rem;margin-top:.6rem">回到第一個遊戲：<br>把<b class="yellow">你的太空船</b>放回去，<br>加上開始畫面、<b class="pink">一波比一波難</b>、<br>打到 20 分就贏！</div>
  <div class="stages" style="margin-top:.8rem;font-size:.9rem">
    <div class="s1">開始</div><div class="s2">遊玩</div><div class="s3">勝利</div><div class="s4">失敗</div><div class="s5">重玩</div>
  </div>
</div>
</div>

<!--
⏱ 1 分鐘。這一頁只在老師版出現。
「下次回到太空射擊。你在第 3 堂上傳的太空船還在你的 GitHub 倉庫裡，下次把它放回遊戲，再把遊戲做成完整的：開始、一波比一波難、會贏會輸。」
「今天的足球遊戲有五格，你們下次自己檢查：太空射擊少了哪幾格？」
-->
