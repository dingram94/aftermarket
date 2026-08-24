# Game design

**Status:** agreed. Visuals and feel must match this, not a debug circle.

## Why Archero, not a circle, not Vampire Survivors

A circle on black is a tech demo. People share **a character that looks like their build** and **a room they barely escaped**.

- **Archero feel (take this):** top-down, one room, walls, you only steer, weapon auto-aims nearest, skill is dodge, then pick 1 of 3.
- **Not Archero clone:** no their art, campaign, or characters.
- **Not Vampire Survivors default:** screen-filling AFK hides community parts. Every bolted-on gun must stay visible.
- **Diep.io lesson:** geometric silhouettes are enough if they read at a glance.

## Player silhouette

Not a circle. A **scrap chassis**: rounded rectangle body + facing chevron. Rivets optional. Aim rotation = facing.

## Enemies

JSON `shape` + `color`, no sprite sheet.

| shape | Reads as |
|---|---|
| `triangle` | rusher |
| `square` | tank |
| `diamond` | shooter |

## Items on the body

Each picked item welds 1–2 attached shapes (`front` | `side` | `orbit`). Two runs should look different once the catalog grows. That is the screenshot.

## Juice (minimum)

Facing, muzzle flash, hit flash, tiny knockback, damage digits, light screen shake on hit. Cheap. Required so it does not feel like debug draw.

## Camera

Top-down, chassis in view, room walls visible. Follow or fit-room is allowed; player must stay readable. Shake on hit.

## Out of scope

Pixel-art hero, animation sets, PNG pipeline, screen-wide particle storms.
