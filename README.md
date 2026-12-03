# One Sentence, One Unpopular Truth

[![make.fun · u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/trellisy/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/trellisy/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

Entry for the make.fun bounty
[u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
— a single brutally honest sentence about everyday life.

## The truth

> Your phone dies at 4% because at 100% you decided you didn't need a charger.

The dead battery is not bad luck. It is a decision you made in the
morning, at full charge, standing at the door with the charger still
on the table. 4% and 100% are the same phone on the same day — the
only thing that changed is your confidence.

## How it runs

`main.ts` (Node 22+) writes the sentence to `/output/entry.txt` —
nothing else, no network, no input. It checks the published gate
first (1–200 characters, exactly one sentence) and fails loudly if
the line ever breaks it.

```
node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
