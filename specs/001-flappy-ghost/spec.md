# Feature Specification: Flappy Ghost

**Feature Branch**: Not created; specification directory is independent of branch naming.

**Created**: 2026-11-26

**Status**: Draft

**Input**: Build a browser-based arcade MVP called "Flappy Ghost": a ghost emoji
controlled with Space or mouse clicks flies through one moving pair of green pipes.
Include gravity, collisions, scoring, ready/playing/game-over states, and restart.
Use a light blue background, green rectangular pipes, a dark floor strip, and a
minimal interface. Specify user stories, Given/When/Then scenarios, functional and
non-functional requirements only; do not generate code, choose architecture, or
extend the MVP.

## Clarifications

### Session 2026-11-26

- Q: How should each flap change the ghost's vertical movement? → A: Each flap
  resets vertical speed to the same fixed upward speed rather than adding to
  existing speed; gravity continuously accelerates downward.
- Q: What shape should define the ghost's collision boundary? → A: A fixed
  rectangle enclosing the emoji; touching any pipe, ceiling, or floor boundary
  counts as collision.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Start and Control the Ghost (Priority: P1)

As a player, I want clear instructions and keyboard or mouse controls so that I
can start playing and keep the ghost airborne.

**Why this priority**: Starting and controlling flight are essential to playing.

**Independent Test**: From a fresh ready screen, start separately with each control
and observe gravity and repeated flaps without needing to score or restart.

**Acceptance Scenarios**:

1. **US1-AC1** — **Given** the game has just loaded, **When** I view the ready
   screen without providing input, **Then** I see the ghost emoji toward the left,
   one green pipe pair with a gap, a light blue background, a dark floor strip,
   score zero, and instructions to press Space or click to start; nothing moves.
2. **US1-AC2** — **Given** the game is ready, **When** I press Space,
   **Then** active gameplay begins and the ghost receives an upward flap.
3. **US1-AC3** — **Given** the game is ready, **When** I click the game area,
   **Then** active gameplay begins and the ghost receives an upward flap.
4. **US1-AC4** — **Given** gameplay is active and the ghost is clear of obstacles
   and boundaries, **When** time passes without input, **Then** constant downward
   acceleration slows any ascent, reverses it into a fall, and increases falling
   speed while the ghost remains at its left-side position.
5. **US1-AC5** — **Given** gameplay is active and the ghost is rising or falling,
   **When** I press Space or click the game area, **Then** its vertical speed
   resets to the same fixed upward speed on every distinct input, without
   accumulating upward speed; gravity continues acting afterward.
6. **US1-AC6** — **Given** gameplay is active, **When** I hold Space down or
   press a different key, **Then** holding Space produces only the initial flap
   until release and another press, and the different key does not flap; Space
   does not scroll the page during play.

### User Story 2 - Navigate Pipes and Survive (Priority: P1)

As a player, I want moving pipes and consistent collision rules so that I can
try to fly through gaps and understand why a run ends.

**Why this priority**: Obstacles and collision rules define the arcade challenge.

**Independent Test**: Begin an active run and observe a full pipe traversal, a
safe gap passage, and separate collisions with both pipes and both boundaries.

**Acceptance Scenarios**:

1. **US2-AC1** — **Given** gameplay is active, **When** time passes,
   **Then** the single pipe pair moves together from right to left, keeping a
   traversable gap between the upper and lower green rectangles.
2. **US2-AC2** — **Given** the run is still active, **When** the pipe pair has
   moved entirely beyond the left edge, **Then** it is repositioned beyond the
   right edge and moves left again; there is still only one pair.
3. **US2-AC3** — **Given** the ghost is wholly within the gap and clear of its
   edges, **When** the pipe pair passes the ghost, **Then** gameplay continues.
4. **US2-AC4** — **Given** gameplay is active, **When** the ghost touches or
   overlaps either the upper or lower pipe with its fixed enclosing rectangle,
   including at an edge or corner, **Then** the game ends.
5. **US2-AC5** — **Given** gameplay is active, **When** the ghost touches or
   crosses the ceiling with the top of its enclosing rectangle or the top of the
   dark floor strip with the bottom of that rectangle, **Then** the game ends.

### User Story 3 - Earn and See Points (Priority: P2)

As a player, I want my successful pipe passages counted once so that I can see
how well I am doing in the current run.

**Why this priority**: Scoring makes progress visible after flight and survival work.

**Independent Test**: In an active run with controlled safe passages, inspect the
score before, during, and after a passage and after a recycled pair is passed.

