# Audio ledger

One row per generation: what was made, with which model, and what it cost. Append new batches at the bottom.
All files are AI-generated (ElevenLabs) and stored as mp3, 44.1 kHz stereo, 96 kbit/s, like the rest of `assets/audio`.
Earlier audio (the first 232 files) was made with `tools/gen.py` and is summarised in `NEXT-STEPS.md`; it has no per-file rows.

## 2026-12-06: walk, map, shop and boss songs, four effects, two ambience beds

Made through the ElevenLabs connector, in the flow "Pink Unicorn audio 2026-12-06" (`pBIunlamy8P7zhNiwO7h`).
One take each, no retries. "Credits" is the price the connector reported for that generation.

| File | Kind | Model | Credits | Generation id | Raw | After processing |
| --- | --- | --- | ---: | --- | --- | --- |
| `music_walk.mp3` | music | `eleven_music_v2_5` | 899.8 | `YKegRhywp2AbqUUWWG2J` | 120 s | 118 s (silence trimmed from both ends) |
| `music_map.mp3` | music | `eleven_music_v2_5` | 899.8 | `DeHSwRyrLoBkqRCP1XLM` | 120 s | 120 s |
| `music_shop.mp3` | music | `eleven_music_v2_5` | 899.8 | `oUhMRTLCelCxuhlpIbh2` | 120 s | 120 s |
| `music_boss2.mp3` | music | `eleven_music_v2_5` | 899.8 | `jClOkpKub689V06iJhAI` | 120 s | 120 s |
| `music_boss3.mp3` | music | `eleven_music_v2_5` | 899.8 | `Fu44kwcD0vNIMO03pIcD` | 120 s | 120 s |
| `sfx_munch.mp3` | effect | `eleven_text_to_sound_v3` | 16.665 | `bSNzrSOr4zFVtRQ1kJJJ` | 3 s | 2.35 s (tail silence cut) |
| `sfx_chime.mp3` | effect | `eleven_text_to_sound_v3` | 16.665 | `mU5zlDRN7T7FYWrdpUAm` | 2 s | 1.15 s, +5 dB |
| `sfx_pause.mp3` | effect | `eleven_text_to_sound_v3` | 16.665 | `XsnGJDJUOBSwmkaxRfCy` | 1 s | 0.8 s |
| `sfx_buy.mp3` | effect | `eleven_text_to_sound_v3` | 16.665 | `KeAT3mU4PmDjtCbkP2Pv` | 3 s | 2.3 s |
| `amb_meadow.mp3` | ambience | `eleven_text_to_sound_v3` | 16.665 | `AgjuQCtFa7J3aSEcfcyu` | 30 s | 28 s loop (last 2 s crossfaded into the first 2 s), +8 dB |
| `amb_snow.mp3` | ambience | `eleven_text_to_sound_v3` | 16.665 | `AAyZ1VTkGH8Lhf3T4vFF` | 30 s | 28 s loop (same crossfade), +9 dB |
| (no file) vocals check, 5 songs | transcription | `eleven_scribe_v1` | 5 x 660 = 3,300 | `E9vBMYJsHAR22ljasAek`, `t5N2DJ5V9xXZmKEfHHjx`, `FSwX2edaeogBMNIM6J9m`, `IVgYPcXWmUiS7zoUVaR2`, `a8n2gCy6mA3POR6QCvcv` | | every transcript came back empty |

**Totals as reported per generation:** music 5 x 899.8 = 4,499; effects and ambience 6 x 16.665 = 100; transcription 3,300. Sum 7,899.

**This batch went over its 6,000-credit cap.** The 11 audio files cost 4,599. The overrun is the vocals check: the price
estimate for one transcription said 40 credits, the run charged 660, and all five were started together before the
first charge was seen. Next time: run one, read the charge, then decide on the rest (or skip the transcription and listen).

**Account counter (`character_count` of 221,478):** 41,654 before the first generation; 56,828 after the last one, a
rise of 15,174. That is 7,275 more than the 7,899 reported above. It was 53,396 right after the last job was started and
kept rising with nothing of this batch running, so either something else was using the account at the same time or
the real charges differ from the reported ones (the music estimate said 1,650 a song, the run said 900). Not resolved;
check the usage page on elevenlabs.io.

Price estimates differed from the charges both ways: music 1,650 estimated / 900 reported, effect 55 / 17, transcription 40 / 660.

Notes on the takes (measured with ffmpeg; nobody has listened to them yet):
- The music node ran with "Instrumental: Off, Lyrics: auto" (the connector has no switch for it); the prompts asked for
  instrumental only. The transcription found no words in any of the five songs.
- `music_walk` is quieter than the other songs (mean -22.7 dB, the others -14 to -17 dB) and has a real ending, so the loop
  restarts like a song starting over. `music_boss2` starts softer for its first 30 s (-20 dB, then -15 dB).
- The four other songs do not fade out; their loop point is a plain cut at 120 s.
- Both ambience beds came out very quiet (mean about -47 dB) and were raised to sit near `amb_breeze` (-39 dB).
- The untouched downloads are outside the repo: `/Volumes/T7/MacBookProjects/projects/unicorn-audio-raw-1206/`.
