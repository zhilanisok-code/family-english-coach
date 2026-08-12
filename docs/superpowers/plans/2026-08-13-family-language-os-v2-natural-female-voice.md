# V2 Natural Female Voice Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the published V2 week-one audio with the approved neutral American female voice at natural speed, keep each episode naturally paced at about 8–10 minutes, and preserve V1 unchanged.

**Architecture:** `v2/content/week-01.mjs` remains the single source for voice, pacing, metadata, and audio filenames. The renderer creates versioned MP3 files and the ordered UTF-8 K9 ZIP; GitHub Pages hosts those assets. The independent Sites wrapper stays lightweight and points to the GitHub-hosted versioned audio URLs.

**Tech Stack:** Static ES modules, Node.js test runner, macOS offline `say`, FFmpeg, Python `zipfile`, GitHub Pages, independent Codex Sites/Vinext app.

## Global Constraints

- English voice is macOS `Samantha`, rate `120`, with no FFmpeg `atempo` whole-track slowdown.
- Chinese bridge voice remains `Tingting`, rate `165`.
- The 15-minute value is a household listening window, not a required audio duration; each episode must be complete, natural, and between 8:00 and 10:00 after rendering.
- The first three episodes retain `gentle`, `steady`, and `stretch` calibration levels through scaffolding, sentence length, vocabulary, clue complexity, and meaningful pauses—not through slower speech.
- Audio starts only after the child presses play; natural audio end is the only automatic completion event.
- GitHub Pages V2 changes stay under `v2/`; V1 files and the old `sites-app` remain byte-for-byte unchanged.
- `sites-app-v2` remains an independent lightweight site and must not bundle the MP3 files or K9 ZIP.
- Do not add third-party TTS, tracking, recording, child-data uploads, dependencies, or unrelated refactors.
- New audio filenames must be versioned with `-natural-female-v2` before `.mp3` so browsers and CDNs do not reuse the old audio under the same URL.
- Current rollback baselines are GitHub commit `d3cb29edfa3fcd9c3430eee6e1fc0dc4c5b5023f` and Sites commit `d6568cda60e64ecbe6cb0b447b41619ccced4193`.

---

### Task 1: Protect the natural-voice rendering contract

**Files:**
- Modify: `tests/v2-content.test.mjs`
- Create: `tests/v2-audio-rendering.test.mjs`
- Modify: `v2/content/week-01.mjs`
- Modify: `v2/scripts/render-audio.mjs`
- Modify: `v2/scripts/verify-audio.mjs`

**Interfaces:**
- Consumes: `episodes: Episode[]` from `v2/content/week-01.mjs`.
- Produces: every English segment has `{ voice: "Samantha", rate: 120 }`; no episode has `audioTempo`; each `audioSrc` ends in `-natural-female-v2.mp3`; renderer emits mono 24 kHz MP3 without whole-track speed filtering; renderer and verifier accept only 480–600 seconds.

- [ ] **Step 1: Write failing content-contract tests**

Replace the old increasing-rate test with assertions over all episodes:

```js
test("uses the approved natural female voice without episode-wide slowdown", async () => {
  const { episodes } = await import(contentModuleUrl);

  for (const episode of episodes) {
    const english = episode.segments.filter((segment) => segment.lang === "en");
    assert.deepEqual([...new Set(english.map((segment) => segment.voice))], ["Samantha"]);
    assert.deepEqual([...new Set(english.map((segment) => segment.rate))], [120]);
    assert.equal("audioTempo" in episode, false);
    assert.match(episode.audioSrc, /-natural-female-v2\.mp3$/);
    assert.equal(episode.durationLabel, "约8–10分钟");
  }
});
```

Keep the seven-episode, original-content, bilingual, long-pause, and calibration-level tests. Rename the spoken-content test to say “natural eight-to-ten-minute episode”; keep the independently derived lower bound of 1000 English words and two meaningful pauses.

- [ ] **Step 2: Write a failing renderer behavior test**

