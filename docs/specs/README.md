# Aftermarket specs

Lookup for humans and agents. **This folder is the source of truth for intent.** Code may lag; if they disagree, follow the spec and note the gap.

Read [overview.md](overview.md) first, then the spec for the feature you are changing.

| Spec | What it covers | Plan slices |
|---|---|---|
| [overview.md](overview.md) | Product, layers, stack, seeds | — |
| [game-design.md](game-design.md) | Fantasy, Archero feel, silhouettes, juice | — |
| [chassis-move.md](chassis-move.md) | Scrap chassis, WASD, camera, walls | 1 |
| [auto-aim.md](auto-aim.md) | Auto-aim nearest, fire pellets | 2 |
| [enemies.md](enemies.md) | Enemy JSON, chase, shapes | 3, 8 |
| [combat.md](combat.md) | Hits, death, restart, juice | 4 |
| [waves.md](waves.md) | Pack spawn, wave clear | 5 |
| [shop.md](shop.md) | Night market, 3 cards, weld parts | 6 |
| [levels.md](levels.md) | Level JSON drives the run | 7 |
| [modifiers.md](modifiers.md) | Modifier JSON on waves/items | 9 |
| [catalog.md](catalog.md) | Folders, verbs, closed fields | 3–9 |
| [validator.md](validator.md) | Schema, unique ids, unknown verbs | 10 |
| [contribution-pipe.md](contribution-pipe.md) | Issues, CI, agent, engine PRs | 11–14 |
| [identity.md](identity.md) | GitHub sign-in, scores, board | 15–16 |
| [out-of-scope.md](out-of-scope.md) | What we refuse this pass | — |

Legal: [LICENSE](../../LICENSE) (MIT). Inbound rule and issue requirements: [CONTRIBUTING.md](../../CONTRIBUTING.md).

**Rules for implementers**

- Keep slices small. Do not start the next slice until the current spec’s **Done when** is true.
- Community content is JSON under `content/`. Engine code lives in `src/`. Do not mix.
- New mechanics are new **verbs** in the engine, not executable JS in JSON.
- Do not author extra handmade content beyond the seeds listed in [overview.md](overview.md).
