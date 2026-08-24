# Validator

**Slice:** 10  
**Status:** specified

## Goal

`npm test` is the fence. Bad catalog never merges.

## Checks

- Each file matches the JSON Schema for its folder (`schemas/` or equivalent)
- `id` unique within its kind; `id` == filename stem
- `effect.type` / `behaviors[]` ⊆ the published verb list
- Levels: every `enemyId` and `modifierIds[]` exists
- Items: `attach` is a known slot
- Enemies: `shape` and `color` valid (`#RRGGBB`)
- No extra properties (`additionalProperties: false`)

## When it runs

- Local: `npm test` → `node scripts/validate.mjs` (or TS equivalent)
- CI: on PRs that touch `content/` (and ideally always)

Unknown verbs **fail**, they are not ignored.

## Done when

A broken item JSON makes `npm test` exit non-zero. A valid seed tree passes.

## Out of scope

Balance simulation, screenshot diffs, playtests as CI.