Create `tests/v2-audio-rendering.test.mjs` that copies `render-audio.mjs` and a one-episode fixture module to a temporary directory, places fake `say`, FFmpeg, and `python3` executables first on `PATH`, then runs the copied renderer with `ONLY_EPISODE=fixture`. The fake FFmpeg records its arguments and creates the requested output files. Assert the observable command log includes `say -v Samantha -r 120`, the final FFmpeg invocation includes `-ac 1 -ar 24000 -codec:a libmp3lame`, and no invocation contains `atempo` or `-filter:a`. Configure the fake metadata response as `Duration: 00:08:30.00` so the renderer exits zero.

This test catches these production bugs: returning to Daniel, changing the approved rate, restoring whole-track slowdown, or restoring the obsolete 12:00 minimum.

- [ ] **Step 3: Run the focused tests and confirm RED**

Run:

```bash
node --test tests/v2-content.test.mjs tests/v2-audio-rendering.test.mjs
```

Expected: failures report Daniel/64–76, `audioTempo`, old filenames/labels, `atempo`, or the 12:00 duration gate.

- [ ] **Step 4: Implement the minimal content and rendering changes**

In `week-01.mjs`:

```js
const en = (text, pauseAfter = 1) => ({ lang: "en", voice: "Samantha", rate: 120, text, pauseAfter });
```

Rename all seven MP3 basenames from `0N-<slug>.mp3` to `0N-<slug>-natural-female-v2.mp3`; set all seven labels to `约8–10分钟`; delete `englishRateByOrder`, `audioTempoByOrder`, and the final mapping that adds `audioTempo` or per-episode rates.

In `render-audio.mjs`, change the English fallback to `Samantha` and `120`, remove `audioTempo` parsing/validation and `-filter:a atempo=...`, and change the duration guard to `480 <= seconds <= 600` with the message `expected 8:00–10:00`.

In `verify-audio.mjs`, apply the same `480 <= seconds <= 600` guard. Preserve MP3 format, file size, audible opening/ending, two thinking pauses, increasing calibration-density, ZIP UTF-8, 01–07 order, and CRC checks.

- [ ] **Step 5: Run focused tests and confirm GREEN**

Run:

```bash
node --test tests/v2-content.test.mjs tests/v2-audio-rendering.test.mjs
```

Expected: all focused source tests pass. Do not run the K9 pack test yet: Task 2 deliberately proves that the old ZIP fails against the new versioned filenames before regenerating it.

- [ ] **Step 6: Commit Task 1 precisely**

```bash
git add tests/v2-content.test.mjs tests/v2-audio-rendering.test.mjs v2/content/week-01.mjs v2/scripts/render-audio.mjs v2/scripts/verify-audio.mjs
git commit -m "feat: use natural female voice for v2 audio"
```

---

### Task 2: Fill measured duration gaps, then render and verify the complete week-one audio pack

**Files:**
- Replace: `v2/audio/week-01/01-red-bookmark-natural-female-v2.mp3`
- Replace: `v2/audio/week-01/02-library-bell-natural-female-v2.mp3`
- Replace: `v2/audio/week-01/03-window-footprints-natural-female-v2.mp3`
- Replace: `v2/audio/week-01/04-laughing-backpack-natural-female-v2.mp3`
- Replace: `v2/audio/week-01/05-lemon-cake-natural-female-v2.mp3`
- Replace: `v2/audio/week-01/06-backward-clock-natural-female-v2.mp3`
- Replace: `v2/audio/week-01/07-star-message-natural-female-v2.mp3`
- Modify: `v2/audio/week-01/README.txt`
- Replace: `v2/audio/week-01/week-01-k9-pack.zip`
- Modify: `tests/v2-content.test.mjs`

**Interfaces:**
- Consumes: Task 1 `episodes`, renderer, and verifier.
- Produces: seven playable mono 24 kHz MP3 files, each 8:00–10:00; one ordered UTF-8 K9 ZIP whose human-readable names remain `01-周一-标题.mp3` through `07-周日-标题.mp3`, plus `使用说明.txt`.

