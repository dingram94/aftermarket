# Contribution pipe

**Slices:** 11–14  
**Status:** specified

## Goal

Someone who cannot code files a GitHub issue. An agent turns a **good** idea into a **content PR**. CI is the gate. The crowd grows the catalog; we grow verbs only when we must.

## Issue templates

Under `.github/ISSUE_TEMPLATE/`:

| Template | Label | Becomes |
|---|---|---|
| item | `item` | `content/items/<id>.json` |
| enemy | `enemy` | `content/enemies/<id>.json` |
| modifier | `modifier` | `content/modifiers/<id>.json` |
| level | `level` | `content/levels/<id>.json` |
| verb | `verb` | engine PR + content that uses it |

README: how to play, sign in, file an issue. Same GitHub identity as the game.

Inbound: every issue, comment, and PR is MIT (see [CONTRIBUTING.md](../../CONTRIBUTING.md)). The agent must not implement ideas that clearly are not the submitter’s to license.

## Agent policy (`docs/AGENT.md` or `.github/AGENT.md`)

**Accept** if: on-theme, distinct, expressible with existing verbs, safe, one entity, valid ids.

**Reject** (comment on the issue) if: too vague, duplicate, off-theme, asks to delete the game, wants JS in JSON, wants a silent engine rewrite, off-platform malware, duplicate id.

**Verb path:** only when the idea **cannot** be expressed with current verbs. One new verb per engine PR, plus a test. Never auto-merge `src/`.

**Content path:** write only under `content/`. Pass validator.

## CI

GitHub Action: PRs touching `content/` run `npm test`. Red = no merge.

## Agent workflow

Labeled issue → run agent (Cursor cloud or SDK with `CURSOR_API_KEY` if present).

- Content issue → content PR
- `verb` → engine PR + content PR
- If no API key: comment with the policy checklist and stop (do not fake a PR)

## Done when

Templates exist, policy exists, validate Action exists, workflow exists and either opens PRs or explains that the secret is missing.

## Out of scope

Auto-merge of `src/`. In-game editor. Discord as a second inbox this pass.