**Acceptance Scenarios**:

1. **US3-AC1** — **Given** the current score is zero and the ghost is alive,
   **When** the pipe pair's trailing right edge moves strictly to the left of the
   ghost's left edge, **Then** the displayed score becomes one.
2. **US3-AC2** — **Given** a passage has already awarded a point,
   **When** the same pair continues moving left before repositioning,
   **Then** the score does not increase again for that passage.
3. **US3-AC3** — **Given** a previously passed pair has been repositioned,
   **When** the ghost successfully passes it again, **Then** exactly one new
   point is added.
4. **US3-AC4** — **Given** the pair has not fully passed the ghost,
   **When** the ghost approaches or enters the gap, **Then** no point is awarded.
5. **US3-AC5** — **Given** a collision occurs at the same moment a passage would
   otherwise qualify for a point, **When** the outcome is determined,
   **Then** the run ends without awarding that point.

### User Story 4 - See Game Over and Restart (Priority: P2)

As a player, I want a clear game-over screen and an easy restart so that I can
understand the result and immediately try again.

**Why this priority**: The player needs a complete, repeatable play loop.

**Independent Test**: End a run with a nonzero score, observe the stopped game,
and restart separately with Space and a mouse click.

**Acceptance Scenarios**:

1. **US4-AC1** — **Given** gameplay is active, **When** any collision occurs,
   **Then** the game-over screen appears with the final score and instructions
   to press Space or click to restart; ghost and pipe movement stop.
2. **US4-AC2** — **Given** the game is over, **When** time passes without restart
   input, **Then** the ghost, pipes, and score remain unchanged.
3. **US4-AC3** — **Given** the game is over with a nonzero score,
   **When** I press Space or click the game area,
   **Then** a new active run starts with score zero, the ghost at its initial
   left-side position, the pipes at their initial right-side position, no
   previous motion or passage credit retained, and an initial upward flap.
4. **US4-AC4** — **Given** a run has just ended,
   **When** I have not supplied a new distinct press or click after game over,
   **Then** the run does not restart automatically or from held-key repetition.

### Edge Cases

- Touching a pipe edge or corner, ceiling, or floor with the ghost's fixed
  enclosing rectangle counts as collision, even if only transparent space within
  that rectangle touches the obstacle (US2-AC4, US2-AC5).
- A pair aligned with the ghost's left edge has not yet fully passed; it earns
  a point only after its trailing edge moves strictly beyond that edge (US3-AC1,
  US3-AC4).
- Collision takes precedence over a simultaneous scoring event (US3-AC5).
- Pipe repositioning permits one point on the next passage, not immediately on
  repositioning (US3-AC2, US3-AC3).
- Ready and game-over screens do not advance the run; a new distinct input is
  needed to start or restart (US1-AC1, US4-AC2, US4-AC4).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The game MUST initially show a stationary ready-to-play screen with
  score zero and instructions to press Space or click to start (US1-AC1).
- **FR-002**: The player MUST be represented by a ghost emoji (👻), positioned
  toward the left of the play area and fixed horizontally during play (US1-AC1,
  US1-AC4).
- **FR-003**: Space or a mouse click within the game area MUST start an active run
  from ready and produce an initial upward flap (US1-AC2, US1-AC3).
- **FR-004**: Gravity MUST apply constant downward acceleration throughout active
  gameplay, slowing upward movement, reversing it into a fall, and increasing
  falling speed when no further flap occurs (US1-AC4).
- **FR-005**: Each distinct Space press or mouse click during active gameplay MUST
  reset the ghost's vertical speed to the same fixed upward speed, whether rising
  or falling, rather than add to its existing speed; gravity MUST continue acting
  afterward (US1-AC5).
- **FR-006**: Held-key repetition MUST NOT produce additional flaps or automatic
  restarts; unrelated keys MUST NOT flap, and Space MUST NOT scroll the page
  during play (US1-AC6, US4-AC4).
- **FR-007**: The game MUST contain exactly one pair of green rectangular pipes
  separated by a gap large enough for the ghost to pass (US1-AC1, US2-AC1).
- **FR-008**: During active gameplay, both pipes MUST move together right to left
  and reposition beyond the right edge after leaving the left edge completely
  (US2-AC1, US2-AC2).
- **FR-009**: The game MUST permit safe passage when the ghost remains wholly
  within the gap without touching its edges (US2-AC3).
