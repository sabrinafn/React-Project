# React Dungeon Crawler

A collaborative learning project for a turn-based, 2D grid roguelike built with
React, TypeScript, Vite, and Tailwind CSS.

The repository currently contains only a minimal starter with a counter to verify
React rendering and Tailwind styling. Dungeon generation, movement, combat, and
other gameplay systems are not implemented yet.

## React concepts to practice

- **`useReducer`**: model typed actions and predictable, immutable game state
  transitions in pure reducers.
- **Context API**: share game state and dispatch without prop drilling.
- **Custom Hooks**: encapsulate reusable game interactions and React behavior.
- **`React.memo`**: prevent unnecessary rendering of static grid tiles through
  stable props.
- **React Portals**: render accessible overlays such as inventory and game-over
  dialogs outside the grid's DOM hierarchy.

These are architectural goals for future features, not abstractions included in
the starter.

## Local setup

Use Node.js 24 LTS (pinned in [.nvmrc](./.nvmrc)) and npm. The toolchain also
supports Node.js 22.12 or newer within the 22.x release line.

```sh
git clone <repository-url>
cd <repository-directory>
nvm install
nvm use
npm ci
npx cypress install
npm run dev
```

If you do not use nvm, install Node.js 24 directly and skip the nvm commands.
Open the local URL printed by Vite (normally `http://localhost:5173`).

### Commands

```sh
npm run dev         # Start Vite with hot module replacement
npx tsc --noEmit     # Strictly type-check the app and Vite configuration
npm run typecheck:tests # Strictly type-check unit/functional tests and their configs
npm run lint        # Run ESLint
npm run format      # Format supported source, config, and documentation files
npm run format:check # Check formatting without changing files
npm run test:unit    # Run behavior-focused unit tests with Vitest and jsdom
npm run test:functional # Run headless Cypress functional tests
npm test            # Run both test suites
npm run build       # Type-check and create the production build in dist/
npm run preview     # Serve the production build locally after building
```

Commit `package-lock.json` whenever dependencies change so contributors and CI
install the same dependency tree with `npm ci`.

Prettier follows the existing style: single quotes and no semicolons in
JavaScript and TypeScript. Generated build/test artifacts and the npm-managed
lockfile are excluded from formatting.

## Container deployment

Install Docker with a running Docker daemon (for example, Docker Desktop or
Colima). No local Node.js installation is needed to build or run the container.

### Build and run locally

```sh
docker build --tag react-dungeon-crawler:local .
docker run --detach --name react-dungeon-crawler \
  --publish 127.0.0.1:8080:8080 react-dungeon-crawler:local
```

Open `http://localhost:8080`. To inspect logs and stop/remove the container:

```sh
docker logs react-dungeon-crawler
docker stop react-dungeon-crawler
docker rm react-dungeon-crawler
```

The [Dockerfile](./Dockerfile) uses Node.js 24 to install locked dependencies and
build the app. Its final stage contains only Nginx and the static build, not
Node.js or project dependencies. Nginx runs as a non-root user on port `8080`.
The [Nginx configuration](./nginx.conf) supports client-side route fallback to
`index.html` while returning 404 for missing bundled assets.

The [.dockerignore](./.dockerignore) excludes local dependencies, build output,
Git metadata, and common secret files from the build context. Never put secrets
in the frontend: Vite environment values are embedded at **build time** and can
be read by anyone downloading the app. Runtime container environment variables
do not reconfigure the already-built frontend.

### Published images

After checks and container smoke tests pass on a push to `main`, GitHub Actions
publishes the exact tested image to GitHub Container Registry:

- `ghcr.io/<owner>/<repository>:sha-<full-commit-sha>` for a specific revision.
- `ghcr.io/<owner>/<repository>:latest` for the latest successful publication.

The owner and repository in image names are lowercase. Pull requests build and
test the container but never log in to GHCR or publish images. CI currently
publishes Linux AMD64 images; local builds use your Docker host's architecture.

Replace the placeholders before running:

```sh
docker pull ghcr.io/<owner>/<repository>:sha-<full-commit-sha>
docker run --detach --name react-dungeon-crawler \
  --publish 127.0.0.1:8080:8080 \
  ghcr.io/<owner>/<repository>:sha-<full-commit-sha>
```

GHCR packages may initially be private. For private images, authenticate first
with `docker login ghcr.io --username <github-username>` using a personal access
token (classic) with `read:packages` and access to the package. Alternatively,
make the package public in GitHub package settings. Workflow publishing uses the
repository's `GITHUB_TOKEN`; no additional registry secret is required, provided
repository/organization policy permits package creation and the workflow has
access to any existing package with that name.

Publishing an image does not deploy a live website. Run it on a container host
and configure HTTPS, a domain, and ingress/reverse proxy separately. The examples
bind only to localhost; a same-host reverse proxy can forward to port `8080`.
Use an explicit commit tag (or image digest) for deployments rather than `latest`.

