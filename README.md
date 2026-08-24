# Aftermarket

A short browser run in the Archero mold: you steer a scrap chassis, the gun aims for you, you dodge, you bolt on one community part, you go again. The engine is small. **The catalog is the game.** People who cannot code grow it through GitHub issues.

Specs: [docs/specs/README.md](docs/specs/README.md). How to add content: [CONTRIBUTING.md](CONTRIBUTING.md).

## Play / develop

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`). Move with WASD or arrows.

```bash
npm test    # catalog JSON must pass schema
npm run build
```

GitHub sign-in and the leaderboard need OAuth secrets (see `.env.example`). Without them you can still play locally.

## License

[MIT](LICENSE). Copyright (c) 2026 Aftermarket contributors.

## Inbound contributions

**Filing an issue, comment, or pull request licenses that contribution under MIT.** You must have the right to offer it. Credit is stored as your GitHub login on catalog files. Details are in [CONTRIBUTING.md](CONTRIBUTING.md).
