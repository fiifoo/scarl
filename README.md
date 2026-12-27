# Scarl

Roguelike hobby project. Runs entirely in the browser: the Scala game engine is compiled to JavaScript with
Scala.js and runs in a Web Worker. Saves are kept in the browser (IndexedDB). No server.

## Layout

| Directory | What |
|---|---|
| `scarl/` | Game engine. Pure Scala, cross-built for JS and the JVM. |
| `scarl-web/` | Scala.js entry point: JSON formats, game loop, API used by the frontends. |
| `scarl-tools/` | JVM-only. Generates `scarl-admin/public/models.json` (needs runtime reflection). |
| `scarl-ui/` | Game UI (React). |
| `scarl-admin/` | Data editor (React). |
| `ui-kit/` | Base styles and widgets (buttons, navs, tabs, dialog) shared by both frontends. |
| `tools/` | Vite helpers shared by both frontends, handling of game texts, playing as text. |
| `playtests/` | Briefing of AI players. |
| `data/` | Game data: `data.json`, its texts in `texts.json`, `simulations.json`. |

## Requirements

JDK 21, sbt, Node.js.

## Development

```
sbt test                 # engine tests, under Node and on the JVM
sbt web/fastLinkJS       # build the engine for the frontends (rerun after Scala changes)
sbt tools/run            # generate the admin models (rerun after engine model changes)
```

Game: `cd scarl-ui && npm install && npm run dev`, open http://localhost:8080.

Admin: `cd scarl-admin && npm install && npm run dev`, open http://localhost:8081. On the dev server, Save writes
`data/data.json` and `data/texts.json`, Run simulations writes `data/simulations.json` and tab layouts go to `user/admin/ui.json`. Built
versions of the admin are read-only.

### Texts

Texts shown to the player are in `data/texts.json`, each flagged with its author: `human` or `ai`. `data/data.json`
refers to them. To rewrite a text, edit it in `texts.json` and set its author. Texts written or changed in the admin are
flagged as `human`. When writing new texts directly into `data.json`, move them to `texts.json` with:

```
node tools/texts.js human    # or ai
```

Without an author the command only checks the texts. The build fails if any text is not flagged.

### Playing as text

`tools/play.js` plays the game in a terminal without a browser. It is made for AI to playtest the balance, but works
for anyone. It shows only what the UI would show. Build the engine first.

```
node tools/play.js user/play/test.json new 1                 # new game with seed 1, saved in the file
node tools/play.js user/play/test.json "explore; fight 50"   # runs commands and shows the result
node tools/play.js user/play/test.json help                  # lists commands
```

Commands and their outcomes are logged to `user/play/test.json.log`. The same seed and commands give the same game.
With other commands the areas are still the same, but fights go differently.

Results of AI players are in `docs/playtesting.md`, which spoils the game. Their briefing is `playtests/briefing.md`.

### Logs of played games

Games played on the dev server are logged to `user/play/browser`, one file for each game: every action with its time and
outcome, and the seed. Nothing is logged from the built game, so not from the published one either.

## Deployment

Development happens in `dev`. `master` is the published game.

Players have saved games, which need to load in the new version:

- Do not remove or rename ids in the game data (creatures, items, areas and so on) that a save may refer to.
- When adding a field to anything that is saved, make it optional.
- `scarl-web/src/test/resources/saves` has real saves of released versions and `SaveGameSpec` checks that they load. Add
  one when a release introduces something new to saves.

Areas already visited stay as they were when the game was saved. New data shows up in areas generated after that.

Pushing to `master` builds everything and deploys to GitHub Pages (`.github/workflows/pages.yml`): the game at the
site root, the admin under `admin/`. Enable Pages with source "GitHub Actions" in the repository settings.
