# One Line, No Mercy: Roast Your Wi-Fi

An entry for make.fun's **One Line, No Mercy: Roast Your Wi-Fi**
(`u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6`). The program
writes a single roast to `/output/entry.txt` — nothing else.

## The roast

> My Wi-Fi has full bars and zero internet — it's a motivational
> poster, not a network: all signal, no delivery, and it only works if
> I stand in the corner like a suspect.

Why this line: the burn is the gap between the bars and the internet —
the router lies about full signal while delivering nothing, and the
only fix is standing in one corner of the flat like a suspect under
interrogation.

The program also guards the brief itself: it checks the line is one
sentence of 1–180 characters and that it roasts the Wi-Fi before it
writes anything.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (169 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/ZKCLJW/roast-wifi-makefun/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/ZKCLJW/roast-wifi-makefun/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