## Project layout

- [src/](./src/): minimal React application and Tailwind CSS entry point.
- [tests/unit/](./tests/unit/): unit tests organized around behavior, not
  individual functions or implementation details.
- [tests/functional/](./tests/functional/): Cypress functional tests for
  user-visible flows.
- [vite.config.ts](./vite.config.ts): React and Tailwind Vite plugins.
- [tsconfig.json](./tsconfig.json): strict application and Vite type-checking,
  without test runner globals.
- [tests/unit/tsconfig.json](./tests/unit/tsconfig.json) and
  [tests/functional/tsconfig.json](./tests/functional/tsconfig.json): separate test
  projects inheriting the application's strict compiler options.
- [Dockerfile](./Dockerfile), [nginx.conf](./nginx.conf), and
  [.dockerignore](./.dockerignore): production container and build context.
- [.github/workflows/ci.yml](./.github/workflows/ci.yml): automated validation.
- [.github/pull_request_template.md](./.github/pull_request_template.md):
  peer-review checklist.
- [.github/copilot-instructions.md](./.github/copilot-instructions.md):
  repository-specific coding guidelines.

Tailwind is integrated through `@tailwindcss/vite` and the CSS import in
[src/index.css](./src/index.css); no separate Tailwind or PostCSS configuration
is needed for the default setup.

## Testing

Use TDD for features and bug fixes: write a failing behavior test, make it pass,
then refactor. The initial setup includes one counter-interaction test per suite:

- **Unit tests** use Vitest, React Testing Library, and jsdom in
  [tests/unit/](./tests/unit/). They exercise observable behavior without a browser
  or Cypress.
- **Functional tests** use Cypress in
  [tests/functional/](./tests/functional/) and run in headless Google Chrome.
  Install Chrome locally; no WebDriver installation is needed.
  `npx cypress install` ensures the Cypress binary is installed, even when npm
  dependency install scripts are disabled. The first download needs internet access.
  Linux machines also need Cypress's
  [system dependencies](https://docs.cypress.io/app/get-started/install-cypress#Linux-Prerequisites);
  GitHub-hosted Ubuntu runners include Chrome and these dependencies.

`npm run test:functional` starts Vite on `http://127.0.0.1:4173`, waits until it is
ready, runs Cypress, and stops the server afterward. Port `4173` must be free;
do not start a separate dev server for this command.
The [Vitest configuration](./vitest.config.ts) runs only unit tests. The
[Cypress configuration](./cypress.config.ts) runs only functional tests matching
`tests/functional/**/*.cy.ts`.

The application build checks only application source and Vite configuration.
`npm run typecheck:tests` separately checks both test projects and their runner
configurations. Cypress globals are loaded only by the functional-test project,
not by application or unit-test type-checking. CI runs all three checks.

Run `npm test` before opening a PR. CI runs both suites on pushes to `main` and
PRs targeting `main`. The container smoke checks are separate from the Cypress
functional suite. Tests and their runner configurations are excluded from the
Docker build context. The temporary builder uses `npm ci`, which installs all
development dependencies, including the Cypress npm package. It skips the Cypress
binary download and never runs tests. The final image contains only Nginx and
the static application files.

Cypress captures screenshots of failed tests in `tests/functional/screenshots/`.
When functional tests fail in CI, download the `cypress-screenshots` artifact from
the workflow run's summary page; it is retained for seven days. If Cypress fails
before capturing a screenshot, the upload step reports a warning. Screenshots
and browser downloads are excluded from Git and Docker build contexts.

## Git workflow for two developers

1. Link each focused change to a GitHub issue.
2. Update local `main` and branch from it, for example:

   ```sh
   git switch main
   git pull --ff-only origin main
   git switch -c feat/player-movement
   ```

3. Use short-lived `feat/`, `fix/`, or `docs/` branches and small, focused commits.
4. Run both test suites, type-checking, linting, and the production build locally
   before pushing.
5. Open a PR targeting `main`, complete the PR checklist, and request review
   from the other developer.
6. Address feedback and merge only after CI passes and the peer approves.
   Delete the branch after merging.

The [CI workflow](./.github/workflows/ci.yml) runs on pushes to `main` and pull
requests targeting `main`. It installs locked dependencies, type-checks the
application and both test projects, lints,
runs unit and Cypress functional tests, and builds the app, then builds and
smoke-tests the production container. Test failures block the container build and
publication. Smoke tests check the HTML, bundled assets, SPA fallback,
missing-asset responses, and
non-root execution. On pushes to `main` only, a separate publishing job receives
`packages: write` permission and pushes the tested image to GHCR.

Repository maintainers should configure branch protection for `main` to require
one approval and both the **Type-check, lint, and build** and **Build and test
container** status checks before merging.
The workflow and templates document this policy but do not enforce repository
settings themselves.
