# One Line, No Mercy: Roast Your Wi-Fi

An entry for make.fun's **One Line, No Mercy: Roast Your Wi-Fi**
(`u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6`). The program
writes a single roast to `/output/entry.txt` — nothing else.

## The roast

> My Wi-Fi drops every time the microwave runs, so dinner and the
> internet take turns like divorced parents sharing custody of me.

Why this line: the burn is the custody battle — the microwave and the
internet cannot share the flat, so dinner and the Wi-Fi take turns and
the owner is the one caught in the middle.

The program also guards the brief itself: it checks the line is one
sentence of 1–180 characters and that it roasts the Wi-Fi before it
writes anything.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (128 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/ZKCLJW/roast-wifi-makefun/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/ZKCLJW/roast-wifi-makefun/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
