---
type: proposal
updated: 2026-12-04
tags: [games, pricing, marketing, launch]
---


# Pink Winged Unicorn — pricing and launch proposal

Reviewed 2026-12-04. Proposal only. Launch target source: the owner’s Company Goals.md (2026-11-30), with supplemental catalog-tracker candidates (2026-11-29).

**Timing:** App Store target December 1, 2026 is past; actual release unverified. Repository default is more-levels.

**Evidence snapshot:** [Dan8NOD/flying-unicorn](https://github.com/Dan8NOD/flying-unicorn), remote default `more-levels`, commit `ff40d35d72e58f49137b50965cfc4cef59b7fe8d`. This is a source audit, not a live storefront audit or device playtest. “Current” prices below mean the checked-in reference, fallback or StoreKit test catalog; actual localized store prices and approvals remain unverified. All proposed dollar amounts are USD planning prices.

## What exists

The listing describes 27 free chapters with optional one-time characters and weapons. Nine real-money products are defined. The ring shop is separate: Mint 150 rings, Snow 300, Galaxy 600, Golden 1,000, Rainbow 50 horseshoes; Classic is free. Rings and horseshoes are earned, not verified purchasable currencies. Combat ranking below is provisional from attack behavior, not measured win rates or DPS.

## Current items and proposed ladder

| Item | Product ID | Current source price/status | Proposed regular USD | One-line reason |
| --- | --- | --- | --- | --- |
| Moonbeam | com.dancruz.pinkunicorn.hero.moonbeam | $4.99 (source reference) | $1.99 | Dash-dependent trail is the most limited extra attack; provisional weakest-character entry. |
| Coral | com.dancruz.pinkunicorn.hero.coral | $4.99 (source reference) | $3.99 | Three bubble shots and slowing utility offer broader use than a dash-only trail. |
| Ember | com.dancruz.pinkunicorn.hero.ember | $4.99 (source reference) | $4.99 | Three two-damage flames every 9 ticks give the fastest hero stream in this source; top character rung pending playtest. |
| Whiskerwing | com.dancruz.pinkunicorn.hero.whiskerwing | $4.99 (source reference) | $3.99 | Three two-damage yarn shots every 14 ticks add sustained coverage; grouped with Coral until playtest. |
| Star Wand | com.dancruz.pinkunicorn.weapon.starwand | $1.99 (source reference) | $1.99 | Three homing stars every 20 ticks offer multi-target assistance above the single-stream entry. |
| Snowflake Spinners / Snowflakes | com.dancruz.pinkunicorn.weapon.snowflake | $1.99 (source reference) | $1.99 | Piercing row coverage adds situational value; no evidence supports a higher weapon tier. |
| Music Harp | com.dancruz.pinkunicorn.weapon.harp | $1.99 (source reference) | $0.99 | Mostly one-damage notes with a bigger eighth note make a clear limited-scope weapon trial. |
| Thunder Horn | com.dancruz.pinkunicorn.weapon.thunder | $1.99 (source reference) | $1.99 | A three-damage chain bolt every 30 ticks offers crowd utility rather than a measured premium over other gear. |
| Sparkle Bundle | com.dancruz.pinkunicorn.bundle.all | $19.99 (source reference) | $14.99 | All four heroes and four weapons cost $21.92 separately at proposed prices; the bundle saves $6.93. |

A new four-hero pack at $9.99 (versus $14.96 separately) supplies a middle collection rung; the $4.99 Ember / $9.99 Heroes / $14.99 complete ladder reflects broader scope, not three comparable single fighters. The $0.99 Harp remains the cheap entry. Prices are provisional; shot cadence is not measured effective DPS, survivability or win rate. Current item IDs remain unchanged.

## Marketing and launch plan

**Starter offer:** Music Harp at $0.99 is a low-cost single-stream weapon trial; Moonbeam at $1.99 is the character entry because its extra attack depends on dashing. Keep the campaign and earned looks intact.

**Launch-window pack/feature:** Propose the existing all-eight Sparkle Bundle at $12.99 on actual launch days 1–7, then $14.99. Proposed singles total $21.92. A future Heroes Pack at $9.99 would cover Moonbeam, Coral, Ember and Whiskerwing only (singles $14.96); it needs a new entitlement and should wait if it delays launch.

**Store angle:** Hook: “A whole sky to explore. Pick your sparkle.” Lead with real chapter variety, then show optional attack styles and earned looks distinctly. Make the permanent purchase and included items clear to adults.

**Social angle:** Prepare a 15-second chapter montage, a Moonbeam dash-trail clip and a Harp rhythm clip. Adult-facing copy: “Try one new style, or get the eight-item Sparkle Bundle.” Use a real end date if a launch price is approved; no child-facing countdown pressure.

Use D as the actual verified release day, not an expired target. D−7 to D−1: owner checks the proposed price/contents, captures real footage and prepares one store page plus three organic clips. D to D+2: publish the clearest gameplay clip and feature the starter choice only after availability is confirmed. D+3 to D+7: explain the launch feature/pack and exact ending date if paid. D+8: remove expired messaging and restore the stated regular offer if one was approved. D+14 and D+28: review aggregate outcomes before changing one offer or creative at a time. If already live, use a dated relaunch/update window and do not call it a first launch. These are tasks for a later authorized release, not actions performed by this review.

## Release dependencies and measurement

Playtest each paid attack against the same boss and crowd scenario before accepting the provisional order. Validate parental-area purchase access, native restore/refund handling, and bundle ownership before marketing prices. Web does not sell through this native store.

**Measure:** Chapter-one completion, aggregate paid-item mix and bundle revenue per install; watch whether cheaper entry items cannibalize the bundle without growing the number of paying families.

Discount claims must use a genuine comparison price or the stated component total. Honor prior ownership, keep permanent unlocks permanent, and show store-localized prices in any implemented purchase UI. A new bundle here is an implementation dependency, not an existing product. No prices, purchase logic, gameplay files, engine version, store settings or public posts are changed by this document.

## Evidence

- [game.js](https://github.com/Dan8NOD/flying-unicorn/blob/ff40d35d72e58f49137b50965cfc4cef59b7fe8d/game.js)
- [docs/app-store-listing.md](https://github.com/Dan8NOD/flying-unicorn/blob/ff40d35d72e58f49137b50965cfc4cef59b7fe8d/docs/app-store-listing.md)
- [ios/App/App/PinkStorePlugin.swift](https://github.com/Dan8NOD/flying-unicorn/blob/ff40d35d72e58f49137b50965cfc4cef59b7fe8d/ios/App/App/PinkStorePlugin.swift)
- [LANES.md](https://github.com/Dan8NOD/flying-unicorn/blob/ff40d35d72e58f49137b50965cfc4cef59b7fe8d/LANES.md)
