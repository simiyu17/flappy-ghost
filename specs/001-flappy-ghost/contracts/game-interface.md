# Interface Contracts: Flappy Ghost

These are design contracts, not implemented exports. There is no backend API or
network service. See [data-model.md](../data-model.md) for state fields and
[plan.md](../plan.md) for constants and simulation ordering.

## Pure Logic Module

`src/game-logic.mjs` exports `GAME_CONFIG` plus the following functions.
All returned states are deterministic and supplied state is never mutated.

| Function | Input | Output / semantics |
|----------|-------|--------------------|
| `createInitialState()` | None | Fresh ready state, score zero, initial ghost and pipe positions, zero vertical speed, unscored pair |
| `startGame(state)` | Valid ready state | Fresh playing state with fixed upward flap speed |
| `flap(state)` | Valid playing state | State with vertical speed replaced by fixed upward speed; position, score, and pipes unchanged |
| `restartGame(state)` | Valid game-over state | Fresh playing state, all run data reset, then initial flap applied |
| `updateGame(state, dt)` | Valid state and finite seconds from zero through 1/120 | Advance playing state; inactive states and zero time are unchanged |

State-specific actions outside their documented state are no-ops, not failures:
they are deliberately unavailable in the three-state gameplay model. This
does not permit invalid data or time to be silently accepted. Invalid `dt`
throws a descriptive error, including for inactive states.

Private helpers may handle rectangle contact and traversal credit; do not expose
an engine abstraction or an alternate scoring path. No global clocks, random
values, DOM, Canvas, browser events, or storage may appear in this module.

### Update Ordering

1. Validate elapsed time and preserve inactive/zero-duration state.
2. In an active positive-duration step, check current contact and compute candidate
   motion with the selected integration formula.
3. Detect first contact along the relative movement segment and with world boundaries.
   On contact, enter game over at that position and retain the prior score.
4. If no contact occurred, accept the movement and award one point only for an
   unscored pair whose right edge is strictly left of the ghost's left edge.
5. If the pair is entirely off-screen to the left, recycle its x and clear its
   scored flag. Return the resulting state.

## Browser Interaction Contract

| Input / state | Ready | Playing | Game over |
|---------------|-------|---------|-----------|
| New Space press | Start and flap | Flap | Restart and flap |
| Primary canvas click | Start and flap | Flap | Restart and flap |
| Held Space repetition | Ignore | Ignore | Ignore |
| Other key or click outside canvas | Ignore | Ignore | Ignore |
| Elapsed simulation time | No movement | Advance rules | No movement or scoring |

Space is handled without page scrolling. A primary click is the normal mouse
button, not a context-menu click. The browser entry module chooses the correct
logic action; rules remain in the logic function.

## Visible UI Contract

- The canvas contains the light blue field, ghost emoji, green rectangles, and dark floor.
- Score remains visible in all states.
- Ready instructions: "Press Space or click to start".
- Playing: no ready/game-over instruction obscures the playable gap.
- Game over: "Game Over" and "Press Space or click to restart", with final score.
- At 1024 by 768 and larger supported desktop viewports, the complete game and UI
  fit without page scrolling.
- Accepted input becomes visibly effective within 100 ms in the specified browsers.
- Missing required UI/Canvas capabilities produce an explicit visible initialization
  error and console diagnostic rather than a nonfunctional game.

## Host Contract

Serve repository static files over HTTP with successful responses for `index.html`,
`styles.css`, and both `.mjs` modules. `.mjs` responses must have a JavaScript MIME
type. No API calls, external fonts, downloaded assets, or runtime packages are needed.
