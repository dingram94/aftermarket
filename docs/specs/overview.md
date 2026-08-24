# Overview

**Status:** kernel in progress (chassis/combat code exists; catalog, pipe, identity not finished).

## What this product is

A **short night run** in the browser plus a **living catalog**. We ship the smallest engine that can load community files. Almost every item, enemy, modifier, and level after the seeds comes from GitHub issues. An agent writes **data**. It only opens an **engine PR** when a new verb is required.

It is not a finished campaign. The crowd grows the game.

## Fantasy in one line

You are a scrap courier. The chassis is ours. The **aftermarket parts** are the internet’s.

## Loop

Steer → gun auto-aims nearest → dodge contact → clear wave → pick 1 of 3 parts → weld onto chassis → next wave → die → optional score on the board.

Target length: about **5 minutes** per run. Seed level `night-shift` is **one room**. After authored waves, later waves can escalate (repeat last template with extra count) so the run ends on death, not a credits screen.

## Layers

```
Browser  →  Engine (src/)  →  reads content/*.json
GitHub issue → agent → content PR (and rarely engine PR)
CI validates content/
GitHub OAuth → scores API → board
```

| Layer | Path | Rule |
|---|---|---|
| Engine | `src/` | Humans merge. Agent does not silently edit. |
| Catalog | `content/items/`, `enemies/`, `modifiers/`, `levels/` | One JSON file per entity. Closed fields. |
| Pipe | `.github/` | Templates, validate workflow, agent workflow. |
| Identity | `server/` | Same GitHub user for play and for issues. |

## Stack

- Vite + TypeScript + Canvas 2D (`src/`)
- Catalog bundled from `content/`
- Tiny API (Vite middleware in dev; `server/` for OAuth + board)
- GitHub OAuth App
- `npm test` = JSON Schema check for `content/**`

No Phaser, no extra accounts product, no multiplayer.

## Seeds we author (and no more)

| Kind | Count | Notes |
|---|---|---|
| Items | 2 | Distinct `attach` slots so loadout is visible |
| Enemies | 2 | Different `shape` / stats; both may `chase` |
| Modifiers | 1 | `volatile` = `onKillExplode` |
| Levels | 1 | `night-shift`, one room |

## Done when (whole base)

Slices 1–16 in the plan are true: playable seed run, catalog hooks, validator, issue pipe, GitHub identity + board. Then stop until people file issues.
