# Levels

**Slice:** 7  
**Status:** specified

## Goal

The run is driven by `content/levels/*.json`. Changing the file changes the run. No hardcoded wave lists after this slice.

## Seed file

`content/levels/night-shift.json`

```json
{
  "id": "night-shift",
  "name": "Night Shift",
  "author": "core",
  "rooms": [
    {
      "w": 520,
      "h": 520,
      "waves": [
        { "enemyId": "scrap-mite", "count": 8 },
        { "enemyId": "scrap-mite", "count": 12, "modifierIds": ["volatile"] }
      ]
    }
  ]
}
```

(Exact seed counts may be tuned down for feel; ids and shape stay.)

## Rooms

Base seed: **one room**. Community files may list several rooms later (size + waves). Engine should read `rooms[0]` now and not crash if more rooms exist (ignore extras until we slice multi-room).

## Done when

`night-shift.json` supplies room size and waves. Tweaking JSON without touching `src/` changes the fight.

## Out of scope

Tilemaps, doors, multi-room flow, in-game editor.
