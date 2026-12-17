# 07-dodge-survival NOTES

## Decisions
- 2026-12-17 Outline approved by the author. The deck assumes students took the **new** decks 02–06 (COURSE-PLAN §4a).
- The dodge game is new, written for this class (`scripts/make-starter.mjs`): canvas 480 × 560, player 🙂 (⬅️ ➡️),
  rocks 🪨, ids `hearts`, `timer`, `startScreen`, `startButton`, `winScreen`, `loseScreen`, class `againButton`.
  The HTML has no number of seconds in it (「撐到時間變成 0 就贏」), so a student's own number never disagrees with it.
- STEP 2's 選一個 (rock goes back to the top / 1 s of safety) and STEP 3's (same speed / faster every 10 s) have **no single
  right answer**: both are valid designs, so both turn green (changed from the outline, which had answers).
  STEP 1's speed keeps an answer (中) so the first game is playable.
- Slide 7 uses a new `Dice.vue` (class dice game on the slide) instead of a real dice.
- Slide 15 demo does not depend on a live AI: the teacher pastes the JS of `starter/broken.html` (rescue 1 without
  `updatePlayer();` in the game loop: the player cannot move), saves, and rolls back.
- URL bars on slides 15–16 are mockups (示意圖) with the example game index `k3x9ab2q`.
- Own version: 4 cards with one `<Choose>` page (my ship picture, hit sound, ⭐ extra heart, big rock), 2 blanks each.
- Recap slides 25–26 close classes 02–07 (complete game, six 「遊戲怎麼想」 ideas, six AI habits).

## Starter and rescue fiddles
Built by `npm run starter -w 07-dodge-survival`; tested by `npm run shots -w 07-dodge-survival` (~60 checks: nothing moves
before 開始, rocks fall from random places and come back, one hit = one heart, 0 hearts → lose and rocks stop, countdown,
time 0 → win, 再玩一次 resets hearts / time / rocks / player; the broken demo really cannot move). The test also takes
`public/img/real-*.png` and deck 06's `dodge-preview.png`.

| File | What works | JS lines |
|---|---|---|
| `starter/dodge-0.html` | start screen (開始 works), player moves, 3 rocks in a row that do not fall, ❤️ 3 / ⏱ 30 that do not change, hidden win / lose screens | 129 |
| `starter/rescue-1.html` | + rocks fall from random places, speed 4 (中), back to the top at the bottom | 158 |
| `starter/rescue-2.html` | + hit → −1 heart, rock back to the top; 0 → lose screen, rocks stop | 191 |
| `starter/rescue-3.html` | + 30 s countdown → win screen; `startGame()` for 開始 and both 「再玩一次」 | 235 |
| `starter/broken.html` | teacher demo only: rescue 1 without `updatePlayer();` (JS line 132 in rescue 1) | 157 |

Starter JS line numbers used in notes: `let rocks` 23–27.
Timer note: the countdown `setInterval` keeps its own rhythm, so the first second after 再玩一次 can be a little short.

## Prep checklist
- [ ] Make 5 fiddles (starter, rescue 1–3, broken): for each file paste what is between `<style>` and `</style>` into CSS,
      the `<div class="game-container">` block into HTML, what is between `<script>` and `</script>` into JavaScript; Run; Save.
      Put the addresses into `fiddles.json` (the only place). `broken` is not shown to students.
- [ ] For slide 15: Fork the starter, paste rescue 1's JS, Save (= "STEP 1 done", e.g. version 1). Keep it open.
- [ ] **Test on JSFiddle**: open an older version number of a fiddle you own, change nothing, press Save. Which version
      number does it get? Does JSFiddle ask anything? Write the result here and adjust slides 15–17 if needed.
- [ ] Google Classroom assignment 「第 7 堂：躲避大作戰」.
- [ ] Ask ChatGPT or Gemini the STEP 2 prompt once with the rescue-1 JS: does one hit cost exactly one heart?

## Facts to verify
| Fact | Status |
|---|---|
| Changing the last number of `jsfiddle.net/<game index>/<version index>` opens that saved version | course routine (CLAUDE.md); check before class |
| Saving while an old version is open stores a new, higher version index | **not verified**: test (prep checklist) |
| JSFiddle asks 「確定要離開嗎？」 when leaving with unsaved changes | browser `beforeunload`; check before class |
| 🪨 (U+1FAA8) shows on the school laptops (Windows 10 may show a box) | rendered fine on Windows 11 here; check before class. If it shows a box, ask the AI to draw a grey circle instead |

## Glossary
- 隨機 Random（每次都不一樣，像擲骰子）, 撐住／做到 (two kinds of winning), 退回上一個版本（版本編號改小 1）, 換個說法
- AI 工具箱: 四格 Prompt、貼最新的程式、要完整的、一次只改一件事、玩過才 Save、回報句或退回版本

## Sources
- New game: `scripts/make-starter.mjs` (written for this course).
- Screenshots of the other games: deck 06 `real-play.png` (→ `shooter-play.png`), deck 05 `real-play.png` (→ `soccer-play.png`),
  deck 08 `real-playing.png` (→ `memory-playing.png`); JSFiddle `fiddle-original.png` from deck 02/05.
