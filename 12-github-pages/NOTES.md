# 12-github-pages NOTES

## Decisions
- 2026-12-08 Outline approved by the author. Deck 12 follows COURSE-PLAN.md class 12 (publish one game from classes 08–11
  with GitHub Pages). An earlier draft (build an MVP game from scratch) was dropped by the author the same day.
- 2026-12-08 Added by the author: students play on their **iPad**. iPads cannot run JSFiddle well, which is why class uses
  laptops; the deck turns that into the hook (page 2: open the old fiddle on the iPad) and the 「JSFiddle 遊戲 vs HTML 遊戲」
  page (廚房 vs 便當). Pages links reach the iPad through Classroom.
- 2026-12-08 Teacher's answers: every student has their own iPad, signed in to the school Google account with Classroom;
  file name is **`index.html`** (not COURSE-PLAN's `<game>.html`), so **Visit site** opens the game and nobody types a URL;
  no student uses a real name as GitHub username.
- Page 6 design card: `<Ph>` blanks inside a PromptBox titled 「📝 我的遊戲設計卡」 that is **not** sent to the AI;
  📋 copies it for Classroom's optional design-card box (page 22). First use of `<Ph>` outside an AI prompt (author asked for it).
- AI focus: change the shape of code (three panes → one HTML file), game must not change. STEP 1 prompt: ① pick,
  ② two picks (style / script tag), ③ ④ text, plus three paste boxes (HTML, CSS, JS). STEP 3 prompt: four blanks, no word bank.
- Re-publish routine (page 20): fix in JSFiddle → Save → page 8 again with the latest three panes → GitHub index.html → ✏️ →
  Ctrl+A → Ctrl+V → Commit. Class 17 reuses it.
- Page numbers: the answer page (slide 22) is hostOnly, so slides 23–25 show as student pages 22–24 (`slide-bottom.vue`).
  Slide text and notes use the numbers students see (救援站 = 第 24 頁, 交作業 = 第 22 頁).

## Components (deck-local copies)
- `Ph.vue`: `code` now also takes `"html"` / `"css"` (green when it looks like an HTML tag / a CSS rule). Copied from deck 11.
- `CopyFile.vue` (new): 📋 copies a whole file from `public/rescue/<name>.html` and 🎮 opens it. Used on the rescue page.
- `GhNew.vue` (new): mockup of Add file ▾ → Create new file, the new-file editor, the Commit changes window, the file list.
- `GcSubmit.vue`: from deck 03, now with whole links, several links, and step 4 「先不要繳交」.
- `PromptBox`, `Step`, `Fiddle`, `Bank`, `slide-bottom.vue`, `setup/preparser.ts`, `fill-store.js`, `styles/index.css`: copied from deck 11.

## Files
- `starter/memory.html`, `quiz.html`, `maze.html`, `jump.html` = copies of classes 08–11 `starter/rescue-3.html`
  (the finished games, already one HTML file each). Same files in `public/rescue/` for 救援 🅱️ (copy and paste into GitHub).
- `fiddles.json`: finished-version fiddles of classes 08–11 for 救援 🅰️. `memory` = `jsfiddle.net/r1j78dhc` (created 2026-12-08 by Claude in Chrome from `08-memory-match/starter/rescue-3.html`, saved while not signed in, so it is not in the teacher's JSFiddle account; tested: start screen, card flips).
- `npm run shots -w 12-github-pages` → `public/img/ipad-game-*.png` (the four games at iPad size, after ▶ 開始) and
  `public/img/ipad-fiddle.png` (jsfiddle.net/ywmqn0h1 at iPad size). Playwright device 「iPad (gen 7)」: **not** a real iPad,
  so the slides label them 示意圖.
- `public/img/game-*.png`: real screenshots copied from decks 08–11. `fiddle-original.png` from deck 03 (unused so far).
- `public/img/gh-*.png`: real screenshots from GitHub Docs (example repo octo-repo), downloaded 2026-12-08:
  | file | docs page |
  |---|---|
  | gh-settings-tab.png | pages/…/configuring-a-publishing-source-for-your-github-pages-site |
  | gh-pages-branch.png, gh-pages-folder.png | same page |
  | gh-add-file.png | repositories/…/creating-new-files |
  | gh-edit-button.png | repositories/…/editing-files |
  | gh-visit-site.png | pages/…/changing-the-visibility-of-your-github-pages-site |
  GitHub Docs content is CC BY 4.0. The docs commit-dialog image shows "new branch" selected, so it was **not** used;
  page 10 uses the `GhNew` mockup instead.

## Glossary (new terms this deck)
| 中文 | English | Plain meaning on the slide |
|---|---|---|
| 廚房 | JSFiddle | 三格材料分開放，做遊戲、看得到程式的地方 |
| 便當 | one HTML file | 全部裝在一個檔案，打開就能玩 |
| 換程式的形狀 | restructure code | 三格 → 一個檔案，遊戲不能變 |
| GitHub Pages | GitHub Pages | GitHub 幫你把倉庫變成網站 |
| 首頁 | index.html | 打開網址先看到的檔案，網址不用寫它 |
| Commit | Commit changes | 存進倉庫（像 ☁️ Save） |
| 公開 | public | 全世界有網址的人都看得到 |

## Facts to verify before class
| Fact | Status |
|---|---|
| Pages for a project repo: Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch `main` / `/ (root)` → Save | from GitHub Docs 2026-12-08; check the live screen |
| Site URL `https://<user>.github.io/space_shooter/`, `index.html` is the home page; with no index.html Pages shows README | GitHub behaviour, check with the teacher's own repo |
| First Pages deploy takes 1–2 min (can be longer); later commits about 1 min | check before class, note the real time in page 13–15 notes |
| Free accounts: Pages only for **public** repos (class 3 repos are Public) | GitHub Docs; check |
| Add file ▾ → Create new file; editor has a file-name box and a green "Commit changes..." button; the dialog has "Commit directly to the main branch" and a green "Commit changes" | from memory of current GitHub UI, **check before class** (page 9–10 mockups) |
| File page has a pencil ✏️ "Edit this file" button | GitHub Docs image 2026-12-08 |
| JSFiddle on an iPad: editor fills the screen, result small | Playwright iPad emulation 2026-12-08; **take a real iPad photo** |
| Classroom app on iPad shows attached links of a not-yet-turned-in assignment and opens them in Safari/Chrome | **check before class** |
| The four one-file games run from a Pages URL and on iPad Safari with touch (buttons, hold ◀ ▶ ⤴ on the platformer) | Playwright iPad emulation: start screens OK 2026-12-08; **check on a real iPad** |
| ChatGPT / Gemini free: merge three panes into one complete file without changing the game; long answers may be cut | not tested (CLAUDE.md: not required) |

## Prep checklist
- [ ] Classroom assignment 「第 12 堂：發布我的遊戲」 (two links + optional design card)
- [ ] Teacher runs the whole flow once on their own repo: merge → index.html → Pages → Visit site → iPad
- [ ] Real iPad photos to replace `ipad-fiddle.png` and `ipad-game-jump.png` (pages 1, 2, 17)
- [x] (2026-12-08, `r1j78dhc`) Create the class-08 finished fiddle (`08-memory-match/starter/rescue-3.html`) and fill `fiddles.json` → `memory`
- [ ] Recreate the anonymous rescue fiddles (180-day expiry) under the teacher's account (see decks 09–11 NOTES)
- [ ] Students charge their iPads

## Sources
- GitHub Docs: Configuring a publishing source for your GitHub Pages site; Creating new files; Editing files;
  Changing the visibility of your GitHub Pages site (screenshots, 2026-12-08).
- COURSE-PLAN.md §2 and §4 (class 12 card).
