# Modifiers

**Slice:** 9  
**Status:** specified

## Goal

Reusable effects as JSON, applied by id on a **wave** (or later an item). Community can add modifiers without engine work if the verb already exists.

## Seed

`content/modifiers/volatile.json` — effect `onKillExplode`.

## Application

Level wave: `"modifierIds": ["volatile"]`. At spawn, apply those effects onto each enemy in that wave.

## Done when

A wave with `volatile` makes kills explode (or the seed’s verb). A new modifier file using an existing verb works without `src/` changes.

## Out of scope

Player-wide run modifiers as a separate shop row (can wait). Stacking rules beyond “apply each id once at spawn.”
