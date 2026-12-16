# React Dungeon Crawler

## About

**Pulse Vault** is a collaborative learning project building a real-time,
procedurally generated dungeon-crawler with React, TypeScript, Vite, and
Tailwind CSS. It is being built by two developers,
[@mariamaOlive](https://github.com/mariamaOlive) and
[@sabrinafn](https://github.com/sabrinafn), as a hands-on way to practice
core React concepts.

Players explore procedurally generated dungeon floors (via `rot.js`),
collecting shards while evading an autonomous monster, and compete on a
global leaderboard.

The repository currently contains only a minimal starter with a counter to
verify React rendering and Tailwind styling. Dungeon generation, movement,
combat, and other gameplay systems are not implemented yet.

## React concepts being practiced

| #   | React Concept                                               | How It Is Built in Pulse Vault                                                                                                                                                                                                              |
| --- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Component Architecture & Composition                        | Single-responsibility components (`<DungeonGrid/>`, `<Tile/>`, `<Entity/>`, `<GameHUD/>`) plus a reusable `<PanelCard>` wrapper accepting `children` for sidebars and overlays.                                                             |
| 2   | State Management & Derived State                            | Local `useState` for UI toggles, lifted state for active floor data, and derived state for `shardsRemaining` and `isDoorOpen` (computed directly from the `shards` array).                                                                  |
| 3   | Conditional Rendering & Dynamic Lists                       | Mapping the 2D `rot.js` grid and active `shards` with stable keys (`${x}-${y}`), rendering conditional entity sprites, and handling empty leaderboard / loading states.                                                                     |
| 4   | Controlled Forms & Input Validation                         | A Run Setup / High Score Submission form with controlled inputs (`callsign` 3–12 alphanumeric chars, `difficulty` select) featuring real-time validation messages before saving a run.                                                      |
| 5   | Styling & Dynamic Classes                                   | Pure Tailwind CSS with conditional class helpers for tile states (wall vs. floor, locked vs. glowing open gate, player invulnerability blink, danger alert tint when the monster spots the player).                                         |
| 6   | Global State (`Context` + `useReducer`)                     | A centralized `<GameProvider>` backed by `gameReducer` (`MOVE_PLAYER`, `TICK_MONSTER`, `COLLECT_SHARD`, `NEXT_FLOOR`, `TAKE_DAMAGE`, `RESET_GAME`) so the HUD, grid, and modals share state cleanly without prop drilling.                  |
| 7   | Refs & Portals (`useRef`, `createPortal`)                   | `useRef` to track the latest game state inside the real-time tick interval (preventing stale closures) and track the last move timestamp; `createPortal` to render the Game Over and Settings/Controls modals cleanly into `document.body`. |
| 8   | Side Effects & Cleanup (`useEffect`)                        | Keyboard `keydown` listeners, the monster movement `setInterval` (auto-pausing on modal open or Game Over), and syncing personal bests/settings to `localStorage` — all with strict cleanup functions.                                      |
| 9   | HTTP Requests, Loading & Error States                       | A global leaderboard panel connected to Firestore, supporting fetching scores, submitting a new high score with an optimistic UI update, and deleting custom runs, complete with spinners and retry fallbacks.                              |
| 10  | Performance Optimization (`memo`, `useCallback`, `useMemo`) | Wrapping static `<DungeonTile/>` cells in `React.memo` so walls don't re-render on every monster tick; `useMemo` for dungeon parsing & derived threat zones; `useCallback` for dispatch handlers passed to memoized children.               |

## Future project structure

As gameplay systems land, the application code under `src/` is expected to
grow into:

```text
src/
  components/
    game/
    panels/
    ui/
  context/
  hooks/
  lib/
  types/
  utils/
  assets/
  App.tsx
  main.tsx
  index.css
```

## How to run

Use Node.js 24 LTS (pinned in [.nvmrc](./.nvmrc)) and npm.

```sh
git clone <repository-url>
cd <repository-directory>
nvm install
nvm use
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

For full command reference, testing, Docker/container deployment, CI/CD, and
the git workflow for contributors, see
[docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md).
