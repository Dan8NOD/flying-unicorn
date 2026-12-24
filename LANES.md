# Lanes: who works where

More than one AI agent works on this repo (Claude now; Codex joining). To avoid stepping on each other,
each agent owns a lane. Stay in your lane; if you must touch another lane's file, keep the change small and
log it under **Crossings** below.

## Lane: game (Claude)
- `game.js` (gameplay, drawing, UI), `stages.js` (weather and surprises), `audio.js` (sound engine)
- Generated art and audio: `assets/`, `tools/gen.py`, `tools/batch.py`, `tools/process.py`
- Art and sound direction, chapters, enemies, bosses, story

## Lane: platform (Codex)
- Android/iPad packaging and store listing (Trusted Web Activity or Capacitor), `manifest.json`, icons
- Offline caching `sw.js`, online play `net.js` (for example a small relay server instead of copy/paste codes)
- CI (run `tools/test.js` with Node on every push), real-device performance checks on 4 GB phones

## Shared (append, don't rewrite)
- `README.md`, `NEXT-STEPS.md`, `tools/test.js` (add tests; never delete someone else's), `index.html`

## Who is on what right now (update when you start or finish; check GitHub branches first)
Agents meet through GitHub: fetch before you start, branch per topic, say what you took here.
- **iOS/App Store and store purchases:** branches `ios/*`, `shop/*` (`ios/store-preview` touches the shop in `game.js`, `PinkStorePlugin.swift`). Other agents stay out of the shop's paid pages.
- **Codex platform takeover (2026-12-08):** `codex/lineup-1208` and `codex/docs-refresh-1208` cover packaging, store listing docs, `sw.js`, `net.js` and CI; line-up cleanup and doc refresh prepared for Dan; merge and store actions remain with Dan.

## Rules
1. Work on a branch named after your lane: `claude/<topic>` or `codex/<topic>`. Merge into `main` only when the toll booth passes.
2. **Toll booth:** `tools/check.sh` runs on every commit (git pre-commit hook). It checks that the JS parses,
   all smoke tests pass, no API keys are committed, and no file is over 1.5 MB. Install the hook on a new clone with
   `ln -sf ../../tools/check.sh .git/hooks/pre-commit`.
3. Small commits with clear messages. Don't reformat files you didn't otherwise change.
4. API keys live only in `~/.config/pink-unicorn/keys.env`, never in the repo.
5. Leave a short note in `NEXT-STEPS.md` when you stop, so the next agent can pick up.

## Crossings
- Codex overnight 2026-12-08: user-authorized more-levels polish adds the missing Castle Garden map PNG and munch MP3; small `game.js` / `audio.js` wiring and pause fixes. Privacy/support text clarified. No pricing, store listing, product IDs, privacy settings or native configuration changed.
- Claude added the iOS app (`ios/`, `package.json`, `capacitor.config.json`, `tools/stage-www.mjs`), `privacy.html` / `support.html` and the store listing, copied from Bible Story Pals (platform lane). `net.js` is untouched; 2 Devices is only hidden in the iOS app.
- Claude added PC/itch.io support (fullscreen, desktop hints, `tools/package-itch.sh`, `ITCH.md`) and iOS home-screen tags in `index.html` / `manifest.json` (platform lane).
- Claude added the character store: `ios/App/App/PinkStorePlugin.swift` (StoreKit) and its project entry, on branch `ios/store-preview` (platform lane).
- Claude enabled GitHub Actions CI: `.github/workflows/ci.yml` (node tests, key scan, file-size check) (platform lane).
- Claude added the Android app (`android/`, `tools/android-bundle.mjs`, `docs/google-play.md`, the `android` scripts) (platform lane), and in the shop only a gate: `STORE_NATIVE` / `SHOP_PAID` in `game.js` hide the paid pages where the `PinkStore` plugin is missing. The paid pages themselves are untouched.
- Claude (2026-11-26, `weekend/ship-ready`): Google Play Billing (`android/.../PinkStorePlugin.java`, `PlayReceipt.java`, Gradle switch), the `finish` call and launch check in the shop code of `game.js`, new prices, and small game-lane fixes (pause Menu button, pause in the bonus round, controller back and map). Crosses the platform, shop and game lanes; the paid pages' layout is untouched.
- Claude (2026-12-04, `claude/pink-unicorn-play-review-fixes`, review of #6 + #7): `tools/check.sh` (works as the symlinked hook, fails when the test run crashes) and, in the shop code of `game.js`, one launch store check instead of two. Findings: `docs/review-play-release.md`.
- Claude (2026-12-04, `claude/store-ready-1204`): store screenshots and the Play feature graphic under `previews/app-store/` and `previews/google-play/`, the listing docs' screenshot sections, and in the game lane one Privacy policy button in the title screen's Settings panel (`privacyTap` in `game.js`). The shop is untouched.
