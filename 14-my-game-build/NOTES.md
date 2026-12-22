# 第 14 堂 NOTES

## 決定
- 2026-12-22：最後兩堂做自己的遊戲（14、15）；雙人對決改為選修（不建、不排）。
- 預設路 A：從全空的 JSFiddle 開始，請 AI 分開給 HTML、CSS、JS（2026-12-22 改：不給起始畫面，免得框住設計）；空白完整遊戲 `blank` 只當選用；路 B：舊遊戲＋一個變化，只給沒想法的人。
- 順序（2026-12-22 改）：點子 → 草圖 → 設計卡 → 做。設計卡在課堂上、草圖之後才填；範例卡用我們上過的遊戲（太空射擊 06、記憶翻牌 08、迷宮尋寶 10）。
- 草圖：AI 畫表情符號文字 → Google Drawings 修；文字版貼進 STEP 1 Prompt。

## 上課前要準備
- [x] 2026-12-22 已用 Claude in Chrome 建好 blank（jsfiddle.net/s63dhfqm）與 rescue1（jsfiddle.net/81r2o0zL），連結在 `fiddles.json`。開課前各開一次確認還在、Run 正常；之後老師可自己 Fork 一份存在自己帳號下。
- [ ] 舊遊戲路 B：目前只提供 08、09、10、11、13（`fiddles.json` 的 old*）；05–07 的 fiddle 還沒有，所以不提供射擊／躲避／足球。
- [ ] Classroom 作業「第 14 堂：我的遊戲 ①」：一週前貼三張設計卡範例（讓學生回家先想）；設計卡欄位選填，只當貼上處。
- [ ] 確認學校 Google 帳號可開 Google Drawings、用連結分享、貼進 Classroom；不行就跳過第 12 頁，只用文字草圖。
- [ ] 範例卡上的數字（20 分、3 條命、6 對、20 步、體力）對照 `06-shooter-challenge/starter/`、`08-memory-match/starter/`、`10-maze-tile-map/starter/` 的原始碼。
- [ ] 免費 ChatGPT／Gemini 能否一次寫出五格都能走完的 JS：試三次（第 20 頁的 Prompt）。

## 已驗證
- `scripts/test-starter.mjs`：blank-game 與 rescue-1 共 14 項 PASS（開始、贏、輸、重玩、無頁面錯誤）。

## 詞彙
遊戲設計四個字（目標、規則、挑戰、回饋）；完整遊戲五格（開始、玩、贏、輸、重玩）；遊戲編號／版本編號。

## 我的遊戲文件（Google 文件，2026-12-22 新增）
- 模板：`starter/my-game-doc.docx`（`python 14-my-game-build/scripts/make-doc.py` 產生）。6 區：我的遊戲、點子、草圖、設計卡、夥伴試玩＋⭐💡🐛、下一堂。
- [ ] 上傳 Google 雲端硬碟 → 用 Google 文件開啟（確認表格和標題正常）→ 另存為「我的遊戲文件」→ 在 Classroom 作業附上，選「為每位學生建立副本」。
- [ ] 還沒用 Google 文件實際開過這個 .docx；開課前自己開一次，並用一個學生帳號測「建立副本」「貼圖片」。
- 第 15 堂的 deck 要用同一份文件（修 bug、發表句子）。
