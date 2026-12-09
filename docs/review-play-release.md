# Review: PR #6 + PR #7 as the Google Play release (2026-12-04)

Reviewed together, as the code that would ship to Google Play: #6 `claude/android-play` (Android app, shop gated) and
#7 `weekend/ship-ready` (prices, Google Play Billing behind a switch, pause Menu, listing drafts; it also carries #5 and #2).
This branch, `claude/pink-unicorn-play-review-fixes`, sits on #7 and holds only small fixes plus this list.
Prices, product IDs, the age rating and all store text are left as they are: those are Dan's calls.

Line numbers are on this branch.

## What was run

| Branch | `node tools/test.js` | `tools/check.sh` (Linux, no osascript) |
|---|---|---|
| `more-levels` (ff40d35) | 26 of 26 pass | Says "all checks passed", but every check was skipped: `osascript: not found` four times, and the grep found nothing to fail on |
| #6 `claude/android-play` (0ae7287) | 30 of 30 pass | Passes, now really running Node |
| #7 `weekend/ship-ready` (8b6d2d1) | 34 of 34 pass | Passes |
| this branch | 36 of 36 pass (2 new tests) | Passes, also as the git pre-commit hook |

- `PlayReceiptTest` (4 tests) compiled with `javac` against `PlayReceipt.java` and run with a small stand-in for JUnit
  (no Gradle, no Android SDK): 4 of 4 pass.
- `npm ci --ignore-scripts` was run in a scratch copy only, to read the Capacitor 8 bridge and `@capacitor/app` sources.
- Not run: any Gradle build, Android Studio, Xcode, an emulator, a phone, a Play sandbox purchase, or the game on screen.

## Findings

Severity: **High** can hurt the release or a buyer; **Medium** is a real bug or risk; **Low** is a small issue or a note.