- [ ] **Step 1: Preserve the K9 human-readable filename contract**

Run the existing K9 pack test after Task 1 changes:

```bash
node --test tests/v2-k9-pack.test.mjs
```

Expected: PASS. Web/CDN MP3 basenames are versioned, while K9 ZIP entries intentionally keep the project rule's child-readable weekday/title names.

- [ ] **Step 2: Record the evidence-backed natural-duration gaps**

The escalated offline renderer produced valid mono 24 kHz MP3 files with these measured durations: `7:16.49`, `7:39.14`, `7:05.81`, `7:22.85`, `7:04.03`, `7:13.34`, and `6:53.06`. These are complete natural-speed files, not the earlier sandbox-created 4 KB shells. Do not change the 8:00–10:00 gate and do not reintroduce slowdown.

- [ ] **Step 3: Write the failing minimum-content test**

Add literal, independently calculated minimum English word counts by episode order:

```js
const minimumEnglishWords = [1210, 1145, 1210, 1155, 1215, 1180, 1210];
```

Use the existing word extraction in `tests/v2-content.test.mjs` and assert each episode meets its corresponding threshold. These thresholds add enough meaningful speech to the measured shortfall while retaining margin below 10:00.

- [ ] **Step 4: Run the content test and confirm RED**

```bash
node --test tests/v2-content.test.mjs
```

Expected: all seven episodes fail their new threshold, with current counts `1073`, `1042`, `1031`, `1022`, `1039`, `1025`, and `1007`.

- [ ] **Step 5: Add one original, meaningful listener-detective segment per episode**

Add only story-relevant English: another clue connection, a useful replay from a different point of view, or a short internal guessing moment. Keep sentences easiest in episode 1 and most inferential in episode 3; do not add homework, required speaking, copyrighted characters, filler, or artificial silence. Each episode must meet its literal word threshold without changing the approved answer, hook, or ending.

- [ ] **Step 6: Run the content test and confirm GREEN**

```bash
node --test tests/v2-content.test.mjs
```

Expected: all content tests pass, including approved voice/rate, versioned web filenames, originality, two thinking pauses, and the seven new minimum word counts.

- [ ] **Step 7: Render all seven episodes sequentially**

Run:

```bash
FFMPEG_PATH=/tmp/family-v2-tools/node_modules/ffmpeg-static/ffmpeg node v2/scripts/render-audio.mjs
```

Do not run concurrent `say` processes; macOS voice synthesis can race and produce incomplete or identical AIFF files. The full render automatically rewrites `README.txt` and the K9 ZIP.

- [ ] **Step 8: Verify the audio and pack**

Run:

```bash
FFMPEG_PATH=/tmp/family-v2-tools/node_modules/ffmpeg-static/ffmpeg node v2/scripts/verify-audio.mjs
node --test tests/v2-k9-pack.test.mjs
```

Expected: seven files report 8:00–10:00, at least two thinking pauses, mono 24 kHz MP3, audible opening/ending, and the ZIP reports UTF-8 names, 01–07 order, and `archive OK`. English words/minute may be printed as diagnostic evidence, but must not be used as the calibration gate because all three levels intentionally use the same natural voice and rate.

- [ ] **Step 9: Listen to long-form checkpoints before publication**

Listen locally to the first 60 seconds, a middle 60-second passage, and the final 60 seconds of episodes 1, 3, and 7. Confirm all nine samples use the same adult female voice, contain no stretched vowels or clipped words, and have clean segment boundaries. This is an internal release check against synthesis corruption, not a replacement for the later K9 Pro household acceptance.

- [ ] **Step 10: Run the complete GitHub-side suite**

```bash
node --test tests/*.test.mjs
```

Expected: 0 failures, including five V1 preservation hashes.

- [ ] **Step 11: Commit content and generated assets precisely**

