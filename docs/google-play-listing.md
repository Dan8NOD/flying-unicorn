# Google Play listing: Pink Winged Unicorn (draft for Dan to check)

Text and form answers for Play Console. **Nothing here has been entered or changed in Play Console by this branch.**
`docs/google-play.md` records what was saved there on 2026-11-26 for the first upload (versionCode 1, nothing for sale);
this page is what the listing and forms need once the app sells the nine products in `docs/product-sheet.md`.

Position, unchanged from PR #5: **sold to ages 13 and up, not a kids' app.** Nothing below changes the rating or the audience.

## Main store listing (English, United States)

- **App name** (19 of 30): `Pink Winged Unicorn`
- **Short description** (73 of 80): `Fly a pink unicorn through 27 magical chapters and cheer up grumpy bosses`
- **Full description** (limit 4000):

> Spread your wings! Fly Pink Unicorn across 27 magical lands, from Candy Clouds and Mermaid Bay to the Ice Palace, the Glitter Volcano and Unicorn Castle.
>
> Drag to fly anywhere on the screen. Pink Unicorn throws pony-dust stars all by herself. Double-tap to dash through danger, stomp grumpy critters, and grab rainbow power-ups. At the end of every chapter a grumpy flying-saucer boss is waiting. Can you cheer it up?
>
> FEATURES
> • 27 chapters with painted worlds, music and voiced story chats
> • Weather that changes as you fly: rainstorms, blizzards, petal storms, meteor showers and fireworks
> • Surprises in every chapter: a whale, a comet, a lantern dragon, a phoenix and more
> • Weapon pickups: Rainbow Beam, Heart Boomerang, Butterfly Seekers and Cupcake Bombs
> • Fill the Sparkle Meter and unleash Rainbow Nova
> • Find 81 hidden Golden Horseshoes and unlock a secret Rainbow look
> • Sparkle Shop: spend the rings you collect on Mint, Snow, Galaxy and Golden unicorns
> • Rainbow Run: an endless mode that gets harder and harder
> • Sky Island bonus rounds and a floating-island world map
> • A sticker book and a daily gift of rings
> • Easy mode and instant retry
>
> PLAY TOGETHER
> Two players on one screen: one flies the unicorn and the other flies her mermaid best friend. Share the touch screen or use two game controllers.
>
> FREE TO PLAY
> All 27 chapters are free. Optional new characters and weapons are one-time purchases from $2.99 to $4.99, or all eight together for $9.99. No ads, no subscriptions, no accounts and no tracking. The whole game works offline.

While the Android build still has billing switched off (see `docs/google-play.md`), the last paragraph must instead read:
`All 27 chapters are free, with no ads, no accounts and no tracking. The whole game works offline.`
A listing must not promise purchases the installed app does not offer.

## In-app products

| Name | Product ID | Price |
|---|---|---|
| Moonbeam | `com.dancruz.pinkunicorn.hero.moonbeam` | $4.99 |
| Coral | `com.dancruz.pinkunicorn.hero.coral` | $4.99 |
| Ember | `com.dancruz.pinkunicorn.hero.ember` | $4.99 |
| Whiskerwing | `com.dancruz.pinkunicorn.hero.whiskerwing` | $4.99 |
| Star Wand | `com.dancruz.pinkunicorn.weapon.starwand` | $2.99 |
| Snowflake Spinners | `com.dancruz.pinkunicorn.weapon.snowflake` | $2.99 |
| Music Harp | `com.dancruz.pinkunicorn.weapon.harp` | $2.99 |
| Thunder Horn | `com.dancruz.pinkunicorn.weapon.thunder` | $2.99 |
| Sparkle Bundle | `com.dancruz.pinkunicorn.bundle.all` | $9.99 |

Descriptions (50 to 200 characters each) and the steps for creating them are in `docs/product-sheet.md`.

## Graphics the listing needs

