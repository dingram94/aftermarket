# Waves

**Slice:** 5  
**Status:** specified

## Goal

A wave is a pack. When the pack is dead, the wave is clear. That is the beat before the shop.

## Behavior

- Spawn `count` copies of one `enemyId` (level JSON, see [levels.md](levels.md))
- HUD shows wave number
- All dead → wave/room clear (then [shop.md](shop.md))
- After the last **authored** wave, the run may keep going by repeating the last template with extra count (death ends the run)

## Done when

A pack spawns; when they are all dead you get a clear (shop can still be a stub in this slice, or wait for slice 6).

## Out of scope

Simultaneous mixed enemy ids in one wave object (one `enemyId` per wave row). Community can sequence waves instead.
