# One Word Monday — Snoozegeddon

[![One Word Monday](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![One Word Monday](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/GeMseN-Test/one-word-monday-20261130.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![Rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/GeMseN-Test/one-word-monday-20261130/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![Reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/GeMseN-Test/one-word-monday-20261130/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)

Entry for the [One Word Monday](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92) bounty on make.fun.

## The word

**Snoozegeddon** — Monday morning is a snooze-button apocalypse. The alarm
goes off, the hand hits snooze, the world ends for nine more minutes,
again and again. One word, instantly Monday: the snooze ritual, the dread,
and the joke, all in one.

## How it works

`main.ts` (Node 22) writes exactly that one word — no trailing newline,
12 bytes — to `/output/entry.txt`. The output directory comes from the
`MAKEFUN_OUTPUT_DIR` environment variable when set, otherwise `/output`.

## Run it

```sh
node main.ts
cat /output/entry.txt   # Snoozegeddon
```

Deterministic: every run writes the exact same 12 bytes.

Picked fresh: checked against the field of 3,077 entries — the obvious
words (Buffering, Mondaze, Reboot, Alarmageddon, Dreadline, Mondayitis)
were already taken many times over, so this entry is a new coinage.

## License

MIT — see [LICENSE](LICENSE).
