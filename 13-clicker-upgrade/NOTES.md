# 13-clicker-upgrade NOTES

## Decisions
- 2026-12-15 Outline approved by the author, including the four changes from COURSE-PLAN.md: clicking and fixed-price
  buying already work in the starter (STEP 1 = workers earn every second, replace `everySecond`); win / lose work from
  the start, so STEP 3 is only balancing; the win / lose screens show a 試玩紀錄 (seconds, coins, workers, tools);
  STEP 2 (`buy`: price × `priceUp`, 「還差 N」) is the hardest STEP and sits in the middle.
- 2026-12-15 Author: page 2 shows no commercial clicker (no Cookie Clicker picture); fiddle links only on page 25.
- 2026-12-15 Author: the 挑戰站 (page 26) publishes the clicker to a **new** repo (so class 12's `index.html` stays),
  using JSFiddle's download button for a one-file HTML instead of asking the AI to merge the panes.
- 2026-12-15 Goal changed from COURSE-PLAN's 1000 to **5000** coins in 180 s (also in COURSE-PLAN.md and deck 12's
  preview page). With 1000, a child clicking 4×/s gets 720 coins by clicking alone, workers barely matter, and no
  single number change moved the win time much. With 5000, workers are the engine and `priceUp` is a clear lever.
- STEP 3 follows deck 11's 「說感覺」 pattern: the AI answers only "which number, to what, why"; the student edits the
  number. The prompt has 6 blanks (2 picks, 4 numbers) copied from the playtest record.
- AI focus: balance with playtest evidence (「我 67 秒就贏了，買了 41 個工人，我希望 150 秒」). Design words: 回饋 + 挑戰.
- Prompt ladder (COURSE-PLAN §5, classes 12–14): STEP 1 and 2 have ①–④ blank, no word bank, hover hints; STEP 3 is
  the evidence prompt; own version has four headings only and a short context (names are in the pasted code).
- The STEP 1 and own-version prompts say 「不要再加一個 setInterval」: a second interval doubles income and the countdown.

- 2026-12-15 Author: draw the workers (and tools) on a production line; a bought unit walks in from the side and starts
  working. Built in the teacher-written part (`drawLine` from `updateScreen`, `wakeUp` from `showPlus`), so the
  functions students replace stay the same. Workers only work (and lose their 💤) when `showPlus` is called for income,
  which makes the starter's hook visible (workers asleep) and STEP 1's result visible (workers working).
  The game is now about 490 px tall: in a small JSFiddle result pane students may need to scroll.
- 2026-12-15 Author (reference: a top-down pixel-art factory picture): the production line became a pixel-art scene.
  Workers walk in from the left and dig with a pickaxe, while stamping presses ride in on the lower belt. Ore rides
  into a furnace and coins ride into a chest. All the art is original, drawn as character grids in `scripts/make-sprites.mjs` and stored in the
  CSS pane as base64 PNGs (about 4 KB). JS change: one line in `drawLine` (`u.dataset.icon`), same line count.
  If a student changes `theme.worker` / `theme.tool` (page 21), the belts show their emoji instead of the pixel art.
  The game is now about 530 px tall.

## Files
- `starter/parts/` page.html (HTML+CSS), js-base.js, every-0/1.js, buy-0/2.js.
  `npm run starter -w 13-clicker-upgrade` builds `clicker-0.html`, `rescue-1/2/3.html`.
- `npm run shots -w 13-clicker-upgrade` plays every version (setInterval is switched off and `everySecond()` is called
  by the script), checks 20 things, measures win times and captures `public/img/real-*.png`. All pass 2026-12-15.
- `public/img/jsf-download.png`: real JSFiddle toolbar with the 下载 Fiddle tooltip (Chrome, 2026-12-15). zh-ok
- JS pane line numbers used on slides (starter): number table 6–11, `everySecond` 37–42, `setInterval` 186.

## Measured win times (`npm run shots`; bot clicks c times a second, buys what pays back fastest, saves near the end)
| Number table | 3 clicks/s | 4 clicks/s | 5 clicks/s |
|---|---|---|---|
| starter / rescue 2 (priceUp 1.1) | 69 s | 67 s (41 workers) | 66 s |
| rescue 3 (priceUp 2) | 159 s | 144 s (6 workers) | 131 s |
| priceUp 1.5 | 120 s | 110 s | 103 s |
| workerEarn 1 | 148 s | 124 s | 108 s |
| workerEarn 2 | 111 s | 100 s | 91 s |
| workerPrice 50 | 119 s | 109 s | 99 s |
| goal 10000 | 88 s | 84 s | 81 s |

Real children click unevenly and buy less cleverly, so expect longer times than the bot; the table is for comparing.

## Fiddles (made 2026-12-15 by Claude in Chrome, not signed in; same as decks 10–12, anonymous fiddles may expire)
| Key | Fiddle | Source |
|---|---|---|
| starter | jsfiddle.net/agye46od/2 | starter/clicker-0.html |
| rescue1 | jsfiddle.net/6hqe58bd/2 | starter/rescue-1.html |
| rescue2 | jsfiddle.net/t9uh2kmn/2 | starter/rescue-2.html |
| rescue3 | jsfiddle.net/t2remh98/2 | starter/rescue-3.html |

Version 0: no production line. Version 1: emoji belts. Version 2 (2026-12-15): pixel-art factory (grass, conveyor belts, furnace, chest, pixel workers and stamping presses; sprites are base64 PNGs in the CSS pane, made by `npm run sprites`). The address without a version still opens version 0, so keep the `/2`.
Checked after saving: reopened version 2 equals the repo files (JSFiddle stores CRLF line endings; line numbers unchanged);
the starter runs in the result pane (start screen, timer counts down).

## Facts to verify
| Fact | Status |
|---|---|
| JSFiddle UI is shown in Simplified Chinese (运行, 保存, 下载 Fiddle) zh-ok | seen 2026-12-15 (Chrome, not signed in) |
| The download button appears only after the fiddle is saved; tooltip 下载 Fiddle zh-ok | seen 2026-12-15 |
| What the download gives: file name, one complete HTML with CSS and JS inline, plays from Pages | **check before class** (not clicked: it saves a file) |
| GitHub: ＋ → New repository; empty repo page has 「uploading an existing file」; ✏️ Edit lets you rename to index.html | **check before class** (not signed in to GitHub in that Chrome) |
| School laptops allow downloads and show the Downloads folder in the upload dialog | **check before class** |
| Free ChatGPT / Gemini answer the STEP 3 prompt with only the number and reason | **check before class** |
| Clicking a trackpad for 3 minutes does not select text or zoom (user-select none, dblclick prevented) | Playwright only |

## Prep checklist
- [ ] Classroom assignment 「第 13 堂：點點工廠」 with the optional design-card box
- [ ] Try the STEP 1, STEP 2 and STEP 3 prompts once in ChatGPT or Gemini
- [ ] Try page 26 once on a school laptop (download, new repo, upload, rename, Pages)
- [ ] Recreate the anonymous fiddles under the teacher's account before they expire

## Glossary
計時器 Timer（每秒做一次，`setInterval`）· 數字表 (number table at the top of the JS) · 試玩紀錄 (playtest record on
the end screens) · 證據 (evidence: the numbers from a playtest) · 越買越貴 (`priceUp`).
