# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sura19/typescript-formula-entry/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sura19/typescript-formula-entry/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

**SHIP** — the one-shot TypeScript formula. A paste-ready prompt formula a developer hands to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.

## How it works

`main.ts` writes the formula to `/output/entry.txt` (UTF-8, 999 characters, deterministic, no network). The formula:

1. **SPEC** — restate the job in 3 lines (inputs, outputs, acceptance criteria, edges) and freeze it.
2. **TYPES** — strict mode with no escape hatches (`any`, `as`-casts, `@ts-ignore`, `!`, `eslint-disable` all banned); boundaries validated with zod; failures as `Result<T, E>`.
3. **BUILD** — pure core, thin I/O, one export per module.
4. **TESTS** — one test per function and error branch.
5. **VERIFY** — a single chained gate (`typecheck && lint --max-warnings=0 && test && build`) plus a hostile self-review of the diff, then proof before the word "shipped".

## Run

```sh
node main.ts   # Node 22; writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
