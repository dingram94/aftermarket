# Chassis and movement

**Slice:** 1  
**Status:** in progress in `src/game/`

## Goal

A dark canvas with a **scrap chassis** you steer. It faces a direction. The camera keeps it in view. Room walls exist (hardcoded rectangle until [levels.md](levels.md)).

## Controls

- `W A S D` and arrow keys
- Diagonal movement is normalized (no faster on diagonal)
- No mouse-aim in the base (the gun aims itself; see [auto-aim.md](auto-aim.md))

## Body

- Rounded rectangle + chevron at the nose
- Chevron points along **aim** once shooting exists; until then, last move vector
- Clamp inside the room with a small inset so the chassis does not sit in the wall

## Room (until slice 7)

Hardcoded rectangle (~520×520). Dark floor, faint grid, thick wall stroke. Replaced by `content/levels/night-shift.json` in slice 7.

## Done when

You can slide the chassis around a bounded room. Nothing else is required for this slice (no gun, no enemy).

## Files

- `src/game/game.ts` — position, clamp
- `src/game/input.ts` — keys
- `src/game/render.ts` — chassis + room
- `src/main.ts` — loop

## Out of scope

Touch stick, gamepad, dash, sprint.
