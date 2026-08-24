# Catalog and verbs

**Slices:** 3–9 (contract for all content)  
**Status:** specified

## Goal

The crowd extends the game by adding **JSON files**, not by patching `src/`. Creativity is composition of a **closed verb list**. Unknown verbs fail CI.

## Layout

```
content/items/*.json
content/enemies/*.json
content/modifiers/*.json
content/levels/*.json
```

One entity per file. `id` matches the filename stem. `author` is a GitHub login (`core` for seeds).

## Item

```json
{
  "id": "spark-bit",
  "name": "Spark Bit",
  "author": "core",
  "attach": "front",
  "effect": { "type": "fireRateMul", "value": 1.25 },
  "blurb": "Bolts a twitchy barrel on the nose."
}
```

`attach`: `front` | `side` | `orbit`

## Enemy

```json
{
  "id": "scrap-mite",
  "name": "Scrap Mite",
  "author": "core",
  "hp": 3,
  "speed": 40,
  "shape": "triangle",
  "color": "#e85d4c",
  "behaviors": ["chase"]
}
```

`shape`: `triangle` | `square` | `diamond`  
`behaviors`: subset of enemy verbs

## Modifier

```json
{
  "id": "volatile",
  "name": "Volatile",
  "author": "core",
  "effect": { "type": "onKillExplode" }
}
```

## Starter verbs (keep short)

**Item / modifier `effect.type`**

| type | Meaning |
|---|---|
| `fireRateMul` | Multiply fire rate |
| `damageMul` | Multiply pellet damage |
| `moveSpeedMul` | Multiply move speed |
| `extraProjectile` | Extra pellets per volley |
| `pierce` | Pellets pass through N extra hits |
| `onKillExplode` | Death/kill causes a small explosion |

**Enemy `behaviors`**

| id | Meaning |
|---|---|
| `chase` | Move toward player |
| `shoot` | Periodic unfriendly pellet |
| `splitOnDeath` | Spawn smaller copies once |

## New verbs

If an issue needs something **not** in this table, the agent **does not invent JSON**. It opens:

1. An **engine PR** (one verb + a test)
2. A **content PR** that uses it

Humans merge engine PRs. See [contribution-pipe.md](contribution-pipe.md).

## Forbidden in JSON

Executable JavaScript, URLs to run code, arbitrary function names, engine-wide rewrites stuffed into a field.

## Seeds only

2 items, 2 enemies, 1 modifier, 1 level. See [overview.md](overview.md).
