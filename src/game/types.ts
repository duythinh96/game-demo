export type MechaState = 'idle' | 'moving' | 'attacking' | 'defending' | 'hit' | 'dead';

export interface Mecha {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  hp: number;
  maxHp: number;
  speed: number;
  color: string;
  state: MechaState;
  facing: 'left' | 'right';
  attackCooldown: number;
  attackDuration: number;
  defendDuration: number;
  hitDuration: number;
  stateTimer: number; // For animation timing
  isPlayer: boolean;
}

export interface GameState {
  player1: Mecha;
  player2: Mecha;
  status: 'menu' | 'playing' | 'gameover';
  winner: string | null;
  keys: Set<string>;
}
