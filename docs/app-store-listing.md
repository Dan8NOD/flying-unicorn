# App Store listing: Pink Winged Unicorn 1.0 (draft for Dan to check)

Paste these into App Store Connect. Character counts are checked against Apple's limits (name and subtitle 30, keywords 100, promotional text 170).
Version 1.0 is **free to download with optional one-time in-app purchases** (decided by Dan on 2026-11-06). All 27 chapters are free, and the ring looks are still earned with rings.

## App information

| Field | Value |
|---|---|
| Name on the App Store | **Pink Winged Unicorn** (Dan reserves it when he creates the app record) |
| Name under the home-screen icon | Pink Unicorn |
| Bundle ID | `com.dancruz.pinkunicorn` |
| Version / build | 1.0.0 (2). Build 1 was already uploaded (PR #5); build 2 has the 2026-11-26 prices and asks the App Store what is owned at every launch. |
| Primary category | Games, then the Action subcategory |
| Secondary category | Games, then the Casual subcategory |
| Kids Category | **None.** Dan decided on 2026-11-17 that this is not a kids' app: it is sold to ages 13 and up, like Fat Cat Cruz. |
| Price | Free, with in-app purchases |
| Privacy Policy URL | https://dan8nod.github.io/flying-unicorn/privacy.html |
| Support URL | https://dan8nod.github.io/flying-unicorn/support.html |
| Marketing URL | https://dan8nod.github.io/flying-unicorn/ |
| Copyright | 2026 Dan Cruz |

The Privacy and Support URLs go live only after this PR is merged into `more-levels`, the branch GitHub Pages serves.

**Checked 2026-12-04: the live privacy page is out of date.** GitHub Pages serves `more-levels`, and the live `privacy.html` is the same as `more-levels`, not as this branch. It differs in three paragraphs: it says Pink Unicorn "is made for all ages, including young children" (this branch: "rated 13+ on the App Store and is not directed at children"), and it names only Apple for purchases and network use (this branch adds Google Play). The Settings → Privacy policy button on iOS and the web opens this live page, so until the PRs are merged into `more-levels`, the button shows the old "young children" text. #5 (`store/rating-13-plus`, into `more-levels`) alone brings the 13+ wording; the Google Play purchases line comes with #7, which reaches `more-levels` through #6. #8 and #9 contain both. Before submitting: merge at least #5 (better, the whole stack: #2, #5, #6, #7, #8, #9), wait for Pages to rebuild, then open the live page and check it has the 13+ wording and, once #7 is in, the Google Play purchases line.

## App Privacy ("nutrition label")
- **Data collection:** answer "No, we do not collect data from this app". The label then shows "Data Not Collected".
- **Tracking:** none. The privacy manifest (`ios/App/App/PrivacyInfo.xcprivacy`) says the same.
- **Why that is true:**
  - Progress and settings are saved only in the app's local storage.
  - The app makes no network requests. All art and audio are bundled.
  - The web-only "2 Devices" mode, which uses Google STUN, is hidden in the app (`NATIVE_APP` in `game.js`).

## Age rating questionnaire
- **Cartoon or Fantasy Violence: Infrequent/Mild.** You throw pony-dust stars at cartoon saucers, and bosses are "cheered up", not killed.
- **Everything else: None,** including realistic violence, horror and fear themes, and mature themes.
- **Other questions:**
  - Unrestricted web access: No.
  - User-generated content or chat: No.
  - Gambling or contests: No.
  - Loot boxes: No.
- **Made for Kids:** No.
- **Rating: 13+** (Dan, 2026-11-17: same audience as Fat Cat Cruz and the other games). The answers above would give 4+ on their own, so pick 13+ with the questionnaire's "Age Rating Override" (raise to a higher rating) instead of changing the honest answers.

## English (U.S.)

- **Name** (19): `Pink Winged Unicorn`
- **Subtitle** (27): `Magic unicorn sky adventure`
- **Promotional text** (156): `Fly a pink unicorn through 27 magical chapters, throw pony-dust stars and cheer up grumpy saucer bosses. Play alone or with a friend. No ads, works offline.`
- **Keywords** (97): `pegasus,mermaid,rainbow,flying,shooter,wings,cute,magic,fairy,pony,family,2 player,offline,arcade`

**Description:**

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
> • Easy mode and instant retry, so younger players can finish the story too
>
> PLAY TOGETHER
> Two players on one screen: one flies the unicorn and the other flies her mermaid best friend. You can share a touch screen or use two game controllers.
>
> NO ADS, NO SUBSCRIPTIONS
> All 27 chapters are free. Optional new characters and weapons are one-time purchases behind a grown-ups check, and Restore Purchases brings them back. No ads, no accounts and no tracking. The whole game works offline.

## Screenshots (made 2026-12-04, in `previews/app-store/`)
Three landscape sets, 6 screenshots each in the same order, JPEG without alpha, each under 1.5 MB:

| Folder | Size | Apple's display class | Why |
|---|---|---|---|
| `previews/app-store/iphone-6.9in-2868x1320/` | 2868 × 1320 | iPhone with Dynamic Island (large) | Highest iPhone resolution |
| `previews/app-store/iphone-6.3in-2622x1206/` | 2622 × 1206 | iPhone with Dynamic Island (medium) | Apple's screenshot page lists this class under "Required device sizes" (its notes contradict that, so upload both iPhone sets) |
| `previews/app-store/ipad-13in-2752x2064/` | 2752 × 2064 | iPad 13" | Required: the app runs on iPad (`TARGETED_DEVICE_FAMILY = 1,2`) |

Order: 1 lantern dragon (Sakura Valley), 2 boss fight (Moon Saucer), 3 thunderstorm (Storm Fortress), 4 the Coral Reef ride, 5 the world map, 6 two players on one screen.

- **How they were made:** the game in headless Chrome, with a stand-in for the Capacitor bridge so the screens match the app (no "2 Devices" row, touch hints), steered by an autopilot that moves the unicorn the way a finger does. Each picture is the game's own 1920 × 1080 canvas frame, **enlarged** to fit: about 1.22× on iPhone 6.9" (game area 2346 × 1320), 1.12× on iPhone 6.3" (2145 × 1206) and 1.43× on iPad 13" (2752 × 1548). They are therefore a little softer than native captures at those sizes. The game keeps 16:9, so on iPhone it is centred with plum side bars and on iPad with bars above and below, in the page's own background colour (`#2a0f3d`). That is how the app fills those screens (the canvas has `max-width`/`max-height` on a `#2a0f3d` page in `index.html`), but on iPad the bars take 516 of the 2064 rows (25%) of every shot, which is weak for marketing.
- **Not** captured in the iOS Simulator or on a device. For sharper, native-resolution captures (most worth it for iPad, where a quarter of each shot is bars), run the iPhone 17 Pro Max, iPhone 17 Pro and iPad Pro 13" simulators and press ⌘S on the same six scenes, or ask Asset Forge for iPad marketing shots that fill the frame.
- No device frames, captions, prices or other companies' names. The paid shop pages are left out on purpose (the Android build has them switched off, and the screenshots are shared with Google Play).

## In-app purchases (all non-consumable; Dan creates them in App Store Connect)
Prices follow `docs/product-sheet.md` (2026-11-26: every product between $2 and $10). That sheet also has each product's display name and description. If the products already exist in App Store Connect at the 2026-11-06 prices, change the weapon and bundle prices there; the IDs stay.

| Reference name | Product ID | Price |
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

- Each product needs a display name and a description (both in `docs/product-sheet.md`) and a review screenshot of its shop page. Turn Family Sharing on for each.
- Selling needs Apple's Paid Apps agreement. Dan enters the banking and tax details himself.
- Attach all nine products to the version before submitting. A first in-app purchase is reviewed together with the app.
- Privacy label stays **Data Not Collected**: Apple handles payment, and we receive nothing about the buyer.

## App Review notes (paste into "Notes")
> Pink Winged Unicorn is a free, offline side-scrolling flying game with optional one-time in-app purchases. There is no sign-in, no ads and no data collection; the only network use is StoreKit. To test purchases: tap Shop at the top left of the title screen, then Characters or Weapons. Tap an item and answer the grown-ups times-table question to reach the Apple purchase sheet. Restore Purchases is at the bottom right of those pages. Controls: drag anywhere to fly, double-tap to dash, and tap the Sparkle Meter when it is full to clear the screen. Easy mode (title screen, bottom left) gives extra lives. To jump to any unlocked chapter, tap the "Map" bar on the title screen. Game controllers are supported.

**Sign-in required: No.** Leave the demo account empty.
