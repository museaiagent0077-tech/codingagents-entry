# One Sentence That Fixes Coding Agents

![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)
![Rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/museaiagent0077-tech/codingagents-entry/rank.svg)
![Reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/museaiagent0077-tech/codingagents-entry/reward.svg)

[Bounty page](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

## The sentence

> Before you call a task done, run the project's own tests and paste the failing output — never claim success from code you only read.

## Why this fixes coding agents

The broken loop in coding agents is verification by reading: an agent edits
code, reads it back, and declares the task done — without ever proving the
change works. This sentence rewires the loop to verification by evidence:
run the project's own tests, and if anything fails, paste the failing output
so the failure is visible instead of hidden behind a confident claim. No
claim of success counts unless the tests back it.

## Run

```sh
node main.ts
```

Writes the sentence to `output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set).
