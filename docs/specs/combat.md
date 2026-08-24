# Combat

**Slice:** 4  
**Status:** specified

## Goal

A 10-second fight exists: pellets kill, contact kills you, you can restart.

## Player harm

- Touching an enemy (or an unfriendly pellet) deals damage
- Short invulnerability after a hit
- Knockback away from the source
- Hit flash / blink, screen shake
- HP reaches 0 → dead, run paused, death UI, restart resets the run

## Enemy harm

- Friendly pellets subtract hp
- Hit flash, damage digits
- hp ≤ 0 → remove (plus explode/split if those verbs are on)

## Juice (required in this slice)

Hit flash, knockback, floating damage numbers. Muzzle flash on fire. Light shake on player hit.

## Restart

Full `resetRun()`: hp, attachments, multipliers, wave index, room from level.

## Done when

Pellets kill; contact (or equivalent) is game over; restart works.

## Out of scope

I-frames as a shop item, shields, multiple lives, checkpoints.
