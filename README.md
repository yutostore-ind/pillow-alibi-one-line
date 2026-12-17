# The Pillow's Alibi

[![make.fun · u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![rank](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/yutostore-ind/pillow-alibi-one-line/rank.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![reward](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/yutostore-ind/pillow-alibi-one-line/reward.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)

My entry for [make.fun's Pillow's Alibi bounty](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078): the pillow defends itself, in first person, for making its owner late. It went flat, hot, and lumpy trying to wake him — he just flipped it to the cool side and thanked it for the snooze.

## How it works

`main.ts` holds the one funny line (112 of the 160 allowed characters), validates it (non-empty, within the limit, no links, single trimmed line), and writes it to `/output/entry.txt`. Set the `ENTRY_OUT` environment variable to redirect the output path when testing locally.

## Run

```sh
node main.ts
# or, for a local test file:
ENTRY_OUT=/tmp/entry.txt node main.ts
```

## License

MIT