| # | Where | Severity | Finding | Fixed here? | How Dan can check it on a device |
|---|---|---|---|---|---|
| 1 | `docs/google-play-listing.md:77`, `privacy.html:28`, `game.js:161`, `game.js:179` | High (Dan's call) | The Play listing says 13+ and "not a kids' app", but the game is a pink unicorn game with a times-table "grown-ups only" gate and an iPhone message "Waiting for a grown-up to approve". Google Play judges whether an app *appeals* to children, not only the age groups ticked, and can ask for the Families policy anyway. That would change what billing, the purchase gate and the privacy page need. | No (rating and text are Dan's) | Decide the audience before turning purchases on. If it stays 13+, consider wording that does not speak to children; if it goes to kids, the Families policy applies. |
| 2 | `game.js:393-396`, `game.js:626` | Medium | Pause, then Menu (or Backspace, or B): `pauseQuit` unpaused the game before the rainbow curtain closed, so the chapter, bonus round or garden ran for about 35 more frames behind the curtain. Foes moved, the unicorn could lose hearts, and could even reach Game Over after choosing Menu. | **Yes.** The game stays paused until the title shows. New test "pause Menu: the game stays frozen behind the curtain". | Pause next to a foe or a boss bolt, tap Menu: no hurt sound, no Game Over voice during the curtain. |
| 3 | `tools/check.sh:5-9` | Medium | Installed as LANES.md says (a symlink, `.git/hooks/pre-commit`), the toll booth changed into `.git` instead of the repo, because `$0` is the symlink. On Linux every `node --check` failed to find the files; on a Mac the osascript branch looks for the files in the same wrong place (not checked on a Mac). | **Yes.** It asks git for the top of the work tree first. | On the Mac: `ln -sf ../../tools/check.sh .git/hooks/pre-commit`, put a syntax error in `game.js`, try to commit: it must refuse. |
| 4 | `tools/check.sh:14-15` | Medium | Without osascript, `check.sh` only grepped the test output for "FAIL". A `tools/test.js` that crashes before its first test prints no FAIL line, so the toll booth said "all checks passed" (tried here by adding one bad line to `test.js`). | **Yes.** The exit code of `node tools/test.js` counts too. | Same as above with a typo in `tools/test.js`. |
| 5 | `PinkStorePlugin.java:90-99`, `android/gradle.properties` (`pinkPlayLicenseKey`) | Medium | With billing on, a wrong licensing key (pasted from another app, cut short) makes every real purchase fail the signature check. Google charges the buyer, the app says "The store is not available yet", nothing unlocks, and Google refunds after 3 days because nothing was acknowledged. The build only checks that the key is not empty. | No (needs a device and the real key) | Step 6 of "Turning purchases on" in `docs/google-play.md` catches it: one licence-test purchase must unlock and, 3 days later, must not be refunded. Consider a start-up check that the key at least parses. |
| 6 | `game.js:598` | Medium (Dan's call) | On a controller, B on the pause screen goes straight to the title with no question, and the chapter's progress is gone. On most consoles B on a pause screen means "resume", so a child or a quick thumb will lose runs. | No (game design) | Pause with a controller and press B. |
| 7 | `game.js:175-177`, `game.js:2266` | Low | #7 added a second `storeRefresh()` at launch; the end of `game.js` already had one. Every launch asked the store twice and sent `finish` twice, so two `acknowledgePurchase` calls could race (the second fails quietly). | **Yes.** One launch call. New test "store asked once at launch, again on demand". | Not visible on a device; `adb logcat` shows one billing query per launch. |
| 8 | `game.js:151-155`, `game.js:467` | Low | A billing-off Android build still calls the unregistered `PinkStore` plugin at launch and every time the app comes back (Capacitor answers with an error; the game keeps its list). Harmless, but it is not "no store calls at all". Changing the guard to `STORE_NATIVE` breaks the mocks of two older store tests, so it was left. | No | `adb logcat` on the internal-testing build shows a "not implemented" line per launch. |
| 9 | `game.js:467` with `PinkStorePlugin.java:190-209` | Low | Coming back to the app asks the store what is owned even while a purchase is in progress. If that answer was read before Google finished the purchase, it can arrive after the "is yours!" and take the item away again until the next refresh. Unlikely; not seen. | No | After billing is on: buy, then watch the card for a few seconds; it must stay "Flying". |
| 10 | `game.js:413`, `game.js:443` | Low | During the Menu curtain, Back, P, Esc or Start still toggle `paused`, so pressing one in that half-second lets the game run behind the curtain again. | No | Hard to hit by hand. |
| 11 | `game.js:212` | Low | Offline, the paid cards show "Loading..." for good and a tap ends in "The store is not available yet". Nothing is charged or unlocked; the wording could say the phone is offline. | No | Airplane mode, open Characters. |
| 12 | `game.js:197` | Low (text) | The website says paid items are "Sold in the iPhone and iPad app". Once Android sells, that is no longer the whole story. | No (store/marketing text) | Website shop, Characters tab, tap a card. |
| 13 | `game.js:122` vs `docs/product-sheet.md:36` | Low (Dan's call) | The weapon is "Snowflakes" in the game and "Snowflake Spinners" in both store sheets and the bundle description. A buyer sees two names for one product. | No (product names are store text) | Compare the shop card with the store's purchase sheet. |
| 14 | `privacy.html:20` | Low (Dan's call) | "No ... third-party SDKs", but the Android app now contains Google Play Billing Library (and the Capacitor runtime). Worth checking Google's Data safety guidance for Play Billing before the Data safety form says "no data collected" (`docs/google-play-listing.md:78`). | No (privacy text) | Read Google's "Play Billing Library" data disclosure next to the Data safety form. |
| 15 | `docs/google-play-listing.md:89` | Low (text) | Release notes say "pause in the bonus round" is new; the bonus round could already be paused by tapping. What is new is P/Esc/Start and the Menu button there. | No (store text) | n/a |
| 16 | `docs/google-play.md:96` | Low (doc) | Says `privacy.html` "describes Apple purchases"; on #7 it describes both stores. | No | n/a |
| 17 | `game.js:216` | Low (Dan's call) | "Everything $9.99" still shows when seven of the eight items are owned; buying it then pays $9.99 for one item. | No (pricing) | Own 7 items in licence testing and look at the shop. |
| 18 | `android/app/src/main/AndroidManifest.xml:30-38` | Low | The Capacitor template's `FileProvider` (sharing from external storage) is still declared. It is not exported and the game does not use it; removing it is tidier but is a platform-lane change for a build nobody has run. | No | n/a |
| 19 | `android/app/build.gradle:29`, #6 | Note | versionCode 1 went to internal testing from #6. #6 merged alone and rebuilt would produce versionCode 1 again, which Play refuses. #7 has 2. iOS is 1.0.0 (2), Android 1.0.0 (2): they match. | n/a | n/a |

## Checked and found sound

- **Gating.** `MainActivity` registers `PinkStorePlugin` only when `pinkStoreBilling=true`; `STORE_NATIVE` reads
  `Capacitor.PluginHeaders`, which Capacitor 8 fills from registered plugins on Android (`JSExport.java`) and on iOS
  (`registerPluginInstance` calls `JSExport.exportJS`). Without the plugin, the Characters and Weapons tabs are neither drawn
  nor tappable, the bundle and Restore buttons sit on those pages only, and there is no other way into them.
- **No unlock without paying.** Only PURCHASED, same-package, Google-signed purchases count (`paid()`); pending ones answer
  "pending" and unlock nothing; `owned`/`restore` fail instead of answering "nothing" when Play cannot be reached, so the
  saved list is kept offline. The signature check fails closed.
- **No charge without an unlock** (apart from finding 5): the unlock is saved before `finish` acknowledges; every launch
  and every return to the front re-reads what is owned and acknowledges it, well inside Google's 3 days.
- **Refunds.** A refunded product drops out of `owned`, and `storeOwned` takes it, and the character or weapon in use, away.
- **Product IDs** are identical in `game.js`, `docs/product-sheet.md`, `docs/app-store-listing.md` and
  `docs/google-play-listing.md` (the product-sheet test checks it; read again by hand here).
- **No secrets.** No keystore, `.jks`, keystore properties or passwords are tracked (only a placeholder line in
  `docs/google-play.md`); the upload key is read from `~/.pink-unicorn/`. The Play licensing key is a public key.
- **Permissions:** INTERNET, VIBRATE, plus BILLING and ACCESS_NETWORK_STATE from the billing library. Nothing beyond need.
  `android:appCategory="game"` also keeps landscape on Android 16 tablets.
- **Service worker** is not registered inside the app (`index.html:36`), and `tools/stage-www.mjs` does not copy `sw.js`.
- **Back button** (`index.html:39-41`, `game.js:409`): closes the gate, settings, shop, sticker book and map, pauses play,
  leaves Game Over, and exits only from the title. `@capacitor/app` is wired in `capacitor.settings.gradle`.
- Backups are off on purpose (`allowBackup="false"`, `data_extraction_rules.xml`): progress stays on the phone,
  purchases come back from Google Play.

## Not verified

No phone, tablet or emulator; no Play licence-test or sandbox purchase; no Gradle or Xcode build; the pause Menu's
position on the panel was checked by arithmetic (rows end at y 410, the button is 414-448), not by eye.
