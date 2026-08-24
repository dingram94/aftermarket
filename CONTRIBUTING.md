# Contributing to Aftermarket

You do not need to write code. File a GitHub issue. An agent may turn it into a catalog PR. Humans merge engine changes.

Read [docs/specs/README.md](docs/specs/README.md) if you are changing the engine.

## Inbound license

**By opening an issue, comment, or pull request, you license that contribution under the MIT License** (see [LICENSE](LICENSE)). That includes ideas, names, flavor text, JSON, art direction, and code.

You confirm that:

- The contribution is yours, or you have the right to license it.
- You are not submitting secrets, copyrighted material you do not own, or someone else’s game assets.
- Aftermarket contributors may use, modify, and ship it in the game and in this repository.

If you cannot offer those terms, do not file the issue.

Catalog entries keep an `author` field (your GitHub login) for credit. Credit is not a second license; MIT still applies.

## What to submit

One idea per issue. Use the matching template when it exists:

| Kind | Label | Lands in |
|---|---|---|
| Item / part | `item` | `content/items/` |
| Enemy | `enemy` | `content/enemies/` |
| Modifier | `modifier` | `content/modifiers/` |
| Level / room | `level` | `content/levels/` |
| New mechanic | `verb` | `src/` plus a content file that uses it |

A good issue is:

- On theme: scrap courier, night job, bolted-on parts
- Specific: a name, what it does, why it is fun
- Distinct from files already in `content/`
- Expressible with [existing verbs](docs/specs/catalog.md) when possible
- Safe for a public game (no hate, porn involving minors, real-world harm instructions, malware)

## What we reject

The agent or a maintainer will close or refuse (with a short reason) if the idea is:

- Too vague (“add something cool”)
- A duplicate of an existing id or a near-copy
- Off-theme
- Asking for executable code inside JSON
- Asking to silently rewrite the engine
- Asking to delete the game or wipe the catalog
- Something we cannot ship (see [docs/specs/out-of-scope.md](docs/specs/out-of-scope.md))

New verbs are allowed only when current verbs cannot express the idea. One new verb per engine PR. Engine PRs are never auto-merged.

## Pull requests

- Content PRs may only touch `content/` (and must pass `npm test`).
- Engine PRs (`src/`, `server/`, schemas, tooling) need a human review.
- Do not add handmade catalog files beyond the seeds unless you are implementing an accepted issue.

## License of the project

The engine, catalog, docs, and tools in this repository are MIT. See [LICENSE](LICENSE).
