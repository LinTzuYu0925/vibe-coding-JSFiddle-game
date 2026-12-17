# 06-shooter-challenge NOTES

## Decisions
- 2026-12-17 Outline approved by the author. The deck assumes students took the **new** decks 02–05 (COURSE-PLAN §4a);
  the new 02–04 are not built yet, the old decks 02–04 stay unchanged.
- The Space Shooter source is now in the repo: `starter/space-shooter-original.html` = `jsfiddle.net/pt7hyo8a/2`, fetched
  2026-12-17 from the public result page (`fiddle.jshell.net/pt7hyo8a/2/show/light/`). JS 455 lines.
  Old deck 02 cites Restart at lines 378–393; in `pt7hyo8a/2` the Restart listener is JS line 433 (version 2 is longer,
  or deck 02 was made from another version). Old decks are not edited.
- The original game already has lives, the canvas GAME OVER and the Restart button, so STEP 3's lose part is a
  選一個 (red lose screen or keep the canvas GAME OVER). Note: an enemy that flies past the bottom also costs a life.
- Starter HTML has no number in it (no 「20 分」): the student picks the number in the STEP 3 prompt, so the HTML never disagrees.
- STEP 2 「再玩一次」 is the original **Restart Game** button (the screen buttons are wired only in STEP 3).
- Testing tricks: STEP 2 may first use 3 s and change it back on 「調一調」 (slide 17); STEP 3 fills 20 in the prompt and
  then uses Ctrl+F `= 20` → 3 → back to 20 (same as deck 05). Searching just `20` would also find `520`.
- Own version (changed from the outline): 「爆炸聲」 became 「打中有聲音」 (the sound pack has no explosion; students use
  a class-05 sound such as `kick-1.wav`); 「敵人換成我的圖」 became 「換外星人」 (pick an emoji and a size), because students
  have no second picture in their repo. One page with a `<Choose>` button row: the pressed card's PromptBox is shown.
- `PromptBox.vue` / `Ph.vue` in this deck: saved answers are keyed by box title too, so four boxes on one page don't share
  answers. `Choose.vue` is new (also in deck 07).

## Starter and rescue fiddles
Built by `npm run starter -w 06-shooter-challenge` from the original; tested by `npm run shots -w 06-shooter-challenge`
(~70 checks: start screen, nothing moves before 開始 (rescues) / enemies already fly (starter), ship picture, waves every
10 s, faster enemies, 20 points → win, crash → lose, replay resets score / lives / wave / speed). The test also takes the
real screenshots in `public/img/real-*.png`; the ship URL is answered from `scripts/example-ship.gif`.

| File | What works | JS lines |
|---|---|---|
| `starter/space-shooter-0.html` | original game + start (blue) / win (orange) / lose (red) screens and 「第 1 波」 in the HTML. 開始 only hides the start screen (the game already runs behind it); Space no longer scrolls the page or presses a focused button | 466 |
| `starter/rescue-1.html` | + `gameStarted`: nothing moves before 開始; ship = the teacher's example GIF | 468 |
| `starter/rescue-2.html` | + `wave`, `enemySpeed`; every 10 000 ms next wave, +0.5 speed; Restart → wave 1, speed 2 | 487 |
| `starter/rescue-3.html` | + `winScore = 20` → win screen; lose screen instead of the canvas text; `restartGame()` for Restart and both 「再玩一次」 | 499 |

Starter JS line numbers used in notes: `spaceshipImage.src` 37, `function createEnemy` 161, enemy timer `setInterval` 177–183
(every 3000 ms), Restart listener 436, start button listener 461.

## Prep checklist
- [ ] Make 4 fiddles (starter, rescue 1–3): for each file paste what is between `<style>` and `</style>` into CSS,
      the `<div class="game-container">` block into HTML, what is between `<script>` and `</script>` into JavaScript; Run; Save.
      Put the four addresses into `fiddles.json` (the only place).
- [ ] Open rescue 1: the ship should be 「程式忍者AI像素畫.gif」 from `github.com/LinTzuYu0925/space_shooter`.
- [ ] Google Classroom assignment 「第 6 堂：太空射擊完整版」.
- [ ] On a school laptop: log in to GitHub → own repo → GIF → right-click → 複製圖片網址 (Chrome) / 複製影像連結 (Edge).
- [ ] Ask ChatGPT or Gemini the STEP 2 prompt once with the rescue-1 JS: is the answer complete? Does it speed up per wave
      (not per frame)?

## Facts to verify
| Fact | Status |
|---|---|
| GitHub image page: right-click on the picture → copy image address gives `…/blob/main/<file>?raw=true` | from deck 03 (screenshot `gh-file-image.png`), check before class |
| Repo screenshot `gh-repo-files.png` is the example repo as it was in class 3 (before the sound pack) | real, old; students' lists are longer |
| `pt7hyo8a/2` is the version students used in classes 2–3 | assumed from CLAUDE.md; ask the author |
| JSFiddle line numbers: starter JS line 1 is `const canvas` | true if pasted from `starter/space-shooter-0.html` as described |

## Glossary
- 一波 (wave), 第 N 波, 計時器（每幾秒做一次）, 毫秒（1000 毫秒 = 1 秒）, 調一調（用手改一個數字再玩）
- 太難／剛剛好／太簡單 (first taste of balance; the word 平衡 comes in class 13)

## Sources
- Space Shooter: `jsfiddle.net/pt7hyo8a/2` (public), saved as `starter/space-shooter-original.html`.
- GitHub screenshots: deck 03 (`gh-file-image.png`, `gh-repo.png` → cropped to `gh-repo-files.png`).
- JSFiddle screenshot `fiddle-original.png`: deck 02/05.
