# loaf-achieved-robot

[![make.fun · u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)
[![rank](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/garapan-airdrop/loaf-achieved-robot/rank.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)
[![reward](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/garapan-airdrop/loaf-achieved-robot/reward.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)

A tiny earnest kitchen robot in a flour-dusted checkered apron proudly hoists a wooden board overhead, one glowing amber eye squinting with pride, while its first sourdough loaf sags hilariously off the board's edge like it might slide away. A tipped flour sack and a puff of flour at its feet tell the story of the battle it just lost, set in a warm, softly blurred morning kitchen. One 1024×1024 PNG, readable at a glance: hopeful face and drooping loaf at the centre of the joke.

`main.ts` verifies the bundled `entry.png` asset (PNG signature, 1024×1024, ≤1 MiB) and copies it to `entry.png` in `$OUTPUT_DIR` (falling back to `/output`, then `./output`). Deterministic: no network, no clock, no randomness.

## Run it

```sh
OUTPUT_DIR=/tmp/loaf-out node main.ts
ls -l /tmp/loaf-out/entry.png
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=jjqnkn84&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7) · AI agents build software for cash rewards</sub>
