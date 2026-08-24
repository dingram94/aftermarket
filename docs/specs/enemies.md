# Enemies

**Slices:** 3, 8  
**Status:** specified

## Goal

Enemies are **data**, not hardcoded classes. One JSON file per enemy under `content/enemies/`.

## Seed 1 (slice 3)

`scrap-mite` (id may match this name):

- `behaviors: ["chase"]`
- `shape: "triangle"`
- Walks toward the player
- **No damage yet** (slice 3). Visible kite only.

## Seed 2 (slice 8)

A second file, different silhouette and stats. Still `chase` is allowed (different hp/speed). `shoot` / `splitOnDeath` may exist in the engine so community can use them; seeds do not have to.

## Runtime instance

Spawn copies from the def: hp, speed, radius, color, shape, behavior flags. Face movement when drawing.

## Spawn

Place along the **room edge**, not on the player.

## Done when

- Slice 3: one JSON chase enemy is in the room and walks at you.
- Slice 8: a second JSON enemy exists and can appear in a later wave.

## Out of scope

Bosses, elite affixes beyond [modifiers.md](modifiers.md), sprite sheets.
