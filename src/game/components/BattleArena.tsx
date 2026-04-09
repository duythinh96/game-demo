import { useEffect, useRef, useState, useCallback } from 'react';
import { useKeyboard } from '../hooks/useKeyboard';
import { useGameLoop } from '../hooks/useGameLoop';
import { GameState } from '../types';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../constants';
import { HUD } from './HUD';
import { GameOverModal } from './GameOverModal';
import { ControlsHint } from './ControlsHint';

export function BattleArena() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keysRef = useKeyboard();
  const [gameState, setGameState] = useState<GameState | null>(null);

  const handleGameStateChange = useCallback((state: GameState) => {
    setGameState(state);
  }, []);

  const { resetGame } = useGameLoop(canvasRef, keysRef, handleGameStateChange);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-zinc-950 p-4 font-mono">
      <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-6 uppercase tracking-widest" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.5)' }}>
        Pixel Mecha Battle
      </h1>
      
      <div className="relative shadow-[0_0_50px_rgba(0,255,255,0.1)] rounded-lg overflow-hidden border-4 border-zinc-800">
        {gameState && <HUD state={gameState} />}
        
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="block bg-zinc-900 w-full max-w-[800px] h-auto aspect-[2/1] rendering-pixelated"
          style={{ imageRendering: 'pixelated' }}
        />

        {gameState?.status === 'gameover' && (
          <GameOverModal winner={gameState.winner} onRestart={resetGame} />
        )}
      </div>

      <ControlsHint />
    </div>
  );
}
