import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula — "SHIP".
// A paste-ready formula a developer hands to an AI coding agent to ship a
// clean, zero-bug TypeScript app in one shot. Written from scratch for
// competition u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.
const FORMULA = [
  "SHIP: one-shot TypeScript formula. Fill [BRACKETS].",
  "ROLE: senior staff TS engineer. Build [APP] for [USER] to [JOB] on [STACK].",
  "1 SPEC: inputs, outputs, acceptance criteria, edges (empty, huge, hostile), 3 lines. Freeze it.",
  "2 TYPES: strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes. Ban any, as-casts, @ts-ignore, !, eslint-disable. Validate boundaries with zod; states/errors as discriminated unions; failures return Result<T,E> with code+message - never throw across a boundary.",
  "3 BUILD: pure core, thin I/O, one export/module; no TODOs, dead code, unhandled promises.",
  "4 TESTS: one per function and error branch; happy + edge + failure per feature.",
  "5 VERIFY: `npm run typecheck && npm run lint -- --max-warnings=0 && npm test && npm run build` till green. Then hostile-review your own diff; fix, re-run.",
  "PROOF before 'shipped': gate outputs, test count, files changed, assumptions. Red gate = not shipped. Variants: API +status codes; UI +loading/empty/error; CLI +--help/exit codes.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