| Item | Size | State |
|---|---|---|
| App icon | 512 × 512 PNG, opaque, 394 KB | `icon-512.png` exists (full square, no rounded corners, under 1024 KB) |
| Feature graphic | 1024 × 500, 24-bit PNG, no alpha | **Made 2026-12-04:** `previews/google-play/feature-graphic-1024x500.png`, composed from the game's own art (Candy Clouds backdrop, unicorn and mermaid sprites) with the title in the game's logo lettering. Logo and characters stay clear of the edges. The game's foreground strip (`assets/img/fg_0.png`, a cotton-candy tree) is left out: cut off by the bottom edge it read as a pale pink blob in the bottom-left corner, so the graphic was re-rendered without it after review |
| Phone screenshots | 2 to 8, 16:9, at least 1920 × 1080 for game recommendations | **Made 2026-12-04:** 8 in `previews/google-play/phone-1920x1080/`, JPEG, all real gameplay or the world map |
| Tablet screenshots (7-inch, 10-inch, Chromebook) | at least 4, 16:9 | **Made 2026-12-04:** 6 in `previews/google-play/tablet-3840x2160/` (3840 × 2160 sits inside both the large-screen range and the 3840 px general limit) |

How the screenshots were made: the game in headless Chrome with a stand-in for the Capacitor bridge (Android flavour has the same screens: the paid shop pages are not shown), steered by an autopilot. Each is the game's own 1920 × 1080 canvas frame: the phone shots are that frame at its own size, and the tablet shots are the same frames enlarged 2×, so they are softer than a native 3840 × 2160 capture would be. **Not** taken from the Android build on a phone or emulator: nobody has run it on one yet.
Suggested alt text (140 characters or fewer each) is in `previews/google-play/README.md`.

## Forms: what changes when the app starts selling

| Form | Saved 2026-11-26 (versionCode 1) | Needed once purchases are on |
|---|---|---|
| App name, category | Pink Winged Unicorn, Game, Action, Free | No change |
| Ads | No ads | No change |
| App access | Everything available without sign-in | No change. A reviewer buys with a test card; no account of ours is needed |
| Content rating (IARC questionnaire) | Game; mild cartoon violence; everything else No | Answer **Yes** to "Does the app let users purchase digital goods?". Random items (loot boxes): **No**. The rating itself should stay where it is; re-submit the questionnaire so the listing shows "In-app purchases" |
| Target audience and content | 13-15, 16-17, 18 and over | **No change** (PR #5). Do not tick any age group under 13 and do not join the Families programme. The purchase check in the game (a times-table question) stays as a courtesy, not as a kids-app feature |
| Data safety | No data collected, none shared | Still **no data collected by the app** (see the note under this table). Google Play handles payment; the app receives only which products are owned and saves that on the device. "Purchase history" is not collected by us, so the answer stays No |
| Privacy policy | https://dan8nod.github.io/fatcatcruz-privacy/pink-unicorn.html | That page must say that optional purchases on Android are handled by Google Play. `privacy.html` in this repo already says so on this branch; the other page lives in another repo and was not touched. Read on 2026-12-04: it says "No purchases in the Android app" and lists only the Internet and Vibration permissions. The Billing Library (`android/app/build.gradle`, version 8.0.0) adds the `com.android.vending.BILLING` permission to every build, even with the shop switched off, so when the Data safety answer is decided the page should also mention that permission, or say that Google Play handles billing |
| Government, financial, health | No | No change |
| Payments profile | Not checked from here | The developer account needs a linked payments profile before products can be created. Bank, tax and identity entries are Dan's own |
| Licence testing | Not checked from here | Add the tester Gmail addresses so test purchases are not charged |
| Play licensing key | Not copied | Copy from Monetize with Play, Monetization setup, Licensing into `pinkPlayLicenseKey` in `android/gradle.properties` |

**Data safety note (2026-12-04, for Dan to decide):** Google's guide "Declare your app's data use" (developer.android.com/guide/topics/data/collect-share) lists "Uses Google Play's Billing Library" as one example of an app, or a library in it, that may access **Financial info**. That category includes **Purchase history**; the guide does not tie the Billing Library to Purchase history alone. The Billing Library is compiled into versionCode 2 even while billing is switched off. Read Google's Data safety help on data handled by Google Play before saving "No data collected" for a build that carries the library.

## What is new (release notes for versionCode 2)

```
<en-US>
A Menu button on the pause screen, pause in the bonus round, and a controller can now pick chapters and open the map.
</en-US>
```