Stage only the content/test additions, seven versioned MP3 files, `README.txt`, and ZIP. Do not stage or delete the old audio files; unreferenced old V2 assets remain for rollback/cache safety.

```bash
git add tests/v2-content.test.mjs v2/content/week-01.mjs v2/audio/week-01/01-red-bookmark-natural-female-v2.mp3 v2/audio/week-01/02-library-bell-natural-female-v2.mp3 v2/audio/week-01/03-window-footprints-natural-female-v2.mp3 v2/audio/week-01/04-laughing-backpack-natural-female-v2.mp3 v2/audio/week-01/05-lemon-cake-natural-female-v2.mp3 v2/audio/week-01/06-backward-clock-natural-female-v2.mp3 v2/audio/week-01/07-star-message-natural-female-v2.mp3 v2/audio/week-01/README.txt v2/audio/week-01/week-01-k9-pack.zip
git commit -m "feat: render natural female week one audio"
```

---

### Task 3: Synchronize accurate duration copy and the independent Sites wrapper

**Files:**
- Modify: `v2/index.html`
- Modify: `v2/app.mjs`
- Modify: `v2/manifest.webmanifest`
- Modify: `v2/README.md`
- Modify: `v2/sw.js`
- Modify: `tests/v2-shell.test.mjs`
- Modify: `sites-app-v2/public/index.html`
- Modify: `sites-app-v2/public/app.mjs`
- Modify: `sites-app-v2/public/content/week-01.mjs`
- Modify: `sites-app-v2/public/manifest.webmanifest`
- Modify: `sites-app-v2/public/README.md`
- Modify: `sites-app-v2/public/sw.js`
- Modify: `sites-app-v2/app/layout.tsx`
- Modify: `sites-app-v2/app/page.tsx`
- Modify: `sites-app-v2/tests/rendered-html.test.mjs`

**Interfaces:**
- Consumes: Task 1 versioned `audioSrc` and `durationLabel`; Task 2 verified asset filenames.
- Produces: GitHub and Sites shells that display `约8–10分钟`, use the new audio URLs, retain manual play/ended completion, and activate a new shell cache version.

- [ ] **Step 1: Write failing shell and Sites tests**

In `tests/v2-shell.test.mjs`, assert the description and initial placeholders say `8–10 分钟`, and assert the old literal `约 15 分钟` is absent from V2 HTML, app, manifest, and README. Assert `sw.js` contains `family-language-v2-shell-20260813-natural-female-1`.

In `sites-app-v2/tests/rendered-html.test.mjs`, assert:

```js
assert.match(weekContent, /https:\/\/zhilanisok-code\.github\.io\/family-english-coach\/v2\/audio\/week-01\/01-red-bookmark-natural-female-v2\.mp3/);
assert.match(rendered, /8–10 分钟/);
assert.doesNotMatch(rendered, /约 15 分钟/);
```

Keep the existing assertions for the absolute GitHub ZIP URL and V1 return link.

- [ ] **Step 2: Run shell tests and confirm RED**

```bash
node --test tests/v2-shell.test.mjs
(cd /Users/zeal/Documents/Products/family-language-os/sites-app-v2 && npm test)
```

Expected: failures identify old 15-minute copy, old cache name, or old audio URLs.

- [ ] **Step 3: Update GitHub V2 shell copy**

Replace fixed 15-minute copy with `8–10 分钟` or `约8–10分钟` as appropriate. Keep `app.mjs` fallbacks driven by `episode.durationLabel`. Change only the V2 Service Worker cache name to `family-language-v2-shell-20260813-natural-female-1`.

- [ ] **Step 4: Synchronize the independent Sites wrapper without bundling audio**

Copy the changed V2 shell files into `sites-app-v2/public/`, excluding `audio/` and `scripts/`. Restore/retain these Sites-only absolute paths:

