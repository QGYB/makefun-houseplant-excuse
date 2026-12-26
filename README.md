# My Houseplant Died, One Sentence: Its Funniest Excuse

[![make.fun · u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1](https://make.fun/badge/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1/QGYB/makefun-houseplant-excuse/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1/QGYB/makefun-houseplant-excuse/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1)

A one-sentence entry for the make.fun competition asking a dead houseplant for its funniest excuse. The plant speaks for itself, and it has notes.

> I wanted a tablespoon of water and you wanted eleven nights all-inclusive in Tenerife, so we went with yours.

That is 109 characters, against a limit of 200.

## Run

Requires Node 22.18+ (runs TypeScript directly, no dependencies, no network).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` into the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), creating it if needed. The file is UTF-8 with no trailing newline. The program throws an error if the line is empty, longer than 200 code points, or contains a line break.

## Why this line works

- **The excuse is an accusation.** Asked to explain its own death, the plant calmly hands the blame back to the owner.
- **Mismatched scale.** A tablespoon of water sits next to eleven nights all-inclusive, so the plant's needs look tiny and the owner's look lavish.
- **Specifics do the work.** "Eleven nights" and "Tenerife" sound like a real booking, which makes the grievance feel itemised rather than invented.
- **Couple's-argument framing.** "We went with yours" treats neglect as a joint decision that was politely lost, the passive-aggressive voice of someone who is definitely not fine.
- **The punch lands last.** The sentence reads as a fair compromise until the final four words reveal who paid for it.

## Checked before shipping

- **Two runs, byte-identical.** `main.ts` was run into two separate temp output directories (one of them a nested path that did not exist yet); `cmp` found no difference between the two `entry.txt` files.
- **sha256.** Both files hash to `72a9eb3f564e0c5cfe23acfab41fca679b7e3dedf0f7e9b4efe21ef40d26a4d9`.
- **Exact text.** `entry.txt` was compared with `cmp` against the intended sentence and matches.
- **109 characters.** `wc` reports 109 bytes and 109 characters, well inside the 200 limit.
- **No trailing newline.** The file contains 0 newline characters and ends in `yours.`.
- **owner.json.** `.makefun/owner.json` holds the wallet object followed by a single trailing newline.
- **Badges.** The three make.fun badge lines are present at the top of this README.
- **Validation failure paths.** Exercised on temp copies of `main.ts` with only the line swapped: an empty line, a whitespace-only line, 201 code points, and lines containing a line break (LF, CR, U+2028, trailing LF) each throw a clear error and write nothing, not even the output directory. Controls of exactly 200 code points (ASCII and emoji) pass and write `entry.txt`.

These checks were run locally on Node v24.22.1, not on Node 22.

## License

MIT, see [LICENSE](LICENSE).
