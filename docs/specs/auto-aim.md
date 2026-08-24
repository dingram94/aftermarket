# Auto-aim and fire

**Slice:** 2  
**Status:** specified; depends on slice 1

## Goal

Archero rule: **you only steer. The weapon aims and fires for you.**

## Targeting

- Aim at the **nearest hostile** (dummy target is allowed before real enemies exist)
- If none, keep last aim or face last move
- Fire on a cooldown along that aim

## Projectiles

- Small pellets, friendly flag true
- Leave the barrel at the nose, die off-room or on lifetime
- Extra pellets / pierce come from item verbs later, not from this slice

## Dummy target

A marked point or dummy in the room is enough to **see** auto-aim before [enemies.md](enemies.md). Remove dummy when a real wave is spawning.

## Done when

Pellets fly toward a dummy (or the nearest enemy). You still do not need damage.

## Out of scope

Manual aim, charged shots, homing as a default verb.