- Every episode `audioSrc` is `https://zhilanisok-code.github.io/family-english-coach/v2/audio/week-01/<versioned-basename>`.
- K9 ZIP link is `https://zhilanisok-code.github.io/family-english-coach/v2/audio/week-01/week-01-k9-pack.zip`.
- “更多练习” points to the existing V1 Sites address.

Update `sites-app-v2/app/layout.tsx` and `app/page.tsx` to the same 8–10-minute copy. Do not place MP3 or ZIP assets under `sites-app-v2/public/`.

- [ ] **Step 5: Run focused shell tests and build**

```bash
node --test tests/v2-shell.test.mjs
(cd /Users/zeal/Documents/Products/family-language-os/sites-app-v2 && npm run lint && npm test)
```

Expected: GitHub shell tests pass; Sites lint, build, and rendered tests pass; Sites output contains no MP3 or ZIP files.

- [ ] **Step 6: Commit each repository precisely**

Commit GitHub V2 shell files on the feature branch:

```bash
git add v2/index.html v2/app.mjs v2/manifest.webmanifest v2/README.md v2/sw.js tests/v2-shell.test.mjs
git commit -m "fix: align v2 shell with natural audio"
```

Commit only the listed Sites V2 files in `sites-app-v2`; do not touch `sites-app`.

---

### Task 4: Independently review, publish, and verify online

**Files:**
- No new product files expected.
- Inspect: the full feature-branch diff from `d3cb29e`.
- Inspect: the independent `sites-app-v2` diff from `d6568cd`.

**Interfaces:**
- Consumes: reviewed commits from Tasks 1–3.
- Produces: GitHub Pages `/v2/` and the existing independent V2 Sites address serving the natural female voice, with V1 unchanged and rollback commits recorded.

- [ ] **Step 1: Run final local verification**

```bash
FFMPEG_PATH=/tmp/family-v2-tools/node_modules/ffmpeg-static/ffmpeg node v2/scripts/verify-audio.mjs
node --test tests/*.test.mjs
(cd /Users/zeal/Documents/Products/family-language-os/sites-app-v2 && npm run lint && npm test)
```

Record the seven exact durations, K9 ZIP size/CRC result, test counts, V1 hash results, and both repository statuses.

- [ ] **Step 2: Request independent read-only release review**

The reviewer checks the complete diffs, exact voice/rate/no-`atempo` contract, versioned URLs, actual audio durations, K9 ZIP, V1 hashes, Sites lightweight architecture, lack of child-data endpoints, cache version, and rollback points. Any P0/P1 blocks publication.

- [ ] **Step 3: Publish GitHub Pages V2 without altering V1**

Push the reviewed feature commit to `origin/main`, then fast-forward the actual Pages source branch `gh-pages` to the same reviewed commit. Verify the repository Pages configuration still names `gh-pages` before pushing that branch.

- [ ] **Step 4: Publish the existing independent V2 Sites project**

Publish `sites-app-v2` as a new version of `family-english-mystery-radio`; do not create or overwrite the V1 project. Confirm the site remains private/custom unless the user separately changes access.

- [ ] **Step 5: Verify online behavior and rollback readiness**

Verify:

- V1 root page and five baseline files retain their expected SHA-256 values.
- GitHub `/v2/` returns 200 and shows 8–10-minute copy.
- Each versioned MP3 returns `audio/mp3`, supports Range/206, and its online size/hash matches the committed file.
- The ZIP returns 200, downloads, and passes UTF-8/order/CRC checks after download.
- The independent Sites page loads, references only the versioned GitHub audio URLs, and produces no new error logs.
- No page auto-plays; completion still occurs only on the audio `ended` event.

If any release check fails, stop, leave V1 untouched, and roll the affected V2 target back to its recorded baseline commit rather than attempting an unreviewed live fix.

- [ ] **Step 6: Record the remaining household acceptance**

After publication, household acceptance is limited to listening to one complete episode on iPad and transferring/listening on K9 Pro. Record voice naturalness, file order, playback-end behavior, and whether the child wants the next episode. Do not claim these device checks before they happen.
