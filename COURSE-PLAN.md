# Course plan: classes 02–15

Course map for the Vibe Coding game course. Read `CLAUDE.md` first (students, class routine,
prompt method). This file says **which game, mechanic, skill and design idea each class carries**; the detailed
slide-by-slide plan for each class goes in `<folder>/outline.md` (next step, see §7).

**Approved by the author 2026-12-17: classes 02–07 get one deck each.** Decks 02–04 took classes 02–07 when they
were taught. Six new 90-minute decks (§4a) replace them in **new folders**; the old decks
`02-how-does-the-game-think`, `03-github-hosting`, `04-game-experience-design` are **not rebuilt**: they stay as they
are, at the same URLs, as the record of what was taught. New decks copy good slides from them; they never edit them.

**Changed 2026-12-22: only two classes are left after 13, so the final project is two decks, 14 and 15**
(§4b). The two-player duel is an optional extra (「選修」), not built and not scheduled.

Decided with the author on 2026-11-08:
- Decks 02–04 took classes 02–07 (timing slipped), so ten classes remained: 08–17 (now 08–15, see above).
  (Superseded 2026-12-17: classes 02–07 get six new decks, see §4a.)
- The course ends with every student's **own game, hosted on GitHub Pages, shown at a showcase**.
- Genres the author wants: memory / quiz (puzzle), maze (top-down), platformer.
- Every game is designed and checked with two separate ideas (§3), decided 2026-11-09:
  - **遊戲設計四個字** (is it a game, is it fun?): 目標 Goal, 規則 Rules, 挑戰 Challenge, 回饋 Feedback.
  - **完整遊戲** (is it finished?): 開始／遊玩／勝利／失敗／重玩 (deck 04's stages).

## 1. Main teaching points

What a 10–12-year-old can really learn when an AI writes the code. They do **not** learn to write JavaScript.
Most of all they learn to **work with an AI**: describe what they want, give it the right context, test what
comes back and tell it what broke. Around that they learn to **design** a game, **fix** it, **publish** it, and to
**recognise** how a game thinks. Six strands run through the course, the most important first; every class touches most of them.
"Can show" is what the teacher sees in class or in the Classroom submission.

### A. 跟 AI 合作 Working with AI (the vibe-coding method, the core of the course)
| Teaching point | The child can show | Where |
|---|---|---|
| Describe clearly: four-part prompt ① 加什麼 ② 怎麼動 ③ 不能弄壞 ④ 怎麼檢查 | fill the four parts for their own change | 04 (introduced, all parts written), every class; first own prompt 08; whole game 14–15 |
| The AI needs context: paste the **latest** code | prompt includes the current JS | 02 (first AI change), every class |
| The AI can't see your files: give it a link it can use | paste a tested raw URL into the prompt | 03, 05 |
| Ask for the answer form you can use | complete JS (02–09) / complete functions found with Ctrl+F (10 on) | 02, 10 |
| One change at a time | one request per message | 02, 05 (three sounds, three messages), every class |
| The AI can be wrong, and answers differ each time | test before Save, never trust without playing | 08; facts in content 09 |
| Ask the AI for content, not only code, and check it | questions, maps, themes from a topic word; spot a wrong answer | 09, 10 |
| Ask the AI to explain in plain Chinese | 「這一段是什麼意思？請用小學生聽得懂的話」 | 10 on |
| Describe how it should feel, then tune numbers | 「跳太低了，請跳高一點」「我 1 分鐘就贏了，請調難一點」 | 11, 13 |
| Ask the AI to change the shape of code, not the game | merge three panes into one HTML file, game unchanged | 12 |
| ③ 不能弄壞: protect what already works when adding a big change | check the old features still work after the change | 14 (own prompt ③; the optional duel teaches it fully) |
| Ask the AI for ideas, then choose yourself | pick one of the AI's ideas and say why | 14 |
| Keep a conversation going when the fix fails: one bug per message, roll back and say it differently | fix a bug in two or three messages | 15 |
| You are the designer, the AI is the tool | say what they decided vs. what the AI wrote | 14–15 |

### B. 遊戲設計 Game design
| Teaching point | The child can show | Where |
|---|---|---|
| Every game has 目標／規則／挑戰／回饋 | name the four for a game they play | 08, then every class |
| A complete game: 開始／遊玩／勝利／失敗／重玩 | play their game to every stage | 04 (football), 06 (shooter, applied by the students), every starter |
| Balance: too easy is boring, too hard is frustrating | change one number, replay, say what changed | 06 (lives, speed-up), 08 (move limit), 11 (gravity), 13 (prices) |
| Different genres need different rules | say what is new in this genre | 02–14, one genre or mechanic per class (shooter, football, dodge, then 08–14) |
| Playtesting finds what the maker can't see | watch a partner play and tick a list | 04, 07, 08, 14, 15 |
| Plan before building | fill a design card and a game-view sketch for their own game | 14 |

### C. 遊戲怎麼想 How a game thinks (recognise and find with Ctrl+F, never type)
| Idea | Plain-Chinese meaning for the slide | Where |
|---|---|---|
| 變數 Variable | 一個會記住數字的盒子（分數、生命、步數） | 02, 08 |
| 條件 Condition | 如果……就…… | 02, 08 (same pair?), 10 (wall?) |
| 事件 Event | 有事發生就做一件事：按鍵、點一下、時間到 | 02 (keys), 05 (play a sound when…), 08 (click), 13 (timer) |
| 遊戲迴圈 Game loop | 遊戲一秒重畫很多次 | 02, 11 |
| 座標 Coordinates | 用 x、y 說東西在哪裡 | 02, 10 (grid), 11 |
| 碰撞 Collision | 兩個東西碰到了嗎？ | 02, 06 (enemy hits ship), 10 (walls), 11 (platforms), 14 |
| 隨機 Random | 每次都不一樣（洗牌、出現位置） | 07 (where things fall), 08, 14 |
| 資料和規則分開 Data vs rules | 換題目、換地圖，規則不用改 | 09 (questions), 10 (maps) |
| 計時器 Timer | 等一下、每秒做一次 | 04 (60-second countdown), 06 (every 10 s faster), 07 (survive 30 s), 08 (wait 1 s), 13 (every second) |
| 重力 Gravity and speed | 每一刻都往下拉一點 | 11 |
| 狀態 State | 遊戲現在在哪個畫面 | 04, 06, every starter |

### D. 測試與除錯 Testing and fixing
| Teaching point | The child can show | Where |
|---|---|---|
| Check by playing and by Ctrl+F | tick the STEP's check list | every STEP |
| Make numbers small to test (20 → 3), then change back | reach the lose screen quickly | 08 on |
| Bug report: 我做了什麼 ＋ 看到什麼 ＋ 我期待什麼 | send one good bug message | 05 (introduced), every class |
| Symptoms point to causes | use a symptom table | 04, 08 on |
| Roll back to a version that worked | open a lower version index | 02 (version index), 07 (first real roll-back), 15 |
| Stuck is normal: rescue fiddle, then keep going | fork the rescue fiddle and continue | every class |

### E. 電腦與網路 Computer and web skills
| Teaching point | The child can show | Where |
|---|---|---|
| Copy, paste, select all, find: `Ctrl+C` `Ctrl+V` `Ctrl+A` `Ctrl+F`, right-click | do them without help | 01–08, repeated; `Ctrl+F` first in 02 |
| HTML = what is there, CSS = how it looks, JS = how it behaves | point at the right pane | 01–02 |
| A URL has parts: game index / version index | say which number is theirs | 02 (fiddle), 03 (raw URL), every submission |
| Files live in the cloud, not on the laptop | open their work on a new laptop | every class |
| GitHub: repository, upload, raw URL | use a raw URL for a picture or sound | 03 (picture), 05 (sound) |
| GitHub: create a file, Commit changes, Pages | open their game from a `github.io` link | 12, 15 |
| Fiddle link vs. Pages link | say who can play which | 12 |

### F. 數位公民 Digital citizenship and AI literacy
| Teaching point | The child can show | Where |
|---|---|---|
| Privacy: no real name, school, photo or address in prompts, repos or public games | use a nickname in the repo and game | 12, 15; reminder when using AI |
| Public means anyone can see it | say who can open a Pages link | 12 |
| Use pictures and sounds you are allowed to use (own drawings, free assets); commercial games are for learning, not for copying into a published game | say where their assets came from | 03, 05, 14, 15 |
| Kind, useful feedback: ⭐ one thing I liked ＋ 💡 one idea | give ⭐ + 💡 to a classmate | 08, 14, 15 |
| Accounts and passwords are private | log in without sharing a password | every class (login time) |

### Not taught
Typing code or memorising syntax; editing HTML or CSS after class 01 (starters provide them); saving files on the
laptop; game engines or frameworks.

## 2. Map

Columns follow the six strands of §1, most important first. Only what is **new** in a class is listed; the habits
every class repeats are in §5.

| Class | Game / genre | A. 🤖 Working with AI (new) | B. Design word in focus | C. How a game thinks | D–F. Testing · computer · citizenship |
|---|---|---|---|---|---|
| 01 | AI's first game | ask an AI for a whole game | — | — | JSFiddle's three panes |
| 02 `02-shooter-variables` | 太空射擊 Space Shooter (shooter) | **first AI change**: copy a ready prompt, paste the **latest** JS, get **complete JS**, replace the pane, test, Save | — (play and notice) | **variable, condition, event (keys)**; game loop and coordinates named only | **Fork, ☁️ Save, 遊戲編號／版本編號**; first `Ctrl+F` |
| 03 `03-github-my-ship` | 我的太空船 Space Shooter | **the AI can't see your files**: give it a tested raw URL | — | — | **GitHub repo, upload, raw URL, test the URL first**; allowed pictures |
| 04 `04-complete-game` | 完整遊戲 SUPER STRIKER (football) | **four-part prompt** ①②③④ introduced (all written; one 選一個 blank) | **完整遊戲** 開始／遊玩／勝利／失敗／重玩 | **state** (which screen), timer (60 s countdown) | partner tick list, first symptom table |
| 05 `05-game-sounds` | 聲音 SUPER STRIKER | **one change per message** (three sounds, three prompts); **bug-report sentence** | a game answers you (sound = feedback; the word 回饋 comes in 08) | event (play a sound when…), condition (only once) | sound files and raw URLs; browser sound rule (sound starts after a click) |
| 06 `06-shooter-challenge` | 太空射擊完整版 Space Shooter | **choose numbers** in the prompt (選一個 + 數字 blanks), replay, change one number | 完整遊戲 applied by the students to a second game; a challenge that grows | collision (enemy hits ship), timer (every 10 s faster), variable (lives) | own ship from their repo again (nothing local) |
| 07 `07-dodge-survival` | 躲避大作戰 Dodge (survival) | **roll back** when the AI breaks something: open a lower version index, say it again | win by **lasting** (survive 30 s), not by scoring; 完整遊戲 checked by a partner | **random** (where things fall), timer (survive), collision | version index used for real; recap 02–07 |
| 08 `08-memory-match` | 記憶翻牌 Memory Match (puzzle) | ask for **complete JS**; **the AI can be wrong**, answers differ: test before Save; **first own four-part prompt** | 挑戰 (move limit) + 回饋 (flip, match stays) | event (**click**), variable (remember the first card), random (shuffle), timer (wait 1 s) | small-number testing trick, symptom table, ⭐ + 💡 partner feedback |
| 09 `09-quiz-adventure` | 問答闖關 Quiz | ask for **content**, not code; **check the AI's facts** (find a wrong answer) | 回饋 (✔／✘, score, stars) | **data vs rules** (question list) | type only a topic word |
| 10 `10-maze-tile-map` | 迷宮尋寶 Maze (top-down) | ask for **complete functions** and replace them with `Ctrl+F`; **ask the AI to explain** in plain Chinese; AI draws maps | 規則 (walls block, key opens door) | grid coordinates, collision with walls, data vs rules (maps) | `Ctrl+F` a whole function |
| 11 `11-platformer-gravity` | 跳跳平台 Platformer | **describe a feeling** (跳太低、掉太快) and let the AI tune numbers | 挑戰 (gaps, enemy, level 2) | **gravity and speed**, game loop, collision with platforms | bug sentence on a moving game |
| 12 `12-github-pages` | 發布我的遊戲 (a game from 08–11) | ask the AI to **change the shape of code** (merge into one HTML file) without changing the game | check all four words + 完整遊戲 | — | **GitHub Pages**, commit, fiddle link vs Pages link; **privacy and public links** (nicknames) |
| 13 `13-clicker-upgrade` | 點點工廠 Clicker / idle | **balance with playtest numbers** (「我 1 分鐘就贏了」) | 回饋 loop + 挑戰 balance | **timer** (every second), variables that grow | — |
| 14 `14-my-game-build` | 我的遊戲 ① 企劃、製作、試玩 (own game from scratch, or an existing game + twist) | **ask the AI for ideas, choose yourself**; design card + game-view sketch (AI draws, Google Drawings refines) → own four-part prompts (③ 不能弄壞 written by the student) | all four + 完整遊戲, planned and first built | (student's choice) | partner playtest; allowed pictures and sounds |
| 15 `15-my-game-showcase` | 我的遊戲 ② 修好、發布、發表會 | **keep a fix conversation going**: one bug per message, roll back, say it differently; **say what I decided vs what the AI wrote** | all four, shown to the class | — | roll back by version index; Pages again (class 12 routine); gallery with ⭐ + 💡; final link in Classroom |
| (選修) `14-two-player-duel` | 雙人對決 Two-player star grab | ③ 不能弄壞 | 目標 + 完整遊戲 with rounds | two event sets, collision, random | **Optional extra, not built, not scheduled** (card kept in §4b) |

Proposed folders: `08-memory-match`, `09-quiz-adventure`, `10-maze-tile-map`, `11-platformer-gravity`, `12-github-pages`,
`13-clicker-upgrade`, `14-my-game-build`, `15-my-game-showcase` (the optional `14-two-player-duel` is not a folder).

Folder names are proposals until a deck is published; after that they never change (CLAUDE.md).
New folders for 02–07 (decided 2026-12-17): `02-shooter-variables`, `03-github-my-ship`, `04-complete-game`,
`05-game-sounds`, `06-shooter-challenge`, `07-dodge-survival`. The old folders 02–04 keep their names and content.
Both an old and a new deck start with 02, 03 and 04, so the home page would show two 「第 2 堂」 etc.:
`build-site.mjs` must list only the new decks (the old ones stay reachable by URL, e.g. in a 「舊版」 list). See §7.

**Why this order (02–07)**
- Every tool is taught right before it is first needed, and never used before it is taught (fixes deck 02 asking
  for edits before Fork / Save / AI): Fork, Save and the AI routine in 02 → GitHub raw URL in 03 → the four-part
  prompt in 04, when changes get bigger than one line.
- The games alternate: shooter (02–03) → football (04–05) → shooter again (06), so in 06 students apply the
  complete-game checklist they learnt on the football game to a second game without being walked through it.
- Sound (05) comes after the start screen (04): browsers only play sound after a click, and the 開始 button is that
  click. This also fixes deck 04's opening line, which ignored the sounds of class 3.
- 07 brings a small new genre (dodge / survival) before the big genre run of 08–14: the goal is to last, not to score,
  and things fall at random places. It is small on purpose, so there is room for the first real roll-back,
  a partner playtest and the 02–07 recap.
- Prompt blanks start in 03 with the easiest kind there is (paste a URL) and reach 選一個 + 數字 by 06–07, which is
  exactly where 08 STEP 1 starts (§5).

**Why this order (08–15)**
- The AI strand grows one step per class: trust but test (08) → check content (09) → work with parts of the code and
  ask why (10) → describe a feeling (11) → reshape code (12) → tune with evidence (13) → protect what works (14) →
  lead the AI with your own plan (14–15). Tune with evidence (13) is the last guided class.
- 08–09 have no reflexes and no movement: a calm start after the shooter and football games, and the first mouse game.
- 10 brings grids and levels; 11 (physics) is the hardest technical class and sits mid-way, not just before the final project.
- 12 teaches GitHub Pages while students have four fresh games to choose from, so class 15 is a repeat, not new.
- 13 is lighter (numbers to balance). 14–15 are the final project: plan, build and playtest (14), fix, publish and show (15).

## 3. Two ideas for every game: 遊戲設計四個字 and 完整遊戲

### 遊戲設計四個字 (is it a game, and is it fun?)

| Word | Question for students | 08 Memory | 09 Quiz | 10 Maze | 11 Platformer | 13 Clicker | (選修) Duel |
|---|---|---|---|---|---|---|---|
| 目標 Goal | 我要做到什麼？ | find all pairs | answer every question | reach the exit | reach the flag | 5000 coins in 3 min | first to 5 stars |
| 規則 Rules | 我可以做什麼、不能做什麼？ | flip two at a time | pick one answer | walls block; a key opens the door | jump only from the ground | buy only what you can pay for | each player has own keys |
| 挑戰 Challenge | 什麼讓它變難？ | 20-move limit | 3 hearts | timer, enemy, harder maps | gaps, enemy, level 2 | time limit, rising prices | the other player |
| 回饋 Feedback | 我做了一件事，遊戲怎麼回答我？ | card flips; a match stays open | ✔／✘, score, stars | key picked up, door opens | coin sound, score | coins jump up | point, round winner |

- Where the words come from: games share a goal, rules and a feedback system (Jane McGonigal, *Reality Is Broken*, 2011);
  play is most fun when the challenge grows with the player's skill (flow, Csikszentmihalyi).
- 回饋 includes rewards (獎勵): a reward is the happy kind of feedback. Saying 回饋 also covers the
  "I clicked and nothing happened" bugs and helps students describe what they saw when reporting a bug.
- Levels (關卡) are not a separate word: a new level is one way to raise the 挑戰 (class 10–11).

### 完整遊戲 Complete game (is it finished?)

開始／遊玩／勝利／失敗／重玩, deck 04's stages with the same colours
(Start = blue, Play = green, Victory = orange, Game Over = red). A checklist to tick, not a design word.
Every starter has these screens in its HTML already; STEPs make them work.

### How every class uses them
- **Hook**: play the game and ask 「這個遊戲的目標是什麼？挑戰是什麼？」
- **One STEP** adds the word in focus (column "Design word in focus" in §2).
- **Own version**: one change idea per word (rules, challenge, feedback; goal for bolder students).
- **Partner playtest**: four words + the 完整遊戲 checklist.
- **Recap**: each student says which word they changed.
- **設計卡 (design card)**: four boxes (目標／規則／挑戰／回饋) shown on the slides. The Classroom assignment has
  an **optional** box for it: students may type a few words, nobody has to. Spoken answers count.
  In class 14 the design card becomes the plan for the student's own game. Never on paper or a local file.

## 4a. Class cards 02–07 (approved 2026-12-17)

What students already have when class 02 starts (class 01, no deck): they asked an AI for a whole game and pasted it
into JSFiddle's three panes. They have **not** forked, saved a version, used `Ctrl+F` or GitHub.

The 遊戲設計四個字 stay introduced in class 08 (deck 08 is built around introducing them); 02–07 carry the
完整遊戲 idea and use everyday words for the rest. Each card ends with **from the old decks**: which old slides
the new deck can copy (the old decks themselves stay unchanged), so nothing good is lost and nothing is taught twice.

### 02 遊戲怎麼想 How a game thinks (`02-shooter-variables`, new; from old deck 02 + parts of 03)
- AI focus: the first AI change, the routine every later class repeats: 📋 copy a ready prompt → `Ctrl+A` `Ctrl+C`
  the JS → paste it into the prompt's code blank → ask for **complete JavaScript** → replace the whole JS pane →
  Run → play → ☁️ Save. One change per message.
- Starter: Space Shooter (teacher's fiddle; source to be added to `02-shooter-variables/starter/`).
- Computer (new, click by click): Fork, ☁️ Save, the fiddle URL's 遊戲編號／版本編號 (each Save raises it), `Ctrl+F`.
- How a game thinks: 變數 Variable (score, lives, speed), 條件 Condition (if a bullet touches an enemy…),
  事件 Event (a key press). Game loop and coordinates are only named.
- STEPs: SETUP Fork + Save, read the URL ① 變數: `Ctrl+F` `speed`, change one number by hand (6 → 10; typing one number
  is fine), Run, Save, see the version index go up ② 條件: find `score++` with `Ctrl+F` and say the rule around it in Chinese
  (「如果子彈碰到敵人，就加 1 分」); change only numbers by hand (`lives = 3` → 5), never code ③ 事件: ⬆️ also fires, through the AI routine (first prompt,
  no blanks except the code).
- Own version: none yet; the class ends with "Become the game designer": say one rule as Event + Condition + Variable.
- Goals: 做出 my own fork with at least three saves; 找到 a variable with `Ctrl+F` and 改 it; 做出 ⬆️ fire with the AI.
- Roughly: hook 8 · Fork/Save/URL 15 · STEP 1 17 · STEP 2 17 · STEP 3 23 · recap + submit 10.
- From the old decks: copy deck 02's three ideas and "Hack the variables"; copy deck 03's 「複製一份自己的遊戲（Fork）」, 「看懂 JSFiddle 網址的密碼」
  and 「Vibe Coding：請 AI 幫你改程式」. Do better than old deck 02: speaker notes and ⏱, Chinese-first titles, answers
  on hostOnly pages instead of `v-click`.

### 03 我的太空船 My ship on GitHub (`03-github-my-ship`, new; the first half of old deck 03, 90 min instead of 167)
- AI focus: the AI can't see the files on your laptop or in your head; give it a link it can open, and test the link
  before giving it. First `<Ph>` blank other than code: **paste the raw URL**.
- Starter: Space Shooter `pt7hyo8a/2` (ship line `spaceshipImage.src = "PASTE_YOUR_GIF_URL_HERE";`).
- Computer: GitHub account (if not done), repository `space_shooter` with README, Add file → Upload files,
  file names are case-sensitive, right-click the picture → copy image address, URL parts, test the URL in a new tab.
- Citizenship: a picture you may use (own drawing, or the teacher's free GIF set); a GitHub username that is a nickname.
- STEPs: SETUP account + repo ① upload the ship GIF ② copy the raw URL and test it ③ AI swaps the ship (URL blank +
  code blank) → Save → submit.
- Goals: 做出 a repo with my ship in it; 找到 its raw URL and 測試 it in a new tab; 做出 the game with my ship.
- Roughly: hook 5 · why GitHub 5 · account + repo 25 · upload 12 · raw URL + test 15 · AI swap 20 · submit + recap 8
  (the account setup is the risky part; if accounts already exist, the extra minutes go to a second picture, e.g. the enemy).
- From the old decks: copy deck 03 SETUP 1–6, STEP 1, 2, 2½, 4 and checkpoint 1. Not here: Fork and URL pages (→ 02),
  SUPER STRIKER and all sound pages, 除錯小偵探 and the challenge page (→ 05), the Notepad instruction (removed: the URL
  lives in their repo, they find it again there).

### 04 完整遊戲 A complete game (`04-complete-game`, new; from old deck 04, dark theme)
- AI focus: the **four-part prompt** ① 加什麼 ② 怎麼動 ③ 不能弄壞 ④ 怎麼檢查, introduced through prompts the teacher
  wrote; students read each part aloud before copying. First 選一個 blank (STEP 2: goals needed to win).
  JS only, complete JS, code blank (fixes deck 04's HTML/CSS prompts and 「修改方式」).
- Starter: **new SUPER STRIKER starter** built from `d0svjbn1` with the start screen, win screen, lose screen and 再玩一次
  button already in HTML/CSS but not wired (students change JS only). Source in `04-complete-game/starter/` (base: `04-game-experience-design/index-jsfiddle-d0svjbn1-0.html`).
- Design: 完整遊戲 開始／遊玩／勝利／失敗／重玩 with the stage colours; Super Mario Bros. title screen as the example;
  plan card on the slide (spoken, not on paper).
- How a game thinks: 狀態 State (which screen is showing now); the 60-second timer.
- STEPs: ① the game waits for 開始 ② win (≥ N goals) or Game Over when time runs out, both stop the timer
  ③ 再玩一次 resets score and time. Partner tick list + symptom table.
- Goals: 說出 the five stages of a complete game; 做出 a football game I can start, win, lose and replay;
  說出 what each of the four prompt parts is for.
- Roughly: hook + Mario 12 · four stages + plan card 10 · STEP 1 22 · STEP 2 (hard, middle) 25 · STEP 3 12 · playtest + submit 9.
- From the old decks: copy deck 04 Part A and STEP 1–2 (on the dark theme, Save instead of Fork per step,
  opening line fixed). Its STEP 3 own version is left out: the first own prompt is class 08.

### 05 聲音 Sounds (`05-game-sounds`, new folder)
- AI focus: one change per message (three sounds = three prompts, the latest code every time); the bug-report
  sentence 「我做了什麼 ＋ 看到什麼 ＋ 我期待什麼」 introduced with the 除錯小偵探 page.
- Starter: SUPER STRIKER with 04 finished (start / win / lose / replay working) = 04's last rescue fiddle.
- Design: a game answers what you do; sound is one way (the word 回饋 is given its name in 08).
- How a game thinks: event (play a sound **when** the ball is kicked / a goal / time is up), condition (only once).
- Computer: upload `.wav` files to the same repo, View raw on a sound page, test the sound URL in a tab;
  browser rule: a page may play sound only after a click → the music starts on the 開始 button.
- Citizenship: free sounds with a licence that allows it (mixkit, already in the example repo).
- STEPs (see `05-game-sounds/outline.md`): ① background music starts on 開始, loops, stops at the end ② a win sound and
  a lose sound, each played once (hard, middle) ③ a kick sound on every real kick. Each STEP: pick a sound from the
  teacher's sound pack → upload it to my repo → test its URL → prompt. Own version: one more sound from a menu.
- Goals: 做出 a football game with music and two effects; 找到 my sound URLs in my repo; 修好 one sound bug with the
  bug sentence.
- From the old decks: copy deck 03 STEP 6–9, 全部測試一次, homework 2, 除錯小偵探, challenge page.

### 06 太空射擊完整版 The shooter, complete (`06-shooter-challenge`, new folder)
- AI focus: students **choose the numbers** in the prompt (選一個 + 數字: lives, points to win, how much faster);
  play, change one number, play again and say what changed (first taste of balance).
- Starter: Space Shooter with start / win / lose screens in HTML/CSS, not wired; the ship line waits for their URL.
- Students put their own ship back from their repo (03): nothing comes from last week's laptop.
- Design: apply the 完整遊戲 checklist themselves (the slide asks 「還少哪一格？」 before showing the plan);
  a challenge that grows during the game.
- How a game thinks: timer (every 10 s a new wave), variables (wave number, enemy speed); collision only recognised.
  The original shooter already has lives, Game Over and Restart (old deck 02), so lives are not a STEP.
- STEPs (see `06-shooter-challenge/outline.md`): ① start screen + my ship (URL blank) ② waves: every N seconds the next
  wave, enemies faster, 再玩一次 back to wave 1 (hard, middle), then tune one number by hand ③ N points → win screen,
  0 lives → lose screen, 再玩一次 resets everything.
- Goals: 做出 a shooter with all five stages; 改 one number and 說出 what changed; 說出 which stage I added.

### 07 躲避大作戰 Dodge (`07-dodge-survival`, new folder)
- AI focus: **roll back**. When the AI's answer breaks the game, open the last good version index, then send the
  bug sentence or say it differently. Teacher demo first (a prompt planted to break something), then students meet it
  for real.
- Starter: new, small. A player at the bottom moves ⬅️ ➡️; rocks are drawn but do not fall; start / win / lose screens
  and 再玩一次 in HTML/CSS, not wired. Source in `07-dodge-survival/starter/`. Students may put their own ship
  from their repo (03) on the player (optional, URL blank).
- Design: a new kind of goal: **win by lasting** (survive 30 seconds), not by scoring. Compare with 02 and 04:
  「射擊：打到 N 個；足球：踢進 N 球；躲避：活過 30 秒」.
- How a game thinks: 隨機 Random (each rock falls at a different place), timer (count down to win), collision (a rock
  hits the player → lose a heart).
- STEPs (see `07-dodge-survival/outline.md`): ① rocks fall from random places, again and again ② a rock hitting the
  player costs a heart; 0 hearts → Game Over (hard, middle; the roll-back demo and practice sit here) ③ survive 30 s →
  win; 再玩一次. Each prompt: 選一個 + 數字.
- Then a short partner playtest with the 完整遊戲 checklist, the recap of 02–07 (how a game thinks, Fork / Save /
  version index, raw URL, four-part prompt, complete game) and the 08 preview (hostOnly).
- Goals: 做出 a dodge game you win by lasting 30 seconds; 說出 my version index before and after a roll-back;
  說出 how the goal differs from the shooter's and the football game's.

## 4b. Class cards 08–15 (input for each outline.md)

Every starter has its HTML and CSS ready: start screen, play area, win screen, lose screen and replay button
(students change JavaScript only). Each STEP is one visible change that can be tested by playing, and has a rescue
fiddle. Goals use verbs the teacher can see: 做出, 改, 找到, 測試, 修好, 說出.

Each card starts with the **AI focus**: the strand-A point the class teaches and where it happens.

### 08 記憶翻牌 Memory Match
- AI focus: the AI can be wrong and gives a different answer each time, so test before ☁️ Save (a short slide after
  STEP 1 shows two different AI answers to the same prompt); ask for complete JS; the first own four-part prompt
  (own-version slot).
- Starter: a 4×3 grid of face-down emoji cards; clicking does nothing yet; start / win / lose screens exist.
- STEPs: ① clicking a card flips it ② after two picks: same → they stay open, different → flip back after 1 second
  ③ move limit with a counter → win (all pairs) and lose (out of moves) screens appear.
- Own version: emoji theme, bigger grid, more or fewer moves, a match sound.
- Goals: 做出 a memory game you can win and lose; 說出 its goal, rules, challenge and feedback; 測試 by playing to both endings.

### 09 問答闖關 Quiz
- AI focus: ask for content, not code, and check it: each student finds and fixes at least one question whose answer
  is wrong or unclear (the teacher's sample list contains one planted mistake).
- Starter: a quiz on one topic with a list of 3 questions, four answer buttons, score display, end screen.
- STEPs: ① ask the AI for 10 questions on my topic and replace the question list (the list is content, the rules stay)
  ② right / wrong feedback, score, 1–3 stars on the end screen ③ 3 hearts; no hearts → game over.
- Own version: timer per question, harder second round, a picture per question.
- Goals: 做出 a quiz about my own topic; 找到 the question list with `Ctrl+F`; 改 the feedback (✔／✘, stars).

### 10 迷宮尋寶 Maze
- AI focus: complete functions, found and replaced with `Ctrl+F`; ask the AI to explain a function in plain Chinese
  (「這一段是什麼意思？請用小學生聽得懂的話」); ask the AI to draw new maps.
- Starter: one map drawn as text rows (`#` wall, `.` floor, `P` player, `E` exit); the map draws but the player doesn't move.
- STEPs: ① arrow keys move one tile, walls block ② a key `K` must be picked up to open the door `D`
  ③ reaching the exit loads the next, harder map (the AI draws two more maps).
- Own version: an enemy that walks back and forth, a timer, a new tile type.
- Goals: 找到 the map with `Ctrl+F` and change it; 做出 three maps; 說出 the maze's rules (what blocks you, what opens).

### 11 跳跳平台 Platformer
- AI focus: describe how it should feel (「跳太低」「掉太快」「好難控制」) and let the AI change the numbers;
  then find the numbers with `Ctrl+F` and say what each one does.
- Starter: side view, a player who falls onto the floor and walks left/right; platforms drawn but not solid.
- STEPs: ① jump only when standing on the ground, tune the gravity and jump numbers ② solid platforms, holes cost a heart
  ③ reaching the flag opens level 2, with one enemy. (Changed 2026-12-01 with the author: coins already work in the starter,
  so the hardest physics, platform collision, sits in the middle STEP.)
- Hardest physics of the course: the middle STEP gets the most time and the strongest rescue fiddle.
- Own version: double jump, a moving platform, a spike that costs a life.
- Goals: 改 gravity and jump numbers and 說出 what changed; 做出 coins and a second level; 修好 one bug with the bug sentence.

### 12 發布我的遊戲 GitHub Pages
- AI focus: ask the AI to change the shape of the code (three panes → one HTML file) and check that the game did not
  change. Citizenship: a Pages link is public, so use a nickname and no real name, school or photo.
- No new starter: each student chooses one of their saved fiddles from 08–11 (from Classroom).
- STEPs: ① ask the AI to merge the fiddle's three panes into one HTML file; in the class-3 repo,
  Add file → Create new file (`<game>.html`), paste, Commit changes ② Settings → Pages → branch `main` → Save;
  open `<user>.github.io/<repo>/<game>.html` ③ a partner plays from the link and checks the four words + 完整遊戲;
  fix one thing in the fiddle, merge again, commit again.
- Changed 2026-12-08 with the author: the file is `index.html` (Visit site opens the game, no URL typing), so the link is
  `<user>.github.io/<repo>/`; students play on their own **iPad** (iPads can't run JSFiddle well: page 2 opens the old fiddle
  on the iPad, then 「JSFiddle 遊戲 vs HTML 遊戲」 = 廚房 vs 便當); links reach the iPad through Classroom; a fill-in design card
  for the chosen game. Class 15 updates the same `index.html` with ✏️ Edit.
- Submission: Pages link + fiddle link.
- Every Pages screen shown click by click with real screenshots (`technical-research-fact-checking`).
- Goals: 做出 a game link anyone can open; 測試 it on another laptop; 說出 the difference between a fiddle link and a Pages link.

### 13 點點工廠 Clicker
- AI focus: balance with evidence from playtesting (「我 1 分鐘就贏了」「3 分鐘只有 200 金幣」) instead of
  「調難一點」; compare before and after.
- Starter: a big button and a coin counter; clicking adds nothing yet; win / lose screens exist.
- STEPs: ① clicking earns coins, and a worker earns automatically every second (timer)
  ② upgrade shop: each upgrade earns more and its price grows ③ goal: 5000 coins in 3 minutes → win / lose (changed from 1000 on 2026-12-15: with 1000, clicking alone almost wins, so workers did not matter);
  ask the AI to balance it when it is too easy or too hard.
- Own version: a new upgrade, a golden bonus that appears for 3 seconds, a different theme.
- Goals: 做出 an upgrade that pays back; 說出 why prices grow (feedback vs. challenge); 改 numbers until a partner just barely wins.

### 14 我的遊戲 ① 企劃、製作、試玩 (`14-my-game-build`, 90 min)
- AI focus: ask the AI for ideas (「給我 5 個點子」), choose one yourself and say why; turn the design card into own
  four-part prompts (③ 不能弄壞 written by the student). Citizenship: allowed pictures and sounds.
- **Two paths.** Default, encouraged: **a game from scratch in an empty JSFiddle** (changed 2026-12-22: no frame, so the AI design is not restricted). STEP 1: the AI gives HTML, CSS and JavaScript in three separate boxes, pasted into the three panes; after that HTML and CSS are set and students change JavaScript only. The blank complete-game starter (start/win/lose/replay screens) stays as an **optional** helper. Only students with no idea: fork an **existing** finished fiddle from
  08–13 (links in each deck's `fiddles.json`) and add a twist.
- Order in class (decided 2026-12-22): **idea (AI gives 5, I choose) → sketch (AI draws, Google Drawings) → design card** (遊戲名字, 我的遊戲像, 目標／規則／挑戰／回饋, 完整遊戲 five-stage line) → build. The Classroom post a week before only holds the three sample cards.
  In class: three sample cards made from **games the class already made** (太空射擊 06, 記憶翻牌 08, 迷宮尋寶 10; real screenshots, no invented games) so students see what each box means; every student fills the card in class, after the sketch.
- **Game-view sketch** next to each card: samples are drawn by the teacher; students ask the AI to draw theirs (emoji/text
  layout), then refine it in Google Drawings (link in Classroom); the layout text goes into the STEP 1 prompt.
- Timeline: hook 5 · two paths + fork 8 · ideas 10 · sketch 10 · sample cards + card → prompt 12 · STEP 1 17 · STEP 2 8 ·
  partner playtest 15 · save + submit 5.
- STEP 1 (scratch): the AI writes the whole JS with all five 完整遊戲 stages; (starter path) build the twist. STEP 2: one more change.
- Classroom: 「第 14 堂：我的遊戲 ①」 (fiddle link with version index, Drawing link, bug list).
- Goals: 說出 my game's goal, rules, challenge and feedback and show its screen; 做出 a game that starts, plays and ends; 測試 with a partner.

### 15 我的遊戲 ② 修好、發布、發表會 (`15-my-game-showcase`, 90 min)
- AI focus: keep a fix conversation going (one bug per message; if the fix makes it worse roll back to the last good
  version index and say it differently); in the showcase say 「我決定……，AI 幫我寫……」.
- Timeline: recap + partner's ⭐ 💡 and bug 5 · fix-conversation story (3-panel story drawn on the slide, no live demo, because the AI may fix the bug) and roll-back 12 · fix bugs 22 ·
  polish 8 · publish with the class-12 routine 15 · gallery 18 · showcase sentence + course recap + final link 10.
- Publish: ask the AI to merge into one HTML file, ✏️ Edit `index.html` in the class-3 repo, Commit changes, open the Pages
  link on the iPad; nickname only. Check before class that shooter / dodge / football games merge cleanly (08–11 and 13 are tested in decks 12–13).
- Classroom: 「第 15 堂：我的遊戲 ②」 (Pages link + fiddle link).
- Goals: 修好 at least one bug a partner found; 做出 my final game link; 說出 what I decided vs what the AI wrote.

### 14 (選修) 雙人對決 Two-player star grab: optional, not built, not scheduled
- Kept as an extra if a teacher gets a spare class. AI focus ③ 不能弄壞: adding a second player touches almost every
  function, so students list what must keep working and test it. Starter: arena with one player (arrow keys) and a star.
  STEPs: ① second player on `W A S D` ② each scores, first to 5 wins the round ③ best of three → match screen → replay.
  Pair playtest is the main check.

## 5. Threads through all classes

- **Working with AI first**: every class names its AI focus on the roadmap slide and in the recap, before the game
  content. Output form: whole JS (02–09) → find and replace one function (10 on). Own prompts: one in each
  own-version slot from 08, a whole game in 14–15.
- **Prompt fill-in ladder (decided 2026-11-09)**: students learn to write their own four-part prompts because the
  teacher's prompts fade. Blanks (`<Ph>`) grow from STEP to STEP inside a class, and every class's first STEP starts
  at least where the previous class's last guided STEP ended. Blank kinds, easiest first:
  ① 選一個 (a dropdown on the slide, chosen before pressing 📋 複製) → ② 填數字 → ③ 幾個字 with a word bank on the slide (click a word to copy it) →
  ④ a whole part (①–④) with a word bank → ⑤ a whole part without a word bank → ⑥ the whole prompt from the design card.
  The teacher always writes what is not the skill being trained: the context sentence, technical names the AI cannot
  see (HTML ids, CSS classes), the output-form line and the paste-your-code blank. Each blank stays typeable
  (≤ about 12 characters). Answers to fill-ins come from that STEP's 目標 page, so no extra answer page is needed;
  the 檢查 page catches a wrong fill by playing.

  | Class | First STEP | Last guided STEP | Own version |
  |---|---|---|---|
  | 02 | whole prompt written; only the code blank | same | none |
  | 03 | + paste the tested raw URL (`<Ph>` blank) | same | none |
  | 04 | four-part prompt shown, all written; code blank | 1 blank: 選一個 (goals to win) | none (first own prompt is 08) |
  | 05 | raw URL + code | raw URL + 選一個 | menu of ready prompts (URL + 選一個) |
  | 06 | ship URL + code | 選一個 + a number (seconds per wave, points to win) | menu of ready prompts (選一個 + a number) |
  | 07 | 選一個 + a number (rocks, speed) | 選一個 + a number (seconds, speed-up) | menu of ready prompts; the first own prompt is 08 |
  | 08 | 2 blanks: 選一個 + a number (②④) | 5 blanks: ① and ③ whole parts with a word bank, numbers | all four parts blank, filled example + hints |
  | 09 | ② and ④ as short phrases, word bank | ①②③④ blank, word bank | all four blank, hints only (no filled example) |
  | 10 | ①②④ blank; ③ written | ①–④ blank, no word bank | four headings only |
  | 11 | ①–④ blank, word bank | ①–④ blank, no word bank | four headings only |
  | 12–14 | ①–④ blank in every STEP; slide gives only context + technical names + output form | same | same |
  | 14–15 | students write the context sentence too, from their design card; slide shows the four headings and the output-form line | | |
- **Habits** every deck repeats: one change at a time, always paste the latest code, test before ☁️ Save,
  bug-report sentence 「我做了什麼 ＋ 看到什麼 ＋ 我期待什麼」, roll back by version index.
- **Nothing local**: starters are fiddles, images and sounds live in the class-3 GitHub repo, links and design cards
  go into Classroom.
- **Complete game** every time: each starter already has start / win / lose screens and replay.

## 6. Prep

- Classes 02–07: add the Space Shooter source to the repo (02, 03 and 06 starters all come from it); build the
  04 SUPER STRIKER starter with the screens in HTML/CSS; 05 starter = 04 finished; 06 starter = Space Shooter with
  screens; 07 dodge starter (new) with a rescue fiddle per STEP. Sound files and the sample ship GIFs in the example repo (`asset/`).
- Starter fiddles to build, with their source saved in the deck folder (`<deck>/starter/`): 08, 09, 10, 11, 13, 14,
  plus the **blank complete-game starter for 14** (the default path, made in JSFiddle, source in `14-my-game-build/starter/`). Each needs a rescue fiddle per STEP. The optional duel (old 14) needs no starter now.
- Deck 12: fresh real screenshots of GitHub Add file → Create new file, Commit changes, Settings → Pages,
  and the published page (check before class: Pages can take a minute or more to appear).
- Classroom assignments named 「第 N 堂：<title>」; classes 14 and 15 each have one: 「第 14 堂：我的遊戲 ①」, 「第 15 堂：我的遊戲 ②」.

## 7. Next steps

1. ~~Author approves the 02–07 map~~ approved 2026-12-17 (old decks kept, 07 = dodge).
2. ~~05, 06, 07 outlines~~ all approved 2026-12-17 (they assume the new 02–04 decks).
   Write `outline.md` for **05, 06, 07** (new folders) with the `instructional-design` skill, one at a time,
   each approved before its slides are built. (08–13 already have outlines.)
   **The new 02, 03, 04 decks are not built now** (author, 2026-12-17); their cards in §4a stay as the plan.
   Until they exist, 05–07 assume what those cards say students can do; each 05–07 outline lists that assumption.
   **Built 2026-12-17:** decks 05, 06, 07 (slides, starters and rescue fiddles with Playwright tests, NOTES.md).
   Teacher prep left for each is in its NOTES.md (make the fiddles, fill `fiddles.json`, Classroom assignment).
2b. Change `scripts/build-site.mjs` so the home page lists only the new 02–04 decks, with the old ones in a 「舊版」
   list or unlisted; their URLs keep working.
3. After approval: update CLAUDE.md's course table and its "Timing slipped" note; update 08's outline line
   「上一堂學生會的（第 2–7 堂，deck 02–04）」.
4. Remaining 08–17 outlines as before.

## 8. Open questions

- Was "find and replace one function" already taught in classes 02–07? Decided 2026-12-17: no, 02–07 use whole JS,
  so class 10 teaches it new. (Old deck 03 notes mention `shoot()` and `endGame()`; that stays in the notes only.)
- ~~Rebuild 02–04 in place?~~ No (2026-12-17): new folders, old decks unchanged.
- ~~07 remix day or small genre?~~ Small genre: dodge / survival (2026-12-17).
- Home page: old 02–04 decks in a 「舊版」 list, or not listed at all?
- 03 needs GitHub accounts: GitHub's terms require age 13+. Keep whatever the school decided (class account or
  parent's account) and say it in the 03 notes.
- Public Pages links: use nicknames (no real names) in repo and file names? Recommended yes.
- ~~Class 14: two-player star grab?~~ Decided 2026-12-22: class 14 and 15 are the final project; the duel is an optional extra.
- Google Drawings on school Google accounts (class 14 sketch): check it opens and can be shared by link; the emoji text sketch is the fallback.
- ~~Should the home page show the real class range for decks 02–04?~~ Solved by one deck per class.
