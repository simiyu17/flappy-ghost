# Research Decisions: Flappy Ghost

**Date**: 2026-11-26
**Scope**: Resolve native-platform and design questions without introducing packages
or implementing the application.

## Native Modules and Local Serving

**Decision**: Use `.mjs` ES modules, loaded by a module entry script from a static
HTTP server. Require a JavaScript MIME type such as `text/javascript` for `.mjs`.

**Rationale**: Native imports satisfy the explicit no-bundler constraint. Browsers
enforce MIME checking for modules; opening the page through `file://` is not the
supported development workflow.

**Alternatives considered**: Bundlers and frontend frameworks violate the requested
stack. Renaming to `.js` violates the required extension. A backend is unnecessary.

**Source**: [MDN: JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules).

## Built-in Test Discovery

**Decision**: Use Node.js 24 LTS for the planned baseline and put tests in
`tests/game-logic.test.mjs`, importing `node:test` and `node:assert/strict`.
Run `node --test` from the repository root without package configuration.

**Rationale**: The built-in runner discovers `.test.mjs` files; `.mjs` also declares
ES module semantics without a `package.json` module-type field.

**Alternatives considered**: Third-party frameworks, transpilation, and npm runner
wrappers add nothing required by this MVP.

**Source**: [Node.js: running tests from the command line](https://nodejs.org/api/test.html#running-tests-from-the-command-line).

## Animation Timing

**Decision**: Use `requestAnimationFrame` timestamps with fixed 1/120-second logic
steps; cap accepted per-frame time at 0.1 seconds and reset timing on visibility
changes and start/restart.

**Rationale**: Display refresh rates vary and animation callbacks are normally
suspended in hidden tabs. Bounded accumulation prevents excessive catch-up work
and decouples physics from display refresh. One loop and one set of listeners
avoid restart-induced duplication.

**Alternatives considered**: Per-frame movement changes speed with refresh rate.
Unbounded elapsed-time catch-up can freeze or instantly end a resumed run.
Adding a player-facing pause state is outside the MVP.

**Source**: [MDN: requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame).

## Physics, Contact, and Scoring

**Decision**: Positive-downward coordinates; semi-implicit Euler integration;
fixed upward speed on flap; a fixed rectangular ghost; inclusive contact along
each step's linear motion; collision before scoring, scoring before recycling.

**Rationale**: These decisions implement the clarified flight and collision rules.
Swept overlap avoids skipped contact at corners or during a movement segment.
A per-traversal scored flag gives exactly one point until pipe recycling.

**Alternatives considered**: Additive flaps contradict the accepted clarification.
Artwork-based collisions contradict the accepted rectangle. Endpoint-only overlap
can skip contact. Extra physics or collision libraries violate dependency limits.

## Tuning and Scope

**Decision**: Start with the fixed numeric defaults in [plan.md](plan.md), including
a 180 px gap and 36 px ghost. Validate repeatable safe passage before accepting them.

**Rationale**: A fixed gap and speed meet the single-pair MVP and make tests repeatable.
Numeric values are implementation tuning, not additional features.

**Alternatives considered**: Randomized gaps, increasing difficulty, multiple pairs,
and persistent high scores are excluded by the specification.

All planning unknowns are resolved. Actual performance, visual glyph fitting,
safe passage, and specification approval remain execution checks, not research claims.
