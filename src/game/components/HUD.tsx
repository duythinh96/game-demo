import { GameState, Mecha } from '../types';

export function HUD({ state }: { state: GameState }) {
  const { player1, player2 } = state;

  return (
    <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start z-10 pointer-events-none">
      <HealthBar mecha={player1} align="left" name="PLAYER 1" />
      
      <div className="text-2xl font-bold text-yellow-400 uppercase drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] px-4">
        VS
      </div>

      <HealthBar mecha={player2} align="right" name="PLAYER 2" />
    </div>
  );
}

function HealthBar({ mecha, align, name }: { mecha: Mecha; align: 'left' | 'right'; name: string }) {
  const percentage = Math.max(0, (mecha.hp / mecha.maxHp) * 100);
  
  // Choose color based on hp
  const hpColor = percentage > 50 ? 'bg-lime-500' : percentage > 25 ? 'bg-yellow-500' : 'bg-red-500';
  const shadowColor = mecha.color;

  return (
    <div className={`flex flex-col w-1/3 ${align === 'left' ? 'items-start' : 'items-end'}`}>
      <div 
        className="text-lg font-bold mb-1 uppercase tracking-wider text-white"
        style={{ textShadow: `0 0 5px ${shadowColor}` }}
      >
        {name}
      </div>
      
      <div className="w-full h-6 bg-zinc-800 border-2 border-zinc-600 rounded p-0.5 overflow-hidden">
        <div 
          className={`h-full ${hpColor} transition-all duration-200 ease-out`}
          style={{ 
            width: `${percentage}%`,
            marginLeft: align === 'right' ? 'auto' : '0'
          }}
        />
      </div>
      
      <div className="mt-1 text-xs text-zinc-400 font-bold">
        HP: {Math.max(0, mecha.hp)} / {mecha.maxHp}
      </div>
    </div>
  );
}
