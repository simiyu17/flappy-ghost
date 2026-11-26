import {
  GAME_CONFIG,
  createInitialState,
  startGame,
  flap,
  restartGame,
  updateGame,
} from './game-logic.mjs';

const canvas = document.querySelector('#game-canvas');
const scoreElement = document.querySelector('#score');
const instructionsElement = document.querySelector('#instructions');
const errorElement = document.querySelector('#error-message');

function showInitializationError(message) {
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.hidden = false;
  }
  console.error(message);
}

if (!canvas || !scoreElement || !instructionsElement) {
  showInitializationError('Flappy Ghost could not initialize: required UI elements are missing.');
} else {
  const context = canvas.getContext('2d');
  if (!context) {
    showInitializationError('Flappy Ghost could not initialize: Canvas 2D is unavailable.');
  } else {
    let state = createInitialState();
    let accumulator = 0;
    let previousTimestamp = null;

    function render() {
      context.fillStyle = '#add8e6';
      context.fillRect(0, 0, GAME_CONFIG.width, GAME_CONFIG.height);

      context.fillStyle = '#32a852';
      context.fillRect(
        state.pipes.x,
        0,
        GAME_CONFIG.pipeWidth,
        GAME_CONFIG.gapTop,
      );
      context.fillRect(
        state.pipes.x,
        GAME_CONFIG.gapBottom,
        GAME_CONFIG.pipeWidth,
        GAME_CONFIG.floorTop - GAME_CONFIG.gapBottom,
      );

      context.fillStyle = '#2f3437';
      context.fillRect(
        0,
        GAME_CONFIG.floorTop,
        GAME_CONFIG.width,
        GAME_CONFIG.height - GAME_CONFIG.floorTop,
      );

      context.font = '36px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
      context.textAlign = 'left';
      context.textBaseline = 'top';
      context.fillText('👻', state.ghost.x - 1, state.ghost.y - 5);

      scoreElement.textContent = `Score: ${state.score}`;
      if (state.status === 'ready') {
        instructionsElement.textContent = 'Press Space or click to start';
      } else if (state.status === 'gameOver') {
        instructionsElement.textContent =
          `Game Over — Score: ${state.score} — Press Space or click to restart`;
      } else {
        instructionsElement.textContent = '';
      }
    }

    function acceptedControl() {
      if (state.status === 'ready') {
        state = startGame(state);
        accumulator = 0;
        previousTimestamp = null;
      } else if (state.status === 'playing') {
        state = flap(state);
      } else if (state.status === 'gameOver') {
        state = restartGame(state);
        accumulator = 0;
        previousTimestamp = null;
      }
      render();
    }

    window.addEventListener('keydown', (event) => {
      if (event.code !== 'Space') return;
      event.preventRepeat = true;
      event.preventDefault();
      if (event.repeat) return;
      acceptedControl();
    });

    canvas.addEventListener('click', (event) => {
      if (event.button !== 0) return;
      acceptedControl();
    });

    document.addEventListener('visibilitychange', () => {
      accumulator = 0;
      previousTimestamp = null;
    });

    function animationFrame(timestamp) {
      if (previousTimestamp === null) previousTimestamp = timestamp;
      const elapsed = Math.min((timestamp - previousTimestamp) / 1000, 0.1);
      previousTimestamp = timestamp;

      if (state.status === 'playing') {
        accumulator += elapsed;
        while (accumulator >= GAME_CONFIG.simulationStep &&
               state.status === 'playing') {
          state = updateGame(state, GAME_CONFIG.simulationStep);
          accumulator -= GAME_CONFIG.simulationStep;
        }
        if (state.status !== 'playing') accumulator = 0;
      } else {
        accumulator = 0;
      }

      render();
      window.requestAnimationFrame(animationFrame);
    }

    render();
    window.requestAnimationFrame(animationFrame);
  }
}
