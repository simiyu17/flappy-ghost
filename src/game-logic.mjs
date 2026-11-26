export const GAME_CONFIG = Object.freeze({
  width: 480,
  height: 640,
  floorTop: 592,
  ghostWidth: 36,
  ghostHeight: 36,
  ghostInitialX: 96,
  ghostInitialY: 280,
  gravity: 900,
  flapVelocityY: -300,
  pipeWidth: 64,
  pipeInitialX: 520,
  pipeSpeed: 120,
  gapTop: 230,
  gapHeight: 180,
  gapBottom: 410,
  simulationStep: 1 / 120,
});

const cloneInitial = (status = 'ready') => ({
  status,
  score: 0,
  ghost: {
    x: GAME_CONFIG.ghostInitialX,
    y: GAME_CONFIG.ghostInitialY,
    velocityY: status === 'playing' ? GAME_CONFIG.flapVelocityY : 0,
  },
  pipes: { x: GAME_CONFIG.pipeInitialX, scored: false },
});

export function createInitialState() {
  return cloneInitial('ready');
}

export function startGame(state) {
  if (state.status !== 'ready') return state;
  return cloneInitial('playing');
}

export function flap(state) {
  if (state.status !== 'playing') return state;
  return {
    ...state,
    ghost: { ...state.ghost, velocityY: GAME_CONFIG.flapVelocityY },
  };
}

export function restartGame(state) {
  if (state.status !== 'gameOver') return state;
  return cloneInitial('playing');
}

function rectanglesOverlap(ghost, pipeX) {
  const ghostRight = ghost.x + GAME_CONFIG.ghostWidth;
  const ghostBottom = ghost.y + GAME_CONFIG.ghostHeight;
  const pipeRight = pipeX + GAME_CONFIG.pipeWidth;

  if (ghostRight < pipeX || ghost.x > pipeRight) return false;

  const upperOverlap = ghost.y <= GAME_CONFIG.gapTop && ghostBottom >= 0;
  const lowerOverlap =
    ghost.y <= GAME_CONFIG.floorTop && ghostBottom >= GAME_CONFIG.gapBottom;
  return upperOverlap || lowerOverlap;
}

function segmentContact(oldGhost, candidateGhost, oldPipeX, candidatePipeX) {
  const hasContact = (fraction) => {
    const ghostY =
      oldGhost.y + (candidateGhost.y - oldGhost.y) * fraction;
    const pipeX =
      oldPipeX + (candidatePipeX - oldPipeX) * fraction;
    const ghost = { x: oldGhost.x, y: ghostY };
    const ceilingOrFloor =
      ghostY <= 0 ||
      ghostY + GAME_CONFIG.ghostHeight >= GAME_CONFIG.floorTop;
    return ceilingOrFloor || rectanglesOverlap(ghost, pipeX);
  };

  if (!hasContact(0) && !hasContact(1)) return null;
  if (hasContact(0)) return 0;

  let low = 0;
  let high = 1;
  for (let i = 0; i < 30; i += 1) {
    const middle = (low + high) / 2;
    if (hasContact(middle)) high = middle;
    else low = middle;
  }
  return high;
}

export function updateGame(state, dt) {
  if (!Number.isFinite(dt) || dt < 0 || dt > GAME_CONFIG.simulationStep) {
    throw new Error(`dt must be finite and between 0 and ${GAME_CONFIG.simulationStep}`);
  }
  if (dt === 0 || state.status !== 'playing') return state;

  const oldGhost = state.ghost;
  const oldPipeX = state.pipes.x;
  const nextVelocityY = oldGhost.velocityY + GAME_CONFIG.gravity * dt;
  const candidateGhost = {
    x: oldGhost.x,
    y: oldGhost.y + nextVelocityY * dt,
    velocityY: nextVelocityY,
  };
  const candidatePipeX = oldPipeX - GAME_CONFIG.pipeSpeed * dt;

  const contactFraction = segmentContact(
    oldGhost,
    candidateGhost,
    oldPipeX,
    candidatePipeX,
  );

  if (contactFraction !== null) {
    const contactY =
      oldGhost.y + (candidateGhost.y - oldGhost.y) * contactFraction;
    const contactPipeX =
      oldPipeX + (candidatePipeX - oldPipeX) * contactFraction;
    return {
      status: 'gameOver',
      score: state.score,
      ghost: {
        x: oldGhost.x,
        y: contactY,
        velocityY: candidateGhost.velocityY,
      },
      pipes: { x: contactPipeX, scored: state.pipes.scored },
    };
  }

  let score = state.score;
  let scored = state.pipes.scored;
  if (
    !scored &&
    candidatePipeX + GAME_CONFIG.pipeWidth < candidateGhost.x
  ) {
    score += 1;
    scored = true;
  }

  let pipeX = candidatePipeX;
  if (pipeX + GAME_CONFIG.pipeWidth < 0) {
    pipeX = GAME_CONFIG.pipeInitialX;
    scored = false;
  }

  return {
    ...state,
    score,
    ghost: candidateGhost,
    pipes: { x: pipeX, scored },
  };
}
