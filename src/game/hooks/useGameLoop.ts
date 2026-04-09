import { useEffect, useRef } from 'react';
import { GameState, Mecha } from '../types';
import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  MECHA_WIDTH,
  MECHA_HEIGHT,
  FLOOR_Y,
  PLAYER1_START_X,
  PLAYER2_START_X,
  MECHA_MAX_HP,
  MECHA_SPEED,
  ATTACK_COOLDOWN_MS,
  ATTACK_DURATION_MS,
  DEFEND_DURATION_MS,
  HIT_DURATION_MS,
  ATTACK_DAMAGE,
  ATTACK_RANGE,
  KEYS
} from '../constants';

const createInitialState = (): GameState => ({
  player1: {
    id: 'p1',
    x: PLAYER1_START_X,
    y: FLOOR_Y - MECHA_HEIGHT,
    width: MECHA_WIDTH,
    height: MECHA_HEIGHT,
    hp: MECHA_MAX_HP,
    maxHp: MECHA_MAX_HP,
    speed: MECHA_SPEED,
    color: '#0ff', // cyan
    state: 'idle',
    facing: 'right',
    attackCooldown: 0,
    attackDuration: 0,
    defendDuration: 0,
    hitDuration: 0,
    stateTimer: 0,
    isPlayer: true
  },
  player2: {
    id: 'p2',
    x: PLAYER2_START_X,
    y: FLOOR_Y - MECHA_HEIGHT,
    width: MECHA_WIDTH,
    height: MECHA_HEIGHT,
    hp: MECHA_MAX_HP,
    maxHp: MECHA_MAX_HP,
    speed: MECHA_SPEED,
    color: '#f0f', // magenta
    state: 'idle',
    facing: 'left',
    attackCooldown: 0,
    attackDuration: 0,
    defendDuration: 0,
    hitDuration: 0,
    stateTimer: 0,
    isPlayer: true
  },
  status: 'playing',
  winner: null,
  keys: new Set()
});