- **FR-010**: Collision MUST use a fixed rectangle enclosing the ghost emoji.
  Touching or overlapping either pipe with that rectangle, touching or crossing
  the ceiling with its top, or touching or crossing the floor with its bottom
  MUST end the run; edge and corner contact count (US2-AC4, US2-AC5).
- **FR-011**: Each successful full passage MUST increase the score by exactly one
  only after the pair's trailing edge is strictly left of the ghost's left edge
  (US3-AC1, US3-AC4).
- **FR-012**: A pair MUST award at most one point per traversal and become eligible
  for a new point only after repositioning and another successful passage
  (US3-AC2, US3-AC3).
- **FR-013**: A simultaneous collision and qualifying passage MUST end the run
  without awarding a point for that passage (US3-AC5).
- **FR-014**: The current score MUST be visible in ready, active, and game-over
  states, with the final score retained at game over (US1-AC1, US3-AC1, US4-AC1).
- **FR-015**: Game over MUST stop movement and scoring and show an explicit
  game-over message with Space/click restart instructions (US4-AC1, US4-AC2).
- **FR-016**: A new Space press or mouse click at game over MUST start a fresh run,
  resetting score, positions, motion, and passage eligibility and applying an
  initial flap (US4-AC3, US4-AC4).
- **FR-017**: The interface MUST use a light blue background, simple green
  rectangular pipes, and a dark floor strip (US1-AC1).

### Non-Functional Requirements

- **NFR-001 — Responsiveness**: While the game is visible and active in a supported
  browser, an accepted start, flap, or restart input MUST produce a visible
  response within 100 milliseconds (SC-002).
- **NFR-002 — Control parity**: Every start, flap, and restart action MUST be
  completable using either keyboard or mouse alone (US1-AC2, US1-AC3, US1-AC5,
  US4-AC3; SC-001).
- **NFR-003 — Visual clarity**: At the supported desktop viewport, the ghost,
  gap, pipes, floor boundary, score, and applicable instructions MUST be visible
  without page scrolling and without interface elements obscuring the gap.
  The interface MUST contain only MVP gameplay, score, and state instructions
  (US1-AC1, US4-AC1; SC-003).
- **NFR-004 — Repeatability**: Ten consecutive start/end/restart cycles MUST
  preserve fresh-run behavior, with no carried-over score, motion, or passage
  credit (US4-AC3; SC-004).

### Key Entities *(include if feature involves data)*

- **Ghost**: The player's emoji character, with a position, vertical motion, and
  a fixed enclosing rectangular collision footprint. Its left edge also defines
  the point beyond which a pipe pair must pass to award a point.
- **Pipe Pair**: One upper and one lower obstacle sharing a horizontal position
  and gap; carries whether its current traversal has already awarded a point.
- **Run**: The ready, active, or game-over state and current score; previous-run
  results are discarded on restart.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All acceptance scenarios pass, with starting, flapping, and
  restarting demonstrated separately using Space alone and mouse clicks alone.
- **SC-002**: Each of 20 sampled control actions across starting, flapping, and
  restarting visibly takes effect within 100 milliseconds in supported browsers.
- **SC-003**: At a desktop viewport of at least 1024 by 768 pixels, the player can
  see the complete play area, score, and applicable instructions without scrolling
  or obstruction in every game state.
- **SC-004**: Across ten consecutive runs, every restart begins at score zero
  with fresh positions and motion; each valid pipe passage adds exactly one
  point and every collision stops gameplay without further score changes.

## Assumptions

- The MVP targets desktop play with a keyboard and mouse in the current stable
  versions of Chrome and Firefox at specification approval. Touch/mobile support
  is not required.
- A click means a primary mouse-button click within the game area. A Space action
  means a new press, not automatic repetition while the key is held.
- Start and restart both enter active gameplay immediately and include a flap;
  neither requires an additional confirmation or countdown.
- The ghost's confirmed collision footprint is a fixed rectangle enclosing its
  displayed emoji, including transparent space within the rectangle; differences
  in emoji artwork do not change the collision rules.
- The pipe gap's size and vertical placement, pipe speed, gravity, and flap strength
  are fixed for a run. Exact tuning values remain for later planning and MUST
  allow a safe passage; randomization and increasing difficulty are not required.
- Scope is limited to the stated MVP. Multiple simultaneous pipe pairs, audio,
  power-ups, levels, accounts, leaderboards, persistent high scores, and additional
  control schemes are excluded.
- This specification remains a draft until approved. Engineering execution is
  governed by the project constitution; no architecture is selected here.
