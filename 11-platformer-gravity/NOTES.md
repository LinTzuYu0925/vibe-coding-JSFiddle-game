# 11-platformer-gravity NOTES

## Decisions
- 2026-12-01 Outline approved by the author, including the three changes from COURSE-PLAN.md (coins already work in the
  starter; STEP 2 = solid platforms + holes cost a heart; level 2 and the enemy's walking are in the starter, STEP 3 only
  changes `checkThings`) and page 13 (the AI answers only "which number, to what, why"; students edit the number themselves,
  which does not count as a code fragment).
- Class 11 genre: side-view platformer. AI focus: describe a feeling (「跳太低」「掉太快」). Design word in focus: 挑戰.
- Students replace only `updatePlayer` (STEP 1–2) and `checkThings` (STEP 3). Feel numbers `gravity`, `jumpPower`, `speed`
  are at the top of the JS (lines 6–8). `jumpPower` starts at 7 on purpose: after STEP 1 the flag can't be reached.
- Lose = 60 s per level from the start (`timeLimit`), hearts (`loseLife()`) from STEP 2, so every STEP ends in a complete game.
- The game loop runs on a fixed 60 steps per second (`tick`), so jump height is the same on slow and fast laptops.
- Platforms are one-way (land from above, pass through from below): the simplest rule for the AI to write.
- On-screen hold buttons ◀ ▶ ⤴ (pointer events) because the JSFiddle result frame only gets keys after a click.
- Page 20 (bug sentence for a moving game) has its answer (C) said in class, no hostOnly answer page.
- 挑戰站 (pages 31–37, 0 min): A 二段跳 (updatePlayer only, new variables kept in `player`), B 會動的平台, C 尖刺＋踩敵人.
  Unlike deck 10 there are **no teacher example programs** for the challenges yet; the pictures are mockups.
- Prompt ladder used: STEP 1 four blanks with word bank → feeling prompt 2 picks + code → STEP 2 four blanks, smaller bank →
  bug prompt 3 blanks → STEP 3 four blanks, no bank (hover hints) → own prompt, four headings only.

## Files
- `starter/parts/` page.html (HTML+CSS), js-base.js, update-0/1/2.js, check-0/3.js.
  `npm run starter -w 11-platformer-gravity` builds `platform-0.html`, `rescue-1/2/3.html`, `lowjump.html`.
- `npm run shots -w 11-platformer-gravity` plays every version (a search drives the game's own functions) and captures
  `public/img/real-*.png`; 38 checks, all pass (2026-12-01).
- JS pane line numbers used on slides (starter): feel numbers 6–8, `gameLoop` 124–132, gravity lines 142–144;
  rescue 2 `updatePlayer` collision lines 155–160.

## Measured with the test script (gravity 0.6 unless stated)
| jumpPower | jump height | STEP 1 flag | both levels (rescue 3) |
|---|---|---|---|
| 7 (starter) | 37 px | no | — |
| 8 (跳太低版) | 49 px | no | no (can't get onto platforms) |
| 10 | 78 px | no | — |
| 11 | 95 px | yes | yes |
| 12 / 13 / 15 / 16 / 18 | 114 / 134 / — / 205 / — px | yes | yes |
Also finishable: jumpPower 13 with gravity 0.4 and 0.8. gravity 0.2 + jumpPower 7 also reaches the STEP 1 flag.

## Fiddles (made 2026-12-01 in the author's Chrome, not logged in; JSFiddle showed a 180-day expiry for anonymous fiddles)
| key | URL |
|---|---|
| starter | jsfiddle.net/0mfohtbj |
| rescue1 | jsfiddle.net/m1dLjvx4 |
| rescue2 | jsfiddle.net/9jhp2snd |
| rescue3 (= full game, slide 2) | jsfiddle.net/ywmqn0h1 |
| lowjump (slide 2) | jsfiddle.net/45wvkzo9 |
Each fiddle's JS was checked to equal the local file; rescue 3 was run in JSFiddle (start screen, timer running).

## Glossary (new terms this deck)
| 中文 | English | Plain meaning on the slide |
|---|---|---|
| 遊戲迴圈 | Game loop | 遊戲一秒畫 60 次：移動 → 檢查 → 畫出來 |
| 重力 | Gravity | 每一刻往下拉一點，越掉越快 |
| 速度 vy | velocity | 往下的速度（負的＝往上） |
| 碰撞 | Collision | 站上平台：往下掉＋腳碰到上面＋左右在裡面 |
| 手感數字 | feel numbers | 改了，規則沒變，感覺變了 |

## Prep checklist
- [x] Starter, rescue 1–3 and 跳太低版 built, tested, fiddles created, `fiddles.json` filled
- [ ] Recreate the fiddles under the teacher's account before they expire (anonymous = 180 days)
- [ ] Try the STEP 1 prompt and the feeling prompt (page 13) on free ChatGPT/Gemini
- [ ] Try one 挑戰站 prompt; consider building teacher examples like deck 10
- [ ] School laptops: hold buttons with a touchpad; 🪙 and 🏁 emoji render (Windows 10 may lack 🪙)
- [ ] Classroom assignment 「第 11 堂：跳跳平台」 with optional design-card box

## Facts to verify
| Fact | Status |
|---|---|
| Arrow keys / Space reach the JSFiddle result only after clicking inside it | check before class (on-screen buttons are the fallback) |
| Holding an on-screen button works with a laptop touchpad (pointer events) | check before class |
| Free AI returns only the one function asked for and leaves the feel numbers alone | check before class |
| Free AI answers the feeling prompt with one number, no code | check before class |
| Jump heights and level finishability | verified by `npm run shots` |
