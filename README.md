# Prism Relay
**One switch flips every mirror with that letter. Get three beams home at once.**

An offline puzzle game about linked mirrors. Six original, exhaustively checked boards increase from two to seven switches. Find the one winning configuration on each board, and try to reach it at par.

![Prism Relay, level one](docs/desktop.jpg)

## Play
**[Play online — no installation](https://geist-dev.github.io/prism-relay/)**

Download this repository or save `index.html`, then open the file in a modern browser. No installation, accounts, API keys, internet connection or third-party assets are needed.

1. Click / tap A–G (or press those keys) to flip every mirror marked with that letter.
2. Follow the three numbered beams. Each needs to reach its matching numbered receiver.
3. Try for par. Undo or reset as often as you want.
4. Complete all six levels. Progress is stored locally where the browser permits storage.

The game is silent and uses numbered ports as well as color, with a responsive SVG board and keyboard-accessible controls.

## How it's different

Light-routing puzzles are an established genre. Prism Relay focuses on coupled switches rather than independent mirror rotation, with three simultaneous, individually matched beams and a small, solvability-checked campaign. It's a compact standalone game, not a claim that the genre or linked puzzles are new.

## Development

- `index.html`: standalone application, fixtures, ray tracing and interface.
- `test-engine.cjs`: dependency-free Node test; enumerates every possible switch state.
- `test-browser.cjs`: optional Playwright end-to-end test for the UI.
- [Technical article](docs/article.md): how to verify every board.
- [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

Node 20+:

```sh
node test-engine.cjs
```

For browser testing, install Playwright in a separate disposable directory or locally:
```sh
npm install --no-save playwright
npx playwright install chromium
node test-browser.cjs
```
Set `CHROMIUM_PATH` to an existing Chromium executable if desired.

## Verified release checks

- Exhaustive test: 252 switch configurations, exactly one winning mask per board.
- Chromium end-to-end: completed all six levels at par; tested keyboard, undo/reset, progress persistence, and 375px layout with controls next to the board. No page errors or external HTTP requests.
- [Mobile screenshot](docs/mobile.jpg).

## Limitations
Six fixed boards, no multiplayer, accounts, generated levels or external services. Local progress can be unavailable in private browsing; play remains possible. Future contributions: additional verified levels, a level editor, and optional localization.

AI-assisted original implementation and documentation for Geist-dev.
