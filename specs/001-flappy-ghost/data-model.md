# Data Model: Flappy Ghost

No persistence or external data exchange is required. Values are plain JavaScript
data owned by the logic layer; browser code replaces the current state with logic
results rather than mutating it.

## Game Configuration

`GAME_CONFIG` holds the fixed dimensions and physics values listed in
[plan.md](plan.md#coordinate-system-and-initial-tuning). It is exported and frozen,
with no player settings or runtime overrides. Rendering and tests use the same
values rather than duplicating collision dimensions or physics constants.

## Run State

| Field | Type | Meaning |
|-------|------|---------|
| `status` | `ready`, `playing`, or `gameOver` | Exactly one lifecycle state |
| `score` | Nonnegative integer | Points earned in the current run |
| `ghost` | Ghost value | Exactly one player |
| `pipes` | Pipe-pair value | Exactly one pair and its current traversal credit |

Initial state is `ready`, score zero, initial positions, vertical speed zero,
and `pipes.scored = false`. Game over retains the current score and stops all
time-based changes.

## Ghost

| Field | Type | Meaning |
|-------|------|---------|
| `x` | Finite number, px | Fixed left edge, initially 96 |
| `y` | Finite number, px | Top edge, initially 280 |
| `velocityY` | Finite number, px/s | Positive downward, negative upward |

Width and height come from configuration: 36 by 36 px. The rectangle encloses
the emoji, including transparent space within the box. Its left edge is the
scoring threshold. Gravity changes vertical speed during active simulation;
flap replaces it with -300 px/s.

## Pipe Pair

| Field | Type | Meaning |
|-------|------|---------|
| `x` | Finite number, px | Shared left edge, initially/recycled to 520 |
| `scored` | Boolean | Whether this traversal has already awarded one point |

Width, gap top, and gap height are fixed in configuration. Derived rectangles:
upper pipe spans y = 0 to 230; lower pipe spans y = 410 to floor top 592.
Both move together. Full exit occurs strictly when `x + width < 0`.

## Lifecycle Transitions

| Current state | Trigger | Result |
|---------------|---------|--------|
| Page loading | Create initial state | Stationary ready state |
| Ready | New Space press or primary canvas click | Fresh playing state with an initial flap |
| Playing | New Space press or primary canvas click | Same run, fixed upward velocity reset |
| Playing | Time step without contact | Updated ghost/pipes and possibly one point or recycled pair |
| Playing | Existing or swept contact | Game over at first contact; no new point in that update |
| Game over | Time passes | State unchanged |
| Game over | New Space press or primary canvas click | Fresh playing state, zero score, initial positions and flap |

## Invariants and Validation

- Logic-generated states contain one ghost and one pipe pair; no entity IDs or
  arrays are necessary.
- Configuration dimensions and speeds are finite; widths and gap height are
  positive. Gap height exceeds ghost height and both pipes remain above the floor.
- Scores are nonnegative integers. A traversal can change `scored` from false to
  true only once; recycling or a fresh run clears it.
- Ready and game-over states do not advance with time.
- Logic calls do not mutate supplied state or any nested values.
- `updateGame` accepts finite `dt` between zero and the configured simulation step;
  zero is a no-op. Invalid time input throws a descriptive error rather than
  silently advancing or substituting a default.
- Collision contact is inclusive. Scoring and recycling thresholds are strict.
- Starting/restarting creates fresh nested values, clearing prior velocity,
  score, and traversal credit before applying the initial flap.

The browser accumulator, animation timestamp, DOM elements, Canvas context, and
input events are not game state; they belong only to `main.mjs`.