export function useGameLoop(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  keysRef: React.RefObject<Set<string>>,
  onGameStateChange: (state: GameState) => void
) {
  const stateRef = useRef<GameState>(createInitialState());
  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const resetGame = () => {
    stateRef.current = createInitialState();
    onGameStateChange({ ...stateRef.current });
  };

  useEffect(() => {
    const checkCollision = (attacker: Mecha, defender: Mecha) => {
      const hitboxX = attacker.facing === 'right' ? attacker.x + attacker.width : attacker.x - ATTACK_RANGE;
      const hitboxWidth = ATTACK_RANGE;
      
      return (
        hitboxX < defender.x + defender.width &&
        hitboxX + hitboxWidth > defender.x
      );
    };

    const updateMecha = (mecha: Mecha, opponent: Mecha, dt: number, keys: Set<string>, isP1: boolean) => {
      if (mecha.state === 'dead' || stateRef.current.status !== 'playing') return;

      mecha.stateTimer += dt * 1000;

      if (mecha.attackCooldown > 0) mecha.attackCooldown -= dt * 1000;
      if (mecha.attackDuration > 0) {
        mecha.attackDuration -= dt * 1000;
        if (mecha.attackDuration <= 0) mecha.state = 'idle';
      }
      if (mecha.defendDuration > 0) {
        mecha.defendDuration -= dt * 1000;
        if (mecha.defendDuration <= 0) mecha.state = 'idle';
      }
      if (mecha.hitDuration > 0) {
        mecha.hitDuration -= dt * 1000;
        if (mecha.hitDuration <= 0) mecha.state = 'idle';
      }

      if (mecha.state === 'idle' || mecha.state === 'moving') {
        const leftKey = isP1 ? KEYS.P1_LEFT : 'arrowleft';
        const rightKey = isP1 ? KEYS.P1_RIGHT : 'arrowright';
        const attackKey = isP1 ? KEYS.P1_ATTACK : '1';
        const defendKey = isP1 ? KEYS.P1_DEFEND : '2';

        let isMoving = false;

        if (keys.has(defendKey)) {
          mecha.state = 'defending';
          mecha.defendDuration = DEFEND_DURATION_MS;
          mecha.stateTimer = 0;
        } else if (keys.has(attackKey) && mecha.attackCooldown <= 0) {
          mecha.state = 'attacking';
          mecha.attackDuration = ATTACK_DURATION_MS;
          mecha.attackCooldown = ATTACK_COOLDOWN_MS;
          mecha.stateTimer = 0;

          if (checkCollision(mecha, opponent)) {
            if (opponent.state === 'defending') {
              // Blocked
            } else {
              opponent.hp -= ATTACK_DAMAGE;
              opponent.state = 'hit';
              opponent.hitDuration = HIT_DURATION_MS;
              opponent.stateTimer = 0;
              opponent.x += mecha.facing === 'right' ? 20 : -20;
            }
          }
        } else {
          if (keys.has(leftKey)) {
            mecha.x -= mecha.speed * dt;
            mecha.facing = 'left';
            isMoving = true;
          }
          if (keys.has(rightKey)) {
            mecha.x += mecha.speed * dt;
            mecha.facing = 'right';
            isMoving = true;
          }
          mecha.state = isMoving ? 'moving' : 'idle';
        }

        if (mecha.x < 0) mecha.x = 0;
        if (mecha.x + mecha.width > CANVAS_WIDTH) mecha.x = CANVAS_WIDTH - mecha.width;

        if (isP1) {
          if (mecha.x + mecha.width > opponent.x && mecha.x < opponent.x + opponent.width) {
             if (mecha.facing === 'right') mecha.x = opponent.x - mecha.width;
             else mecha.x = opponent.x + opponent.width;
          }
        } else {
          if (mecha.x < opponent.x + opponent.width && mecha.x + mecha.width > opponent.x) {
             if (mecha.facing === 'left') mecha.x = opponent.x + opponent.width;
             else mecha.x = opponent.x - mecha.width;
          }
        }
      }
    };

    const drawMecha = (ctx: CanvasRenderingContext2D, mecha: Mecha) => {
      ctx.save();
      
      let bobY = 0;
      if (mecha.state === 'idle') bobY = Math.sin(mecha.stateTimer * 0.005) * 3;
      else if (mecha.state === 'moving') bobY = Math.abs(Math.sin(mecha.stateTimer * 0.01) * 8);

      ctx.translate(mecha.x, mecha.y + bobY);
      
      ctx.fillStyle = mecha.state === 'hit' ? '#fff' : mecha.color;
      ctx.fillRect(0, 0, mecha.width, mecha.height);
      
      ctx.fillStyle = '#000';
      const eyeX = mecha.facing === 'right' ? mecha.width - 20 : 5;
      ctx.fillRect(eyeX, 10, 15, 10);

      if (mecha.state === 'defending') {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(mecha.width/2, mecha.height/2, mecha.width * 0.8, 0, Math.PI * 2);
        ctx.stroke();
      } else if (mecha.state === 'attacking') {
        ctx.fillStyle = '#ff0';
        const attackW = ATTACK_RANGE;
        const attackH = 20;
        const attackX = mecha.facing === 'right' ? mecha.width : -attackW;
        const attackY = mecha.height / 2 - attackH / 2;
        ctx.fillRect(attackX, attackY, attackW, attackH);
      }

      ctx.restore();
    };

    const update = (time: number) => {
      if (lastTimeRef.current !== 0) {
        const dt = (time - lastTimeRef.current) / 1000;
        const state = stateRef.current;
        const keys = keysRef.current || new Set();

        if (state.status === 'playing') {
          updateMecha(state.player1, state.player2, dt, keys, true);
          updateMecha(state.player2, state.player1, dt, keys, false);

          if (state.player1.hp <= 0) {
            state.player1.hp = 0;
            state.player1.state = 'dead';
            state.status = 'gameover';
            state.winner = 'Player 2';
          } else if (state.player2.hp <= 0) {
            state.player2.hp = 0;
            state.player2.state = 'dead';
            state.status = 'gameover';
            state.winner = 'Player 1';
          }

          // Throttle state updates to React to avoid 60fps re-renders,
          // but we need it for HP bars. Let's update every 100ms or on important events.
          // For simplicity in a demo, we can just update on every frame or throttle.
          // React state updates at 60fps might be heavy. Let's do it every 50ms.
          if (time % 50 < 16) {
             onGameStateChange({ ...state });
          }
        }

        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#111';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#333';
            ctx.fillRect(0, FLOOR_Y, canvas.width, canvas.height - FLOOR_Y);
            
            drawMecha(ctx, state.player1);
            drawMecha(ctx, state.player2);
          }
        }
      }
      lastTimeRef.current = time;
      requestRef.current = requestAnimationFrame(update);
    };

    requestRef.current = requestAnimationFrame(update);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [canvasRef, keysRef, onGameStateChange]);

  return { resetGame, stateRef };
}
