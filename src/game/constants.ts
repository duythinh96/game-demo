export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 400;

export const MECHA_WIDTH = 64;
export const MECHA_HEIGHT = 80;

export const FLOOR_Y = CANVAS_HEIGHT - 60; // The Y position where the mechas stand

export const PLAYER1_START_X = 100;
export const PLAYER2_START_X = CANVAS_WIDTH - 100 - MECHA_WIDTH;

export const MECHA_MAX_HP = 100;
export const MECHA_SPEED = 200; // pixels per second
export const ATTACK_COOLDOWN_MS = 1000;
export const ATTACK_DURATION_MS = 300;
export const DEFEND_DURATION_MS = 500;
export const HIT_DURATION_MS = 300;

export const ATTACK_DAMAGE = 15;
export const ATTACK_RANGE = 50;

export const KEYS = {
  P1_UP: 'w',
  P1_DOWN: 's',
  P1_LEFT: 'a',
  P1_RIGHT: 'd',
  P1_ATTACK: 'j',
  P1_DEFEND: 'k',

  P2_UP: 'ArrowUp',
  P2_DOWN: 'ArrowDown',
  P2_LEFT: 'ArrowLeft',
  P2_RIGHT: 'ArrowRight',
  P2_ATTACK: '1',
  P2_DEFEND: '2',
};
