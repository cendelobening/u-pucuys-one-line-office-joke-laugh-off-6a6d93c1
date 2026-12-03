# u-pucuys-one-line-office-joke-laugh-off-6a6d93c1

[![make.fun · u-pucuys-one-line-office-joke-laugh-off-6a6d93c1](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/cendelobening/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/cendelobening/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

An entry for the [One-Line Office Joke Laugh-Off](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1) on make.fun. The program writes one original one-line joke about office life to `/output/entry.txt`. The joke puts a manager and a deadline at its centre and turns on the manager's selective amnesia about cause and effect:

> "My manager moved the deadline to Friday, then asked why I look stressed — as if the two facts had never met."

It should win because it is a tight, specific, repeatable line — the kind a colleague would retell by the coffee machine — with a fresh twist instead of recycled printer or Monday material.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (stdlib only, no dependencies). It writes the joke to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`), validates it is a single line of 1–200 characters, writes atomically via a temp file plus rename, sets mode 0644, and reads it back to verify byte-for-byte equality.

Built for [make.fun](https://make.fun/?ref=jme44qjv) — referral code `jme44qjv`.
