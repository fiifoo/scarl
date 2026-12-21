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
| `tools/` | Vite helpers shared by both frontends. |
| `data/` | Game data: `data.json`, `simulations.json`. |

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
`data/data.json`, Run simulations writes `data/simulations.json` and tab layouts go to `user/admin/ui.json`. Built
versions of the admin are read-only.

## Deployment

Pushing to `master` builds everything and deploys to GitHub Pages (`.github/workflows/pages.yml`): the game at the
site root, the admin under `admin/`. Enable Pages with source "GitHub Actions" in the repository settings.
