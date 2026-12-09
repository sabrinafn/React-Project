# React Dungeon Crawler

- Write strict TypeScript. Prefer explicit domain types and discriminated unions
  for game actions; avoid `any`, unsafe assertions, and non-null assertions.
- Favor pure functional React components and immutable data. Keep rendering free
  of side effects.
- Encapsulate game state transitions in pure reducers used by `useReducer`,
  never in UI components. UI handlers dispatch typed actions.
- Use Context API to expose shared game state and dispatch when needed.
- Extract reusable behavior into custom hooks rather than duplicating it.
- Use `React.memo` for static grid tiles. Pass stable props so memoization is
  effective; do not mutate tiles or state in place.
- Use React Portals for overlays such as dialogs when needed, preserving
  accessibility and keyboard focus.
- Style with Tailwind CSS utilities. Keep changes small and do not introduce
  gameplay systems until requested.
- Use test-driven development (TDD) for features and bug fixes: write a failing
  test first, implement the smallest change that passes, then refactor while
  keeping tests green.
- Organize unit tests around units of behavior, not individual functions,
  reducers, or hooks. Assert observable outcomes and relevant edge cases through
  public interfaces; tests should survive internal refactoring when behavior
  remains unchanged.
- Use Vitest and React Testing Library for unit tests in `tests/unit/`, without
  Selenium.
- Use Selenium for functional tests in `tests/functional/`, exercising
  user-visible flows, interactions, and observable outcomes rather than
  implementation details. Selenium is only for functional tests.
- Run the relevant unit and functional tests after changes and the full unit
  and functional test suites before proposing a PR. Do not claim tests passed
  if they were not run; explicitly report missing test tooling or other blockers.
- Before proposing a PR, run `npx tsc --noEmit`, `npm run lint`, and
  `npm run build`. Update documentation when behavior or setup changes.
