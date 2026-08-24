# Aftermarket

Community-grown Archero-like browser run. The engine is tiny; the catalog is the game.

## Read before you change anything

1. [docs/specs/README.md](docs/specs/README.md) — index
2. The spec for the feature you are touching

Specs are intent. If code and spec disagree, fix code toward the spec (or update the spec in the same change if the design actually changed).

## Layers (do not mix)

| Layer | Path | Who edits |
|---|---|---|
| Engine | `src/` | Humans. Agent may open a verb PR; humans merge. |
| Catalog | `content/` | Agent + CI. One JSON file per thing. |
| Pipe | `.github/` | Humans. Issue templates, validate, agent workflow. |
| Identity | `server/` (or worker) | Humans. GitHub OAuth + scores. |

## Commands

- `npm test` — validate `content/` against schemas
- `npm run dev` — Vite game (API plugin in dev)

## License

MIT. Contributions (issues, comments, PRs) are inbound MIT. See [LICENSE](LICENSE) and [CONTRIBUTING.md](CONTRIBUTING.md). Do not copy assets or text the submitter does not have the right to license.

## Do not

- Put JS or scripts inside catalog JSON
- Auto-merge engine changes
- Add a sprite pipeline, campaign, in-game editor, or PvP in this pass
- Author content beyond the seeds in `docs/specs/overview.md`
