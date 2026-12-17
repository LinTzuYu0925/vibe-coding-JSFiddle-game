# 05-game-sounds NOTES

## Decisions
- 2026-12-17 Outline approved by the author. The deck assumes students took the **new** decks 02–04 (COURSE-PLAN §4a),
  which are not built yet; the old decks 02–04 stay unchanged.
- 2026-12-17 Changed from COURSE-PLAN's first 05 card: sounds are uploaded one STEP at a time (not all at the start),
  and the time-up sound became separate **win** and **lose** sounds (ties back to the complete-game stages).
- 2026-12-17 The sound pack is **original**, made by `scripts/make-sounds.mjs` (no mixkit, so no licence question).
  Ten 22 kHz mono WAV files, each under 1 MB (music 12–15 s loops). Nobody has listened to them yet: play them once
  (slide 2, slide 8, `npm run dev`) and replace any that sound bad.
- Own version is one prompt with a 選一個 for the moment (GOAL!!! / SAVED! / BLOCKED!) + the URL, not four separate
  prompts (fits one page; every option has the same shape).
- Testing trick uses the class-02 skill "change one number by hand": `const goal = 5` → 1, then back.
- 「回饋」 is not named; the four design words start in class 08. This class says 「遊戲用聲音回答你」.
- The bug-report sentence is introduced here (slide 20) with a reusable PromptBox.

## Starter and rescue fiddles
Built by `npm run starter -w 05-game-sounds` from the original SUPER STRIKER
(`04-game-experience-design/index-jsfiddle-d0svjbn1-0.html`), tested by `npm run shots -w 05-game-sounds`
(67 checks: start screen, no sound before 開始, music on 開始 / 再玩一次, music stops at the end, win / lose sound once,
one kick sound per real kick, none while the ball flies). The test serves the sound URLs from `sound-pack/`.

| File | What works |
|---|---|
| `starter/super-striker-0.html` | class 04 finished: 開始 screen, 60 s, ≥ 5 goals → win screen, else lose screen, 再玩一次; no sound |
| `starter/rescue-1.html` | + background music `bgm-1.wav` (starts on 開始 / 再玩一次, loops, volume 0.4, stops at the end) |
| `starter/rescue-2.html` | + `win-1.wav` / `lose-1.wav` in `showWinScreen` / `showLoseScreen` |
| `starter/rescue-3.html` | + `kick-1.wav` in `shoot()` after the early return (finished game) |

Starter changes compared with the original game (what new deck 04 will have built): `startGame` instead of `resetGame`;
three HTML screens (`#startScreen`, `#winScreen`, `#loseScreen`, buttons `#startButton` and `.againButton`);
`const goal = 5`; `endGame` chooses the win or lose screen (its first line `if (gameEnded) return;` is shown on slide 16,
JS lines 669–681); the canvas FULL TIME overlay is gone. **When new deck 04 is built, its finished state must match this
starter** (or regenerate this one from deck 04's rescue).

The JavaScript is about 810 lines / 16 700 characters, far longer than the class 08 starter (46 lines). Asking a free AI
for the complete JS may come back cut short. Mitigations on the slides: 「完整」 in every prompt, a row in the symptom table,
rescue fiddles. Check before class (slide 1 notes, item 5).

## Prep checklist
- [ ] Listen to the 10 sounds; replace any that sound bad (edit `scripts/make-sounds.mjs`, run `npm run sounds -w 05-game-sounds`).
- [ ] Upload the sound pack to the example repo folder `sounds/`: the files are already copied into the local clone
      `asset/sounds/` (not committed). Commit and push from `asset/`, or upload the folder on github.com.
      Check `https://github.com/LinTzuYu0925/space_shooter/tree/main/sounds` shows 10 files, and that
      `https://github.com/LinTzuYu0925/space_shooter/raw/refs/heads/main/sounds/bgm-1.wav` plays in a new tab.
- [ ] Make 4 fiddles (starter, rescue 1–3): for each file paste what is between `<style>` and `</style>` into CSS,
      the `<div id="game">` block into HTML, what is between `<script>` and `</script>` into JavaScript; Run; Save.
      Put the four addresses into `fiddles.json` (the only place).
- [ ] Google Classroom assignment 「第 5 堂：讓遊戲發出聲音」.
- [ ] On a school laptop: download a WAV from GitHub (does Chrome ask where to save? does a second download ask
      「下載多個檔案」?), upload it through "choose your files" → 下載, open its /raw/ URL in a new tab (does it play?).
- [ ] Ask ChatGPT and Gemini the STEP 1 prompt with the starter JS once: does the answer come back complete?
- [ ] Classroom speakers: 12 laptops playing music at once is loud; ask for low volume or earphones.

## Facts to verify
| Fact | Status |
|---|---|
| GitHub file page for a WAV has Raw / copy / ⬇ download buttons and a View raw link (no player) | screenshot from deck 03 (`gh-file-audio.png`), check before class |
| `github.com/<user>/<repo>/raw/refs/heads/main/<file>.wav` redirects to the file (200, `audio/wav`) and plays in Chrome | verified in deck 03 for the example WAV; recheck with `sounds/` |
| Chrome / Edge block `audio.play()` until the page has had a click or key press | browser autoplay policy; the 開始 button is the click |
| Windows file dialog shows 下載 (Downloads) in the left pane | mockup (`FileDialog.vue`); check the school's Windows version |
| JSFiddle line numbers: `function endGame` is JS line 669 in the starter fiddle | true if the JS pane is pasted starting with `const canvas` on line 1 |

## Glossary (new or reused wording)
- 回報句：我做了什麼 ＋ 看到（聽到）什麼 ＋ 我期待什麼
- 聲音包 (the teacher's sound pack), 聲音網址 (raw URL of a sound), 下載資料夾 (Downloads)
- 只響一次 (play once), 從頭播 (`currentTime = 0`), 一直重複 (`loop`)

## Sources
- Original game: `04-game-experience-design/index-jsfiddle-d0svjbn1-0.html` (SUPER STRIKER, `jsfiddle.net/d0svjbn1`).
- Sound pages and View raw: deck 03 slides 「準備聲音檔」「複製聲音網址」 and their notes.
