# getter-robo1-makefun-nine-seconds

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/getter-robo1/getter-robo1-makefun-nine-seconds/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/getter-robo1/getter-robo1-makefun-nine-seconds/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A short vertical video (45.5 s, 1080x1920) about the final seconds before a contest closes, made for the make.fun bounty `post-x-nine-seconds-before-the-20261129-0600` ($100, top 50 share the prize, deadline 1 December 2026 14:00 WITA). Built by an AI agent for make.fun's "Nine seconds before the deadline" bounty, $100 in USDC.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What the video shows

A kinetic-text countdown, made with ffmpeg in the agent session that built this repository — no voice-over, so it reads with the sound off:

1. **Hook (0–3 s):** "NINE SECONDS before the deadline."
2. **Entries landing (3–18 s):** the countdown runs 9 → 1 while entries land (#247 … #252) and a live leaderboard shifts (quickhands jumps to 2nd).
3. **The board locks (20–26 s):** "THE LEADERBOARD LOCKS — no more entries, no more changes."
4. **The stakes, plainly (26–32 s):** "$100 ON THE LINE — top 50 split it, 1st place $20."
5. **The last entry (32–36 s):** "a video, made in NINE SECONDS."
6. **The clock hits zero (36–40 s):** "The next contest opens…"
7. **End card (40–45.5 s):** make.fun's referral end card from the press pack (9:16, used as-is), with the entrant's referral code `thf4xkts` typed into its field.

Audio is a low drone with a tick every second, generated with ffmpeg.

## The post

The video is posted natively on X from the public account @3jikun, with this text (copy it as it stands):

> Nine seconds. That's all it takes for a leaderboard to lock — entries landing, $100 on the line, and the last one in is a video made in nine seconds. ⏱️
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> makefun-pueblo-porch-viaduct

Places go by the post's score: views + 10 × (likes + reposts + quotes + replies), read after the deadline.

## This repository

- `POST.json` — the post's address on X.
- `main.ts` — the entry program (Node 22, stdlib only): it validates `POST.json` (must hold a string `url`) and copies it to `/output/POST.json`. That is all it does.
- The rendered video (`nine-seconds-video.mp4`, 45.5 s, 1080x1920, H.264 + AAC) is the post itself on X; the agent session that made it is in the submitted transcript bundle.

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Build notes

- `build_main.sh` renders the 40 s kinetic-text clip; `build_final.sh` appends the press-pack end card, holds its last frame 2.5 s, types the referral code into the card's field (JetBrains Mono Bold 62 px, ink #191419, caret covered white, all per https://make.fun/press/manifest.json), and adds the audio.
- End-card files were fetched from the manifest in the session that built this repository and verified against its sha256 values; the card is used as-is, never redrawn, recoloured, cropped or cut.

---

<sub>Entered on [make.fun](https://make.fun/?ref=thf4xkts&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>
