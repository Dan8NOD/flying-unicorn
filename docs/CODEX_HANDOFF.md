# Pink Winged Unicorn — Codex handoff (2026-12-08)

## Repo
- URL: https://github.com/Dan8NOD/flying-unicorn
- Default branch: `more-levels` (head ff40d35, 2026-11-06). Do NOT use `main`: it is an older, unrelated Godot mini-game with no common history (vault `07-Release-Readiness-2026-12-04/02 Pink Winged Unicorn.md`).
- Stack: plain JavaScript + canvas, no build step (`game.js`, `stages.js`, `audio.js`, `net.js`, `sw.js`), wrapped for iOS with Capacitor 8 (`ios/`, bundle `com.dancruz.pinkunicorn`). The Android Capacitor project exists only on the open PR stack (#6 and up), not on `more-levels`.
- Run: `npm start` (python3 -m http.server 8765), or open `index.html`.
- Test: `npm test` (= `node tools/test.js`); `osascript -l JavaScript tools/test.js` on a Mac; `sh tools/check.sh` is the toll booth (JS parses, smoke tests, no API keys, no file over 1.5 MB; it uses osascript, so macOS only).
- CI: `.github/workflows/ci.yml` on every push and PR (Node 20: `node --check` on the 5 JS files, `node tools/test.js`, key scan, file-size check).
- iOS: `npm run ios`, `npm run ios:open` (Mac with Xcode only). On the PR stack: `npm run android:bundle` (see `docs/google-play.md` there).
- Read first: `README.md`, `LANES.md` (Codex already owns the "platform" lane: packaging, store listing, `sw.js`, `net.js`, CI), `NEXT-STEPS.md`.

## Current state
- Google Play: 1.0.0 (versionCode 1) live in production, free, no products, published Nov 26 (vault `07-Release-Readiness-2026-12-04/Store console log 2026-12-04 (MacBook Pro).md`). A read-only sweep on the evening of 2026-12-05 (same note) saw the Play app list showing it as "Last updated Dec 5". The Play inbox showed "App update published" for 4 apps on Dec 5, and that sweep did not make those updates. Which version is live now is not confirmed.
- App Store Connect: app 6836105509 at 1.0 Prepare for Submission, listing empty, 9 in-app purchase drafts, TestFlight build 1 (same note, 2026-12-04; still Prepare for Submission in the 2026-12-05 evening sweep). Not on the App Store as of 2026-12-06 (`02-Agents/macbook-air.md`).
- Dan decided 2026-12-06 23:58 CST: keep prices characters $4.99, weapons $2.99, bundle $9.99. PR #10's cheaper ladder is NOT adopted (`02-Agents/macbook.md`). The vault launch checklist still quotes PR #10 numbers; it is out of date on this point.
- PR #12 (`claude/overnight-lineup-1206`) carries the whole stack (#2, #5-#11) in one branch; reported 2026-12-06: `npm ci`, `npm test` (38 pass) and `tools/check.sh` exit 0; unsigned Android bundle 1.0.0 (2) and iOS archive 1.0.0 (2) built locally, not exported or uploaded (`02-Agents/macbook.md`). CI on #12 is green (checked 2026-12-08).
- PR #12 still contains PR #10's pricing doc `docs/CATALOG_PRICING_AND_LAUNCH_PROPOSAL.md`; Dan's note says merge #9 alone or drop that doc first (`02-Agents/macbook.md`).
- Live `privacy.html` (served from `more-levels` by GitHub Pages) still says "all ages, including young children"; the PR #12 version says 13+ and names Google Play purchases (checked on #12 head d351e2e).
- `NEXT-STEPS.md` is stale: "Play all 12 chapters", the PWABuilder/TWA plan, and "deploy from `main`" for Pages (readiness note; all still present on #12 head). Separately, `LANES.md` Rules item 1 still says "Merge into `main`".
- 2026-12-06: Dan paused small-game work so all machines focus on the Fat Cat Cruz Steam launch (`Decision Log.md`).

## Open pull requests
| PR | branch | draft? | updated | what it is | suggested action |
|---|---|---|---|---|---|
| #12 | claude/overnight-lineup-1206 | yes | 2026-12-06 | Whole stack (#2, #5-#11) on more-levels in one merge, plus sw.js cache v22 | review for Dan |
| #11 | claude/unicorn-audio-1206 | yes | 2026-12-06 | New music, sounds, ambience; nobody has listened yet | review for Dan |
| #10 | docs/catalog-pricing-launch-20261204 | yes | 2026-12-04 | Pricing/launch proposal doc; ladder rejected by Dan 12-06 | leave |
| #9 | claude/store-ready-1204 | yes | 2026-12-04 | Store screenshots, feature graphic, in-app privacy link (contains #2, #5-#8) | review for Dan |
| #8 | claude/pink-unicorn-play-review-fixes | yes | 2026-12-04 | Review fixes for Play release: pause Menu, toll booth, launch store check | review for Dan |
| #7 | weekend/ship-ready | yes | 2026-11-27 | $2-$10 prices, Google Play Billing (gated), listing drafts | review for Dan |
| #6 | claude/android-play | no | 2026-11-26 | Android Capacitor app, shop gated | review for Dan |
| #5 | store/rating-13-plus | no | 2026-11-18 | Sell as 13+, not a kids' app | review for Dan |
| #2 | shop/catalog | yes | 2026-11-06 | Store catalog planning doc | leave |

Stack order: #6 -> #7 -> #8 -> #9 (each based on the one before). #12 contains all of them.

## Next tasks
1. Line-up without the rejected pricing doc. Branch from `claude/overnight-lineup-1206`, remove only `docs/CATALOG_PRICING_AND_LAUNCH_PROPOSAL.md`, open a draft PR to `more-levels`.
   Done when: `git diff` against #12's head shows only that file removed, and `npm test` plus the CI workflow pass.
2. Refresh stale docs in `NEXT-STEPS.md`. Change 12 chapters to 27 chapters plus the Coral Reef ride and Castle Garden. Drop the PWABuilder/TWA steps in favour of the Capacitor Android path, which #12's head notes in its "Android app for Google Play" section; `more-levels` does not have that section. Change the Pages "deploy from `main`" line to `more-levels`. Base the work on #12's head so it does not conflict.
   Done when: no line in `NEXT-STEPS.md` says 12 chapters, PWABuilder or `main` as the branch to deploy or merge into, and `tools/test.js` still passes.
3. Update `LANES.md` "Who is on what" with the Codex platform lane taking over (one line, append only).
   Done when: the line is added and nothing else in the file changed.
4. Write a short checklist in the PR body of task 1 that maps each item in Dan's 12-06 decision list (`02-Agents/macbook.md`, items 1-14) to the file or console step it touches, so Dan can work through it. Docs only.
   Done when: every item is listed with its file or "store console (Dan)".

## Waiting on Dan
- Confirm the 12-06 pause (Steam priority) is lifted for this game.
- Merge choice: #12 (everything) or #9 alone; merging publishes the website and `privacy.html`. Then re-check the live privacy page.
- Whether #11's audio ships now (nobody has listened).
- Play Data safety answer with the Billing Library compiled in.
- Whether the Play feature graphic may show Coral (a paid character) while Android has no shop.
- Paid render of a sharp 1024 icon, or ship the upscaled one (`AppIcon-512@2x.png` is the 512 enlarged).
- Title screen says "PINK UNICORN", stores say "Pink Winged Unicorn": change or keep.
- Android privacy page in the `fatcatcruz-privacy` repo needs the Google Play purchases line before billing goes live.
- App Store: categories, content rights, 13+ age answers, listing paste, prices and review screenshot for 9 IAPs, export/upload of 1.0.0 (2), sandbox purchase, submit.
- Google Play: signed versionCode 2 (upload key is on the Windows PC), payments profile, licence testers, 9 products, licensing key, versionCode 3 with billing, production.
- Repo setting: flying-unicorn is public with secret scanning off (`04-Cache/AUDIT-2026-12-05-ecosystem-plan.md`).

## Rules
- Work on a new branch named codex/<short-topic>-<MMDD>, open a DRAFT pull request, never merge, never push to the default branch, never force-push, never delete branches.
- No store uploads or submissions (App Store, Google Play, Amazon, Steam, itch), no store-console changes, no sign-ins, no purchases, no spending, no API keys or secrets in files, prompts or commits.
- No deleting user files or assets. Git LFS for binaries where the repo uses it.
- Report what actually ran and passed; never claim a test passed that was not run.
- Fat Cat Cruz is Claude's lane: do not touch the FatCatCruz-Game repo.
- Commit trailer: none required; say in the PR body that Codex wrote it.

## Unknowns
- Store states after 2026-12-06. App Store Connect was last read 2026-12-04, and a read-only sweep on the evening of 2026-12-05 saw it unchanged. Play was also read in that 12-05 sweep, which showed "Last updated Dec 5" from an update the sweep did not make, so the live Play version is unconfirmed.
- Whether Dan has lifted the 12-06 small-game pause.
- I did not run any tests myself; pass results above are as reported in the vault notes and by GitHub CI.
- Whether the paid characters/weapons play balance is acceptable (never playtested on a device; purchases never test-bought on either store).
- Whether Codex should keep the LANES.md split with Claude's "game" lane now that Claude is leaving this game.
