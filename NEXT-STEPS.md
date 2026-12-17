# Pink Unicorn - next steps and handoff notes

## GitHub and the iPad
Repo: https://github.com/Dan8NOD/flying-unicorn (default branch `more-levels`). GitHub Pages serves `more-levels` at
https://dan8nod.github.io/flying-unicorn/ - open it in Safari on the iPad, then Share > Add to Home Screen.
Only the iMac / MacBook Pro pushes. From an editing Mac, hand over new commits with
`git bundle create pink-unicorn-update.bundle origin/more-levels..more-levels`; on the pushing Mac run
`git pull origin more-levels`, `git pull <bundle> more-levels`, `tools/check.sh`, `git push origin more-levels`.
After a push, `sw.js` on the live site should show the new `CACHE` version within 1-2 minutes.
Agents sharing this repo: read `LANES.md`; every commit must pass `tools/check.sh`.

Read `README.md` first. Everything is plain JS + canvas, no build step. Files: `index.html`, `game.js` (game), `net.js` (two-device lobby/WebRTC), `sw.js` + `manifest.json` + icons (installable/offline app for Android).

## Needs a human with a real device (nothing below has been seen on screen yet)
- Play all 27 chapters in a browser, including the Coral Reef sightseeing ride, then the Castle Garden walking stage. Check speed, difficulty, readability, and that nothing is unfair (boss bolts, spikes, foe spawn rates).
- Two controllers: pad 1 steers the unicorn, pad 2 the mermaid (2 Players mode). Check the Start button (pause) and A button (tap) mapping on the Lenovo and any pads you own.
- Two devices: needs a real network test. Host picks "2 Devices", taps "I'm hosting", sends the code; guest taps "I'm joining", pastes it, sends back the reply code. Same Wi-Fi first, then different networks (STUN only, no TURN: strict NATs may fail; a TURN server would be the fix).
- Low-end Android (4 GB): watch frame rate. `fx` in `game.js` drops to 0 automatically below ~37 fps and halves particles/fireflies.

## Generated assets (Meshy + ElevenLabs)
- Made with `tools/gen.py` / `tools/batch.py` and processed with `tools/process.py` (crop, resize, JPEG/PNG) into `assets/`.
- Keys live in `~/.config/pink-unicorn/keys.env` (never in the repo). Raw downloads: `~/.cache/pink-unicorn-raw` (move to the external drive; safe to delete).
- Style that worked: Meshy `gpt-image-2`, "cute polished 3D animated-film style render ... side view", `--bg` for transparent sprites;
  wing frames made with `edit` (image-to-image) from the first unicorn so the design stays identical.
- Voices: unicorn = Jessica, mermaid = Laura, narrator = George. Music: ElevenLabs `music_v1`, instrumental, 60-90 s loops.
- About 590 Meshy credits (10,419 left) and a small part of the ElevenLabs quota were used in total.
- Screenshot / review tools: `tools/shot.js` (offscreen render), `tools/sheet.js` (all chapters), `tools/mixcheck.js`, `tools/sampler.js`.

## Weak-spot audit (fixed)
- iPad/iPhone: Safari ignores <audio>.volume, so music/ambience/voices are routed through Web Audio gain nodes (over http/https).
  Sound unlocks on touchend/click too and resumes after the app was in the background.
- Late chapters were nearly impossible (hazards ~20 px/frame by chapter 27); speeds now level off (about 10 px/frame max).
- Game over now retries the same chapter (Menu button for the title); bonus rounds can be paused; phones held upright get a
  rotate screen and the game pauses; a loading screen avoids the title popping in on slow connections.
- Proper home-screen icon and iOS meta tags. Soak tests in real WebKit (all chapters, 2 players, Rainbow Run): no errors.
- Re-run the soak test: start `python3 -m http.server 8765` and see the commands in this note's git history (tools/shot.js with SHOT_URL).

## Still worth doing (needs ears and hands on real devices)
- Play through on a phone: balance volumes of music vs effects vs voices (`musicVol`, `SFX_VOL` in `audio.js`), and difficulty.
- The painted backgrounds scroll by mirroring; if a seam looks odd in a chapter, regenerate that background as a wider panorama (Dream City shows its moon twice).
- Optional: a voice on/off switch, more voice reactions, a happy variant for every boss.

## Engineering backlog (mechanical)
- (done) Power-ups, chapter picker with saved progress, easy mode. Mute is saved too. Still open: tune power-up spawn rate and easy-mode numbers by playing.
- (done) Automated smoke tests: `osascript -l JavaScript tools/test.js` (or `node tools/test.js`). Run them after every change.
- Optional: online play with a tiny relay server instead of copy/paste codes.

