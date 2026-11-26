# Tasks: Flappy Ghost MVP

**Input**: [spec.md](spec.md), [plan.md](plan.md), [data-model.md](data-model.md),
[contracts/game-interface.md](contracts/game-interface.md), [quickstart.md](quickstart.md),
and the [constitution](../../.specify/memory/constitution.md).

**Organization**: Four requested phases; remaining implementation is one shared
task covering US1–US4 rather than separate feature tasks.

**Testing decision**: As confirmed by the user, Phase 2 contains exactly one
automated flap test and an explicit TDD demonstration. Additional test-first
coverage remains inside the consolidated Phase 3 task to preserve the constitution
and plan. Never weaken tests to make them pass.

**Execution gate**: Obtain specification approval and reviewer resolution of
`checklists/gameplay.md` before implementation. Do not mark reviewer-owned checklist
items complete on the reviewer's behalf.

## Format: `[ID] [P?] [Story] Description`

All tasks begin unchecked. `[P]` denotes independent work on different files;
`[US1]`–`[US4]` identify specification stories. Paths are repository-relative.

## Phase 1: Project Setup

**Goal**: Native-module page and built-in testing scaffold; no gameplay rules yet.

- [X] T001 Create `index.html`, `styles.css`, `src/main.mjs`, and an empty `src/game-logic.mjs`; add the planned canvas and minimal UI, load the module entry, initialize Canvas 2D with explicit failure reporting, and establish HTML/CSS layout. Define and observe the failing page/Canvas acceptance check before adding that behavior (FR-001, FR-017; US1-AC1).
- [X] T002 [P] Create an empty `tests/game-logic.test.mjs`, verify the planned Node.js baseline and `node --test` discovery, and prepare `node:test` / `node:assert/strict` imports without dependencies, bundlers, or a package manifest. An empty discovery run is setup evidence only, not passing feature coverage.

## Phase 2: TDD Demonstration

**Goal**: Exactly one automated test demonstrating fixed-speed flap behavior.

- [X] T003 [US1] Write exactly one `node:test` case in `tests/game-logic.test.mjs`, named with FR-005 and US1-AC5, using a plain playing-state fixture to assert that a flap resets falling vertical speed to the fixed negative speed in `plan.md`. Do not depend on unimplemented start or initial-state helpers.
- [X] T004 [US1] Run `node --test tests/game-logic.test.mjs` and record the expected Red result for absent or incorrect flap behavior in implementation review evidence; exclude unrelated syntax, runner, or environment failures.
- [X] T005 [US1] Implement only the minimum flap export and needed constant in `src/game-logic.mjs` to satisfy T003 without mutation or browser dependencies; follow [data-model.md §Ghost](data-model.md#ghost), field `Ghost.velocityY`, and FR-005 / US1-AC5.
- [X] T006 [US1] Run `node --test tests/game-logic.test.mjs` again and record Green; review `src/game-logic.mjs` for a behavior-preserving refactor, perform one only if justified, and rerun the unchanged test. Record the refactor outcome, including if no refactor is needed.

## Phase 3: Remaining Game Implementation

**Goal**: Complete all four MVP stories in one consolidated task.

- [X] T007 [US1] [US2] [US3] [US4] Complete `src/game-logic.mjs`, `src/main.mjs`, `index.html`, and `styles.css`, with additional test-first cases in `tests/game-logic.test.mjs`: initial/start/restart state, gravity and movement, one moving/recycled pipe pair, inclusive rectangle and swept collisions, collision-before-score-before-recycle ordering, one point per full passage, frozen game over, Canvas drawing, Space/primary-canvas input, held-key rejection, and one bounded fixed-step animation loop. Follow the plan and interface contracts; keep logic pure and rendering/browser interaction separate. Within this task demonstrate expected failing checks before each minimum behavior implementation, then Green and refactor without weakening assertions. Apply canonical constraints from [data-model.md §Run State](data-model.md#run-state) to `Run State.status`, `Run State.score`, `Run State.ghost`, and `Run State.pipes`; from [§Ghost](data-model.md#ghost) to `Ghost.x`, `Ghost.y`, and `Ghost.velocityY`; from [§Pipe Pair](data-model.md#pipe-pair) to `Pipe Pair.x` and `Pipe Pair.scored`; and from [§Invariants and Validation](data-model.md#invariants-and-validation) to `GAME_CONFIG` and `updateGame.dt`. Cover FR-001–FR-017, NFR-001–NFR-004, and all US1–US4 acceptance scenarios using the plan's coverage matrix.

## Phase 4: Validation

**Goal**: Demonstrate the complete MVP, not merely a passing flap test.

- [X] T008 Run `node --test` from the repository root and confirm discovery and passing results for `tests/game-logic.test.mjs`, including the original unchanged flap test and consolidated logic coverage; record results and requirement/scenario IDs in implementation review evidence.
- [ ] T009 Serve `index.html` over local HTTP and validate `src/main.mjs` / `src/game-logic.mjs` MIME types; run all scenarios in `specs/001-flappy-ghost/quickstart.md` in the specified Chrome and Firefox versions. Verify start, gravity/flap, pipe movement/recycling, safe passage, every collision boundary, one-time scoring, game over, and keyboard/mouse restart; also measure 20 responses against 100 ms, check 1024×768 visibility, and complete ten restart cycles (SC-001–SC-004). Record browser evidence and any blocked checks without claiming success. HTTP server and MIME verification passed; Chrome/Firefox executable and manual browser acceptance checks are unavailable in this environment.

## Dependencies & Execution Order

```text
T001 ──┐
       ├── T003 → T004 → T005 → T006 → T007 ──┬── T008
T002 ──┘                                    └── T009
```

T001 and T002 are independent. Both must finish before T003. The Phase 2 chain
is sequential; T007 follows its completed Red-Green-Refactor demonstration.
T008 and T009 both require T007, but neither requires the other's result.
Completion requires both; any resulting code fix must rerun affected checks.

## Story Coverage and Independent Acceptance

| Story | Tasks | Independent acceptance |
|-------|-------|------------------------|
| US1, P1: Start/control | T003–T007 | Ready, start with each control, gravity, fixed flaps, held-key behavior (US1-AC1–US1-AC6) |
| US2, P1: Navigate/survive | T007 | Moving/recycled pair, safe gap and both pipes/ceiling/floor contacts (US2-AC1–US2-AC5) |
| US3, P2: Score | T007 | Full passage, one-time credit, recycled eligibility, collision precedence (US3-AC1–US3-AC5) |
| US4, P2: Game over/restart | T007 | Frozen final state, fresh keyboard/mouse restart, no automatic restart (US4-AC1–US4-AC4) |

Story counts overlap because T007 intentionally serves all stories; T008 and
T009 validate all stories. Independent acceptance checks remain separate even
though implementation is consolidated.

## Parallel Opportunities and Implementation Strategy

T001's page/Canvas scaffolding can proceed alongside T002's test setup.
After T007, automated checks and browser acceptance can run independently on the
same completed revision. Do not split US1–US4 implementation across parallel
workers: they share both source modules.

Deliver setup, then the single explicit flap demonstration, then the complete
consolidated MVP, then validation. Flap alone is a demonstration, not the playable
MVP. Exclude clouds, high-score persistence, advanced animation, visual refinements,
and all other functionality outside the approved specification.
