# Identity and leaderboard

**Slices:** 15–16  
**Status:** specified

## Goal

The GitHub user who files issues is the same name on the chassis HUD and on the board.

## Auth

- Sign in with GitHub OAuth (game UI, name in the corner)
- Sign out
- Dev fallback: `ALLOW_DEV_AUTH=1` may mint a fake `dev-courier` **only** when no OAuth app is configured
- Session cookie, httpOnly

## Scores

On death, if signed in, `POST` a score:

```json
{
  "levelId": "night-shift",
  "wave": 4,
  "timeMs": 128000,
  "catalogSha": "a1b2c3d4"
}
```

Store `githubLogin` from the session, not from the body.

`catalogSha` is a hash of the loaded catalog so a living catalog does not silently compare unlike runs. Filter or group by sha later if the board gets noisy; v1 may show all with sha visible.

## Board

`/board` overlay or route: top runs for `night-shift` (wave desc, then time). Social scoreboard, not a tournament.

## API (indicative)

- `GET /api/me`
- `GET /api/auth/github` + callback
- `POST /api/auth/logout`
- `GET /api/board?levelId=`
- `POST /api/scores`

## Done when

You can sign in, die, see your login on the board.

## Out of scope

Anti-cheat beyond “signed-in user + sha”. Friends, ghosts, ranked seasons. Multiple OAuth providers.
