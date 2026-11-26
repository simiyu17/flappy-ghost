# Quickstart and Validation: Flappy Ghost

This guide applies after implementation. Application files do not exist as a
result of planning, and running an empty test discovery is not proof of completion.

## Prerequisites

- Approved MVP specification.
- Node.js 24 LTS for built-in testing.
- Chrome and Firefox at the specification's supported versions.
- A local static HTTP server that serves `.mjs` as JavaScript. Python 3's standard
  library server is one development-only option; it is not an application dependency.

## Run Automated Tests

From the repository root:

```sh
node --test
```

Expected after implementation: `tests/game-logic.test.mjs` is discovered, the
flap test and all implemented logic tests run, and every test passes. Zero
discovered tests is not success for this project.

For the first flap-focused Red-Green cycle:

```sh
node --test --test-name-pattern="FR-005" tests/game-logic.test.mjs
```

First observe the expected failure for the missing/incorrect flap behavior.
Then implement only the demonstrated behavior and obtain a pass; refactor with
tests passing. Never weaken a test to manufacture Green. Repeat for each
requirement, then run the full command.

## Serve and Open the Game

An optional development command, if Python 3 is available:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` in each supported browser. Do not open `index.html`
directly through `file://`. Use browser network tools or:

```sh
curl -I http://127.0.0.1:8000/src/main.mjs
```

Expect status 200 and a JavaScript MIME type, such as `text/javascript` or
`application/javascript`. Verify the imported logic module likewise. If the
server assigns an incorrect type, use a correctly configured static server;
do not add a bundler or change the required `.mjs` extension.

## Browser Acceptance Checks

Use the named scenarios in [spec.md](spec.md), the
[UI/input contract](contracts/game-interface.md), and the
[state model](data-model.md).

1. At 1024 by 768, verify the stationary ready screen, zero score, ghost,
   one pair, colors, visible instructions, and no scrolling (US1-AC1, SC-003).
2. Start with Space; observe an initial flap, gravity, falling, and subsequent
   fixed-strength flaps. Repeat in a fresh run using mouse only
   (US1-AC2 through US1-AC5).
3. Hold Space, release and press again, and try unrelated keys. Verify only
   distinct Space presses flap and the page does not scroll (US1-AC6).
4. Observe right-to-left movement and full-exit recycling of the single pair.
   Complete a safe gap passage without contact (US2-AC1 through US2-AC3).
5. Observe exactly one point per full passage, no point while approaching, and
   another point only after a recycled pair is passed (US3-AC1 through US3-AC4).
6. End separate runs with upper pipe, lower pipe, ceiling, and floor contact.
   Check game-over instructions, retained score, and no movement afterward.
   Numeric edge/corner and simultaneous-event cases are also required logic
   assertions, not inferred from visual checks (US2-AC4, US2-AC5, US3-AC5,
   US4-AC1, US4-AC2).
7. Restart separately with Space and mouse. Verify zero score, initial positions,
   fresh motion plus a flap, no inherited point credit, and no automatic
   restart from held Space (US4-AC3, US4-AC4).
8. Repeat ten complete runs, checking reset behavior and that input/movement
   has not multiplied through duplicate listeners or loops (SC-004).
9. Measure 20 start/flap/restart actions with browser performance tooling,
   correlating input dispatch to the first presented frame showing its effect.
   Record method, browser version, viewport, and timings; each must be at or below
   100 ms. Include both control types (SC-002).

Also verify that returning from a hidden tab does not trigger unbounded physics
catch-up and that the browser console has no module-loading or initialization
errors. These are implementation timing checks, not added gameplay features.

Complete the checks in both supported browsers. Record requirement IDs and
Red-Green evidence in the implementation review; passing automated logic tests
alone does not prove Canvas appearance, input wiring, or visible responsiveness.
