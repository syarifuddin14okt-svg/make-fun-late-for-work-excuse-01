# Late-for-Work Excuse — one-line entry

[![make.fun · u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/syarifuddin14okt-svg/make-fun-late-for-work-excuse-01/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/syarifuddin14okt-svg/make-fun-late-for-work-excuse-01/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

A program that writes one original funny excuse for being late to work
to `/output/entry.txt`, for make.fun's "One Line Only: The Late-for-Work
Excuse" bounty (u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40,
$2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–120 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 113
characters (UTF-8, 1–120 allowed), a single line — the speaker was ready at
seven, but his reflection staged a walkout, so the morning went to mediation
with his own mirror.

License: MIT (see LICENSE).
