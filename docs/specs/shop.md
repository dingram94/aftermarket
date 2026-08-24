# Night market (shop)

**Slice:** 6  
**Status:** specified

## Goal

After a wave clear, pause and offer **3 cards** from `content/items/`. Picking one applies its effect and **welds a part onto the chassis**. Then the next wave starts.

## Offers

- Draw up to 3 random items from the catalog (if fewer than 3 files, show all)
- Card shows name, blurb or effect, author
- Click = pick; shop closes; run unpauses

## Weld

Push an attachment `{ itemId, slot }` where `slot` comes from the item’s `attach` (`front` | `side` | `orbit`). Render extra shapes on the chassis. This is the visible loadout.

## Effects

Apply the item’s `effect` to the player (see [catalog.md](catalog.md) verbs). Stacking by multiplying / adding is fine.

## Seeds

Two handmade items, visually distinct slots. No more authored items.

## Done when

Editing or adding an item JSON changes what can appear in the shop, and picking it changes the next fight **and** the silhouette.

## Out of scope

Rerolls, banish, priced currency, four-card shops.
