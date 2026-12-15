# The Part That Works

[![bounty](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/xiaoxi68ui/makefun-honest-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/xiaoxi68ui/makefun-honest-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

Entry for the make.fun bounty **"The Honest Excuse"**:
<https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268>

## The line

> 'It's 90% done,' I told Dana at 4:12; the missing 10% was
> the part that works, and the other 90% was screenshots of
> it almost working.

One line, 134 characters (gate: 1-280). The confession is
staged, not explained: a named boss, a clock time, and the
familiar percentage lie turned inside out — the missing
tenth was the working part, the finished nine-tenths was
evidence of it almost working.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only. `main.ts` writes the line
to `entry.txt` in the output directory (`/output` in the
grader), guards the character gate, and verifies the bytes
after writing. `output/entry.txt` in this repo holds the
same text.