## Android packaging and website hosting
1. GitHub Pages serves the website: Settings > Pages > deploy from `more-levels`. Dan reviews and merges PRs into that branch.
2. Use the Capacitor project in `android/` for Google Play (`com.dancruz.pinkunicorn`), as described in "Android app for Google Play" below and `docs/google-play.md`.
3. For a local bundle, run `npm ci` then `npm run android:bundle` on a build machine with JDK 21 and the Android SDK. Check the script's signing result; the upload key is on the Windows PC. Store uploads and submissions are Dan's steps.
4. Check performance on a 4 GB Android device; real-device frame rate, sound and controls still need testing.

## Safety
- No API keys are in this repo and none should be. The Meshy and ElevenLabs keys were pasted into chat sessions several times: rotate them, then update `~/.config/pink-unicorn/keys.env`.

## Boss parade (done)
- Every boss now has its own cheered-up portrait (`assets/img/happy_0..26.png`, made with `gen.py edit` from each `boss_N`, gpt-image-2, transparent bg).
  The ending shows all 27 waving as they fly away. About 380 Meshy credits were used (the later calls cost 16 each, not 12). Raw files: `~/.cache/pink-unicorn-raw/happy_N.png`.

## Reef ride and Castle Garden (done, branch claude/reef-ride-garden)
- **Coral Reef (chapter 6) is now a gentle sightseeing ride** (`tour: 1` in CHAPTERS, helpers under "Reef ride" in `stages.js`):
  Mermaid rides on the unicorn's back, five big sea friends swim past (turtle, dolphins, whale, seahorse, manta: fly close to "say hi"),
  stars and bubbles steer themselves toward the few slow grumpy fish, bumps never cost a heart, no spikes or clouds, tiny bubbles
  (so they don't look like rings), a softer boss. Results show "Sea friends met". Any other chapter can become a ride by adding `tour: 1`
  and `sight` events to its STAGES entry (e.g. Mermaid Bay).
- **Castle Garden: new last stage after the castle** (`state === 'walk'`, "Castle Garden" section in `stages.js`): no flying. Walk (drag,
  arrows, mouse), hop (tap, Space, Up; again in the air to flutter), munch apples (bump the tree), cupcakes and carrots, play the music
  flowers, splash in the pond where Mermaid sits, bounce on mushrooms up to cloud platforms, say hi to bunnies (they follow you) and five
  cheered-up bosses, stomp two grumpy rain clouds into rainbows, open the treasure chest, then walk through the castle gate into the ending.
  It also has its own island (28) on the world map once unlocked. Music borrows `music_ch14`; new synth sounds `munch` and `chime`.
- Credits: Meshy 3803 -> 3503 (I used 153 for 16 images; about 147 went elsewhere before my batch started). ElevenLabs: 12 voice lines,
  about 206 characters (`vo_s_*`, `vo_w_*`). Not made: a painted map island for the garden (it is drawn from the garden sprites instead).

## iOS App Store (2026-11-02, branch `ios/capacitor-wrap`)
- The Capacitor 8 wrap is in `ios/`, copied from Bible Story Pals. **Nothing has been built yet:** the first `npm install && npm run ios` and archive happen on the MacBook Pro.
- Fixed for the app: Web Audio routing and the SFX files were switched off on `capacitor://` (iOS). Edge swipes are deferred so dragging near the bottom doesn't go home. 2 Devices and the fullscreen row are hidden in the app.
- The 1024 icon is the 512 icon upscaled. A sharper one needs the raw Meshy art or a new render (after the Meshy key is rotated).
- Still needs real devices: play all 27 chapters on an iPad and an iPhone, check frame rate and volume balance, and check that progress survives force-quitting the app.

## Store characters (2026-11-06)
- Moonbeam, Coral, Ember and Whiskerwing were made with Meshy: `gpt-image-2` for the wings-up frame, then `nano-banana-pro` image-to-image for wings-down, with transparent backgrounds. 72 credits in total, no retries.
- The raw 1024 px art is outside the repo, in `/Volumes/T9/apps/pink-unicorn-art/`. Sprites are cropped to one shared box per character so the body doesn't jump between frames, then scaled to 300 px tall.
- Weapon art is drawn in code in `drawWeaponShot`.
- All four characters still use the unicorn's voice lines (`vo_u_*`).

## Sticker Book and Daily Gift (done, `claude/stickers`)
- 16 stickers (`STICKERS` in `game.js`), saved in `pinkUnicornStickers`, with a pop-up (`toast`) and `vo_u_sticker`. Art reuses existing sprites, so no Meshy credits. `stickerCheck` awards what old saves already earned, silently.
- Daily gift: one per calendar day, `GIFTS` rings on a 7-day cycle. The day count deliberately never resets, because this is a kids' game and shouldn't punish a missed day. Keys: B book, G gift, Esc back from book and shop.

## Android app for Google Play (2026-11-26, branch `claude/android-play`)
- The Capacitor Android project is in `android/` (`com.dancruz.pinkunicorn`, 1.0.0, versionCode 1). Build with `npm run android:bundle`; everything is in `docs/google-play.md`. This is the native Android packaging path; the website is hosted separately on GitHub Pages.
- **No purchases on Android yet.** The Characters and Weapons pages are hidden where the native `PinkStore` plugin is missing (`STORE_NATIVE` in `game.js`). `docs/google-play.md` lists what a Google Play Billing update needs.
- 2 Devices stays hidden in the app, as on iOS, so the Android app makes no network connection.
- The Back button closes screens, pauses a game and leaves from the title (`backButton` in `game.js`).
- `tools/check.sh` now runs with Node where there is no `osascript` (Windows, Linux).
- Signed bundle 1.0.0 (1) was uploaded to Google Play internal testing. **Nobody has run it on a device.**

## Holiday weekend ship-ready pass (2026-11-26, branch `weekend/ship-ready`)
- **Prices:** free to download, every product $2 to $10. Characters $4.99, weapons $2.99 (were $1.99), Sparkle Bundle $9.99 (was $19.99). Same nine product IDs. One list: `docs/product-sheet.md`; a test keeps `game.js` and both listings in step with it.
- **Google Play Billing is written** (`PinkStorePlugin.java`, `PlayReceipt.java`) and compiles, but **no purchase has been tested**, so the Android shop is still gated (`pinkStoreBilling=false` in `android/gradle.properties`). Steps to turn it on: `docs/google-play.md`, "Turning purchases on".
- **Both apps** now ask the store what is owned at every launch (reinstall brings purchases back without a tap) and call `finish` after an unlock is saved.
- **Game fixes:** a Menu button on the pause panel (before, the only way back to the title was to lose every heart); P, Esc and a controller's Start now pause the bonus round and the garden; settings rows work while the bonus round is paused; leaving the app pauses the bonus round and the garden too; Android Back and a controller's Back leave Game Over; a controller can pick the chapter, open the map (Y) and fly there.
- **Builds:** iOS build number is 2, Android versionCode is 2. The Android upload key is only on the Windows PC, so there is no signed bundle from this Mac. `android/gradlew` was not executable on a Mac (committed from Windows); fixed.
- **Still open:** a real device has still never run either app. Controller-only use of the shop, stickers, gift and settings (needed for Steam: `docs/steam.md`). Store screenshots and the Play feature graphic. The Android privacy page in the other repo must mention Google Play purchases before billing goes live.

## Store-ready pass (2026-12-04, branch `claude/store-ready-1204`)
- **Store screenshots made**, real gameplay from the game in headless Chrome with a Capacitor stand-in and an autopilot (not a Simulator or device): App Store iPhone 6.9" (2868 × 1320), iPhone 6.3" (2622 × 1206) and iPad 13" (2752 × 2064), 6 each in `previews/app-store/`. Google Play: 8 phone (1920 × 1080), 6 tablet (3840 × 2160) and the 1024 × 500 feature graphic in `previews/google-play/`, alt text in its `README.md`. The game is 16:9, so the Apple sets have plum bars like the app has on those screens. Every shot is the game's 1920 × 1080 frame, enlarged for the Apple sets (about 1.22× iPhone 6.9", 1.12× iPhone 6.3", 1.43× iPad) and 2× for the Play tablet set, so those are softer than native captures; on iPad a quarter of each shot is bars.
- **Privacy policy button** in the title screen's Settings panel (`privacyTap` in `game.js`). Each build opens the page its store listing names: the Android app the `fatcatcruz-privacy` page, iOS and web `privacy.html`. Test: "privacy policy: a button in Settings ...". **The live `privacy.html` is still the `more-levels` copy** (checked 2026-12-04): it says the game is "made for all ages, including young children" and names only Apple purchases. Until the PRs are merged into `more-levels` (the branch Pages serves), the button on iOS and the web opens that old text. Before the App Store submission merge at least #5 (the 13+ wording; the Google Play line comes with #7), better the whole stack, then re-open the live page and check for the 13+ wording and the Google Play line.
- **Still open:** the 1024 App Store icon is the 512 upscaled; nobody has run either app on a device or Simulator; the Data safety answer with the Billing Library compiled in (note in `docs/google-play-listing.md`); the `fatcatcruz-privacy` page does not mention the `com.android.vending.BILLING` permission the library adds.

## More music and sounds (2026-12-06, `claude/unicorn-audio-1206`)
- New files: `music_walk` (Castle Garden), `music_map` (World Map), `music_shop` (shop), `music_boss2` / `music_boss3`, `sfx_munch`, `sfx_chime`, `sfx_pause`, `sfx_buy`, `amb_meadow`, `amb_snow`. Costs and take notes: `docs/audio-ledger.md`.
- `audio.js`: bosses take turns with three tunes (`chapter % 3`); the pause sound plays from `music()` whenever `paused` turns on, so no pause code in `game.js` changed; music flowers pitch the chime file by note. Every new sound keeps a synth fallback.
- Ambience: Sakura Valley, Sunflower Fields, Tea Party Garden and the garden walk use `amb_meadow`; Aurora Peaks and Ice Palace use `amb_snow`.
- Nobody has listened to the new files yet. Do that first (volume of `music_walk`, the loop points, the chime's pitch on the music flowers).
- `sw.js` `CACHE` was not bumped (another open branch changes that line); bump it when this lands.

## Codex platform handoff (2026-12-08)
- Prepared a cleaned line-up on `codex/lineup-1208` from PR #12 head `d351e2e`, removing only the rejected pricing proposal. Prices remain characters $4.99, weapons $2.99, bundle $9.99.
- `codex/docs-refresh-1208` follows that branch with the chapter, Capacitor Android and Pages guidance above, plus the platform ownership note in `LANES.md`.
- Dan still chooses the merge and audio, confirms the broader Steam-priority pause, and handles device listening/playtests, privacy checks and store steps. Nothing was merged, uploaded or submitted by Codex.

## Overnight polish (Codex, 2026-12-08)
- Added `assets/img/isle_27.png` (Meshy nano-banana, 3 credits) to the Castle Garden world-map entry, retaining the sprite-built fallback. Added `assets/audio/sfx_munch.mp3` (ElevenLabs eleven_text_to_sound_v2, 1 second, 11 billed credits) to the existing effects loader; garden treats already call `sfx('munch')`. Prompts/task and cost details: `docs/overnight-1208-assets.json`. Raw Meshy output is archived in the overnight shared directory under `pink-unicorn-1208-assets/`.
- Bonus rounds now pause with P/Escape and controller Start; the garden also pauses behind the portrait overlay. Backgrounding pauses all three playable modes. Holding a pause key no longer repeatedly toggles. Paused bonus-round sound settings now respond to taps.
- Updated privacy/support prose to reflect local saves, StoreKit product/ownership/purchase/restore requests, hosting logs, WebRTC connection codes and email support. No privacy configuration or store listing changed. **Daniel:** the existing draft `docs/app-store-listing.md` still says the app makes no network requests; reconcile that draft's privacy explanation with StoreKit before submission. Pricing was left untouched.
- Validation: `npm test` passes all 26 existing smoke cases plus the new input/clock regression checks (`tools/test-controls.js`, automatically included by Node). `tools/check.sh`, JS parse checks, asset size checks, MP3 decoding and `node tools/stage-www.mjs` passed. No native sync/build or purchase was attempted.
- Visual/device checks still needed: sandboxed WebKit screenshot evaluation failed; headless Chrome exited at launch, and the browser-access host was unavailable. Generated PNG was inspected directly and the MP3 decoded successfully, but rendered map placement, listening/volume balance, iPhone/iPad rotation and real controllers need a hands-on pass. Also test native purchase/restore and two devices on a real network.

## Combined overnight build (Claude, 2026-12-17, local branch `claude/overnight-1217`)
- `more-levels` plus #14, #15 and #16 in one local branch for a playtest. Not pushed.
- Both #14 and #16 added `sfx_munch.mp3`. This build uses #14's 2.35 s take (the one in `docs/audio-ledger.md`) at the default volume; #16's 1 s take is in git at `d22a704`, with its 0.45 volume left out because it was set for that louder file. Dan should pick by ear.
- `privacy.html` was merged by hand from both versions and **needs Dan's read before it goes live**. The 13+ wording was kept over #16's older "all ages" line. Dropped: "no third-party SDKs" (the Android app includes Google's Billing Library). `support.html` still mentions only Apple purchases.
- `sw.js` cache is v23. The pause code keeps #14's version (it also guards screen changes), which covers #16's fixes.
