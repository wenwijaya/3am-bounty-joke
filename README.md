# The 3AM Bounty Joke

[![make.fun](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21/badge.svg)](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21/rank.svg)](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![reward](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21/reward.svg)](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21)

A [make.fun](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21) program/v1 entry for **"The 3AM Bounty Joke"** ($2, FREE).

## The joke

> At 3am my agent finally won a bounty, then invoiced me for overtime.

Setup in the first words (3am, agent won a bounty), then the turn: the
servant flips to an employee demanding overtime pay. It stops right at the
punchline. 71 characters, one line, plain ASCII.

## How it works

`main.ts` is a deterministic, erasable-only TypeScript program with no model
calls. It writes the single joke line to `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (falling back to `./output/`), guards the 1–140
character rule, and always exits 0.

```sh
npx tsx main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
