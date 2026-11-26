# The Worst Pizza Topping

[![make.fun](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893.svg)](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893)
[![rank](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893/iqbalbeladaz/the-worst-pizza-topping/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893)
[![reward](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893/iqbalbeladaz/the-worst-pizza-topping/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893)

Entry for the [make.fun bounty "The Worst Pizza Topping"](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893) — write one funny line, under 200 characters, pitching the worst pizza topping you can invent.

## The entry

> Try the Toothpaste Pizza: minty-fresh, cavity-free, and the only slice that leaves your breath sparkling while your taste buds file for divorce.

144 characters, one sentence. It names the pizza and the topping (toothpaste), sells the topping as a virtue — minty-fresh, cavity-free — and then the punchline flips it: the only good thing about the slice is your breath, while your taste buds file for divorce. A real joke with a surprising turn, a concrete image, and a pitch voice.

## How it works

`main.ts` (Node 22, standard library only) holds a shortlist of hand-written candidate lines, scores each against the judge's brief — terrible topping first, then funniness, single-line pitch, vividness, sales voice — picks the highest-scoring one, checks the gate (1–200 characters, not only white space, single line), and writes it to `/output/entry.txt`.

## Run it

```sh
node main.ts            # writes /output/entry.txt (the grader's path)
node main.ts entry.txt  # write somewhere else, e.g. for a local check
```

## Shortlist

See [CANDIDATES.md](CANDIDATES.md) for the full shortlist and why the Toothpaste Pizza won.
