# Modernization: static Scala.js build

Goal: revive Scarl as a static web page. The game engine compiles to Scala.js and runs in the
browser; the Play backend, database and server hosting go away.

## Current state

Last commit 2020-05. Stack: Play 2.7 + Akka WebSocket backend, pure Scala engine, two React 16 /
Redux / webpack 4 frontends.

| Layer | Size | Fate |
|---|---|---|
| `scarl/` engine | ~6.2k lines main, ~3.3k test | **Keep.** No `java.*` imports; only `scala.util.Random`, which Scala.js reimplements with the same algorithm (seeds stay deterministic). |
| `app/models/json` | ~2.6k lines of play-json formats | **Keep as is.** play-json is cross-published for Scala.js. |
| `app/models/admin`, `Simulations`, `Data`, `GameSave` | ~800 lines | **Keep.** Pure code. |
| `app/game/*` (`GameInstance`, `CreateGame`, `LoadGame`, `SaveGame`, `Simulate`) | ~190 lines | **Port** to a Scala.js entry point; same message loop. |
| `app/controllers`, `app/dal`, `app/views`, `conf/`, Akka, Slick, Postgres, Guice, `Procfile` | — | **Delete.** `GameDatabaseRepository` is already unused (`GameFilesystemRepository` is bound). |
| `scarl-ui`, `scarl-admin` | — | Small changes (see below). |

## Issues to address

1. **AI concurrency.** `scarl/.../game/CalculateBrains.scala` runs each faction brain in a
   `Future` and joins with `Await.result`. `Await` does not exist in Scala.js. Compute brains
   synchronously and drop the `ExecutionContext` parameters threaded through
   `game/api/InMessage.scala`.
2. **Performance.** Brains ran in parallel JVM threads; the browser has one thread. Run the whole
   engine in a **Web Worker** so the UI stays responsive. `postMessage` replaces the WebSocket
   with the same `{type, data}` in / `[{type, data}]` out protocol.
3. **UI connection.** Server touchpoints are only `scarl-ui/src/utils/WebSocket.js` and the
   hardcoded `'localhost:9000/ws'` in `scarl-ui/src/actions/connectionActions.js`. Replace them
   with a Worker adapter exposing the same `send` / `close` / `onOpen` / `onMessage` / `onClose`
   shape. The HTTP keep-alive ping goes away.
4. **Saves.** Game list and saves currently live in `user/saves/` on disk and are written when
   the socket closes. Move to IndexedDB (or localStorage). Since there is no socket close, save
   on `visibilitychange` / `beforeunload`, or autosave every turn. The save hash check
   (`gameState.hashCode`) stays consistent within the JS platform; old JVM saves are not carried
   over.
5. **Game data.** `data/data.json` and `data/simulations.json` (~848 KB together) are served as
   static files and fetched at startup.
6. **Admin tool.** Already read-only in production; editing only works in dev, where it writes
   `data.json` to disk. In the static build, summary (`TestTemplates`) and combat-power
   simulations run in the browser. Saving edits: either "download data.json", or the File System
   Access API writing straight into the checkout (Chrome/Edge only). It remains a dev tool.
7. **Toolchain.** Everything is from 2019 and needs upgrading:
   - sbt 1.2.8 → current 1.x
   - Scala 2.13.0 → latest 2.13.x
   - add Scala.js 1.x (`sbt-scalajs`)
   - scalatest 3.0.8 → 3.2.x (Scala.js compatible)
   - play-json → current 2.10.x / 3.x for Scala.js
   - webpack 4 → webpack 5 or Vite (webpack 4 fails on Node ≥ 17 due to OpenSSL changes)

## Target structure

```
scarl/          Scala.js engine (tests run under Node)
scarl-web/      Scala.js module: JSON formats, admin models, game loop,
                @JSExportTopLevel API: listGames, newGame, loadGame,
                send(msg), onMessage(callback), save()
scarl-ui/       React game UI; loads the linked JS into a Web Worker
scarl-admin/    React admin; reads static data, computes summary locally
data/           data.json, simulations.json (published as static assets)
```

Hosting: a GitHub Actions workflow builds the Scala.js output and both frontends and deploys to
GitHub Pages, replacing Heroku.

## Steps

1. Install toolchain (JDK, sbt, Node) and upgrade sbt/Scala/scalatest; get the existing JVM
   build and tests green before changing anything else.
2. Remove the `Future`/`Await` brain calculation and `ExecutionContext` plumbing.
3. Switch `scarl/` to Scala.js; run tests under Node.
4. Create `scarl-web/`: move `app/models/json`, `app/models/admin`, `app/game` into it; add the
   exported JS API and IndexedDB-backed game repository.
5. Upgrade `scarl-ui` bundler; replace the WebSocket client with the Worker adapter.
6. Upgrade `scarl-admin` bundler; replace `src/api/index.js` server calls with local
   computation and a save-to-file mechanism.
7. Delete `app/`, `conf/`, `test/`, `Procfile` and Play dependencies.
8. Add GitHub Actions build and Pages deployment.

## Open decision

- **UI technology.** This plan keeps the existing React UIs and compiles only the engine to
  Scala.js (recommended: smallest change). The alternative is rewriting the UIs in Scala.js too.
