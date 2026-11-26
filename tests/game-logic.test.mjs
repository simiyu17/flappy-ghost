import test from 'node:test';
import assert from 'node:assert/strict';
import { flap } from '../src/game-logic.mjs';

test('FR-005 / US1-AC5: flap gives a stationary ghost upward velocity without mutating state', () => {
  const state = {
    status: 'playing',
    score: 0,
    ghost: { x: 96, y: 280, velocityY: 0 },
    pipes: { x: 520, scored: false },
  };
  const originalState = structuredClone(state);

  const nextState = flap(state);

  assert.ok(Number.isFinite(nextState.ghost.velocityY));
  assert.ok(nextState.ghost.velocityY < 0);
  assert.deepStrictEqual(state, originalState);
});
