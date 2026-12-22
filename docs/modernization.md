# Modernization: static Scala.js build

Status: **done** (2026-12). Scarl is a static web page. The game engine compiles to Scala.js and runs in a Web Worker;
the Play backend, database and Heroku hosting are gone. See the README for how to build and run.

## What changed

| Before | After |
|---|---|
| Play 2.7 + Akka WebSocket backend | Engine in a Web Worker (`scarl-ui/src/engine/worker.js`), same `{type, data}` protocol over `postMessage` |
| Saves in `user/saves/` on the server, written when the socket closed | IndexedDB in the browser, saved when playing pauses for a second (at least every 10 s), on area change, on quit and when the tab is hidden; finished games deleted |
| `running` flag in the save record | Web Locks: a game can be open in one tab at a time; locks free themselves when a tab closes or crashes |
| Brain calculation in parallel `Future`s joined with `Await` | Synchronous, evaluated lazily after the turn's messages are sent, so the UI updates before AI runs |
| Admin data and model description injected by the server | Static files; `models.json` generated at build time by `scarl-tools` |
| Admin summary and simulations on the server | Scala.js in a worker in the browser |
| Admin saving in Play dev mode | Vite dev server middleware writes `data/*.json` and `user/admin/ui.json` |
| sbt 1.2.8, Scala 2.13.0, scalatest 3.0, play-json 2.7, webpack 4 + Babel | sbt 1.13, Scala 2.13.18, Scala.js 1.23, scalatest 3.2, play-json 3.0, Vite 8 |
| Heroku | GitHub Pages via GitHub Actions |

## Deviations from the original plan

- **Admin model description.** `models/admin` scans engine types with `scala.reflect.runtime`, which Scala.js does not
  have. It runs on the JVM in `scarl-tools` and writes `models.json`; this is why the engine is cross-built (JS + JVM)
  rather than switched to JS only.
- **Polymorphic JSON type names** used `Class.getCanonicalName`, missing in Scala.js. `getName` with `$` read as a
  separator gives identical names.
- **`app/models/Game.scala`** (save metadata, used `java.sql.Timestamp`) was replaced by plain JS records in IndexedDB.
- **`test/JsonWorldStateSpec`** moved to `scarl-web` instead of being deleted; it runs under Node.
- **Admin saving** uses a dev-server middleware rather than download / File System Access API. Same workflow as before.
- **React** stays on 16 (16.8 → 16.14 for the automatic JSX runtime). JSX-containing `.js` files were renamed `.jsx`.

## Known consequences

- Saves are per browser. Old server saves are not migrated.
- The save hash covers game assets, so a deploy that changes `data.json` invalidates existing saves (as before).
- Admin summary and simulation take ~25 s each (single thread; they ran on several JVM threads before). They run in a
  worker, so the page stays responsive.
- Conduit keys (`<` / `>`) use Finnish-layout key codes (60, 220, 226), unchanged from before.
